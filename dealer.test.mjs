import assert from 'node:assert/strict'
import {fresh,poi,valid,apply,dist} from './game.mjs'
import {selectDoor,vehicleState,snapshot,resumable,deliverCar,enter,advanceDrive,leave,collision} from './drive.mjs'
import {owns,available,spent,inventory} from './ownership.mjs'
const s=fresh(false,1),d=vehicleState(s)
assert(!deliverCar(s,d,4,0,1))
s.x=poi.dealer.x;s.z=poi.dealer.z
assert.equal(available(s),16)
assert(!deliverCar(s,d,6,0,0))
assert(!deliverCar(s,d,4,99,1))
assert(deliverCar(s,d,4,1,2))
assert.equal(s.money,30)
assert(owns(s,4)&&valid(s))
d.fleet[4].dents[0]=32
assert(deliverCar(s,d,4,3,4))
assert.equal(d.fleet[4].dents[0],32);assert.equal(s.money,30)
assert(!deliverCar(s,d,2,2,3))
for(const action of ['motel','phone','carry','deliver','takeRun','getTape','airTape'])assert(apply(s,action))
for(const id of [2,6])assert(deliverCar(s,d,id,5,0))
assert(valid(s)&&s.money===1&&spent(s)===42)
assert(!valid({...s,garage:s.garage.concat(s.garage[0])}))
const save=JSON.parse(JSON.stringify(snapshot(s,d)))
assert(resumable(save)&&valid(save))
for(const id of inventory){
 const q={...save},v=vehicleState(q),car=v.fleet[id]
 assert(owns(q,id)&&!collision(car,v)&&dist(car,poi.dealer)<24)
 assert.deepEqual(car.finish,s.garage.find(a=>a.id===id))
 const door=selectDoor(q,v,id)
 assert(door);q.x=door.point.x;q.z=door.point.z
 assert(enter(q,v,door.point));advanceDrive(v,q,1)
 assert.equal(v.seat,id)
 assert(!deliverCar(q,v,id,5,4))
 assert(leave(q,v));advanceDrive(v,q,1)
 assert(valid(q)&&snapshot(q,v))
}
const full=fresh(),v=vehicleState(full)
full.x=128;full.z=9.55
for(const [i,z] of [6,-1,-8].entries())Object.assign(v.fleet[i+1],{x:138.8,z})
assert(!deliverCar(full,v,4,0,0)&&full.money===40&&!full.garage)
console.log('Calle 8 · budget motel, achat, garage complet, peinture, dégâts, livraison et reprise OK')
const early=fresh(),cars=vehicleState(early)
early.x=128;early.z=9.55
assert(deliverCar(early,cars,2,1,1))
assert(!apply(early,'station')&&!apply(early,'diner'))
assert(valid(early)&&apply(early,'motel')&&valid(early))
assert(early.money===2)
