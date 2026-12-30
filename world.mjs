import {signals,fleetRenderer} from './signals.mjs'
import {utilityPoles} from './traffic.mjs'
import {lightMap,roadPaint,apartmentWindows,roomSeed} from './citylight.mjs'
import {social,walkLane} from './crowd.mjs'
import {findPath,pass} from './game.mjs'
import {bystander} from './duel.mjs'
import {landscape} from './scenery.mjs'
import {streetEdge} from './motion.mjs'
import {extension} from './blocks.mjs'
import {garage} from './garage.mjs'
import {details,marina} from './street.mjs'
import {surfaces,twilight,glazing,clearcoat} from './surfaces.mjs'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {parked,origins,buildings,palms,poles,benches,poi,turn,clamp,dist} from './game.mjs'
const pi=Math.PI,sin=Math.sin,cos=Math.cos,vec=(...p)=>new T.Vector3(...p),color=c=>new T.Color(c)
const cream=0xffedcd,navy=0x203040,sea=0x1e7174,red=0xc94b38,pink=0xff8368,ice=0x88e9db
export function world(scene,surface,mobile,rooms){
 const surf=surfaces(mobile)
 surf.uniforms.cityGlow={value:lightMap()}
 let seed=8357,random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),choose=a=>a[Math.floor(random()*a.length)]
 function texture(w,h,draw,wrap=1){
  let c=surface(w,h);draw(c.getContext('2d'),w,h)
  let m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.setScalar(wrap);m.anisotropy=4;return m
 }
 const root=new T.Group();scene.add(root)
 const group=(parent,x=0,y=0,z=0,rot=0)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);g.rotation.y=rot;return g}
 const solid=new T.MeshStandardMaterial({vertexColors:true,roughness:.89}),paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.18}),glass=new T.MeshStandardMaterial({vertexColors:true,roughness:.18,metalness:.38}),lit=new T.MeshBasicMaterial({vertexColors:true}),leaf=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.82})
 glazing(glass,false,surf.uniforms.lighting);clearcoat(paint)
 if(rooms){rooms.colorSpace=T.SRGBColorSpace;rooms.anisotropy=4}
 const interiors=rooms?glazing(new T.MeshBasicMaterial({map:rooms,vertexColors:true}),true,surf.uniforms.lighting):null
 const floret=new T.IcosahedronGeometry(.5,0)
 const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(.5,8,6),tube=new T.CylinderGeometry(.5,.5,1,9),circle=new T.CylinderGeometry(.5,.5,1,16)
 let geoCache=new Map()
 function add(p,geo,x,y,z,w,h,d,c,mat=solid){
  let n=new T.Mesh(geo,mat);n.position.set(x,y,z);n.scale.set(w,h,d);p.add(n);n.tint=c;return n
 }
 const box=(p,...v)=>add(p,cube,...v),oval=(p,...v)=>add(p,v[3]<.199?floret:ball,...v),rod=(p,...v)=>add(p,tube,...v)
 const up=vec(0,1,0)
 function bar(p,a,b,r,c,mat=solid){
  let A=vec(...a),B=vec(...b),M=A.clone().lerp(B,.5)
  let t=rod(p,M.x,M.y,M.z,r,A.distanceTo(B),r,c,mat)
  t.quaternion.setFromUnitVectors(up,B.sub(A).normalize());return t
 }
 function bake(p){
  p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert(),by=new Map(),tmp=new T.Matrix4()
  p.traverse(o=>{
   if(!o.isMesh||o.tint===undefined)return
   let geo=o.geometry,m=o.material
   if(geo.index){if(!geoCache.has(geo))geoCache.set(geo,geo.toNonIndexed());geo=geoCache.get(geo)}
   let g=geo.clone();g.applyMatrix4(tmp.multiplyMatrices(inv,o.matrixWorld))
   let rgb=color(o.tint),n=g.attributes.position.count,clr=new Float32Array(n*3)
   if(m===windows)g.setAttribute('roomKey',new T.BufferAttribute(new Float32Array(n).fill(roomSeed(o.matrixWorld)),1))
   for(let i=0;i<n;i++){
    const Y=g.attributes.position.getY(i)
    let factor=m.isMeshBasicMaterial?1:(.67+.33*clamp((Y+.05)/1.64,0,1))
    if(m===paving||m===roadMat||m===stripes)factor=1
    clr[i*3]=rgb.r*factor;clr[i*3+1]=rgb.g*factor;clr[i*3+2]=rgb.b*factor
   }
   g.setAttribute('color',new T.BufferAttribute(clr,3))
   if(!by.has(m))by.set(m,[]);by.get(m).push(g)
  })
  p.clear()
  for(let [m,gs] of by){
   let g=mergeGeometries(gs,false),o=new T.Mesh(g,m)
   o.castShadow=!m.isMeshBasicMaterial&&m!==glass;o.receiveShadow=true;p.add(o);gs.forEach(f=>f.dispose())
  }
  return p
 }
 function scatter(c,w,h,n){
  for(let i=0;i<n;i++){
   c.fillStyle=random()>.5?'rgba(246,215,197,.16)':'rgba(34,24,30,.18)'
   c.fillRect(random()*w,random()*h,random()*2+.4,random()*1.75+.3)
  }
 }
 const stripes=roadPaint(surf.uniforms)
 const roadMat=new T.MeshStandardMaterial({map:texture(512,512,(c,w,h)=>{
 c.fillStyle='#48474c';c.fillRect(0,0,w,h);scatter(c,w,h,41500)
 for(let i=0;i<55;i++){c.fillStyle='rgba(6,23,30,.034)';c.fillRect(random()*w,0,random()*21+2,h)}
 c.strokeStyle='#312f3466';c.lineWidth=1.5
 for(let i=0;i<9;i++){c.beginPath();let x=random()*510,y=random()*500;c.moveTo(x,y)
 for(let j=0;j<20;j++)c.lineTo(x+=random()*10-4,y+=random()*9-2);c.stroke()}
 }),roughness:.68,vertexColors:true})
 const paving=new T.MeshStandardMaterial({map:texture(512,512,(c,w,h)=>{
 c.fillStyle='#756965';c.fillRect(0,0,w,h)
 for(let x=0;x<512;x+=128)for(let y=0;y<512;y+=128){
 c.fillStyle=choose(['#b9a698','#bea99b','#c7b2a1','#c4b5aa','#c1ad9f']);c.fillRect(x+1,y+1,126.5,126.5)
 c.fillStyle='#36282925';c.fillRect(x+1,y+1,126,2);c.fillRect(x+1,y+1,2,126);c.fillStyle='#ffedde77';c.fillRect(x+1,y+126,126,1);c.fillRect(x+126,y+1,1,126)}
 // Chipped paving joints, aggregate and repaired corners.
 let grainSeed=76
 const grit=()=>((grainSeed=Math.imul(grainSeed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<420;i++){
  const vertical=i%2,u=Math.floor(grit()*4)*128+(grit()-.5)*6,v=grit()*512
  c.fillStyle=i%3?'#44373055':'#f8e9dd77'
  c.fillRect(vertical?u:v,vertical?v:u,1+grit()*3,1+grit()*3)
 }
 for(const [x,y,dir] of [[128,46,1],[384,269,-1],[256,403,-1]]){
  c.strokeStyle='#503e3255';c.lineWidth=1.15;c.beginPath();c.moveTo(x,y)
  let a=x,b=y
  for(let n=0;n<16;n++){a+=dir*grit()*5;b+=grit()*6-1;c.lineTo(a,b)}
  c.stroke()
 }
 scatter(c,w,h,24500)}),vertexColors:true})
 function floor(p,x,z,w,d,y,mat,sc=5.8){
 let g=new T.PlaneGeometry(w,d);let uv=g.attributes.uv
 for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*w/sc,uv.getY(i)*d/sc)
 let o=add(p,g,x,y,z,1,1,1,0xffffff,mat);o.rotation.x=-pi/2;return o
 }
 function sign(p,x,y,z,w,h,txt,bg,fg,style='block'){
  let H=128,W=Math.max(96,Math.round(H*w/h))
  let t=texture(W,H,(c,W,H)=>{
    c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle=fg;c.lineWidth=H*.02
    c.strokeRect(4,4,W-8,H-8);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle'
    c.font=style==='script'?'bold italic 84px Georgia, serif':'900 84px Arial, sans-serif'
    c.shadowColor=fg;c.shadowBlur=style==='neon'?13:0
    c.fillText(txt,W*.5,H*.55,W*.88)
  })
  let mat=new T.MeshBasicMaterial({map:t,vertexColors:true})
  return add(p,new T.PlaneGeometry(),x,y,z,w,h,1,0xffffff,mat)
 }
 let windows=new T.MeshStandardMaterial({vertexColors:true,roughness:.36,metalness:.12,map:texture(128,192,(c,w,h)=>{
  let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#527789');g.addColorStop(.55,'#304655');g.addColorStop(.61,'#efb483');g.addColorStop(.71,'#977465');g.addColorStop(1,'#243944')
  c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#182930ac'
  for(let x=0;x<w;x+=11)c.fillRect(x,108+random()*30,12,h)
  for(let x=0;x<w;x+=14){c.fillStyle='#fff6d51f';c.fillRect(x,0,3,h)}
  c.fillStyle='#20262e92';c.fillRect(0,0,w,22)
  for(let y=0;y<52;y+=6)c.fillRect(0,y,w,2)
  c.fillStyle='#fff0c51f';c.beginPath();c.moveTo(122,0);c.lineTo(119,111);c.lineTo(28,192);c.lineTo(0,192);c.fill()
 })})
 apartmentWindows(windows,surf.uniforms.lighting)
 function pane(p,x,y,z,w,h,a=cream,room=-1,variant=0){
  let show=room>=0&&interiors
  if(show){
   let geo=new T.PlaneGeometry(),uv=geo.attributes.uv
   let x0=room%2*.5,y0=room<2?.5:0
   for(let i=0;i<4;i++){
    let u=uv.getX(i)
    let span=variant<0?.103:.233
    let index=variant<0?.039+(-variant-1)*.103:(variant%2)*.247
    if(variant>=2&&variant%4>1)u=1-u
    uv.setXY(i,x0+.005+index+span*u,y0+.038+uv.getY(i)*.438)
   }
   add(p,geo,x,y,z+.101,w,h,1,0xffffff,interiors)
   for(let k of [-1,1]){
    box(p,x+k*(w/2-.022),y,z+.135,.05,h+.08,.087,0xb39c77,paint)
    box(p,x,y+k*(h/2-.011),z+.135,w,.043,.09,0xb5aa94,paint)
   }
   for(let j=0;j<variant%4+1;j++)box(p,x,y+h*.455-j*.046,z+.144,w,.026,.072,0x684d41)
  }
  box(p,x,y,z,w+.14,h+.16,.17,a)
  if(!show)add(p,new T.PlaneGeometry(),x,y,z+.101,w,h,1,0xffffff,windows)
  box(p,x,y,z+.12,.045,h,.045,0x354748);box(p,x,y+h*.32,z+.118,w,.04,.05,navy)
  box(p,x,y-h/2-.084,z+.12,w+.27,.14,.29,a)
 }
 surf.bind(roadMat,'tarmac');surf.bind(paving,'paving')
 let city=group(root)
 floor(city,0,0,74,114,-.115,roadMat,6)
 for(let side of [-1,1]){
  for(let [z,d] of [[-36,24],[-1.5,28],[35,27]]){
   const link=z===-1.5
   if(link){
    floor(city,side*15.535,z,19.07,d,0,paving)
    floor(city,side*30.645,z,2.71,d,0,paving)
    for(let edge of [25.07,29.29])for(let n=0;n<28;n++)box(city,side*edge,-.051,z-13.5+n,.157,.165,.989,n<3||n>24?red:0xeadcbe)
    for(let line of [25.48,28.88])box(city,side*line,-.107,z,.065,.01,26.8,0xeee0bf)
    for(let line of [-14.81,11.81])for(let j of [-1,1])box(city,side*27.18+j*.88,-.108,line,1.52,.012,.16,0xe6d4a9)
    for(let line of [-19.75,17])for(let q=8;q<24;q+=4)box(city,q*side,-.106,line,2.5,.012,.086,0xf6c662)
   }else floor(city,side*19,z,26,d,0,paving)
   for(let k=-d/2+.5;k<d/2;k+=1)box(city,side*6.03,-.049,z+k,.23,.17,.993,Math.abs(k)>d*.5-3?red:0xe5d0ac)
   for(let a of [-1,1]){
    box(city,side*(link?15.535:19),-.05,z+a*d/2,link?19.07:26,.14,.17,0xe4c6a6)
    if(link)box(city,side*30.645,-.05,z+a*d/2,2.71,.14,.17,0xe4c6a6)
   }
  }
  box(city,side*.11,-.109,0,.074,.009,109,0xe3aa52,stripes)
  if(side<0)box(city,side*31.95,.26,0,.35,.68,100,cream)
  for(let k=-49;k<49;k+=4){
   if(side<0)box(city,side*31.9,.55,k,.51,1.3,.51,0xd3c0a3)
   if(side<0)box(city,side*31.9,1.23,k,.61,.09,.61,cream)
   if(Math.abs(k-17)>4&&Math.abs(k+20)>4)box(city,side*3.71,-.107,k,.095,.01,2.4,0xdccbb3,stripes)
  }
  for(let z of [17,-19.75]){
   for(let j=0;j<10;j++)box(city,-5.45+j*1.21,-.104,z+side*2.9,.66,.01,1.88,0xe9dcc9,stripes)
   box(city,side*2,-.102,z+side*4.65,3.8,.01,.28,cream,stripes)
  }
 }
 const frondMap=texture(512,256,(c,w,h)=>{
  c.clearRect(0,0,w,h)
  for(let k of [-1,1]){
   for(let j=46;j>=0;j--){
    let a=(j+.21*random())/48,t=a*w,reach=(.28+.72*sin(pi*(a*.96+.04))**.61)*(1-a**6)
    let L=reach*(95+random()*30)
    let end=Math.min(511,t+reach*(44+105*a))
    let bent=128+k*L
    c.fillStyle=choose(['#dbd481','#89a361','#cada93','#b8ba6e','#eff0bc'])
    c.beginPath();c.moveTo(t,128-k*1)
    c.quadraticCurveTo(t+(end-t)*.24,128+k*L*.79,end,bent)
    c.quadraticCurveTo(t+16,128+k*L*.46,t+14,128-k*1)
    c.closePath();c.fill()
    c.strokeStyle='#fff3c780';c.lineWidth=1.16;c.beginPath();c.moveTo(t+6,128)
    c.quadraticCurveTo(t+15,128+k*L*.55,end,bent);c.stroke()
   }
  }
  c.fillStyle='#efe484';c.beginPath();c.moveTo(0,122);c.lineTo(w,128);c.lineTo(0,134);c.fill()
 })
 frondMap.wrapS=frondMap.wrapT=T.ClampToEdgeWrapping
 leaf.map=frondMap;leaf.alphaTest=.34;leaf.roughness=.69;leaf.shadowSide=T.DoubleSide
 const bark=new T.MeshStandardMaterial({roughness:.89,vertexColors:true,map:texture(256,256,(c,w,h)=>{
  c.fillStyle='#a28469';c.fillRect(0,0,w,h)
  for(let i=0;i<34;i++){
   c.strokeStyle=choose(['#54342654','#6c493a6a','#d2aa87ab','#31212160'])
   c.lineWidth=1+random()*4
   c.beginPath();c.moveTo(0,i*8-2);c.bezierCurveTo(56,i*8+9,173,i*8-11,w,i*8-2);c.stroke()
  }
  scatter(c,w,h,15280)
 })})
 function palm(p,x,z,h){
  let angle=random()*pi*2,X=x,Z=z
  for(let i=0;i<12;i++){
   let x1=x+(i+1)**2*.006*cos(angle),z1=z+(i+1)**2*.006*sin(angle)
   let r=.421-i*.014+.141*Math.exp(-i*1.1)
   bar(p,[X,i*h/12-.025,Z],[x1,(i+1)*h/12+.024,z1],r,choose([0xddc0a3,0xeed8c9,0xc0ad98]),bark)
   rod(p,X,i*h/12,Z,r+.01,.048,r+.01,0x443028);X=x1;Z=z1
  }
  let verts=[],normals=[],uv=[],cols=[]
  for(let i=0;i<16;i++){
   let a=i*2.403+angle,dx=cos(a),dz=sin(a)
   let L=(2.18+random()*1.69)*(h/7.6)**.5,lift=3.33-i*.192,drop=1.93+random()*1.01
   let clr=color(i>13?choose([0x95703b,0x795631,0x515227]):choose([0x4c7f54,0x729849,0x687d2e,0x85a758,0x375934,0x638d37,0x9eae50]))
   let pos=(t,u=0)=>[X+L*t*dx-u*dz,h+lift*t-drop*t*t-.47*Math.abs(u)+.045*sin(t*12+a),Z+L*t*dz+u*dx]
   let w=.54+random()*.29
   for(let j=0;j<7;j++){
    let t=j/7,f=(j+1)/7
    for(let s of [-1,1]){
     for(let [v,k] of [[t,0],[f,0],[f,s],[t,0],[f,s],[t,s]]){
      verts.push(...pos(v,w*k));uv.push(v,k*.5+.5)
      let n=vec((2*v*drop-lift)/L*dx-.33*dz*s,1,(2*v*drop-lift)/L*dz+.33*dx*s).normalize()
      normals.push(...n.toArray())
      let variation=.71+v*.45
      cols.push(clr.r*variation,clr.g*variation,clr.b*variation)
     }
    }
   }
  }
  let g=new T.BufferGeometry()
  for(let [k,d,size] of [['position',verts,3],['normal',normals,3],['uv',uv,2],['color',cols,3]])g.setAttribute(k,new T.Float32BufferAttribute(d,size))
  let mesh=new T.Mesh(g,leaf);p.add(mesh);mesh.keep=true
  for(let i=0;i<6;i++)oval(p,X+.23*sin(i),h-.29,Z+.23*cos(i),.34,.57,.35,0x64472c)
  box(p,x,.008,z,1.08,.015,1.22,0x745a45)
  for(let s of [-1,1]){
   box(p,x+s*.54,.015,z,.055,.034,1.24,0x9c8060)
   box(p,x,.015,z+s*.61,1.11,.034,.042,0x97795a)
  }
  for(let i=0;i<13;i++){
   const a=pi*2*random(),j=.24+random()*.19
   const o=oval(p,x+j*sin(a),.067,z+j*cos(a),.116,.19+random()*.15,.085,choose([0x495d21,0x667133,0x445424,0x365325]))
   o.rotation.z=-sin(a)*.96;o.rotation.x=cos(a)*.96
  }
 }
 for(let [x,z] of palms)palm(city,x,z,5.9+random()*4.1)
 for(let [x,z] of poles){
  let s=Math.sign(x)
  rod(city,x,3.3,z,.13,6.6,.13,0x49434a)
  rod(city,x,.42,z,.28,.84,.28,navy)
  bar(city,[x,6.5,z],[x-s*2.1,7.2,z],.085,0x433e41)
  box(city,x-s*2.25,7.17,z,.92,.19,.38,navy);box(city,x-s*2.25,7.06,z,.83,.08,.32,0xffdb94,lit)
 }
 for(const [n,z] of utilityPoles.entries()){
  rod(city,11.3,4.76,z,.21,9.52,.21,0x563e32);box(city,11.3,8.94,z,2.29,.17,.14,0x3a3031)
  for(let x of [10.5,11.56,12.05])for(let i=0;i<9;i++){
   let pt=j=>[x,9.08-.65*sin(j*pi/9),z+j*((utilityPoles[n+1]??53)-z)/9]
   bar(city,pt(i),pt(i+1),.023,0x29212a)
  }
 }
 for(let [x,z] of benches){
  let g=group(city,x,0,z,Math.sign(x)*pi/2)
  for(let i=0;i<4;i++){box(g,0,.49,.15*i-.22,2.1,.07,.13,0xaf714b);if(i<3)box(g,0,.65+i*.15,-.28,2.1,.121,.055,0xad6d49)}
  for(let i of [-.78,.78]){box(g,i,.25,0,.09,.49,.55,sea);box(g,i,.71,-.32,.08,.7,.07,sea)}
 }
 function pot(p,x,z){
  box(p,x,.32,z,.97,.64,1.13,0xd9c1a8);box(p,x,.65,z,1.09,.12,1.25,cream)
  for(let i=0;i<21;i++){
   let u=(random()-.5)*.81,v=(random()-.5)
   let a=oval(p,x+u,.95,z+v,.28,.43+random()*.46,.242,choose([0x677645,0x2d5940,0x51805e]))
   a.rotation.z=-u*1.9;a.rotation.x=v*1.3
   if(i%3===0)oval(p,x+u,1.26,z+v,.165,.19,.166,0xf64b57)
  }
 }
 const spec={
 motel:[0xf6b095,0x2b888d,'PALMERA','#125b61','#ffffbd'],
 depot:[0xe8cda2,0x245d6d,'SANTA VELORA  •  BUS','#153851','#ffde89'],
 bar:[0x70b6b0,0xe56451,'LA PERLA','#b3392c','#fbe2ae'],
 club:[0xe1b568,0x335078,'CASA DEL SOL','#25425b','#ffd283'],
 cinema:[0xd9dbb9,0xc35349,'CINÉ MIRAMAR','#892c39','#ffeba3'],
 diner:[0x69afbd,0x952f3d,'Bluebird','#ac3739','#ffdc90'],
 shop:[0xed9b7a,0x384459,'MARÉA   •   RECORDS','#282438','#ffc89a']
 }
 const decor=details({city,group,add,box,bar,rod,oval,sign,texture,paint,lit,leaf})
 function build(b){
  let [x,z,w,d,h,key]=b,s=Math.sign(x),p=group(city,x-s*w/2,0,z,-s*pi/2)
  let [wall,trim,title,bg,fg]=spec[key]
  box(p,0,h/2,-w/2,d,h,w,wall,surf.plaster);box(p,0,h-.2,-w/2,d+.41,.29,w+.49,trim)
  for(let f of [.16,3.15,h-.57,h+.1])box(p,0,f,-w/2,d+.28,.17,w+.25,cream)
  for(let j=0;j<4;j++){
   let u=random()*(d-3)-d/2+1.5;box(p,u,h+.36,-3-random()*6,1.5,.84,1.94,0x9c9690)
  }
  for(let f=4.83;f<h-1;f+=2.74){
   let count=Math.floor(d/2.9)
   for(let k=0;k<count;k++){
    let u=d*((k+.5)/count-.5)
    pane(p,u,f,0,1.7,1.59)
    if(key==='motel'||key==='club'){
     box(p,u,f-.31,.76,2.83,.07,.09,trim)
     for(let i=-1.38;i<1.46;i+=.3)box(p,u+i,f-.69,.76,.048,.78,.05,trim)
     box(p,u,f-1.11,.42,3.14,.21,1.01,cream)
    }else if(k%2===1){
     box(p,u,f-.66,.25,.82,.39,.45,0xa29c91)
     for(let i=0;i<5;i++)box(p,u,f-.78+.056*i,.49,.66,.032,.01,0x544e4c)
    }
   }
   for(let sign of [-1,1])for(let j=0;j<4;j++){
    let k=group(p,sign*d/2,0,-1.7-j*2.94,sign*pi/2);pane(k,0,f,0,1.65,1.69)
   }
  }
  const ent=poi[({shop:'vinyl',depot:'station'})[key]||key],off=ent?(ent.z-z)*s:0
  let room=({shop:1,diner:0,bar:0,motel:2,depot:3})[key]??-1
  let cnt=Math.floor(d/2.31)
  for(let i=0;i<cnt;i++){
   let a=d*((i+.5)/cnt-.5)
   if(Math.abs(a-off)>2.02)pane(p,a,1.65,0,d/cnt-.27,2.13,cream,key==='motel'&&Math.abs(a-off)>5?-1:room,key==='motel'?(a<off?-1:-4):i)
  }
  box(p,off,1.38,.13,2.29,2.73,.26,trim)
  for(let i of [-1,1]){
   pane(p,off+i*.49,1.6,.25,.77,1.87,navy,room,i<0?-2:-3)
   bar(p,[off+i*.17,.89,.41],[off+i*.17,1.42,.41],.052,cream)
  }
  let canopy=key==='depot'?2.78:1.75
  decor.wall(b,p,trim,wall,off,canopy)
  box(p,0,2.96,canopy/2,d+.13,.22,canopy,trim)
  for(let i of [0,.14])box(p,0,2.9+i,canopy+.03,d+.19,.047,.09,i?ice:0xffae6a,lit)
  for(let j=-d/2+1.3;j<d/2;j+=2.1)box(p,j,2.811,.8,.69,.037,.19,0xffdd97,lit)
  box(p,off,3.59,.36,Math.min(d-.6,9.7)+.21,1.23,.57,trim)
  sign(p,off,3.59,.664,Math.min(d-.6,9.7),1.08,title,bg,fg,key==='diner'?'script':'neon')
  for(let sg of [-1,1]){
   let a=sg*(d/2-.46)
   box(p,a,1.53,.1,.63,3.06,.53,trim)
   for(let j=0;j<4;j++)box(p,a,2.17+j*.192,.4,.65,.045,.045,cream)
  }
  if(key==='diner'){pot(p,4.1,.68);pot(p,-3.4,.68)}
  if(key==='motel'){
   for(let a of [-7.3,-.8,9.2]){rod(p,a,1.5,1.35,.24,3,.24,trim);rod(p,a,.27,1.35,.42,.55,.42,cream)}
   let m=group(p,-5.2,0,1.54)
   box(m,0,6.63,0,.43,6.62,1.73,red)
   for(let sg of [-1,1]){
    let f=group(m,.23*sg,6.63,0,sg*pi/2)
    box(f,0,0,0,1.7,6.43,.101,0x9e2f38)
    for(let a of [-1,1])box(f,.79*a,0,.07,.055,6.35,.055,0xffdb88,lit)
    for(let i=0;i<5;i++)sign(f,0,2.4-1.2*i,.085,1.13,1.13,'MOTEL'[i],'#9c2735','#ffe1a3','neon')
   }
   sign(p,2.12,1.82,.33,1.51,.67,'VACANCY','#582c3b','#ff9772','neon')
  }
 }
 buildings.forEach(build)
 let phone=group(city,11.15,0,-10.52,-pi/2)
 box(phone,0,1.25,-.43,1,2.5,.18,sea);box(phone,0,2.32,0,1.06,.4,1.02,cream)
 sign(phone,0,2.31,.53,.98,.31,'PHONE','#265785','#ffffff')
 for(let x of [-.465,.465]){box(phone,x,1.09,0,.055,2.18,.97,0x408696,glass);box(phone,x,1.1,.46,.085,2.2,.09,cream)}
 box(phone,0,1.32,-.24,.49,.81,.3,navy);box(phone,0,1.29,-.079,.25,.26,.06,0x969da4)
 bar(phone,[-.21,1.15,.06],[-.21,1.56,.06],.104,red)
 for(const [x,z,a] of [[-12.65,27,pi/2],[111,8.38,0]]){
  const atm=group(city,x,0,z,a)
  box(atm,0,1.12,0,1.22,2.24,.62,0x123549,paint)
  sign(atm,0,1.98,.33,1.17,.36,'BANCO  $','#06776f','#fff7cf')
  box(atm,0,1.18,.32,1.06,1.11,.07,0xb7b9ac,paint)
  box(atm,-.13,1.43,.37,.65,.44,.05,0x172b32)
  box(atm,-.13,1.43,.40,.54,.34,.02,0x65e5aa,lit)
  box(atm,.36,1.46,.37,.23,.06,.05,0x16252b)
  box(atm,-.08,.78,.37,.64,.1,.05,0x102325)
  for(let i=0;i<12;i++)box(atm,-.23+.11*(i%3),1.15-.065*Math.floor(i/3),.38,.085,.05,.05,0x283e45)
 }
 const districts=extension({city,group,add,box,bar,rod,oval,sign,pane,paint,lit,glass,surf,floor,roadMat,paving,stripes,palm,windows,random,bake})
 const leaves=[];city.traverse(o=>{if(o.keep){o.updateWorldMatrix(true,false);leaves.push(o.geometry.clone().applyMatrix4(o.matrixWorld))}})
 const signalStep=signals({root,city,box,rod,bar,group,stripes})
 bake(city)
 const fronds=new T.Mesh(mergeGeometries(leaves),leaf);fronds.castShadow=true;city.add(fronds)
 let horizon=group(root)
 // Recessed windows, curtains and individual offices at twilight.
 const towers=[0,1,2].map(style=>{
  let t=texture(768,768,(c,w,h)=>{
   c.fillStyle=['#e9d8bd','#76868e','#edc1a8'][style];c.fillRect(0,0,w,h)
   for(let j=0;j<8;j++){
    const y=96*j
    for(let i=0;i<12;i++){
     let x=64*i,pad=[7,2,12][style],H=[60,87,53][style],W=64-pad*2
     c.fillStyle='#192327';c.fillRect(x+pad-2,y+4,W+4,H+6)
     let on=random()<(style===1?.097:.17)
     let g=c.createLinearGradient(x,y,x+12,y+H)
     g.addColorStop(0,on?'#f9d99e':choose(['#314553','#1c3246','#39546d','#425162']))
     g.addColorStop(1,on?'#f2945d':choose(['#c28f68','#678698','#79909d','#485666']))
     c.fillStyle=g;c.fillRect(x+pad,y+7,W,H-1)
     c.fillStyle=on?'#783e32aa':'#eee5d043'
     if(random()<.66)c.fillRect(x+pad,y+6,W,random()*H*.91)
     c.fillStyle='#162837ad';c.fillRect(x+32,y+4,2,H+4)
     if(style!==1){
      c.fillStyle='#584d47ab';c.fillRect(x,y+76,64,5)
      c.fillStyle='#fff4c997';c.fillRect(x,y+81,64,3)
      if(style===2){
       c.fillStyle='#4b5553';c.fillRect(x,y+51,64,3)
       for(let n=0;n<64;n+=8)c.fillRect(x+n,y+53,2,23)
      }
     }else{c.fillStyle='#fff6d8a4';c.fillRect(x,y,2,96)}
    }
   }
  })
  return new T.MeshBasicMaterial({map:t,vertexColors:true})
 })
 function skyline(x,z,w,d,h,i){
  let mat=towers[i%3],tone=choose([0xe5d3c4,0xaabfd5,0xeccbbb,0xb5b7c3,0xe8c3a9])
  let geo=new T.BoxGeometry(w,h,d),uv=geo.attributes.uv
  for(let n=0;n<24;n++){
   let len=n<8?d:w
   uv.setXY(n,(uv.getX(n)*Math.round(len/1.49)+(i%5))/12,uv.getY(n)*Math.max(3,Math.floor(h/2.87))/8)
  }
  add(horizon,geo,x,h*.5,z,1,1,1,tone,mat)
  box(horizon,x,h+.19,z,w+.33,.42,d+.33,0xe1c7b9)
  box(horizon,x,h+.79,z,w*.67,1.4,d*.54,0x9b827b)
  if(i%4===0){
   rod(horizon,x,h+2.69,z,.13,4.52,.13,navy)
   box(horizon,x,h+5,z,.2,.26,.2,0xff3d24,lit)
  }
  if(i%3!==1){
   for(let dx of [-1,1])for(let dz of [-1,1])box(horizon,x+w*.483*dx,h/2,z+d*.478*dz,w*.055,h,d*.091,0xcac1b2)
  }else if(i%2===1){
   box(horizon,x+w*.14,h*.44,z+d*.52,w*.55,h*.88,d*.13,0x829297)
  }
 }
 for(let s of [-1,1]){
  for(let i=0;i<36;i++){
   let x=s*(172+random()*54),z=random()*165-82
   if(s<0)x=-76-random()*38
   let h=6+random()**2*37,w=5+random()*9,d=6+random()*9
   skyline(x,z,w,d,h,i)
  }
  for(let i=0;i<20;i++){
   let x=(i%10-4.5)*10+random()*4-2,z=s*(62+Math.floor(i/10)*16+random()*6)
   let h=(i<10?7:13)+random()**1.8*25,w=5+random()*6
   if(s<0&&x>8&&x<33)h*=.44
   if(i===4)h=34
   if(s>0||Math.abs(x)>16)skyline(x,z,w,8,h,i+1)
  }
  for(let i=0;i<10;i++)palmSmall(s<0?-36:164,i*11-53)
 }
 function palmSmall(x,z){rod(horizon,x,4,z,.3,8,.29,0x5c4238);for(let n=0;n<7;n++)oval(horizon,x+sin(n),8,z+cos(n),3.7,.74,1.3,0x46654b).rotation.y=n}
 for(let k of [-1,1])for(let i=0;i<14;i++)if(k>0||Math.abs(59+i*9-142)>15)skyline(59+i*9,k*(61+random()*6),8.65,11,8+random()*31,i)
 box(horizon,101,-.12,56,122,.27,13,0xb49883)
 box(horizon,0,-.12,56,97,.27,12,0xb49883)
 for(let z of [-49.5,49.5])for(let x=-30;x<32;x+=3.8){
 if(z<0&&Math.abs(x)<10)continue
 box(horizon,x,.57,z,3.5,.3,.2,0xffefcf)
 for(let s of [-1,1]){box(horizon,x+s,.4,z,.21,.9,.2,navy);box(horizon,x+s*.53,.57,z,.78,.31,.22,0xd44b33)}
 }
 for(let z=-67;z<80;z+=7){box(horizon,-61,1.6,z,1.45,7,1.34,0xa19489);box(horizon,-61,5,z,6,.71,7.05,0xb8a099)}
 let seaMotion=marina({root,horizon,group,add,box,bar,rod,paint,lit,sign})
 for(let o of seaMotion.boats)bake(o)
 let ocean=new T.MeshStandardMaterial({map:texture(512,512,(g,w,h)=>{
 g.fillStyle='#367b88';g.fillRect(0,0,w,h)
 for(let i=0;i<6900;i++){g.fillStyle=random()>.36?'#12274326':'#fcd69956';g.fillRect(random()*512,random()*512,random()*25+1,random()*1.9+.3)}
 }),vertexColors:true,roughness:.36})
 floor(horizon,-73,0,86,200,-.55,ocean,13)
 bake(horizon);horizon.children.forEach(o=>o.castShadow=false)
 const outside=landscape({root,group,add,box,rod,bar,oval,bake,sign,pane,paint,lit,roadMat,paving,ocean,floor,surf})
 let sky=twilight(surf.map,surf.uniforms);root.add(sky)
 let excluded=city.children.filter(o=>o.material===paving||o.material===roadMat||o.material===decor.alphaShadow)
 excluded.push(...outside.hidden)
 excluded.forEach(o=>o.castShadow=false)
 let traffic=[]
 const contact=new T.MeshBasicMaterial({transparent:true,opacity:.83,depthWrite:false,vertexColors:true,map:texture(128,128,(c,w,h)=>{
   const grad=c.createRadialGradient(64,64,5,64,64,64)
   grad.addColorStop(0,'rgba(8,6,12,1)');grad.addColorStop(.55,'rgba(13,9,16,.91)');grad.addColorStop(1,'rgba(13,9,16,0)')
   c.fillStyle=grad;c.fillRect(0,0,w,h)
 })})
 const chrome=0xb9c2c6,iron=0x17181d,rubber=0x161417
 const wheel=new T.CylinderGeometry(.5,.5,1,mobile?16:24)
 function footprint(g,x,z,width,length,y,opacity=1){
  let sh=add(g,new T.PlaneGeometry(),x,y,z,width,length,1,0xffffff,contact)
  sh.rotation.x=-pi/2
 }
 // Bevelled outline at each height includes sloped bonnet and boot ends.
 function shell(g,rings,tint,material,cap=true){
  let verts=[],uv=[]
  const contour=([y,w,f,b,r,tilt=0])=>[
   [-w+r,y-tilt,f],[w-r,y-tilt,f],[w,y,f-r],[w,y,b+r],
   [w-r,y,b],[-w+r,y,b],[-w,y,b+r],[-w,y,f-r]]
  let a=contour(rings[0])
  for(let n=1;n<rings.length;n++){
   let b=contour(rings[n])
   for(let j=0;j<8;j++){
    let k=(j+1)%8
    verts.push(...a[j],...a[k],...b[k],...a[j],...b[k],...b[j])
    uv.push(0,0,1,0,1,1,0,0,1,1,0,1)
   }
   a=b
  }
  if(cap)for(let j=1;j<7;j++){verts.push(...a[0],...a[j],...a[j+1]);uv.push(0,0,1,0,1,1)}
  let geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.computeVertexNormals()
  add(g,geo,0,0,0,1,1,1,tint,material)
 }
 function vehicle(x,z,type,dir,move){
  let g=group(root,x,-.105,z,dir===1?0:pi),bus=type==='bus',coat=[0x91342c,0x86bbaa,0x214158,0xeab26a,0xc45e44,0x3e7367][type]??0xd3c6b0
  let W=bus?2.36:1.93,D=bus?10.46:4.85
  footprint(g,0,0,W*1.67,D*1.39,.006)
  box(g,0,.389,0,W-.27,.29,D-.19,iron)
  if(bus){
   shell(g,[[.42,1.1,5.08,-5.08,.22],[.55,1.19,5.23,-5.23,.16],[1.68,1.19,5.23,-5.23,.16],[2.98,1.136,5.11,-5.11,.16],[3.17,1.02,5.,-5.,.26]],coat,paint)
   shell(g,[[1.81,1.202,5.24,-5.24,.17],[2.73,1.164,5.16,-5.16,.18]],0x19405b,glass)
   for(let j=-5;j<=5;j++)box(g,0,2.25,j*.985,2.394,1.01,.087,0xd1bb93,paint)
   for(let [y,col] of [[1.12,red],[1.365,sea],[2.91,red]])box(g,0,y,0,W+.061,.19,D-.14,col,paint)
   for(let k of [-1,1]){
    let side=group(g,k*1.2,0,0,k*pi/2)
    for(let i=0;i<5;i++){
     box(side,0,.62+i*.07,.021,5.816,.027,.02,chrome,paint)
     for(let k of [-1,1])box(side,k*4.49,.62+i*.07,.021,1.07,.027,.02,chrome,paint)
    }
    for(let i=-4;i<5;i++)box(side,i,1.71,.017,.025,.085,.033,iron)
    for(let j of [-3,0,3])box(side,j,1.28,.032,.016,.79,.017,iron)
    for(let j of [-4.75,-1.75,1.75,4.75])box(side,j,3.012,.003,.138,.068,.075,0xff9834,lit)
    sign(side,.19,1.57,.026,2.86,.22,'S A N T A   V E L O R A','#d3c6ae','#32445d')
    for(let j of [-4.54,4.54])sign(side,j,1.58,.024,.52,.21,'4108','#d3c6ae','#30455c')
    for(let a of [-1,1])bar(g,[k*1.25,1.76,a*4.74],[k*1.28,1.96,a*4.91],.042,chrome,paint)
   }
   box(g,0,3.23,-1,1.6,.24,2.2,0x6c7070)
   sign(g,0,2.94,D/2+.043,1.78,.41,'MIRALUZ','#202435','#ffb54d')
  }else{
   let ht=type%2?.02:-.053
   shell(g,[[.34,.863,2.29,-2.31,.17],[.53,.951,2.418,-2.413,.098],[.83,.973,2.41,-2.41,.096],[.94,.935,2.37,-2.36,.135,.067],[1.005,.838,1.1,-1.76,.141]],coat,paint)
   shell(g,[[.964,.873,1.07,-1.74,.083],[1.472+ht,.756,.399,-1.202,.08]],0x203346,glass)
   shell(g,[[1.449+ht,.786,.447,-1.25,.126],[1.505+ht,.75,.386,-1.169,.18],[1.532+ht,.671,.26,-1.064,.19]],type===3?0xffedcd:coat,paint)
   for(let k of [-1,1]){
    bar(g,[k*.816,.974,1.08],[k*.713,1.49+ht,.384],.059,chrome,paint)
    bar(g,[k*.821,.976,-1.7],[k*.733,1.47+ht,-1.195],.136,coat,paint)
    bar(g,[k*.881,.98,-.28],[k*.756,1.47+ht,-.28],.059,iron)
    for(let a of [-1.46,-.28,.96])box(g,k*.968,.686,a,.014,.543,.02,0x302a2c)
    for(let a of [-1.12,-.128])box(g,k*.982,.869,a,.043,.039,.18,chrome,paint)
    box(g,k*.958,.429,0,.028,.04,4.42,chrome,paint)
    box(g,k*.969,.71,0,.018,.032,4.61,chrome,paint)
    box(g,k*.885,1.005,-.35,.037,.036,2.66,chrome,paint)
    box(g,k*1.008,1.09,.814,.176,.117,.118,coat,paint)
    box(g,k*1.012,1.098,.752,.154,.095,.032,chrome,glass)
    bar(g,[k*.825,.978,.82],[k*.972,1.089,.83],.04,iron)
   }
  }
  for(let s of [-1,1]){
   let f=s*D*.5
   box(g,0,.491,f,W-.06,.161,.14,chrome,paint)
   box(g,0,.491,f+s*.077,W-.09,.038,.025,iron)
   box(g,0,.737,f,W-.164,.283,.072,iron)
   for(let i=0;i<5;i++)box(g,0,.653+i*.046,f+s*.044,.83,.016,.028,chrome,paint)
   box(g,0,.485,f+s*.091,.423,.157,.021,cream)
   for(let n=-2;n<=2;n++)box(g,.058*n,.481,f+s*.107,.033,.081,.013,0x264456)
   for(let k of [-1,1]){
    for(let j=0;j<2;j++)box(g,k*(.546+j*.187),.756,f+s*.055,.159,.128,.04,s===1?0xffedc4:0xd43a25,lit)
    box(g,k*.737,.637,f+s*.057,.21,.046,.026,0xffab42,lit)
    let zc=s*(bus?3.43:1.557),xc=W*.49
    const cap=(u,y,r,w,c,m)=>{let wheelPart=add(g,wheel,k*u,y,zc,r,w,r,c,m);wheelPart.rotation.z=pi/2}
    let radius=bus?.452:.338
    cap(xc-.061,radius,radius*2,.24,rubber)
    cap(xc+.052,radius,radius*1.34,.046,chrome,paint)
    cap(xc+.08,radius,radius*1.14,.026,0x454350)
    cap(xc+.105,radius,radius*.72,.033,0xbbbdaf,paint)
    for(let n=0;n<6;n++)box(g,k*(xc+.099),radius+radius*.424*sin(n*pi/3),zc+radius*.424*cos(n*pi/3),.042,.035,.038,chrome,paint)
    footprint(g,k*(xc-.054),zc,.72,1.16,.01)
   }
  }
  bake(g)
  if(move)traffic.push({x,z,g,dir,speed:5.7+random()*2.2,v:0})
  return g
 }
 vehicle(origins[0][0],origins[0][1],'bus',-1,false)
 const pool=garage({root,group,add,box,bar,oval,bake,texture,footprint,shell,paint,lit,sign,mobile})
 for(let i=0;i<6;i++)vehicle(0,0,i,1,true)
 const showFleet=fleetRenderer(root,traffic,mobile)
 // Pedestrians have a separate, inexpensive rig.
 let walkers=[],residents=[]
 const tapered=new T.CylinderGeometry(.49,.39,1,8)
 const calfShape=new T.CylinderGeometry(.48,.408,1,8)
 function person(x,z,dir,i){
  let g=group(root,x,0,z,dir===1?0:pi),limbs=[]
  const skin=choose([0xa96a47,0xd39871,0x793f2c,0xbd7c57])
  const shirt=i===25?0x183555:choose([0xc76146,0x417e87,0xecdcb2,0x6e293d,0xe3ccbe,0x2d3f52])
  const pants=i===25?0x142337:choose([0x244161,0x403438,0xa27a50,0x33404f])
  const hair=choose([0x201c1a,0x43332a,0x88573a,0x26201f])
  const shoes=choose([0xb4a597,0x372c29,0x1b2532])
  const body=group(g),height=.94+.112*random(),width=.9+random()*.22
  g.scale.set(width,height,width)
  oval(body,0,1.207,0,.427,.647,.263,shirt)
  oval(body,0,1.347,0,.484,.237,.267,shirt)
  add(body,tapered,0,1.146,0,.423,.419,.27,shirt)
  oval(body,0,.925,0,.365,.249,.28,pants)
  rod(body,0,.981,0,.365,.046,.265,0x37291e)
  box(body,0,.978,.139,.065,.042,.016,0xb68f52)
  rod(body,0,1.447,0,.142,.25,.143,skin)
  rod(body,0,1.437,0,.215,.044,.204,shirt)
  oval(body,0,1.611,.013,.213,.282,.235,skin)
  oval(body,0,1.559,.033,.179,.185,.187,skin)
  for(let side of [-1,1]){
    oval(body,side*.043,1.615,.118,.026,.014,.017,0x301f1f)
    oval(body,side*.044,1.633,.113,.046,.01,.025,hair)
    oval(body,side*.104,1.595,.012,.034,.057,.044,skin)
    bar(body,[side*.084,1.424,.076],[side*.025,1.33,.142],.031,0xf6d8a8)
  }
  oval(body,0,1.586,.129,.036,.059,.044,skin)
  oval(body,0,1.532,.116,.047,.012,.014,0x804034)
  oval(body,0,1.702,-.007,.242,.158,.253,hair)
  oval(body,0,1.645,-.075,.222,.21,.128,hair)
  if(i%3===0){
   oval(body,0,1.531,-.106,.252,.363,.19,hair)
   oval(body,.101,1.524,-.046,.058,.279,.115,hair)
  }else if(i%3===1){
   oval(body,0,1.714,.01,.254,.14,.261,0x152939)
   oval(body,0,1.68,.125,.23,.033,.221,0x152939)
  }else{
   for(let j=0;j<7;j++)oval(body,.091*sin(j),1.726+.021*cos(j),.073*cos(j),.116,.122,.105,hair)
  }
  if(i%2===0){
   bar(body,[.151,1.414,-.046],[-.182,.933,-.102],.033,0x473026)
   bar(body,[.151,1.414,.032],[-.168,.933,.142],.033,0x473026)
   oval(body,-.185,.854,.036,.106,.219,.311,0x6f3a29)
  }
  if(i===25)box(body,.09,1.34,.138,.07,.092,.012,0xf5c464)
  bake(body)
  for(let k of [-1,1]){
   let leg=group(g,k*.091,.923,0),arm=group(g,k*.232,1.367,0)
   add(leg,tapered,0,-.214,0,.181,.423,.202,pants)
   oval(leg,0,-.411,.004,.144,.139,.148,pants)
   bake(leg)
   let shin=group(leg,0,-.415,0)
   add(shin,calfShape,0,-.209,0,.141,.403,.163,pants)
   oval(shin,0,-.437,.039,.127,.118,.279,shoes)
   oval(shin,0,-.478,.039,.134,.043,.288,0x231e21)
   bake(shin)
   add(arm,tapered,0,-.099,0,.164,.183,.16,shirt)
   oval(arm,0,-.04,0,.167,.195,.18,shirt)
   rod(arm,0,-.246,0,.092,.133,.103,skin)
   oval(arm,0,-.312,0,.094,.108,.102,skin)
   bake(arm)
   const elbow=group(arm,0,-.312,0)
   add(elbow,tapered,0,-.120,.045,.099,.272,.096,skin).rotation.x=-.304
   oval(elbow,0,-.284,.102,.069,.154,.087,skin)
   bake(elbow)
   const glove=group(elbow,0,-.268,.09)
   oval(glove,0,0,0,.175,.21,.182,0x195698);bake(glove);glove.visible=false
   limbs.push({k,leg,arm,shin,elbow,glove})
  }
  let speed=.78+random()*.57
  let shade=group(g)
  footprint(shade,0,0,.744,.812,.014);bake(shade)
  let w={x,z,g,dir,speed,limbs,body,index:i,phase:x,rest:0}
  if(i<15){walkers.push(w);if(mobile)excluded.push(g)}
  else residents.push(w)
  return w
 }
 for(let i=0;i<10;i++)person((i%2===0?-1:1)*(7.9+random()*1.8),-43+i*9,(i%3?-1:1),i)
 for(let [i,x] of [45.4,58.4,89.3,102.6,148.4].entries())person(x,-28+i*13,i%2?1:-1,i+10)
 // A pair meet near the station, away from the bench.
 Object.assign(walkers[6],{x:-10.44,z:30.2,dir:1})
 Object.assign(walkers[8],{x:-11.16,z:32.6,dir:-1})
 const starts=walkers.map(({x,z,dir,phase})=>({x,z,dir,phase}))
 function resetCrowd(){
  walkers.forEach((w,i)=>{
   Object.assign(w,starts[i],{lane:starts[i].x,rest:0,quiet:0,chats:0,path:null,pair:null,fear:null,dueling:false})
   w.g.position.set(w.x,0,w.z)
   w.g.rotation.y=w.dir>0?0:pi
   for(const a of w.limbs)a.glove.visible=false
  })
 }
 resetCrowd()
 const staff={}
 for(const [id,index] of [['vinyl',15],['motel',17],['diner',18]])staff[id]=person(0,-2.91,1,index)
 for(const [x,z,i] of [[-30,15.92,16],[73,2.65,21],[118,-24.5,20],[-12.12,34.9,22]])person(x,z,1,i)
 function idle(w,pos,t,dt){
  const dx=pos.x-w.x,dz=pos.z-w.z
  w.g.rotation.y=turn(w.g.rotation.y,Math.hypot(dx,dz)<5?Math.atan2(dx,dz):0,1-Math.exp(-dt*5))
  w.body.position.y=.008*sin(t*2+w.index)
  w.body.rotation.y=.055*cos(t+w.index)
  for(const a of w.limbs)a.arm.rotation.x=-.13+.078*sin(t*1.6+a.k+w.index)
 }
 const hosts=[19,20,21,22].map(index=>{
  const w=person(0,-2.93,1,index);residents.pop();return w
 })
 function service(id,pos,t,dt,staffed){
  const n=staffed?({market:2,gym:1,station:3}[id]??id.charCodeAt(0)%hosts.length):-1
  hosts.forEach((v,i)=>{v.g.visible=i===n})
  const w=staff[id]||hosts[n]
  if(!w)return
  idle(w,pos,t,dt)
  const f=pos.reaction||0
  const raised=Math.min(1,f*6),reach=Math.max(0,Math.min(1,(f-.28)*3))
  w.g.position.x=reach*(id==='motel'?1.26:1.04)
  w.body.rotation.x=reach*(id==='vinyl'?.18:.33)
  w.body.position.y-=reach*.08
  for(const a of w.limbs){
   const extend=id==='diner'&&a.k<0?0:reach
   a.arm.rotation.z=a.k*raised*(1-extend)*.72
   a.arm.rotation.x+=(-1.37*raised+.4*extend)
   a.elbow.rotation.x=-1.52*raised+1.29*extend
  }
 }
 function opponent(w,p,b){
  w.dueling=true
  const r=b.rival,g=w.g,until=b.next-b.time,after=b.time-(b.lastHit??-2)
  const power=until<.21?1-until/.21:Math.max(0,1-after/.23)
  g.visible=true;g.position.set(r.x,streetEdge(r.x,r.z)<0?-.105:0,r.z)
  g.rotation.y=Math.atan2(p.x-r.x,p.z-r.z)
  w.body.rotation.x=.1+.12*power-1.42*b.recoil
  w.body.rotation.y=.32*power
  for(let a of w.limbs){
   const f=a.k===((until<.21?b.number:b.number-1)%2?-1:1)?power:0
   a.glove.visible=true
   a.arm.rotation.x=-.69-.98*f
   a.arm.rotation.y=-a.k*.17
   a.elbow.rotation.x=-2.2*(1-f)
   a.leg.rotation.x=-.12+.32*Math.sin(r.phase)*a.k*r.walk
   a.shin.rotation.x=.19
  }
 }
 const cruiser=vehicle(0,0,2,1,false)
 const lights=[]
 for(const k of [-1,1]){
  const side=group(cruiser,k*.993,0,0,k*pi/2)
  sign(side,0,.751,0,2.38,.42,'POLICE','#f8f2de','#152d46');bake(side)
  const badge=group(cruiser,0,1.02,k*2.365,k===1?0:pi)
  sign(badge,0,0,0,1.08,.22,'POLICE','#172d43','#fff8e4');bake(badge)
  const m=new T.MeshBasicMaterial({color:k<0?0xff3229:0x4398ff})
  const beacon=new T.Mesh(cube.toNonIndexed(),m);beacon.position.set(k*.37,1.66,-.3)
  beacon.scale.set(.72,.22,.52);cruiser.add(beacon);lights.push(beacon)
 }
 const cop=person(0,0,1,25)
 residents.pop()
 function police(p,t){
  cruiser.visible=!!p;cop.g.visible=!!p?.officer
  if(!p)return
  cruiser.position.set(p.x,-.105,p.z);cruiser.rotation.y=p.angle
  for(let i=0;i<2;i++)lights[i].material.color.set((Math.floor(t*4)%2===i)?(i?0x51baff:0xff3120):(i?0x1b46a1:0xb62138))
  const o=p.officer
  if(!o)return
  cop.g.position.set(o.x,streetEdge(o.x,o.z)<0?-.105:0,o.z);cop.g.rotation.y=o.angle
  for(const a of cop.limbs){
   const f=o.moving?sin(o.phase)*a.k:0
   a.arm.rotation.x=f*.59;a.elbow.rotation.x=-.8
   a.leg.rotation.x=-f*.57;a.shin.rotation.x=Math.max(0,f)*.91
  }
 }
 let conditions
 function tick(dt,t,pos,drive,b=null){
  police(pos.pursuit?.call>0?null:pos.pursuit,t)
  social(walkers,pos,dt,b)
  outside.step(pos)
  districts[0].visible=pos.x<154
  districts[1].visible=pos.x>(mobile?0:-20)
  sky.position.set(pos.x,0,pos.z)
  seaMotion(t);ocean.map.offset.set(t*.008,t*.003)
  pool.step(drive,conditions)
  signalStep(drive.clock)
  showFleet(drive.traffic,pos)
  for(let w of residents)if(!Object.values(staff).includes(w))idle(w,pos,t,dt)
  for(let w of walkers){
   for(const a of w.limbs)a.arm.rotation.z=0
   if(b&&w.index===b.rival.index){opponent(w,pos,b);continue}
   if(w.dueling){
    w.dueling=false
    for(const a of w.limbs)a.glove.visible=false
    const {x,z}=w.g.position
    w.path=findPath({x,z},{x:w.x,z:w.z})
   }
   if(w.path?.length){
    const p=w.path[0],delta=dist(p,w.g.position),u=Math.min(1,dt*1.55/(delta||1))
    w.g.position.x+=(p.x-w.g.position.x)*u;w.g.position.z+=(p.z-w.g.position.z)*u
    w.g.rotation.y=Math.atan2(p.x-w.g.position.x,p.z-w.g.position.z)
    w.body.rotation.x=0;w.body.rotation.y=0
    for(const a of w.limbs){
     a.elbow.rotation.x=0;a.arm.rotation.y=0;a.arm.rotation.x=a.k*.24*sin(7*t)
     a.leg.rotation.x=-a.k*.34*sin(7*t);a.shin.rotation.x=.1
    }
    if(delta<.055)w.path.shift()
    continue
   }
   const dodgeFight=bystander(w,pos,b,dt)
   const caller=w.fear?.call>0,flee=dodgeFight||!!w.fear&&!caller
   const other=w.pair?.people.find(a=>a!==w)
   const speaking=other&&w.pair.people[Math.floor(w.pair.time/2.5)%2]===w
   const talking=!flee&&!caller&&!other&&!drive.seat&&dist(w,pos)<2.35
   const face=caller?w.fear:other||(talking?pos:null)
   w.body.rotation.x=flee?.17:0
   w.rest=flee?0:clamp(w.rest+dt*(face?5:-3),0,1)
   const pace=flee?3.15:w.speed
   if(!dodgeFight&&!other&&!caller)walkLane(w,dt*pace*(1-w.rest))
   w.phase+=dt*(flee?10.4:4.86*pace)*(1-w.rest)
   let step=w.phase,move=sin(step)*(1-w.rest)
   let rel=Math.abs(pos.z-w.z),dx=w.x-pos.x
   let dodge=Math.sign(dx||1)*Math.max(0,1-Math.max(0,rel-(drive.seat?3.5:1.6))/1.8)*Math.max(0,(drive.seat?2.16:1.26)-Math.abs(dx))
   w.g.position.set(pass(w.x+dodge,w.z,false,.22)?w.x+dodge:w.x,streetEdge(w.x,w.z)<0?-.105:0,w.z)
   w.body.rotation.y=.097*move
   w.body.position.y=-.018+.016*cos(step*2)
   w.g.visible=(!mobile||rel<33)&&(rel>3.9||Math.abs(w.g.position.x-pos.x)>.84)
   w.g.rotation.y=turn(w.g.rotation.y,face?Math.atan2(face.x-w.g.position.x,face.z-w.z):w.dir>0?0:pi,1-Math.exp(-dt*6))
   for(let a of w.limbs){
    a.elbow.rotation.x=0;a.arm.rotation.y=0
    let knee=.045+.56*Math.max(0,cos(step)*a.k)**1.68*(1-w.rest)
    a.arm.rotation.x=move*a.k*(flee?.72:.33)-.074
    if(flee)a.elbow.rotation.x=-1.24
    if(caller||speaking){
     a.arm.rotation.z=a.k*(caller?.58:.32)
     a.arm.rotation.x=caller?(a.k>0?-2.29:-.62):-.7+.32*sin(t*7+a.k)
     a.elbow.rotation.x=caller?-.5:-1.12+.3*sin(t*5)
    }
    a.leg.rotation.x=-move*a.k*(flee?.68:.384)-.48*knee
    a.shin.rotation.x=knee
   }
  }
 }
 function weather(w,dir,t,car){
  conditions=w
  const u=surf.uniforms
  u.climate.value.set(w.daylight,w.noon,w.cloud,w.wet)
  u.solar.value.copy(dir);u.roadTime.value=t;u.lighting.value=w.lamps
  if(car)u.carBeam.value.set(car.x,car.z,sin(car.angle),cos(car.angle))
  else u.carBeam.value.set(0,0,0,0)
 }
 return {root,mirror:surf.uniforms,glowMap:surf.uniforms.cityGlow.value,tick,resetCrowd,weather,staff,hosts,service,walkers,pool,traffic,excluded,reflect:surf.reflect,resize:surf.resize}
}
