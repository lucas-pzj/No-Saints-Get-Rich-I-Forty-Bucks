import * as T from 'three'
import {clamp,ease} from './game.mjs'
import {landingLoad,smooth} from './motion.mjs'
import {strides} from './stride.mjs'
const v=(...p)=>new T.Vector3(...p),Q=T.Quaternion,tau=2*Math.PI
export function actor(asset,withShadows=true){
 const anchor=new T.Group(),model=asset.scene,body=new T.Group()
 anchor.add(body);body.add(model)
 const bones={},base={},faces=[]
 model.updateMatrixWorld(true)
 model.traverse(o=>{
  if(o.isBone){bones[o.name]=o;base[o.name]={rot:o.quaternion.clone(),parent:o.parent.getWorldQuaternion(new Q()).invert()}}
  if(o.isMesh){
   o.frustumCulled=false;o.castShadow=withShadows;o.receiveShadow=true
   if(o.material?.alphaTest>0){o.material.alphaToCoverage=true;o.material.map.anisotropy=4}
   if(o.morphTargetInfluences)faces.push(o)
  }
 })
 // On the V8 skin the inner thumbs share some chest weights. Keep them
 // attached to the palm even when reaching away from the torso.
 const skin=model.getObjectByName('Jayley')
 if(skin?.isSkinnedMesh){
  const {position,skinWeight,skinIndex}=skin.geometry.attributes
  const wrists=['MainR','MainL'].map(n=>skin.skeleton.bones.indexOf(bones[n]))
  for(let i=0;i<position.count;i++)if(position.getY(i)<.904&&Math.abs(position.getX(i))>.165){
   skinIndex.setXYZW(i,wrists[+(position.getX(i)>0)],0,0,0)
   skinWeight.setXYZW(i,1,0,0,0)
  }
  skinWeight.needsUpdate=skinIndex.needsUpdate=true
 }
 let mixer=new T.AnimationMixer(model),clip=mixer.clipAction(asset.animations[0]);clip.play()
 const duff=new T.Group(),pack=new T.Group();body.add(duff);duff.add(pack)
 function mesh(p,g,c,x,y,z){let a=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.82}));a.position.set(x,y,z);p.add(a);a.castShadow=withShadows;return a}
 let olive=0x5d5842
 pack.position.set(-.347,.895,-.172);pack.rotation.x=.22
 let main=mesh(pack,new T.CapsuleGeometry(.155,.304,5,12),olive,0,0,0);main.rotation.x=Math.PI/2;main.scale.x=.8
 for(let s of [-1,1]){
  let loop=mesh(pack,new T.TorusGeometry(.154,.014,5,20),0x433322,0,0,s*.14);loop.scale.x=.83
  let rim=mesh(pack,new T.TorusGeometry(.142,.006,5,20),0xb99167,0,0,s*.218);rim.scale.x=.83
 }
 mesh(pack,new T.BoxGeometry(.012,.062,.105),0xb59a68,-.128,0,.002)
 const feet=strides(bones,body)
 // Rings and seams remain attached to the bag. The two strap anchors follow
 // the hip and the opposite shoulder with a damped lag when direction changes.
 const rest=[v(),v(-.197,1.158,-.169),v(.08,1.428,-.147),v(.14,1.536,-.052),v(.146,1.55,.034),v(.113,1.485,.147),v(.032,1.368,.197),v(-.133,1.195,.172),v()]
 const points=rest.map(p=>p.clone()),curve=new T.CatmullRomCurve3(points)
 const seg=28,sides=6,geo=new T.TubeGeometry(curve,seg,.022,sides,false)
 const belt=mesh(duff,geo,0x554634,0,0,0);belt.frustumCulled=false
 const buckle=mesh(duff,new T.BoxGeometry(.061,.053,.04),0xc39c64,.041,1.344,.188)
 const thoraxInv=bones.Thorax.matrixWorld.clone().invert(),local=new T.Matrix4(),pt=v(),tan=v(),u=v(),w=v(),n=v()
 function fitStrap(){
  bones.Thorax.updateWorldMatrix(true,false)
  local.copy(body.matrixWorld).invert().multiply(bones.Thorax.matrixWorld).multiply(thoraxInv)
  pack.updateMatrix()
  points[0].set(0,.106,-.153).applyMatrix4(pack.matrix)
  points.at(-1).set(0,.11,.155).applyMatrix4(pack.matrix)
  for(let i=1;i<points.length-1;i++)points[i].copy(rest[i]).applyMatrix4(local)
  points[1].lerp(points[0],.14)
  points[7].lerp(points[8],.12)
  buckle.position.copy(points[6]);buckle.quaternion.setFromRotationMatrix(local);buckle.rotateZ(-.66)
  const {position,normal}=geo.attributes
  u.set(.85,-.54,0)
  for(let i=0;i<=seg;i++){
   curve.getPoint(i/seg,pt);curve.getTangent(i/seg,tan)
   w.crossVectors(tan,u).normalize();u.crossVectors(w,tan)
   for(let j=0;j<=sides;j++){
    const a=tau*j/sides,k=i*(sides+1)+j
    n.copy(u).multiplyScalar(-Math.cos(a)).addScaledVector(w,Math.sin(a))
    normal.setXYZ(k,n.x,n.y,n.z)
    n.multiplyScalar(.018).add(pt)
    position.setXYZ(k,n.x,n.y,n.z)
   }
  }
  position.needsUpdate=normal.needsUpdate=true
 }
 const parcel=new T.Group();body.add(parcel)
 mesh(parcel,new T.BoxGeometry(.082,.211,.218),0xb98d56,0,0,0)
 mesh(parcel,new T.BoxGeometry(.087,.012,.22),0xfbcc8d,0,.044,0)
 mesh(parcel,new T.BoxGeometry(.085,.213,.012),0x745637,0,0,.027)
 mesh(parcel,new T.BoxGeometry(.004,.061,.118),0xffe6bd,-.043,-.043,.026)
 const carryAt=v(),anchorInverse=new T.Matrix4(),e=new T.Euler(),q=new Q(),r=new Q()
 const idle=Object.values(bones).map(b=>[b,b.quaternion.clone()])
 let swing=0,swingV=0,lateral=0,latV=0,weight=0
 function rotate(name,x,y=0,z=0,mix=1){
  const bone=bones[name],basePose=base[name]
  q.setFromEuler(e.set(x,y,z,'YXZ')).premultiply(basePose.parent).multiply(r.copy(basePose.parent).invert()).multiply(basePose.rot)
  bone.quaternion.slerp(q,mix)
 }
 const gloves=['L','R'].map(side=>{
  const hand=bones['Main'+side],scale=hand.scale.clone()
  const mitt=mesh(body,new T.SphereGeometry(.089,16,12),0xa32a22,0,0,0)
  mitt.visible=false
  return {hand,scale,mitt,arm:bones['AvantBras'+side]}
 })
 function update(dt,s,m,t){
  for(const g of gloves){g.mitt.visible=false;g.hand.scale.copy(g.scale)}
  for(const [bone,q0] of idle)bone.quaternion.copy(q0)
  mixer.update(dt)
  for(const [bone,q0] of idle)q0.copy(bone.quaternion)
  anchor.position.set(s.x,m.y,s.z);anchor.rotation.y=s.angle
  let phase=tau*m.phase,run=m.pace,air=m.airborne?Math.sin(Math.PI*m.travel):0
  let dive=m.airborne?smooth(0,.27,m.travel)*(1-smooth(.62,1,m.travel)):0
  const load=m.load,impact=landingLoad(m),h=m.effort*(1-dive)
  const stride=Math.cos(phase-.11),beat=Math.sin(phase)
  const bend=load*.198+.276*impact+air*(m.vault?.318:.128)
  const twist=stride*h*.136,lean=m.tilt+m.bank*.025,turn=clamp(m.turn*.038,-.32,.32)
  duff.visible=s.home?s.step>=2:!s.room
  parcel.visible=!s.home&&s.job==='carry'
  feet.place(s,m)
  weight=clamp(h+load+impact+air*2+Math.abs(turn)*2+Math.abs(lean)*3,0,1)
  rotate('Colonne',(.044+.122*run)*h+bend*.67+lean*.67,twist+.26*turn,m.bank*.49-.041*beat*h,weight)
  rotate('Thorax',.035*run*h+.44*bend+lean*.24,twist*.84+.32*turn,.039*beat*h+.27*m.bank,weight)
  rotate('Cou',-.114*run*h-.54*bend-.39*lean,-twist*.45+.29*turn,-m.bank*.39,weight)
  rotate('Tete',-.019*h-.045*run*h-.26*bend-.24*lean-.034*impact,-twist*.43+turn*.35,-.28*m.bank,weight)
  for(const [k,suf] of [[1,'L'],[-1,'R']]){
   const f=stride*k,back=k*m.leg===1,side=k<0,loaded=duff.visible&&side
   let reach=(.381+.283*run)*(loaded?.75:1)
   let upper=h*(reach*f+.073+.354*run)
   let lower=(-.069-.733*run-.121*Math.max(0,-f))*h
   let wide=(.012+.033*run)*h+(loaded?.179:0)
   upper+=.74*load+.19*impact
   upper=ease(upper,back?.82:-.708,dive)
   lower=ease(lower,back?-.42:-.783,dive)
   wide+=.186*impact+air*(m.vault?.568:.356)
   if(parcel.visible&&side){upper=.265+.082*f*h;lower=-1.42;wide=-.011}
   rotate('Clavicule'+suf,0,.024*f*h,.034*k*(air-.41*impact),weight)
   rotate('Bras'+suf,upper,-k*.071*h,k*wide,loaded||parcel.visible&&side?1:weight)
   rotate('AvantBras'+suf,lower,-k*.092*run*h,0,parcel.visible&&side?1:weight)
   rotate('Main'+suf,.086*f*run*h,k*.079*h,0,weight)
  }
  if(parcel.visible){
   body.updateWorldMatrix(true,false)
   anchorInverse.copy(body.matrixWorld).invert()
   bones.MainR.getWorldPosition(carryAt).applyMatrix4(anchorInverse)
   parcel.position.copy(carryAt).add(work.set(.048,.05,-.049))
   parcel.rotation.set(.071+.055*beat*h,.045,.093)
  }
  if(duff.visible){
   // Spring integration is substepped so the strap stays stable at low frame rates.
   const N=Math.max(1,Math.ceil(dt*120)),step=dt/N
   for(let j=0;j<N;j++){
    swingV+=(112*(.119*beat*h+.41*lean+.24*air-.227*impact-swing)-13*swingV)*step
    swing+=swingV*step
    latV+=(125*(.128*stride*h+.73*m.bank-lateral)-15*latV)*step
    lateral+=latV*step
   }
   pack.position.set(-.348-Math.abs(lateral)*.085,.891+.03*beat*h+.047*air-.033*impact,-.198-.31*swing)
   pack.rotation.set(.191+.086*stride*h+.46*swing,lateral,.039*beat*h+.19*lateral)
   fitStrap()
  }
 }
 function fightPose({hit,right,hook,guard,slip,hurt}){
  duff.visible=parcel.visible=false
  rotate('Colonne',.09+.34*slip-.18*hurt,(right?1:-1)*.26*hit,.19*slip)
  rotate('Thorax',.06-.18*hurt,(right?1:-1)*.3*hit,0)
  rotate('Tete',-.12-.14*hurt,0,0)
  for(const [k,suf] of [[1,'L'],[-1,'R']]){
   const p=(right?-1:1)===k?hit:0
   rotate('Bras'+suf,-.66-.18*guard-.97*p,-k*.12,k*(.05+(hook?.85:.06)*Math.sin(Math.PI*p)))
   rotate('AvantBras'+suf,-2.16+1.98*p,k*.1,0)
   rotate('Main'+suf,.08,0,0)
  }
  body.updateWorldMatrix(true,false)
  anchorInverse.copy(body.matrixWorld).invert()
  for(const {hand,scale,mitt,arm} of gloves){
   hand.scale.copy(scale).multiplyScalar(.42)
   hand.getWorldPosition(mitt.position).applyMatrix4(anchorInverse)
   arm.getWorldPosition(work).applyMatrix4(anchorInverse)
   mitt.position.addScaledVector(work.sub(mitt.position).normalize(),-.056)
   mitt.visible=true
  }
 }
 function sit(c,dt){
  duff.visible=parcel.visible=false
  for(const [bone,q0] of idle)bone.quaternion.copy(q0)
  mixer.update(dt)
  for(const [bone,q0] of idle)q0.copy(bone.quaternion)
  const co=Math.cos(c.angle),si=Math.sin(c.angle)
  anchor.position.set(c.x+.417*co-.26*si,c.y-.52,c.z-.417*si-.26*co)
  anchor.rotation.y=c.angle
  body.position.set(0,0,0);body.rotation.x=0
  bones.Bassin.quaternion.identity()
  rotate('Colonne',-.12+c.pitch)
  rotate('Thorax',.052,-c.steer*.19,c.roll*.36)
  rotate('Cou',.05,-c.steer*.23);rotate('Tete',.031,c.steer*.53)
  for(let k of [-1,1]){
   let f=k===1?'L':'R'
   rotate('Cuisse'+f,-1.62,0,.03*k)
   rotate('Jambe'+f,1.18);rotate('Pied'+f,.3)
   rotate('Bras'+f,-.58+c.steer*k*.34,0,k*.041)
   rotate('AvantBras'+f,-.91,c.steer*.42)
  }
 }
 const work=v()
 return {anchor,update,fightPose,sit,model,feet:feet.legs,duff,parcel,body}
}
