import {annexes,homes,floorClear,floorPath} from './floors.mjs'
// All street coordinates refer to the public side of the door.
export const entrances=Object.fromEntries([
 ['club',-11.6,-35.7,'Casa del Sol','Club','♫'],
 ['cinema',11.56,34.1,'Ciné Miramar','Cinéma','C'],
 ['bar',11.6,-8.7,'La Perla','Bar','P'],
 ['hotel',38,-24.65,'Hotel Rosa','Hôtel','H'],
 ['cafe',38,23.05,'Café Norte','Café','N'],
 ['florist',66,-24.6,'Florista','Fleuriste','✿'],
 ['suites',82,-24.6,'Los Arcos','Résidence','A'],
 ['bakery',66,22.1,'Panadería','Boulangerie','B'],
 ['post',82,22.1,'Correos','Poste','@'],
 ['bank',107.9,9.55,'Banco Velora','Banque','$'],
 ['laundry',148.2,-30,'Lavandería 24','Laverie','L'],
 ['arcade',148.2,-1,'Salón Estrella','Arcade','★'],
 ['photo',148.2,30,'Foto Sol','Photo','◉']
].map(([id,x,z,name,short,icon])=>[id,{x,z,name,short,icon,task:'Explorer '+name,act:'Entrer'}]))
export const services={
 station:'Voir les départs',club:'Cabine du DJ',cinema:'Voir la séance',bar:'Au bar',
 lola:'Essayer une tenue',dealer:'Voir les voitures',gym:'Voir le coach',radio:'Parler en régie',market:'Parler à Rosa',
 hotel:'Réception',cafe:'Prendre une pause',florist:'Voir le comptoir',suites:'Conciergerie',
 bakery:'Voir la fournée',post:'Consulter les offres',bank:'Mon compte',
 laundry:'Se changer',arcade:'Jouer',photo:'Voir les tirages',
 port:'Bureau du port',lake:'Accueil du lac',beach:'Accueil de la plage',farm:'Voir la halte'
}
export const roomNames=Object.fromEntries(Object.entries(homes).map(([id,r])=>[id,r.title]))
export const upstairs={motel:'room12',hotel:'suite',suites:'flat'}
export const desk={x:0,z:-.85}
export const spaceOf=q=>q.space||q.store
export const pointOf=q=>annexes[q.space]?.focus||desk
export function isUpstairs(q,paid){
 return !!q.space&&q.space===upstairs[q.store]&&(q.store!=='motel'||paid)
}
export const atService=(s,id)=>s.inside?.store===id&&!s.inside.stairs&&!s.inside.space&&Math.hypot(s.inside.x-desk.x,s.inside.z-desk.z)<.9
export const classic=id=>!id||['motel','diner','vinyl'].includes(id)
// Clearance includes the character radius. Each side bay opens onto a cross aisle.
// Wide rooms have a different footprint for the rear and front furnishings.
export function limits(id){
 const rear=({gym:2.06,cinema:1.04,club:3.24,dealer:1.56,room12:1.58,suite:1.58,flat:1.58,beach:2.84,arcade:1.85})[id]??2.3
 const front=({cinema:1.04,club:3.72,gym:2.86,station:1.92,port:2.44,market:1.73,dealer:3.1})[id]??2.66
 return {rear,front}
}
export function insideOK(x,z,id){
 if(annexes[id])return floorClear(annexes[id],x,z)
 if(classic(id))return Math.abs(x)<=4.94&&z>=-1.08&&z<=3.16&&(Math.abs(x)<2.57||Math.abs(z-.63)<.69)
 if(!(Math.abs(x)<=6.02&&z>=-1.08&&z<=3.85))return false
 const {rear,front}=limits(id)
 return Math.abs(x)<=(z<-.04?rear:z>1.34?front:6.02)
}
// The cross aisle is clear from wall to wall. Stay in it while changing
// between wings, then head down the destination aisle.
export function roomPath(q,p){
 const id=spaceOf(q)
 if(annexes[id])return floorPath(annexes[id],q,p)
 if(!insideOK(p.x,p.z,id))return []
 const span=classic(id)?2.56:Math.min(limits(id).rear,limits(id).front)
 if(Math.max(Math.abs(q.x),Math.abs(p.x))<=span||q.x===p.x)return [p]
 return [...(Math.abs(q.z-.63)>.01?[{x:q.x,z:.63}]:[]),
         ...(Math.abs(p.z-.63)>.01?[{x:p.x,z:.63}]:[]),p]
}
export const toDesk=q=>roomPath(q,pointOf(q))
