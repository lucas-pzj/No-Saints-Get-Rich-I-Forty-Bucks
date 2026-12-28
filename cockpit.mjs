import * as T from 'three'
import {damage} from './mechanics.mjs'
const {PI,sin,cos}=Math
export const cameraNames=['Vue extérieure','Vue capot','Vue conducteur']
export const nextCamera=i=>(i+1)%cameraNames.length
export const gaugeAngle=f=>PI*(.75+1.5*Math.min(1,Math.max(0,f)))
export function readDials(c){
 return [gaugeAngle(Math.abs(c.speed)*3.6/120),gaugeAngle(damage(c)>=100?0:c.rev/8000)]
}
function printPanel(ctx,w,h){
 ctx.fillStyle='#14191b';ctx.fillRect(0,0,w,h)
 for(let i=0;i<2;i++){
  const cx=i?768:256
  ctx.save();ctx.translate(cx,256)
  for(const [r,color] of [[251,'#9b8b73'],[241,'#070e14'],[220,'#192127']]){
   ctx.fillStyle=color;ctx.beginPath();ctx.arc(0,0,r,0,2*PI);ctx.fill()
  }
  ctx.fillStyle='#ffde9e';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='bold 31px sans-serif';ctx.fillText(i?'RPM × 1000':'KM/H',0,108)
  const n=i?40:30
  for(let j=0;j<=n;j++){
   const a=gaugeAngle(j/n)
   ctx.fillStyle=i&&j>32?'#f36037':'#ffdfa1'
   ctx.save();ctx.rotate(a);ctx.fillRect(j%5?200:181,-4,j%5?19:38,8);ctx.restore()
   if(j%5===0){
    ctx.font='bold 40px sans-serif'
    ctx.fillText(String(i?j/5:j*4),144*cos(a),144*sin(a))
   }
  }
  ctx.restore()
 }
}
// One dashboard travels with the active car. The parked fleet keeps its batched interiors.
export function cockpit({box,bar,group,add,bake,texture,lit}){
 const rig=new T.Group(),dash=group(rig),rim=group(rig,.406,.972,.154),screen=group(rig)
 const rubber=0x18181d,metal=0xa7a29b
 box(dash,0,.852,.688,1.66,.156,.548,0x26232a)
 box(dash,0,.902,.411,1.61,.045,.009,0x8e5732)
 box(dash,0,.876,.406,1.61,.006,.008,metal)
 for(const x of [-.61,-.36,.018,.69]){
  box(dash,x,.904,.398,.183,.076,.026,rubber)
  for(let j=0;j<4;j++)box(dash,x,.878+.017*j,.381,.167,.006,.008,0x635f59)
 }
 box(dash,.406,.965,.482,.398,.22,.134,rubber)
 box(dash,.406,1.074,.44,.416,.022,.123,0x343032)
 box(dash,-.02,.834,.369,.27,.078,.073,0x101217)
 box(dash,-.02,.84,.329,.152,.025,.006,0xd18c40,lit)
 for(let k of [-1,1])box(dash,-.02+k*.106,.836,.322,.03,.036,.03,metal)
 for(let j=-3;j<=3;j++)box(dash,-.02+j*.017,.84,.325,.002,.013,.003,0x302215)
 box(dash,-.02,.841,.323,.003,.022,.005,0xf73a16,lit)
 box(dash,-.42,.766,.434,.577,.191,.047,0x28232a)
 box(dash,-.42,.756,.404,.561,.156,.02,0x4a3730)
 box(dash,-.42,.797,.388,.092,.017,.021,metal)
 for(let k of [-1,1]){
  bar(dash,[.406,.912,.298],[.406+k*.195,.916,.296],.014,rubber)
  box(dash,.406+k*.206,.916,.296,.073,.029,.026,rubber)
 }
 bake(dash)
 const map=texture(1024,512,printPanel)
 map.wrapS=map.wrapT=T.ClampToEdgeWrapping
 const panel=new T.Mesh(new T.PlaneGeometry(.356,.178),new T.MeshBasicMaterial({map}))
 panel.rotation.y=PI;panel.position.set(.406,.954,.413);rig.add(panel)
 const needles=[.495,.317].map(x=>{
  const pivot=group(rig,x,.954,.409)
  box(pivot,-.029,0,0,.078,.004,.004,0xff481b,lit)
  box(pivot,0,0,-.004,.012,.012,.01,0xd8b376,lit)
  bake(pivot);return pivot
 })
 add(rim,new T.TorusGeometry(.169,.014,8,44),0,0,0,1,1,1,rubber)
 for(let k of [-1,1]){
  bar(rim,[0,0,0],[.17*k,.016,0],.028,metal)
  bar(rim,[0,0,0],[.074*k,-.156,0],.022,rubber)
 }
 box(rim,0,0,-.011,.142,.074,.044,0x292329)
 box(rim,0,0,-.035,.051,.022,.005,0xb9975a)
 bake(rim)
 const blades=[-.72,-.035].map(x=>{
  const pivot=group(screen,x,0,0)
  bar(pivot,[0,0,.009],[.36,.043,.009],.012,0x29282a)
  box(pivot,.403,.043,0,.494,.019,.016,0x101218)
  bake(pivot);return pivot
 })
 let sweep=0
 function update(car,d,w){
  if(!car){rig.removeFromParent();return}
  if(rig.parent!==car.body)car.body.add(rig)
  const c=d.fleet[d.seat],inside=d.view===2
  dash.visible=panel.visible=inside
  rim.rotation.set(.28,0,-c.steer*5.2)
  const angles=readDials(c)
  needles.forEach((p,i)=>{p.visible=inside;p.rotation.z=angles[i]})
  screen.position.set(0,.914,1.079)
  screen.rotation.x=-Math.atan2(1.095-car.front,car.roof-.885)
  const wet=w?.rain||0
  if(wet>.03)sweep=(1-cos(d.clock*6.6))*.68
  else sweep=0
  for(const blade of blades)blade.rotation.z=.023+sweep
 }
 return {update,rig,blades,rim,needles}
}
