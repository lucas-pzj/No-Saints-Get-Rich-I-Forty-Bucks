import {atService} from './places.mjs'
import {lanes,makeTraffic,safeGap,blocksFoot} from './traffic.mjs'
import {purchase,inventory,owns} from './ownership.mjs'
import {climate} from './weather.mjs'
import {damage,readDamage,dent,impactZone} from './mechanics.mjs'
import {rim} from './island.mjs'
import {east} from './east.mjs'
import {poi,origins,parked,pass,dist,valid,obstacles,findPath,ease,clamp,turn} from './game.mjs'
import {smooth,streetEdge} from './motion.mjs'
const {cos,sin,abs,sign,PI,max,min,exp,hypot,tan}=Math
const TAU=2*PI
export const models=['Vela GT','Marino','Altair','Belmont','Vela S','Marino LX']
export const colors=['#d24732','#78c8bb','#527e9f','#edb15c','#dc5939','#569985']
export const titleOf=c=>models[c.type]||'Santa Velora'
export const kmh=c=>Math.round(abs(c.speed)*3.6)
const blocks=obstacles.filter(o=>!parked.includes(o)||o===parked[0]).map(([x,z,w,l])=>({x,z,w:w*.5,l:l*.5}))
const soft=(a,b,h,k)=>ease(a,b,1-exp(-k*h))
const toward=(x,target,q)=>x+clamp(target-x,-q,q)
export function at(c,x,z){
 let co=cos(c.angle),si=sin(c.angle)
 return {x:c.x+co*x+si*z,z:c.z-si*x+co*z}
}
// Oriented rectangles. Check both pairs of axes even for diagonal contacts.
export function overlaps(c,b,bw=.99,bl=2.46,margin=0){
 const x=c.x-b.x,z=c.z-b.z
 if(abs(x)>bw+bl+3+margin||abs(z)>bw+bl+3+margin)return false
 const a=c.angle,o=b.angle||0,co=cos(a),si=sin(a),cx=cos(o),sx=sin(o)
 const xx=abs(co*cx+si*sx),zx=abs(si*cx-co*sx),w=1+margin,l=2.48+margin
 return abs(x*co-z*si)<w+bw*xx+bl*zx&&abs(x*si+z*co)<l+bw*zx+bl*xx&&
 abs(x*cx-z*sx)<bw+w*xx+l*zx&&abs(x*sx+z*cx)<bl+w*zx+l*xx
}
export function collision(c,d,moving=true){
 const co=abs(cos(c.angle)),si=abs(sin(c.angle))
 if(c.z< -46?rim(c.x,c.z,true)>-1.6:c.x-co-si*2.48< -31.5||c.x+co+si*2.48>east||abs(c.z)+si+co*2.48>49.13)return 'limite'
 for(const b of blocks)if(overlaps(c,b,b.w,b.l))return 'fixe'
 for(const car of d.fleet)if(car&&c.id!==car.id&&overlaps(c,car))return 'stationnement'
 if(moving&&d.patrol&&overlaps(c,d.patrol))return 'circulation'
 if(moving)for(const car of d.traffic)if(overlaps(c,car))return 'circulation'
 for(const x of [-.79,.79])for(const z of [-1.47,1.47]){
  const p=at(c,x,z)
  if(streetEdge(p.x,p.z)>1.12)return 'trottoir'
 }
 return ''
}
function footprints(d){
 for(const c of d.fleet)if(c){
  let b=parked[c.id],co=abs(cos(c.angle)),si=abs(sin(c.angle))
  b[0]=c.x;b[1]=c.z;b[2]=1.98*co+4.91*si;b[3]=4.91*co+1.98*si
 }
}
export function clearFootprints(){for(let [i,b] of origins.entries())Object.assign(parked[i],b)}
function carAt(i){
 const [x,z,,,type]=origins[i]
 return {x,z,type,id:i,dents:readDamage(),angle:x<0?PI:0,speed:0,steer:0,spin:0,slip:0,omega:0,roll:0,pitch:0,y:-.114,
  brake:false,hand:false,rev:850,gear:1,reverseTimer:0,cool:0,impact:0,launch:0,assist:0,slide:0}
}
export function vehicleState(s){
 clearFootprints()
 const d={fleet:[null,...origins.slice(1).map((_,i)=>carAt(i+1))],traffic:[],seat:0,door:null,approach:null,events:[],clock:0,view:0,look:0,hold:0,orbit:0,trip:0,leaving:false}
 if(!s.home&&Array.isArray(s.cars)&&s.cars.length===origins.length-1){
  for(const c of d.fleet)if(c)c.dents=readDamage(s.dents?.[c.id-1])
  const restored=d.fleet.map((c,i)=>{
   const a=s.cars[i-1]
   if(!c||!Array.isArray(a)||a.length!==3||!a.every(Number.isFinite)||abs(a[2])>TAU+.001)return c
   return {...c,x:a[0],z:a[1],angle:a[2]}
  })
  if(!restored.some(c=>c&&collision(c,{fleet:restored},false)))d.fleet=restored
  footprints(d)
  if(Number.isInteger(s.seat)&&d.fleet[s.seat]){
   d.seat=s.seat;d.view=[1,2].includes(s.viewCar)?s.viewCar:0;d.trip=clamp(Number(s.trip)||0,0,1e6)
   const c=d.fleet[d.seat]
   if(c.z> -48&&abs(c.x)>3.72&&abs(c.x)<5.25&&abs(sin(c.angle))<.035&&cos(c.angle)*c.x>0)c.assist=1
   locate(s,c);s.yaw=PI-s.angle
  }
 }
 for(const a of s.garage||[])d.fleet[a.id].finish=a
 if(!s.home&&!d.seat&&!pass(s.x,s.z)){
  let p=null
  for(let r=.22;r<6&&!p;r+=.23)for(let a=0;a<6.28;a+=.42){
   let x=s.x+cos(a)*r,z=s.z+sin(a)*r
   if(pass(x,z)){p={x,z};break}
  }
  Object.assign(s,p||{x:-9.45,z:36.4})
 }
 d.clock=Number.isFinite(s.signalTime)&&s.signalTime>=0?s.signalTime%24:0
 for(let i=0;i<lanes.length;i++){
  const a=makeTraffic(i),axis=a.east?'x':'z'
  for(let j=0;j<90&&(d.fleet.some(c=>c&&overlaps(c,a,1,2.48,.5))||d.traffic.some(b=>overlaps(a,b,1,2.48,1))||dist(s,a)<4);j++){
   a[axis]=a.east?((a.x+35)%158)-26:((a.z+49)%94)-47
  }
  d.traffic.push(a)
 }
 return d
}
export function resumable(s){
 return !!s&&(s.home?valid(s):valid({...s,x:-9.45,z:36.4})&&Number.isFinite(s.x)&&Number.isFinite(s.z)&&(s.z< -48?rim(s.x,s.z,true)<=0:s.x>=-31.5&&s.x<=east&&s.z<=49))
}
export function snapshot(s,d){
 if(d.door)return null
 if(s.home)return valid(s)?{...s}:null
 if(!d.seat&&!valid(s)||!resumable(s))return null
 return {...s,signalTime:d.clock%24,dents:d.fleet.slice(1).map(c=>c.dents.slice()),pursuit:s.pursuit?JSON.parse(JSON.stringify(s.pursuit)):undefined,seat:d.seat,trip:d.trip,viewCar:d.view,cars:d.fleet.slice(1).map(c=>[c.x,c.z,c.angle%TAU])}
}
function locate(s,c){s.x=c.x;s.z=c.z;s.angle=c.angle}
function nearTraffic(p,d){return d.traffic.some(t=>blocksFoot(t,p.x,p.z,1.36,3.15))}
function doors(c,d,exiting){
 const pts=[]
 for(let side of [1,-1])for(let x of [1.64,1.94,2.41,2.92,3.44])for(let z of [.21,-.57,.79]){
  let p=at(c,x*side,z)
  if(!pass(p.x,p.z,false,.338)||nearTraffic(p,d))continue
  let ok=true
  for(let u=1.03;u<x;u+=.16){
   let b=at(c,u*side,z)
   if(blocks.some(q=>abs(q.x-b.x)<q.w+.2&&abs(q.z-b.z)<q.l+.2)||
    d.fleet.some(v=>v&&v!==c&&overlaps(v,b,.22,.22))){ok=false;break}
  }
  if(ok)pts.push({...p,id:c.id,side,rank:(x-1.6)+abs(z-.21)*.7+(side===1?0:.18)+(exiting&&streetEdge(p.x,p.z)<0?1.32:0)})
 }
 return pts
}
export function selectDoor(s,d,preferred=0){
 let list=[]
 for(let c of d.fleet)if(c&&(!preferred||preferred===c.id))for(let q of doors(c,d,false)){
  q.cost=dist(s,q)+q.rank;list.push(q)
 }
 list.sort((a,b)=>a.cost-b.cost)
 for(let q of list){
  const path=findPath(s,q)
  if(path.length)return {point:q,path,car:d.fleet[q.id]}
 }
 return null
}
export function enter(s,d,pt){
 if(s.home||d.door||d.seat||!pt||dist(s,pt)>.54||nearTraffic(pt,d))return false
 const car=d.fleet[pt.id]
 if(!car||dist(car,s)>4.12)return false
 d.approach=null;d.door={in:true,point:pt,id:pt.id,side:pt.side,elapsed:0,f:0}
 d.events.push('door');return true
}
export function leave(s,d){
 let car=d.fleet[d.seat]
 if(!car||d.door)return false
 if(abs(car.speed)>.32){d.leaving=true;return true}
 car.speed=car.omega=car.slip=car.steer=0;d.leaving=false;footprints(d)
 let pt=doors(car,d,true).sort((a,b)=>a.rank-b.rank)[0]
 if(!pt){d.events.push('blocked');return false}
 d.door={in:false,point:pt,id:car.id,side:pt.side,elapsed:0,f:0}
 d.events.push('door');return true
}
function animateDoor(s,d,h){
 const j=d.door,c=d.fleet[j.id]
 j.elapsed+=h;j.f=min(1,j.elapsed/.87)
 const f=j.in?j.f:1-j.f
 if(j.in&&f>=.55&&!d.seat){
  d.seat=c.id;d.trip=0;d.orbit=d.hold=0;d.look=0
  c.assist=c.z> -48&&abs(c.x)>3.72&&abs(c.x)<5.25&&abs(sin(c.angle))<.035&&cos(c.angle)*c.x>0?1:0
  c.launch=0;c.steer=c.speed=c.slip=c.omega=0
  locate(s,c);s.yaw=PI-c.angle;d.events.push('start')
 }else if(!j.in&&f<=.55&&d.seat){
  d.seat=0;d.view=0;d.look=0;d.orbit=0
  s.x=j.point.x;s.z=j.point.z;s.angle=c.angle+j.side*PI/2;s.yaw=PI-s.angle
  d.events.push('out')
 }
 if(!d.seat&&j.in)s.angle=turn(s.angle,c.angle-j.side*PI/2,1-exp(-h*17))
 if(j.f>=1){d.door=null;d.events.push('shut')}
}
function trafficTick(d,s,h){
 for(let a of d.traffic){
  const gap=safeGap(a,d,s)
  const target=min(a.cruise,Math.sqrt(12*gap))
  a.braking=target<a.v-.04||gap<.15
  a.v=toward(a.v,target,h*(a.braking?7:3.8))
  const step=min(a.v*h,gap)
  if(step<1e-8){a.v=0;continue}
  const axis=a.east?'x':'z',lo=a.east?-27:-47,hi=a.east?134:48
  const value=a[axis]+a.dir*step,wrap=value>hi||value<lo
  const next={x:a.x,z:a.z,angle:a.angle}
  next[axis]=wrap?(a.dir>0?lo:hi):value
  if(wrap&&(dist(s,next)<6||d.duelist&&dist(d.duelist,next)<5)||
     d.fleet.some(c=>c&&overlaps(c,next,1,2.49,.045))||
     d.traffic.some(b=>b!==a&&abs(next.x-b.x)<6&&abs(next.z-b.z)<6&&overlaps(b,next,1,2.49,.05))||
     d.patrol&&overlaps(d.patrol,next,1,2.49,.05)){
   a.v=0;a.braking=true;continue
  }
  a[axis]=next[axis]
 }
}
// Kinematic bicycle with speed-dependent steering, rear slip and braking load.
function physics(s,d,h,input,wet){
 const c=d.fleet[d.seat],v0=c.speed,speed=abs(v0)
 const wear=damage(c)/100,grip=1-wet*.31
 if(wear>=1){
  c.speed=c.rev=c.omega=c.slip=c.slide=0;c.brake=true;c.impact*=exp(-h*9)
  c.pitch=soft(c.pitch,0,h,9);c.roll=soft(c.roll,0,h,8)
  if(d.leaving)leave(s,d)
  return
 }
 const gas=d.leaving?0:clamp(input.gas||0,0,1),brake=d.leaving?1:clamp(input.brake||0,0,1)
 const hand=c.hand=!!input.hand&&!d.leaving
 let command=clamp(input.steer||0,-1,1)
 if(abs(command)>.06||brake||hand)c.assist=0
 if(c.assist&&gas){
  let side=sign(c.x),goal=side*1.93,base=side<0?PI:0
  let heading=base+clamp((goal-c.x)*side*.192,-.45,.45)
  command=clamp((turn(c.angle,heading,1)-c.angle)*2.72,-1,1)
  if(c.launch>23||abs(goal-c.x)<.06&&abs(sin(c.angle))<.014)c.assist=0
 }
 const maximum=.683/(1+.0055*speed*speed)
 c.steer=toward(c.steer,command*maximum,h*(abs(command)>.05?2.36:3.58))
 const power=[5.62,4.52,5.03,4.39,5.93,4.81][c.type]*(1-wear*.42)*(1-.14*wet)
 c.brake=!!(hand||brake&&v0>=-.07||gas&&v0<-.07||d.leaving)
 if(brake&&abs(v0)<.09&&!gas&&!hand&&!d.leaving)c.reverseTimer+=h
 else if(!brake||gas||hand||v0>.09)c.reverseTimer=0
 if(hand||d.leaving||brake&&gas)c.speed=toward(v0,0,h*grip*(d.leaving?10.3:hand?6.6:8.8))
 else if(brake&&v0>0)c.speed=max(0,v0-10.4*h*brake*grip)
 else if(gas&&v0<0)c.speed=min(0,v0+9.84*h*gas*grip)
 else if(brake&&c.reverseTimer>.31)c.speed=max(-5.65,v0-(3.78+.48*v0)*h*brake*grip)
 else if(gas)c.speed=min(17.5*(1-wear*.35),v0+max(.18,power-.016*v0*v0-.059*v0)*gas*h)
 else c.speed=toward(v0,0,(1.02+.012*v0*v0)*h)
 const accel=(c.speed-v0)/h,want=c.speed*tan(c.steer)/2.69*(hand?1.45:1)
 c.omega=soft(c.omega,clamp(want,-2.36*grip,2.36*grip),h,(hand?5.4:10.1)*grip)
 if(abs(c.speed)<.04)c.omega=0
 c.slip=soft(c.slip,clamp(-c.omega*speed*(hand?.079:.014)*(1+wet*.72),-.72,.72),h,(hand?4.7:8.4)*grip)
 c.slide=clamp((abs(c.slip)-.078)*2.6+(hand?speed*.085:0),0,1)
 const oldX=c.x,oldZ=c.z,oldA=c.angle,a=c.angle+c.omega*h
 const step=c.speed*h,dir=(a+c.angle)*.5+c.slip
 let dx=sin(dir)*step,dz=cos(dir)*step
 c.angle=a%TAU;c.x+=dx;c.z+=dz
 const hit=collision(c,d)
 const target=hit==='stationnement'?d.fleet.find(q=>q&&q!==c&&overlaps(c,q)):
  hit==='circulation'?[d.patrol,...d.traffic].find(q=>q&&overlaps(c,q)):
  hit==='fixe'?blocks.find(q=>overlaps(c,q,q.w,q.l)):null
 c.cool=max(0,c.cool-h);c.impact*=exp(-h*9)
 if(hit){
  c.angle=oldA
  let scraped=!collision(c,d)
  if(!scraped){
   c.x=oldX;c.z=oldZ
   for(let axis of (abs(dx)>abs(dz)?['x','z']:['z','x'])){
    const v=c[axis];c[axis]+=axis==='x'?dx:dz
    if(collision(c,d))c[axis]=v
   }
   scraped=hypot(c.x-oldX,c.z-oldZ)>abs(step)*.75
  }
  c.omega=0;c.slip*=.68
  if(!scraped||speed>3.9){
   if(speed>1.3&&!c.cool){
    if(target){
     if(speed>6)d.events.push('crash')
     if(dent(c,impactZone(c,target,v0<0),speed,scraped)){
      if(hit==='stationnement')dent(target,impactZone(target,c,false),speed*.72,scraped)
      d.events.push(damage(c)===100?'broken':'damage')
     }
    }
    d.events.push(hit==='limite'?'edge':'bump');c.cool=.72;c.impact=min(1,speed*.12)
   }
   c.speed=scraped?c.speed*.87:0;c.assist=0
  }
 }
 const travel=hypot(c.x-oldX,c.z-oldZ)
 c.launch+=travel;d.trip+=travel;c.spin=(c.spin+travel*sign(v0||c.speed)/.338)%TAU
 let ground=0
 for(const x of [-.81,.81])for(const z of [-1.39,1.39]){
  const p=at(c,x,z);ground+=smooth(-.2,.15,streetEdge(p.x,p.z))*.02875
 }
 c.y=soft(c.y,-.115+ground,h,16)
 c.pitch=soft(c.pitch,clamp(-accel*.0055+c.impact*.07,-.048,.074),h,9.3)
 c.roll=soft(c.roll,clamp(c.omega*c.speed*.0065,-.102,.102),h,7.85)
 const v=abs(c.speed)
 c.gear=c.speed<-.07?-1:v<6.25?1:v<11.38?2:3
 c.rev=soft(c.rev,840+(c.gear===1?v*635:c.gear===2?1200+(v-6.25)*489:c.gear===3?1530+(v-11.38)*388:v*531)+gas*431,h,10.38)
 locate(s,c)
 d.hold=max(0,d.hold-h)
 if(!d.hold)d.orbit=soft(d.orbit,0,h,4)
 s.yaw=turn(s.yaw,PI-c.angle+d.orbit,1-exp(-h*7.8))
 if(d.leaving&&abs(c.speed)<.32)leave(s,d)
}
export function advanceDrive(d,s,dt,input={}){
 d.patrol=s.pursuit?.call>0?null:s.pursuit||null
 if(s.home||dt<=0)return
 const wet=d.seat||d.door?climate(s.mins).wet:0
 let n=Math.ceil(dt*120),h=dt/n
 for(let j=0;j<n;j++){
  if(d.door)animateDoor(s,d,h)
  else if(d.seat)physics(s,d,h,input,wet)
  trafficTick(d,s,h);d.clock+=h
 }
}
export function rescue(d,s){
 if(!d.seat||d.door)return false
 const c=d.fleet[d.seat]
 for(let [x,z] of [[origins[c.id][0],origins[c.id][1]],[-2,27],[2,-29],[0,17],[0,-19.75],[-27.15,0],[27.15,0]]){
  const q={...carAt(c.id),x,z,angle:x<0?PI:0}
  if(!collision(q,d)){
   Object.assign(c,q,{dents:c.dents,finish:c.finish});locate(s,c);s.yaw=PI-c.angle
   d.leaving=false;d.hold=d.orbit=d.look=0;footprints(d);return true
  }
 }
 return false
}


// The curb outside Calle 8 has three spaces. Validate before taking payment.
export function deliverCar(s,d,id,paint,accent){
 if(!inventory.includes(id)||s.home||s.inside&&!atService(s,'dealer')||d.seat||d.door||s.pursuit||dist(s,poi.dealer)>1.8)return false
 const c=d.fleet[id]
 const q={...carAt(id),x:138.8,angle:Math.PI}
 const places=[6,-1,-8],slot=inventory.indexOf(id)
 if(![...places.slice(slot),...places.slice(0,slot)].some(z=>{
  q.z=z
  return !collision(q,d)&&dist(q,s)>3.4
 }))return false
 const used=owns(s,id)
 if(!purchase(s,id,paint,accent))return false
 Object.assign(c,q,{finish:s.garage.find(a=>a.id===id),dents:used?c.dents:q.dents})
 footprints(d)
 return true
}
