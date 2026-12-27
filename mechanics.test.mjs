import assert from 'node:assert/strict'
import {fresh} from './game.mjs'
import {vehicleState,advanceDrive,snapshot,resumable,rescue} from './drive.mjs'
import {damage,dent,repair,deform,impactZone} from './mechanics.mjs'
function start(mins=720){
 const s=fresh(),d=vehicleState(s),c=d.fleet[1]
 d.traffic=[];d.seat=1;s.mins=mins
 s.x=c.x=0;s.z=c.z=3;s.angle=c.angle=Math.PI
 return {s,d,c}
}
function braking(t,fps){
 const {s,d,c}=start(t)
 c.speed=14
 for(let i=0;i<fps*3&&c.speed>0;i++)advanceDrive(d,s,1/fps,{brake:1})
 assert.equal(c.speed,0)
 return d.trip
}
for(const fps of [24,60,120]){
 const dry=braking(720,fps),wet=braking(1155,fps),damp=braking(1210,fps)
 assert(wet>damp&&damp>dry&&wet>1.3*dry)
 const {s,d,c}=start()
 const other=d.fleet[2];other.x=0;other.z=-6
 c.speed=16
 for(let i=0;i<fps&&!d.events.includes('damage');i++)advanceDrive(d,s,1/fps,{})
 assert(c.dents[0]>25&&other.dents[1]>0&&d.events.includes('crash'))
 const first=damage(c)
 assert(dent(c,0,1.3)===0)
 assert(dent(c,0,14,true)<first)
 dent(c,0,18);dent(c,1,18)
 assert.equal(damage(c),100)
 advanceDrive(d,s,1,{gas:1});advanceDrive(d,s,1,{brake:1})
 assert.equal(c.speed,0)
 const save=JSON.parse(JSON.stringify(snapshot(s,d)))
 assert(resumable(save))
 const restored=vehicleState(save)
 assert.equal(damage(restored.fleet[1]),100)
 assert(rescue(restored,save))
 assert.equal(damage(restored.fleet[1]),100)
 save.pursuit={};assert(!repair(save,restored));delete save.pursuit
 const time=save.mins
 assert(repair(save,restored)&&!repair(save,restored))
 assert.equal(save.mins,time+30);assert.equal(save.money,40)
 assert.equal(damage(restored.fleet[1]),0);assert(damage(restored.fleet[2])>0)
 advanceDrive(restored,save,.5,{gas:1});assert(restored.fleet[1].speed>0)
 delete save.dents
 assert.equal(damage(vehicleState(save).fleet[1]),0)
 console.log(fps,'i/s · freinage à 50,4 km/h',dry.toFixed(2),damp.toFixed(2),wet.toFixed(2),'m · collision, panne, dépannage OK')
}
assert.equal(impactZone({x:0,z:0,angle:0},{x:2,z:0}),3)
assert(deform(.8,.6,2.4,[75,0,0,0])[2]<2.15)
assert.deepEqual(deform(.8,.6,2.4,[0,0,0,0]),[.8,.6,2.4])
{
 const {s,d,c}=start()
 d.fleet[2].x=0;d.fleet[2].z=-6
 c.dents[0]=90;c.speed=11
 advanceDrive(d,s,.6,{})
 assert(d.events.includes('broken')&&damage(c)===100)
 const z=c.z
 advanceDrive(d,s,1,{gas:1})
 assert.equal(c.z,z)
 assert.equal(c.rev,0)
}
function corner(time){
 const {s,d,c}=start(time)
 c.speed=12
 advanceDrive(d,s,.38,{steer:.64})
 return Math.abs(c.slip)
}
assert(corner(1155)>corner(720))
