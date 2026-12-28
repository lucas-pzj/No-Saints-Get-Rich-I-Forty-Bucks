import * as T from 'three'
import {poles,buildings} from './game.mjs'
import {avenues,lots} from './east.mjs'

// A half-metre per texel, with a dark margin outside Miraluz.
const W=448,H=256
export function lightMap(){
 const data=new Uint8Array(W*H*4)
 function pool(x,z,rx,rz,r,g,b){
  const u=(x+48)*2,v=(z+64)*2
  for(let j=Math.max(0,Math.floor(v-2*rz));j<=Math.min(H-1,v+2*rz);j++)
   for(let i=Math.max(0,Math.floor(u-2*rx));i<=Math.min(W-1,u+2*rx);i++){
    const d=((i+.5-u)/(2*rx))**2+((j+.5-v)/(2*rz))**2
    if(d>=1)continue
    const f=(1-d)**3,k=4*(i+j*W)
    data[k]=Math.min(255,data[k]+r*f)
    data[k+1]=Math.min(255,data[k+1]+g*f)
    data[k+2]=Math.min(255,data[k+2]+b*f)
    data[k+3]=255
   }
 }
 for(const [x,z] of poles)pool(x-Math.sign(x)*2.25,z,6.7,8,121,68,24)
 for(const x of avenues)for(const z of [-25.6,23.1])pool(x-3.56,z,7,9,130,86,45)
 for(const [x,z,w,d,,id] of buildings){
  const sign=Math.sign(x),edge=x-sign*(w/2+1.06)
  for(let i=1.35;i<d;i+=2.8)pool(edge,z-d/2+i,4.7,3.98,105,58,26)
  const hue={diner:[140,18,14],cinema:[155,35,18],motel:[24,99,115],depot:[31,80,74],shop:[108,21,65]}[id]
  if(hue)pool(edge-sign*1.14,z,4.65,7,...hue)
 }
 for(const [x,z,w,d,,id] of lots){
  if(id==='fountain')continue
  const side=x>147||x===39,dir=z>0?-1:1,len=side?d:w
  for(let i=1.3;i<len;i+=2.85){
   const u=i-len/2
   pool(side?x-w/2-1:x+u,side?z+u:z+dir*(d/2+1),side?4.7:4,side?4:4.7,...(id==='bank'||id==='radio'?[32,78,94]:[111,57,25]))
  }
 }
 const map=new T.DataTexture(data,W,H)
 map.magFilter=map.minFilter=T.LinearFilter
 map.needsUpdate=true
 return map
}

// Assign one stable room per pane, before the facade is merged.
export function roomSeed(matrix){
 const m=matrix.elements
 const r=Math.sin(m[12]*19.73+m[13]*6.24+m[14]*9.7)*3234.77
 return r-Math.floor(r)
}
export function apartmentWindows(mat,level){
 mat.customProgramCacheKey=()=> 'apartment'
 mat.onBeforeCompile=shader=>{
  shader.uniforms.streetLamps=level
  shader.vertexShader='attribute float roomKey; varying float roomId;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroomId=roomKey;')
  shader.fragmentShader='uniform float streetLamps; varying float roomId;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 paneUV=vMapUv;
   float shade=fract(roomId*17.1);
   float litRoom=streetLamps*smoothstep(.54,.55,roomId);
   float blinds=smoothstep(.57+.36*shade,.59+.36*shade,paneUV.y);
   float drape=1.-smoothstep(.05,.07,min(paneUV.x,1.-paneUV.x)-.24*fract(roomId*7.2));
   float weave=.51+.22*cos(paneUV.x*62.);
   float furniture=1.-smoothstep(.12,.16,paneUV.y-.13*step(.5,fract(roomId*5.+paneUV.x)));
   vec3 tint=mix(vec3(1.,.46,.16),vec3(.48,.78,1.),step(.78,shade));
   float curtain=mix(1.,weave,drape)*mix(1.,.28+.09*cos(paneUV.y*135.),blinds);
   vec2 lamp=paneUV-vec2(.34+.32*shade,.61);
   float glow=1./(1.+23.*dot(lamp,lamp));
   outgoingLight+=litRoom*tint*(.17+.77*glow)*curtain*(1.-.91*furniture);
   outgoingLight*=1.-.54*(1.-smoothstep(.009,.021,abs(paneUV.x-.5)));
   #include <opaque_fragment>
  `)
 }
}

// Share the road grain and the light map across all painted markings.
export function roadPaint(uniforms){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.81})
 mat.customProgramCacheKey=()=> 'worn-paint'
 mat.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,uniforms)
  shader.vertexShader='varying vec3 paintPos;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\npaintPos=(modelMatrix*vec4(transformed,1.)).xyz;')
  shader.fragmentShader='varying vec3 paintPos; uniform sampler2D speck; uniform sampler2D cityGlow; uniform float lighting;\n'+shader.fragmentShader
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 pointXZ=paintPos.xz;
   vec3 cracks=texture2D(speck,pointXZ*.27).rgb;
   float stain=texture2D(speck,pointXZ*.098).g;
   float axle=min(abs(pointXZ.x),min(abs(pointXZ.x-52.),min(abs(pointXZ.x-96.),abs(pointXZ.x-142.))));
   float tire=1.-smoothstep(.05,.32,abs(abs(axle-1.93)-.65));
   float bare=smoothstep(.57,.74,.56*cracks.r+.44*cracks.g+.22*(stain-.5)+.086*tire);
   outgoingLight*=mix(.67+.38*cracks.b-.22*tire,.105,bare);
   outgoingLight+=lighting*texture2D(cityGlow,(pointXZ+vec2(48.,64.))/vec2(224.,128.)).rgb*.64;
   #include <opaque_fragment>
  `)
 }
 return mat
}

// Use the same light field on Jayley, with no extra shadow-casting lights.
export function streetTint(model,map){
 const entries=[]
 model.traverse(o=>{
  if(o.isMesh&&o.material.emissive)entries.push([o.material,o.material.emissive.clone()])
 })
 const {width,height,data}=map.image
 const tint=new T.Color()
 return (x,z,level)=>{
  const u=(x+48)*2-.5,v=(z+64)*2-.5
  const i=Math.floor(u),j=Math.floor(v)
  tint.setRGB(0,0,0)
  if(level>0&&i>=0&&j>=0&&i<width-1&&j<height-1){
   for(let a=0;a<2;a++)for(let b=0;b<2;b++){
    const k=4*((j+b)*width+i+a)
    const f=(1-Math.abs(u-i-a))*(1-Math.abs(v-j-b))*level/255
    tint.r+=f*data[k];tint.g+=f*data[k+1];tint.b+=f*data[k+2]
   }
  }
  for(const [m,base] of entries){
   m.emissive.copy(tint).multiply(m.color).multiplyScalar(m.map?.084:.28).add(base)
  }
 }
}
