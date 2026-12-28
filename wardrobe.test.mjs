import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {fresh,valid,apply,poi} from './game.mjs'
import {snapshot,vehicleState,resumable} from './drive.mjs'
import {bankMove} from './economy.mjs'
import {racks,dress,wearing,quote,clothingCost,tailor} from './wardrobe.mjs'
const s=fresh(false,1),drive=vehicleState(s)
const walk=id=>{s.x=poi[id].x;s.z=poi[id].z}
assert(valid(s))
assert.deepEqual(wearing(s),[0,0,0])
assert(!dress(s,[1,1,1]))
walk('lola')
assert(!dress(s,[1,1,4]))
assert(!dress({...s,pursuit:{}},[1,2,3]))
assert(dress(s,[1,2,3]))
assert.equal(s.money,28)
assert.equal(quote(s,[1,2,3]),0)
assert.equal(quote(s,[2,2,3]),3)
assert(!dress(s,[2,3,1]))
assert.equal(s.money,28)
assert.equal(clothingCost(s),12)
const save=JSON.parse(JSON.stringify(snapshot(s,drive)))
assert(resumable(save)&&valid(save))
assert.deepEqual(wearing(save),[1,2,3])
assert(!valid({...save,closet:[1,1,6,11]}))
assert(!valid({...save,outfit:[1,1,1]}))
assert(!valid({...save,money:40}))
walk('cashWest')
assert(bankMove(s,'cashWest',4))
assert(dress(s,[0,0,0]))
assert(dress(s,[1,0,3]))
assert.equal(s.money,24)
assert(apply(s,'motel'))
assert(valid(s))
for(let i=0;i<64;i++){
 const a=fresh(false,1);a.x=poi.lola.x;a.z=poi.lola.z
 const outfit=[i%4,(i>>2)%4,i>>4]
 assert(dress(a,outfit)&&valid(a))
 assert.equal(quote(a,outfit),0)
}
globalThis.self=globalThis
const loader=new GLTFLoader()
loader.register(()=>({name:'noRaster',loadTexture(){return Promise.resolve(new T.Texture())}}))
const bytes=await readFile(new URL('./dist/Jayley-V8.glb',import.meta.url))
const {scene}=await loader.parseAsync(new Uint8Array(bytes).buffer,'')
const tint=tailor(scene)
for(const [k,rack] of racks.entries()){
 let mat
 scene.traverse(o=>{if(o.material?.name===rack.material)mat=o.material})
 const base=mat.color.clone()
 for(let i=1;i<=3;i++){
  const look=[0,0,0];look[k]=i;tint(look)
  assert(!mat.color.equals(base))
 }
 tint(undefined)
 assert(mat.color.equals(base))
}
console.log('Lola · 64 tenues, matières du GLB, réserve, sauvegarde et rééquipement OK')
