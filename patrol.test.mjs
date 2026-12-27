import assert from 'node:assert/strict'
import {fresh,origins,apply,valid} from './game.mjs'
import {vehicleState,advanceDrive,snapshot,resumable} from './drive.mjs'
import {report,patrol,witnesses,restore,privateCar,delay} from './patrol.mjs'
assert.deepEqual(origins.slice(1).map((_,i)=>i+1).filter(id=>!privateCar(id)),[1,5])
const d={traffic:[]}
assert.equal(witnesses({x:9,z:5},d,[{x:26,z:5}]),0)
assert.equal(witnesses({x:9,z:5},d,[{x:9,z:9},{x:9,z:-20}]),1)
for(let fps of [24,60]){
 for(let [i,[x,z]] of origins.entries()){
  if(!i)continue
  let s={...fresh(false,1),x,z},d=vehicleState(s);d.seat=i
  for(const key of ['motel','phone','carry'])assert(apply(s,key))
  const money=s.money,mins=s.mins
  assert(!report(s,d,0))
  assert(report(s,d,1))
  assert(!report(s,d,1))
  let e
  for(let j=0;j<fps*25&&!e;j++){
   advanceDrive(d,s,1/fps,{})
   e=patrol(s,d,1/fps)
   if(j===fps){
    s=JSON.parse(JSON.stringify(snapshot(s,d)));restore(s);d=vehicleState(s)
    assert(resumable(s)&&s.pursuit&&s.seat===i)
   }
  }
  assert.equal(e,'caught','car '+i)
  assert(!s.pursuit&&s.arrests===1&&s.mins===mins+30&&s.money===money&&s.job==='carry')
 }
 let s=fresh(),cars=vehicleState(s)
 report(s,cars,1)
 let e,walked=false
 for(let j=0;j<fps*25&&!e;j++){
  advanceDrive(cars,s,1/fps)
  e=patrol(s,cars,1/fps)
  if(s.pursuit?.officer?.moving)walked=true
 }
 assert(walked&&e==='caught'&&valid(s))
 report(s,cars,1)
 for(let i=0;i<3;i++){s.pursuit.cool=0;report(s,cars,1)}
 assert.equal(s.pursuit.level,3)
 assert.equal(delay(s.pursuit),12)
 s.x=142;s.z=-41
 for(let j=0;j<fps*16&&s.pursuit;j++)e=patrol(s,cars,1/fps)
 assert.equal(e,'escape')
 assert(!s.pursuit&&s.escapes===1)
 console.log(fps,'i/s · témoins, 8 départs, arrestation à pied, niveaux, sauvegarde et fuite OK')
}
import {routes} from './island.mjs'
import {turn,dist} from './game.mjs'
import {enter,selectDoor} from './drive.mjs'
for(const fps of [24,60]){
 const s=fresh(),d=vehicleState(s),door=selectDoor(s,d,2)
 s.x=door.point.x;s.z=door.point.z;assert(enter(s,d,door.point));advanceDrive(d,s,1)
 const car=d.fleet[2],path=[...routes[0]]
 d.traffic=[];car.assist=0
 car.x=s.x=0;car.z=s.z=-28;car.angle=s.angle=Math.PI
 assert(report(s,d,1))
 let result
 for(let n=0;n<fps*35&&!result;n++){
  const p=path[0],dir=Math.atan2(p.x-car.x,p.z-car.z)
  const steer=(turn(car.angle,dir,1)-car.angle)*2.7-car.omega*.26
  advanceDrive(d,s,1/fps,{steer,gas:17-car.speed,brake:car.speed-17})
  assert(!d.events.includes('edge')&&!d.events.includes('bump'))
  if(dist(car,p)<4)path.shift()
  result=patrol(s,d,1/fps)
 }
 assert.equal(result,'escape')
 console.log(fps,'i/s · recherche levée après',Math.round(d.trip),'m vers le port')
}
