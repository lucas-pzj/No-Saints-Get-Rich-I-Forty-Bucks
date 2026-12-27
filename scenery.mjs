import * as T from 'three'
import {routes,hubs} from './island.mjs'
const {cos,sin,atan2,hypot,PI}=Math
const bone=0xffe6bb,teal=0x187272,iron=0x283942,red=0xc64635,honey=0xffca53,wood=0x9c5e3a
const cone=new T.ConeGeometry(.5,1,7),rock=new T.IcosahedronGeometry(.5,0)
const disk=(r,y,hole=0)=>{
 const geo=hole?new T.RingGeometry(hole,r,64):new T.CircleGeometry(r,64)
 const uv=geo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*r/3,uv.getY(i)*r/3)
 return geo.rotateX(-PI/2).translate(0,y,0)
}
export function landscape({root,group,add,box,rod,bar,oval,bake,sign,pane,paint,lit,roadMat,paving,ocean,floor,surf}){
 let seed=73
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const zones=[],hidden=[]
 function chunk(x,z,r){
  const g=group(root,x,0,z)
  zones.push({x,z,r,g})
  return g
 }
 function finish(g){
  bake(g)
  for(const a of g.children)if([paving,roadMat,ocean].includes(a.material)){a.castShadow=false;hidden.push(a)}
 }
 const sea=group(root)
 floor(sea,40,-464,1460,986,-2.36,ocean,19)
 finish(sea)
 function pine(p,x,z,h){
  rod(p,x,h*.26,z,.43,h*.64,.43,0x684636)
  for(let i=0;i<3;i++)add(p,cone,x,h*(.42+.18*i),z,h*(.56-.104*i),h*.55,h*(.56-.104*i),[0x1e5143,0x376443,0x588047][i])
 }
 function palm(p,x,z,h){
  const bend=(rng()-.5)*1.8
  bar(p,[x,-.44,z],[x+bend,h,z],.41,wood)
  for(let n=0;n<11;n++){
   const branch=group(p,x+bend,h,z,n*2.4)
   branch.rotation.order='YXZ';branch.rotation.x=-.74+n*.14
   for(let j=0;j<2;j++)add(branch,rock,0,-.26*j,.81+j*1.35,.96-j*.24,.26,2.25,[0x588137,0x8b9b45,0x337348][n%3]).rotation.x=.37*j
  }
 }
 for(const path of routes){
  const bridge=path[0].j===1,half=bridge?5:6
  const frames=path.map((n,i)=>{
   const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],yaw=atan2(b.x-a.x,b.z-a.z)
   return {...n,dx:cos(yaw),dz:-sin(yaw)}
  })
  for(let first=0;first<frames.length-1;first+=20){
   const last=Math.min(frames.length-1,first+20),mid=frames[(first+last)>>1]
   const g=chunk(mid.x,mid.z,116)
   const pos=(i,v,y)=>{const a=frames[i];return [a.x-mid.x+v*a.dx,y,a.z-mid.z+v*a.dz]}
   function band(l,r,y,mat,col=0xffffff){
    const verts=[],uv=[]
    for(let i=first;i<last;i++){
     if(mat===paving)y=hubs.some(h=>hypot(h.cx-frames[i].x,h.cz-frames[i].z)<12)?-.128:-.012
     for(let [k,u] of [[i,l],[i+1,l],[i,r],[i,r],[i+1,l],[i+1,r]]){
      verts.push(...pos(k,u,y));uv.push(u/6,k*.833)
     }
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.computeVertexNormals()
    add(g,geo,0,0,0,1,1,1,col,mat)
   }
   band(-half,half,-.109,roadMat)
   band(-.087,.087,-.092,lit,honey)
   for(let s of [-1,1]){
    band(s<0?-8.6:half,s<0?-half:8.6,-.012,paving)
    band(s*half-.38*s-.067,s*half-.38*s+.067,-.094,lit,bone)
   }
   for(let i=first;i<last;i++){
    const a=frames[i],b=frames[i+1],len=hypot(a.x-b.x,a.z-b.z)
    const hub=Math.min(...hubs.map(h=>hypot(a.x-h.cx,a.z-h.cz)))
    const m=group(g,(a.x+b.x)/2-mid.x,0,(a.z+b.z)/2-mid.z,atan2(b.x-a.x,b.z-a.z))
    box(m,0,-.61,0,17.33,.96,len+1.25,0xaa957f)
    if(i%2===1)box(m,.24,-.091,0,.082,.01,2.88,0xffda73)
    for(let s of [-1,1]){
     if(hub>31){
      bar(g,pos(i,s*8.46,.73),pos(i+1,s*8.46,.73),.16,bridge?bone:0x9eaaa5,paint)
      box(m,s*8.37,.44,0,.21,1.14,.18,iron)
      box(m,s*8.37,1,0,.24,.13,.22,honey,lit)
      if(bridge)box(m,s*8.28,.19,0,.36,.48,len+.8,0xe6cdb0)
     }
     if(i%5===3&&hub>37){
      rod(m,s*7.9,3.55,0,.13,7.2,.13,iron)
      bar(m,[s*7.9,6.91,0],[s*5.7,7.55,0],.115,iron)
      box(m,5.51*s,7.54,0,1.34,.14,.58,iron)
      box(m,5.47*s,7.44,0,1.03,.095,.46,0xffcc75,lit)
     }
     if(!bridge&&i>7&&hub>33&&(a.z< -246||s===1)){
      add(m,rock,22*s,-3.9,0,32,7.3,36,a.z< -246?0x7f873d:0x698452)
      if(i%2===0)pine(m,s*(12+rng()*6),0,5+rng()*8)
      if(i%4===0&&hub>65)add(m,rock,s*55,-6,0,45,34+rng()*42,50,0x50684c)
      if(i%2)for(let k=0;k<4;k++)add(m,rock,s*(9.6+rng()*2),-.4,k-1.6,2.4,1+rng()*2.2,2.65,0x897d6a)
     }
    }
    if(bridge&&i%4===0)box(m,0,-2.51,0,12,3,.99,0xb99772)
    if(bridge&&[20,42].includes(i)){
     for(let s of [-1,1]){
      box(m,9.21*s,8.48,0,1.37,22.4,2.32,0xc45c40)
      box(m,9.21*s,17.97,0,1.49,.47,2.55,bone)
      box(m,9.21*s,19.84,0,.34,.45,.34,red,lit)
      for(let j of [-7,-5,-3,3,5,7])bar(m,[s*9.21,17.84-Math.abs(j)*.52,0],[s*9,.29,j*4],.133,bone)
     }
     for(let y of [10.47,16.9])box(m,0,y,0,18.16,1.06,1.73,0xac4936)
    }
   }
   finish(g)
  }
 }
 for(const h of hubs){
  const p=chunk(h.cx,h.cz,120),port=h.id==='port',farm=h.id==='farm',lake=h.id==='lake',beach=h.id==='beach'
  const ground=beach?0xf9d699:farm?0xb7a458:lake?0x899455:0xb8a998
  add(p,disk(lake?32.8:39,-.023,13.4),0,0,0,1,1,1,ground,paving)
  rod(p,0,-1.82,0,lake?65:77,3.16,lake?65:77,ground)
  add(p,disk(13.55,-.102),0,0,0,1,1,1,0xffffff,roadMat)
  const front=group(p,h.dx*1.45,0,h.dz*1.45,atan2(-h.dx,-h.dz))
  const trim=beach?teal:lake?0x395143:farm?0xb33629:0x175472
  const wall=beach?0xffb49b:lake?wood:farm?0x9c412d:0xdeae62
  const title={port:'CALDERHOOK   •   03',farm:'COPPERHAY',lake:'ALDERCREST',beach:'DORALUNA'}[h.id]
  box(front,0,2.78,0,18,5.56,9,wall,surf.plaster)
  for(let k of [-1,1]){
   if(farm||lake)box(front,0,6.23,k*2.46,19,.3,5.7,trim,paint).rotation.x=.373*k
   else box(front,0,5.54+k*.23,0,18.73,.27,9.87,k>0?trim:bone)
   for(let j=1;j<=3;j++)pane(front,j*2.38*k,2.05,4.59,2.35,2.35,bone)
   box(front,k*8.68,2.76,4.57,.42,5.67,.43,bone)
   box(front,k*8.68,2.08,6.22,.21,4.16,.2,trim)
   box(front,k*.54,1.56,4.61,.97,3.12,.16,trim)
   box(front,k*.54,2.02,4.71,.78,1.75,.07,iron,paint)
   bar(front,[k*.23,1.08,4.82],[k*.23,1.61,4.82],.07,bone)
  }
  box(front,0,3.96,5.44,18.51,.21,2.25,trim)
  box(front,0,4.73,5.08,11.44,1.66,.35,iron)
  sign(front,0,4.73,5.3,11.23,1.51,title,beach?'#bb4052':farm?'#83291f':'#163b42','#ffdf9a',beach?'script':'neon')
  if(port){
   for(let u of [-21,18]){
    const crane=group(p,u,0,-22,.1)
    for(let k of [-1,1]){
     bar(crane,[k*3,0,0],[k*.7,15,0],.81,honey)
     bar(crane,[0,16,0],[k*10,13,0],.15,iron)
     bar(crane,[8+k*.24,13,0],[8+k*.15,6,0],.055,iron)
    }
    box(crane,0,13,0,24,1,1.53,honey)
    box(crane,0,12,0,3.56,2.17,2.6,iron,paint)
    box(crane,8,6,0,1.35,.61,.7,red)
    for(let i=0;i<4;i++){
     let c=group(crane,0,1.25+2.55*(i%2),-4-Math.floor(i/2)*3)
     box(c,0,0,0,10.6,2.51,2.84,[teal,red,iron,teal][i])
     for(let n=-5;n<=5;n+=.5)box(c,n,0,1.46,.08,2.47,.1,iron)
    }
   }
   for(const u of [-10,1,12]){
    rod(p,u,11,53,4.1,29,4.1,0x944f3c)
    for(let k=0;k<4;k++)rod(p,u,14+k*3,53,4.17,1.31,4.17,bone)
   }
   box(p,0,2,53,37,11,13,0x645451)
  }else if(beach){
   for(let i=0;i<13;i++)if(Math.abs(cos(i*.44))>.32)palm(p,30*cos(i*.44),30*sin(i*.44),6+rng()*6)
   for(let k of [-1,1]){
    const hotel=group(p,47,0,k*16)
    box(hotel,13,12,0,17,29,16,0xec9375)
    for(let j=0;j<9;j++){
     box(hotel,13,2.9*j,0,19,.46,17,bone)
     box(hotel,4.43,2.9*j+1.28,0,.28,1.66,15,teal,paint)
    }
    box(hotel,6,16,0,2.56,27,3,0xf8bd8b)
    box(hotel,6,29,0,1.62,4,1.77,bone)
   }
   for(let i=-2;i<=2;i++){
    const u=group(p,-24,0,i*5.3)
    rod(u,0,1.24,0,.075,2.48,.075,wood)
    add(u,cone,0,2.57,0,3.84,.93,3.84,i%2?red:teal)
    for(let k of [-1,1])box(u,.71,.24,k*.88,2.18,.26,.81,bone)
   }
  }else if(farm){
   for(let n=0;n<2;n++){
    rod(p,-24,7,14+n*6,5.61,14,5.61,0xb1b5b4,paint)
    add(p,cone,-24,15,14+n*6,6.06,2.37,6.06,iron)
    for(let y=1;y<14;y+=2)rod(p,-24,y,14+n*6,5.73,.136,5.73,iron)
   }
   for(let i=-6;i<=6;i++){
    rod(p,18,.73,i*4,.23,1.68,.23,wood)
    box(p,32,.48,i*4,24,1.05,3.61,i%2?0xa38d34:0xbdaa4b)
    for(let k of [-1,1])pine(p,k*46,i*6,7+rng()*7)
   }
   for(let y of [.81,1.32])box(p,18,y,0,.115,.173,48,bone)
  }else{
   add(p,disk(128,-.74),0,0,0,1,1,1,0x93d8f6,ocean)
   for(let j=0;j<=70;j++){
    const a=2.03+j*5.49/70,r=105+18*rng(),t=20+17*rng()+11*cos(a*7)
    const x=r*cos(a),z=r*sin(a)
    add(p,cone,x,t*.45,z,51,t*1.25,51,0x556462)
    if(t>28)add(p,cone,x,t*.948,z,11,t*.27,11,0xf9eadd)
    pine(p,81*cos(a),81*sin(a),6+6*rng())
   }
   for(let u=0;u<19;u++)box(p,28+u*.88,-.012,-3,.853,.15,4,wood)
   for(let k of [-1,1])for(let u=0;u<6;u++)rod(p,28+u*3,-.74,-3+k*2,.24,3.67,.24,wood)
   for(let k=0;k<4;k++){
    const boat=group(p,47+k*4,-.54,-8+k*5.5,k*1.43)
    rod(boat,0,0,0,1.81,.51,4.35,k%2?red:bone)
    rod(boat,0,.26,0,1.55,.09,3.86,wood)
    rod(boat,0,.32,0,1.3,.09,3.45,iron)
   }
  }
  finish(p)
 }
 for(const [x,z,title] of [[0,-72,'PORT  CALDERHOOK'],[142,-72,'DORALUNA  BEACH']]){
  const p=chunk(x,z,20)
  for(let s of [-1,1])rod(p,s*9,3.61,0,.27,7.22,.27,iron)
  box(p,0,7.18,0,18.8,.4,.52,iron)
  sign(p,0,6.91,.37,11.4,1.75,title,'#135345','#fff9da')
  sign(group(p,0,0,0,PI),0,6.91,.37,11.4,1.75,'MIRALUZ','#135345','#fff9da')
  finish(p)
 }
 return {hidden,step(pos){for(let q of zones)q.g.visible=hypot(pos.x-q.x,pos.z-q.z)<q.r+146}}
}
