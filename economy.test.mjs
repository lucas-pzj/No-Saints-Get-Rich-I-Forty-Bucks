import assert from 'node:assert/strict'
import {fresh,poi,valid,apply,next} from './game.mjs'
import {vehicleState,resumable,snapshot,deliverCar} from './drive.mjs'
import {takeJob,progress,baggage,bankMove,earnings,workTarget} from './economy.mjs'
let s=fresh(false,1)
const d=vehicleState(s)
function walk(id){s.x=poi[id].x;s.z=poi[id].z}
function reload(){
 s=JSON.parse(JSON.stringify(snapshot(s,d)))
 assert(resumable(s)&&valid(s))
}
reload()
assert(!bankMove(s,'cashWest',5))
walk('cashWest')
for(const n of [17,1.5,NaN,-1,0])assert(!bankMove(s,'cashWest',n))
assert(bankMove(s,'cashWest',16))
assert.equal(s.money,24)
assert(!apply(s,'diner'))
assert(!valid({...s,bank:20}))
reload()
walk('cashEast')
assert(!bankMove(s,'cashEast',-17))
assert(bankMove(s,'cashEast',-5))
assert.equal(s.money,29)
assert.equal(s.bank,11)
assert(!takeJob({...s,pursuit:{}},'bags'))
assert(!takeJob(s,'unknown'))
for(const id of ['bags','meals','parts','bags','meals','parts']){
 assert(takeJob(s,id))
 assert(!takeJob(s,'parts'))
 assert(!progress(s,poi,s.shift))
 while(s.shift){
  assert.equal(next(s),workTarget(s))
  walk(next(s))
  reload()
  const step=s.shift
  let answer
  if(id==='bags'){
   const {city,board}=baggage(s)
   answer=1+board.indexOf(city)
   assert(!progress(s,poi,step,answer%3+1))
  }
  assert(progress(s,poi,step,answer))
  assert(!progress(s,poi,step,answer))
  reload()
 }
 assert.equal(next(s),'motel')
}
assert.equal(earnings(s),56)
assert.equal(s.money,85)
assert.equal(s.statement.length,6)
assert(!valid({...s,shift:{id:'meals',index:3}}))
assert(!valid({...s,completed:{bags:30}}))
walk('dealer')
assert(deliverCar(s,d,4,1,2))
reload()
walk('motel')
assert(apply(s,'motel'))
assert.equal(next(s),'phone')
walk('cashEast')
assert(bankMove(s,'cashEast',s.money))
assert.equal(s.bank,62)
reload()
assert(takeJob(s,'parts'))
delete s.shift
assert.equal(next(s),'phone')
console.log('Services, distributeurs, reprise et achat de véhicule OK')
