import {dist,pass} from './game.mjs'
import {sees} from './patrol.mjs'
import {locals} from './locals.mjs'

const exchanges=[
 ['Tu m’as grillé la place au guichet !','Ça fait une heure que je fais la queue.','Alors pourquoi t’as deux billets ?'],
 ['Tu comptes me rendre mes dix dollars ?','Je suis payé vendredi.','C’est ce que tu disais vendredi dernier.'],
 ['C’est toi qui as rayé mon disque ?','Il sautait déjà quand tu me l’as prêté !','Sur les deux faces, peut-être ?'],
 ['Ton frère devait me ramener hier.','Il a passé la nuit au garage.','Et moi sur le banc de la gare !']
]
export const delayCall=2.5
export const nameOf=w=>locals[w.index][0]
export function breakUp(w){
 const pair=w.pair
 if(!pair)return
 for(const a of pair.people){
  a.pair=null;a.quiet=38
  a.dir=a.z<pair.middle?-1:1
 }
}
export function lineOf(w){
 const pair=w.pair
 if(!pair)return ''
 const i=Math.min(2,Math.floor(pair.time/2.5))
 return nameOf(pair.people[i%2])+' · '+pair.lines[i]
}
export function react(walkers,source,call=true){
 const seen=walkers.filter(w=>!w.dueling&&!w.path?.length&&dist(w.g.position,source)<18&&sees(w.g.position,source))
 seen.sort((a,b)=>dist(a.g.position,source)-dist(b.g.position,source))
 const caller=call?seen.find(w=>!w.fear)||seen[0]:null
 for(const w of seen){
  breakUp(w)
  w.quiet=25;w.rest=0
  w.fear={x:source.x,z:source.z,time:4+w.index%4,call:w===caller?delayCall:0}
  w.dir=w.z<source.z?-1:1
 }
 return {caller,count:seen.length}
}
export function social(walkers,pos,dt,b){
 for(const w of walkers){
  w.quiet=Math.max(0,(w.quiet||0)-dt)
  if(w.fear){
   w.fear.call=Math.max(0,w.fear.call-dt)
   w.fear.time-=dt
   if(w.fear.time<=0)w.fear=null
  }
  if(!w.pair||w.pair.people[0]!==w)continue
  w.pair.time+=dt
  if(w.pair.time>=7.5||b||w.pair.people.some(a=>dist(a,pos)<1.15))breakUp(w)
 }
 if(b||pos.pursuit)return
 const free=w=>!w.pair&&!w.fear&&!w.quiet&&!w.dueling&&!w.path?.length&&dist(w,pos)>1.3
 for(const w of walkers){
  if(!free(w))continue
  const other=walkers.find(v=>v!==w&&free(v)&&w.dir===-v.dir&&(v.z-w.z)*w.dir>.85&&dist(w,v)<2.05&&sees(w,v))
  if(!other)continue
  const lines=exchanges[(w.index+other.index+(w.chats||0))%exchanges.length]
  w.chats=(w.chats||0)+1
  w.pair=other.pair={people:[w,other],time:0,lines,middle:(w.z+other.z)/2}
 }
}
export function crowdLine(walkers,pos){
 if(pos.pursuit||pos.home||pos.inside)return ''
 let near=null,range=10
 for(const w of walkers){
  if(!w.pair||!w.g.visible)continue
  const gap=dist(pos,w)
  if(gap<range&&sees(pos,w)){near=w;range=gap}
 }
 return near?lineOf(near):''
}
// Stay on the sidewalk. Sidestep a bench or lamp before reaching it.
export function walkLane(w,step){
 const z=w.z+w.dir*step
 const lane=w.lane??=w.x
 const clear=(x,z)=>pass(x,z,false,.23)
 if(Math.abs(z)>46){w.dir=-w.dir;return}
 const ahead=z+w.dir*1.52
 const offset=lane<0?-1:1
 const goal=clear(lane,ahead)&&clear(lane,z+w.dir*.76)&&clear(lane,z)?lane:lane+offset*1.18
 const x=w.x+Math.max(-step,Math.min(step,goal-w.x))
 if(clear(x,z)){w.x=x;w.z=z}
 else if(clear(w.x,z))w.z=z
 else w.dir=-w.dir
}
