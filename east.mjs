// East Miraluz. Coordinates in metres, north along -Z.
import {rim,travelPath,region} from './island.mjs'
export const east=158
export const avenues=[52,96,142]
export const cross=[[-41,4],[-19.75,4.25],[17,4.5],[39.5,4]]
// Each lot is also used by the on-foot, vehicle, map and camera systems.
export const lots=[
 [38,-35,11,18,14,'hotel'],[39,-2,10,19,9,'salon'],[38,34,11,19,10,'cafe'],
 [66,-30.5,13,9,10,'florist'],[82,-30.5,14,9,17,'suites'],
 [73,7,23,7,5.5,'market'],[73,-6,5.4,5.4,2.4,'fountain'],
 [66,28.5,12,10,8,'bakery'],[82,28.5,13,10,13,'post'],
 [119,-30.5,27,9.5,7,'gym'],
 [111,-1.5,13,19,22,'bank'],[128,-1.5,12,19,10,'auto'],
 [119,29,28,10,12,'radio'],
 [153,-30,7,22,15,'east'],[153,-1,7,17,19,'east'],[153,30,7,24,11,'east']
]
export const fixtures=[
 ...avenues.flatMap(x=>[-25.6,23.1].map(z=>[x-6.2,z,.17,.17,6,'lamp'])),
 ...[-1,1].flatMap(k=>[[73+k*5.87,3.01,9.32,1.08,1.25,'fruit'],[119+k*5.7,-25.1,.56,.56,2.1,'bag']])
]
export const trees=[36,44,60,86,104,135,148].flatMap(x=>[-13.65,10.96].map(z=>[x,z]))
export const district=(x,z)=>z< -48?region(x,z):x<32?'Front de mer':x<96?'Las Flores':'Santa Luz'
export const stops={
 dealer:{x:128,z:9.55,name:'Calle 8 Motor',short:'Garage',icon:'8',task:'Rejoindre la concession',act:'Voir les voitures',face:Math.PI},
 market:{x:73,z:1.55,name:'Marché Las Flores',short:'Marché',icon:'F',task:'Retrouver Rosa au marché',act:'Parler à Rosa',face:0},
 gym:{x:119,z:-24.5,name:'Boxe Santa Luz',short:'Boxe',icon:'G',task:'Récupérer la cassette',act:'Voir le coach',face:Math.PI},
 radio:{x:119,z:22.8,name:'Radio Sol 97.7',short:'Radio',icon:'S',task:'Livrer la cassette à Radio Sol',act:'Sonner au studio',face:0}
}
export function edge(x,z){
 if(z< -48)return rim(x,z)
 let d=Math.min(Math.abs(x)-6,Math.abs(z-17)-4.5,Math.abs(z+19.75)-4.25,
 Math.max(Math.abs(Math.abs(x)-27.18)-2.11,-19.75-z,z-17))
 if(x<44)return d
 return Math.min(d,Math.abs(x-52)-5,Math.abs(x-96)-5,Math.abs(x-142)-5,
 Math.max(52-x,x-142,Math.min(Math.abs(z+41),Math.abs(z-39.5))-4))
}
// Shortest route between road projections. Only the last few metres are on foot.
const roads=[]
function road(x,z,u,v){roads.push([{x,z},{x:u,z:v}])}
const xs=[-27.18,0,27.18,...avenues]
for(const [z] of cross){
 const outer=z===-41||z===39.5
 for(let i=outer?3:0;i<xs.length-1;i++)road(xs[i],z,xs[i+1],z)
 if(!outer)road(142,z,148,z)
}
for(const x of xs){
 let zs=x===0?[-46,-19.75,17,46]:x<32?[-19.75,17]:[-41,-19.75,17,39.5]
 for(let i=1;i<zs.length;i++)road(x,zs[i-1],x,zs[i])
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
function project(p){
 let best,score=Infinity
 for(let pair of roads){
  const [a,b]=pair,q={x:Math.min(b.x,Math.max(a.x,p.x)),z:Math.min(b.z,Math.max(a.z,p.z))}
  let d=dist(q,p)
  if(d<score){score=d;best={pair,q}}
 }
 return best
}
export function roadPath(a,b){return travelPath(a,b,cityPath)}
function cityPath(a,b){
 if(!b)return []
 // The market counter faces away from the southern street. Park by the west entrance.
 const start=project(a),end=project(b===stops.market?{x:a.x<75?52:96,z:1.55}:b)
 if(start.pair===end.pair)return [start.q,end.q,b]
 const key=p=>p.x+':'+p.z,seen=new Set(),queue=[{p:start.q,c:0,path:[]}]
 while(queue.length){
  queue.sort((a,b)=>b.c-a.c)
  let {p,c,path}=queue.pop()
  if(seen.has(key(p)))continue
  seen.add(key(p));path=[...path,p]
  if(p===end.q||dist(p,end.q)<.001)return [...path,b]
  for(let pair of roads){
   if(!(p===start.q&&pair===start.pair)&&!pair.some(n=>key(n)===key(p)))continue
   for(let q of pair===end.pair?[end.q]:pair)if(!seen.has(key(q)))queue.push({p:q,c:c+dist(p,q),path})
  }
 }
 return []
}
