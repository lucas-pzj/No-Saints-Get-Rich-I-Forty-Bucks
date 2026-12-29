import * as T from 'three'
import {junctions,cornerPosts,light,lanes} from './traffic.mjs'
const colors={red:0xff3123,amber:0xffb521,green:0x28ff94}
export function signals({root,city,box,rod,bar,group,stripes}){
 const heads=[],iron=0x32353a
 const bulbs=new T.InstancedMesh(new T.CircleGeometry(.139,14),new T.MeshBasicMaterial(),junctions.length*12)
 const lens=new T.Object3D(),tint=new T.Color()
 root.add(bulbs)
 for(const j of junctions){
  const posts=cornerPosts(j)
  for(const [x,z] of posts){
   rod(city,x,3.1,z,.16,6.2,.16,iron)
   rod(city,x,.38,z,.28,.76,.28,iron)
   rod(city,x,.72,z,.295,.073,.295,0xf5bd50)
  }
  for(const [a,b] of [[0,1],[1,3],[3,2],[2,0]]){
   const [x,z]=posts[a],[u,v]=posts[b]
   bar(city,[x,6.05,z],[u,6.05,v],.042,iron)
  }
  for(const east of [false,true])for(const dir of [-1,1]){
   const x=j.x+dir*(east?(j.x?5.65:6.62):1.85),z=j.z+dir*(east?-1.85:5.31)
   const angle=east?-dir*Math.PI/2:dir>0?Math.PI:0
   const head=group(city,x,5.25,z,angle)
   box(head,0,0,0,.53,1.31,.31,0xc58b29)
   box(head,0,0,.164,.455,1.242,.036,0x15191b)
   box(head,0,.692,0,.084,.25,.084,iron)
   const first=heads.length*3
   for(let i=0;i<3;i++){
    const y=.39-i*.39
    box(head,0,y+.168,.257,.337,.036,.202,iron)
    lens.rotation.y=angle
    lens.position.set(x+Math.sin(angle)*.194,5.25+y,z+Math.cos(angle)*.194)
    lens.updateMatrix();bulbs.setMatrixAt(first+i,lens.matrix)
   }
   heads.push({j,east,first})
   if(east)box(city,j.x-dir*7.61,-.098,j.z-dir*1.95,.23,.012,3.54,0xe9dcc9,stripes)
   else if(j.x)box(city,j.x+dir*1.95,-.098,j.z-dir*4.86,3.54,.012,.23,0xe9dcc9,stripes)
  }
 }
 let previous=-1
 return clock=>{
  if(Math.floor(clock)===previous)return
  previous=Math.floor(clock)
  for(const {j,east,first} of heads){
   const on=light(j,clock,east)
   for(const [i,name] of ['red','amber','green'].entries()){
    tint.setHex(colors[name]);if(name!==on)tint.multiplyScalar(.032)
    bulbs.setColorAt(first+i,tint)
   }
  }
  bulbs.instanceColor.needsUpdate=true
 }
}

// Share each car's baked geometry across the fleet and batch its brake lamps.
export function fleetRenderer(root,templates,mobile){
 const batches=templates.map(({g})=>{
  root.remove(g)
  const meshes=g.children.map(o=>{
   const m=new T.InstancedMesh(o.geometry,o.material,lanes.length)
   m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow
   m.frustumCulled=false;root.add(m);return m
  })
  return {meshes,count:0}
 })
 const lamps=new T.InstancedMesh(new T.BoxGeometry(.37,.105,.032),new T.MeshBasicMaterial({color:0xff2515}),lanes.length*2)
 lamps.frustumCulled=false;root.add(lamps)
 const mat=new T.Matrix4(),local=new T.Matrix4(),lamp=new T.Matrix4()
 return (cars,pos)=>{
  lamps.count=0
  for(const b of batches)b.count=0
  for(const [i,c] of cars.entries()){
   if(mobile&&Math.hypot(pos.x-c.x,pos.z-c.z)>74)continue
   const b=batches[i%batches.length]
   mat.makeRotationY(c.angle).setPosition(c.x,-.105,c.z)
   for(const mesh of b.meshes)mesh.setMatrixAt(b.count,mat)
   b.count++
   if(c.braking)for(const k of [-1,1]){
    local.makeTranslation(k*.64,.75,-2.523)
    lamps.setMatrixAt(lamps.count++,lamp.multiplyMatrices(mat,local))
   }
  }
  lamps.instanceMatrix.needsUpdate=true
  for(const b of batches)for(const m of b.meshes){
   m.visible=b.count>0;m.count=b.count
   if(m.visible)m.instanceMatrix.needsUpdate=true
  }
 }
}
