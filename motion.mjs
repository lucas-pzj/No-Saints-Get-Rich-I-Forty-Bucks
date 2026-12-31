import {section,elevation} from './stairs.mjs'
import {insideOK,spaceOf} from './places.mjs'
import {blocksFoot} from './traffic.mjs'
import {edge} from './east.mjs'
import {pass,benches,clamp,dist,ease,turn,obstacles} from './game.mjs'
const {abs,min,max,sin,cos,hypot,sqrt,PI,exp}=Math
const TAU=2*PI
export const WALK=1.69,RUN=4.48,GRAVITY=9.81
export function smooth(a,b,value){
 const q=clamp((value-a)/(b-a),0,1)
 return q*q*(3-2*q)
}
// Street, gutter and pavement heights are shared by the feet and the camera.
export function streetEdge(x,z){
 return edge(x,z)
}
export function floorHeight(x,z,home=false){
 if(home)return 0
 const edge=streetEdge(x,z)
 if(edge<-.085)return -.115
 return edge<.118?.027:0
}
function support(s){
 if(s.stairs)return elevation(s)
 if(s.home)return 0
 const edge=streetEdge(s.x,s.z)
 return -.115+.115*smooth(-.23,.23,edge)
}
export function motion(s){
 return {vx:0,vz:0,speed:0,facing:s.angle,base:support(s),y:support(s),vy:0,turn:0,
  phase:.22,duty:.6,stride:1.45,effort:0,pace:0,tilt:0,bank:0,brake:0,
  airborne:false,load:0,landing:0,cooldown:0,travel:0,windup:0,flight:0,airTime:0,
  vault:null,events:[],takeoff:0,leg:1,jumpSpeed:0,walked:0,braced:0}
}
export function interrupt(m){
 if(!m.airborne&&!m.vault){m.vx=m.vz=m.speed=0;m.windup=0;m.load=0}
}
export function vaultAt(s,dx=sin(s.angle),dz=cos(s.angle)){
 if(s.home||abs(dx)<.73||abs(dz)>.58)return null
 const d=Math.sign(dx)
 for(let b of benches){
  const gap=d*(b[0]-s.x)
  if(gap<.644||gap>1.67||abs(b[1]-s.z)>.952)continue
  const to=b[0]+1.2*d
  if(!pass(to,s.z))continue
  let clear=true
  for(let i=1;i<=28&&clear;i++){
   let x=ease(s.x,to,i/28)
   for(let o of obstacles)if((o[0]!==b[0]||o[1]!==b[1])&&abs(o[0]-x)<o[2]*.5+.32&&abs(o[1]-s.z)<o[3]*.5+.32){clear=false;break}
  }
  const back=max(0,.866-gap)
  if(clear&&pass(s.x-d*back,s.z))return {from:s.x,to,d,bench:b[0],z:s.z,back}
 }
 return null
}
export function jump(m,s){
 if(s.home||m.airborne||m.windup>0||m.cooldown>0||m.vault)return false
 m.vault=vaultAt(s)
 m.windup=m.vault?.116:m.speed>2?.084:.143
 m.prep=m.windup
 m.leg=m.phase>.5?-1:1
 m.jumpSpeed=m.speed
 m.load=0
 if(m.vault){m.vx=m.vz=0;m.facing=m.vault.d*PI/2}
 return true
}
// Collision padding matches the saved-game and pathfinding clearance.
// A stopped car can be skirted by hand. The guide uses the existing safe crossings.
function canMove(x,z,s,cars){
 if(s.stairs){const f=section(s,x,z);if(f===null)return false;s.flight=f;return true}
 if(s.home==='shop'?!insideOK(x,z,spaceOf(s)):!pass(x,z,s.home))return false
 if(!s.home&&cars)for(let car of cars){
  if(blocksFoot(car,x,z)&&!blocksFoot(car,s.x,s.z))return false
 }
 return true
}
function advance(m,s,dt,input){
 const prevX=s.x,prevZ=s.z,oldAngle=s.angle,oldV=m.speed
 const p=input.point,dx=p?p.x-s.x:input.x||0,dz=p?p.z-s.z:input.z||0,len=hypot(dx,dz)
 let power=p?1:clamp((len-.11)/.89,0,1)
 let top=input.quay?(input.run?5.4:2.9):s.home?1.98:input.run||p?RUN:WALK
 let desired=top*power,face=len>.0001?Math.atan2(dx,dz):s.angle
 if(p)desired=min(desired,sqrt(2*(input.final?14:23)*len))
 if(m.vault){
  s.angle=turn(s.angle,m.vault.d*PI/2,1-exp(-27*dt))
  if(m.airborne){
   const f=min(1,(m.airTime+dt)/m.flight)
   const {from,to,bench,z}=m.vault
   // Reach the obstacle's centre at the apex, including a standing vault.
   const push=from-m.vault.back*m.vault.d
   s.x=ease(push,to,smooth(0,1,f))+(bench-(push+to)*.5)*sin(PI*f)**2
   s.z=z
  }
 }else{
  const changing=p?len>1e-10:len>.0001&&power>.001
  let nx=changing?dx/len:0,nz=changing?dz/len:0
  if(p){
   // Track a validated segment exactly, even with a large frame interval.
   let cruise=oldV+clamp(desired-oldV,-22*dt,12*dt)
   let step=min(len,cruise*dt)
   m.vx=nx*step/dt;m.vz=nz*step/dt
  }else{
   const dot=nx*m.vx+nz*m.vz
   let braking=!changing||dot<0||desired<oldV
   let limit=(braking?16.8:oldV<1.6?12.4:8.7)*dt
   if(m.airborne)limit=dt*(changing?3.6:.55)
   let tx=nx*desired-m.vx,tz=nz*desired-m.vz,f=min(1,limit/max(1e-8,hypot(tx,tz)))
   m.vx+=tx*f;m.vz+=tz*f
  }
  let x=s.x+dt*m.vx,z=s.z+dt*m.vz,cars=p?null:input.cars
  if(input.quay||canMove(x,z,s,cars)){s.x=x;s.z=z}
  else{
   if(canMove(x,s.z,s,cars))s.x=x
   else m.vx=0
   if(canMove(s.x,z,s,cars))s.z=z
   else m.vz=0
  }
  if(changing){
   let target=hypot(m.vx,m.vz)>.46?Math.atan2(m.vx,m.vz):face
   const rate=m.airborne?3.8:p?15:oldV>2.6?9.8:13.6
   if(abs(turn(target,face,1)-target)>2.35&&!m.airborne)target=face
   let next=turn(s.angle,target,1-exp(-(p?19:16)*dt))
   s.angle+=clamp(next-s.angle,-rate*dt,rate*dt)
  }
  m.facing=face
 }
 const moved=hypot(s.x-prevX,s.z-prevZ)
 m.walked+=moved
 m.speed=moved/dt
 m.base=support(s)
 const accel=(m.speed-oldV)/dt,omega=(s.angle-oldAngle)/dt
 m.turn+=(omega-m.turn)*(1-exp(-13*dt))
 m.bank+=(clamp(-m.turn*m.speed*.021,-.245,.245)-m.bank)*(1-exp(-11*dt))
 m.tilt+=(clamp(accel*.011,-.14,.135)-m.tilt)*(1-exp(-12*dt))
 m.brake+=(clamp(-accel*.063,0,1)-m.brake)*(1-exp(-17*dt))
 m.braced+=(clamp(power-m.speed/top,0,1)-m.braced)*(1-exp(-11*dt))
 m.landing=max(0,m.landing-dt)
 m.cooldown=max(0,m.cooldown-dt)
 if(m.windup>0){
  m.windup=max(0,m.windup-dt)
  const k=1-m.windup/m.prep
  m.load=sin(k*PI)*.76+sin(PI*.5*k)*.24
  if(m.vault)s.x=m.vault.from-m.vault.d*m.vault.back*smooth(0,1,k)
  if(!m.windup){
   m.airborne=true;m.airTime=0;m.takeoff=m.base;m.y=m.base
   m.jumpSpeed=max(m.jumpSpeed,m.speed)
   // Running jumps are slightly longer. The low canopy signs constrain lift.
   let low=s.x< -11.2&&s.x> -13.1&&[41.88,32.66,27.35].some(z=>abs(z-s.z)<2.1)
   m.launch=m.vault?3.67:low?2.45:3.02+.235*min(1,m.jumpSpeed/RUN)
   m.vy=m.launch;m.flight=2*m.launch/GRAVITY
   m.events.push({kind:'push',x:s.x,z:s.z,energy:.62})
  }
 }
 if(m.airborne){
  m.airTime+=dt
  m.vy=m.launch-GRAVITY*m.airTime
  m.y=m.takeoff+(m.launch-.5*GRAVITY*m.airTime)*m.airTime
  m.travel=clamp(m.airTime/m.flight,0,1)
  m.load*=exp(-dt*39)
  if(m.vy<0&&m.y<=m.base+.00001){
   const power=clamp(-m.vy/3.3,.52,1.22)
   if(m.vault){s.x=m.vault.to;s.z=m.vault.z;m.vx=m.vault.d*min(2.5,m.jumpSpeed);m.vz=0}
   m.y=m.base;m.vy=0;m.airborne=false;m.vault=null;m.travel=0;m.landing=.285;m.cooldown=.225
   m.phase=m.leg===1?.018:.518
   m.events.push({kind:'land',x:s.x,z:s.z,energy:power})
  }
 }else m.y=m.base
 let pace=smooth(1.82,3.8,m.speed)
 let active=smooth(.025,.75,m.speed)
 m.pace+=(pace-m.pace)*(1-exp(-dt*12))
 m.effort+=(active-m.effort)*(1-exp(-dt*(active>m.effort?16:14)))
 m.stride=ease(1.47,2.89,m.pace)*ease(.66,1,smooth(.32,1.55,m.speed))
 m.duty=ease(.59,.325,m.pace)
 if(!m.airborne&&m.windup===0){
  let start=m.phase
  m.phase+=moved/m.stride
  if(Math.floor(m.phase*2)!==Math.floor(start*2)&&m.speed>.34&&m.landing<.13){
   m.events.push({kind:'step',x:s.x,z:s.z,energy:.45+.5*m.pace,foot:m.phase>=1?1:-1})
  }
  m.phase%=1
 }
}
export function simulate(m,s,dt,input={}){
 // Small substeps prevent passing through a pole and make gravity frame-rate independent.
 let n=Math.max(1,Math.ceil(dt*120)),h=dt/n
 if(h<=0)return 0
 let initial=m.walked
 for(let k=0;k<n;k++)advance(m,s,h,input)
 return (m.walked-initial)/dt
}
export const landingLoad=m=>m.landing>0?Math.sin(PI*((.285-m.landing)/.285)**.61):0
