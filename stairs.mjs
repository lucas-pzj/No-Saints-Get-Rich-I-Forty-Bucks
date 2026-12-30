import {levels,allSpaces} from './floors.mjs'
export const rise=1.8,steps=10,run=2
export const top=store=>levels[store].length-1
export const landing=q=>q.flight%2===0?q.flight/2:null
export const besideExit=q=>landing(q)!==null&&Math.hypot(q.x+3.45,q.z+2.03)<1.02
export function stairEntry(q){
 return {home:'shop',store:q.store,stairs:true,flight:2*(allSpaces[q.space]?.level||0),
  x:-3.45,z:-2.03,angle:0,yaw:Math.PI,tilt:0,view:q.view||0}
}
// Integers are landings. Odd half-indices denote the two sloping runs.
export function section(q,x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(z)>2.38||x< -4.59||x>4.09)return null
 const f=q.flight,k=Math.floor(f),edge=2*top(q.store)
 if(!edge||!Number.isInteger(2*f)||f<0||f>edge)return null
 if(Math.abs(x)<run+.29&&Math.abs(z)<.58)return null
 if(Math.abs(x)>=run){
  const n=k%2===(x>0?1:0)?k:k+1
  return Math.abs(n-f)<=.5&&n<=edge?n:null
 }
 const a=k%2===(z>0?0:1)?k+.5:k-.5
 return a>0&&a<edge&&Math.abs(a-f)<=.5?a:null
}
export const validStair=q=>q.stairs===true&&!q.space&&q.raid===undefined&&Number.isFinite(q.flight)&&section(q,q.x,q.z)===q.flight
export function elevation(q,x=q.x,z=q.z,tread=false){
 let k=Math.floor(q.flight)
 if(Number.isInteger(q.flight)){
  if(Math.abs(x)>=run)return k*rise
  if(k%2!==(z>0?0:1))k--
  if(k<0||k>=2*top(q.store))return q.flight*rise
 }
 const p=Math.min(1,Math.max(0,.5+(k%2?-x:x)/(run*2)))
 return (k+(tread?Math.ceil(p*steps)/steps:p))*rise
}
export function stairPath(q,level){
 if(!validStair(q)||!Number.isInteger(level)||level<0||level>top(q.store))return []
 const path=[],add=(x,z)=>path.push({x,z})
 let k=q.flight
 const target=2*level,dir=Math.sign(target-k)
 const center=n=>n%2?3.14:-3.45
 if(!Number.isInteger(k)){
  const lane=Math.floor(k)%2?-1.48:1.48
  k+=dir*.5
  add(center(k),lane)
 }else add(center(k),q.z)
 while(k!==target){
  const z=Math.min(k,k+dir)%2?-1.48:1.48
  add(center(k),z);k+=dir;add(center(k),z)
 }
 add(-3.45,-2.03)
 return path
}
