import * as T from 'three'
import {interiorKit} from './interiorKit.mjs'
import {annexes} from './floors.mjs'
import {machine} from './workshop.mjs'

const ink=0x142337,ivory=0xffebce,gold=0xfeb45b,wood=0x854536,steel=0x839497,teal=0x198b78,yellow=0xffce42
const tones=[0xd74d43,gold,0x297979,0xe9ddd1,0x336dbe,0xa05d78,0x513342]
const themes={
 sea:[0x1b636b,0x5cdad5,0xa6896b],oak:[0x5f3630,0xffb03f,0x905637],
 rail:[0x315066,0xffae33,0x697b87],pop:[0x402147,0xff4c94,0x653665],
 cherry:[0x762938,0xf45336,0x726268],ink:[0x172039,0x56bdf6,0x414459],
 fern:[0x244e40,0xd8bc59,0x997655],sun:[0xaa5831,0xffce68,0xbe8159],
 rose:[0x9a4150,0xf9a47e,0xc88976],red:[0x41182b,0xf42827,0x502e37]
}
const PI=Math.PI
export function makeAnnex(id,surface,pool){
 const room=annexes[id],{level,store,theme,title,kind}=room
 const [wall,accent,floor]=themes[theme]
 const kit=interiorKit(id,surface)
 const {root,box,oval,hoop,cyl,disc,bar,sign,batch,pieces,resources}=kit
 const dark=['pop','ink','red'].includes(theme)
 const coastal=['beach','lake','port','farm'].includes(store)
 const seed=title.length+store.charCodeAt(0)+level
 // Cutaways are limited to the wall facing the external cameras.
 const shell=new T.Group();root.add(shell)
 box(0,2.1,4.46,13,4.21,.16,wall)
 box(0,4.3,0,13,.17,9,ink)
 for(let s of [-1,1]){
  box(s*.56,1.31,4.31,1.1,2.62,.12,ink)
  box(s*.56,1.49,4.21,.97,2.08,.08,steel)
  box(s*.16,1.32,4.14,.056,.57,.062,ivory)
  for(let j=0;j<3;j++){
   box(s*(2.14+j*1.72),2.16,4.31,1.57,2.5,.07,ink)
   for(let k=0;k<8;k++)box(s*(2.14+j*1.72),1.2+k*.27,4.23,1.41,.11,.08,wall)
  }
 }
 batch(pieces.splice(0),shell)
 const exit=sign(0,3.04,4.28,1.45,.42,'SORTIE',0x116c61)
 exit.rotation.y=PI;shell.add(exit)
 box(0,-.106,0,12.95,.18,9,ink);batch(pieces.splice(0),root);root.userData.base=root.children.at(-1)
 const rows=coastal||theme==='oak'?22:12
 for(let i=0;i<rows;i++)for(let j=0;j<12;j++){
  const n=rows===22?6:12
  if(j>=n)break
  let c=new T.Color(floor).multiplyScalar(.82+.15*Math.cos(i*13+j*31))
  if(['grill','oven','mixer'].includes(kind))c=(i+j)%2?ivory:0x435969
  kit.tile(rows===22,(j-(n-1)*.5)*12.9/n,-.031,9*((i+.5)/rows-.5),12.9/n-.012,.062,9/rows-.012,c)
 }
 box(0,2.1,-4.51,13,4.3,.16,wall)
 box(0,.61,-4.382,12.91,1.21,.11,ink)
 for(let a of [-1,1]){
  box(6.47*a,2.12,0,.15,4.24,9,wall)
  box(6.36*a,.6,0,.13,1.2,9,ink)
  for(let y of [.13,1.24,3.91]){
   box(a*6.32,y,0,.094,.069,8.94,accent,y>3)
   box(0,y,-4.3,12.8,.069,.094,accent,y>3)
  }
  for(let j=0;j<7;j++){
   const z=j*1.34-4
   box(a*6.31,2.5,z,.16,2.56,.111,wood)
   if(j===3||j===4)continue
   box(a*6.29,2.5,z+.63,.08,1.99,1.09,ink)
   for(let k=0;k<8;k++)box(a*6.21,1.7+.22*k,z+.63,.065,.09,1,dark?wall:steel)
  }
  // Pendant lamps out of the line of sight of the trailing camera.
  for(let i=0;i<2;i++){
   const x=a*(2.82+2.55*i)
   cyl(x,3.91,-2.16,.037,.66,.037,ink)
   cyl(x,3.53,-2.16,.68,.22,.68,ink)
   cyl(x,3.412,-2.16,.61,.038,.61,dark?accent:ivory,true)
  }
 }
 if(level||coastal){
  // A miniature landscape in the window recess. Layered silhouettes
  // shift relative to the frame as the player moves.
  const night=dark||level>=4
  box(0,2.43,-4.32,6.11,2.89,.12,ink)
  for(let j=0;j<14;j++){
   const sky=new T.Color(night?0xe77568:0xff9a62).lerp(new T.Color(night?0x202043:0x64b5d3),Math.min(1,j/12))
   box(0,1.22+j*.185,-4.233,5.84,.187,.044,sky,true)
  }
  disc((seed%3-1)*1.71,2.89,-4.172,night?.52:.89,.037,night?0xffe6aa:0xffdf8d,true)
  for(let i=0;i<24;i++){
   const x=(i-11.5)*.24
   const h=coastal?.48+.52*Math.cos(2.4+x)**2:.59+1.01*Math.sin(i+seed)**4
   box(x,1.19+h/2,-4.11,.25,h,.07,night?0x342441:0x41586b)
   if(!coastal){
    for(let j=0;j<h*4-1;j++)if((i+j+seed)%3)box(x,1.36+j*.22,-4.062,.116,.067,.025,night?gold:0x8dbabc,true)
   }else if(i%3===0)oval(x,1.19+h,-4.06,.53,.42,.074,0x336b53)
  }
  if(coastal){
   box(0,1.47,-4,5.8,.63,.03,store==='farm'?0xb2a047:0x329dba)
   for(let i=-5;i<=5;i++)box(.46*i,1.34+.3*Math.sin(i*3)**2,-3.97,.29,.031,.019,ivory)
  }
  for(let s of [-1,1]){
   box(0,2.47+s*1.36,-3.94,6.19,.079,.13,steel)
   for(let j=0;j<2;j++)box(s*(.966+j*1.97),2.49,-3.93,.074,2.77,.16,ink)
  }
 }else{
  for(let i=-12;i<=12;i++)box(.248*i,2.38,-4.29,.116,2.51,.11,dark?ink:wood)
  box(0,3.396,-4.12,5.847,.782,.184,ink)
  sign(0,3.404,-4.016,5.73,.723,title.toUpperCase(),ink,ivory)
  for(const a of [-1,1])box(0,3.402+a*.398,-4.017,5.87,.044,.057,accent,true)
 }
 const [cx,cz,ww,dd]=room.work
 // Painted work zones, textile rugs and venue-specific wall finishes.
 if(['rail','cherry','red'].includes(theme)||['lift','motor','winch','belt','vault'].includes(kind)){
  for(let a of [-1,1]){
   box(cx,.014,cz+a*(dd/2+.24),ww+.59,.009,.057,yellow)
   box(cx+a*(ww/2+.27),.014,cz,.057,.009,dd+.48,yellow)
   for(let j=0;j<10;j++)box(cx+a*(ww/2+.42),.016,cz-dd/2+j*dd/9,.191,.011,.077,yellow).rotation.y=a*.616
  }
  for(const a of [-1,1])for(let i=0;i<5;i++){
   const h=1.6+i*.29
   box(a*4.68,h,-4.223,3.02,.049,.18,steel)
  }
 }else{
  for(const a of [-1,1]){
   box(cx,.012,cz+a*(dd/2+.52),ww+.975,.006,.062,accent)
   box(cx+a*(ww/2+.49),.012,cz,.065,.006,dd+1.104,accent)
   for(let k=0;k<8;k++)box(cx+(k-3.5)*.198,.013,cz+a*(dd/2+.36),.076,.007,.08,ivory).rotation.y=.785
  }
 }
 if(['bag','bike','drums','pinball','console','mic'].includes(kind)){
  for(let a of [-1,1]){
   const u=a*2.965
   for(let j=0;j<3;j++){
    box(u+a*.124*j,2.34,-3.853,.055,2.805,.048,j===1?ivory:accent,true)
    box(u+a*1.1,3.741-j*.117,-3.78,2.25,.04,.05,j===1?ivory:accent,true)
   }
   for(let j=0;j<8;j++){
    let height=.144+.45*Math.sin(j+level)**2
    box(a*(1.042+j*.214),.072,-2.712,.136,.092,.146,ink)
    box(a*(1.042+j*.214),height*.5,-4.235,.133,height,.087,j%3===0?ivory:accent,true)
   }
  }
 }
 if(['mist','flowers'].includes(kind)){
  for(let a of [-1,1])for(let j=0;j<3;j++){
   let x=a*(2.43+j*1.249),h=2.914+j*.187
   for(let k of [-1,1])bar([x,4.27,-1.13],[x+k*.291,h+.096,-1.13],.019,gold)
   cyl(x,h,-1.13,.728,.327,.72,wood)
   for(let k=0;k<14;k++){
    const u=x+.281*Math.sin(k*2.38),v=-1.13+.263*Math.cos(k*2.38)
    oval(u,h+.172,v,.245,.512,.133,k%2?teal:0x61b453).rotation.z=Math.sin(k)
    if(k%2)oval(u,h-.193,v,.15,.41+.367*Math.cos(k)**2,.16,0x346138)
   }
  }
 }
 if(kind==='scope'){
  for(let a of [-1,1]){
   for(let i=1;i<=13;i++){
    let x=a*(3.25+(i%6)*.49),y=2.64+.933*Math.sin(i*i)
    disc(x,y,-4.232,i%3?.068:.107,.036,ivory,true)
   }
   for(let i=0;i<7;i++)box(a*.863*(i+1),.019,.72,.67,.011,.042,accent,true)
  }
 }
 if(['grill','oven','mixer'].includes(kind)){
  for(let i=0;i<11;i++)for(let j=0;j<4;j++)box((i-5)*.521,1.278+j*.446,-4.079,.508,.439,.056,j===2?wall:ivory)
  for(let a of [-1,1]){
   box(a*2.249,2.641,-3.974,1.35,.055,.098,ink)
   for(let j=-1;j<=1;j++){
    const u=a*2.25+j*.411
    box(u,2.41,-3.908,.052,.427,.068,ink)
    disc(u,2.108,-3.901,.351,.119,steel)
    disc(u,2.108,-3.818,.261,.05,ink)
   }
  }
 }
 const shade=(x,z,w,d)=>{
  for(let n=0;n<3;n++)box(x,.002+n*.001,z,w+.14-n*.14,.002,d+.15-n*.14,new T.Color(floor).multiplyScalar(.59-.125*n))
 }
 function shelving({type,x,z,w,d}){
  const front=z+d/2,sw=w/3
  shade(x,z,w,d)
  const paint=i=>tones[Math.abs(i+seed)%tones.length]
  if(type==='plant'||['plants','flowers','palms','pots'].includes(type)){
   for(let j=-1;j<=1;j++){
    const u=x+j*w*.32,h=type==='palms'?1.5:.62+(j+1)*.2
    cyl(u,.32,z,w*.234,.64,w*.234,type==='pots'?wood:ivory)
    cyl(u,.616,z,w*.25,.097,w*.25,accent)
    for(let i=0;i<9;i++){
     const a=i*2.39,y=h*(.82+.31*Math.sin(i+1)),dx=Math.sin(a)*.38,dz=Math.cos(a)*.28
     bar([u,.51,z],[u+dx,y+.58,z+dz],.023,0x22654e)
     oval(u+dx,.51+y*.86,z+dz,.236,y*.88,.18,i%2?0x428951:0x1c5738).rotation.z=-dx*1.8
     if(type==='flowers')oval(u+dx,.57+y,z+dz,.24,.21,.23,paint(i))
    }
   }
   return
  }
  if(type==='seat'||type==='seats'||type==='couch'){
   box(x,.34,z,w,.46,d,wall)
   box(x,.88,z-d*.38,w,.76,d*.245,wall).rotation.x=-.135
   for(let i=-1;i<=1;i++){
    box(x+i*sw,.59,z+.12,sw-.03,.13,d*.78,type==='seats'?wood:wall)
    if(i)box(x+i*w*.33,.88,z-.03,.43,.42,.17,i<0?ivory:accent).rotation.z=.22*i
   }
   return
  }
  if(type==='cases'||type==='boxes'||type==='sacks'||type==='kegs'){
   for(let i=-1;i<=1;i++){
    const u=x+i*sw
    if(type==='kegs'){
     cyl(u,.61,z,sw*.91,1.17,sw*.91,wood)
     for(const y of [.1,.91,1.15])cyl(u,y,z,sw*.94,.08,sw*.94,steel)
    }else if(type==='sacks'){
     for(let j=0;j<3;j++)oval(u,.26+j*.4,z,sw*1.03,.53,.99,i?0xcf9d5a:ivory)
    }else{
     const bag=type==='cases',h=bag?.43:.68
     for(let k=0;k<(i?2:1);k++){
      const y=.04+h*(k+.5)
      box(u,y,z,sw-.061,h-.02,d*.76,bag?paint(k+i):0xba8156)
      for(let a of [-1,1])box(u+a*sw*.277,y,z,.055,h,d*.78,bag?ink:wood)
      box(u,y,front-d*.113,sw*.4,.116,.031,ivory)
      if(bag)box(u,y+h*.52,z,.285,.051,.08,ink)
     }
    }
   }
   return
  }
  if(type==='table'){
   box(x,.71,z,w,.11,d,wood)
   for(let a of [-1,1])for(let b of [-1,1])box(x+a*w*.43,.36,z+b*d*.36,.075,.72,.075,ink)
   for(let i=-1;i<=1;i++)box(x+i*.46,.79,z,.34,.048,.51,paint(i)).rotation.y=i*.4
   return
  }
  if(type==='clothes'||type==='boards'||type==='fish'){
   for(let a of [-1,1])box(x+a*w*.475,1,z,.05,2,.05,steel)
   box(x,2,z,w,.06,.06,steel)
   for(let i=-2;i<=2;i++){
    const u=x+i*w*.177,c=paint(i)
    if(type==='boards')oval(u,1.29,z,.46,2.54,.18,c).rotation.z=.13
    else if(type==='fish'){
     cyl(u,1.33,z,.032,2.62,.036,i%2?ink:gold).rotation.z=.087
     disc(u,.67,z+.04,.184,.085,steel)
    }else{
     hoop(u,1.93,z,.18,gold)
     box(u,1.28,z,w*.152,1.187,.66,c).rotation.y=-.23
     box(u,1.69,z+.34,.23,.089,.03,ivory)
    }
   }
   return
  }
  const h=type==='speakers'?2.54:type==='games'?2.18:2.26
  box(x,h/2,z,w,h,d*.85,ink)
  for(let j=0;j<4;j++)box(x,.07+j*(h-.15)/3,front-.19,w,.076,.4,steel)
  for(let i=-1;i<=1;i++){
   const u=x+sw*i
   if(['fridge','lockers','safes','mail','files'].includes(type)){
    const rows={fridge:1,lockers:2,safes:3,mail:6,files:4}[type]
    for(let j=0;j<rows;j++){
     let y=(j+.5)*h/rows
     box(u,y,front,sw-.036,h/rows-.046,.08,type==='fridge'?ivory:type==='mail'?paint(j):steel)
     box(u,y+.064,front+.059,sw*.41,.046,.039,ink)
     box(u,y-.047,front+.067,.19,.045,.066,gold)
     if(type==='safes')disc(u-.21,y,front+.075,.165,.068,ink)
    }
   }else if(type==='games'||type==='servers'||type==='amps'){
    box(u,1.11,front,sw-.048,2.14,.22,wall)
    if(type==='games'){
     box(u,1.51,front+.12,sw*.82,.69,.041,ink)
     box(u,.96,front+.127,sw,.23,.216,ink)
     for(let j=0;j<3;j++)cyl(u+.12*j-.11,1.11,front+.19,.075,.079,.075,paint(j))
    }
    for(let j=0;j<6;j++){
     let y=type==='games'?1.28+j*.085:.37+j*.278
     box(u,y,front+.16,sw*.69,.059,.03,j%2?accent:0x77edc8,true)
    }
   }else if(type==='speakers'||type==='tires'||type==='films'||type==='weights'){
    for(let j=0;j<3;j++){
     const y=.435+j*(h-.15)/3,r=Math.min(.656,sw*.92)
     disc(u,y,front-.024,r,.16,type==='films'?steel:ink)
     hoop(u,y,front+.048,r,type==='speakers'?steel:0x333340)
     disc(u,y,front+.124,r*.33,.057,type==='weights'?steel:accent)
    }
   }else for(let j=0;j<3;j++){
    let y=.138+j*.702
    if(type==='towels'||type==='linen'){
     for(let k=0;k<4;k++)box(u,y+.069+k*.14,front-.125,sw-.08,.124,.38,paint(j+k))
    }else if(type==='bar'||type==='paint'||type==='kitchen'){
     for(let n=-1;n<=1;n++){
      const v=u+sw*n*.245
      cyl(v,y+.185,front,.158,.36,.158,paint(i+n))
      cyl(v,y+.369,front,.073,.22,.073,steel)
      cyl(v,y+.167,front,.162,.13,.162,ivory)
     }
    }else if(type==='fruit'||type==='bread'){
     for(let k=-1;k<=1;k++)oval(u+k*sw*.27,y+.21,front,sw*.286,type==='bread'?.44:.235,.311,type==='bread'?gold:paint(j))
    }else if(type==='photos'){
     box(u,y+.28,front,sw*.86,.52,.06,ivory)
     box(u,y+.28,front+.039,sw*.76,.43,.02,paint(i+j))
     disc(u,y+.296,front+.066,.25,.02,gold)
    }else if(type==='tools'){
     for(let k=-1;k<=1;k++){
      const v=u+sw*.28*k
      box(v,y+.28,front,.049,.4,.13,steel)
      box(v,y+.17,front,.09,.19,.16,paint(i+j))
      hoop(v,y+.49,front,.13,steel)
     }
    }else{
     for(let k=0;k<7;k++){
      let a=sw*(k-3)/7,h=.38+.2*Math.abs(Math.sin(k*i+j))
      box(u+a,y+h*.5,front,sw*.124,h,.109,paint(k+j))
      box(u+a,y+.13,front+.061,sw*.104,.027,.02,ivory)
     }
    }
   }
  }
 }
 room.furniture.forEach(shelving)
 const [x,z,w,d]=room.work
 shade(x,z,w,d)
 const device=machine(kit,room,pool,accent,wall)
 const lights=new T.PointLight(accent,6.2,9,1.48)
 lights.position.set(x,2.91,z+.44);root.add(lights)
 const strip=sign(0,.017,3.54,2.12,.42,'SORTIE',ink,ivory);strip.rotation.x=-PI/2
 batch(pieces,root)
 return {root,host:false,update(t,first,enabled,actor){
  shell.visible=first
  device.update(t,enabled,actor)
  lights.intensity=enabled?10.4:3.76
 },dispose(){for(const item of resources)item.dispose()}}
}
