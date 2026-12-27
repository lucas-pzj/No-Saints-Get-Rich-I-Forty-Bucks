import * as T from 'three'
import {warning} from './boxing.mjs'
const v=(...p)=>new T.Vector3(...p),up=v(0,1,0),pi=Math.PI
export function ring(){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.05,30)
 scene.background=new T.Color(0x101a28)
 scene.fog=new T.FogExp2(0x18202d,.072)
 const sphere=new T.SphereGeometry(.5,16,12),cube=new T.BoxGeometry(),mats=new Map()
 function part(parent,color,w,h,d,x=0,y=0,z=0,geo=sphere){
  if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.65}))
  const m=new T.Mesh(geo,mats.get(color));m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m
 }
 const box=(...a)=>part(scene,...a,cube)
 const ivory=0xffedd2,dark=0x171929,red=0xe63932,blue=0x207cca
 scene.add(new T.HemisphereLight(0xffeed9,0xa0b9cf,1.65))
 for(const [x,z,c] of [[-2,3,0xffdbac],[1,-3,0x88ccff]]){
  const light=new T.DirectionalLight(c,2.4);light.position.set(x,4,z);scene.add(light)
 }
 box(0x285365,6,.22,6,0,-.11,0)
 for(let i=0;i<3;i++){
  const line=new T.Mesh(new T.RingGeometry(1.23+i*.06,1.26+i*.06,96),new T.MeshBasicMaterial({color:0xbcb89f}))
  line.rotation.x=-pi/2;line.position.y=.003;scene.add(line)
 }
 for(let a of [-1,1]){
  for(let z of [-2.9,2.9])box(a<0?red:blue,.16,1.7,.16,a*2.9,.85,z)
  for(let [i,c] of [blue,ivory,ivory,red].entries()){
   box(c,.032,.032,5.8,a*2.9,.39+i*.31,0)
   if(a===1)box(c,5.8,.032,.032,0,.39+i*.31,-2.9)
  }
  for(let i=0;i<6;i++)box(0x1d303d,.42,4,.28,a*(.56+i*1.1),2,-6.2)
  for(let y of [2.4,2.58,2.76])box(0xffc880,2.7,.045,.12,a*2.4,y,-6)
 }
 for(let i=-9;i<=9;i++){
  const y=.81+.11*Math.cos(i*13)
  part(scene,i%3?0x344452:0x9c5e40,.25,.31,.26,i*.52,y,-4.6)
  part(scene,0x233145,.51,.73,.4,i*.52,y-.48,-4.6)
 }
 function fighter(side,skin,kit,glove){
  const root=new T.Group();scene.add(root);root.rotation.y=side*pi/2
  const body=new T.Group();root.add(body)
  const m=(...a)=>part(body,...a)
  m(kit,.43,.63,.3,0,.31,0);m(kit,.54,.32,.32,0,.46,0)
  const waist=part(root,kit,.37,.34,.30,0,1.04,0)
  m(skin,.16,.27,.15,0,.62,.045)
  m(skin,.24,.307,.259,0,.77,.072);m(skin,.19,.156,.186,0,.704,.115)
  m(dark,.26,.15,.28,0,.877,.052)
  m(skin,.05,.07,.07,0,.756,.203)
  for(let a of [-1,1])m(dark,.028,.017,.024,a*.05,.782,.192)
  if(side===1){
   m(0x432d24,.102,.024,.022,0,.713,.204)
   m(0x352623,.245,.242,.123,0,.798,-.016)
   for(let i=-2;i<=2;i++)m(0x352623,.088,.12,.125,i*.044,.9+.014*Math.cos(i),.123)
  }
  part(root,dark,.415,.32,.31,0,.875,0)
  part(root,ivory,.42,.09,.318,0,.97,0)
  part(root,0x1b3943,.78,.008,1.07,0,.005,0)
  const limbs=[]
  for(let a of [-1,1]){
   const link=(c,w)=>part(root,c,w,1,w)
   const z=a*.28
   part(root,kit,.168,.125,.318,a*.18,.067,z+.056)
   part(root,ivory,.17,.055,.32,a*.18,.029,z+.056)
   part(root,0x132b38,.34,.012,.51,a*.18,.008,z)
   limbs.push({a,thigh:link(dark,.224),shin:link(skin,.145),arm:link(skin,.143),fore:link(skin,.118),mitt:part(root,glove,.195,.214,.237),wrap:link(ivory,.135)})
  }
  function bone(m,a,b){
   m.position.lerpVectors(a,b,.5);m.scale.y=a.distanceTo(b)+.083
   m.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize())
  }
  return (time,power,right,hook,guard,slip,hurt)=>{
   const sway=.022*Math.sin(time*5+side)
   const crouch=.17*slip+.053*power
   const reach=.14*power-.12*hurt
   root.position.set(-side*.56,0,0)
   body.position.set(.27*slip,.89+sway-crouch,.03+reach)
   body.rotation.set(.12+.14*power+.31*slip-.32*hurt,(right?1:-1)*power*.48-.19,.2*slip)
   waist.position.lerpVectors(v(0,.92,0),body.position.clone().add(v(0,.26,.02)),.5)
   waist.quaternion.setFromUnitVectors(up,body.position.clone().add(v(0,-.66,.02)).normalize())
   waist.scale.y=.18+body.position.clone().add(v(0,-.66,.02)).length()
   body.updateMatrix()
   for(const l of limbs){
    const a=l.a,p=a===(right?-1:1)?power:0
    const hip=v(a*.108,.88,0),knee=v(a*.18,.48,a*.14+.12+.055*power),foot=v(a*.18,.104,a*.28)
    bone(l.thigh,hip,knee);bone(l.shin,knee,foot)
    const shoulder=v(a*.217,.47,0).applyMatrix4(body.matrix)
    const hand=v(a*(.15-.088*p+(hook?.18*Math.sin(p*pi):0))+.27*slip,1.48+sway+.136*guard+.14*p-crouch,.35+.43*p-.09*guard+reach)
    const elbow=shoulder.clone().lerp(hand,.5)
    const bend=Math.sqrt(Math.max(.003,.328**2-shoulder.distanceToSquared(hand)/4))
    elbow.addScaledVector(v(a*(hook?p*2:.35),-1,-.28).normalize(),bend)
    bone(l.arm,shoulder,elbow);bone(l.fore,elbow,hand)
    bone(l.wrap,hand.clone().lerp(elbow,.45),hand.clone().lerp(elbow,.27))
    l.mitt.position.copy(hand)
   }
  }
 }
 const jay=fighter(1,0xbd7953,0xf5dfb8,red),rival=fighter(-1,0x884a32,0x19699a,blue)
 return (renderer,b,aspect)=>{
  const p=b.punch,f=p?Math.min(p.age/p.contact,(p.len-p.age)/(p.len-p.contact)):0
  jay(b.time,Math.max(0,f),p?.right,p?.hook,b.block&&!p?1:0,Math.sin(pi*b.slip/.46),b.hurt*4)
  const diff=b.next-b.time,after=b.time-(b.lastHit??-2)
  const strike=diff<.19?1-diff/.19:Math.max(0,1-after/.23)
  rival(b.time,strike,!!((diff<.19?b.number:b.number-1)%2),false,warning(b)?0:1,0,b.recoil*5)
  camera.aspect=aspect;camera.updateProjectionMatrix()
  camera.position.set(.31*Math.sin(b.time*.42),1.68,Math.max(4.86,4.24/aspect))
  camera.lookAt(0,.98,0);renderer.render(scene,camera)
 }
}
