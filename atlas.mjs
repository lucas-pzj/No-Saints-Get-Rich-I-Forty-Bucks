import {paints} from './ownership.mjs'
const carColor=c=>c.finish?paints[c.finish.paint][1]:colors[c.type]
import {drawCoast} from './chart.mjs'
import {lots,trees,avenues,cross} from './east.mjs'
import {colors} from './drive.mjs'
import {poi,morning,obstacles,buildings,parked,palms,poles,rooms,dist,turn} from './game.mjs'
const tau=2*Math.PI
export function mapDraw(el,s,id,route,mode='map',t=0,motor=null,d=null){
 let g=el.getContext('2d'),w=el.width,h=el.height,mini=mode==='radar',panel=mode==='map',small=w<650,home=s.home
 const light='#fff1cc',dark='#132d39',gold='#ffd46f',mint='#84e7cf',accent='#e14a33',teal='#218184'
 let k=home?Math.min(w/14,h/11):mini?w/(d?.seat?64:47):panel?Math.min(w/202,h/115):d?.seat?Math.min(w/44,h/52):Math.min(w/37,h/40)
 let X=panel?63:home?0:s.x,Z=panel||home?0:s.z
 let f=(x,z)=>[w/2+(x-X)*k,h/2+(z-Z)*k]
 function box(x,z,a,b,c){g.fillStyle=c;let [u,v]=f(x-a/2,z-b/2);g.fillRect(u,v,a*k+.25,b*k+.25)}
 function dot(x,z,r,c){g.beginPath();g.arc(...f(x,z),r,0,tau);g.fillStyle=c;g.fill()}
 function text(str,x,z,size,col=dark){g.font='bold '+size+'px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(str,...f(x,z))}
 function pin(x,z,r,txt,col,clr=dark){dot(x,z,r+2,dark);dot(x,z,r,col);text(txt,x,z+.04,r*1.14,clr)}
 g.fillStyle=mini?'#174b54':'#186174';g.fillRect(0,0,w,h)
 if(home){
  box(0,0,12.15,7.26,'#ead2a4');box(-3.52,0,4.96,7.06,'#cf8654')
  for(let [x,z,w,h] of rooms)box(x,z,w,h,'#7c503e')
  box(-4.75,-1.23,1.81,2.13,teal);box(-2.78,-2.36,.74,.68,dark);box(5.3,-1.36,.59,.56,accent)
  if(s.step>=2)dot(2,-1.58,k*.23,teal)
 }else{
  if(!panel&&s.z<0)drawCoast(g,f,k)
  box(63,0,192,99,'#e1c49b')
  box(0,0,12,105,'#58616a')
  for(let z of [17,-19.75])box(63,z,191,8.7,'#58616a')
  for(let x of [-1,1])box(x*29.4,0,4.75,97,'#6da180')
  for(let a of [-1,1])box(27.18*a,-1.5,4.22,29,'#58616a')
  for(let j=-49;j<52;j+=4)box(0,j,.19,2,gold)
  for(let i=0;i<10;i++)for(let z of [-22.65,14,-16.84,20])box(-5.41+i*1.18,z,.54,1.79,'#cbc4ab')
  for(let x of avenues)box(x,0,10,99,'#58616a')
  for(let [z,a] of cross)if(Math.abs(z)>30)box(97,z,90,a*2,'#58616a')
  for(let x of avenues)for(let z=-47;z<48;z+=4)if(cross.every(([b])=>Math.abs(b-z)>5))box(x,z,.22,1.97,gold)
  for(let [z] of cross)for(let x=Math.abs(z)>30?58:32;x<142;x+=4)if(avenues.every(c=>Math.abs(x-c)>5))box(x,z,2,.22,gold)
  for(let [x,z,a,b,h,key] of lots){
   if(key==='fountain'){dot(x,z,k*2.7,light);dot(x,z,k*2.17,'#3299af');dot(x,z,k*.83,light);continue}
   box(x+.56,z+.7,a,b,'#875849');box(x,z,a,b,light)
   box(x,z,a-.95,b-.95,['gym','radio','market'].includes(key)?'#c3493b':x>96?'#476582':'#338465')
   if(!panel&&!mini)for(let i=-1;i<=1;i++)box(x+i*a*.25,z,1.44,1.61,'#18394388')
  }
  let play=!mini&&!panel
  if(play){
   for(let i of [-1,1]){
    box(i*6.01,0,.24,98,'#fdf1cc')
    for(let j=-49;j<50;j+=4){
     if(Math.abs(j-17)>4&&Math.abs(j+20)>4)box(i*3.71,j,.085,2.38,'#d7c6a9')
    }
    for(let j=-49;j<49;j+=1.46)if(Math.abs(j-17)>4.4&&Math.abs(j+20)>4.4){
     box(i*9.58,j,6.9,.024,'#6a504934')
    }
    for(let a=6.5;a<13;a+=1.46)box(i*a,0,.02,97,'#43252c0e')
   }
   for(let j=-49;j<50;j+=6.5){
    box(-38.6,j,1.52,6.51,'#a47958');box(-42,j,.42,4.26,'#eee8c9')
    box(-42,j,.71,2.18,'#88bdc2');box(-42,j+.82,.71,.24,'#1c4259')
   }
   for(let [x,z,a,b,h] of buildings)box(x-h*.12,z+h*.22,a,b,'#46222237')
  }
  for(let [x,z,a,b,h,key] of buildings){
   box(x+.65,z+1,a,b,'#997459');box(x,z,a,b,light)
   box(x,z,a-1.09,b-1,key==='motel'?'#d26553':key==='shop'?dark:teal)
   if(play){
    let u=x-Math.sign(x)*a*.5
    box(u,z,2.3,b,'#273842')
    box(u-Math.sign(x),z,.19,b,'#ffb550')
    for(let j=-b/2+.63;j<b/2;j+=1.62)box(u-Math.sign(x)*.39,z+j,.84,.16,'#ffe7a7')
    for(let j=1.6;j<a-1;j+=1.23)box(x-a/2+j,z,.059,b-1.42,'#1228322e')
    for(let n of [-1,0,1])box(x+1.67,z+n*b*.25,1.45,1.52,'#172a34aa')
   }
   if(!mini)for(let i=-1;i<=1;i++)box(x+2,z+i*b*.25,1.4,1.46,'#ffffff3b')
  }
  for(let [x,z] of [...palms,...trees]){dot(x+.33,z+.3,k*.94,'#263f3655');dot(x,z,k*.83,'#316948');dot(x-.12,z-.19,k*.51,'#699050')}
  for(let [x,z,b,d,ty] of parked.slice(0,1)){box(x,z,b,d,ty==='bus'?'#eee0bc':dark);box(x,z,b*.74,d*.47,'#9bafaa')}
  if(play){
   for(let [x,z] of [...palms,...trees]){
    g.save();g.translate(...f(x,z))
    for(let n=0;n<10;n++){
     g.rotate(2.4);g.fillStyle=['#306447','#89a440','#49894c'][n%3]
     g.beginPath();g.ellipse(k*.53,0,k*(.61+.28*Math.sin(n)),k*.159,.12,0,tau);g.fill()
    }
    g.restore()
   }
   for(let [x,z,b,d,ty] of parked.slice(0,1)){
    box(x-b*.39,z,.092,d*.91,'#b37759')
    box(x,z-.12,b*.72,d*.27,ty==='bus'?'#ced4c0':'#b09f89')
    for(let j of [-1,1])box(x+j*b*.34,z+d*.46,b*.185,.128,'#ff8551')
   }
  }
  function vehicle(c,body,me=false){
   const a=mini?Math.max(k,2):k
   g.save();g.translate(...f(c.x,c.z));g.rotate(-c.angle)
   g.fillStyle='#06152155';g.fillRect(-.85*a,-2.14*a,2.1*a,4.96*a)
   g.fillStyle=body;g.fillRect(-a,-2.43*a,a*2,4.86*a)
   g.strokeStyle=me?'#fff5b4':dark;g.lineWidth=me?2.75:1;g.strokeRect(-a,-2.43*a,2*a,4.86*a)
   g.fillStyle='#203242';g.fillRect(-.85*a,-1.54*a,a*1.7,2.65*a)
   g.fillStyle=body;g.fillRect(-.75*a,-.89*a,a*1.5,1.15*a)
   for(let j of [-1,1]){
    g.fillStyle='#fff4c4';g.fillRect((j*.59-.28)*a,2.16*a,.56*a,.24*a)
    g.fillStyle=me&&c.brake?'#ff3e14':'#ac3929';g.fillRect((j*.59-.31)*a,-2.48*a,.62*a,.24*a)
   }
   if(me){g.fillStyle='#ffdc75';g.beginPath();g.moveTo(-a,2.9*a);g.lineTo(a,2.9*a);g.lineTo(0,3.92*a);g.fill()}
   g.restore()
  }
  if(d){
   for(const c of d.fleet)if(c&&c.id!==d.seat)vehicle(c,carColor(c))
   if(!panel)for(const c of d.traffic)vehicle(c,c.dir===1?'#e1c593':'#d9b4a1')
  }
  if(panel)for(const [x,name] of [[0,'FRONT DE MER'],[65,'LAS FLORES'],[126,'SANTA LUZ']])text(name,x,-53.4,k*3.48,light)
 }
 let target=home?morning[s.step]:poi[id]
 if((target||route.length)&&(!d?.seat||route.length)){
  g.beginPath();g.moveTo(...f(s.x,s.z))
  for(let p of route.length?route:[target])g.lineTo(...f(p.x,p.z))
  g.lineJoin='round';g.lineCap='round';g.strokeStyle='#282335ae';g.lineWidth=mini?8:6;g.stroke()
  g.strokeStyle=gold;g.lineWidth=mini?5:3.9;g.stroke()
 }
 let r=mini?11:panel?17:Math.max(14,k*.67)
 // Separate the icons of adjoining doors and ATMs on the paper map.
 // Picking uses the displaced icons, navigation still uses the real entrances.
 const labels=panel?{bar:[19,-7],phone:[9,-11],bank:[106.8,5.1],cashEast:[114.9,10.9],station:[-16,35.9],cashWest:[-11,26]}:{}
 const pos=n=>labels[n]?{x:labels[n][0],z:labels[n][1]}:poi[n]
 if(panel)for(const n of Object.keys(labels)){
  const a=pos(n),b=poi[n]
  g.beginPath();g.moveTo(...f(b.x,b.z));g.lineTo(...f(a.x,a.z));g.strokeStyle=dark;g.lineWidth=2;g.stroke()
  dot(b.x,b.z,3,dark)
 }
 if(!home)for(let [n,o] of Object.entries(poi))if(id!==n&&(!panel||!o.bit)){
  const a=pos(n)
  pin(a.x,a.z,r,o.icon,dark,light)
 }
 if(target){
  let {x,z}=panel&&!home?pos(id):target
  if(mini&&!home&&dist(s,target)>(d?.seat?26:19.8)){let m=(d?.seat?26:19.8)/dist(s,target);x=s.x+(x-s.x)*m;z=s.z+(z-s.z)*m}
  pin(x,z,r*1.24,target.icon,gold)
 }
 if(!home&&s.pursuit&&!(s.pursuit.call>0)){
  for(const cop of [s.pursuit,s.pursuit.officer]){
   if(!cop)continue
   const scale=mini?Math.min(1,(d?.seat?26:19)/Math.max(.1,dist(s,cop))):1
   pin(s.x+(cop.x-s.x)*scale,s.z+(cop.z-s.z)*scale,r, cop===s.pursuit?'P':'!',Math.floor(t*4)%2?'#c83232':'#285cd3',light)
  }
 }
 if(!home&&d?.seat){
  const c=d.fleet[d.seat],a=Math.max(k,mini?2.34:panel?3.5:2)
  g.save();g.translate(...f(c.x,c.z));g.rotate(-c.angle)
  g.fillStyle='#0a1525';g.fillRect(-1.16*a,-2.6*a,2.32*a,5.2*a)
  g.fillStyle=carColor(c);g.fillRect(-a,-2.43*a,2*a,4.86*a)
  g.strokeStyle=gold;g.lineWidth=2;g.strokeRect(-a,-2.43*a,2*a,4.86*a)
  g.fillStyle=dark;g.fillRect(-.85*a,-1.56*a,1.7*a,2.62*a)
  g.fillStyle=carColor(c);g.fillRect(-.7*a,-.93*a,1.4*a,1.18*a)
  for(const y of [-1,1]){
   g.fillStyle='#fff9ce';g.fillRect((y*.62-.26)*a,a*2.15,a*.52,.31*a)
   g.fillStyle=c.brake?'#ff4424':'#993334';g.fillRect((y*.62-.26)*a,-a*2.45,a*.52,.33*a)
  }
  g.fillStyle=gold;g.beginPath();g.moveTo(-a,2.95*a);g.lineTo(a,2.95*a);g.lineTo(0,3.76*a);g.fill();g.restore()
 }else{
 const [px,py]=f(s.x,s.z)
 let a=mini?15:panel?10:Math.max(12,Math.min(28,k*.5))
 const height=motor?Math.max(0,motor.y-motor.base):0
 if(height>.01){g.fillStyle='rgba(10,26,38,.44)';g.beginPath();g.ellipse(px,py,a,a*.55,0,0,tau);g.fill()}
 g.save();g.translate(px,py-height*a*1.65);g.rotate(s.angle+Math.PI)
 a*=1+height*.27
 g.beginPath();g.moveTo(0,-a*1.35);g.lineTo(a,a);g.lineTo(0,.64*a);g.lineTo(-a,a);g.closePath()
 g.fillStyle=mini?'white':mint;g.lineWidth=mini?4:3;g.strokeStyle=dark;g.fill();g.stroke();g.restore()
 }
 if(mini){g.fillStyle=dark;g.beginPath();g.arc(w/2,17,14,0,tau);g.fill();g.font='bold 17px sans-serif';g.fillStyle=light;g.fillText('N',w/2,18)}
 function nearest(pt){
  let name=null,delta=7
  for(const key of Object.keys(poi)){
   const d=dist(pos(key),pt)
   if(d<delta){delta=d;name=key}
  }
  return name
 }
 return {nearest,screen:(x,y)=>({x:(x*w-w/2)/k+X,z:(y*h-h/2)/k+Z}),scale:k}
}
