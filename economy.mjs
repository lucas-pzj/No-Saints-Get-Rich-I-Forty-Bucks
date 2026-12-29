import {atService,entrances} from './places.mjs'
import {available} from './ownership.mjs'
export const atms={
 cashWest:{x:-11.3,z:27,name:'DAB · Gare routière',short:'DAB',icon:'$',task:'Rejoindre le distributeur',act:'Utiliser le DAB',face:-Math.PI/2},
 cashEast:{x:111,z:9.55,name:'DAB · Santa Luz',short:'DAB',icon:'$',task:'Rejoindre le distributeur',act:'Utiliser le DAB',face:Math.PI}
}
export const gigs={
 bags:{title:'Au bon quai',pay:4,route:['station','station','station','station'],steps:['Trier les bagages','Trier les bagages','Trier les bagages','Trier les bagages'],brief:'À la gare, dirige quatre valises vers le bon quai.'},
 meals:{title:'Service du soir',pay:9,route:['diner','motel','gym'],steps:['Prendre les repas','Livrer la réception','Livrer le coach'],brief:'Récupère les commandes au Bluebird. Dépose la première au Palmera et la seconde à la salle de boxe.'},
 parts:{title:'Le dernier ferry',pay:15,route:['dealer','port'],steps:['Prendre les pièces','Livrer les pièces'],brief:'Prends les pièces chez Calle 8 Motor et apporte-les à la halte de Port Calderhook. Le trajet est libre.'}
}
const keys=Object.keys(gigs)
export const balance=s=>s.bank??0
export const runs=(s,id)=>s.completed?.[id]??0
export const earnings=s=>keys.reduce((sum,id)=>sum+runs(s,id)*gigs[id].pay,0)
export const workTarget=s=>s.shift?gigs[s.shift.id].route[s.shift.index]:null
export const instruction=s=>gigs[s.shift.id].steps[s.shift.index]
const tags=['Doraluna','Copperhay','Aldercrest']
export function baggage(s){
 const i=s.shift.index,n=runs(s,'bags')
 const board=tags.map((_,k)=>tags[(k+n)%3])
 const quay=1+(i*2+Math.floor(n/3)+Math.floor(i/3))%3,city=board[quay-1]
 return {city,quay,board}
}
function receipt(s,title,sum){
 s.statement=[{title,sum,mins:Math.floor(s.mins)},...(s.statement||[])].slice(0,6)
}
export function bankMove(s,id,delta){
 const teller=id==='bank',p=teller?entrances.bank:atms[id]
 if(!teller&&!Object.hasOwn(atms,id)||s.pursuit||s.home||!Number.isSafeInteger(delta)||!delta)return false
 if(s.inside&&(!teller||!atService(s,'bank')))return false
 if(Math.hypot(s.x-p.x,s.z-p.z)>1.75||delta>available(s)||-delta>balance(s))return false
 s.money-=delta;s.bank=balance(s)+delta
 receipt(s,delta>0?'deposit':'withdraw',delta)
 return true
}
export function takeJob(s,id){
 if(!Object.hasOwn(gigs,id)||s.home||s.inside&&!atService(s,'post')||s.shift||s.pursuit)return false
 s.shift={id,index:0}
 return true
}
export function progress(s,poi,step,answer){
 if(!step||s.shift!==step||s.pursuit||s.home||s.inside&&!atService(s,workTarget(s)))return false
 const {id,index}=step,job=gigs[id],p=poi[workTarget(s)]
 if(Math.hypot(s.x-p.x,s.z-p.z)>1.75)return false
 if(id==='bags'&&answer!==baggage(s).quay)return false
 s.mins+=id==='bags'?2:1
 if(index+1<job.route.length){
  s.shift={id,index:index+1}
  return true
 }
 delete s.shift
 s.completed={...s.completed,[id]:runs(s,id)+1}
 s.money+=job.pay
 receipt(s,id,job.pay)
 return true
}
export function validAccount(s){
 if(!Number.isSafeInteger(balance(s))||balance(s)<0||!Number.isSafeInteger(s.money)||s.money<0)return false
 if(s.completed!==undefined&&(!s.completed||typeof s.completed!=='object'||Object.keys(s.completed).some(id=>!keys.includes(id)||!Number.isSafeInteger(s.completed[id])||s.completed[id]<0)))return false
 if(s.shift&&(!keys.includes(s.shift.id)||!Number.isInteger(s.shift.index)||s.shift.index<0||s.shift.index>=gigs[s.shift.id].route.length))return false
 if(s.statement!==undefined&&(!Array.isArray(s.statement)||s.statement.length>6||s.statement.some(r=>!r||![...keys,'deposit','withdraw'].includes(r.title)||!Number.isSafeInteger(r.sum)||!Number.isSafeInteger(r.mins))))return false
 return s.home?!s.shift&&!balance(s)&&!earnings(s):available(s)>=0
}
