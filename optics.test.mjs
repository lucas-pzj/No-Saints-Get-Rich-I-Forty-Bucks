import assert from 'node:assert/strict'
import * as T from 'three'
import {shops,stores} from './shops.mjs'
import {allSpaces} from './floors.mjs'
import {optics,promenade} from './optics.mjs'
import {surfaces} from './surfaces.mjs'
import {climate} from './weather.mjs'
const scene=new T.Scene(),camera=new T.PerspectiveCamera()
const change=promenade(scene)
assert.equal(scene.children.length,3)
assert.ok(scene.children.every(m=>m.isInstancedMesh))
change(climate(720));assert.equal(scene.children[2].visible,false)
change(climate(1340));assert.equal(scene.children[2].visible,true)
const rooms=shops(()=>({getContext:()=>({fillText(){},fillRect(){}})}))
const ids=[...Object.keys(stores),...Object.keys(allSpaces)]
for(const id of ids){
 rooms.show(id)
 const {base,floorMesh}=rooms.rooms[id].userData
 assert.ok(base&&base!==floorMesh,id)
 assert.ok(floorMesh.isInstancedMesh&&floorMesh.count>1,id)
 assert.ok(floorMesh.material.bumpMap&&floorMesh.material.roughnessMap,id)
}
const previous={},targets=[]
let current=previous
const r={getDrawingBufferSize:s=>s.set(801,500),getRenderTarget:()=>current,setRenderTarget:t=>current=t,
 shadowMap:{autoUpdate:true},render:()=>targets.push(current)}
const draw=optics(r,true)
draw(scene,camera,climate(1155))
assert.deepEqual(targets.map(t=>t.width),[801,200,undefined])
assert.equal(current,previous)
r.render=()=>{throw Error('interrupted')}
assert.throws(()=>draw(scene,camera,null),/interrupted/)
assert.equal(current,previous)
const mirror=surfaces(true)
assert.throws(()=>mirror.reflect(r,scene,camera,scene.children,'test'),/interrupted/)
assert.equal(current,previous)
assert.equal(r.shadowMap.autoUpdate,true)
assert.ok(scene.children.every(o=>o.visible))
console.log('Optics OK ·',ids.length,'floors, instancing, bloom and state restoration')
