import assert from 'node:assert/strict'
import {motion,simulate} from './motion.mjs'
import {levels} from './floors.mjs'
import {validStair,stairEntry,landing,stairPath,top,section,elevation,besideExit,rise} from './stairs.mjs'
import {stairwell} from './stairwell.mjs'
import {atDesk} from './register.mjs'
import {atService} from './places.mjs'

let count=0,routes=0
function go(q,n,hz){
 const m=motion(q),points=stairPath(q,n)
 assert(points.length)
 for(let i=0;points.length&&i<100*hz;i++){
  const y=m.base,point=points[0]
  simulate(m,q,1/hz,{point,x:0,z:0,final:points.length===1})
  assert(validStair(q))
  assert(Math.abs(m.y-y)<.09)
  assert(!atDesk({inside:q})&&!atService({inside:q},q.store))
  if(Math.hypot(point.x-q.x,point.z-q.z)<.015)points.shift()
 }
 assert.equal(points.length,0,JSON.stringify(q))
 assert.equal(landing(q),n);assert(besideExit(q))
 assert.equal(m.y,n*2*rise)
 routes++
}
for(const store in levels){
 const max=top(store),q=stairEntry({store})
 if(!max){assert(!validStair(q));continue}
 count++
 const model=stairwell(store,()=>({getContext:()=>({fillText(){},fillRect(){}})}))
 model.update(q,0)
 assert.equal(section(q,-1,-1.4),null)
 assert.equal(section(q,-1,0),null)
 assert.equal(section(q,-5,2),null)
 assert(!validStair({...q,flight:99}))
 assert(!validStair({...q,space:'room12'}))
 for(const hz of [24,60]){
  for(let n=1;n<=max;n++)go(q,n,hz)
  assert.equal(section(q,-1,1.4),null)
  go(q,0,hz)
  for(let i=0;i<max*2;i++){
   const pos={...q,flight:i+.5,x:.08,z:i%2?-1.35:1.35}
   model.update(pos,elevation(pos))
   const restored=JSON.parse(JSON.stringify(pos))
   assert.equal(motion(restored).y,elevation(pos))
   assert.equal(section(pos,.1,0),null)
   go(restored,max,hz);go(pos,0,hz)
  }
 }
 model.dispose()
}
assert.equal(count,19)
console.log(count,'stairwells,',routes,'routes including reverse, resume and landings')
