import {stairwell} from './stairwell.mjs'
import {elevation} from './stairs.mjs'
import {optics,promenade} from './optics.mjs'
import {streetTint} from './citylight.mjs'
import {fitting} from './fitting.mjs'
import {tailor} from './wardrobe.mjs'
import {showroom} from './showroom.mjs'
import {climate,lighting,shower} from './weather.mjs'
import {pose} from './duel.mjs'
import {ring} from './ring.mjs'
import {shops} from './shops.mjs'
import {pads} from './island.mjs'
import {lots,trees,fixtures} from './east.mjs'
import * as T from 'three'
import {vehicleState,at} from './drive.mjs'
import {world} from './world.mjs'
import {house} from './house.mjs'
import {actor} from './rig.mjs'
import {motion,landingLoad,floorHeight} from './motion.mjs'
import {obstacles,buildings,parked,clamp,dist,palms,poles} from './game.mjs'
const vec=(...a)=>new T.Vector3(...a)
export function view(r,surface,model,mobile=false,rooms=null){
 let scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.065,255),homeCam=new T.OrthographicCamera()
 let sun=new T.DirectionalLight(0xffce95,2.44),ambient=new T.HemisphereLight(0xe0ebff,0xd39883,1.66)
 scene.add(sun,ambient,sun.target)
 r.outputColorSpace=T.SRGBColorSpace;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
 sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile?1024:2048)
 Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.12,far:115});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.037;sun.shadow.bias=-.00032
 let fog=new T.FogExp2(0xf3b695,.0091);scene.fog=fog
 let city=world(scene,surface,mobile,rooms),home=house(),jay=actor(model)
 const finish=optics(r,mobile),avenue=promenade(city.root)
 const rain=shower(mobile);scene.add(rain.lines)
 const stores=shops(surface,city.pool);scene.add(stores.root,home.root,jay.anchor)
 for(const host of city.hosts)stores.root.add(host.g)
 for(const [id,w] of Object.entries(city.staff))stores.rooms[id].add(w.g)
 let fade=surface(128,128),drawing=fade.getContext('2d'),shadowGrad=drawing.createRadialGradient(64,64,2,64,64,62)
 shadowGrad.addColorStop(0,'rgba(24,16,24,.82)');shadowGrad.addColorStop(.52,'rgba(20,12,20,.43)');shadowGrad.addColorStop(1,'rgba(0,0,0,0)')
 drawing.fillStyle=shadowGrad;drawing.fillRect(0,0,128,128)
 let blob=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:new T.CanvasTexture(fade),transparent:true,opacity:.85,color:0x301c24,depthWrite:false}))
 blob.scale.set(.55,.41,1);blob.rotation.x=-Math.PI/2;scene.add(blob)
 const contacts=jay.feet.map(()=>{
  let o=new T.Mesh(blob.geometry,blob.material.clone());o.rotation.order='YXZ';o.rotation.x=-Math.PI/2;o.scale.set(.146,.239,1);scene.add(o);return o
 })
 let trackY=0,lastZone=null,rangeNow=4.25,lastMotion=null
 function grounding(s,m,dt){
  let high=Math.max(0,m.y-m.base)
  let target=m.base+.46*high-.052*landingLoad(m)-.027*m.load
  if(s.home!==lastZone||lastMotion!==m){trackY=target;lastZone=s.home;lastMotion=m;rangeNow=zoom}
  trackY+=(target-trackY)*(1-Math.exp(-dt*12))
  blob.material.opacity=.35*Math.exp(-high*1.9);blob.scale.set(.53+.21*high,.42+.32*high,1)
  blob.position.set(s.x,.018+(s.stairs?elevation(s,s.x,s.z,true):floorHeight(s.x,s.z,s.home)),s.z)
  for(let i=0;i<contacts.length;i++){
   let sh=contacts[i],leg=jay.feet[i],p=leg.foot,a=s.angle+leg.yaw
   let x=p.x+.068*Math.sin(a),z=p.z+.068*Math.cos(a),ground=s.stairs?elevation(s,x,z,true):floorHeight(x,z,s.home)
   sh.visible=p.y-ground<.235;sh.rotation.y=a
   sh.position.set(x,ground+.007,z);sh.material.opacity=.87*Math.exp(-Math.max(0,p.y-ground)*12.8)
  }
 }
 let mark=new T.Group(),ring=new T.Mesh(new T.RingGeometry(.69,.75,48),new T.MeshBasicMaterial({color:0xffce56,side:T.DoubleSide,transparent:true,opacity:.82}))
 ring.rotation.x=-Math.PI/2;mark.add(ring)
 let jewel=new T.Mesh(new T.OctahedronGeometry(.198),new T.MeshBasicMaterial({color:0xffda74}));jewel.scale.y=1.48;mark.add(jewel);scene.add(mark)
 const aim=vec(),offset=vec(),cameraBlock=[...pads,...buildings,...lots,...fixtures,...parked,...[...palms,...trees].map(([x,z])=>[x,z,.44,.44,10,1]),...poles.map(([x,z])=>[x,z,.21,.21,7,1]),[11.15,-10.52,1,1.1,2.7,1]]
 let pitch=.136,zoom=4.25
 function resize(w,h){
  r.setSize(w,h,false);city.resize(w,h);let a=w/h;cam.aspect=a;cam.fov=a<.83?61:54;cam.updateProjectionMatrix()
  let fw=Math.max(14.58,12.4*a)
  Object.assign(homeCam,{left:-fw/2,right:fw/2,bottom:-fw/(2*a),top:fw/(2*a),near:.04,far:80});homeCam.position.set(.5,16,14);homeCam.lookAt(0,0,0);homeCam.updateProjectionMatrix()
 }
 function camera(s,dt,m){
  if(s.stairs){
   if(s.view===1){
    jay.anchor.visible=blob.visible=false
    contacts.forEach(o=>o.visible=false)
    cam.position.set(s.x,trackY+1.62,s.z)
    cam.rotation.set(s.tilt||0,-s.yaw,0,'YXZ')
   }else if(s.view===2){
    cam.position.set(-.24,trackY+Math.max(8,10/cam.aspect),4.4)
    cam.lookAt(-.24,trackY,0)
   }else{
    cam.position.set(s.x*.73,trackY+3.33,s.z*.48+Math.max(6.7,5.75/cam.aspect))
    cam.lookAt(s.x*.76,trackY+.78,s.z*.62)
   }
   return cam
  }
  if(s.reaction){
   cam.position.set(-1.96,2.1,.68)
   cam.lookAt(.53,1.28,-2.16)
   return cam
  }
  if(s.store&&s.view!==2){
   if(s.view===1){
    jay.anchor.visible=false;blob.visible=false
    contacts.forEach(o=>o.visible=false)
    cam.position.set(s.x,1.63+Math.sin(m.phase||0)*.014*m.pace,s.z)
    cam.rotation.set(s.tilt||0,-s.yaw,0,'YXZ')
   }else{
    const distance=cam.aspect<.82?5.4:3.85
    cam.position.set(s.x*.82,3.07,Math.max(3.35,s.z+distance))
    cam.lookAt(s.x*.84,1.17,s.z-1.88)
   }
   return cam
  }
  if(s.home)return homeCam
  let yaw=s.yaw
  aim.set(s.x,1.34+trackY+.36*(pitch-.136),s.z)
  offset.set(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch))
  let range=zoom+.165*m.pace*m.effort
  // Clear a parked car or a low obstacle by lifting the trailing camera.
  for(let d=.4;d<=range;d+=.16){
   let X=s.x+d*offset.x,Z=s.z+d*offset.z
   if(parked.some(o=>o[4]!=='bus'&&Math.abs(X-o[0])<o[2]*.5+.23&&Math.abs(Z-o[1])<o[3]*.5+.23)){
    offset.y=Math.max(offset.y,Math.min(.78,(1.83-aim.y)/d));break
   }
  }
  for(let d=.4;d<=range;d+=.135){
   let X=s.x+d*offset.x,Z=s.z+d*offset.z,Y=aim.y+d*offset.y
   if(cameraBlock.some(o=>Math.abs(X-o[0])<o[2]*.5+.23&&Math.abs(Z-o[1])<o[3]*.5+.23&&Y<(o[5]?o[4]+.2:o[4]==='bus'?3.55:1.72))){range=Math.max(.36,d-.21);break}
  }
  rangeNow=range<=rangeNow||!dt?range:rangeNow+(range-rangeNow)*(1-Math.exp(-dt*7.7))
  range=rangeNow
  cam.position.copy(aim).addScaledVector(offset,range);cam.position.y=Math.max(.44,cam.position.y);cam.lookAt(aim)
  jay.anchor.visible=range>1.08;return cam
 }
 // Subtle edge shading. HUD stays sharp because it is drawn above the 3D canvas.
 let vignette=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,depthTest:false,
  vertexShader:'varying vec2 coord;void main(){coord=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'varying vec2 coord;void main(){float v=smoothstep(.22,1.98,dot(coord,coord));gl_FragColor=vec4(.051,.031,.053,.224*v);}'
 }))
 vignette.frustumCulled=false;vignette.renderOrder=5000;city.root.add(vignette);city.excluded.push(vignette)
 let mode=null,defaults=null,highPrev=3
 function chase(s,d,dt){
  const c=d.fleet[d.seat],v=Math.abs(c.speed),rev=d.look||c.gear<0&&v>.35
  if(d.view===2&&!rev){
   const body=city.pool.list[d.seat].body
   body.localToWorld(cam.position.set(.406,1.173,-.111))
   body.localToWorld(aim.set(.406,-.94,10))
   cam.fov=cam.aspect<1?86:Math.max(66,Math.min(86,129/cam.aspect))
   cam.updateProjectionMatrix();cam.lookAt(aim)
   cam.rotateZ(-c.roll*.67)
   return cam
  }
  const hood=d.view===1&&!rev
  const aimYaw=hood?Math.PI-c.angle:s.yaw+(rev?Math.PI:0)
  const x=Math.sin(aimYaw),z=-Math.cos(aimYaw),height=c.y
  let far=clamp(zoom+2.55+v*.083,5.55,10),raise=(pitch+.178)*far+.76
  let speedFov=(cam.aspect<.82?65:55)+Math.min(7,v*.55)
  if(hood){
   let p=at(c,.15,1.08)
   cam.position.set(p.x,height+1.37-c.pitch*.8,p.z)
   aim.set(p.x+x*12,height-.34-c.pitch*4,p.z+z*12)
   speedFov=cam.aspect<.82?81:76
  }else{
   aim.set(c.x+x*(1.15+v*.096),height+1.11,c.z+z*(1.15+v*.096))
   let high=clamp(raise,2.1,7.3)
   for(let q=.75;q<far;q+=.33){
    const X=c.x-x*q,Z=c.z-z*q
    for(const o of cameraBlock){
     if(o===parked[c.id])continue
     if(Math.abs(X-o[0])>o[2]*.5+.25||Math.abs(Z-o[1])>o[3]*.5+.25)continue
     const top=o[5]?o[4]+.36:o[4]==='bus'?3.74:1.69
     if(top>5.5){
      if(o[2]>3){far=Math.max(2.84,q-.38);high=Math.max(high,4.2);break}
     }else high=Math.max(high,Math.min(6.7,1.33+(top-1.04)*far/q))
    }
   }
   highPrev=high>=highPrev?high:highPrev+(high-highPrev)*(1-Math.exp(-dt*7))
   cam.position.set(c.x-far*x,height+highPrev+c.impact*.043*Math.sin(d.clock*83),c.z-far*z)
  }
  cam.fov=speedFov;cam.updateProjectionMatrix();cam.lookAt(aim)
  return cam
 }
 function duelCamera(s,b){
  const range=Math.max(4.5,2.4+b.range,3.55/cam.aspect)
  aim.set((s.x+b.rival.x)/2,1.02,(s.z+b.rival.z)/2)
  const blocked=(angle,lift)=>{
   for(let d=.28;d<range;d+=.22){
    const x=aim.x-d*Math.sin(angle),z=aim.z+d*Math.cos(angle)
    if(cameraBlock.some(o=>Math.abs(x-o[0])<o[2]/2+.18&&Math.abs(z-o[1])<o[3]/2+.18&&aim.y+d*lift<(o[5]?o[4]+.1:1.75)))return true
   }
   return false
  }
  if(blocked(b.angle,.52)){
   for(let n=1;n<=6;n++){
    const a=b.angle+Math.ceil(n/2)*(n%2?1:-1)*Math.PI/3
    if(!blocked(a,.52)){b.angle=a;break}
   }
  }
  cam.position.set(aim.x-range*Math.sin(b.angle),aim.y+range*(blocked(b.angle,.52)?1.6:.52),aim.z+range*Math.cos(b.angle))
  cam.lookAt(aim)
  return cam
 }
 const style=tailor(jay.model)
 const tint=streetTint(jay.model,city.glowMap)
 let stairs,booth
 function draw(s,dt,t,speed,goal,m=motion(s),d=null,b=null){
  if(!d){defaults??=vehicleState(s);d=defaults}
  const riding=!!d.seat
  if(mode!==s.home){
   mode=s.home;home.root.visible=mode;city.root.visible=!mode;scene.fog=mode?null:fog;scene.background=new T.Color(mode?0x132c38:0xfab384)
   ambient.intensity=mode?1.95:1.75;sun.intensity=mode?1.81:3.72
   ambient.color.set(mode?0xffeee2:0xe0ebff);ambient.groundColor.set(mode?0xbc9297:0xd39883);sun.color.set(mode?0xffdaae:0xffce95)
  }
  let x=s.home?0:Math.round(s.x/2)*2,z=s.home?0:Math.round((s.z-6)/2)*2
  sun.position.set(x+(s.home?23:10.8),s.home?31:15,z-(s.home?40:50));sun.target.position.set(x,0,z)
  const w=s.home?null:climate(s.mins)
  if(w)avenue(w)
  if(w)city.weather(w,lighting(sun,ambient,fog,w),t,d.fleet[d.seat])
  if(stairs&&(!s.stairs||s.store!==stairs.store)){
   scene.remove(stairs.root);stairs.dispose();stairs=null
  }
  stores.root.visible=!s.stairs
  if(s.stairs){
   if(!stairs){stairs=stairwell(s.store,surface);scene.add(stairs.root)}
   stairs.update(s,m.base)
   sun.position.y+=m.base;sun.target.position.y=m.base
  }
  const staffed=stores.show(s.stairs?undefined:s.store,s.reaction,t,s.view===1,s)
  city.service(s.store,s,t,dt,staffed);home.root.visible=s.home===true
  home.mom.visible=s.step>=2
  if(!s.home)city.tick(dt,t,s,d,b)
  blob.visible=!riding;contacts.forEach(o=>o.visible=!riding)
  style(s.outfit)
  tint(s.x,s.z,w&&!riding?w.lamps:0)
  jay.anchor.visible=true
  if(riding){
   jay.sit(d.fleet[d.seat],dt)
   jay.anchor.visible=d.view===0||!!d.look||d.fleet[d.seat].gear<0&&Math.abs(d.fleet[d.seat].speed)>.35
  }else{
   jay.update(dt,s,m,t);if(b)jay.fightPose(pose(b));grounding(s,m,dt)
   if(d.door){
    const q=d.door,c=d.fleet[q.id],f=q.in?q.f:1-q.f
    const u=clamp((f-.165)/.404,0,1)
    jay.anchor.position.lerp(vec(c.x,c.y-.417,c.z),u*.642)
    jay.body.rotation.x=.39*u
   }else jay.body.rotation.x=0
  }
  mark.visible=!!goal;jewel.visible=!(s.store&&s.view===1)
  if(goal){mark.position.set(goal.x,.055,goal.z);jewel.position.y=2.19+Math.sin(t*3)*.088;jewel.rotation.y=t*1.72}
  if(!riding&&cam.fov!==(cam.aspect<.83?61:54)){cam.fov=cam.aspect<.83?61:54;cam.updateProjectionMatrix()}
  let c=b?duelCamera(s,b):riding?chase(s,d,dt):camera(s,dt,m)
  rain.update(c,t,w)
  if(!s.home)city.reflect(r,scene,c,[rain.lines,mark,jay.anchor,blob,...contacts,...city.excluded])
  else if(s.store&&!s.stairs){
   const room=stores.rooms[s.store]?.userData
   const floor=room?.floorMesh
   if(floor){
    const u=floor.material.userData.mirror
    u.amount.value=c.isPerspectiveCamera?u.polish:0
    if(u.amount.value){
     city.reflect(r,scene,c,[floor,room.base,mark,blob,...contacts],floor.uuid)
     u.reflection.value=city.mirror.mirrorMap.value
     u.vp.value.copy(city.mirror.mirrorVP.value)
    }
   }
  }
  finish(scene,c,w)
  if(!goal)return null
  let v=vec(goal.x,2.47,goal.z).project(c)
  return [v.x,v.y,v.z]
 }
 let arena,studio
 return {tryOn:(...args)=>{booth??=fitting(model);booth(r,...args)},preview:(...args)=>{studio??=showroom(city.pool);studio(r,...args)},box:b=>{arena??=ring();arena(r,b,cam.aspect)},draw,resize,jay,city,scene,cam,homeCam,look:(v)=>pitch=clamp(pitch+v,-.15,.85),zoom:(v)=>zoom=clamp(zoom+v,2.15,6.6)}
}
