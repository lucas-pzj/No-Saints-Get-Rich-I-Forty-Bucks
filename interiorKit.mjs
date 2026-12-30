import {flooring} from './flooring.mjs'
import * as T from 'three'
const PI=Math.PI,ink=0x172334,ivory=0xffedc6
const hex=c=>'#'+c.toString(16).padStart(6,'0')
export function interiorKit(id,surface){
 const root=new T.Group(),pieces=[],resources=new Set(),ticks=[]
 function own(m){resources.add(m);return m}
 const cube=own(new T.BoxGeometry()),drum=own(new T.CylinderGeometry(.5,.5,1,20)),egg=own(new T.SphereGeometry(.5,id==='florist'?6:12,id==='florist'?4:8)),ring=own(new T.TorusGeometry(.44,.06,7,30))
 const matte=own(new T.MeshStandardMaterial({roughness:.72})),light=own(new T.MeshBasicMaterial())
 const add=(geo,x,y,z,w,h,d,c,lit=false)=>{
  const o=new T.Object3D()
  o.position.set(x,y,z);o.scale.set(w,h,d)
  pieces.push({geo,o,c,lit})
  return o
 }
 const box=(...args)=>add(cube,...args),cyl=(...args)=>add(drum,...args),oval=(...args)=>add(egg,...args)
 function tile(wood,...args){
  box(...args)
  pieces.at(-1).finish=wood?'wood':'stone'
 }
 const disc=(x,y,z,w,d,c,glow=false)=>{const o=cyl(x,y,z,w,d,w,c,glow);o.rotation.x=PI/2;return o}
 const hoop=(x,y,z,w,c,lit=false)=>add(ring,x,y,z,w,w,w,c,lit)
 function bar(a,b,width,c,lit=false){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),p=u.clone().lerp(v,.5)
  const o=cyl(p.x,p.y,p.z,width,u.distanceTo(v),width,c,lit)
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.sub(u).normalize())
 }
 function sign(x,y,z,w,h,msg,bg=ink,fg=ivory){
  const a=surface(640,128),p=a.getContext('2d')
  p.fillStyle=hex(bg);p.fillRect(0,0,640,128)
  p.fillStyle=hex(fg);p.textAlign='center';p.font='bold 86px sans-serif';p.fillText(msg,320,96,610)
  const map=own(new T.CanvasTexture(a));map.colorSpace=T.SRGBColorSpace
  const mesh=new T.Mesh(own(new T.PlaneGeometry(w,h)),own(new T.MeshBasicMaterial({map})))
  mesh.position.set(x,y,z);root.add(mesh);return mesh
 }
 function spin(x,y,z,w,h,d,c,speed){
  const o=new T.Mesh(cube,own(new T.MeshStandardMaterial({color:c})))
  o.position.set(x,y,z);o.scale.set(w,h,d);root.add(o)
  ticks.push(t=>{o.rotation.y=t*speed});return o
 }
 // Keep the draw count independent of shelf, bottle and locker counts.
 const finishes={}
 function batch(parts,target){
  const groups=new Map()
  for(let p of parts){
   const key=p.finish||p.geo.id+'-'+p.lit
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(p)
  }
  for(const list of groups.values()){
   const {geo,lit,finish}=list[0]
   const mat=finish?(finishes[finish]??=flooring(finish==='wood',own)):lit?light:matte
   const mesh=own(new T.InstancedMesh(geo,mat,list.length))
   if(finish)root.userData.floorMesh=mesh
   list.forEach(({o,c},i)=>{o.updateMatrix();mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,new T.Color(c))})
   mesh.castShadow=!lit&&target===root;mesh.receiveShadow=!lit;target.add(mesh)
  }
 }
 return {root,tile,pieces,resources,ticks,own,cube,drum,egg,ring,matte,light,add,box,cyl,oval,disc,hoop,bar,sign,spin,batch}
}
