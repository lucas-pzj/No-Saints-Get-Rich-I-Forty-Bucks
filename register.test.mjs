import assert from 'node:assert/strict'
import {fresh,poi,valid} from './game.mjs'
import {vehicleState,advanceDrive,snapshot,resumable} from './drive.mjs'
import {alarm,patrol,restore} from './patrol.mjs'
import {beginRaid,emptyFor,tills,pending,proceeds} from './register.mjs'
import {takeJob} from './economy.mjs'
for(const [store,till] of Object.entries(tills))for(const fps of [24,60])for(const result of ['caught','escape','abort']){
 let s=fresh(false,1)
 assert(takeJob(s,'parts'))
 const point=poi[store]
 const d=vehicleState(s)
 function enter(){
  s.x=point.x;s.z=point.z
  s.inside={home:'shop',store,x:0,z:-.85,angle:Math.PI,yaw:0}
 }
 function reload(){
  const data=JSON.parse(JSON.stringify(snapshot(s,d)))
  assert(resumable(data)&&valid(data))
  s=data;restore(s)
 }
 enter()
 s.inside.z=2
 assert(!beginRaid(s))
 s.inside.z=-.85
 assert(beginRaid(s))
 assert(!beginRaid(s))
 s.inside.raid=till.seconds*.6
 reload()
 assert(!valid({...s,inside:{...s.inside,raid:100}}))
 if(result!=='abort')s.inside.raid=till.seconds
 assert(alarm(s,d))
 assert(!alarm(s,d))
 assert.equal(s.money,40)
 assert.equal(pending(s),result==='abort'?0:till.cash)
 assert.equal(s.pursuit.level,result==='abort'?1:2)
 reload()
 assert(!valid({...s,money:41}))
 assert(!valid({...s,pursuit:{...s.pursuit,loot:'unknown'}}))
 if(result!=='caught'){s.x=119;s.z=22.8}
 let outcome
 for(let n=0;n<fps*25&&!outcome;n++){
  advanceDrive(d,s,1/fps)
  outcome=patrol(s,d,1/fps)
  if(n===fps)reload()
 }
 assert.equal(outcome,result==='caught'?'caught':'escape')
 assert.equal(proceeds(s),result==='escape'?till.cash:0)
 assert.equal(s.money,40+proceeds(s))
 assert.equal(s.shift.id,'parts')
 assert.equal(pending(s),0)
 patrol(s,d,1/fps)
 reload()
 enter()
 assert(emptyFor(s,store)>0)
 assert(!beginRaid(s))
 s.mins+=181
 assert(beginRaid(s))
 assert(valid(s))
}
console.log('3 caisses · 24 et 60 i/s · abandon, fuite, arrestation, sauvegarde et réouverture OK')
