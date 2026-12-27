import assert from 'node:assert/strict'
import {fresh,poi,valid,pass,dist,turn,findPath,apply} from './game.mjs'
import {vehicleState,resumable,snapshot,enter,leave,selectDoor,advanceDrive,collision} from './drive.mjs'
import {routes,transfer,hubs,total} from './island.mjs'
const s=fresh(),d=vehicleState(s),station=poi.station
s.x=station.x;s.z=station.z
assert(!transfer(s,d,station,hubs[0]))
assert(apply(s,'station'))
for(const h of hubs){
 const before=s.mins
 assert(transfer(s,d,station,h))
 assert(valid(s)&&pass(h.x,h.z))
 s.stamps=(s.stamps||0)|h.bit
 assert.equal(snapshot(s,d).stamps,s.stamps)
 assert(transfer(s,d,h,station))
 assert.equal(s.mins,before+2*h.time)
 assert.equal(s.money,30)
}
assert.equal(total(s),4)
for(const fps of [24,60])for(const path of routes){
 const s=fresh(),d=vehicleState(s),door=selectDoor(s,d,1)
 s.x=door.point.x;s.z=door.point.z;assert(enter(s,d,door.point));advanceDrive(d,s,1)
 const c=d.fleet[1]; c.assist=0;d.traffic=[]
 c.x=s.x=path[0].x;c.z=s.z=-28;c.angle=s.angle=Math.PI
 const tip=path.at(-1)
 const loop=Array.from({length:10},(_,i)=>{let a=(i+1)*Math.PI/5;return {x:tip.x+5.25*(1-Math.cos(a)),z:tip.z-5.25*Math.sin(a)}})
 const targets=[...path,{...tip,z:tip.z-3},...loop.slice(1,6),{x:tip.x+7,z:tip.z+9},{x:tip.x+1,z:tip.z+16},...path.slice(0,-4).reverse()]
 let n=0,stopped=false
 while(targets.length&&n++<fps*360){
  const p=targets[0],goal=Math.atan2(p.x-c.x,p.z-c.z),delta=turn(c.angle,goal,1)-c.angle
  const speed=dist(c,tip)<24?4.1:12.5
  advanceDrive(d,s,1/fps,{steer:delta*2.7-c.omega*.26,gas:speed-c.speed,brake:(c.speed-speed)*1.3})
  assert(!collision(c,d)&&!d.events.some(x=>x==='edge'||x==='bump'))
  if(dist(c,p)<(speed<6?2.45:3.85))targets.shift()
  if(!stopped&&d.trip>150){const save=JSON.parse(JSON.stringify(snapshot(s,d))),other=vehicleState(save);assert(resumable(save)&&other.seat===1);assert(leave(save,other));advanceDrive(other,save,2);assert(valid(save)&&!other.seat);assert(findPath(save,poi.station).length);stopped=true}
 }
 assert(!targets.length&&stopped);console.log(fps,Math.round(d.trip))
}
