import assert from 'node:assert/strict'
import * as g from './game.mjs'
import {motion,simulate,interrupt} from './motion.mjs'
import {script} from './house.mjs'
let total=0
function go(s,b){
 let path=g.findPath(s,b,s.home)
 assert(path.length>0,JSON.stringify([s.x,s.z,b]))
 const state={...g.fresh(),...s},m=motion(state)
 for(let [index,q] of path.entries()){
  let watchdog=2400
  while(g.dist(state,q)>.00001&&watchdog-->0){
   simulate(m,state,1/30,{point:q,final:index===path.length-1})
   assert(g.pass(state.x,state.z,s.home),'Sortie du trajet '+JSON.stringify([q,state]))
  }
  assert(watchdog>0,'Guidage bloqué '+JSON.stringify([q,state]))
  let n=Math.ceil(g.dist(s,q)/.041)
  let p={x:s.x,z:s.z}
  for(let i=1;i<=n;i++){
   let x=g.ease(p.x,q.x,i/n),z=g.ease(p.z,q.z,i/n)
   assert(g.pass(x,z,s.home),JSON.stringify([p,q,x,z]))
  }
  s.x=q.x;s.z=q.z
 }
 interrupt(m);assert.equal(m.speed,0);assert(g.dist(state,s)<.00001)
 total++
}
for(let c=0;c<3;c++){
 let s=g.fresh(true)
 assert(g.valid(s))
 for(let i=0;i<5;i++){
  s.step=i
  go(s,g.morning[i])
  assert(g.valid(s))
  assert(script(i,c).every(a=>a[1]&&!a[1].includes('export const')))
  if(i===3)s.choice=c
 }
 for(let work of ['auto','carry'])for(let opt of [0,1]){
  let s=g.fresh(false,c)
  assert(g.valid(s))
  assert(!g.apply(s,'phone'))
  if(opt)for(let k of ['diner','station']){go(s,g.poi[k]);assert(g.apply(s,k));assert(!g.apply(s,k))}
  for(let id of ['motel','phone','vinyl']){
   assert.equal(g.next(s),id)
   go(s,g.poi[id])
   let event=id==='vinyl'?work:id
   assert(g.apply(s,event));assert(!g.apply(s,event))
   assert(g.valid(JSON.parse(JSON.stringify(s))))
  }
  if(work==='carry'){assert.equal(g.next(s),'motel');go(s,g.poi.motel);assert(g.apply(s,'deliver'));assert(!g.apply(s,'deliver'))}
  assert.equal(g.next(s),null)
  assert.equal(s.money,(opt?0:16)+(work==='carry'?12:8))
  assert(g.valid(s));assert.equal(s.choice,c)
 }
}
for(let a of Object.values(g.poi))for(let b of Object.values(g.poi))if(a!==b)go({...a},b)
console.log(total,'trajets vérifiés. Trois branches, deux services, comptabilité et sauvegardes OK.')
