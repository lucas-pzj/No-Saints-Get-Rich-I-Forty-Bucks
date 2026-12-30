import * as T from 'three'
import {interiorKit} from './interiorKit.mjs'
import {rise,steps,run,top} from './stairs.mjs'
import {allSpaces,levels} from './floors.mjs'

const ink=0x142331,cream=0xffedcc
export function stairwell(store,surface){
 const kit=interiorKit(store,surface)
 const {root,box,bar,cyl,sign,tile,batch,pieces,resources,own}=kit
 const club=['club','arcade','radio','photo','cinema'].includes(store)
 const wood=['hotel','suites','bar','bakery','cafe','motel'].includes(store)
 const [wall,trim,floor,light]=club?[0x241d43,0xef4289,0x443463,0xff6694]:
 wood?[0x6a3730,0xd19351,0xa46b47,0xffbc66]:
 ['bank','lola','florist'].includes(store)?[0x175357,0xd2a55c,0xbaa987,0xffd485]:
 [0x34506a,0xe88d39,0x74818d,0x96edff]
 const groups=[],last=2*top(store)
 const stone=new T.Color(floor)
 function group(k,kind){
  const g=new T.Group();root.add(g);g.position.y=k*rise
  groups.push({k,kind,g});return g
 }
 // A shared, low-resolution studio environment for polished rails.
 const data=new Uint8Array(64*32*4)
 for(let y=0;y<32;y++)for(let x=0;x<64;x++){
  const stripe=(x%16<3&&y>14&&y<25)||y===20
  data.set(stripe?[255,214,162,255]:[24+y*2,36+y*2,51+y*2,255],4*(64*y+x))
 }
 const env=own(new T.DataTexture(data,64,32));env.mapping=T.EquirectangularReflectionMapping;env.needsUpdate=true
 const metal=own(new T.MeshStandardMaterial({metalness:.59,roughness:.27,envMap:env}))
 function finish(g){
  batch(pieces.splice(0),g)
  for(const o of g.children){
   if(!o.isInstancedMesh)continue
   if(o.geometry===kit.drum)o.material=metal
   o.castShadow=!o.material.isMeshBasicMaterial
  }
 }
 const beam=own(new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,uniforms:{tint:{value:new T.Color(light)}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;uniform vec3 tint;void main(){float a=1.-smoothstep(.0,.5,abs(v.x-.5));gl_FragColor=vec4(tint,.34*a*a*v.y*v.y);}'
 }))
 const cone=own(new T.PlaneGeometry(2.4,2.7))
 const base=group(0,'pad')
 for(let i=0;i<9;i++)for(let j=0;j<6;j++)
  tile(wood,-1.64+i*.71,-.19,(j-2.5)*.92,.706,.16,.915,stone.clone().multiplyScalar(.51))
 box(3.24,.8,0,2.38,1.8,5.51,wall)
 for(let i=0;i<8;i++)box(2.2+i*.29,.78,2.77,.25,1.51,.06,ink)
 finish(base)
 const doors=[]
 for(let k=0;k<=last;k++){
  const right=k%2,x=right?3.22:-3.45,w=right?2.44:2.9
  const pad=group(k,'pad')
  for(let i=0;i<4;i++)for(let j=0;j<6;j++)
   tile(wood,x+(i-1.5)*w/4,-.085,(j-2.5)*.92,w/4-.006,.17,.915,stone.clone().multiplyScalar(.88+.09*Math.sin(i+3*j)))
  box(x,-.18,0,w,.06,5.52,ink)
  if(k===0||k===last){
   const lane=k===0?-1.48:1.48
   for(let j=0;j<=8;j++)cyl(-2.01,.48,lane+(j-4)*.3,.04,.96,.04,trim)
   box(-2.01,.99,lane,.09,.08,2.52,trim)
  }
  if(!right){
   const door=new T.Group();pad.add(door);doors.push({door,k})
   for(const side of [-1,1]){
    box(x+side*.85,1.24,-2.62,.105,2.48,.21,trim)
    box(x+side*1.14,1.63,-2.61,.14,.53,.14,light,true)
   }
   box(x,2.51,-2.62,1.81,.11,.21,trim)
   const tag=sign(x,2.93,-2.62,2.62,.39,k?allSpaces[levels[store][k/2]].title:'RÉCEPTION',ink,cream)
   pad.add(tag)
   finish(pad)
   box(x,1.23,-2.65,1.59,2.46,.13,ink)
   for(let j=0;j<6;j++)box(x+(j-2.5)*.249,1.19,-2.57,.225,2.25,.04,wall)
   box(x,1.63,-2.53,1.26,.49,.05,trim)
   const num=sign(x,1.63,-2.49,1.21,.44,k?String(k/2).padStart(2,'0'):'RDC',ink,light)
   door.add(num);cyl(x+.58,1.04,-2.41,.054,.46,.054,trim)
   finish(door)
  }else finish(pad)
  if(k===last)break
  const flight=group(k,'run'),dir=right?-1:1,z=1.48*dir,dx=run*2/steps,dy=rise/steps
  for(let j=0;j<steps;j++){
   const px=dir*(-run+dx*(j+.5)),h=dy*(j+1)
   tile(wood,px,h-.11,z,dx,.22,2.43,stone.clone().multiplyScalar(.97-.07*(j%2)))
   box(px-dir*.185,h-.024,z,.032,.044,2.43,trim)
   box(px-dir*.202,h-.084,z,.012,.019,2.29,light,true)
   for(const side of [-1,1])cyl(px,h+.43,z+side*1.17,.034,.93,.034,trim)
  }
  for(const side of [-1,1])for(const offset of [-.135,.51,.98]){
   const rz=z+side*1.17
   bar([-dir*run,offset,rz],[dir*run,offset+rise,rz],offset<0?.15:offset>.8?.074:.025,offset<0?ink:trim)
  }
  finish(flight)
 }
 for(let k=0;k<=last;k+=2){
  const wallGroup=group(k,'wall')
  box(-.23,1.8,-2.86,9.42,3.6,.18,wall)
  for(const y of [.13,.96,3.46])box(-.23,y,-2.735,9.42,.062,.08,trim)
  for(let j=0;j<24;j++)box(-4.75+j*.39,.53,-2.74,.34,.73,.067,ink)
  // Recessed windows with a layered skyline.
  for(let j=0;j<3;j++){
   const x=-1.05+j*2.08
   box(x,2.09,-2.72,1.96,2.42,.11,ink)
   for(let n=0;n<12;n++){
    const c=new T.Color(club?0xc33a79:0xff9a62).lerp(new T.Color(0x26366b),n/11)
    box(x,1.08+n*.184,-2.651,1.79,.185,.021,c,true)
   }
   for(let n=0;n<9;n++){
    const h=.38+.82*Math.abs(Math.sin(82*n+3*j+k)),a=x-.79+n*.197
    box(a,1+h/2,-2.614,.201,h,.036,ink)
    for(let i=0;i<3;i++)if((n+i+j)%3)box(a,.92+h-i*.12,-2.589,.095,.044,.014,light,true)
   }
   for(const offset of [-.9,0,.9])box(x+offset,2.08,-2.55,.055,2.31,.09,trim)
   box(x,2.64,-2.55,1.86,.05,.09,ink)
   box(x,.95,-2.5,2,.083,.32,trim)
   box(x,3.34,-2.45,1.57,.055,.16,light,true)
   const shaft=new T.Mesh(cone,beam);shaft.position.set(x,1.98,-2.32);wallGroup.add(shaft)
  }
  for(const side of [-1,1]){
   const edge=side>0?4.5:-4.96
   box(edge,1.8,0,.12,3.6,5.63,wall)
   for(let i=0;i<14;i++){
    const z=(i-6.5)*.39
    box(edge-side*.08,.5,z,.08,.84,.35,ink)
    box(edge-side*.08,2.16,z,.08,2.25,.35,side===1&&i>3&&i<10?ink:wall)
   }
   for(const y of [.08,.95,3.4])box(edge-side*.13,y,0,.13,.06,5.54,trim)
   for(const z of [-1.52,1.52]){
    box(edge-side*.16,2.27,z,.12,1.05,.16,trim)
    box(edge-side*.23,2.27,z,.08,.89,.12,light,true)
   }
   if(side===1&&k<last){
    const tag=sign(4.29,3.12,0,2.25,.52,'↑  '+(k/2+1)+'    /    '+(k/2||'RDC')+'  ↓',ink,light)
    tag.rotation.y=-Math.PI/2;wallGroup.add(tag)
   }
  }
  finish(wallGroup)
  const front=group(k,'front')
  box(-.23,1.8,2.86,9.42,3.6,.18,wall)
  for(const y of [.12,1,3.45])box(-.23,y,2.72,9.42,.07,.07,trim)
  for(let i=0;i<12;i++){
   const x=-4.5+i*.78
   box(x,2.21,2.72,.72,2.19,.06,ink)
   box(x,2.21,2.67,.67,2.1,.04,wall)
   if(i%3===0)box(x,2.26,2.58,.11,1.31,.1,light,true)
  }
  if(k===last)box(-.23,3.65,0,9.42,.15,5.7,ink)
  finish(front)
 }
 const fill=new T.PointLight(light,6,6)
 root.add(fill)
 return {root,store,update(q,y){
  for(const {k,g,kind} of groups){
   const delta=k*rise-y
   g.visible=kind==='front'?q.view===1&&delta<4&&delta> -6:
    kind==='wall'?delta<4&&delta> -6:delta>=-4.9&&
    (q.view===1||delta<.44||kind==='run'&&k%2&&delta<1.81&&q.view!==2||
     kind==='pad'&&delta<1.81&&(k%2?q.x>-.8:q.z<0))
  }
  for(const {door,k} of doors)door.position.x=k===q.flight?-1.57*(q.opening||0):0
  fill.position.set(q.x,y+2.35,-.3)
 },dispose(){for(const r of resources)r.dispose()}}
}
