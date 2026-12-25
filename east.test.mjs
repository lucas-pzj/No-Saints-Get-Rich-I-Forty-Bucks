import assert from 'node:assert/strict'
import {fresh,poi,valid,pass,dist,next,apply,turn,findPath} from './game.mjs'
import {roadPath,edge,stops,lots} from './east.mjs'
import {vehicleState,snapshot,resumable,advanceDrive,enter,leave,selectDoor,collision} from './drive.mjs'

const reload=v=>JSON.parse(JSON.stringify(v))
for(const act of ['carry','auto']){
 let s=fresh(false,2),d=vehicleState(s)
 assert(!apply(s,'takeRun'))
 for(const action of ['motel','phone',act,...(act==='carry'?['deliver']:[])])assert(apply(s,action))
 const pay=s.money
 for(const [id,event,expected] of [['market','takeRun','gym'],['gym','getTape','radio'],['radio','airTape',null]]){
  assert(findPath(s,poi[id]).length)
  Object.assign(s,{x:poi[id].x,z:poi[id].z})
  assert(apply(s,event));assert(!apply(s,event))
  s=reload(snapshot(s,d))
  assert(resumable(s)&&valid(s));assert.equal(next(s),expected)
  d=vehicleState(s)
 }
 assert.equal(s.money,pay+15)
 assert(!valid({...s,money:s.money+15}));assert(!valid({...s,runTape:-1}))
}
for(const [x,z] of lots)assert(!pass(x,z))
for(let a of Object.values(poi))for(let b of Object.values(stops)){
 const path=roadPath(a,b)
 assert(path.length>1&&path.at(-1)===b)
 for(let i=1;i<path.length-1;i++){
  const p=path[i-1],q=path[i]
  for(let n=0;n<40;n++)assert(edge(p.x+(q.x-p.x)*n/40,p.z+(q.z-p.z)*n/40)<.01)
 }
}
console.log('Avant le direct · deux branches, étapes sauvegardées et prime unique vérifiées.')
for(let fps of [24,60]){
 const s=fresh(),d=vehicleState(s),q=selectDoor(s,d,1)
 d.traffic=[];s.x=q.point.x;s.z=q.point.z;assert(enter(s,d,q.point))
 advanceDrive(d,s,1)
 const c=d.fleet[1]
 const via=[[-1.88,-9],[-1.88,-14],[5.7,-19.75],[46,-19.75],[52,-25],[52,-35],[58,-41],[90,-41],[96,-35],[96,-25],[102,-19.75],[136,-19.75],[142,-14],[142,33.5],[136,39.5],[102,39.5],[96,33],[96,23],[90,17],[5,17],[-1.85,11],[-1.85,0]].map(([x,z])=>({x,z}))
 let count=0,saved=false
 while(via.length&&count++<fps*105){
  const f=via[0],goal=Math.atan2(f.x-s.x,f.z-s.z),delta=turn(s.angle,goal,1)-s.angle
  const aim=dist(s,f)>16?10:5.25
  advanceDrive(d,s,1/fps,{steer:count<fps*2?0:delta*2.5-c.omega*.23,gas:aim-c.speed,brake:(c.speed-aim)*1.1})
  assert(!collision(c,d)&&!d.events.includes('bump'),JSON.stringify([s.x,s.z,f]))
  if(!saved&&s.x>128){
   const state=reload(snapshot(s,d));assert(resumable(state))
   const restore=vehicleState(state)
   assert.equal(restore.seat,1);assert(dist(restore.fleet[1],c)<.01)
   assert(leave(state,restore));advanceDrive(restore,state,2)
   assert(!restore.seat&&valid(state)&&findPath(state,poi.radio).length)
   saved=true
  }
  if(dist(s,f)<3.15)via.shift()
 }
 assert(!via.length&&saved&&d.trip>345)
 console.log(fps+' i/s · '+Math.round(d.trip)+' m de la gare à Santa Luz et retour, sans collision.')
}
