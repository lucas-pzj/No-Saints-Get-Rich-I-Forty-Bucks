import assert from 'node:assert/strict'
import * as T from 'three'
import {climate,lighting,shower,nextTime,clockRate} from './weather.mjs'
import {fresh} from './game.mjs'
import {vehicleState,resumable,snapshot} from './drive.mjs'
const s=fresh(),d=vehicleState(s)
const sun=new T.DirectionalLight(),ambient=new T.HemisphereLight(),fog=new T.FogExp2(),camera=new T.PerspectiveCamera()
assert.equal(1440/clockRate,1440)
assert.equal(climate(s.mins).label,'Crépuscule')
assert.equal(nextTime(s.mins,'rain'),1155)
assert.equal(nextTime(1320,365),1805)
for(let t=0;t<2880;t++){
 const w=climate(t)
 assert.deepEqual(w,climate(t+1440))
 for(const k of ['daylight','noon','wet','cloud','rain','lamps'])assert(w[k]>=0&&w[k]<=1)
 assert(climate(nextTime(t,'rain')).rain===1)
 assert(Math.abs(lighting(sun,ambient,fog,w).length()-1)<1e-6)
 assert(sun.intensity>0&&ambient.intensity>0)
}
for(const mobile of [false,true]){
 const rain=shower(mobile)
 for(const time of [365,720,1112,1155,1340,1441]){
  s.mins=time
  const w=climate(time),save=JSON.parse(JSON.stringify(snapshot(s,d)))
  assert(resumable(save));assert.deepEqual(climate(save.mins),w)
  rain.update(camera,4,w)
  assert.equal(rain.lines.visible,w.rain>.01)
  if(w.rain)assert(rain.lines.geometry.drawRange.count>0)
 }
 rain.update(camera,5,null);assert(!rain.lines.visible)
}
assert(climate(1200).wet>0&&climate(1200).rain===0)
assert(climate(1340).lamps>climate(720).lamps)
console.log('Deux cycles, averse, séchage, reprise, éclairage et pluie mobile OK')
