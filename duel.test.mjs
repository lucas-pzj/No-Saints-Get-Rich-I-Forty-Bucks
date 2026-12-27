import assert from 'node:assert/strict'
import {challenge,moveDuel,bystander,clear} from './duel.mjs'
import {fresh,pass,valid,dist,apply} from './game.mjs'
import {vehicleState,resumable,snapshot} from './drive.mjs'
import {motion} from './motion.mjs'
import {record,input,warning} from './boxing.mjs'
assert(!clear({x:-10,z:-1.6},{x:-16,z:-1.6}))
for(const fps of [24,30,60,120]){
 const s=fresh(false,1)
 for(const action of ['motel','phone','carry'])assert(apply(s,action))
 s.x=8;s.z=0
 let m=motion(s)
 const w={index:1,g:{position:{x:8,z:-2.1}}}
 let b=challenge(s,w,'Luz')
 const run=(seconds,x=0,z=0)=>{for(let i=0;i<fps*seconds&&!b.end;i++){
   moveDuel(b,s,m,1/fps,x,z)
   assert(pass(s.x,s.z)&&pass(b.rival.x,b.rival.z)&&b.range>=.67)
 }}
 input(b,'jab');run(.32)
 assert(b.foe===100&&!b.combo)
 const other={x:8,z:1,index:2}
 assert(bystander(other,s,b,.1)&&other.z>1)
 run(.87)
 assert(b.range<=1.2)
 input(b,'guard');run(.8);assert(b.avoided===1&&b.hp===100);input(b,'release')
 for(let i=0;i<fps*46&&!b.end;i++){
  if(warning(b))input(b,'guard')
  else{input(b,'release');if(b.counter||b.next-b.time>.85)input(b,b.combo===2?'hook':'jab')}
  run(1/fps)
 }
 assert(b.end.startsWith('Victoire'))
 record(s,b);record(s,b)
 const save=JSON.parse(JSON.stringify(snapshot(s,vehicleState(s))))
 assert(valid(save)&&resumable(save)&&save.duels===1&&save.duelWins===1&&!save.fights&&save.job==='carry')
 b=challenge(s,w,'Luz');run(10,0,-1)
 assert.equal(b.end,'Duel interrompu')
 record(s,b);assert.equal(s.duels,1)
 console.log(fps,'i/s · distance, garde, poursuite, interruption et sauvegarde OK')
}
