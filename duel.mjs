import {blocksFoot} from './traffic.mjs'
import {dist,pass,clamp} from './game.mjs'
import {bout,tick,warning} from './boxing.mjs'
import {simulate} from './motion.mjs'
const {cos,sin,hypot,atan2,PI}=Math
export function challenge(s,w,name){
 const {x,z}=w.g.position
 if(!pass(x,z)||dist(s,{x,z})<.68||dist(s,{x,z})>2.3)return null
 return {...bout(),street:true,name,origin:{x,z},rival:{x,z,index:w.index,phase:0},range:dist(s,{x,z}),angle:s.yaw}
}
export function clear(a,b){
 for(let i=1;i<8;i++)if(!pass(a.x+(b.x-a.x)*i/8,a.z+(b.z-a.z)*i/8,false,.12))return false
 return true
}
function follow(b,s,h,cars){
 const r=b.rival,d=dist(s,r)
 if(b.recoil>.09||d<.915||warning(b)&&d<1.28)return
 const dir=atan2(s.x-r.x,s.z-r.z)
 for(const a of [0,.62,-.62,1.27,-1.27]){
  const step=Math.min(d-.91,h*(d>1.55?1.38:1.04))
  const x=r.x+sin(dir+a)*step,z=r.z+cos(dir+a)*step
  if(dist({x,z},b.origin)>4||!pass(x,z)||cars.some(c=>blocksFoot(c,x,z,1.25,2.74)))continue
  r.x=x;r.z=z;r.phase+=step*6;r.walk=1;break
 }
}
export function moveDuel(b,s,m,dt,right,front,cars=[]){
 const r=b.rival
 for(let rest=dt;rest>0&&!b.end;rest-=1/90){
  const h=Math.min(rest,1/90),x=s.x,z=s.z,y=b.angle
  let speed=b.hurt?.12:b.punch?.4:b.block?.56:1
  const side=b.slip?Math.sign(right||1)*1.25:right*speed
  simulate(m,s,h,{x:side*cos(y)+front*sin(y)*speed,z:side*sin(y)-front*cos(y)*speed,cars})
  if(dist(r,s)<.68){s.x=x;s.z=z;m.vx=m.vz=0}
  r.walk=Math.max(0,(r.walk||0)-h*6)
  follow(b,s,h,cars)
  s.angle=atan2(r.x-s.x,r.z-s.z)
  b.range=dist(s,r)
  b.obstructed=b.range<1.4&&!clear(s,r)
  if(b.range>1.45||b.obstructed)b.next=Math.max(b.next,b.time+.55)
  tick(b,h)
  if(b.range>7)b.end='Duel interrompu'
 }
 m.events.length=0
}
export function bystander(w,p,b,dt){
 if(!b||w.index===b.rival.index)return false
 const near=dist(w,p)<dist(w,b.rival)?p:b.rival
 if(dist(w,near)>4.4)return false
 w.dir=w.z<near.z?-1:1
 const next=clamp(w.z+w.dir*dt*2.7,-46,46)
 if(pass(w.x,next))w.z=next
 return true
}
export function pose(b){
 const p=b.punch,hit=p?Math.max(0,Math.min(p.age/p.contact,(p.len-p.age)/(p.len-p.contact))):0
 return {hit,hook:p?.hook,right:p?.right,guard:b.block&&!p?1:0,slip:sin(PI*b.slip/.46),hurt:b.hurt*4}
}
