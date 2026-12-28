import * as T from 'three'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {tailor} from './wardrobe.mjs'
export function fitting(asset){
 const room=new T.Scene(),eye=new T.PerspectiveCamera(29,1,.05,30)
 room.background=new T.Color(0x193b43)
 const figure=clone(asset.scene)
 figure.traverse(o=>{
  if(o.isMesh&&o.material.emissive){
   o.material=o.material.clone()
   o.material.emissive.set(0)
  }
 })
 const style=tailor(figure)
 const mixer=new T.AnimationMixer(figure)
 mixer.clipAction(asset.animations[0]).play()
 mixer.update(.4)
 const deck=new T.Mesh(new T.CylinderGeometry(.81,.85,.1,64),new T.MeshStandardMaterial({color:0xc2a37d}))
 deck.position.y=-.065
 room.add(figure,deck,new T.HemisphereLight(0xfff6e8,0xc3e3ed,1.6))
 for(const [x,y,z,c] of [[-3,5,4,0xffe6ca],[3,3,-3,0xffbd80]]){
  const light=new T.DirectionalLight(c,2.2)
  light.position.set(x,y,z);room.add(light)
 }
 return (r,canvas,look,angle)=>{
  style(look)
  eye.position.set(Math.sin(angle)*4,1.06,Math.cos(angle)*4)
  eye.lookAt(0,.92,0)
  const src=r.domElement,w=Math.min(src.width,src.height*canvas.width/canvas.height),h=w*canvas.height/canvas.width
  eye.aspect=src.width/src.height;eye.fov=2*Math.atan(.275*src.height/h)*180/Math.PI;eye.updateProjectionMatrix()
  r.render(room,eye)
  canvas.getContext('2d').drawImage(src,(src.width-w)/2,(src.height-h)/2,w,h,0,0,canvas.width,canvas.height)
 }
}
