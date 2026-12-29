import * as T from 'three'
import {limits,roomNames} from './places.mjs'

const ink=0x172334,steel=0x627684,ivory=0xffedc6,brass=0xc58b46,copper=0xd76b40,red=0xc42936,blue=0x366699,teal=0x147b79,plum=0x492540,wood=0x693932,honey=0xb7784d,leaf=0x287451
const palette=[red,teal,brass,ivory,blue,copper,plum]
const venues={
 station:['VELORA   /   TRANSIT',0x245769,0xedc680,0xa7bab1],
 club:['CASA  DEL  SOL',0x271a3c,0xfe4276,0x362b4c],
 cinema:['CINÉ  MIRAMAR',0x612035,0xf6be61,0x42162b],
 bar:['LA  PERLA',0x174445,0xf19e72,0x835044],
 hotel:['HOTEL  ROSA',0xad5567,0xfdda96,0xefd4bb],
 cafe:['CAFÉ  NORTE',0x246764,0xf7b667,0xac6a46],
 florist:['FLORISTA',0x316150,0xfb96a0,0xc1896a],
 suites:['LOS  ARCOS',0x994937,0xfbd097,0xc97f63],
 bakery:['PANADERÍA',0x235766,0xffcb71,0xe39c62],
 post:['CORREOS',0x214777,0xffbc2b,0x83a59c],
 bank:['BANCO  VELORA',0x174a45,0xe8c481,0xcac1ae],
 laundry:['LAVANDERÍA    24',0x2b7583,0xff8549,0xcbd6c0],
 arcade:['★   ESTRELLA   ★',0x251d50,0x51f2e7,0x3b2959],
 photo:['FOTO  SOL',0x682d37,0xf9bd4e,0x514150],
 lola:['LOLA   /   MODA',0x9e3548,0xffca8c,0xf0cdad],
 dealer:['CALLE   8   MOTOR',0x203446,0xef4839,0x819295],
 gym:['SANTA  LUZ   /   BOXEO',0x222c42,0xe54534,0x595b66],
 radio:['RADIO  SOL   97.7',0x202c46,0xff863b,0x4c3a47],
 market:['LAS  FLORES',0x17685c,0xf5af3e,0xc08958],
 port:['PORT  CALDERHOOK',0x25445d,0xf88a33,0x697683],
 lake:['ALDERCREST',0x4a372b,0xf6bd62,0x976441],
 beach:['DORALUNA   SURF',0x167876,0xff9763,0xe9b375],
 farm:['COPPERHAY',0x763729,0xf1ad48,0x955d3e],
 room12:['12   /   PALMERA',0x187577,0xf28763,0xbd8459],
 suite:['ROSA   /   305',0xa34963,0xfdc672,0xe5bd9d],
 flat:['LOS  ARCOS   /   4A',0x28586b,0xe49947,0xb67e50]
}
const PI=Math.PI
const hex=c=>'#'+c.toString(16).padStart(6,'0')
// Static furniture is batched per primitive. Textures, batches and moving
// pieces belong to this room only. Car meshes remain owned by the city.
export function makeVenue(id,surface,pool){
 const [title,wall,accent,floor]=venues[id]
 const bedroom=Object.hasOwn(roomNames,id),night=['club','arcade','cinema','radio','photo'].includes(id)
 const {rear,front}=limits(id)
 const root=new T.Group(),pieces=[],resources=new Set(),ticks=[]
 function own(m){resources.add(m);return m}
 const cube=own(new T.BoxGeometry()),drum=own(new T.CylinderGeometry(.5,.5,1,20)),egg=own(new T.SphereGeometry(.5,id==='florist'?6:12,id==='florist'?4:8)),ring=own(new T.TorusGeometry(.44,.06,7,30))
 const matte=own(new T.MeshStandardMaterial({roughness:.72})),light=own(new T.MeshBasicMaterial())
 const add=(geo,x,y,z,w,h,d,c,lit=false)=>{
  const o=new T.Object3D()
  o.position.set(x,y,z);o.scale.set(w,h,d)
  pieces.push({geo,o,c,lit})
  return o
 }
 const box=(...args)=>add(cube,...args),cyl=(...args)=>add(drum,...args),oval=(...args)=>add(egg,...args)
 const disc=(x,y,z,w,d,c,glow=false)=>{const o=cyl(x,y,z,w,d,w,c,glow);o.rotation.x=PI/2;return o}
 const hoop=(x,y,z,w,c,lit=false)=>add(ring,x,y,z,w,w,w,c,lit)
 function bar(a,b,width,c,lit=false){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),p=u.clone().lerp(v,.5)
  const o=cyl(p.x,p.y,p.z,width,u.distanceTo(v),width,c,lit)
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.sub(u).normalize())
 }
 function sign(x,y,z,w,h,msg,bg=ink,fg=ivory){
  const a=surface(640,128),p=a.getContext('2d')
  p.fillStyle=hex(bg);p.fillRect(0,0,640,128)
  p.fillStyle=hex(fg);p.textAlign='center';p.font='bold 86px sans-serif';p.fillText(msg,320,96,610)
  const map=own(new T.CanvasTexture(a));map.colorSpace=T.SRGBColorSpace
  const mesh=new T.Mesh(own(new T.PlaneGeometry(w,h)),own(new T.MeshBasicMaterial({map})))
  mesh.position.set(x,y,z);root.add(mesh);return mesh
 }
 function spin(x,y,z,w,h,d,c,speed){
  const o=new T.Mesh(cube,own(new T.MeshStandardMaterial({color:c})))
  o.position.set(x,y,z);o.scale.set(w,h,d);root.add(o)
  ticks.push(t=>{o.rotation.y=t*speed});return o
 }
 // A framed seascape with mountains, sunset and several layers of water.
 function picture(x,y,z,w,h,kind=0){
  box(x,y,z,w+.14,h+.14,.12,brass)
  box(x,y,z+.08,w,h,.05,[0xe87d62,0x90cdd5,0xe7b33d][kind%3],true)
  disc(x+w*.22,y+h*.17,z+.12,Math.min(w,h)*.38,.03,0xffedb5,true)
  for(let k=0;k<11;k++){
   let height=h*(.24+.25*Math.abs(Math.sin(k*.41+kind)))
   box(x+w*(k-5)/11,y+height/2-h*.5,z+.155,w/10.8,height,.02,kind===2?plum:0x1e5266)
  }
  box(x,y-h*.33,z+.18,w,h*.34,.02,kind===2?wood:0x268b98)
  for(let i=0;i<5;i++)box(x+w*(.18+.06*Math.sin(i)),y-h*(.19+i*.069),z+.21,w*(.25-i*.03),.018,.02,ivory,true)
 }
 function plant(x,z,y=0,size=1,flowers=false){
  const p=(u,v,w,a,b,d,c)=>oval(x+u*size,y+v*size,z+w*size,a*size,b*size,d*size,c)
  cyl(x,y+.22*size,z,.53*size,.44*size,.53*size,copper)
  cyl(x,y+.41*size,z,.62*size,.1*size,.62*size,ivory)
  for(let i=0;i<9;i++){
   const a=i*2.39,b=.35+.44*Math.sin(i)**2,u=Math.cos(a),v=Math.sin(a)
   const o=p(u*.24,.44+b*.5,v*.24,.16,b*1.25,.25,i%2?leaf:0x579651)
   o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(u*.48,b,v*.48).normalize())
   if(flowers){
    const c=[0xff675e,0xffc340,0xf9a8b7,ivory][i%4]
    for(let n=0;n<5;n++)p(u*.46+.092*Math.cos(n*1.257),.46+b+.092*Math.sin(n*1.257),v*.46,.16,.16,.16,c)
    p(u*.46,.46+b,v*.46+.074,.107,.107,.1,brass)
   }
  }
 }
 function sofa(x,z,w,c=wall){
  box(x,.31,z,w,.46,1.05,c)
  box(x,.74,z-.42,w,.84,.29,c).rotation.x=-.11
  for(let k of [-1,1]){
   box(x+k*(w/2-.1),.6,z,.2,.55,1.03,c)
   box(x+k*(w-.47)*.25,.54,z+.09,w*.5-.24,.2,.76,c)
   box(x+k*(w/2-.52),.87,z-.08,.5,.5,.2,k>0?accent:ivory).rotation.z=k*.18
  }
 }
 function crate(x,y,z,w,c=wood){
  box(x,y+.37,z,w,.74,1,c)
  for(let a of [-1,1]){
   box(x+a*(w*.5-.05),y+.38,z+.51,.095,.76,.045,honey)
   box(x,y+.38+a*.31,z+.52,w,.087,.05,honey)
  }
  box(x,y+.38,z+.52,w,.087,.046,honey).rotation.z=Math.atan(.64/w)
 }
 function table(x,z,w,d,y=.84){
  box(x,y,z,w,.1,d,honey)
  for(let k of [-1,1])for(let n of [-1,1])box(x+k*(w/2-.12),y/2,z+n*(d/2-.12),.09,y,.09,wood)
 }
 function speaker(x,y,z,w=1){
  box(x,y,z,w,w*1.68,w*.66,ink)
  for(const [v,r] of [[-.26,.78],[.46,.41]]){
   disc(x,y+v*w,z+w*.33,w*r,.06,steel)
   disc(x,y+v*w,z+w*.37,w*r*.83,.04,0x141521)
   disc(x,y+v*w,z+w*.4,w*r*.35,.05,accent)
  }
 }
 function seats(x,z,w,c){
  for(let i=0;i<3;i++){
   const u=x+(i-1)*w/3
   box(u,.23,z,.19,.45,.44,ink)
   box(u,.51,z,w/3-.16,.19,.73,c)
   box(u,.89,z-.34,w/3-.14,.8,.2,c).rotation.x=-.13
   box(u+w/6-.05,.7,z,.08,.18,.7,ink)
  }
 }
 // Walls and floor. Only the near wall and ceiling drop out for the high views.
 const tile=['station','bank','laundry','dealer','post','gym','market'].includes(id)
 box(0,-.12,0,13,.22,9,ink)
 for(let row=0;row<(tile?10:18);row++)for(let i=0;i<(tile?14:7);i++){
  let n=tile?14:7,d=tile?.9:.5,w=13/n
  let c=new T.Color(floor).multiplyScalar(.82+.16*Math.cos(row*34+i*27))
  if(id==='club')c=new T.Color([0x713355,0x3e4563,0x5c346b,0x263953][(row+i*3)%4])
  box((i-(n-1)/2)*w,-.03,-4.5+d*(row+.5),w-.009,.06,d-.009,c)
 }
 box(0,2.14,-4.48,13,4.3,.14,wall)
 for(let s of [-1,1]){
  box(6.46*s,2.14,0,.12,4.3,9,wall)
  for(let y of [.14,1.1,3.8,4.11]){
   box(6.37*s,y,0,.08,.084,9,y>3?accent:brass,y===3.8)
   box(0,y,-4.37,12.76,.084,.08,y>3?accent:brass,y===3.8)
  }
  for(let j=0;j<7;j++){
   let x=s*(2.85+j*.54)
   box(x,2.17,-4.365,.044,3.95,.065,night?0x171831:wood)
  }
  for(let z of [-3.6,-1.34,.92,3.18]){
   box(s*6.37,2.26,z,.12,2.19,1.96,ink)
   box(s*6.28,2.26,z,.066,1.96,1.73,night?0x382a52:0x8db7bd,true)
   for(let i=-3;i<=3;i++)box(s*6.22,2.28+i*.265,z,.12,.064,1.77,night?wall:ivory).rotation.z=.28*s
  }
  for(let x of [s*2.8,s*5.2]){
   cyl(x,3.87,-1.9,.04,.74,.04,ink)
   cyl(x,3.49,-1.9,.62,.27,.62,brass)
   cyl(x,3.33,-1.9,.54,.07,.54,0xffe6a3,true)
  }
 }
 const cut=pieces.length
 box(0,2.12,4.48,13,4.28,.14,wall)
 box(0,4.34,0,13,.16,9,night?ink:0xe1c7a6)
 for(let a of [-1,1]){
  box(a*.63,1.35,4.36,1.25,2.7,.15,wood)
  box(a*.63,1.66,4.27,1.04,1.78,.07,0x78a9af)
  box(a*.15,1.25,4.17,.055,.51,.073,brass)
  for(let i=0;i<4;i++)box(a*(1.71+i*1.31),2.29,4.36,.1,4.02,.08,accent)
 }
 const near=pieces.splice(cut)
 const exit=sign(0,3.06,4.31,1.6,.41,'SORTIE',0x126650)
 exit.rotation.y=PI
 sign(0,.011,3.62,2.1,.5,'SORTIE',ink,ivory).rotation.x=-PI/2
 // Service zone. The screen, stage and private rooms replace the usual desk.
 const show=id==='cinema',dance=id==='club'
 if(!show){
  if(!bedroom){
   box(0,2.95,-4.24,5.08,1.05,.24,accent)
   sign(0,2.95,-4.1,4.96,.94,title,night?0x191729:ink,night?accent:ivory)
  }
  if(!bedroom){
   const w=id==='dealer'?3.21:id==='gym'?3.5:4.7
   box(0,.51,-1.96,w,1.02,1.01,night?ink:wall)
   for(let j=1;j<25;j++)box(w*(j/25-.5),.52,-1.44,.062,.86,.066,night?wall:wood)
   box(0,1.064,-1.96,w+.13,.103,1.13,night?steel:ivory)
   for(let y of [.13,.94])box(0,y,-1.4,w,.055,.064,accent,true)
   if(!dance&&id!=='radio'){
    const a=w*.33
    box(a,1.23,-1.94,.61,.24,.52,ink)
    box(a,1.445,-2,.54,.24,.26,steel)
    box(a,1.45,-1.858,.43,.143,.03,0x88ebce,true)
    for(let n=0;n<5;n++)box(a+(n-2)*.091,1.36,-1.785,.073,.036,.16,n===4?red:ivory)
    box(-a,1.142,-1.94,.53,.056,.38,wood)
    box(-a,1.18,-1.94,.46,.03,.35,ivory).rotation.y=.14
    box(-a-.09,1.215,-1.94,.025,.02,.28,ink).rotation.y=-.3
   }
  }else{
   picture(0,2.38,-4.24,3.8,2.05,id==='flat'?2:0)
   if(id==='suite'){
    for(let i=-1;i<=1;i++)for(let j of [-1,1]){
     const u=i*.52,v=j*.32
     bar([0,3.64,-2.42],[u,3.35,-2.42+v],.044,brass)
     oval(u,3.31,-2.42+v,.22,.33,.22,ivory,true)
    }
   }
   for(let i=0;i<3;i++)box(0,.001+i*.001,.51,3.01-i*.17,.002,2.38-i*.17,[ink,accent,wall][i])
   for(let j of [-1,1])for(let i=-4;i<=4;i++)box(.254*i,.006,.51+j*.78,.093,.003,.093,ivory).rotation.y=.785
   for(let a of [-1,1])for(let i=0;i<7;i++)box(a*(2.19+i*.116),2.02,-4.01,.136,3.43,.2,i%2?ivory:accent)
   table(0,-1.97,2.82,1.09)
   box(-.8,1.07,-1.98,.65,.36,.51,ink)
   box(-.8,1.095,-1.71,.56,.27,.05,steel)
   for(let j=0;j<2;j++)disc(-.99+j*.36,1.11,-1.67,.147,.05,ivory)
   box(.51,.91,-1.9,.51,.035,.43,ink).rotation.y=.22
   box(.51,.93,-1.9,.46,.016,.39,0x38619a).rotation.y=.22
   sign(0,.64,-1.38,1.24,.3,title)
   cyl(0,3.97,.25,.092,.52,.092,brass)
   for(let i=0;i<2;i++){
    const o=spin(0,3.7,.25,2.35,.055,.195,wood,3.1)
    if(i)ticks.push(()=>{o.rotation.y+=PI/2})
   }
   oval(0,3.58,.25,.27,.3,.27,ivory,true)
   box(-3.81,.32,-2.14,3.43,.64,3.31,wood)
   box(-3.81,.74,-2.14,3.37,.39,3.25,ivory)
   box(-3.81,1,-3.94,3.59,1.87,.26,honey)
   box(-3.81,.954,-1.75,3.36,.15,2.38,wall)
   for(let k of [-1,1])box(-3.81+k*.76,1.05,-3.26,1.29,.29,.64,ivory).rotation.y=.12*k
   for(let z of [-1.17,-1.38])box(-3.81,1.037,z,3.37,.02,.11,accent)
   box(4.79,1.49,-3.79,2.76,2.98,.96,wood)
   for(let k of [4.12,5.46]){
    box(k,1.5,-3.29,1.28,2.88,.08,honey)
    for(let i=0;i<15;i++)box(k,.58+i*.138,-3.224,1.04,.05,.052,wood)
    disc(k,1.51,-3.14,.11,.08,brass)
   }
   if(id==='flat'){
    box(3.72,.51,-1.44,3.21,1.02,1.14,wall)
    box(3.72,1.05,-1.44,3.32,.11,1.23,ivory)
    for(let i=0;i<4;i++)cyl(2.68+(i%2)*.52,1.125,-1.7+.51*Math.floor(i/2),.4,.039,.4,ink)
    box(4.44,1.11,-1.45,1.14,.036,.68,steel)
   }else sofa(3.84,-1.51,3.1)
  }
 }else{
  box(0,1.95,-4.18,7.53,3.69,.2,ink)
  picture(0,2.04,-4.02,7.03,3.13,2)
  sign(0,1.98,-3.72,4.57,.79,'MIRALUZ    /    1984',0x401b2e,ivory)
  box(0,.18,-2.41,7.9,.37,1.59,ink)
  for(let i=-6;i<=6;i++)disc(i*.56,.22,-1.6,.089,.08,accent,true)
 }
 if(dance||id==='radio'){
  for(let a of [-1,1]){
   const x=a*1.41
   box(x,1.18,-1.92,1.21,.12,.91,ink)
   cyl(x,1.27,-1.92,.81,.07,.81,steel)
   cyl(x,1.32,-1.92,.74,.03,.74,ink)
   cyl(x,1.35,-1.92,.23,.036,.23,accent)
   spin(x,1.378,-1.92,.169,.02,.035,ivory,3)
   bar([x+.47,1.28,-2.19],[x+.25,1.42,-1.91],.042,ivory)
  }
  box(0,1.19,-1.9,1.3,.14,.77,steel)
  for(let i=0;i<11;i++){
   const x=(i-5)*.11
   box(x,1.27,-1.9,.04,.021,.55,ink)
   box(x,1.3,-1.9+.2*Math.sin(i),.085,.06,.085,i%3?ivory:red)
  }
  if(dance){
   cyl(0,3.91,-2.6,.038,.66,.038,steel)
   oval(0,3.43,-2.6,.69,.69,.69,0xb7e6fb,true)
   for(let i=0;i<12;i++){
    const a=i*PI/6
    spin(0,.014+i*.0002,.7,1.3+i*.21,.003,.045,[accent,0x7affdc,0xf5c371][i%3],.19+i*.04)
    disc(2.78*Math.cos(a),2.94+.9*Math.sin(a),-4.19,.079,.06,ivory,true)
   }
  }else{
   sign(0,2.18,-4.2,1.39,.38,'ON AIR',red,ivory)
   bar([-.68,1.13,-2.28],[-.68,1.8,-2.28],.036,ink)
   bar([-.68,1.8,-2.28],[-.25,1.61,-2.49],.036,ink)
   oval(-.25,1.61,-2.49,.18,.26,.18,steel)
  }
 }
 if(id==='station'){
  sign(0,2.14,-4.17,4.46,.43,'01   PORT     02   LAC     03   PLAGE     04   FERMES',ink,0xffc264)
 }
 if(id==='bank'){
  for(let i=-3;i<=3;i++)if(i)box(i*.595,1.78,-1.84,.045,1.46,.045,brass)
  box(0,2.51,-1.84,4.49,.065,.09,brass)
 }
 for(let s of [-1,1]){
  const x=s*4.38,z=-2.13,fx=s*(3.28+front*.5),fw=5.45-front
  if(show){
   for(let i=0;i<11;i++)cyl(s*(3.62+i*.26),2,-3.73,.37,4,.63,i%2?red:0x9b1d32)
   for(let row of [-1.78,-.75,2.29,3.49])seats(s*3.47,row,4.18,red)
   speaker(s*5,1.51,-2.99,1.24)
   continue
  }
  if(bedroom){
   if(s===1){
    box(fx,.31,2.54,1.35,.59,.78,wood)
    box(fx,.59,2.54,1.41,.13,.8,ivory)
    box(fx,.94,2.54,.99,.67,.67,ink)
    box(fx,.95,2.9,.73,.47,.03,0x94b0ad)
    for(let k of [-1,1])bar([fx,1.26,2.52],[fx+k*.36,1.84,2.51],.018,steel)
   }else{
    table(fx,2.63,2.02,.92,.47)
    oval(fx,.786,2.62,1.34,.66,.7,plum)
    for(let a of [-1,1])hoop(fx,.936,2.62+a*.175,.56,brass)
    plant(-5.96,2.32)
   }
   continue
  }
  if(id==='station'||id==='post'||id==='bank'||id==='gym'){
   const locker=id==='bank'||id==='post'
   if(id==='bank'&&s>0){
    box(x,1.62,-3.93,3.35,3.24,.67,ink)
    disc(x,1.63,-3.51,2.97,.29,steel)
    disc(x,1.63,-3.33,2.53,.1,ink)
    hoop(x,1.63,-3.21,1.8,brass)
    for(let i=0;i<8;i++){
     let a=i*PI/4
     bar([x,1.63,-3.14],[x+.84*Math.cos(a),1.63+.84*Math.sin(a),-3.14],.087,brass)
    }
    disc(x,1.63,-3.1,.42,.3,steel)
   }else{
    const rows=locker?6:2
    box(x,1.54,-3.92,3.22,3.08,.7,ink)
    for(let i=0;i<5;i++)for(let j=0;j<rows;j++){
     const a=x+(i-2)*.63,y=.096+(j+.5)*2.86/rows
     box(a,y,-3.534,.59,2.86/rows-.042,.078,id==='bank'?steel:(i+j)%3?wall:accent)
     box(a,y+.08,-3.49,.29,.054,.03,ink)
     disc(a-.17,y-.095,-3.47,.065,.046,brass)
     if(!locker)for(let k=0;k<3;k++)box(a,y+.52-k*.081,-3.48,.35,.025,.04,ink)
    }
   }
   if(id==='gym'){
    for(let a of [-1,1]){
     let u=x+a*.93
     for(let v of [-1,1])bar([u+v*.14,3.08,-1.63],[u,4.2,-1.63],.036,steel)
     cyl(u,1.92,-1.63,.69,2.29,.69,a*s>0?red:ink)
     for(let i of [1,2.62,2.83])cyl(u,i,-1.63,.714,.086,.714,ivory)
     sign(u,2.16,-1.27,.55,.26,'LUZ')
    }
    for(let i=-1;i<=1;i++)for(let k of [0,1]){
     let u=fx+i*.8,v=2.27+k*.6
     cyl(u,.15,v,.54,.3,.54,ink)
     bar([u-.37,.35,v],[u+.37,.35,v],.063,steel)
     for(let a of [-1,1])cyl(u+.25*a,.36,v,.34,.15,.34,steel).rotation.z=PI/2
    }
   }else if(id==='post'){
    table(x,-1.21,2.92,1.38)
    for(let i=-1;i<=1;i++){
     const h=i===1?.7:.46
     box(x+i*.9,.89+h/2,-1.21,.78,h,.98,honey)
     box(x+i*.9,.9+h,-1.21,.08,.019,1,ivory)
     box(x+i*.9,1.18,-.71,.37,.14,.02,ivory)
    }
    crate(fx,0,2.79,fw)
   }else{
    if(id==='station')seats(x,-1.36,3.08,teal)
    else {plant(x,-1.66,0,1.59);box(x,.05,-1.66,2,.1,1.58,brass)}
    seats(fx,2.61,fw,wall)
   }
   continue
  }
  if(dance||id==='radio'){
   if(id==='radio'){
    for(let i=-3;i<=3;i++){
     const v=x+i*.46
     box(v,1.85,-4.13,.37,3.22,.39,ink)
     for(let j=0;j<3+Math.floor(Math.sin(i*s+1)*2.45);j++)box(v,1.56+j*.25,-3.9,.3,.18,.1,j<3?0x37e9ab:accent,true)
    }
    table(x,-1.82,3.31,1.36)
    for(let i=-1;i<=1;i++){
     box(x+i*.91,1.52,-1.82,.81,1.32,.61,ink)
     for(let k of [0,1])disc(x+i*.91,1.91-k*.62,-1.49,.55,.063,steel)
     for(let k of [0,1])disc(x+i*.91,1.91-k*.62,-1.436,.16,.09,ink)
    }
   }else{
    for(let j=0;j<2;j++)for(let i=0;i<2;i++)speaker(s*(3.91+1.43*i),1.04+j*2.02,-3.15,1.16)
    for(let i=0;i<7;i++){
     box(s*(3.69+i*.364),.57,-1.17,.23,1,.56,ink)
     box(s*(3.69+i*.364),1.085,-1.17,.23,.05,.55,i%2?accent:0x48e9ce,true)
    }
   }
   sofa(fx,2.59,fw,plum)
   continue
  }
  if(id==='dealer'){
   for(let j=0;j<3;j++){
    box(x,1.66+j*.56,-4.18,3.54,.088,.28,steel)
    for(let i=0;i<5;i++)hoop(x+(i-2)*.632,1.97+j*.56,-4.03,.54,ink)
   }
   const u=s*3.94
   box(u,.047,z,4.36,.1,3.47,ink)
   box(u,.099,z,4.22,.025,3.38,steel)
   box(u,.079,-.393,4.24,.043,.045,accent,true)
   const vehicle=pool?.list[s>0?4:2]?.parked.clone()
   if(vehicle){
    vehicle.visible=true;vehicle.position.set(u,.12,z);vehicle.rotation.y=-s*1.14;vehicle.scale.multiplyScalar(.83)
    root.add(vehicle)
   }
   for(let i=0;i<4;i++){
    const u=fx+(i%2-.5)*.81
    cyl(u,.184+.33*Math.floor(i/2),2.6,.76,.32,.76,ink)
    cyl(u,.354+.33*Math.floor(i/2),2.6,.46,.035,.46,steel)
   }
   continue
  }
  if(id==='laundry'||id==='arcade'){
   const arcade=id==='arcade'
   for(let j=0;j<2;j++)for(let i=-1;i<=1;i++){
    let u=x+i*1.12,v=-3.43+2.06*j,c=palette[(i+2+3*j+(s>0?2:0))%7]
    if(arcade){
     box(u,1.09,v,1,2.18,.88,c)
     box(u,1.52,v+.46,.93,1.01,.12,ink)
     box(u,1.55,v+.527,.74,.56,.035,0x231535,true)
     for(let k=0;k<8;k++)box(u+(k%4-1.5)*.143,1.67-.115*Math.floor(k/4),v+.553,.1,.065,.016,k%2?0x75fbda:0xfe7145,true)
     box(u,1.32,v+.55,.18,.045,.02,ivory,true)
     box(u,2.26,v+.18,1.063,.31,1.3,ink)
     box(u,2.25,v+.839,.84,.15,.02,c,true)
     box(u,1.05,v+.58,1,.19,.39,ink)
     cyl(u-.27,1.21,v+.62,.044,.18,.044,steel)
     oval(u-.27,1.31,v+.62,.103,.106,.106,red)
     for(let k=0;k<3;k++)cyl(u+.06+k*.105,1.17,v+.6,.08,.04,.08,k===2?ivory:red)
    }else{
     for(let row=0;row<2;row++){
      const y=row*1.34+.63
      box(u,y+.02,v,1.09,1.302,1.09,ivory)
      box(u,y+.5,v+.55,.99,.202,.03,wall)
      disc(u+.31,y+.5,v+.59,.12,.06,ivory)
      disc(u,y-.072,v+.56,.821,.078,steel)
      disc(u,y-.072,v+.609,.676,.04,ink)
      oval(u-.053,y-.137,v+.63,.46,.3,.04,c)
      hoop(u,y-.072,v+.66,.71,0xabccd9)
     }
    }
   }
   if(arcade)sofa(fx,2.65,fw,s>0?plum:teal)
   else{
    table(fx,2.56,fw,1.36)
    for(let i=0;i<4;i++)box(fx,.965+i*.134,2.53,1.04,.132,.7,palette[i])
   }
   continue
  }
  if(id==='photo'){
   for(let i=-1;i<=1;i++)for(let j of [0,1])picture(x+i*1.12,1.2+j*1.55,-4.209,.95,1.23,i+1)
   for(let a=0;a<3;a++)bar([x,1.59,-1.37],[x+Math.cos(a*2.094)*.78,0,-1.37+Math.sin(a*2.094)*.78],.06,steel)
   if(s>0){
    box(x,1.74,-1.37,.78,.51,.63,ink)
    box(x,2.04,-1.37,.38,.16,.34,steel)
    disc(x,1.75,-.97,.45,.32,steel)
    disc(x,1.75,-.8,.36,.15,ink)
    disc(x,1.75,-.713,.26,.04,blue)
   }else{
    bar([x,1.57,-1.37],[x,2.17,-1.37],.044,steel)
    disc(x,2.36,-1.37,1.57,.22,ink)
    disc(x,2.36,-1.21,1.42,.09,ivory,true)
   }
   table(fx,2.54,fw,1)
   for(let i=-1;i<=1;i++)box(fx+i*.67,.91,2.5,.57,.038,.74,ivory).rotation.y=i*.2
   continue
  }
  if(id==='lola'){
   picture(x,2.06,-4.24,2.51,2.52,s>0?2:0)
   for(let k of [-1,1])box(x+k*1.55,1.08,-1.56,.071,2.16,.071,brass)
   box(x,2.17,-1.56,3.16,.076,.076,brass)
   for(let i=-3;i<=3;i++){
    let u=x+i*.438,c=palette[(i+3+(s>0?3:0))%7]
    hoop(u,2.09,-1.56,.19,brass)
    box(u,1.36,-1.56,.354,1.24,.71,c).rotation.y=.26
    for(let a of [-1,1])box(u+a*.177,1.77,-1.56,.15,.41,.69,c).rotation.z=a*.34
    box(u,1.91,-1.2,.25,.083,.05,ivory)
   }
   table(fx,2.72,fw,1.25)
   for(let i=-1;i<=1;i++)for(let j=0;j<4;j++)box(fx+i*.756,.96+j*.11,2.67,.67,.105,.76,palette[i+j+2])
   continue
  }
  if(id==='cafe'){
   // An espresso machine, grinders, inverted cups and two menu boards.
   box(x,1.96,-4.21,3.09,2.32,.12,honey)
   box(x,1.96,-4.11,2.93,2.16,.11,ink)
   sign(x,2.77,-4.03,2.61,.39,s<0?'CAFÉ  CON  LECHE':'CAFÉ  CUBANO',ink,ivory)
   for(let i=0;i<5;i++){
    box(x-.39,2.43-i*.173,-4.028,1.14+i%3*.27,.039,.037,ivory)
    box(x+1.02,2.43-i*.173,-4.028,.3,.039,.037,accent)
   }
   box(x,.49,-2,3.27,.98,1.41,wood)
   box(x,1,-2,3.38,.13,1.48,honey)
   const u=x-.4*s
   box(u,1.52,-2.16,1.82,.94,.74,steel)
   box(u,1.45,-1.78,1.66,.68,.09,ink)
   box(u,1.87,-1.74,1.89,.29,.26,red)
   for(let n of [-1,0,1]){
    let v=u+.52*n
    disc(v,1.87,-1.588,.16,.054,ivory)
    cyl(v,1.65,-1.64,.18,.16,.18,steel)
    cyl(v,1.22,-1.57,.246,.24,.246,ivory)
    hoop(v+.12,1.24,-1.57,.146,ivory)
    for(let j=0;j<2;j++)cyl(v,2.09+j*.12,-2.13,.21,.18,.21,ivory)
   }
   cyl(x+s*.99,1.41,-2,.51,.69,.51,wall)
   cyl(x+s*.99,1.94,-2,.5,.5,.5,wood)
   cyl(x+s*.99,2.21,-2,.54,.08,.54,ink)
   table(fx,2.67,fw,1.09)
   box(fx,.91,2.67,1.7,.06,.8,ivory)
   plant(fx,2.73,.95,.52)
   continue
  }
  if(['bakery','florist','market','bar'].includes(id)){
   const food=(u,y,v,k)=>{
    if(id==='florist')return plant(u,v,y,.71,true)
    if(id==='bakery'){
     for(let i=0;i<3;i++){
      oval(u+(i-1)*.25,y+.157,v,.25,.29,.8,i%2?0xd88233:0xffbd63)
      for(let j of [-1,0,1])box(u+(i-1)*.25,y+.297,v+.126*j,.135,.021,.028,ivory).rotation.y=.4
     }
    }else if(id==='market'){
     box(u,y+.16,v,1,.31,1,honey)
     for(let i=0;i<12;i++){
      const a=u+(i%4-1.5)*.219,b=v+(Math.floor(i/4)-1)*.26
      oval(a,y+.344,b,.234,.24,.247,[red,0xf39224,0x86b324,0xfae764][k%4])
      cyl(a,y+.447,b,.025,.089,.025,leaf)
     }
    }else for(let i=-1;i<=1;i++){
     const a=u+i*.276,c=[leaf,red,brass,blue][(k+i+1)%4]
     cyl(a,y+.2,v,.184,.41,.184,c)
     cyl(a,y+.415,v,.084,.22,.084,c)
     cyl(a,y+.216,v,.19,.154,.19,ivory)
     cyl(a,y+.54,v,.091,.054,.091,brass)
    }
   }
   for(let i=0;i<3;i++){
    let y=.52+i*(id==='florist'?1.21:.91)
    box(x,y,-3.78,3.37,.12,1.11,wood)
    box(x,y,-3.19,3.37,.061,.079,accent,true)
    for(let k=-1;k<=1;k++)food(x+k*1.095,y+.06,-3.78,3*i+1+k)
   }
   if(id==='bar'){
    for(let [u,v] of [[x,-1.56],[fx,2.59]]){
     cyl(u,.43,v,.159,.86,.159,steel)
     cyl(u,.86,v,1.44,.084,1.44,honey)
     for(let k of [-1,1]){
      const a=u+k*1.13
      cyl(a,.27,v,.122,.54,.122,steel)
      cyl(a,.06,v,.537,.07,.537,ink)
      cyl(a,.57,v,.56,.15,.56,wall)
      cyl(u+k*.43,.93,v,.37,.036,.37,ivory)
      cyl(u+k*.43,1.05,v,.225,.21,.225,blue)
      cyl(u+k*.43,1.158,v,.18,.01,.18,wood)
     }
    }
    food(s*.54,1.12,-1.96,s+1)
   }else{
    for(let [a,b] of [[x,-1.51],[fx,2.6]]){
     let w=b<0?3.39:fw
     table(a,b,w,1.43,.68)
     for(let i=-1;i<=1;i++)food(a+i*w*.33,.73,b,i+(s>0?1:3))
    }
   }
   continue
  }
  if(id==='port'||id==='farm'){
   const farm=id==='farm'
   for(let i=0;i<8;i++)box(x+(i-3.5)*.436,1.76,-4.18,.369,3.52,.31,farm?honey:steel)
   sign(x,2.84,-3.98,2.72,.59,farm?'COBRE   •   1984':s>0?'DOCK    04':'DOCK    05',ink,accent)
   for(let k of [-1,1]){
    const a=x+k*.846
    crate(a,0,-3.16,1.55)
    if(k===s)crate(a,.75,-3.16,1.55)
    if(farm){
     for(let i=0;i<(k===1?2:1);i++){
      box(a,.43+i*.82,-1.47,1.59,.81,1.17,0xe6a43e)
      for(let j of [-1,1])box(a+j*.46,.43+i*.82,-1.47,.05,.821,1.184,wood)
     }
    }else{
     cyl(a,.63,-1.46,1.07,1.26,1.07,k===1?red:blue)
     for(let y of [.07,.48,.89,1.23])cyl(a,y,-1.46,1.13,.09,1.13,steel)
    }
   }
   crate(fx,0,2.71,fw)
   if(farm)hoop(fx,.78,2.06,1.42,wood)
   else sign(fx,.39,3.26,1.6,.33,'CALDERHOOK',ivory,ink)
   continue
  }
  if(id==='beach'){
   for(let i=-1;i<=1;i++){
    const u=x+i*.94
    oval(u,1.81,-3.53,.81,3.61,.42,palette[i+2]).rotation.z=-.13*s
    box(u,1.81,-3.31,.078,3.12,.025,ivory).rotation.z=-.13*s
    for(let k=0;k<3;k++)box(u-.045*s,1.56+k*.117,-3.28,.68,.069,.04,accent).rotation.z=.22
   }
   for(let i of [-1,1]){
    const a=x+i*.63
    hoop(a,1.02,-1.42,1.19,copper)
    for(let j of [-1,1])box(a+j*.519,1.02,-1.42,.155,.19,.177,ivory)
    box(a,.32,-1.42,.09,.64,.09,wood)
   }
   plant(fx,2.53,0,1.24)
   continue
  }
  // Two distinctly furnished hotel lobbies and the lakeside lodge.
  if(id==='lake'){
   for(let i=0;i<12;i++)cyl(x,.21+.31*i,-4.14,.36,3.62,.36,i%2?honey:wood).rotation.z=PI/2
   if(s===-1){
    box(x,1.03,-3.46,2.84,2.07,1.11,steel)
    box(x,.87,-2.87,2.08,1.63,.18,ink)
    box(x,2.08,-3.44,3.17,.23,1.29,wood)
    for(let i=-3;i<=3;i++)oval(x+i*.23,.57,-2.71,.387,.52+.71*Math.abs(Math.sin(i)),.34,i%2?0xff5421:0xffae24,true)
   }else picture(x,2.34,-3.84,2.87,1.76,1)
  }else if(id==='suites'){
   for(let k of [-1,1]){
    cyl(x+k*1.39,1.41,-3.44,.36,2.82,.36,ivory)
    for(let y of [.16,2.81])cyl(x+k*1.39,y,-3.44,.55,.18,.55,brass)
   }
   disc(x,2.41,-3.93,2.54,.18,ivory)
   disc(x,2.41,-3.79,2.16,.22,wood)
   box(x,1.38,-3.71,2.16,2.46,.11,wood)
   sign(x,2.64,-3.56,1.74,.35,s>0?'4 A   ↑':'3 A   ↑')
  }else{
   picture(x,2.2,-4.16,2.86,2.15,s>0?0:1)
   plant(s*5.73,-2.83,0,1.29)
  }
  sofa(x,-1.64,3.14,id==='lake'?wood:wall)
  if(s<0)plant(fx,2.53,0,1.6,id==='hotel')
  else {table(fx,2.62,fw,1.22,.61);plant(fx,2.62,.67,.95,true)}
 }
 // Keep the draw count independent of shelf, bottle and locker counts.
 function batch(parts,target){
  const groups=new Map()
  for(let p of parts){
   const key=p.geo.id+'-'+p.lit
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(p)
  }
  for(const list of groups.values()){
   const {geo,lit}=list[0],mesh=own(new T.InstancedMesh(geo,lit?light:matte,list.length))
   list.forEach(({o,c},i)=>{o.updateMatrix();mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,new T.Color(c))})
   mesh.castShadow=!lit&&target===root;mesh.receiveShadow=!lit;target.add(mesh)
  }
 }
 const shell=new T.Group();root.add(shell)
 batch(pieces,root);batch(near,shell);shell.add(exit)
 const fill=new T.PointLight(night?accent:0xffdcaf,night?13:8,10,1.65)
 fill.position.set(0,3.18,-.71);root.add(fill)
 if(dance)ticks.push(t=>{fill.position.x=2.3*Math.sin(t*1.4);fill.color.setHSL((t*.074)%1,.87,.49)})
 return {root,host:!bedroom&&!show,update(t,first){
  shell.visible=first
  for(let fn of ticks)fn(t)
 },dispose(){for(const item of resources)item.dispose()}}
}
