import assert from 'node:assert/strict'
import {fresh,poi,valid,pass,dist,apply,buildings} from './game.mjs'
import {lots} from './east.mjs'
import {pads,transfer} from './island.mjs'
import {motion,simulate} from './motion.mjs'
import {vehicleState,snapshot,resumable,deliverCar} from './drive.mjs'
import {atDesk} from './register.mjs'
import {dress} from './wardrobe.mjs'
import {takeJob,progress,bankMove} from './economy.mjs'
import {stores,shops} from './shops.mjs'
import {insideOK,desk,spaceOf,toDesk,upstairs,isUpstairs,roomNames,limits,classic} from './places.mjs'

const addresses=Object.keys(stores),scene=shops(()=>({getContext:()=>({fillRect(){},fillText(){}})}))
const blocks=[...buildings,...lots.filter(b=>b[5]!=='fountain'),...pads]
assert.equal(addresses.length,blocks.length)
for(const [x,z,w,d] of blocks){
 const doors=addresses.filter(id=>{
  const p=poi[id]
  return Math.hypot(Math.max(0,Math.abs(p.x-x)-w/2),Math.max(0,Math.abs(p.z-z)-d/2))<2.1
 })
 assert.equal(doors.length,1,JSON.stringify([x,z,doors]))
}
function enter(s,store,space){
 const p=poi[store]
 assert(pass(p.x,p.z),store)
 s.x=p.x;s.z=p.z
 s.inside={home:'shop',store,space,x:0,z:2.55,angle:Math.PI,yaw:0,view:0,tilt:0}
 return s.inside
}
let paths=0
for(const store of addresses)for(const space of [undefined,upstairs[store]].filter((v,i)=>!i||v)){
 const s=fresh(false,1),d=vehicleState(s)
 if(space==='room12')assert(apply(s,'motel'))
 const q=enter(s,store,space),id=spaceOf(q)
 assert(!space||isUpstairs(q,s.room))
 assert(insideOK(q.x,q.z,id))
 assert(!insideOK(0,-1.7,id)&&!insideOK(7,.5,id))
 for(let view=0;view<3;view++){
  scene.show(id,0,20,view===1)
  assert(scene.rooms[id].visible)
  assert.equal(Object.values(scene.rooms).filter(g=>g.visible).length,1)
  assert(Object.keys(scene.rooms).length<=4)
  assert(scene.rooms[id].children.length>6)
 }
 const {front,rear}=limits(id)
 for(const fps of [24,60])for(const a of [-1,1]){
  const starts=[[0,2.55],[a*4.86,.63]]
  if(!classic(id))starts.push([a*(front-.02),3.75],[a*(rear-.02),-1],[a*5.98,1.31],[a*5.98,-.02])
  for(const [x,z] of starts){
   q.x=x;q.z=z
   const m=motion(q)
   for(let point of toDesk(q)){
    for(let i=0;i<fps*6&&dist(q,point)>.014;i++){
     simulate(m,q,1/fps,{point,final:point===desk})
     assert(insideOK(q.x,q.z,id),id+' clipped furniture')
    }
    assert(dist(q,point)<.015,JSON.stringify([id,x,z,q,point]))
   }
   assert(dist(q,desk)<.015)
   paths++
  }
 }
 if(space)assert(!atDesk(s))
 const save=JSON.parse(JSON.stringify(snapshot(s,d)))
 assert(resumable(save)&&spaceOf(save.inside)===id)
 delete save.inside
 assert(valid(save)&&dist(save,poi[store])===0)
}
scene.show(undefined)
assert.equal(scene.root.children.filter(g=>g.visible).length,0)
assert(!isUpstairs({store:'motel',space:'room12'},false))
assert(!isUpstairs({store:'dealer',space:'room12'},true))
const s=fresh(false,1),d=vehicleState(s)
const at=id=>Object.assign(enter(s,id),desk)
enter(s,'bank')
assert(!bankMove(s,'bank',2))
at('bank')
assert(!bankMove(s,'cashEast',1)&&bankMove(s,'bank',4)&&bankMove(s,'bank',-4))
at('lola')
assert(dress(s,[1,0,0]))
at('laundry')
assert(!dress(s,[2,0,0])&&dress(s,[0,0,0]))
assert(!takeJob(s,'parts'))
at('post')
assert(takeJob(s,'parts'))
at('dealer')
assert(progress(s,poi,s.shift)&&deliverCar(s,d,4,1,2))
at('port')
assert(progress(s,poi,s.shift)&&!s.shift)
assert(apply(s,'station')&&transfer(s,d,poi.port,poi.station))
delete s.inside
assert(valid(s)&&dist(s,poi.station)===0)
console.log(addresses.length,'entrées et',Object.keys(roomNames).length,'logements,',paths,'trajets intérieurs, vues, clé, compte, vêtements, livraison et car vérifiés.')

// A tap on the floor can select the opposite aisle, even in a narrow auditorium.
const {roomPath}=await import('./places.mjs')
for(const id of [...addresses,...Object.keys(roomNames)]){
 const q={home:'shop',store:id,x:4.7,z:.64,angle:0,yaw:0}
 const m=motion(q)
 for(const target of [{x:-4.7,z:.6},{x:0,z:2.55},{x:2.9,z:.61},desk]){
  for(const point of roomPath(q,target)){
   for(let i=0;i<360&&dist(q,point)>.014;i++){
    simulate(m,q,1/30,{point,final:true})
    assert(insideOK(q.x,q.z,id))
   }
  }
  assert(dist(q,target)<.015,id)
 }
 assert.equal(roomPath(q,{x:8,z:0}).length,0)
}
console.log('Déplacement par toucher du sol dans les 29 pièces OK.')
