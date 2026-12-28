import assert from 'node:assert/strict'
import * as T from 'three'
import {lightMap,roomSeed,streetTint} from './citylight.mjs'
import {avenues} from './east.mjs'
import {poles} from './game.mjs'
const map=lightMap()
const {data,width,height}=map.image
assert.deepEqual(data,lightMap().image.data)
assert.equal(data.byteLength,448*256*4)
function sample(x,z){
 const k=4*(Math.floor((x+48)*2)+Math.floor((z+64)*2)*width)
 return data.slice(k,k+3)
}
for(const [x,z] of poles)assert(sample(x-Math.sign(x)*2.25,z)[0]>90)
for(const x of avenues)for(const z of [-25.6,23.1])assert(sample(x-3.56,z)[0]>90)
for(const [x,z] of [[-11,34],[12,5],[33,-2],[73,2],[128,9]])assert(Math.max(...sample(x,z))>45)
for(let i=0;i<width;i++)for(const j of [0,height-1])assert.equal(data[4*(i+width*j)+3],0)
const model=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial({emissive:0x100100}))
const color=model.material.emissive.clone(),tint=streetTint(model,map)
tint(-11,34,1)
assert(model.material.emissive.g>color.g)
tint(-11,34,0)
assert(color.equals(model.material.emissive))
tint(400,-210,1)
assert(color.equals(model.material.emissive))
const seeds=Array.from({length:36},(_,i)=>roomSeed(new T.Matrix4().makeTranslation(13,5,2*i)))
assert(seeds.every(v=>v>=0&&v<1))
assert(seeds.some(v=>v>.55)&&seeds.some(v=>v<.54))
console.log('Éclairage · trois quartiers, lampadaires, fenêtres et retour à la lumière du jour OK')
