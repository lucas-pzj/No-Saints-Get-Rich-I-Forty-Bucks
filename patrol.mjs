import {lateral} from './traffic.mjs'
import {exitRaid,secureLoot} from './register.mjs'
import {dist,buildings,turn,clamp,pass,findPath} from './game.mjs'
import {lots,roadPath} from './east.mjs'
import {closest} from './island.mjs'
const walls=[...buildings,...lots]
export const privateCar=id=>id!==1&&id!==5
export const delay=p=>6+p.level*2
export function sees(a,b){
 for(const [x,z,w,l] of walls){
  let low=0,high=1
  for(const [u,v,r] of [[a.x-x,b.x-a.x,w/2],[a.z-z,b.z-a.z,l/2]]){
   if(Math.abs(v)<.00001){if(Math.abs(u)>r)high=-1;continue}
   const start=(-r-u)/v,end=(r-u)/v
   low=Math.max(low,Math.min(start,end));high=Math.min(high,Math.max(start,end))
  }
  if(low<high)return false
 }
 return true
}
export function witnesses(s,d,people=[]){
 return [...people,...d.traffic].filter(w=>dist(s,w)<18&&sees(w,s)).length
}
const node=p=>p.z< -48?closest(p.x,p.z):roadPath(p,p)[0]
const road=(a,b)=>roadPath(a,node(b))
function dispatch(s,d){
 const origins=[{x:0,z:-45},{x:0,z:45},{x:142,z:-40},{x:142,z:39}]
 for(const origin of origins){
  let path=road(origin,s)
  let length=0
  for(let i=path.length-1;i>0;i--){
   const a=path[i],b=path[i-1],len=dist(a,b)
   if(len<.01)continue
   for(let j=Math.max(0,30-length);j<=len;j+=3){
    const q={x:a.x+(b.x-a.x)*j/len,z:a.z+(b.z-a.z)*j/len,angle:Math.atan2(a.x-b.x,a.z-b.z)}
    if(dist(s,q)>23&&![...d.fleet,...d.traffic].some(c=>c&&dist(c,q)<5))return q
   }
   length+=len
  }
 }
 return {...origins.find(o=>dist(o,s)>25),angle:0}
}
export function report(s,d,count,call=0){
 const old=s.pursuit
 if(!count&&!old?.seen)return false
 if(old){
  if(old.cool>0)return false
  old.cool=3;old.level=Math.min(3,old.level+1);old.lost=0;old.target={x:s.x,z:s.z}
 }else{
  s.pursuit={...dispatch(s,d),call,level:1,seen:false,age:0,lost:0,stop:0,cool:2,target:{x:s.x,z:s.z}}
 }
 return true
}
export function alarm(s,d){
 const raid=exitRaid(s)
 if(!raid)return false
 report(s,d,1)
 if(raid.full){
  s.pursuit.loot=raid.id
  s.pursuit.level=2
 }
 return true
}
export function restore(s){
 const p=s.pursuit
 if(!p)return
 if(s.home||s.inside||![1,2,3].includes(p.level)||![p.x,p.z,p.angle,p.age,p.lost,p.cool,p.stop,p.target?.x,p.target?.z].every(Number.isFinite)||!node(p.target))delete s.pursuit
 else s.pursuit={...p,call:Number.isFinite(p.call)?clamp(p.call,0,3):0,target:{...p.target},route:null,officer:p.officer&&pass(p.officer.x,p.officer.z)?{...p.officer,route:null}:null}
}
export function patrol(s,d,h){
 const p=s.pursuit
 if(!p)return
 if(p.call>0){
  p.call=Math.max(0,p.call-h)
  if(!p.call)return 'dispatched'
  return
 }
 p.age+=h;p.cool=Math.max(0,p.cool-h)
 const gap=dist(s,p)
 if(d.seat)p.officer=null
 if(!d.seat&&!p.officer&&gap<15&&sees(p,s)&&pass(p.x,p.z))p.officer={x:p.x,z:p.z,angle:p.angle,phase:0}
 const officer=p.officer
 const visible=officer&&dist(officer,s)<19&&sees(officer,s)
 p.seen=!!visible||gap<29+4*p.level&&sees(p,s)
 if(p.seen){
  p.target={x:s.x,z:s.z};p.lost=0
 }else if(p.age>2)p.lost+=h
 if(p.lost>=delay(p)){
  secureLoot(s);delete s.pursuit;s.escapes=(s.escapes||0)+1;return 'escape'
 }
 if(!p.route?.length||p.refresh<=0){
  p.route=road(p,p.target)
  p.refresh=.35
 }
 p.refresh-=h
 while(p.route.length&&dist(p,p.route[0])<.24)p.route.shift()
 const goal=p.route[0]
 if(!officer&&goal&&gap>(d.seat?5.4:3.6)){
  const a=Math.atan2(goal.x-p.x,goal.z-p.z)
  p.angle=turn(p.angle,a,1-Math.exp(-7*h))
  const step=Math.min(dist(goal,p),h*(8+3*p.level))
  const next={x:p.x+step*Math.sin(a),z:p.z+step*Math.cos(a)}
  // Leave the central corridor open to a patrol travelling between parallel lanes.
  const blocked=d.traffic.some(c=>{
   if(Math.abs(Math.sin(c.angle-p.angle))<.1&&lateral(c,next)>2.08)return false
   return dist(c,next)<4.4&&dist(c,next)<dist(c,p)
  })
  if(!blocked&&!d.fleet.some(c=>c&&dist(c,next)<(c===d.fleet[d.seat]?5.35:3.15)&&dist(c,next)<dist(c,p))){
   p.x=next.x;p.z=next.z
  }
 }
 if(officer){
  officer.moving=false
  if(!officer.route||officer.refresh<=0){
   officer.refresh=.46
   officer.route=findPath(officer,p.target)
  }
  officer.refresh-=h
  while(officer.route.length&&dist(officer,officer.route[0])<.09)officer.route.shift()
  const step=officer.route[0]
  if(step&&dist(officer,s)>1.12){
   const a=Math.atan2(step.x-officer.x,step.z-officer.z)
   const x=officer.x+h*2.7*Math.sin(a),z=officer.z+h*2.7*Math.cos(a)
   if(pass(x,z)){
    Object.assign(officer,{x,z,angle:a,moving:true})
    officer.phase+=h*11
   }
  }
 }
 const stopped=!d.seat||Math.abs(d.fleet[d.seat].speed)<1.6
 const detain=p.seen&&(d.seat?gap<8:visible&&dist(officer,s)<1.9)&&stopped&&!d.door
 p.stop=clamp(p.stop+(detain?h:-h*2),0,3)
 if(p.stop>=3){
  const c=d.fleet[d.seat]
  if(c){c.speed=0;c.omega=0;c.slip=0}
  delete s.pursuit;s.arrests=(s.arrests||0)+1;s.mins+=30
  return 'caught'
 }
}
export function status(p){
 const badge='★'.repeat(p.level)+'☆'.repeat(3-p.level)
 if(p.stop>.05)return badge+' · Interpellation '+Math.ceil(3-p.stop)+' s'
 if(p.lost>0)return badge+' · Recherche '+Math.ceil(delay(p)-p.lost)+' s'
 return badge+(p.seen?' · En vue':' · Signalement')
}
