import * as T from 'three'
import {harbour} from './harbour.mjs'
import {optics} from './optics.mjs'
import {actor} from './rig.mjs'
import {motion,simulate} from './motion.mjs'

const field=`
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);
}
float fbm(vec2 p){
 return .48*noise(p)+.255*noise(p*2.08)+.144*noise(p*4.29)+.075*noise(p*8.6)+.046*noise(p*17.9);
}
`
const sunDir=new T.Vector3(.175,.069,-1).normalize()
export function sunset(r,surface,model,touch){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.045,290),finish=optics(r,touch)
 const {objects,posts,signs}=harbour(),jay=actor(model)
 const s={x:-.64,z:8,angle:Math.PI,home:true,room:true,step:0},m=motion(s)
 const clock={value:0},sun={value:sunDir}
 const sky=new T.Mesh(new T.SphereGeometry(218,40,28),new T.ShaderMaterial({
  uniforms:{clock,sun},side:T.BackSide,depthWrite:false,
  vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:field+`
  varying vec3 v;uniform vec3 sun;uniform float clock;
  void main(){
   vec3 u=normalize(v);float h=max(.0,u.y),d=distance(sun,u);
   vec3 sky=mix(vec3(1.,.345,.19),vec3(.32,.107,.52),smoothstep(.0,.24,h));
   sky=mix(sky,vec3(.024,.075,.49),smoothstep(.08,.38,h));
   vec2 p=u.xz/(h+.044)*1.6+clock*.009;
   float clouds=smoothstep(.472,.694,fbm(p))*smoothstep(.04,.21,h);
   vec3 vapor=mix(vec3(1.,.44,.38),vec3(.5,.26,.56),smoothstep(.47,.68,fbm(p+vec2(.05,.13))));
   sky=mix(sky,vapor,clouds*.87);
   sky+=vec3(1.,.52,.23)*(.046/(d+.018)+1.4*(1.-smoothstep(.025,.027,d)));
   gl_FragColor=vec4(sky,1.);
  }`
 }))
 scene.add(sky,jay.anchor)
 scene.fog=new T.FogExp2(0xffad99,.00975)
 const key=new T.DirectionalLight(0xffc28c,3.8)
 key.castShadow=true;key.shadow.mapSize.setScalar(touch?1024:2048)
 Object.assign(key.shadow.camera,{left:-14,right:14,top:15,bottom:-15,near:.1,far:90})
 key.shadow.normalBias=.027;key.shadow.bias=-.00015
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
 scene.add(key,key.target,new T.HemisphereLight(0xdac6ff,0xd58486,1.61))
 const leaves=surface(128,128),paint=leaves.getContext('2d')
 let seed=73
 const sample=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<582;i++){
  const a=sample()*6.28,rad=57*Math.sqrt(sample()),h=140+Math.round(sample()*115)
  paint.fillStyle='rgb('+h+','+h+','+h+')'
  paint.beginPath();paint.ellipse(64+rad*Math.cos(a),64+rad*Math.sin(a),2+sample()*6,1+sample()*3,sample()*3.14,0,6.29);paint.fill()
 }
 const leafMap=new T.CanvasTexture(leaves)
 const groups={box:new T.BoxGeometry(),round:new T.SphereGeometry(.5,12,8),leaf:new T.PlaneGeometry(1.63,1.52),post:new T.CylinderGeometry(.5,.5,1,24)}
 groups.light=groups.box
 const o=new T.Object3D()
 for(const shape in groups){
  const list=objects.filter(a=>a[0]===shape&&!(a[4]===-35&&a[3]===-1))
  const glow=shape==='light'
  const mat=glow?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.65,metalness:shape==='post'?.48:.045})
  if(shape==='leaf'){
   mat.map=leafMap;mat.alphaTest=.44;mat.side=T.DoubleSide
  }
  const mesh=new T.InstancedMesh(groups[shape],mat,list.length)
  list.forEach(([,c,x,y,z,w,h,d,a,b,e],i)=>{
   o.position.set(x,y,z);o.rotation.set(a,b,e);if(shape==='leaf')o.rotation.set(a*2-1,b*3.14,e*4);o.scale.set(w,h,d);o.updateMatrix()
   mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,new T.Color(c).multiplyScalar(glow?1.38:1))
  })
  mesh.receiveShadow=mesh.castShadow=!glow;scene.add(mesh)
 }
 for(const [name,x,y,z] of signs){
  const a=surface(768,96),ctx=a.getContext('2d')
  ctx.fillStyle='#ffdc96';ctx.textAlign='center';ctx.font='italic bold 75px serif';ctx.fillText(name,384,74)
  const tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace
  const label=new T.Mesh(new T.PlaneGeometry(5.15,.62),new T.MeshBasicMaterial({map:tex,transparent:true}))
  label.position.set(x,y,z);label.rotation.y=Math.PI/2;scene.add(label)
 }
 const aura=surface(96,96),ctx=aura.getContext('2d'),grad=ctx.createRadialGradient(48,48,0,48,48,48)
 for(let [s,a] of [[0,1],[.14,.48],[.5,.105],[1,0]])grad.addColorStop(s,'rgba(255,154,60,'+a+')')
 ctx.fillStyle=grad;ctx.fillRect(0,0,96,96)
 const halo=new T.SpriteMaterial({map:new T.CanvasTexture(aura),blending:T.AdditiveBlending,depthWrite:false,opacity:.88})
 for(const [x,z] of posts)if(x!==-2.87){
  const flare=new T.Sprite(halo);flare.scale.setScalar(3.35);flare.position.set(x,3.56,z+.28);scene.add(flare)
 }
 const mirror=new T.WebGLRenderTarget(640,360),eye=cam.clone(),vp=new T.Matrix4()
 const floor=new T.Mesh(new T.PlaneGeometry(220,250),new T.ShaderMaterial({
  uniforms:{picture:{value:mirror.texture},vp:{value:vp},clock,sun},
  vertexShader:`varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:field+`
  uniform sampler2D picture;uniform mat4 vp;uniform float clock;uniform vec3 sun;varying vec3 p;
  void main(){
   bool wet=p.x>4.65;
   vec2 st=p.xz;vec3 v=normalize(cameraPosition-p);
   vec4 q=vp*vec4(p,1.);vec2 uv=q.xy/q.w*.5+.5;
   vec2 grain=vec2(noise(st*vec2(16.,32.)),noise(st*vec2(8.,56.)))-.5;
   float gloss=fbm(st*.71);
   float spark=length(reflect(-v,vec3(0,1,0))-sun);
   float wave=noise(st*vec2(2.4,8.)+vec2(clock*.43,clock*1.3))-.5;
   uv+=wet?vec2(wave*.026,.069*wave+.013*grain.x):grain*vec2(.014,.083)*(.92-gloss);
   vec3 reflection=texture2D(picture,clamp(uv,.002,.998)).rgb;
   vec3 col;
   if(wet){
    col=mix(vec3(.016,.06,.22),reflection,.65+.2*wave);
    col+=vec3(.98,.51,.21)*smoothstep(.44,.49,wave)*.42;
   }else{
    vec2 grid=st*vec2(3.3,.42);grid.y+=hash(vec2(floor(grid.x),0.));
    vec2 seam=abs(fract(grid)-.5);
    float joint=1.-.7*smoothstep(.46,.5,seam.x)-.46*smoothstep(.493,.5,seam.y);
    float wood=noise(st*vec2(83.,1.4)+grain*.7);
    vec3 base=vec3(.23,.084,.049)*(.35+wood*.58+hash(floor(grid))*.51);
    base+=vec3(.24,.065,.016)*smoothstep(1.6,5.1,-p.x);
    col=mix(base,reflection,.12+.53*smoothstep(.34,.69,gloss))*max(.2,joint);
  
   }
   col+=vec3(.89,.375,.115)*pow(max(0.,1.-spark),11.)*(.46+grain.y);
   gl_FragColor=vec4(mix(col,vec3(.93,.39,.295),smoothstep(44.,110.,distance(p,cameraPosition))),1.);
  }`
 }))
 floor.rotation.x=-Math.PI/2;scene.add(floor)
 const shadow=new T.Mesh(new T.PlaneGeometry(10.65,98),new T.ShadowMaterial({opacity:.49}))
 shadow.rotation.x=-Math.PI/2;shadow.position.set(-.65,.007,-35);shadow.receiveShadow=true;scene.add(shadow)
 const petals=new T.BufferGeometry(),pts=[]
 for(let i=0;i<500;i++)pts.push(Math.sin(i*37)*3,Math.abs(Math.sin(i*123))*5,Math.cos(i*337)*50)
 petals.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 const dust=new T.Points(petals,new T.PointsMaterial({color:0xff9fbb,size:.042}));scene.add(dust)
 const ahead=new T.Vector3(),look=new T.Vector3()
 function resize(w,h){
  r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()
  let k=Math.min(.57,720/Math.max(w,h));mirror.setSize(Math.round(w*k),Math.round(h*k))
 }
 function draw(dt,t,yaw=.23,pitch=0){
  clock.value=t;sky.position.copy(cam.position);dust.position.set(Math.sin(t*.6),.5*Math.cos(t),s.z+Math.sin(t*.41)*3)
  key.target.position.set(0,0,s.z-6);key.position.copy(key.target.position).add(new T.Vector3(12,13,-30))
  ahead.set(Math.sin(yaw),0,-Math.cos(yaw))
  look.set(s.x,1.39,s.z).addScaledVector(ahead,2.7);look.y+=pitch*5
  look.x+=.52*Math.cos(yaw);look.z+=.52*Math.sin(yaw)
  const dir=ahead.clone().multiplyScalar(-1)
  let distance=Math.min(3.94,((dir.x>0?4.25:-5.24)-s.x)/(dir.x||-.0001))
  for(const [x,z] of posts){
   const u=x-s.x,v=z-s.z,k=u*dir.x+v*dir.z
   if(k>.12&&Math.abs(u*dir.z-v*dir.x)<.31)distance=Math.min(distance,k-.28)
  }
  cam.position.set(s.x,1.58+.028*Math.sin(m.phase*6.28)*m.pace,s.z).addScaledVector(dir,Math.max(.36,distance))
  cam.lookAt(look);cam.updateMatrixWorld()
  jay.anchor.visible=distance>.98
  jay.update(dt,s,m,t)
  floor.visible=shadow.visible=false
  eye.position.copy(cam.position);eye.position.y*=-1;eye.up.set(0,-1,0)
  eye.lookAt(look.x,-look.y,look.z);eye.projectionMatrix.copy(cam.projectionMatrix);eye.updateMatrixWorld()
  vp.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
  r.shadowMap.autoUpdate=false;r.setRenderTarget(mirror);r.render(scene,eye)
  r.setRenderTarget(null);r.shadowMap.autoUpdate=true;floor.visible=shadow.visible=true
  finish(scene,cam,{lamps:.49,daylight:.44})
 }
 function move(dt,right,front,yaw,run){
  const x=s.x,z=s.z
  simulate(m,s,dt,{x:right*Math.cos(yaw)+front*Math.sin(yaw),z:right*Math.sin(yaw)-front*Math.cos(yaw),run,quay:true})
  s.x=T.MathUtils.clamp(s.x,-4.95,4.05);s.z=T.MathUtils.clamp(s.z,-81,13)
  for(const [a,b] of posts)if(Math.hypot(s.x-a,s.z-b)<.52){
   if(Math.hypot(x-a,s.z-b)>=.52)s.x=x
   else if(Math.hypot(s.x-a,z-b)>=.52)s.z=z
   else {s.x=x;s.z=z}
  }
  m.events.length=0
 }
 return {draw,move,resize,s,cam}
}
