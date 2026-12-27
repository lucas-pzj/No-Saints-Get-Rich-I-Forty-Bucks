import assert from 'node:assert/strict'
import {motion,simulate} from './motion.mjs'
import {fresh,poi,valid,pass,dist} from './game.mjs'
import {vehicleState,snapshot,resumable} from './drive.mjs'
import {counters,desk,shops} from './shops.mjs'
const scene=shops(()=>({getContext:()=>({fillRect(){},fillText(){}})}))
for(const store of Object.keys(counters)){
 scene.show(store)
 assert.equal(scene.root.children.filter(g=>g.visible).length,1)
 for(const fps of [24,60])for(const x of [0,-4,4]){
  const s=fresh(),d=vehicleState(s)
  s.x=poi[store].x;s.z=poi[store].z
  const room=s.inside={home:'shop',store,x,z:x?.63:2.55,angle:Math.PI,yaw:0}
  const m=motion(room)
  assert(!pass(4,2,'shop')&&!pass(0,-1.7,'shop'))
  for(let point of x?[{x:0,z:.63},desk]:[desk]){
   for(let i=0;i<fps*5&&dist(room,point)>.014;i++){
    simulate(m,room,1/fps,{point,final:point===desk})
    assert(pass(room.x,room.z,'shop'))
   }
   assert(dist(room,point)<.015)
  }
  const save=JSON.parse(JSON.stringify(snapshot(s,d)))
  assert(resumable(save)&&save.inside.store===store)
  delete save.inside
  assert(valid(save)&&dist(save,poi[store])===0)
 }
 console.log(store,'· comptoir, collisions et sauvegarde OK')
}
