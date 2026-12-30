import {elevation} from './stairs.mjs'
import * as T from 'three'
import {clamp,ease} from './game.mjs'
import {floorHeight,landingLoad,smooth} from './motion.mjs'
const {abs,min,max,sin,cos,sqrt,hypot,PI}=Math,tau=2*PI
const vec=(...a)=>new T.Vector3(...a),quat=()=>new T.Quaternion()
const relAngle=a=>Math.atan2(sin(a),cos(a))
// The contact points are measured in metres from the ankle pivot of Jayley's
// high-tops. Roll the shoe about its outermost contact, from heel to toe.
const tread=[[-.044,.097],[-.031,.102],[-.007,.107],[.104,.111],[.13,.112],[.165,.11],[.184,.107],[.206,.102],[.224,.09]]
export function sole(pitch){
 let d=-1
 for(const [z,y] of tread)d=max(d,y*cos(pitch)+z*sin(pitch))
 return d+.002
}
function buildLeg(bones,suf,side){
 const a=bones['Cuisse'+suf],b=bones['Jambe'+suf],c=bones['Pied'+suf],d=bones['Orteils'+suf]
 const pos=o=>o.getWorldPosition(vec())
 const upper=pos(b).sub(pos(a)),lower=pos(c).sub(pos(b))
 const l=upper.length(),r=lower.length()
 return {a,b,c,d,side,l,r,upper:upper.normalize(),lower:lower.normalize(),
  start:pos(a).sub(pos(bones.Bassin)),q1:a.getWorldQuaternion(quat()),q2:b.getWorldQuaternion(quat()),q3:c.getWorldQuaternion(quat()),
  lock:false,plant:vec(),target:vec(),hip:vec(),knee:vec(),ground:0,foot:vec(),yaw:0,roll:0,phase:0}
}
const axis=vec(),pole=vec(),work=vec(),Q1=quat(),Q2=quat(),Q3=quat(),inv=quat(),rotation=new T.Euler()
// Closed-form two-segment IK in Jayley's local frame. The knee bends towards
// the forward pole even when the ankle is behind the pelvis.
function solve(leg,hipRotation){
 const {a,b,c,upper,lower,l,r,target,hip,knee,side}=leg
 axis.subVectors(target,hip)
 const dist=clamp(axis.length(),abs(l-r)+.0001,l+r-.0002)
 axis.normalize()
 pole.set(.087*side,0,1);pole.addScaledVector(axis,-pole.dot(axis)).normalize()
 const h=(l*l-r*r+dist*dist)/(2*dist)
 knee.copy(hip).addScaledVector(axis,h).addScaledVector(pole,sqrt(max(l*l-h*h,0)))
 target.copy(hip).addScaledVector(axis,dist)
 Q1.setFromUnitVectors(upper,work.subVectors(knee,hip).normalize()).multiply(leg.q1)
 Q2.setFromUnitVectors(lower,work.subVectors(target,knee).normalize()).multiply(leg.q2)
 Q3.setFromEuler(rotation.set(leg.roll,leg.yaw,0,'YXZ')).multiply(leg.q3)
 a.quaternion.copy(inv.copy(hipRotation).invert()).multiply(Q1)
 b.quaternion.copy(inv.copy(Q1).invert()).multiply(Q2)
 c.quaternion.copy(inv.copy(Q2).invert()).multiply(Q3)
}
function sample(leg,s,m){
 let side=leg.side,run=m.pace,alpha=m.effort,theta=s.angle
 let p=(m.phase+(side===1?0:.5))%1,duty=m.duty
 let span=m.stride*duty,front=span*ease(.421,.342,run)
 let back=front-span
 let f=p/duty,push=smooth(.56,1,f),heel=1-smooth(0,.255,f)
 let pitch=-.207*heel*(1-run*.66)+(.946+.164*run)*push
 let z=front-m.stride*p,lift=0
 const contact=p<duty
 if(!contact){
  const u=(p-duty)/(1-duty),a=smooth(.025,.878,u)
  z=ease(back,front,a)-.033*sin(tau*u)
  // Toe leaves the ground, heel folds back, then the lower leg swings forward.
  pitch=(.946+.164*run)*(1-smooth(.09,.74,u))-.207*(1-run*.66)*smooth(.62,.95,u)
  lift=(.092+.197*run)*sin(PI*u)**1.17*(1+.47*cos(PI*u))
  z-=.137*run*sin(PI*u)**1.52
 }
 let x=side*ease(.143,.086-.021*run,alpha)
 z=ease(.006,z,alpha);lift*=alpha;pitch*=alpha
 const c=cos(theta),a=sin(theta)
 let yaw=side*.035*alpha,wx=s.x+x*c+z*a,wz=s.z-x*a+z*c
 // Lock the support in world space until toe-off. A fast turn gradually
 // releases it so a planted knee cannot be twisted backwards.
 if(!contact||m.airborne||alpha<.36||p<leg.phase-.2)leg.lock=false
 if(contact&&alpha>=.36&&!m.airborne){
  if(!leg.lock){
   leg.plant.set(wx,0,wz);leg.lock=true;leg.heading=theta
  }
  let error=relAngle(leg.heading-theta),slip=hypot(wx-leg.plant.x,wz-leg.plant.z)
  const hold=smooth(.36,.9,alpha)*(1-smooth(.12,.54,abs(error)))*(1-smooth(.061,.21,slip))
  wx=ease(wx,leg.plant.x,hold);wz=ease(wz,leg.plant.z,hold)
  x=clamp((wx-s.x)*c-(wz-s.z)*a,side===1?.036:-.23,side===1?.23:-.036)
  z=(wx-s.x)*a+(wz-s.z)*c
  yaw+=error*hold
 }
 leg.phase=p
 // Ankle displacement when rolling over the ball or landing on the heel.
 const rollZ=.109*sin(pitch)+(pitch>0?.184:-.024)*(1-cos(pitch))
 z+=rollZ
 const direction=side*m.leg
 let ground=s.stairs?elevation(s,s.x+x*c+z*a,s.z-x*a+z*c,true):floorHeight(s.x+x*c+z*a,s.z-x*a+z*c,s.home)
 if(!s.home){
  for(let edge of [-.045,.115,.194]){
   const at=z+edge
   ground=max(ground,floorHeight(s.x+x*c+at*a,s.z-x*a+at*c))
  }
 }
 if(!contact)lift+=alpha*.038*sin(PI*(p-duty)/(1-duty))
 let y=ground-m.y+sole(pitch)+lift
 if(m.airborne){
  let q=m.travel,up=smooth(0,.29,q),down=smooth(.62,1,q),blend=up-down
  let moving=smooth(.35,3.8,m.jumpSpeed)
  const vault=!!m.vault
  let high=vault?smooth(.015,.274,q)*(1-smooth(.69,.967,q)):blend
  let fore=direction===1
  let tz=vault?(fore?.285:-.053):fore?.078+moving*.232:-.132-moving*.252
  const touch=side===m.leg?.244:-.121
  let targetPitch=vault?(fore?.192:.73):fore?.035:.89
  pitch=ease(ease(pitch,0,down),targetPitch,up-down)
  z=ease(ease(z,touch*(.5+.45*moving),down),tz,up-down)
  x=ease(x,side*(vault?.154:.125),blend)
  if(vault){
   // Fold the feet under the pelvis until the soles have cleared the backrest.
   let tucked=smooth(0,.14,q)*(1-smooth(.238,.438,q))
   const clearance=m.vault.d*(m.vault.bench-s.x)
   z=ease(z,-.159,tucked)
   pitch=ease(pitch,.968,tucked)
   if(q<.255)z=min(z,clearance-.595+.138*sin(pitch))
  }
  // Ahead of touchdown extend both legs towards the surface. The root follows
  // a ballistic arc independently from this leg curl.
  y=sole(pitch)+lift*(1-up)+high*(vault?.52:fore?.145+.095*moving:.103+.034*moving)
  y=max(y,ground-m.y+sole(pitch))
  yaw*=1-up
 }else if(m.landing>0){
  let f=smooth(0,.19,.285-m.landing)
  z=ease((side===m.leg?.244:-.121)*(.5+.45*smooth(.35,3.8,m.jumpSpeed)),z,f)
  y=ground-m.y+ease(.114,sole(pitch)+lift,f)
  pitch*=f
 }
 leg.yaw=yaw;leg.roll=pitch;leg.ground=ground
 leg.target.set(x,y,z)
}
export function strides(bones,body){
 const legs=[buildLeg(bones,'L',1),buildLeg(bones,'R',-1)],pelvis=bones.Bassin
 const pose=quat(),rest=pelvis.getWorldPosition(vec())
 function place(s,m){
  const h=m.effort,p=m.phase*tau,run=m.pace,step=cos(p*2),bank=m.bank
  const air=m.airborne?sin(PI*m.travel):0,absorb=landingLoad(m)
  let weight=h*(1-air)
  const sway=weight*(.032-.019*run)*sin(p-.17)
  const bounce=ease(-.035-.031*step,-.071-.053*sin(2*p-.31),run)*weight
  body.position.set(sway+bank*.081,bounce-.115*m.load-.152*absorb-.026*m.brake+.02*air,.032*m.tilt)
  pose.setFromEuler(rotation.set(.017*weight,-.122*cos(p)*weight,-.048*sin(p)*weight+bank*.21,'YXZ'))
  pelvis.quaternion.copy(pose)
  let lower=0
  for(let leg of legs){
   sample(leg,s,m)
   leg.hip.copy(leg.start).applyQuaternion(pose).add(rest).add(body.position)
   const {hip,target}=leg
   let reach=(leg.l+leg.r-.0015)**2-(hip.x-target.x)**2-(hip.z-target.z)**2
   lower=max(lower,hip.y-target.y-sqrt(max(.05,reach)))
  }
  lower=min(.16,lower)
  body.position.y-=lower
  const ct=cos(s.angle),st=sin(s.angle)
  for(let leg of legs){
   leg.hip.y-=lower
   solve(leg,pose)
   let {x,y,z}=leg.target
   leg.foot.set(s.x+x*ct+z*st,m.y+y-sole(leg.roll),s.z-x*st+z*ct)
  }
  return legs
 }
 return {place,legs}
}
