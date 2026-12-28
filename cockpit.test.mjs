import assert from 'node:assert/strict'
import * as T from 'three'
import {fresh} from './game.mjs'
import {snapshot,vehicleState,resumable} from './drive.mjs'
import {cockpit,nextCamera,readDials,gaugeAngle} from './cockpit.mjs'

const s=fresh(false,1),drive=vehicleState(s)
const group=(parent,x=0,y=0,z=0)=>{
 const o=new T.Group()
 parent.add(o);o.position.set(x,y,z);return o
}
const noop=()=>{}
const cabin=cockpit({group,bar:noop,box:noop,bake:noop,add:noop,texture:()=>new T.Texture()})
assert.deepEqual([0,1,2].map(nextCamera),[1,2,0])
for(const c of drive.fleet.slice(1)){
 drive.seat=c.id;drive.view=2
 s.x=c.x;s.z=c.z
 const data=JSON.parse(JSON.stringify(snapshot(s,drive)))
 assert(resumable(data))
 assert.equal(vehicleState(data).view,2)
 assert.equal(vehicleState({...data,viewCar:1}).view,1)
 assert.equal(vehicleState({...data,viewCar:37}).view,0)
 const car={body:new T.Group(),front:.262,roof:1.381}
 Object.assign(c,{speed:10,rev:4000,steer:.22})
 drive.clock=.4
 cabin.update(car,drive,{rain:1})
 assert.equal(cabin.rig.parent,car.body)
 assert(cabin.blades.every(b=>b.rotation.z>1))
 assert(cabin.rim.rotation.z<0)
 const [speed,rpm]=readDials(c)
 assert.equal(speed,gaugeAngle(.3))
 assert.equal(rpm,gaugeAngle(.5))
 assert.equal(readDials({...c,speed:-10})[0],speed)
 assert.equal(readDials({...c,dents:[100,0,0,0]})[1],gaugeAngle(0))
 assert.equal(cabin.needles[0].rotation.z,speed)
 drive.view=1
 cabin.update(car,drive,{rain:0})
 assert(cabin.blades.every(b=>b.rotation.z<.05))
 assert(!cabin.needles[0].visible)
 cabin.update(null,drive)
 assert(!cabin.rig.parent)
}
console.log('Vue conducteur · 8 voitures, sauvegarde, volant, compteurs et pluie OK')
