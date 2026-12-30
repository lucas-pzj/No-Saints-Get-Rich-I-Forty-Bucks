import {desk} from './shops.mjs'
export const tills={
 diner:{cash:7,seconds:3,line:'D’accord ! Laisse juste le pot des pourboires.',again:'T’as eu la caisse. Laisse mes clients tranquilles.'},
 vinyl:{cash:10,seconds:4,line:'Jayley ? Sérieusement ? Après le boulot que je t’ai filé ?',again:'Le tiroir est vide, Parker.'},
 motel:{cash:14,seconds:5,line:'Doucement. Le tiroir coince depuis mardi.',again:'J’ai rien remis dans la caisse.'}
}
const known=id=>Object.hasOwn(tills,id)
export const emptyFor=(s,id)=>Math.max(0,Math.ceil((s.registers?.[id]?.until||0)-s.mins))
export const proceeds=s=>Object.keys(tills).reduce((n,k)=>n+(s.registers?.[k]?.wins||0)*tills[k].cash,0)
export const pending=s=>tills[s.pursuit?.loot]?.cash||0
export function atDesk(s){
 const q=s.inside
 return !!q&&!q.stairs&&!q.space&&known(q.store)&&Math.hypot(q.x-desk.x,q.z-desk.z)<.9
}
export function beginRaid(s){
 if(s.home||s.pursuit||!atDesk(s)||s.inside.raid!==undefined||emptyFor(s,s.inside.store))return false
 s.inside={...s.inside,angle:Math.PI,raid:0}
 return true
}
export function exitRaid(s){
 const q=s.inside
 if(q?.raid===undefined||!atDesk(s)||s.pursuit||s.home)return null
 const id=q.store,full=q.raid>=tills[id].seconds
 s.registers={...s.registers,[id]:{wins:s.registers?.[id]?.wins||0,until:s.mins+180}}
 delete s.inside
 return {id,full}
}
export function secureLoot(s){
 const id=s.pursuit?.loot
 if(!pending(s))return
 s.money+=pending(s)
 s.registers={...s.registers,[id]:{...s.registers[id],wins:s.registers[id].wins+1}}
 delete s.pursuit.loot
}
export function validRegisters(s){
 const r=s.registers,q=s.inside,id=s.pursuit?.loot
 if(r!==undefined&&(s.home||!r||typeof r!=='object'||Array.isArray(r)||Object.entries(r).some(([k,v])=>!known(k)||!Number.isSafeInteger(v?.wins)||v.wins<0||!Number.isFinite(v.until)||v.until<0||v.until>s.mins+180.001)))return false
 if(id!==undefined&&(!known(id)||!r?.[id]||s.inside||s.home))return false
 return q?.raid===undefined||(!s.home&&!s.pursuit&&atDesk(s)&&!emptyFor(s,q.store)&&Number.isFinite(q.raid)&&q.raid>=0&&q.raid<=tills[q.store].seconds)
}
