import assert from 'node:assert/strict'
import {fresh,pass} from './game.mjs'
import {closestLocal} from './locals.mjs'
import {vehicleState,snapshot,resumable,advanceDrive} from './drive.mjs'
import {report,restore,patrol} from './patrol.mjs'
import {social,react,delayCall,lineOf,breakUp,crowdLine,walkLane} from './crowd.mjs'
function person(index,x,z,dir){
 return {index,x,z,dir,g:{visible:true,position:{x,z}}}
}
for(const fps of [24,60]){
 const a=person(6,-10,30,1),b=person(8,-11,31,-1),pair=[a,b]
 const s=fresh(false,1)
 social(pair,s,1/fps)
 assert(a.pair&&a.pair===b.pair)
 const opening=crowdLine(pair,s)
 assert(opening.startsWith('June'))
 for(let i=0;i<3*fps;i++)social(pair,s,1/fps)
 assert(lineOf(a).startsWith('Mae'))
 assert.equal(crowdLine(pair,{x:25,z:31}),'')
 breakUp(b)
 assert(!a.pair&&!b.pair&&a.dir===-1&&b.dir===1)
 assert.equal(crowdLine(pair,s),'')
 const wall=person(1,26,5,1),near=person(2,9,6,1),far=person(5,9,10,-1)
 const street=[wall,near,far]
 s.x=9;s.z=5
 social([near,person(4,9,7,-1)],{x:12,z:5},.1)
 assert(near.pair)
 const {caller,count}=react(street,s)
 assert.equal(count,2);assert.equal(caller,near)
 assert(!near.pair&&near.fear.call&&!wall.fear&&far.fear)
 assert(!closestLocal(street,s))
 const d=vehicleState(s)
 assert(report(s,d,count,delayCall))
 s.pursuit.caller=near.index
 for(let i=0;i<fps;i++){
  social(street,s,1/fps)
  patrol(s,d,1/fps)
 }
 const saved=JSON.parse(JSON.stringify(snapshot(s,d)))
 assert(resumable(saved));restore(saved)
 advanceDrive(d,saved,1/fps)
 assert(!d.patrol)
 assert(Math.abs(saved.pursuit.call-1.5)<.001)
 assert.equal(saved.pursuit.age,0)
 let n=0
 for(let i=0;i<2*fps;i++){
  social(street,saved,1/fps)
  if(patrol(saved,d,1/fps)==='dispatched')n++
 }
 assert.equal(n,1)
 assert(!near.fear.call&&saved.pursuit.age>0)
 for(let i=0;i<5*fps;i++)social(street,saved,1/fps)
 assert(!far.fear&&!near.fear)
 assert.equal(closestLocal(street,s),near)
 for(const x of [-7.91,-8.3,8.3,45.4,102.6]){
  const w={x,z:0,dir:1}
  let max=0,min=0
  for(let i=0;i<fps*50;i++){
   walkLane(w,3.15/fps);assert(pass(w.x,w.z,false,.23))
   min=Math.min(min,w.z);max=Math.max(max,w.z)
  }
  assert(min< -45&&max>45)
 }
 console.log(fps,'i/s · disputes, médiation, témoins, délai de dispatch, reprise et obstacles OK')
}
