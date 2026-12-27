import * as T from 'three'
export function showroom(pool){
 const room=new T.Scene(),eye=new T.PerspectiveCamera(29,2.1,.1,45)
 room.background=new T.Color(0x24414b)
 const deck=new T.Mesh(new T.CylinderGeometry(3.43,3.54,.16,64),new T.MeshStandardMaterial({color:0x859591,roughness:.74}))
 deck.position.y=-.09
 room.add(deck,new T.HemisphereLight(0xfff6df,0xbad1de,1.7))
 for(const [x,y,z,c] of [[-5,6,6,0xffe6c6],[3,4,-3,0xaccfff]]){
  const light=new T.DirectionalLight(c,2.05)
  light.position.set(x,y,z);room.add(light)
 }
 const band=new T.Mesh(new T.TorusGeometry(3.26,.023,6,96),new T.MeshBasicMaterial({color:0xffcb70}))
 band.rotation.x=Math.PI/2;room.add(band)
 const models=new Map()
 return (renderer,canvas,id,finish,angle)=>{
  const item=pool.list[id]
  if(!models.has(id)){
   const car=item.parked.clone()
   car.position.set(0,0,0);models.set(id,car)
  }
  const car=models.get(id)
  room.add(car);car.visible=true;car.rotation.y=angle
  eye.position.set(0,2.35,6.6);eye.lookAt(0,.71,0)
  const src=renderer.domElement,ratio=canvas.width/canvas.height
  const w=Math.min(src.width,src.height*ratio),h=w/ratio
  eye.aspect=src.width/src.height;eye.fov=2*Math.atan(Math.tan(.247)*src.height/h)*180/Math.PI;eye.updateProjectionMatrix()
  const original=item.colorize(finish)
  try{
   renderer.render(room,eye)
   canvas.getContext('2d').drawImage(src,(src.width-w)/2,(src.height-h)/2,w,h,0,0,canvas.width,canvas.height)
  }finally{item.colorize(original);room.remove(car)}
 }
}
