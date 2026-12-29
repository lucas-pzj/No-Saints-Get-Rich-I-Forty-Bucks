import assert from 'node:assert/strict'
import {fresh,obstacles} from './game.mjs'
import {vehicleState,advanceDrive,overlaps,snapshot} from './drive.mjs'
import {junctions,lineDistance,light,blocksFoot,makeTraffic} from './traffic.mjs'
for(const j of junctions)for(let t=0;t<24;t+=.25){
 const a=light(j,t,true),b=light(j,t,false)
 assert(a==='red'||b==='red')
 assert.equal(a,light(j,t+24,true))
}
for(const fps of [24,60]){
 const s=fresh(),d=vehicleState(s)
 assert.equal(d.traffic.length,16)
 const moves=d.traffic.map(()=>0),passed=new Set(),stopped=new Set()
 for(const a of d.traffic.filter(a=>a.east)){
  for(const [x,z,w,l] of obstacles){
   if(x< -29||x>136)continue
   assert(!overlaps({...a,x},{x,z},w/2,l/2),'Obstacle dans une rue transversale')
  }
 }
 for(let frame=0;frame<fps*120;frame++){
  const prev=d.traffic.map(a=>({...a}))
  advanceDrive(d,s,1/fps)
  for(const [i,a] of d.traffic.entries()){
   assert(!d.traffic.some(b=>a!==b&&overlaps(a,b)))
   moves[i]+=a.v/fps
   for(const j of a.signals){
    const id=[j.x,j.z,a.east].join('/')
    const front=lineDistance(a,j)
    if(front<-.01&&lineDistance(prev[i],j)>=-.01){
     assert.notEqual(light(j,d.clock-1/fps,a.east),'red')
     passed.add(id)
    }
    if(Math.abs(front)<.1&&a.braking&&a.v<.1)stopped.add(id)
   }
  }
  if(frame===fps*13){
   const load=vehicleState(JSON.parse(JSON.stringify(snapshot(s,d))))
   for(const j of junctions)assert.equal(light(j,d.clock,false),light(j,load.clock,false))
  }
 }
 assert.equal(passed.size,12)
 // A green wave can take cars through several lights without a stop.
 // Approach every light on red from both directions in isolation as well.
 for(const j of junctions)for(const east of [true,false])for(const dir of [-1,1]){
  const car=d.traffic.find(a=>a.dir===dir&&a.east===east&&a.signals.includes(j))
  const run={...d,traffic:[car],clock:(36-j.offset-(east?12:0))%24}
  car[east?'x':'z']=j[east?'x':'z']-dir*17
  car.v=6
  advanceDrive(run,s,4)
  assert.equal(car.v,0);assert(Math.abs(lineDistance(car,j))<.01)
  assert.equal(light(j,run.clock,east),'red')
  stopped.add([j.x,j.z,east].join('/'))
  advanceDrive(run,s,10)
  assert(lineDistance(car,j)<0)
 }
 assert.equal(stopped.size,12)
 assert(moves.every(x=>x>200))
 console.log(fps,'i/s · 16 voitures, 6 carrefours, 5 cycles sans collision ni franchissement au rouge')
}
const s=fresh(),d=vehicleState(s),car=makeTraffic(8)
d.traffic=[car];car.x=13
s.x=car.x+10;s.z=car.z
assert(blocksFoot(car,car.x+2,car.z))
assert(!blocksFoot(car,car.x,car.z+2))
advanceDrive(d,s,5)
assert.equal(car.v,0);assert(car.braking&&s.x-car.x>=3.8)
s.z+=3
advanceDrive(d,s,2)
assert(car.v>0)
