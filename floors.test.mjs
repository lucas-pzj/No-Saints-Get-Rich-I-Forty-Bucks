import assert from 'node:assert/strict'
import {annexes,allSpaces,homes,levels,allowedRoom,sideDoor} from './floors.mjs'
import {insideOK,pointOf,spaceOf,toDesk,roomPath} from './places.mjs'
import {shops,stores} from './shops.mjs'
import {fresh,poi,valid,buildings,dist,apply} from './game.mjs'
import {lots} from './east.mjs'
import {motion,simulate} from './motion.mjs'
import {beginRaid} from './register.mjs'
import {vehicleState,resumable,snapshot,deliverCar} from './drive.mjs'
import {bankMove,takeJob} from './economy.mjs'
import {dress} from './wardrobe.mjs'

const scene=shops(()=>({getContext:()=>({fillText(){},fillRect(){}})}))
assert.deepEqual(Object.keys(stores).sort(),Object.keys(levels).sort())
assert.equal(new Set(Object.values(levels).flat()).size,Object.keys(allSpaces).length)
assert.equal(Object.keys(annexes).length,69)
assert.equal(Object.keys(homes).length,3)
function checkRows(id,h,start,step){
 let rows=1
 for(let f=start;f<h-1;f+=step)rows++
 assert.equal(levels[id].length,rows,id)
}
for(const [,,,,h,id] of buildings)checkRows(({depot:'station',shop:'vinyl'})[id]||id,h,4.83,2.74)
for(const [,z,,,h,id] of lots){
 if(id==='fountain')continue
 const key=id==='east'?z< -10?'laundry':z>10?'photo':'arcade':({salon:'lola',auto:'dealer'})[id]||id
 checkRows(key,h,5.52,3)
}
assert(!allowedRoom('hotel','room12',true))
assert(!allowedRoom('motel','room12',false))
assert(!allowedRoom('motel','toString',true))
let routes=0
function walk(q,goal,fps,route=roomPath(q,goal)){
 const key=spaceOf(q),m=motion(q)
 assert(route.length>0,JSON.stringify([key,q.x,q.z,goal]))
 for(const p of route){
  for(let f=0;f<fps*10&&dist(q,p)>.014;f++){
   simulate(m,q,1/fps,{point:p,final:p===goal})
   assert(insideOK(q.x,q.z,key),key)
  }
  assert(dist(q,p)<.015,JSON.stringify([key,q.x,q.z,p]))
 }
 assert(dist(q,goal)<.015)
 routes++
}
for(const [store,spaces] of Object.entries(levels)){
 const s=fresh(false,1),d=vehicleState(s)
 s.x=poi[store].x;s.z=poi[store].z
 if(store==='motel')assert(apply(s,'motel'))
 for(const [index,space] of [undefined,...spaces].entries()){
  if(space){
   assert(allowedRoom(store,space,s.room))
   assert.equal(allSpaces[space].level,index-1)
   assert(!allowedRoom(store==='vinyl'?'motel':'vinyl',space,true))
  }
  const q=s.inside={home:'shop',store,space,x:0,z:2.55,angle:Math.PI,yaw:0,tilt:0,view:0}
  const id=spaceOf(q),room=annexes[id],door=sideDoor(id),focus=pointOf(q)
  if(room){
   assert(room.action&&room.title)
   for(const [l,r,t,b] of room.blocks){
    const target={x:(l+r)*.5,z:(t+b)*.5}
    assert(!insideOK(target.x,target.z,id))
    assert(!roomPath(q,target).length)
   }
  }
  for(const fps of [24,60]){
   q.x=0;q.z=2.55
   walk(q,door,fps)
   if(room){
    for(const x of [-2.84,2.84])walk(q,{x,z:-3.24},fps)
    walk(q,{x:-5.82,z:.59},fps)
   }
   walk(q,focus,fps,toDesk(q))
   if(room){
    s.explored=[id];s.devices=[id]
    assert(!beginRaid(s)&&!bankMove(s,'bank',1)&&!takeJob(s,'parts')&&!dress(s,[0,0,0])&&!deliverCar(s,d,4,0,0))
   }
   const save=JSON.parse(JSON.stringify(snapshot(s,d)))
   assert(resumable(save)&&spaceOf(save.inside)===id)
   if(room)assert(save.devices.includes(id)&&save.explored.includes(id))
   walk(q,door,fps)
   walk(q,{x:0,z:2.55},fps)
  }
  for(let view=0;view<3;view++){
   q.view=view;q.enabled=view!==2
   scene.show(id,0,view/30,view===1,q)
   assert(scene.rooms[id].visible)
   assert.equal(Object.values(scene.rooms).filter(g=>g.visible).length,1)
   assert(Object.keys(scene.rooms).length<=4)
   scene.rooms[id].updateMatrixWorld(true)
   scene.rooms[id].traverse(obj=>assert(obj.matrixWorld.elements.every(Number.isFinite)))
  }
 }
 delete s.inside
 assert(valid(s)&&dist(s,poi[store])===0)
}
console.log('26 bâtiments · 98 pièces ·',routes,'trajets à 24 et 60 i/s · étages, porte, mobilier, appareils, accès et reprise OK')
