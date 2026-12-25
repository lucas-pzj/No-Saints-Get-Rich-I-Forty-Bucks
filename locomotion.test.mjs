import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {actor} from './rig.mjs'
import {motion,jump,simulate,vaultAt,interrupt,WALK,RUN} from './motion.mjs'
import {fresh,pass,valid,benches,dist} from './game.mjs'
import {footfall} from './audio.mjs'
const near=(x,y,t=.00001)=>assert(Math.abs(x-y)<t,JSON.stringify({x,y,t}))
const base=(x=-9.65,z=36.4)=>({...fresh(),x,z})
assert(valid(base(-8.91))) // 0.3
assert(!jump(motion(fresh(true)),fresh(true)))
assert(!vaultAt(base(-9.45,29)))
const retreat=base(-9.5,26),mm=motion(retreat)
simulate(mm,retreat,1/60,{z:-1,run:true})
assert(mm.speed>0&&mm.speed<WALK)
interrupt(mm);assert.equal(mm.speed,0)
const runs=[]
for(let fps of [24,30,60,120]){
 const s=base(),m=motion(s),dt=1/fps
 let max=0,stoppedAt=0
 for(let i=0;i<5*fps;i++){
  if(i===2*fps){assert(jump(m,s));assert(!jump(m,s))}
  if(i===4*fps)stoppedAt=s.z
  simulate(m,s,dt,{z:i<4*fps?-1:0,run:i>=fps})
  if(i===fps-1)near(m.speed,WALK)
  if(i===2*fps-1)near(m.speed,RUN)
  if(m.airborne){max=Math.max(max,m.y-m.base);assert(!jump(m,s))}
  assert(valid(s))
 }
 assert(!m.airborne&&m.speed===0&&stoppedAt-s.z>.43&&stoppedAt-s.z<.68)
 assert(max>.52&&max<.56)
 const events=m.events.filter(e=>e.kind!=='step')
 assert.deepEqual(events.map(e=>e.kind),['push','land'])
 assert(m.events.filter(e=>e.kind==='step').length>=8)
 const pcm=footfall(events[1],false,44100)
 assert(pcm.every(x=>Number.isFinite(x)&&Math.abs(x)<1)&&pcm.some(x=>x>.04))
 runs.push(s)
}
for(let s of runs)assert(dist(s,runs[0])<.01)
for(let sign of [1,-1]){
 let s=base(-10,sign>0?10.7:14.5),m=motion(s)
 simulate(m,s,.22,{z:sign,run:true})
 assert(jump(m,s))
 simulate(m,s,1,{z:sign,run:true})
 near(m.y,sign>0?-.115:0);assert(!m.airborne)
}
const stopped=base(-9.3,18),car={x:-7,z:18}
simulate(motion(stopped),stopped,1.3,{x:1,run:true,cars:[car]})
assert(stopped.x<=car.x-1.238)
const wall=base()
simulate(motion(wall),wall,3,{x:-1,run:true})
assert(valid(wall)&&wall.x<=-12.5&&wall.x>=-12.7)
let clear=0,blocked=0
for(let [x,z] of benches)for(let d of [1,-1]){
 const s=Object.assign(base(x-1.2*d,z),{angle:d*Math.PI/2})
 if(!valid(s))continue
 if(!vaultAt(s)){assert(!pass(x+1.2*d,z));blocked++;continue}
 const m=motion(s);assert(jump(m,s));assert(m.vault)
 simulate(m,s,.4);assert(m.airborne);assert(!jump(m,s))
 simulate(m,s,.55);assert(!m.airborne);assert(!jump(m,s));assert(valid(s))
 near(s.x,x+d*1.2);near(s.z,z);clear++
}
assert(clear===10&&blocked===1)
console.log('Déplacement à 24, 30, 60 et 120 i/s, obstacles, 10 traversées et zone de réception obstruée vérifiés.')

// Exercise the actual GLB skin and joint transformations without a display.
globalThis.self=globalThis
const loader=new GLTFLoader()
loader.register(()=>({name:'noRaster',loadTexture(){return Promise.resolve(new T.Texture())}}))
const bytes=await readFile(new URL('./dist/Jayley-V8.glb',import.meta.url))
const glb=await loader.parseAsync(new Uint8Array(bytes).buffer,'')
const jay=actor(glb),v=new T.Vector3(),w=new T.Vector3()
const shoes=glb.scene.getObjectByName('Baskets'),denim=glb.scene.getObjectByName('Denim')
const indices=(o,h)=>{
 let result=[]
 for(let i=0;i<o.geometry.attributes.position.count;i++)if(o.geometry.attributes.position.getY(i)<h)result.push(i)
 return result
}
const soles=indices(shoes,.095),legs=indices(denim,.85)
const frame=(s,m,i)=>{
 jay.update(1/60,s,m,i/60);jay.anchor.updateMatrixWorld(true)
 for(let leg of jay.feet){
  near(leg.l,leg.a.getWorldPosition(v).distanceTo(leg.b.getWorldPosition(w)))
  near(leg.r,leg.b.getWorldPosition(v).distanceTo(leg.c.getWorldPosition(w)))
 }
}
let s=base(),m=motion(s),contacts=0,worst=0
for(let i=0;i<158;i++){
 simulate(m,s,1/60,{z:-1,run:i>78})
 frame(s,m,i)
 let low=Infinity
 for(let j=0;j<soles.length;j+=4){
  shoes.getVertexPosition(soles[j],v).applyMatrix4(shoes.matrixWorld)
  low=Math.min(low,v.y)
 }
 assert(low>-.008)
 if(jay.feet.some(l=>l.phase<m.duty)){
  worst=Math.max(worst,Math.abs(low));contacts++
 }
}
assert(contacts>100&&worst<.01,'Erreur de semelle '+worst)
let clearance=10
for(let d of [-1,1])for(let gap of [.651,1,1.18,1.66]){
 s=Object.assign(base(-8.3-d*gap,29),{angle:d*Math.PI/2})
 m=motion(s);assert(jump(m,s));assert(m.vault)
 for(let i=0;i<58;i++){
  simulate(m,s,1/60);frame(s,m,i)
  for(let [mesh,idx] of [[shoes,soles],[denim,legs]])for(let j=0;j<idx.length;j+=6){
   mesh.getVertexPosition(idx[j],v).applyMatrix4(mesh.matrixWorld)
   let dx=v.x+8.3
   if(dx>.25&&dx<.355)clearance=Math.min(clearance,v.y-1.06)
   if(Math.abs(dx)<.3)assert(v.y>.525,'Contact avec le siège')
  }
 }
}
assert(clearance>.015&&clearance<.3,'Marge du dossier '+clearance)
console.log(contacts,'appuis mesurés. Erreur maximale',Math.ceil(worst*1000),'mm. Marge minimale mesurée au-dessus du dossier',Math.floor(100*clearance),'cm.')
