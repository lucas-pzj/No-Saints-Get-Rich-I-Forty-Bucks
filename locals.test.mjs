import assert from 'node:assert/strict'
import {apply,fresh,valid,poi,next} from './game.mjs'
import {locals,localInfo,closestLocal} from './locals.mjs'
import {vehicleState,resumable,snapshot} from './drive.mjs'
for(let index=0;index<locals.length;index++){
 const w={index,g:{visible:true,position:{x:1,z:0}}}
 assert(poi[localInfo(w,{}).id])
 assert.notEqual(localInfo(w,{}).text,localInfo(w,{met:1<<index}).text)
 assert.equal(closestLocal([w],{x:0,z:0}),w)
 assert(!closestLocal([w],{x:4,z:0}))
}
for(const end of ['gift','paid'])for(const work of ['auto','carry']){
 let s=fresh(false,1)
 assert(!apply(s,'film'))
 for(let action of ['motel','phone',work,...(work==='carry'?['deliver']:[]),'takeRun','getTape','airTape','film','collect',end]){
  let cash=s.money
  assert(apply(s,action),action)
  assert(valid(s))
  if(action==='film')assert.equal(next(s),'station')
  if(action==='collect')assert.equal(next(s),'pier')
  if(action===end)assert.equal(s.money,cash+(end==='paid'?5:0))
  s=JSON.parse(JSON.stringify(snapshot(s,vehicleState(s))))
  assert(resumable(s))
 }
 assert(!next(s))
 for(let a of ['film','collect','paid','gift'])assert(!apply(s,a))
}
console.log('15 rencontres, deux fins, sauvegardes et paiement unique OK')
