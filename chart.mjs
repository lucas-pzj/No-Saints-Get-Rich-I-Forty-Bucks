import {routes,hubs,pads} from './island.mjs'
function stroke(g,f,path,width,color){
 g.beginPath()
 for(let p of path)g.lineTo(...f(p.x,p.z))
 g.lineWidth=width;g.strokeStyle=color;g.stroke()
}
function disk(g,x,y,r,color){
 g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
}
export function drawCoast(g,f,k,wide=false){
 g.save();g.lineCap=g.lineJoin='round'
 if(wide)stroke(g,f,routes[0],85*k,'#7eb7a2')
 for(let h of hubs)disk(g,...f(h.cx,h.cz),32*k,'#e1c49b')
 for(let [w,c] of [[17,'#e1c49b'],[11,'#58616a'],[.45,'#ffe4a8']]){
  for(let path of routes)stroke(g,f,path,w*k,c)
  if(w===11)for(let h of hubs)disk(g,...f(h.cx,h.cz),13.55*k,c)
 }
 g.fillStyle='#884838'
 for(let [x,z,w,l] of pads)g.fillRect(...f(x-w/2,z-l/2),w*k,l*k)
 g.restore()
}
export function chart(canvas,s,target,path,choose,city){
 const g=canvas.getContext('2d'),k=.94,f=(x,z)=>[484+(x-28)*k,434+(z+355)*k]
 g.fillStyle='#145663';g.fillRect(0,0,968,868)
 drawCoast(g,f,k,true)
 g.fillStyle='#dfbf94';g.fillRect(...f(-33,-50),192*k,99*k)
 if(path?.length)stroke(g,f,[s,...path],5,'#ffcc57')
 const pins=[...hubs,{name:'Miraluz',x:63,z:0,icon:'M'}]
 g.font='bold 30px sans-serif';g.textBaseline='middle'
 for(let h of pins){
  let [x,y]=f(h.x,h.z),a=h.x<0?1:-1
  disk(g,x,y,27,'#102b36');disk(g,x,y,23,h.id===target?'#ffcd56':'#fff1cc')
  g.textAlign='center';g.fillStyle='#102b36';g.fillText(s.stamps&h.bit?'✓':h.icon,x,y+2)
  g.textAlign=a===1?'left':'right';g.lineWidth=9;g.strokeStyle='#123642';g.fillStyle='#fff1cc'
  g.strokeText(h.name,x+a*36,y);g.fillText(h.name,x+a*36,y)
 }
 disk(g,...f(s.x,s.z),11,'#122c36');disk(g,...f(s.x,s.z),8,'#69ffe7')
 canvas.onclick=e=>{
  let b=canvas.getBoundingClientRect()
  for(let h of pins){
   let [x,y]=f(h.x,h.z),dx=((e.clientX-b.left)*968/b.width-x)*(h.x<0?1:-1)
   if(Math.abs((e.clientY-b.top)*868/b.height-y)<39&&dx>=-36&&dx<44+g.measureText(h.name).width)return h.id?choose(h.id):city()
  }
 }
}
