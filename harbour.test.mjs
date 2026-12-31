import assert from 'node:assert/strict'
import {harbour} from './harbour.mjs'
import {motion,simulate} from './motion.mjs'
const data=harbour()
assert.deepEqual(data,harbour())
assert(data.objects.length>8000)
for(const [,color,x,y,z,w,h,d] of data.objects){
 assert([color,x,y,z,w,h,d].every(Number.isFinite))
 assert(Math.min(w,h,d)>0)
}
for(const hz of [24,60,120]){
 const s={x:0,z:8,angle:Math.PI,home:true},m=motion(s)
 for(let i=0;i<hz*14;i++)simulate(m,s,1/hz,{x:0,z:-1,run:true,quay:true})
 assert(s.z< -64&&Number.isFinite(s.angle))
}
console.log('Calderhook ·',data.objects.length,'elements, promenade at 24/60/120 fps')
