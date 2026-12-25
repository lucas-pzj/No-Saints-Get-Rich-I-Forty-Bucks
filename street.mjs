import * as T from 'three'
import {palms,poles,benches} from './game.mjs'
const {cos,sin,PI}=Math
export function details({city,group,add,box,bar,rod,oval,sign,texture,paint,lit,leaf}){
 let state=1788
 const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const choose=a=>a[Math.floor(random()*a.length)],bronze=0xad8860,night=0x1d3338,ivory=0xffe6c6,moss=0x547439
 const alphaShadow=new T.MeshBasicMaterial({transparent:true,opacity:.66,depthWrite:false,vertexColors:true,map:texture(128,128,c=>{
  let grad=c.createRadialGradient(64,64,3,64,64,64)
  grad.addColorStop(0,'rgba(24,16,16,1)');grad.addColorStop(.64,'rgba(24,12,16,.47)');grad.addColorStop(1,'rgba(24,12,16,0)')
  c.fillStyle=grad;c.fillRect(0,0,128,128)
 })})
 const ground=new T.PlaneGeometry()
 function ambient(x,z,w,d){
  add(city,ground,x,.008,z,w,d,1,0xffffff,alphaShadow).rotation.x=-PI/2
 }
 for(let [x,z] of palms)ambient(x,z,2.1,2.55)
 for(let [x,z] of benches)ambient(x,z,1.58,3.55)
 for(let [x,z] of poles){
  ambient(x,z,1.22,1.22)
  let s=Math.sign(x)
  for(let i of [.14,.27,.68,.85,5.91,6.37])rod(city,x,i,z,i<1?.318:.157,.052,i<1?.318:.157,bronze,paint)
  let p=group(city,x,0,z,-s*PI/2)
  box(p,0,2.1,.089,.455,.657,.047,night)
  if(z===31||z===-38)sign(p,0,2.1,.121,.426,.618,'BUS','#175162','#fff1c6')
  else sign(p,0,2.1,.121,.426,.618,'P','#1e6963','#f5eace')
 }
 // Cast-iron grates with narrow slots and street debris.
 for(let s of [-1,1]){
  for(let z of [22.42,11.44,-14.53,-25.1,34.81,-35]){
   let x=s*5.639
   box(city,x,-.107,z,.451,.018,.884,0x1a1b22)
   for(let j=0;j<12;j++)box(city,x,-.09,z-.395+.071*j,.429,.016,.026,0x68594d,paint)
   for(let k of [-1,1])box(city,x+k*.207,-.093,z,.026,.014,.865,0x95816a)
  }
  for(let z of [-20,17]){
   let p=group(city,s*5.05,0,z)
   rod(p,0,-.106,0,.678,.025,.678,0x262529)
   rod(p,0,-.091,0,.554,.01,.554,0x615a52)
   for(let j=-3;j<=3;j++)box(p,0,-.084,j*.058,.46-.054*Math.abs(j),.012,.025,0x332832)
  }
  for(let i=0;i<264;i++){
   let x=s*(5.34+random()**1.9*4.4),z=random()*92-46
   let y=Math.abs(x)<6.13||Math.abs(z-17)<4.5||Math.abs(z+19.75)<4.24?-.099:.009
   let o=add(city,ground,x,y,z,.014+random()*.034,.04+random()*.089,1,choose([0x9e6436,0xc3894b,0x69522c,0x623724,0x7d6942,0xc8af7b]))
   o.rotation.order='YXZ';o.rotation.x=-PI/2;o.rotation.y=random()*PI
  }
 }
 // Street signs hang above the playable area.
 for(let [x,z,rot,name] of [[-13,11.09,0,'OCEAN  DR'],[13,11.41,0,'PALM  AVE'],[-13,-14.48,PI,'PALM  AVE'],[13,-25.99,0,'MARÉA  ST']]){
  let s=-Math.sign(x)
  let g=group(city,x,3.05,z,rot)
  let k=s*cos(rot)
  bar(g,[0,.33,0],[k*1.72,.33,0],.053,night)
  box(g,k*.89,.024,0,1.57,.395,.092,night)
  sign(g,k*.89,.024,.052,1.54,.37,name,'#17493f','#fffddb')
 }
 // Slim planter boxes occupy the building plinths.
 function planter(p,x,z,length){
  box(p,x,.315,z,length,.51,.42,0xc7ab85)
  box(p,x,.56,z,length+.09,.118,.485,ivory)
  box(p,x,.617,z,length-.07,.043,.388,0x442f1f)
  for(let i=0;i<length*18;i++){
   let rx=x+(random()-.5)*(length-.12),rz=z+(random()-.5)*.37
   let height=.22+random()*.487
   let m=oval(p,rx,.56+height*.41,rz,.181,height,.122,choose([0x28422d,0x2a5537,moss,0x677d32,0x94a443]))
   m.rotation.z=random()*1.34-.67;m.rotation.x=(rz-z)*3.2
   if(i%2===0){
    let tint=choose([0xd02d4c,0xff8181,0xec4337,0xe05b4c])
    for(let n=0;n<3;n++)oval(p,rx+cos(n*2)*.049,.51+height,rz+sin(n*2)*.056,.099,.085,.075,tint)
   }
  }
 }
 const glow=new T.MeshBasicMaterial({transparent:true,opacity:.56,blending:T.AdditiveBlending,depthWrite:false,vertexColors:true,side:T.DoubleSide,map:texture(128,128,c=>{
  let grad=c.createRadialGradient(64,64,0,64,64,63)
  for(let [d,a] of [[0,1],[.12,.64],[.36,.27],[.71,.075],[1,0]])grad.addColorStop(d,'rgba(255,244,221,'+a+')')
  c.fillStyle=grad;c.fillRect(0,0,128,128)
 })})
 function marquee(g,x,y,z,w,h,color){add(g,ground,x,y,z,w,h,1,color,glow)}
 function wall([x,z,w,d,h,key],p,trim,wall,off,canopy){
  const bus=key==='depot',motel=key==='motel',diner=key==='diner'
  for(let s of [-1,1]){
   let a=s*(d/2-.63)
   if(bus||motel||key==='cinema'){
    planter(p,s*(d/2-2.27),.249,3.01)
   }
   if(s===1)for(let y of [.36,.42,.48])box(p,0,y,.031,d,.035,.092,trim)
   let side=group(p,s*d/2,0,-w/2,s*PI/2)
   for(let y of [.38,.46,.54,2.75,2.88])box(side,0,y,.071,w,.063,.071,trim)
   box(side,-w*.31,1.591,.108,1.39,2.413,.119,0x564744)
   box(side,-w*.31,1.535,.18,1.229,2.354,.063,trim)
   box(side,-w*.31+.42,1.39,.249,.09,.19,.09,bronze,paint)
   for(let j=0;j<7;j++)box(side,-w*.31,.619+j*.044,.228,.678,.029,.036,night)
   for(let a of [-1,1])rod(side,a*(w*.5-.51),h*.5,.108,.107,h,.107,bronze,paint)
   if(bus||motel||diner||key==='cinema'){
    let label=motel?'PALMERA':bus?'SANTA VELORA':diner?'Bluebird':'CINE  MIRAMAR'
    let caption=motel?'MOTOR LODGE    •    POOL    •    A/C':bus?'INTERCITY    •    TICKETS    •    PARCELS':diner?'BURGERS    •    PIE    •    COFFEE':'TWO SHOWS NIGHTLY'
    let color=motel?'#923544':bus?'#224861':diner?'#b03437':'#7b2c37'
    box(side,1,1.665,.134,6.32,1.845,.156,0x795044)
    sign(side,1,1.88,.221,6.17,1.206,label,color,'#fff0c8',diner||motel?'script':'neon')
    sign(side,1,1.031,.221,6.17,.412,caption,'#f9d59d',color)
   }
   if(bus||motel){
    let aa=off+s*1.28
    box(p,aa,2.16,.192,.15,.78,.27,night)
    rod(p,aa,2.16,.38,.149,.56,.149,0xffe2a1,lit)
    for(let i of [-1,1])rod(p,aa,2.16+i*.3,.38,.211,.098,.211,bronze,paint)
    marquee(p,aa,2.16,.51,1.1,1.42,0xff9a51)
   }
   if(key!=='bar'){
    box(p,a,2.11,.425,.158,1.06,.105,night)
    bar(p,[a,2.12,.42],[a,2.89,canopy-.149],.055,bronze,paint)
   }
  }
  for(let a=-d/2+.63;a<d/2;a+=1.02){
   box(p,a,2.83,canopy/2,.043,.063,canopy-.024,0x735145)
   if(motel||diner||key==='cinema'){
    oval(p,a,2.89,canopy+.099,.089,.089,.092,0xffe6b7,lit)
    marquee(p,a,2.89,canopy+.156,.664,.664,0xff983a)
   }
  }
  for(let j=-d/2+1.3;j<d/2;j+=2.1){
   box(p,j,2.845,.8,.82,.055,.254,0x856556,paint)
   let lamp=add(p,ground,j,2.792,.8,1.44,.78,1,0xff9b55,glow);lamp.rotation.x=PI/2
  }
  if(bus){
   for(let a of [-7.88,1.34,6.65]){
    let k=group(p,a,2.474,1.21,-PI/2)
    let name=a<0?'BAY   3':a<3?'TICKETS':'BAY   2'
    box(k,0,0,0,1.554,.412,.092,night)
    for(let n of [-1,1])rod(k,.52*n,.315,0,.031,.41,.031,bronze)
    sign(k,0,0,.049,1.51,.376,name,'#193d4a','#ffde8d')
    sign(group(k,0,0,0,PI),0,0,.049,1.51,.376,name,'#193d4a','#ffde8d')
   }
  }
  if(motel){
   for(let a of [-7.3,-.8,9.2]){
    for(let y of [.09,.52,.62,2.53,2.66,2.776])rod(p,a,y,1.35,y<.56?.44:.288,.052,y<.56?.44:.288,bronze,paint)
   }
   for(let side of [-1,1]){
    let signSide=group(p,-5.2+.327*side,6.63,1.54,side*PI/2)
    for(let v=-2;v<3;v++)marquee(signSide,0,v*1.2,.09,2.42,2.7,0xfb3628)
    for(let j=0;j<23;j++)for(let v of [-1,1])oval(signSide,v*.727,3.07-j*.277,.112,.063,.063,.063,0xffe890,lit)
   }
  }
 }
 return {wall,alphaShadow,glow}
}



