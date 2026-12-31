import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {sunset} from './sunset.mjs'
const el=id=>document.getElementById(id)
const canvas=el('view'),pad=el('stick'),run=el('run'),message=el('status')
const mobile=matchMedia('(pointer:coarse)').matches
async function start(){
 const r=new T.WebGLRenderer({canvas,powerPreference:'high-performance'})
 const asset=await new GLTFLoader().loadAsync('Jayley-V8.glb')
 const world=sunset(r,(width,height)=>Object.assign(document.createElement('canvas'),{width,height}),asset,mobile)
 let scale=mobile?1.12:1.45
 function resize(){
  let k=Math.min(devicePixelRatio,scale,(mobile?1190:1920)/Math.max(innerWidth,innerHeight))
  world.resize(Math.round(innerWidth*k),Math.round(innerHeight*k))
 }
 resize();addEventListener('resize',resize)
 message.textContent=mobile?'Stick pour avancer · Glisse pour regarder autour de toi':'ZQSD ou flèches · Maj pour courir · Glisse pour regarder'
 setTimeout(()=>message.hidden=true,6700)
 const keys=new Set()
 let yaw=.23,pitch=0,front=0,right=0,look=null,stick=null,sprint=false
 addEventListener('keydown',e=>keys.add(e.key.toLowerCase()))
 addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);look=e.pointerId}
 canvas.onpointermove=e=>{
  if(look!==e.pointerId)return
  yaw+=e.movementX*.0048
  pitch=T.MathUtils.clamp(pitch-e.movementY*.004,-.68,.78)
 }
 canvas.onlostpointercapture=()=>look=null
 function steer(e){
  const b=pad.getBoundingClientRect(),x=e.clientX-b.left-53,y=e.clientY-b.top-53
  const size=Math.max(36,Math.hypot(x,y))
  right=x/size;front=-y/size
  pad.firstElementChild.style.transform='translate('+36*right+'px,'+(-36*front)+'px)'
 }
 pad.onpointerdown=e=>{stick=e.pointerId;pad.setPointerCapture(stick);steer(e)}
 pad.onpointermove=e=>{if(e.pointerId===stick)steer(e)}
 pad.onlostpointercapture=()=>{stick=null;front=right=0;pad.firstElementChild.style.transform=''}
 run.onpointerdown=e=>{run.setPointerCapture(e.pointerId);sprint=true;run.classList.add('on')}
 run.onlostpointercapture=()=>{sprint=false;run.classList.remove('on')}
 addEventListener('blur',()=>{keys.clear();pad.onlostpointercapture();run.onlostpointercapture();look=null})
 const down=(...k)=>Number(k.some(x=>keys.has(x)))
 let last=performance.now(),t=0,slow=0
 function tick(now){
  const dt=Math.max(.001,Math.min(.075,(now-last)/1000))
  last=now;t+=dt
  if(mobile&&dt>.04&&scale>.72&&++slow===42){scale-=.16;resize();slow=0}
  world.move(dt,right+down('d','arrowright')-down('q','a','arrowleft'),front+down('z','w','arrowup')-down('s','arrowdown'),yaw,sprint||keys.has('shift'))
  world.draw(dt,t,yaw,pitch);requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
start().catch(e=>{console.error(e);message.textContent='Impossible de charger la 3D. Reviens au jeu et vérifie WebGL.'})
