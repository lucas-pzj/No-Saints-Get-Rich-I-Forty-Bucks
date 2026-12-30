import {flooring} from './flooring.mjs'
import {makeAnnex} from './annex.mjs'
import {annexes} from './floors.mjs'
import {landing} from './doors.mjs'
import * as T from 'three'
export const counters={motel:'Prendre la chambre',vinyl:'Parler à Inés',diner:'Lire le menu'}
import {makeVenue} from './venues.mjs'
import {services,roomNames} from './places.mjs'
export {desk,insideOK} from './places.mjs'
export const stores={...counters,...services}
export function shops(surface,pool){
 const root=new T.Group(),drawers={},rooms={},mats=new Map(),cube=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,20)
 const cream=0xffe6b9,brass=0xc99758,wood=0x663832,ink=0x212433
 for(const [id,title,accent,trim] of [['motel','PALMERA',0x127774,0xf18d64],['vinyl','MARÉA',0x492c56,0xf19c32],['diner','BLUEBIRD',0x296780,0xd94743]]){
  const g=rooms[id]=new T.Group();root.add(g)
  function box(x,y,z,w,h,d,c,geo=cube){
   if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.65}))
   let m=new T.Mesh(geo,mats.get(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.receiveShadow=true;m.castShadow=h>.09;g.add(m);return m
  }
  function label(x,y,z,w,h,text,bg,fg){
   let a=surface(768,144),p=a.getContext('2d')
   p.fillStyle=bg;p.fillRect(0,0,768,144);p.fillStyle=fg;p.textAlign='center';p.font='bold 104px sans-serif';p.fillText(text,384,110,740)
   let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
   let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));m.position.set(x,y,z);g.add(m);return m
  }
  g.userData.base=box(0,-.12,0,11.4,.22,7.4,wood)
  const tiles=new T.InstancedMesh(cube,flooring(id!=='diner',o=>o),160)
  const tile=new T.Object3D()
  tile.scale.set(.694,.04,.714)
  for(let i=0;i<16;i++)for(let j=0;j<10;j++){
   tile.position.set((i-7.5)*.7,-.02,(j-4.5)*.72);tile.updateMatrix()
   tiles.setMatrixAt(i*10+j,tile.matrix)
   tiles.setColorAt(i*10+j,new T.Color(id==='diner'?((i+j)%2?cream:ink):((i+j)%2?0xb87752:0xc78760)))
  }
  tiles.receiveShadow=true;g.add(tiles);g.userData.floorMesh=tiles
  box(0,2.1,-3.62,11.4,4.2,.19,accent)
  for(let y of [3.29,3.54,4.07])box(0,y,-3.49,11.17,.071,.085,y===3.54?cream:brass)
  for(let a of [-1,1]){
   box(a*5.61,2.1,0,.18,4.2,7.22,accent)
   for(let z of [-2.46,.21,2.88]){
    box(a*5.473,3.18,z,.09,1.23,2.28,wood)
    for(let i=0;i<5;i++)box(a*5.393,2.775+i*.21,z,.066,.148,2.11,i%2?trim:cream)
   }
   for(let x of [a*2.35,a*4.74]){
    box(x,3.79,-1.62,.052,.82,.052,wood)
    box(x,3.41,-1.62,.53,.26,.53,brass,round)
    box(x,3.27,-1.62,.49,.06,.49,cream,round)
   }
   for(let y of [.15,1.7,2.24])box(a*5.49,y,0,.09,.09,7.2,brass)
   box(a*3.71,.19,3.55,3.75,.38,.16,accent)
   for(let z of [-1.0,2.24]){
    box(a*4.18,.39,z,2.65,.78,1.37,wood)
    box(a*4.18,.79,z,2.69,.09,1.42,cream)
    if(id==='diner'){
     box(a*4.17,1.08,z+Math.sign(z)*.54,2.6,.58,.27,trim)
     box(a*4.17,.89,z,2.6,.18,.92,trim)
    }else if(id==='vinyl'){
     for(let i=0;i<5;i++)for(let k=0;k<6;k++)
      box(a*(3.22+i*.48),1.01,z+k*.17-.45,.43,.48,.055,[trim,cream,ink,accent,0x409490][(k+i)%5]).rotation.x=-.26
    }else{
     box(a*4.17,1.04,z,2.55,.37,1.24,accent)
     for(let i=0;i<3;i++)box(a*(3.39+i*.78),1.3,z,.72,.16,.68,i===1?trim:cream).rotation.y=.15
    }
   }
   for(let i=0;i<4;i++){
    let x=a*(2.45+i*.79)
    box(x,2.17,-3.5,.74,1.69,.1,brass)
    box(x,2.17,-3.425,.65,1.59,.07,id==='motel'?0xfaa773:cream)
    if(id==='vinyl'){
     for(let y of [1.8,2.52]){
      box(x,y,-3.36,.59,.056,.59,ink,round).rotation.x=Math.PI/2
      box(x,y,-3.32,.22,.055,.22,i%2?accent:trim,round).rotation.x=Math.PI/2
     }
    }else if(id==='motel'){
     box(x,1.78,-3.36,.65,.76,.07,0x388891)
     box(x,2.48,-3.36,.42,.05,.42,cream,round).rotation.x=Math.PI/2
    }else for(let j=0;j<6;j++)box(x,1.64+j*.2,-3.35,.49,.055,.06,j%3?accent:trim)
   }
  }
  box(0,.54,-1.92,5.48,1.08,1.04,accent)
  for(let i=-13;i<=13;i++)box(i*.2,.51,-1.39,.05,.94,.045,wood)
  box(0,1.09,-1.92,5.62,.12,1.19,cream)
  box(0,1,-1.36,5.53,.06,.09,brass)
  box(1.63,1.33,-1.92,.76,.36,.6,ink)
  box(1.63,1.56,-2.09,.73,.19,.24,brass)
  for(let i=0;i<6;i++)box(1.38+i*.1,1.52,-1.78,.07,.05,.16,cream)
  if(id==='motel'){
   for(let i=0;i<8;i++){box(-2+i*.18,1.3,-1.81,.12,.32,.44,i%2?trim:accent)}
   box(-.63,1.23,-1.7,.24,.16,.24,brass,round)
  }else if(id==='vinyl'){
   box(-1.5,1.22,-1.89,1.28,.14,.95,wood)
   box(-1.58,1.31,-1.89,.84,.05,.84,ink,round)
   box(-1.58,1.35,-1.89,.26,.04,.26,trim,round)
   box(-1.19,1.39,-1.94,.04,.04,.68,cream).rotation.y=-.3
  }else for(let i=0;i<5;i++)box(-1.94+i*.29,1.32,-1.91,.22,.34,.22,i%2?trim:brass,round)
  label(0,2.49,-3.48,3.85,.85,title,'#241f35','#ffdb92')
  box(0,1.96,-3.46,3.82,.06,.06,trim)
  // Batch repeated tiles, furniture and records by geometry and material.
  const batches=new Map()
  for(const m of g.children){
   if(m.material.map)continue
   const key=m.geometry.id+'-'+m.material.id
   if(!batches.has(key))batches.set(key,[])
   batches.get(key).push(m)
  }
  for(const list of batches.values()){
   if(list.length<2)continue
   const batch=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
   list.forEach((m,i)=>{m.updateMatrix();batch.setMatrixAt(i,m.matrix);g.remove(m)})
   batch.castShadow=list.some(m=>m.castShadow);batch.receiveShadow=true;g.add(batch)
  }
  const drawer=drawers[id]=new T.Group()
  drawer.position.set(1.63,1.22,-1.91)
  g.add(drawer)
  const tray=box(0,0,0,.7,.073,.51,ink)
  drawer.add(tray)
  for(let i=0;i<3;i++)drawer.add(box((i-1)*.21,.048,.11,.17,.03,.24,0x70a481))
  label(0,.015,2.98,2.2,.51,'SORTIE','#222639','#ffe5bb').rotation.x=-Math.PI/2
 }
 // The three original shops share their stock and materials. Load only one
 // additional interior, retaining it on exit for a quick return through the door.
 let current,active
 const door=landing(surface)
 const back=new T.Group()
 root.add(back)
 for(const [x,y,z,w,h,d,c] of [[0,2.1,3.62,11.4,4.2,.19,wood],[0,4.28,0,11.4,.2,7.44,cream],[0,1.38,3.45,2.27,2.76,.18,ink],[0,1.49,3.34,2,2.32,.04,0x598992],[0,1.49,3.29,.07,2.38,.05,brass]]){
  const m=new T.Mesh(cube,mats.get(c)||new T.MeshStandardMaterial({color:c}))
  m.position.set(x,y,z);m.scale.set(w,h,d);back.add(m)
 }
 return {root,rooms,show(id,reaction=0,t=0,first=false,actor){
  if(drawers[id])drawers[id].position.z=-1.91+.53*Math.max(0,Math.min(1,(reaction-.58)*4))
  back.visible=first&&Object.hasOwn(counters,id)
  if(id!==current&&(Object.hasOwn(services,id)||Object.hasOwn(roomNames,id)||Object.hasOwn(annexes,id))){
   if(active){
    root.remove(active.root);delete rooms[current];active.dispose()
   }
   current=id;active=annexes[id]?makeAnnex(id,surface,pool):makeVenue(id,surface,pool)
   rooms[id]=active.root;root.add(active.root)
  }
  for(const key in rooms)rooms[key].visible=id===key
  if(rooms[id]){
   if(door.root.parent!==rooms[id])rooms[id].add(door.root)
   door.update(id,actor?.opening||0)
  }
  if(active&&id===current){active.update(t,first,actor?.enabled,actor);return active.host}
  return false
 }}
}
