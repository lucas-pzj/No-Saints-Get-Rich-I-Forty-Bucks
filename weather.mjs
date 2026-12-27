import * as T from 'three'
const clamp=x=>Math.max(0,Math.min(1,x))
function smooth(a,b,x){const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
export const clockRate=1
// One front every six game hours. Sky darkens ahead of the rain and the road dries slowly.
export function climate(mins){
 const day=((mins%1440)+1440)%1440,phase=(day+320)%360
 const rain=smooth(16,30,phase)*(1-smooth(56,74,phase))
 const cloud=smooth(0,22,phase)*(1-smooth(66,94,phase))
 const wet=smooth(16,36,phase)*(1-smooth(70,139,phase))
 const daylight=smooth(310,410,day)*(1-smooth(1110,1210,day))
 const noon=smooth(365,495,day)*(1-smooth(1010,1120,day))
 const lamps=clamp(1.25*(1-daylight)+.52*cloud)
 const label=rain>.08?'Pluie':cloud>.4?'Couvert':daylight<.22?'Nuit claire':noon<.45?(day<720?'Aube':'Crépuscule'):'Ciel dégagé'
 return {day,daylight,noon,lamps,cloud,rain,wet,label}
}
export function nextTime(mins,target){
 const span=target==='rain'?360:1440
 return mins+span-((mins-(target==='rain'?75:target))%span+span)%span
}
export function lighting(sun,ambient,fog,w){
 const {day,daylight:d,noon:n,cloud:c}=w
 const a=(day-720)*Math.PI/780
 const y=Math.max(.19,Math.cos(a))
 const direction=new T.Vector3(.216+.47*Math.cos(a),y,-Math.sin(a)).normalize()
 sun.position.copy(sun.target.position).addScaledVector(direction,54)
 sun.intensity=.44+d*(3.28+n*.49)*(1-.88*c)
 sun.color.set(0xffcc90).lerp(new T.Color(0xfff2dc),n).lerp(new T.Color(0xc0ddff),1-d*(1-c))
 ambient.intensity=1.09+.66*d+.2*c
 ambient.color.set(0x719bdf).lerp(new T.Color(0xe0ebff),d)
 ambient.groundColor.set(0x5e4d72).lerp(new T.Color(0xd39883),d).lerp(new T.Color(0x939fae),c*.5)
 fog.color.set(0x162639).lerp(new T.Color(0xf3b695).lerp(new T.Color(0xbde2fa),n),d)
 fog.color.lerp(new T.Color(0x24364a).lerp(new T.Color(0x899aa7),d),c)
 fog.density=.0091+.008*c+.008*w.rain
 return direction
}
export function shower(mobile){
 const count=mobile?1300:2850,geo=new T.BufferGeometry(),pts=[]
 let seed=812
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<count;i++){
  const x=random()*24,z=random()*24,y=random()*14
  pts.push(x,y,z,x,y,z)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 geo.setAttribute('tip',new T.Float32BufferAttribute(Array.from({length:count*2},(_,i)=>i%2),1))
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{eye:{value:new T.Vector3()},now:{value:0},amount:{value:0}},
 vertexShader:`attribute float tip; uniform vec3 eye;uniform float now;varying float alpha;
 void main(){
  vec3 size=vec3(24.,14.,24.);
  vec3 wind=vec3(1.7,-13.5,.4);
  vec3 drop=mod(position+wind*now-eye+size*.5,size)-size*.5;
  float fade=(1.-smoothstep(7.,11.,length(drop.xz)))*smoothstep(.35,2.1,length(drop));
  vec3 p=eye+drop+wind*tip*.025;
  alpha=fade*smoothstep(-.1,.14,p.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
 fragmentShader:`varying float alpha;uniform float amount;
 void main(){gl_FragColor=vec4(.76,.87,1.,alpha*.48*amount);}`})
 const lines=new T.LineSegments(geo,mat)
 lines.frustumCulled=false;lines.renderOrder=401
 return {lines,update(cam,t,w){
  lines.visible=!!w&&w.rain>.01
  if(!lines.visible)return
  geo.setDrawRange(0,2*Math.ceil(count*w.rain))
  mat.uniforms.eye.value.copy(cam.position);mat.uniforms.now.value=t;mat.uniforms.amount.value=Math.sqrt(w.rain)
 }}
}
