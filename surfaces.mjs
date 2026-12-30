import * as T from 'three'

// Tileable independent channels. One noise sample supplies high-frequency grain,
// a patchy wetness field and shallow depressions without any network assets.
function grain(){
 const n=512, pixels=new Uint8Array(n*n*4)
 let seed=8146
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function field(size) {
  const values=Float32Array.from({length:size*size},rand),mask=size-1
  const get=(x,y)=>values[(x&mask)+size*(y&mask)]
  return (X,Y)=>{
   let a=X*size/n,b=Y*size/n,x=a|0,y=b|0,u=a-x,v=b-y
   u*=u*(3-2*u);v*=v*(3-2*v)
   return (1-v)*((1-u)*get(x,y)+u*get(x+1,y))+v*((1-u)*get(x,y+1)+u*get(x+1,y+1))
  }
 }
 const [a,b,c,d,e,f]=[4,8,16,32,64,128].map(field)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  let i=4*(x+y*n)
  pixels[i]=255*(.78*rand()+.22*f(x,y))
  pixels[i+1]=255*(.44*a(x,y)+.26*b(x,y)+.14*c(x,y)+.09*d(x,y)+.05*e(x,y)+.02*f(x,y))
  pixels[i+2]=255*(.49*d(x,y)+.27*e(x,y)+.16*f(x,y)+.08*rand())
  pixels[i+3]=255
 }
 const t=new T.DataTexture(pixels,n,n,T.RGBAFormat)
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true
 t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true
 return t
}
const worldProject=`
#include <project_vertex>
#ifdef USE_INSTANCING
place=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
place=(modelMatrix*vec4(transformed,1.)).xyz;
#endif

`
const instanceNormal=`
#ifdef USE_INSTANCING
outside=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
#else
outside=normalize(mat3(modelMatrix)*normal);
#endif
`
function terrain(m,kind,uniforms){
 m.customProgramCacheKey=()=>kind
 m.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,uniforms)
  shader.vertexShader='varying vec3 place;\n'+shader.vertexShader.replace('#include <project_vertex>',worldProject)
  shader.fragmentShader=`varying vec3 place;
  uniform sampler2D speck;
  uniform sampler2D cityGlow;
  uniform sampler2D mirrorMap;
  uniform mat4 mirrorVP;
  uniform vec4 climate;
  uniform vec4 carBeam;
  uniform vec3 solar;
  uniform float lighting;
  uniform float roadTime;
  `+shader.fragmentShader
  let code=kind==='plaster'?`
   vec2 wall=vec2(place.x+place.z,place.y);
   vec3 gr=texture2D(speck,wall*.24).rgb;
   float stain=texture2D(speck,wall*vec2(.18,.034)).g;
   float age=1.0-smoothstep(0.,.85,wall.y+.27*gr.g);
   outgoingLight*=.99+(gr.r-.5)*.24+(gr.b-.5)*.18+(gr.g-.5)*.25+(stain-.5)*.35-age*.5;
   outgoingLight+=vec3(.014,.007,.004)*gr.g;
   vec3 wash=texture2D(cityGlow,(place.xz+vec2(48.,64.))/vec2(224.,128.)).rgb;
   outgoingLight+=wash*lighting*diffuseColor.rgb*(1.-smoothstep(2.,6.,place.y));
  `:`
   vec2 p=place.xz;
   vec3 m0=texture2D(speck,p*vec2(.089,.078)).rgb;
   vec3 m1=texture2D(speck,p*.237).rgb;
   vec3 m2=texture2D(speck,p*.53).rgb;
   vec3 V=normalize(cameraPosition-place);
   float graze=pow(1.-clamp(V.y,.0,1.),3.);
   float avenue=min(abs(p.x-52.),min(abs(p.x-96.),abs(p.x-142.)));
   float lane=min(abs(p.x),avenue);
   float curb=lane-(p.x>28.?5.:6.);
   float gutter=1.-smoothstep(.15,.83,abs(curb+.32));
   float moist=m0.g*.63+m1.g*.31+m2.b*.06;
   float gloss=smoothstep(.525,.608,moist+gutter*.185+.115*climate.w)*(.25+.75*climate.w);
   vec4 q=mirrorVP*vec4(place,1.);
   vec2 uvR=q.xy/q.w*.5+.5;
   vec2 rough=vec2(m2.b-.5,m1.b-.5)*vec2(.055,.105)+vec2(m1.r-.5,m0.r-.5)*.075;
   uvR+=rough*mix(1.,.092,gloss);
   uvR+=climate.w*.0035*vec2(sin(roadTime*10.+p.x*39.),cos(roadTime*13.+p.y*41.));
   vec3 refl=texture2D(mirrorMap,clamp(uvR,.004,.996)).rgb;
   vec3 ray=reflect(-V,vec3(0.,1.,0.));
   float alignment=max(0.,dot(ray,solar));
   float h=(pow(alignment,74.)*.23+pow(alignment,900.)*1.05)*climate.x*(1.-climate.z);
   float grain=m1.r*.4+m0.r*.6;
   float patina=(moist-.5)*.83+(grain-.5)*.67+(m2.b-.5)*.25;
   `+(kind==='tarmac'?`
   float track=smoothstep(.0,.3,abs(abs(lane-1.93)-.65));
   float border=1.-smoothstep(.04,.23,abs(curb+.1));
   outgoingLight*=clamp(.84+patina+track*.15-border*.42-gloss*.58,.22,1.37);
   float spec=.061+(.18+gloss*.43)*graze+gloss*.22;
   outgoingLight=mix(outgoingLight,refl,min(.87,spec*(.73+.26*climate.w)+climate.w*.12));
   outgoingLight+=vec3(1.,.53,.18)*h*(.04+gloss*.69+.25*graze)*(.36+grain);
   `:`
   float edge=(1.-smoothstep(0.,.53,abs(curb-.04)));
   float base=1.-smoothstep(0.,2.55,abs(abs(p.x)-13.));
   float band=1.-smoothstep(0.,1.4,abs(curb-.68));
   gloss*=.3+.64*band;
   outgoingLight*=clamp(.97+patina*.86-.31*edge-.27*base-.49*gloss,.28,1.29);
   outgoingLight+=refl*(.037+graze*.082+gloss*.35);
   outgoingLight+=vec3(1.,.52,.23)*h*(.044+.24*gloss)*(.3+grain);
   `)
  if(kind!=='plaster')code+=`
   vec3 streetLight=texture2D(cityGlow,(p+vec2(48.,64.))/vec2(224.,128.)).rgb;
   outgoingLight+=lighting*streetLight*(.59+.42*gloss)*(.82+.4*grain);
   vec2 carOffset=p-carBeam.xy;
   float ahead=dot(carOffset,carBeam.zw);
   float width=abs(dot(carOffset,vec2(carBeam.w,-carBeam.z)));
   float beam=smoothstep(1.9,3.8,ahead)*(1.-smoothstep(6.,19.,ahead));
   beam*=1.-smoothstep(.7+max(0.,ahead)*.09,1.4+max(0.,ahead)*.23,width);
   outgoingLight+=vec3(.44,.38,.245)*beam*lighting;
  `
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',code+'\n#include <opaque_fragment>')
 }
 return m
}
export function surfaces(mobile){
 let target=new T.WebGLRenderTarget(384,216,{depthBuffer:true,stencilBuffer:false})
 let map=grain(),cam=new T.PerspectiveCamera(),eye=new T.Vector3(),forward=new T.Vector3()
 const uniforms={climate:{value:new T.Vector4(1,0,0,0)},solar:{value:new T.Vector3()},roadTime:{value:0},lighting:{value:0},carBeam:{value:new T.Vector4()},speck:{value:map},mirrorMap:{value:target.texture},mirrorVP:{value:new T.Matrix4()}}
 const bind=(material,type)=>terrain(material,type,uniforms)
 const plaster=bind(new T.MeshStandardMaterial({roughness:.93,vertexColors:true}),'plaster')
 let lastRoom=null,frame=0,first=true,prev=new T.Vector3(),prevLook=new T.Quaternion()
 function resize(w,h){
  let k=Math.min(mobile?.34:.46,(mobile?432:768)/Math.max(w,h))
  target.setSize(Math.max(32,Math.round(w*k)),Math.max(32,Math.round(h*k)));first=true
 }
 function reflect(renderer,scene,camera,hidden,room=null){
  // On touchscreens alternate frames. Projection always follows the captured frame.
  if(room!==lastRoom){first=true;lastRoom=room}
  if(mobile&&!first&&frame++%2===1&&prev.distanceToSquared(camera.position)<.4&&prevLook.angleTo(camera.quaternion)<.085)return
  first=false;prev.copy(camera.position);prevLook.copy(camera.quaternion)
  eye.copy(camera.position);eye.y=-eye.y-(room?0:.23)
  camera.getWorldDirection(forward);forward.y*=-1
  cam.position.copy(eye);cam.up.set(0,-1,0);cam.lookAt(forward.add(eye))
  cam.projectionMatrix.copy(camera.projectionMatrix);cam.updateMatrixWorld()
  uniforms.mirrorVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  let flags=hidden.map(o=>o.visible),last=renderer.getRenderTarget(),sh=renderer.shadowMap.autoUpdate
  hidden.forEach(o=>o.visible=false)
  renderer.shadowMap.autoUpdate=false
  try{renderer.setRenderTarget(target);renderer.render(scene,cam)}
  finally{renderer.setRenderTarget(last);renderer.shadowMap.autoUpdate=sh;hidden.forEach((o,i)=>o.visible=flags[i])}
 }
 return {map,bind,plaster,reflect,resize,uniforms}
}
export function twilight(noise,env){
 const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{textureN:{value:noise},climate:env.climate,solar:env.solar,roadTime:env.roadTime},
 vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 v;
 uniform sampler2D textureN;
 uniform vec4 climate;
 uniform vec3 solar;
 uniform float roadTime;
 void main(){
  vec3 u=normalize(v);
  float h=max(u.y,0.);
  float r=distance(u,solar);
  float sun=exp(-r*3.1);
  vec3 sky=mix(vec3(.98,.52,.288),vec3(.245,.39,.585),smoothstep(.035,.43,h));
  sky=mix(sky,vec3(.032,.119,.265),smoothstep(.28,.92,h));
  sky=mix(sky,mix(vec3(.6,.81,1.),vec3(.034,.252,.645),smoothstep(.02,.78,h)),climate.y);
  vec2 p=u.xz/(h+.12)*vec2(.186,.28)+vec2(roadTime*.0012,0.);
  vec3 a=texture2D(textureN,p).rgb,b=texture2D(textureN,p*2.7+.3).rgb;
  float n=a.g*.63+b.g*.26+a.b*.082+b.b*.028;
  float cloud=smoothstep(.48,.65,n)*smoothstep(.04,.16,h)*.82;
  vec3 vapor=mix(vec3(1.,.681,.419),vec3(.32,.288,.38),smoothstep(.46,.69,n));
  vapor+=vec3(.62,.27,.078)*sun;
  vapor=mix(vapor,vec3(.97,.982,1.)*(1.36-n),climate.y);
  sky=mix(sky,vapor,cloud);
  sky+=vec3(1.,.52,.147)*(.64*sun+.86*exp(-r*13.4))+vec3(1.,1.,.85)*(1.-smoothstep(.019,.022,r));
  vec3 night=mix(vec3(.022,.048,.095),vec3(.002,.006,.02),smoothstep(.01,.46,h));
  vec2 cell=u.xz/(.25+h)*212.;
  float star=fract(sin(dot(floor(cell),vec2(63.427,47.515)))*4375.13);
  night+=vec3(.57,.74,.98)*smoothstep(.995,1.,star)*(1.-smoothstep(.03,.24,length(fract(cell)-.5)))*smoothstep(.12,.37,h);
  float moon=distance(u,normalize(vec3(-.5,.51,-1.)));
  night+=vec3(.74,.87,1.)*(1.-smoothstep(.022,.024,moon)+.12*exp(-moon*10.));
  sky=mix(night,sky,climate.x);
  vec3 overcast=mix(vec3(.31,.38,.45),vec3(.062,.092,.13),smoothstep(.02,.7,h))*(1.65-1.42*n);
  sky=mix(sky,overcast*(.13+.87*climate.x),climate.z);
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
 }`})
 let sky=new T.Mesh(new T.SphereGeometry(201,32,20),m)
 sky.frustumCulled=false;sky.renderOrder=-2;return sky
}

// Procedural reflection of the opposite skyline on car windows and shopfronts.
// The four room plates sit behind the mullions with a shallow parallax response.
export function glazing(base,room=false,level={value:0}){
 base.customProgramCacheKey=()=>room?'storefront':'glazing'
 base.onBeforeCompile=shader=>{
  shader.uniforms.streetLamps=level
  shader.vertexShader='varying vec3 place;varying vec3 outside;\n'+shader.vertexShader.replace('#include <project_vertex>',worldProject+instanceNormal)
  shader.fragmentShader='uniform float streetLamps; varying vec3 place;varying vec3 outside;\n'+shader.fragmentShader
  if(room)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   vec3 vu=normalize(cameraPosition-place);
   vec2 offset=vec2(dot(vu,vec3(outside.z,0.,-outside.x)),vu.y);
   vec2 sq=floor(vMapUv*2.)*.5;
   vec2 glassUV=clamp(vMapUv-offset*.057,sq+.007,sq+.493);
   diffuseColor*=texture2D(map,glassUV);
  `)
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', `
   vec3 N=normalize(outside);
   vec3 V=normalize(cameraPosition-place);
   vec3 R=reflect(-V,N);
   float path=atan(R.z,R.x)*4.45;
   float strip=floor(path);
   float randomH=fract(sin(strip*12.89)*459.128);
   float building=.135+.46*randomH;
   float windowG=step(.24,fract(path*7.))*step(.44,fract(R.y*19.));
   vec3 structure=mix(vec3(.032,.067,.095),vec3(.18,.16,.17),randomH)*(1.-.52*windowG);
   vec3 above=mix(vec3(.94,.48,.21),vec3(.156,.322,.52),smoothstep(.05,.69,R.y));
   vec3 env=mix(structure,above,smoothstep(building-.004,building+.004,R.y));
   env+=vec3(.59,.32,.11)*exp(-45.*abs(R.y-.055));
   env=mix(vec3(.02,.038,.065),env,smoothstep(-.16,.02,R.y));
   env*=1.-streetLamps*.83;
   float fres=pow(1.-abs(dot(V,N)),3.);
   `+(room?`
   outgoingLight=outgoingLight*(.84-.5*fres+streetLamps*.32)+env*(.16+.63*fres);
   `:`
   outgoingLight=outgoingLight*.39+env*(.32+.54*fres);
   `)+`
   #include <opaque_fragment>
  `)
 }
 return base
}

export function clearcoat(paint){
 paint.customProgramCacheKey=()=> 'polished'
 paint.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 place;varying vec3 outside;\n'+shader.vertexShader.replace('#include <project_vertex>',worldProject+instanceNormal)
  shader.fragmentShader='varying vec3 place; varying vec3 outside;\n'+shader.fragmentShader
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', `
   vec3 N=normalize(outside);
   vec3 V=normalize(cameraPosition-place);
   vec3 R=reflect(-V,N);
   float path=atan(R.z,R.x)*4.45;
   float randomH=fract(sin(floor(path)*12.89)*459.128);
   float building=.135+.46*randomH;
   float windowG=step(.24,fract(path*7.))*step(.44,fract(R.y*19.));
   vec3 structure=mix(vec3(.032,.067,.095),vec3(.18,.16,.17),randomH)*(1.-.52*windowG);
   vec3 above=mix(vec3(.97,.57,.27),vec3(.21,.36,.52),smoothstep(.05,.69,R.y));
   vec3 env=mix(structure,above,smoothstep(building-.008,building+.008,R.y));
   env+=vec3(.97,.53,.18)*exp(-23.*abs(R.y-.055));
   env=mix(vec3(.034,.026,.031),env,smoothstep(-.16,.02,R.y));
   float fres=pow(1.-abs(dot(V,N)),3.);
   float sunLight=pow(max(0.,dot(R,normalize(vec3(.216,.255,-1.)))),67.);
   outgoingLight+=env*(.17+.54*fres)+vec3(1.,.61,.22)*sunLight;
   #include <opaque_fragment>
  `)
 }
}
