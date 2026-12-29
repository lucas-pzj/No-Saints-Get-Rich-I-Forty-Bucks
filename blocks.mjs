import {PlaneGeometry} from 'three'
const windowGeometry=new PlaneGeometry()
import {lots,avenues,trees,cross} from './east.mjs'
const {PI,sin,cos}=Math
const plaster=0xffe6bf,night=0x203546,teal=0x147b79,red=0xc84036,lemon=0xffd079
const fronts={
 hotel:['HOTEL ROSA',0xe88e77,0x296255],salon:['Lola   •   MODA',0xffc777,0x9d3542],cafe:['CAFÉ NORTE',0x69b8ac,0x1f4565],
 florist:['FLORISTA',0xd88c76,0x217651],suites:['LOS ARCOS',0xefdfba,0xb05d43],market:['MERCADO  LAS  FLORES',0xf3b754,red],
 bakery:['PANADERÍA',0xf7cb84,0x225661],post:['CORREOS',0x94c3bf,0x124b70],
 gym:['SANTA LUZ   •   BOXING CLUB',0xb3563f,night],bank:['BANCO VELORA',0xdfd5bd,0x29696c],
 auto:['CALLE  8   MOTOR',0x75939c,0xa52d34],radio:['RADIO SOL   97.7 FM',0xf2ba95,teal],east:['',0x80a5a7,night]
}
export function extension({city,group,add,box,bar,rod,oval,sign,pane,paint,lit,glass,surf,floor,roadMat,paving,stripes,palm,windows,random,bake}){
 const base=group(city.parent),districts=[group(city.parent),group(city.parent)]
 function island(l,r,t,b){
  const x=(l+r)/2,z=(t+b)/2,w=r-l,d=b-t
  floor(base,x,z,w,d,0,paving)
  for(const s of [-1,1]){
   box(base,x+s*w/2,-.051,z,.15,.15,d,plaster)
   box(base,x,-.051,z+s*d/2,w,.15,.15,plaster)
   for(let end of [-1,1]){
    box(base,x+s*w/2,-.038,z+end*(d/2-1.24),.17,.142,2.4,red)
    box(base,x+s*(w/2-1.24),-.038,z+end*d/2,2.4,.142,.17,red)
   }
  }
 }
 floor(base,98,0,122,114,-.115,roadMat,6)
 for(let [l,r] of [[32,47],[57,91],[101,137],[147,159]]){
  island(l,r,-15.5,12.5)
  if(l===32||l===147){island(l,r,-49,-24);island(l,r,21.5,49)}
  else{island(l,r,-37,-24);island(l,r,21.5,35.5);island(l,r,-49,-45);island(l,r,43.5,49)}
 }
 for(let x of avenues){
  for(let z=-49;z<49;z+=3.5)if(cross.every(([v])=>Math.abs(v-z)>5.4)){
   box(base,x,-.104,z,.125,.012,2,lemon,stripes)
   for(let k of [-1,1])box(base,x+4.57*k,-.106,z,.08,.012,2.9,plaster,stripes)
  }
  for(const [z] of cross){
   for(let i=-4;i<=4;i++)for(let k of [-1,1]){
    if(x===142&&k===1&&Math.abs(z)>30||x===52&&k===-1&&Math.abs(z)>30)continue
    box(base,x+k*6.43,-.105,z+i*.87,1.96,.012,.46,plaster,stripes)
   }
  }
 }
 for(const [z] of cross)for(let x=Math.abs(z)>30?57.5:31;x<143;x+=3.8)
  if(avenues.every(v=>Math.abs(x-v)>8))box(base,x,-.105,z,2.38,.011,.094,lemon,stripes)
 for(let x=32;x<159;x+=3.76)for(const z of [-49.5,49.5]){
  if(z<0&&Math.abs(x-142)<10)continue
  box(base,x,.3,z,3.8,.89,.54,0xc0ad99)
  box(base,x,.72,z,3.8,.09,.55,plaster)
  box(base,x,.47,z,1.5,.18,.56,red)
 }
 box(base,158.7,1,0,.7,2.4,100,0x9b8270)
 for(let [x,z] of trees)palm(city,x,z,6+random()*3.6)
 for(const x of avenues)for(let z of [-25.6,23.1]){
  const p=group(base,x-6.2,0,z)
  rod(p,0,3,0,.14,6,.14,night)
  bar(p,[0,5.65,0],[2.43,6.27,0],.085,night)
  box(p,2.64,6.26,0,1.13,.14,.42,night)
  box(p,2.67,6.16,0,1.02,.08,.33,lemon,lit)
  sign(group(p,0,3.84,0,PI),0,0,.1,2.83,.56,x===52?'LAS FLORES':x===96?'SANTA LUZ':'AV. DEL SOL','#135755','#fff4d3')
 }
 // A stepped tiled fountain in the square.
 const f=group(base,73,0,-6)
 for(const [y,w,h,c] of [[.14,5.38,.26,plaster],[.39,4.92,.36,teal],[.59,5.06,.12,plaster],[.68,4.77,.062,0x3da9b7],[1,.68,1.22,plaster],[1.68,2.43,.2,teal],[1.79,2.28,.05,0x5acecc],[2,.31,.4,plaster]])rod(f,0,y,0,w,h,w,c,paint)
 for(let i=0;i<12;i++){
  const a=i*PI/6
  bar(f,[1.13*cos(a),1.81,1.13*sin(a)],[1.42*cos(a),.69,1.42*sin(a)],.048,0x9aecec,lit)
 }
 // Shop fronts and upper-storey architecture. The market faces the square.
 for(const [x,z,w,d,h,key] of lots){
  if(key==='fountain')continue
  const p=group(districts[+(x>96)],x,0,z)
  const [name,wall,trim]=key==='east'?[z< -10?'LAVANDERÍA  24':z>10?'FOTO  SOL':'SALÓN  ESTRELLA',0x80a5a7,z>10?red:night]:fronts[key],isMarket=key==='market',isGym=key==='gym'
  box(p,0,h/2,0,w,h,d,wall,surf.plaster)
  box(p,0,h-.23,0,w+.55,.39,d+.55,trim)
  box(p,0,h+.075,0,w+.75,.22,d+.75,plaster)
  box(p,0,h+.53,0,w*.71,1,d*.56,wall)
  for(let k=0;k<3;k++){
   let u=w*(k-1)*.18
   box(p,u,h+1.24,0,1.4,.72,1.21,0x878786)
   for(let n=0;n<3;n++)box(p,u,h+1.09+n*.14,.616,1.19,.06,.02,night)
  }
  const front=x>147||x===39?3:z>0?2:0
  for(let j=0;j<4;j++){
   const L=j%2?d:w,q=group(p,0,0,0,j*PI/2)
   q.translateZ((j%2?w:d)/2)
   const n=Math.max(2,Math.floor(L/2.87)),bay=(L-.82)/n
   box(q,0,.31,.018,L,.61,.09,trim)
   box(q,0,3.76,.18,L+.17,.24,.63,trim)
   for(let i=0;i<n;i++){
    const u=(i-(n-1)/2)*bay
    if(j===front){
     // The boxing club and studio have their own blinds, posters and signage.
     if(isGym||key==='radio'){
      pane(q,u,1.73,.12,bay-.27,2.51,trim)
      for(let k=0;k<6;k++)box(q,u,2.88-k*.118,.28,bay-.21,.073,.12,trim)
      if(i===1||i===n-2){
       if(isGym){
        box(q,u,1.44,.29,1.27,1.63,.045,0xffdfa6)
        sign(q,u,1.95,.32,1.22,.42,'VIERNES','#a8312c','#fff0cf')
        sign(q,u,1.02,.32,1.22,.61,'BOXEO','#242c38','#fff0cf')
        for(let k of [-1,1])oval(q,u+.21*k,1.55,.338,.41,.38,.07,red)
       }else sign(q,u,1.65,.32,1.74,.56,'ON AIR','#96212a','#ffdfb4','neon')
      }
     }else pane(q,u,1.73,.12,bay-.27,2.51,trim,isMarket?0:(i+Math.floor(x))%4,i%4)
    }
    else{
     box(q,u,1.88,.046,bay-.31,2.13,.08,night)
     box(q,u,1.85,.115,bay-.45,1.84,.085,0x87a9ac,glass)
     box(q,u,1.85,.18,.062,1.9,.05,plaster)
    }
    for(let y=5.52;y<h-1;y+=3){
     const W=key==='bank'?bay-.13:bay*.65
     box(q,u,y,.064,W+.2,1.97,.14,trim)
     add(q,windowGeometry,u,y,.14,W,1.83,1,0xffffff,windows)
     box(q,u,y-.98,.2,W+.43,.11,.44,plaster)
     if(j===front){
      box(q,u,y,.16,.072,1.89,.09,plaster)
      if(key==='hotel'||key==='suites'||key==='salon'){
       box(q,u,y-1.04,.55,bay-.08,.15,1.32,plaster)
       box(q,u,y-.59,1.12,bay-.15,.83,.09,trim)
       box(q,u,y-.15,1.12,bay-.11,.07,.17,plaster)
      }
     }
    }
   }
   if(j!==front||!name)continue
   // Leave the ATM in its own bay, three metres east of the bank door.
   const entry=key==='bank'?-3.1:0
   box(q,entry,1.34,.4,2.31,2.68,.17,trim)
   for(let side of [-1,1]){
    box(q,entry+side*.51,1.33,.508,.96,2.51,.06,night)
    box(q,entry+side*.51,1.51,.559,.81,1.91,.05,0x65949a,glass)
    box(q,entry+side*.16,1.23,.631,.044,.51,.07,lemon)
   }
   sign(q,entry,2.69,.537,1.62,.31,'ENTRADA','#193a49','#ffe6ab')
   // Tile kickplates, shop shades and period window air conditioners.
   for(let y of [.23,.47])box(q,0,y,.07,L-.06,.026,.032,plaster)
   for(let i=0;i<n;i++){
    const u=(i-(n-1)/2)*bay
    box(q,u,3.012,.27,bay-.12,.056,.38,trim)
    box(q,u,2.97,.41,bay-.26,.032,.069,lemon,lit)
    if(i%3===0&&h>8){
     box(q,u,4.76,.41,.92,.44,.49,0x948b7d)
     box(q,u,4.75,.663,.78,.31,.028,0x3b4146)
     for(let k=0;k<4;k++)box(q,u,4.64+.073*k,.689,.76,.026,.036,0xe2d6c1)
    }
   }
   const span=Math.min(L-.61,Math.max(4,name.length*.63))
   if(key==='salon'){
    for(const side of [-1,1]){
     for(let i=0;i<3;i++){
      const u=side*(2.15+i*1.12),c=[0xd54e33,0x15928c,0x30323b][i]
      bar(q,[u,2.4,.33],[u-.36,2.15,.33],.022,lemon)
      bar(q,[u,2.4,.33],[u+.36,2.15,.33],.022,lemon)
      box(q,u,1.66,.35,.65,.82,.09,c)
      for(const k of [-1,1])box(q,u+.237*k,2.09,.35,.16,.29,.09,c)
     }
     sign(q,side*5.96,1.7,.32,1.74,1.18,'$ 3 +','#a33438','#fff4d3')
    }
   }
   if(isMarket||isGym||key==='salon'||key==='cafe'||key==='florist'||key==='bakery'){
    const n=Math.round(L/.6)
    for(let i=0;i<n;i++){
     let u=(i-(n-1)/2)*L/n,tone=i%2?plaster:trim
     box(q,u,3.19,.94,L/n+.006,.085,1.96,tone).rotation.x=.31
     box(q,u,2.77,1.85,L/n,.3,.085,tone)
    }
   }else{
    box(q,0,3.21,.66,L+.07,.25,1.55,trim)
    box(q,0,3.04,1.36,L-.24,.08,.11,lemon,lit)
   }
   box(q,0,4.21,.38,span+.28,1.38,.32,night)
   sign(q,0,4.21,.55,span,1.2,name,isGym?'#80232b':isMarket?'#176253':'#193a49','#ffe6ab',key==='salon'?'script':'neon')
   if(isMarket)for(let i=-4;i<=4;i++)if(i){
    const u=i*2.35
    box(q,u,.5,.5,2.12,.96,.93,0x9e6036)
    for(let k=0;k<4;k++)box(q,u,.21+k*.19,1,2.19,.135,.04,0xc98449)
    for(let k=0;k<12;k++)oval(q,u+(k%6-2.5)*.301,1.055+random()*.07,.3+Math.floor(k/6)*.41,.295,.286,.32,[0xdb4424,0xf09b26,0x6a9c45][Math.abs(i)%3])
   }
   if(isGym)for(let k of [-1,1]){
    rod(q,k*5.7,2.31,.65,.045,1.49,.045,night)
    rod(q,k*5.7,1.37,.65,.54,1.4,.54,red)
    rod(q,k*5.7,1.93,.65,.565,.22,.565,night)
   }
  }
  if(key==='radio'){
   const mast=group(p,0,h+1,0)
   for(let i=0;i<8;i++){
    let a=1.63-i*.18,b=a-.18,c=i%2?red:plaster,y=i*3
    for(let k of [-1,1])for(let t of [-1,1]){
     bar(mast,[k*a,y,t*a],[k*b,y+3,t*b],.133,c)
     bar(mast,[k*a,y,t*a],[-k*b,y+3,t*b],.06,c)
     bar(mast,[k*a,y,t*a],[k*b,y+3,-t*b],.06,c)
    }
   }
   oval(mast,0,24,0,.54,.67,.54,0xff3527,lit)
   for(const rot of [0,PI])sign(group(p,0,h+2.42,0,rot),0,0,4.67,11.52,2.42,'SOL  97.7','#922934','#ffedac','neon')
  }
 }
 for(let g of [base,...districts])bake(g)
 return districts
}