// The marina is a scenic extension beyond the promenade railing.
export function marina({root,horizon,group,add,box,bar,rod,paint,lit,sign}){
 let boats=[]
 box(horizon,-100,.06,0,66,.69,211,0x806d5d)
 for(let z=-68;z<80;z+=7){
  for(let n of [-1,1])bar(horizon,[-61,2.4,z],[-61,4.71,z+n*1.93],.449,0x9b8270)
  box(horizon,-58.1,5.48,z,.179,.743,7.04,0xa28873)
  box(horizon,-58,5.86,z,.142,.159,7.04,0x524346)
  box(horizon,-61,4.752,z,5.78,.372,7.013,0x57494b)
  box(horizon,-67,.58,z,1.53,.81,7,0xa48b71)
  box(horizon,-67.12,1.096,z,.234,.266,7,0xf1c79f)
  if(z%2){
   bar(horizon,[-58,5.67,z],[-58,9.3,z],.085,0x3e3d42)
   box(horizon,-58.56,9.31,z,1.16,.124,.165,0x3e3d42)
   box(horizon,-58.99,9.245,z,.41,.13,.166,0xffcb74,lit)
  }
 }
 for(let z=-49;z<50;z+=6.5){
  const pos=group(horizon,-38.5,0,z)
  box(pos,0,-.116,0,1.592,.31,6.51,0x8c5a37)
  for(let n of [-1,1]){
   rod(pos,.772,.012,n*2.9,.263,2.184,.263,0x554237)
   rod(pos,.772,1.124,n*2.9,.351,.182,.351,0xe3d3bb)
   box(pos,-4,-.115,n*2.7,7.08,.32,.527,0xa46e46)
  }
 }
 for(let z of [-35,-24,-10,2,11,26,38]){
  const sail=group(root,-44.5,0,z,.28*Math.sin(z))
  boats.push(sail)
  let hull=new T.CylinderGeometry(1,.67,.95,10)
  add(sail,hull,0,-.124,0,1.258,1,3.636,0xf7eed4,paint)
  rod(sail,0,.29,0,2.572,.165,7.322,0x20404e)
  rod(sail,0,.417,0,2.441,.122,7.06,0xffefcb)
  box(sail,0,.69,-.38,1.57,.607,2.94,0xeee0ca)
  for(let s of [-1,1])for(let n of [-1,1])box(sail,s*.793,.76,n*.51-.48,.031,.241,.91,0x263344)
  rod(sail,0,4,.34,.074,7.4,.074,0xc0ad96)
  bar(sail,[0,1.91,.37],[0,1.91,-2.14],.09,0xb6aea7)
  for(let s of [-1,1])bar(sail,[0,.421,s*3.1],[0,7.34,.34],.023,0x382f2f)
  box(sail,0,7.24,.033,.033,.35,.64,z>0?0xc94135:0x296a7b)
 }
 let plate=group(horizon,-31.74,1.13,17,PI/2)
 box(plate,0,0,0,2.42,.482,.108,0x764d2d)
 sign(plate,0,0,.061,2.385,.44,'PELICAN  PIER','#13483f','#fff2c4')
 for(let n of [-1,1])rod(plate,.78*n,-.256,0,.067,.91,.067,0x5c4334)
 const animate=function(t){for(let [n,g] of boats.entries()){
   g.position.y=.045*Math.sin(t*.72+n*3.1);g.rotation.z=Math.sin(t*.631+n)*.027
 }}
 animate.boats=boats
 return animate
}
