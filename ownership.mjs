export const inventory=[4,2,6]
export const prices={4:10,2:14,6:18}
export const paints=[
 ['Ivoire','#f1e0bc'],['Pacifique','#249b99'],['Piment','#cb3824'],
 ['Minuit','#1b2c47'],['Mangue','#ef972b'],['Prune','#833967']
]
export const owns=(s,id)=>s.garage?.some(a=>a.id===id)??false
export const available=s=>s.money-(s.room?0:24)
export const spent=s=>(s.garage||[]).reduce((sum,a)=>sum+prices[a.id],0)
const color=i=>Number.isInteger(i)&&i>=0&&i<paints.length
export function validGarage(s){
 if(s.garage===undefined)return true
 return !s.home&&Array.isArray(s.garage)&&s.garage.length<=inventory.length&&
  s.garage.every((a,i)=>a&&inventory.includes(a.id)&&color(a.paint)&&color(a.accent)&&s.garage.findIndex(b=>b.id===a.id)===i)&&available(s)>=0
}
export function purchase(s,id,paint,accent){
 if(!inventory.includes(id)||s.home||s.pursuit||!color(paint)||!color(accent))return false
 if(!owns(s,id)){
  if(available(s)<prices[id])return false
  s.money-=prices[id]
 }
 s.garage=[...(s.garage||[]).filter(a=>a.id!==id),{id,paint,accent}]
 return true
}
