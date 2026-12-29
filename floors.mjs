// Each row follows the facade, starting with the ground-floor annex. A null
// row is occupied by one of the three dwellings already present in V0.23.
// Each room has its own main prop, flanking furniture and colour scheme.
const floors={
 station:[['Tri des bagages','belt','cases','lockers','rail']],
 motel:[['Lingerie du Palmera','washer','linen','towels','sea'],null,['Salon des voyageurs','tv','couch','books','sun']],
 vinyl:[['Stock de 45 tours','deck','records','cases','pop'],['Cabine d’écoute','reels','speakers','couch','ink']],
 diner:[['Cuisine du Bluebird','grill','kitchen','fridge','cherry']],
 club:[['Loge des artistes','mirror','clothes','couch','pop'],['Scène du club','drums','speakers','amps','ink'],['Balcon privé','pool','bar','couch','pop'],['Régie lumière','console','amps','speakers','ink']],
 cinema:[['Réserve des bobines','reels','films','cases','cherry'],['Salle de montage','edit','films','files','ink'],['Cabine de projection','projector','seats','films','cherry']],
 bar:[['Cave de La Perla','press','kegs','bar','oak'],['Billard du port','pool','kegs','seats','sea']],
 hotel:[['Bagagerie du Rosa','belt','cases','plants','rose'],['Salon de beauté','mirror','plants','towels','rose'],['Salle de réception','drums','bar','seats','sun'],null],
 lola:[['Stock de Lola','rack','boxes','clothes','rose'],['Atelier de couture','sewing','clothes','linen','cherry']],
 cafe:[['Torréfaction','roast','kegs','sacks','oak'],['Coin lecture','tv','books','plants','sea'],['Salon des habitués','chess','couch','books','sun']],
 florist:[['Atelier de bouquets','flowers','flowers','boxes','rose'],['Pépinière','mist','pots','plants','fern'],['Serre tropicale','mist','palms','flowers','sun']],
 suites:[['Local des résidents','washer','boxes','lockers','rail'],['Salle commune','chess','books','couch','fern'],['Salle de sport','bike','weights','towels','sun'],['Atelier de peinture','easel','paint','plants','sea'],null],
 market:[['Chambre froide','cooler','fruit','fridge','sea']],
 bakery:[['Fournil','oven','bread','sacks','sun'],['Atelier des pâtissiers','mixer','kitchen','bread','rose']],
 post:[['Centre de tri','belt','mail','boxes','rail'],['Guichets professionnels','stamp','files','mail','sea'],['Archives postales','reader','mail','books','oak'],['Salle du télégraphe','radio','amps','files','rail']],
 gym:[['Vestiaire de Santa Luz','locker','lockers','towels','cherry'],['Salle de préparation','bag','weights','lockers','ink']],
 bank:[['Salle des coffres','vault','safes','safes','fern'],['Caisse centrale','counter','files','safes','rail'],['Archives comptables','reader','files','books','fern'],['Centre informatique','computer','servers','files','ink'],['Salle du conseil','slides','seats','plants','oak'],['Bureau de direction','type','books','couch','fern'],['Observatoire de la ville','scope','palms','seats','ink']],
 dealer:[['Atelier de Calle 8','lift','tools','tires','cherry'],['Réserve de pièces','motor','tires','boxes','rail'],['Bureau des ventes','type','files','tires','sun']],
 radio:[['Studio d’enregistrement','mic','speakers','amps','pop'],['Phonothèque','deck','records','films','ink'],['Salle des émetteurs','radio','servers','amps','sea']],
 laundry:[['Salle des séchoirs','washer','towels','linen','sun'],['Atelier de repassage','press','linen','clothes','sea'],['Service des uniformes','sewing','lockers','clothes','rail'],['Salle de repos','tv','books','seats','rose']],
 arcade:[['Atelier des bornes','board','tools','amps','ink'],['Salle des flippers','pinball','games','games','pop'],['Club des joueurs','deck','games','couch','ink'],['Laboratoire vidéo','edit','servers','games','pop'],['Salle des tournois','pinball','seats','speakers','cherry'],['Salon panoramique','scope','games','seats','pop']],
 photo:[['Chambre noire','enlarge','photos','files','red'],['Studio portraits','flash','photos','clothes','sun'],['Galerie de Miraluz','slides','photos','plants','ink']],
 port:[['Hangar de Calderhook','winch','kegs','boxes','rail']],
 farm:[['Grange de Copperhay','motor','sacks','tools','oak']],
 lake:[['Atelier du lac','scope','books','fish','fern']],
 beach:[['Atelier de planches','surf','boards','palms','sea']]
}
export const homes={room12:{store:'motel',level:1,title:'Chambre 12'},suite:{store:'hotel',level:3,title:'Suite Rosa'},flat:{store:'suites',level:4,title:'Appartement témoin'}}
export const annexes={},levels={}
const actions={
 belt:'Convoyeur',washer:'Tambour',tv:'Télévision',deck:'Platine',reels:'Magnétophone',grill:'Plaque de cuisson',mirror:'Loge',drums:'Éclairage de scène',pool:'Billes',console:'Projecteurs',edit:'Visionneuse',projector:'Projecteur',press:'Presse',rack:'Portant',sewing:'Machine à coudre',roast:'Torréfacteur',chess:'Échiquier',flowers:'Bouquet',mist:'Brumisation',bike:'Vélo',easel:'Toile',cooler:'Ventilateur',oven:'Four',mixer:'Pétrin',stamp:'Tampon',reader:'Microfilm',radio:'Émetteur',locker:'Casier',bag:'Sac de frappe',vault:'Roue du coffre',counter:'Compteuse',computer:'Ordinateur',slides:'Diapositives',type:'Machine à écrire',scope:'Télescope',lift:'Pont élévateur',motor:'Moteur',mic:'Micro',board:'Circuit de test',pinball:'Flipper',enlarge:'Agrandisseur',flash:'Flash',winch:'Treuil',surf:'Planche'
}
for(const [store,rows] of Object.entries(floors)){
 levels[store]=rows.map((entry,level)=>{
  if(!entry)return Object.keys(homes).find(key=>homes[key].store===store)
  const id=store+'-'+level
  const [title,kind,left,right,theme]=entry
  annexes[id]={store,level,title,kind,left,right,theme,action:actions[kind]}
  return id
 })
}
export const allSpaces={...homes,...annexes}
export const levelLabel=n=>n?'Étage '+n:'Rez-de-chaussée'
export function allowedRoom(store,id,paid){
 return Object.hasOwn(allSpaces,id)&&allSpaces[id].store===store&&(id!=='room12'||!!paid)
}
export function sideDoor(id){
 const near=['diner','motel','vinyl'].includes(id)
 return {x:near?4.8:5.86,z:.63}
}
// One small, offset work island and two sets of shelves leave routes on
// both sides. Dimensions also drive the meshes so navigation stays in sync.
function plan(id,room){
 let hash=0
 for(const char of id)hash=(hash*31+char.charCodeAt(0))>>>0
 const {kind}=room,large=['pool','belt','lift','drums','winch','slides','surf'].includes(kind)
 const x=large?0:[-1.42,0,1.42][hash%3],z=[-1.46,-1.85,-1.14][(hash>>4&15)%3]
 const w=large?4.1:2.86,d=large?1.96:1.55
 const work=[x,z,w,d],fixtures=[work]
 const furniture=[]
 function put(type,x,z,w,d){
  fixtures.push([x,z,w,d]);furniture.push({type,x,z,w,d})
 }
 for(const s of [-1,1]){
  const type=s<0?room.left:room.right
  put(type,s*4.74,-3.42,2.77,1.21)
  const open=hash>>(s<0?7:9)&3
  if(open!==1)put(type,s*5.2,-1.55,1.95,1.04)
  if(open!==2)put(['seat','table','cases'][open%3],s*4.53,2.78,2.87,1.04)
 }
 const blocks=fixtures.map(([x,z,w,d])=>[x-w/2-.28,x+w/2+.28,z-d/2-.28,z+d/2+.28])
 return {blocks,work,furniture,focus:{x,z:z+d/2+.68}}
}
for(const [id,room] of Object.entries(annexes))Object.assign(room,plan(id,room))
export const floorClear=(room,x,z)=>Math.abs(x)<=6.02&&Math.abs(z)<=3.85&&!room.blocks.some(([l,r,t,b])=>x>l&&x<r&&z>t&&z<b)
function clearSegment(room,a,b){
 for(const [l,r,t,u] of room.blocks){
  let start=0,end=1
  for(const [v,step,lo,hi] of [[a.x,b.x-a.x,l,r],[a.z,b.z-a.z,t,u]]){
   if(!step){if(v<=lo||v>=hi){end=-1;break}continue}
   const x=(lo-v)/step,z=(hi-v)/step
   start=Math.max(start,Math.min(x,z));end=Math.min(end,Math.max(x,z))
  }
  if(start<end-1e-10)return false
 }
 return true
}
// Visibility graph around the corners of the actual furniture. Built on a
// tap, never per frame. A small offset avoids grazing a corner during braking.
export function floorPath(room,from,to){
 if(!floorClear(room,to.x,to.z))return []
 if(clearSegment(room,from,to))return [to]
 const nodes=[from,to]
 for(const [l,r,t,b] of room.blocks)for(const x of [l-.045,r+.045])for(const z of [t-.045,b+.045]){
  if(floorClear(room,x,z))nodes.push({x,z})
 }
 const prev=[],cost=nodes.map(()=>Infinity),used=new Set()
 cost[0]=0
 while(true){
  let i=-1
  for(let n=0;n<nodes.length;n++)if(!used.has(n)&&cost[n]<Infinity&&(i===-1||cost[n]<cost[i]))i=n
  if(i<0)return []
  if(i===1){
   const path=[]
   for(let k=1;k!==0;k=prev[k])path.unshift(nodes[k])
   return path
  }
  used.add(i)
  for(let j=1;j<nodes.length;j++){
   if(used.has(j))continue
   const c=cost[i]+Math.hypot(nodes[i].x-nodes[j].x,nodes[i].z-nodes[j].z)
   if(c<cost[j]&&clearSegment(room,nodes[i],nodes[j])){cost[j]=c;prev[j]=i}
  }
 }
}
