import {atService,isUpstairs} from './places.mjs'
import {available} from './ownership.mjs'
export const lola={x:32.55,z:-2,name:'Lola · Vêtements',short:'Lola',icon:'L',task:'Rejoindre la boutique Lola',act:'Essayer',face:Math.PI/2}
export const racks=[
 {label:'Débardeur',material:'Debardeur',price:3,items:[['Écru','#ece6d8'],['Papaye','#d54e33'],['Lagon','#15928c'],['Charbon','#30323b']]},
 {label:'Jean',material:'Denim',price:5,items:[['Bleu brut','#375981'],['Encre','#202331'],['Délavé','#7799bd'],['Bordeaux','#753445']]},
 {label:'Baskets',material:'Baskets',price:4,items:[['Ivoire','#f5ede1'],['Miel','#e7a54a'],['Cerise','#ab2b39'],['Marine','#224269']]}
]
export const wearing=s=>s.outfit??[0,0,0]
export const owned=(s,k,i)=>i===0||!!s.closet?.includes(k*4+i)
const item=i=>Number.isInteger(i)&&i>=0&&i<4
const outfitOK=a=>Array.isArray(a)&&a.length===3&&a.every(item)
export function validClothes(s){
 if(s.closet===undefined&&s.outfit===undefined)return true
 return !s.home&&Array.isArray(s.closet)&&s.closet.length<=9&&s.closet.every((v,n)=>Number.isInteger(v)&&v>0&&v<12&&v%4!==0&&s.closet.indexOf(v)===n)&&outfitOK(s.outfit)&&s.outfit.every((i,k)=>owned(s,k,i))
}
export const clothingCost=s=>(s.closet||[]).reduce((sum,v)=>sum+racks[Math.floor(v/4)].price,0)
export const quote=(s,look)=>look.reduce((sum,i,k)=>sum+(owned(s,k,i)?0:racks[k].price),0)
export function dress(s,look){
 if(!outfitOK(look)||s.home||s.pursuit)return false
 if(s.inside&&!atService(s,'lola')&&!atService(s,'laundry')&&!isUpstairs(s.inside,s.room))return false
 const price=quote(s,look)
 if(price&&(s.inside&&!atService(s,'lola')||price>available(s)||Math.hypot(s.x-lola.x,s.z-lola.z)>1.75))return false
 s.closet=[...(s.closet||[]),...look.flatMap((i,k)=>owned(s,k,i)?[]:[4*k+i])]
 s.outfit=look.slice()
 s.money-=price
 return true
}
// Preserve the artist's original tints and textile maps on the standard outfit.
export function tailor(model){
 const parts=[]
 model.traverse(o=>{
  if(!o.isMesh)return
  const k=racks.findIndex(r=>r.material===o.material.name)
  if(k<0)return
  const mat=o.material=o.material.clone()
  mat.userData.originalTint??=mat.color.toArray()
  parts.push({k,mat,base:mat.color.clone().fromArray(mat.userData.originalTint)})
 })
 let last=null
 return look=>{
  if(last===look)return
  last=look
  for(const {k,mat,base} of parts){
   const i=look?.[k]||0
   if(!i)mat.color.copy(base)
   else if(k===1)mat.color.setHex([0,0x787272,0xffffff,0xfd6459][i]).multiplyScalar([0,1,2.4,1.4][i])
   else mat.color.set(racks[k].items[i][1])
  }
 }
}
