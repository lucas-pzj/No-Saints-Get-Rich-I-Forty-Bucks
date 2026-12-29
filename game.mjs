import {junctions,cornerPosts,utilityPoles} from './traffic.mjs'
import {validRegisters,proceeds} from './register.mjs'
import {lola,validClothes,clothingCost} from './wardrobe.mjs'
import {atms,validAccount,workTarget,earnings,balance,instruction} from './economy.mjs'
import {validGarage,spent,available} from './ownership.mjs'
import {insideOK,entrances} from './places.mjs'
import {rim,travelPath,stopsOutside,pads} from './island.mjs'
import {lots,trees,fixtures,east,stops} from './east.mjs'
export const poi={
 ...atms,lola,...entrances,
 motel:{x:-11.65,z:-1.6,name:'Motel Palmera',short:'Motel',icon:'M',task:'Trouver une chambre',act:'Entrer au motel',price:24},
 phone:{x:10,z:-10.5,name:'Cabine téléphonique',short:'Cabine',icon:'T',task:'Appeler la maison',act:'Décrocher'},
 vinyl:{x:11.55,z:-34,name:'Disques Maréa',short:'Disquaire',icon:'D',task:'Chercher du travail',act:'Parler à Inés'},
 diner:{x:11.6,z:4.7,name:'Diner Bluebird',short:'Diner',icon:'R',task:'Manger au Bluebird',act:'Lire le menu',price:6},
 station:{x:-11.6,z:33,name:'Gare routière',short:'Gare',icon:'B',task:'Acheter le pass',act:'Au guichet',price:10},
 pier:{x:-30,z:17,name:'Quai des Pélicans',short:'Quai',icon:'Q',task:'Regarder la baie',act:'Sur le quai'},...stops,...stopsOutside
}
export const buildings=[
 [-18.8,34,11.6,23,5.1,'depot'],[-19,-1.7,12,25,9.3,'motel'],[-19,-35.7,12,19,12,'club'],
 [19,34.1,12,22,10,'cinema'],[18.4,5.1,10.8,12.4,4.7,'diner'],[19,-8.7,12,11,8.4,'bar'],
 [19,-35.7,12,19,7.4,'shop']
]
export const parked=[[-4.7,38,2.1,10.4,'bus'],[-4.74,24,1.96,4.85,0],[-4.74,7.6,1.96,4.85,2],[-4.74,-11,1.96,4.85,3],[4.74,-2.5,1.96,4.85,1],[4.74,-37.4,1.96,4.85,4],[4.74,31,1.96,4.85,0],[-4.74,-30,1.96,4.85,5],[4.74,42,1.96,4.85,2]]
export const origins=parked.map(p=>[...p])
export const palms=[],poles=[]
for(let s of [-1,1]){
 for(let z of [-44,-32,-14,0,10,26,43])palms.push([s*6.92,z+(.38*s)])
 for(let z of [-38,-7,7,31])poles.push([s*6.42,z])
 for(let z of [-45,-39,-28,-12,-4,6,25,35,44])palms.push([s*(Math.abs(z)<14?30.9:28.7),z+.5*s])
}
export const benches=[[-8.3,29],[-8.3,-10.9],[8.3,37],[8.3,-30],[-29.7,5],[-29.7,-8]]
export const obstacles=[[-12.65,27,.62,1.22],[111,8.38,1.22,.62],...pads,...buildings,...lots,...fixtures,...trees.map(([x,z])=>[x,z,.56,.56]),...parked,...palms.map(([x,z])=>[x,z,.56,.56]),...poles.map(([x,z])=>[x,z,.29,.29]),...benches.map(([x,z])=>[x,z,.68,2.05]),[11.15,-10.52,1,1.1],[12.35,1,1.25,1.55],[12.35,8.5,1.25,1.55],[-11.65,5.6,.4,.4],[-11.65,-.9,.4,.4],[-11.65,-10.9,.4,.4],...utilityPoles.map(z=>[11.3,z,.22,.22]),...junctions.flatMap(cornerPosts)]
export const rooms=[[-1,-1.98,.16,3.05],[-1,2.6,.16,1.96],[-4.75,-1.45,1.95,3.03],[-2.78,-2.42,1.6,1],[-5,1.6,1.25,.76],[2.46,-2.6,6.1,1.25],[2,-.5,2.25,1.25],[5.3,-1.36,1.2,1.2],[-1.72,-1.7,.42,.42]]
export const morning=[[-2.75,-1.05,'Ouvrir le carnet bleu','Lire'],[-3.88,1.45,'Fermer le sac de sport','Fermer le sac'],[2,.82,'Prendre le café avec maman','S’asseoir'],[4.28,-.48,'Décrocher le téléphone rouge','Décrocher'],[5,1.75,'Dire au revoir et partir','Ouvrir la porte']].map(([x,z,task,act])=>({x,z,task,act,icon:'✦',name:task}))
export const clamp=(a,l,h)=>Math.max(l,Math.min(h,a))
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export const ease=(a,b,t)=>a+(b-a)*t
export const turn=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t
export function pass(x,z,home=false,r=home?.25:.31){
 if(home==='shop')return insideOK(x,z)
 if(!home&&z< -48){if(rim(x,z,true)>0)return false}
 else if(x<(home?-5.55:-31.1)||x>(home?5.55:east)||Math.abs(z)>(home?3.04:48))return false
 for(let b of home?rooms:obstacles)if(Math.abs(x-b[0])<b[2]*.5+r&&Math.abs(z-b[1])<b[3]*.5+r)return false
 return true
}
function line(a,b,h){
 // Intersect the full segment with every expanded footprint, including narrow corners.
 let r=h?.25:.31,dx=b.x-a.x,dz=b.z-a.z
 if(!h&&Math.min(a.z,b.z)<-48){
  const n=Math.ceil(Math.hypot(dx,dz)/.4)
  for(let i=1;i<n;i++)if(a.z+dz*i/n< -48&&rim(a.x+dx*i/n,a.z+dz*i/n,true)>0)return false
 }
 for(let o of h?rooms:obstacles){
  let x=o[0]-a.x,z=o[1]-a.z,w=o[2]*.5+r,d=o[3]*.5+r
  if(!dx&&Math.abs(x)>=w||!dz&&Math.abs(z)>=d)continue
  let enter=0,exit=1
  if(dx){let l=x/dx,t=w/Math.abs(dx);enter=Math.max(enter,l-t);exit=Math.min(exit,l+t)}
  if(dz){let l=z/dz,t=d/Math.abs(dz);enter=Math.max(enter,l-t);exit=Math.min(exit,l+t)}
  if(enter<exit-1e-10)return false
 }
 return true
}
export function findPath(a,b,h=false){
 if(h)return localPath(a,b,true)
 if(!pass(b.x,b.z))return []
 if(dist(a,b)<35&&line(a,b,false))return [b]
 return travelPath(a,b,localPath,pass)
}
function localPath(a,b,h=false){
 if(!pass(b.x,b.z,h))return []
 if(line(a,b,h))return [b]
 let scale=h?.19:.66,open=[{x:a.x,z:a.z,u:0,v:0,c:0,f:0}],seen=new Set(),best=new Map()
 for(let n=0;n<50000&&open.length;n++){
  let idx=0
  for(let i=1;i<open.length;i++)if(open[i].f<open[idx].f)idx=i
  let m=open[idx];open[idx]=open[open.length-1];open.pop()
  let key=m.u*4096+m.v
  if(seen.has(key))continue
  seen.add(key)
  if(dist(m,b)<scale*5&&line(m,b,h)){
   let path=[b];while(m.prev){path.push({x:m.x,z:m.z});m=m.prev}
   let res=[],p=a
   while(path.length){let k=0;while(k<path.length-1&&!line(p,path[k],h))k++
    p=path[k];res.push(p);path.length=k}
   return res
  }
  for(const [du,dv] of [[1,0],[-1,0],[0,1],[0,-1],[-1,1],[1,1],[-1,-1],[1,-1]]){
   let u=m.u+du,v=m.v+dv,x=a.x+u*scale,z=a.z+v*scale,k=u*4096+v
   if(seen.has(k)||!pass(x,z,h)||!line(m,{x,z},h))continue
   let c=m.c+Math.hypot(du,dv)*scale
   if(c>=(best.get(k)??Infinity))continue
   best.set(k,c);open.push({x,z,u,v,c,f:c+Math.hypot(x-b.x,z-b.z)*1.23,prev:m})
  }
 }
 return []
}
export function fresh(home=false,choice=-1){
 return {version:2,home,choice,x:home?-3:-9.45,z:home?.5:36.4,angle:home?2.9:Math.PI,yaw:0,mins:home?346:18*60+32,money:40,step:0,room:false,call:false,job:'none',meal:false,ticket:false,view:false}
}
export function next(s){
 if(s.home)return 'home'
 if(s.shift)return workTarget(s)
 if(!s.room)return 'motel'
 if(!s.call)return 'phone'
 if(s.job==='none')return 'vinyl'
 if(s.job==='carry')return 'motel'
 if(s.film===1)return 'station'
 if(s.film===2)return 'pier'
 if(s.runTape===1)return 'gym'
 if(s.runTape===2)return 'radio'
 return null
}
export const goal=(s,id)=>id==='home'?morning[s.step]:poi[id]
export const task=(s,id)=>s.shift&&id===workTarget(s)?instruction(s):s.film===1&&id==='station'?'Demander la pellicule au chauffeur':s.film===2&&id==='pier'?'Rapporter la pellicule à Tomás':id==='station'&&s.ticket?'Prendre le car':id==='motel'&&s.job==='carry'?'Livrer les disques au motel':goal(s,id)?.task||(s.z< -48?'Explorer Santa Velora':'Explorer Miraluz')
export function apply(s,action){
 const trans=(cost)=>{s.money-=cost}
 if(s.home)return false
 if(action==='motel'&&!s.room&&s.money>=24){trans(24);s.room=true}
 else if(action==='phone'&&s.room&&!s.call)s.call=true
 else if((action==='carry'||action==='auto')&&s.call&&s.job==='none'){
  s.job=action;if(action==='auto'){trans(-8);s.mins+=18}
 }else if(action==='deliver'&&s.job==='carry'){s.job='done';trans(-12)}
 else if(action==='diner'&&!s.meal&&available(s)>=6){s.meal=true;trans(6);s.mins+=6}
 else if(action==='station'&&!s.ticket&&available(s)>=10){s.ticket=true;trans(10)}
 else if(action==='takeRun'&&!s.runTape&&['done','auto'].includes(s.job))s.runTape=1
 else if(action==='getTape'&&s.runTape===1)s.runTape=2
 else if(action==='airTape'&&s.runTape===2){s.runTape=3;trans(-15)}
 else if(action==='film'&&!s.film&&s.runTape===3)s.film=1
 else if(action==='collect'&&s.film===1)s.film=2
 else if(action==='paid'&&s.film===2){s.film=3;trans(-5)}
 else if(action==='gift'&&s.film===2)s.film=4
 else if(action==='pier'&&!s.view)s.view=true
 else return false
 return true
}
export const reasons=['Maman n’a pas cru ton histoire de clés.','Ta sœur a compris que tu cachais quelque chose.','Maman a promis de rentrer avec Ruth.']
export const calls=[
 [['Maman','Attends. Ta sœur reste avec moi. Tu peux répéter ce que le type de la station voulait ce matin ?'],['Jayley','… C’était pas la station.'],['Ta sœur','On sait, Jay. On voulait juste que tu nous le dises.']],
 [['Ta sœur','Maman croit que je vais chercher un crayon. Alors t’as trente secondes. C’était qui, le type au téléphone ?'],['Jayley','Quelqu’un qui voulait me faire peur.'],['Ta sœur','Ça a marché sur moi. La prochaine fois, fais-moi rire après.']],
 [['Maman','Je suis rentrée avec Ruth. Elle a pris deux rues de plus pour vérifier que personne ne nous suivait.'],['Jayley','Tu lui diras merci.'],['Maman','Je lui dirai quand elle aura fini de piquer dans ton gâteau. Tu as un toit, au moins ?'],['Jayley','Chambre douze. Et la mer, si je me penche beaucoup.']]
]
export function valid(s){
 return s?.version===2&&validGarage(s)&&validAccount(s)&&validClothes(s)&&validRegisters(s)&&(s.film===undefined||s.runTape===3&&[1,2,3,4].includes(s.film))&&(s.stamps===undefined||Number.isInteger(s.stamps)&&s.stamps>=0&&s.stamps<=15)&&Number.isInteger(s.step)&&s.step>=0&&s.step<5&&Number.isInteger(s.choice)&&s.choice>=((s.home&&s.step>=4)||s.call?0:-1)&&s.choice<3&&[s.x,s.z,s.mins,s.yaw,s.angle,s.money].every(Number.isFinite)&&pass(s.x,s.z,s.home)&&['auto','carry','none','done'].includes(s.job)&&(!s.call||s.room)&&(!s.home||!s.room)&&(s.job==='none'||s.call)&&[undefined,0,1,2,3].includes(s.runTape)&&(!s.runTape||['done','auto'].includes(s.job))&&s.money+balance(s)===earnings(s)+proceeds(s)-spent(s)-clothingCost(s)+(s.film===3?5:0)+(s.runTape===3?15:0)+40-24*s.room-6*s.meal-10*s.ticket+(s.job==='auto'?8:s.job==='done'?12:0)
}
