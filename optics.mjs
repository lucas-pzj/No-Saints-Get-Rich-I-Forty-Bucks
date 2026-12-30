import * as T from 'three'
import {poles} from './game.mjs'

// A single hardware-instanced strand mesh, plus one draw for all light shafts.
export function promenade(root){
 const lamp=new T.MeshBasicMaterial({color:0xffe6af})
 const wires=new T.MeshStandardMaterial({color:0x29232a})
 const positions=[],lines=[]
 for(let z of [-38,-7,7,31]){
  for(let j=-1;j<=1;j++){
   const point=x=>new T.Vector3(x,5.63+.36*Math.abs(j)+(1.46-.36*Math.abs(j))*(x/4.2)**2,z+j*(1-(x/4.2)**2))
   for(let i=0;i<36;i++){
    const a=point(-4.2+i*8.4/36),b=point(-4.2+(i+1)*8.4/36)
    lines.push([a,b])
    positions.push(a.clone().lerp(b,.5))
   }
  }
 }
 const cable=new T.InstancedMesh(new T.CylinderGeometry(.012,.012,1,5),wires,lines.length)
 const bulbs=new T.InstancedMesh(new T.SphereGeometry(.052,7,5),lamp,positions.length)
 const o=new T.Object3D(),up=new T.Vector3(0,1,0)
 positions.forEach((v,i)=>{
  bulbs.setMatrixAt(i,new T.Matrix4().makeTranslation(v.x,v.y-.05,v.z))
  const [a,b]=lines[i]
  o.position.copy(a).lerp(b,.5);o.scale.y=a.distanceTo(b)
  o.quaternion.setFromUnitVectors(up,b.sub(a).normalize());o.updateMatrix();cable.setMatrixAt(i,o.matrix)
 })
 const haze=new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,uniforms:{power:{value:0}},
  vertexShader:`varying vec2 v;varying float facing;
  void main(){
   v=uv;
   vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
   facing=max(0.,dot(normalMatrix*normal,normalize(-p.xyz)));
   gl_Position=projectionMatrix*p;
  }`,
  fragmentShader:`varying vec2 v;varying float facing;uniform float power;
  void main(){
   float a=pow(v.y,2.)*smoothstep(.0,.97,facing);
   gl_FragColor=vec4(vec3(1.,.58,.22),power*a);
  }`
 })
 const cones=new T.InstancedMesh(new T.CylinderGeometry(.28,3.55,7.1,28,1,true),haze,poles.length)
 poles.forEach(([x,z],i)=>cones.setMatrixAt(i,new T.Matrix4().makeTranslation(x-Math.sign(x)*2.25,3.48,z)))
 root.add(bulbs,cable,cones)
 return w=>{
  cones.visible=w.lamps>.05
  haze.uniforms.power.value=w.lamps*(.09+.16*w.cloud)
  lamp.color.set(0xffd184).multiplyScalar(.42+2.6*w.lamps)
 }
}

// Linear light extraction at quarter resolution, then soft two-radius bloom and split toning.
export function optics(r,mobile){
 const source=new T.WebGLRenderTarget(1,1,{samples:mobile||!r.capabilities?.isWebGL2?0:2,colorSpace:r.capabilities?.isWebGL2?T.SRGBColorSpace:T.NoColorSpace})
 const glow=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const plane=new T.PlaneGeometry(2,2),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const uniforms={frame:{value:source.texture},light:{value:glow.texture},pixel:{value:new T.Vector2()},strength:{value:0},night:{value:0}}
 function pass(code){
  const scene=new T.Scene()
  scene.add(new T.Mesh(plane,new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms,
   vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:'varying vec2 v;uniform sampler2D frame,light;uniform vec2 pixel;uniform float strength,night;\n'+code
  })))
  return scene
 }
 const extract=pass(`
 vec3 bright(vec2 d){
  vec3 c=texture2D(frame,v+d*pixel).rgb;
  return c*smoothstep(.43,.98,max(max(c.r,c.g),c.b));
 }
 void main(){gl_FragColor=vec4(.25*(bright(vec2(1,1))+bright(vec2(1,-1))+bright(vec2(-1,1))+bright(vec2(-1,-1))),1.);}
 `)
 const finish=pass(`
 vec3 blur(vec2 d){
  return .25*(texture2D(light,v+d).rgb+texture2D(light,v-d).rgb+
    texture2D(light,v+vec2(-d.x,d.y)).rgb+texture2D(light,v+vec2(d.x,-d.y)).rgb);
 }
 void main(){
  vec3 c=texture2D(frame,v).rgb;
  vec3 aura=blur(pixel*3.)*.45+blur(pixel*vec2(9.,3.))*.3+blur(pixel*vec2(4.,10.))*.25;
  float l=dot(c,vec3(.2126,.7152,.0722));
  c=mix(vec3(l),c,1.08);
  c*=mix(vec3(.94,.99,1.065),vec3(1.07,1.01,.935),smoothstep(.035,.48,l));
  c+=night*vec3(.002,.005,.012)*(1.-smoothstep(.0,.12,l));
  c+=strength*aura*(1.-c*.64);
  c*=1.045-.64*dot(v-.5,v-.5);
  gl_FragColor=vec4(max(c,vec3(0.)),1.);
  #include <colorspace_fragment>
 }`)
 const size=new T.Vector2()
 return (scene,camera3D,w)=>{
  if(!r.getDrawingBufferSize||!r.setRenderTarget)return r.render(scene,camera3D)
  r.getDrawingBufferSize(size)
  source.setSize(size.x,size.y)
  glow.setSize(Math.max(1,size.x>>2),Math.max(1,size.y>>2))
  uniforms.pixel.value.set(1/size.x,1/size.y)
  uniforms.night.value=w?1-w.daylight:0
  uniforms.strength.value=w ? .065+.79*w.lamps:.32
  const last=r.getRenderTarget()
  try{
   r.setRenderTarget(source);r.render(scene,camera3D)
   r.setRenderTarget(glow);r.render(extract,camera)
  }finally{r.setRenderTarget(last)}
  r.render(finish,camera)
 }
}
