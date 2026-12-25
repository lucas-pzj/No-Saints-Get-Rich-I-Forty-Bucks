import assert from 'node:assert/strict'
import {fresh,pass,valid,dist,turn,poi,findPath,apply,parked} from './game.mjs'
import {motion,simulate} from './motion.mjs'
import {vehicleState,enter,leave,selectDoor,advanceDrive,collision,resumable,snapshot,kmh,rescue,clearFootprints,overlaps} from './drive.mjs'

const start=(id=1)=>{
 const s=fresh(),d=vehicleState(s),q=selectDoor(s,d,id)
 assert(q&&q.path.length&&q.car.id===id)
 s.x=q.point.x;s.z=q.point.z
 assert(enter(s,d,q.point));assert(!snapshot(s,d));assert(!enter(s,d,q.point))
 advanceDrive(d,s,1);assert.equal(d.seat,id);assert(!d.door)
 return {s,d,c:d.fleet[id]}
}
const clone=s=>JSON.parse(JSON.stringify(s))
for(let id=1;id<=8;id++){
 const {s,d,c}=start(id)
 assert(!collision(c,d))
 const copy=clone(snapshot(s,d))
 assert(resumable(copy))
 const load=vehicleState(copy)
 assert.equal(load.seat,id)
 assert.equal(copy.money,40);assert(dist(copy,c)<.00001)
 assert(leave(copy,load))
 advanceDrive(load,copy,1)
 assert.equal(load.seat,0);assert(pass(copy.x,copy.z))
 assert(valid(copy));assert(selectDoor(copy,load,id))
}
console.log('Entrée, sauvegarde, reprise et sortie vérifiées pour les huit voitures.')
for(const sign of [-1,1]){
 const {s,d,c}=start()
 d.traffic=[] // Dedicated loop check without traffic. Dynamic collisions checked separately.
 const via=[[-1.88,-9],[-1.88,-14],[sign*5.7,-19.75],[sign*14,-19.75],[sign*21.62,-19.75],[sign*26.32,-15],[sign*27.18,-8],[sign*27.18,7],[sign*27.18,11.38],[sign*22.1,17],[sign*11,17],[sign*5.3,17],[-1.85,12],[-1.85,0]].map(([x,z])=>({x,z}))
 let count=0
 while(via.length&&count++<850){
  const f=via[0],goal=Math.atan2(f.x-s.x,f.z-s.z),delta=turn(s.angle,goal,1)-s.angle
  const aim=via.length>=14?10:via.length===11||via.length===7?8:5.4
  advanceDrive(d,s,1/24,{steer:count<55?0:delta*2.5-c.omega*.23,gas:aim-c.speed,brake:(c.speed-aim)*1.1})
  assert(!collision(c,d))
  if(dist(s,f)<3.16)via.shift()
 }
 assert(!via.length&&!d.events.includes('bump')&&d.trip>105)
 assert(leave(s,d));assert(d.leaving);advanceDrive(d,s,3)
 assert(!d.seat&&valid(s))
 const save=clone(snapshot(s,d)),loaded=vehicleState(save)
 assert(dist(c,loaded.fleet[1])<.001&&dist(c,{x:parked[1][0],z:parked[1][1]})<.001)
 assert(findPath(save,poi.motel).length>0)
 console.log('Boucle',sign===1?'est':'ouest',Math.round(d.trip),'m, retour à pied et stationnement OK.')
}
let Z=[]
for(let fps of [24,30,60,120]){
 const {s,d,c}=start()
 for(let n=0;n<fps*3;n++)advanceDrive(d,s,1/fps,{gas:1})
 Z.push(c.z)
 assert(kmh(c)>40&&c.gear>=2&&Math.abs(c.x+1.93)<.23)
 const v=c.speed
 advanceDrive(d,s,.31,{steer:.82,hand:true})
 assert(c.speed<v&&c.slide>.06&&c.brake)
 advanceDrive(d,s,2,{hand:true});assert.equal(c.speed,0)
 advanceDrive(d,s,.23,{brake:1});assert.equal(c.speed,0)
 advanceDrive(d,s,.5,{brake:1});assert(c.speed<0&&c.gear===-1)
 assert(rescue(d,s));assert(!collision(c,d))
}
assert(Math.max(...Z)-Math.min(...Z)<.01)
{
 const {s,d,c}=start()
 d.traffic=[];c.assist=0
 advanceDrive(d,s,5,{gas:1})
 assert(d.events.includes('bump')&&!collision(c,d)&&c.speed<.1&&c.z>12.48)
 advanceDrive(d,s,1.3,{brake:1});assert(c.speed<0)
}
{
 const {s,d,c}=start()
 d.traffic=[{x:c.x,z:c.z-10,angle:0,dir:1,v:0,cruise:0}]
 c.assist=0;advanceDrive(d,s,4,{gas:1})
 assert(!overlaps(c,d.traffic[0])&&d.events.includes('bump'))
}
{
 const {s,d,c}=start()
 d.traffic=[]
 c.x=-.8;c.z=2;c.angle=.735
 advanceDrive(d,s,.05)
 assert(leave(s,d));advanceDrive(d,s,1)
 assert(valid(s)&&pass(s.x,s.z))
}
{
 const s=fresh(false,1)
 s.x=-8.91;assert(resumable(s));const d=vehicleState(s)
 assert(apply(s,'motel'));assert(apply(s,'phone'));assert(apply(s,'carry'))
 const q=selectDoor(s,d)
 const m=motion(s)
 for(const point of q.path){
  let frames=0
  while(dist(s,point)>.00001&&frames++<1300)simulate(m,s,1/30,{point,final:point===q.point})
  assert(frames<1300)
 }
 assert(enter(s,d,q.point));advanceDrive(d,s,2,{gas:1})
 const p=clone(snapshot(s,d)),state=vehicleState(p)
 assert.equal(p.money,16);assert.equal(p.job,'carry');assert.equal(p.choice,1)
 assert(leave(p,state));advanceDrive(state,p,2)
 assert(findPath(p,poi.motel).length>0&&valid(p));assert(apply(p,'deliver'));assert.equal(p.money,28)
}
clearFootprints()
console.log('Accélération, frein à main, marche arrière, collisions, sauvegarde V0.4 et colis OK.')
