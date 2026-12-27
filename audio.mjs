import {floorHeight} from './motion.mjs'
// Short layers for the initial impact, sole scuff and resonant heel.
// Share the synthetic samples between the playable scene and capture.
export function footfall(event,home,rate){
 const {kind,x,z,energy,foot}=event,land=kind==='land',road=floorHeight(x,z,home)<0
 const length=Math.floor(rate*(land?.32:.19)),pcm=new Float32Array(length)
 let noise=0,grain=0,seed=foot===1?73:175
 let freq=(home?135:road?85:98)+(foot===1?5:-4)
 for(let i=0;i<length;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  let r=seed/2147483648-1,t=i/rate
  noise+=(r-noise)*.11;grain+=(noise-grain)*.15
  const heel=Math.sin(6.283*(t*freq*.68+1.6*(1-Math.exp(-41*t))))*.32+grain
  const tap=(.45*r+noise)*Math.exp(-81*t)
  let a=heel*Math.exp(-(land?24:36)*t)+tap*.49
  let f=t-(land?.047:.033)
  if(f>0)a+=Math.min(f*470,1)*(grain*.65+(r*.13+noise*.68)*(road?1.32:.78))*Math.exp(-f*(land?24:49))
  pcm[i]=a*Math.min(1,t*900)*energy*(land?.91:kind==='push'?.51:.59)
 }
 return pcm
}
export function soundtrack(){
 let ctx,volume,timer,step=0,enabled=false
 const tones=[130.81,164.81,196,246.94,110,130.81,164.81,196,87.31,110,130.81,164.81,98,123.47,146.83,196]
 function tone(hz,len=.14,gain=.06,kind='sine',delay=0){
  if(!ctx||!enabled)return
  let osc=ctx.createOscillator(),v=ctx.createGain(),now=ctx.currentTime+delay
  osc.type=kind;osc.frequency.value=hz;osc.connect(v).connect(volume);v.gain.setValueAtTime(.0001,now);v.gain.exponentialRampToValueAtTime(gain,now+.017);v.gain.exponentialRampToValueAtTime(.0001,now+len)
  osc.start(now);osc.stop(now+len+.01)
 }
 const soles=new Map()
 function impact(event,home){
  if(!enabled||!ctx)return
  const src=ctx.createBufferSource(),gain=ctx.createGain()
  const key=[event.kind,home?'wood':floorHeight(event.x,event.z)<0?'road':'slab',event.foot].join('/')
  if(!soles.has(key)){
   const samples=footfall({...event,energy:1},home,ctx.sampleRate)
   const buf=ctx.createBuffer(1,samples.length,ctx.sampleRate)
   buf.getChannelData(0).set(samples);soles.set(key,buf)
  }
  src.buffer=soles.get(key);src.playbackRate.value=.965+Math.random()*.07
  gain.gain.value=event.energy*.91;src.connect(gain).connect(volume);src.start()
 }
 let engineBuffer,doorBuffer,source,gain,preparing=false
 async function loadCarSounds(){
  if(!ctx||preparing)return
  preparing=true
  async function load(url){
   const response=await fetch(url)
   return ctx.decodeAudioData(await response.arrayBuffer())
  }
  try{
   engineBuffer=await load(window.nsgrEngine||'art/moteur.wav')
   doorBuffer=await load(window.nsgrDoor||'art/portiere.wav')
  }catch{preparing=false}
 }
 function door(){
  if(!enabled||!doorBuffer)return
  const shot=ctx.createBufferSource()
  shot.buffer=doorBuffer;shot.connect(volume);shot.start()
 }
 function motor(c){
  if(!enabled||!c||document.hidden){
   if(source){
    gain.gain.setTargetAtTime(.0001,ctx.currentTime,.028)
    source.stop(ctx.currentTime+.17);source=null
   }
   return
  }
  if(!engineBuffer)return
  if(!source){
   source=ctx.createBufferSource();source.buffer=engineBuffer;source.loop=true
   gain=ctx.createGain();gain.gain.value=0;source.connect(gain).connect(volume)
   source.playbackRate.value=.58;source.start()
  }
  source.playbackRate.setTargetAtTime(.23+c.rev/2210,ctx.currentTime,.038)
  gain.gain.setTargetAtTime(.6+c.rev/5555,ctx.currentTime,.06)
 }
 function clock(){
  if(!enabled||document.hidden||source)return
  let i=step%16,b=Math.floor(step/16)%4*4
  if([0,3,6,9,10,14].includes(i))tone(tones[b]*.5*(i===6||i===14?2:1),.29,.135,'triangle')
  if([2,8,13].includes(i))for(let j of [1,2,3])tone(tones[b+j]*2,i===8?.55:.24,.038,'sine',.007*j)
  if(i%4===0)tone(56,.17,.19)
  if(i===4||i===12){tone(190,.101,.038,'triangle');tone(323,.105,.026,'triangle')}
  if(step%32===22||step%32===25||step%32===29)tone(tones[b+step%4]*4,.44,.03,'sine')
  step++
 }
 function toggle(){
  try{
   if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();volume=ctx.createGain();volume.connect(ctx.destination);timer=setInterval(clock,164)}
   ctx.resume();enabled=!enabled;volume.gain.value=enabled?.57:0
   if(enabled){tone(620);loadCarSounds()}else motor(null)
  }catch{enabled=false}
  return enabled
 }
 function ring(){for(let i=0;i<3;i++){tone(489,.12,.064,'sine',i*.151);tone(623,.12,.046,'sine',i*.151)}}
 function blip(){tone(560,.12,.072,'sine');tone(810,.19,.05,'sine',.072)}
 function siren(level){
  if(!enabled||!ctx)return
  const o=ctx.createOscillator(),v=ctx.createGain(),now=ctx.currentTime
  o.type='triangle';o.frequency.setValueAtTime(615,now)
  o.frequency.exponentialRampToValueAtTime(1070,now+.34)
  o.frequency.exponentialRampToValueAtTime(615,now+.81)
  v.gain.setValueAtTime(0,now);v.gain.linearRampToValueAtTime(level,now+.06);v.gain.linearRampToValueAtTime(0,now+.83)
  o.connect(v).connect(volume);o.start();o.stop(now+.84)
 }
 let rainGain,rainLevel=0
 function rain(amount){
  if(!ctx)return
  const level=enabled?amount:0
  if(level===rainLevel||level&&Math.abs(level-rainLevel)<.016)return
  if(!rainGain){
   const b=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),a=b.getChannelData(0)
   let low=0,drop=0
   for(let i=0;i<a.length;i++){
    const noise=Math.random()*2-1
    low+=.17*(noise-low)
    drop=Math.random()<.0012?.45:drop*.991
    a[i]=low*.65+noise*(.08+drop)
   }
   const source=ctx.createBufferSource()
   source.buffer=b;source.loop=true;rainGain=ctx.createGain();rainGain.gain.value=0
   source.connect(rainGain).connect(volume);source.start()
  }
  rainLevel=level
  rainGain.gain.setTargetAtTime(level*.25,ctx.currentTime,.11)
 }
 return {rain,toggle,ring,blip,tone,impact,door,motor,siren,on:()=>enabled}
}
