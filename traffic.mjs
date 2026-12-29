// The two through streets cross the waterfront, Las Flores and Santa Luz.
export const avenues=[0,52,96],streets=[-19.75,17]
export const junctions=avenues.flatMap((x,i)=>streets.map((z,j)=>({x,z,offset:(i*6+j*4)%24})))
export const lanes=[
 ...Array.from({length:8},(_,i)=>[false,i<4?0:i<6?52:96,-42+i%4*26,i%2?-1:1]),
 ...streets.flatMap(z=>[[true,z,-18,1],[true,z,67,1],[true,z,36,-1],[true,z,124,-1]])
]
export function light(j,t,horizontal){
 const phase=(t+j.offset+(horizontal?12:0))%24
 return phase<8?'green':phase<10?'amber':'red'
}
export function makeTraffic(i){
 const [east,road,pos,dir]=lanes[i]
 const x=east?pos:road+dir*2.15,z=east?road-dir*2.15:pos
 const signals=junctions.filter(j=>(east?j.z:j.x)===road)
 return {x,z,dir,east,angle:east?dir*Math.PI/2:dir===1?0:Math.PI,v:0,cruise:5.72+i%8*.55,signals}
}
export const along=(a,p)=>((a.east?p.x-a.x:p.z-a.z)*a.dir)
export const lateral=(a,p)=>Math.abs(a.east?p.z-a.z:p.x-a.x)
export const blocksFoot=(a,x,z,w=1.238,l=2.732)=>Math.abs(x-a.x)<(a.east?l:w)&&Math.abs(z-a.z)<(a.east?w:l)
export function lineDistance(a,j){
 return along(a,j)-(a.east?10.3:7.55)
}
export function safeGap(a,d,s){
 let gap=Infinity
 for(const j of a.signals||[]){
  const left=lineDistance(a,j)
  if(left<-.01||left>22)continue
  const state=light(j,d.clock,a.east)
  if(state==='red'||state==='amber'&&left>=a.v*a.v/13)gap=Math.min(gap,left)
 }
 for(const b of d.traffic){
  if(a===b||lateral(a,b)>4)continue
  const ahead=along(a,b)
  if(ahead<=0)continue
  if(!!a.east===!!b.east){
   if(lateral(a,b)<2.15)gap=Math.min(gap,ahead-6.15)
  }else if(lateral(a,b)<3.62)gap=Math.min(gap,ahead-4.1)
 }
 for(const c of d.fleet)if(c){
  const ahead=along(a,c)
  if(ahead<=0||ahead>24||lateral(a,c)>4.4)continue
  const diff=c.angle-a.angle,co=Math.abs(Math.cos(diff)),si=Math.abs(Math.sin(diff))
  if(lateral(a,c)<1.17+co+2.48*si)gap=Math.min(gap,ahead-3.23-2.48*co-si)
 }
 for(const p of [d.seat?null:s,d.duelist,d.door?.point,d.patrol]){
  if(!p)continue
  if(p===d.patrol&&Math.abs(Math.sin(p.angle-a.angle))<.1&&lateral(a,p)>2.08)continue
  const ahead=along(a,p)
  if(ahead>0&&lateral(a,p)<(p===d.patrol?3.5:1.75))gap=Math.min(gap,ahead-(p===d.patrol?6:3.85))
 }
 return Math.max(0,gap)
}
export const utilityPoles=[-49,-32,-15,2,22.3,36]
export const cornerPosts=j=>[-1,1].flatMap(k=>[-1,1].map(f=>[j.x+k*(j.x?5.65:6.62),j.z+f*5.31,.16,.16,6.2,'signal']))
