import {CatmullRomCurve3,Vector3} from 'three'
export const stopsOutside=Object.fromEntries([
 ['port','Port Calderhook','P',-260,-170,0,16,12],
 ['farm','Copperhay','C',-324,-425,-16,0,21],
 ['lake','Lake Aldercrest','A',-305,-728,-16,0,34],
 ['beach','Doraluna Beach','L',412,-284,16,0,16]
].map(([id,name,icon,cx,cz,dx,dz,time],i)=>[id,{id,name,short:name,icon,cx,cz,dx,dz,time,x:cx+dx*1.075,z:cz+dz*1.075,face:Math.atan2(dx,dz),bit:1<<i,task:'Explorer '+name,act:'Voir la halte'}]))
export const hubs=Object.values(stopsOutside)
export const pads=hubs.map(h=>[h.cx+h.dx*1.45,h.cz+h.dz*1.45,h.dx?9:18,h.dx?18:9,8,'station'])
export const routes=[
 [[0,-46],[0,-83],[-12,-123],[-63,-148],[-130,-165],[-205,-170],[-260,-170],[-299,-173],[-332,-201],[-345,-266],[-319,-330],[-324,-381],[-324,-425],[-324,-469],[-288,-548],[-332,-617],[-305,-681],[-305,-728]],
 [[142,-46],[142,-87],[161,-125],[217,-149],[308,-158],[374,-186],[410,-218],[412,-251],[412,-284]]
].map((points,j)=>{
 let c=new CatmullRomCurve3(points.map(([x,z])=>new Vector3(x,0,z)))
 c.arcLengthDivisions=1200
 return c.getSpacedPoints(Math.ceil(c.getLength()/5)).map(({x,z},i)=>({x,z,i,j}))
})
const cells=new Map(),key=(x,z)=>Math.floor(x/32)*1024+Math.floor(z/32)
for(let path of routes)for(let p of path){
 for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){
 let k=key(p.x+32*u,p.z+32*v)
 if(!cells.has(k))cells.set(k,[])
 cells.get(k).push(p)
 }
}
export function closest(x,z){
 let d=Infinity,p
 for(let q of cells.get(key(x,z))||[]){
  let t=(x-q.x)**2+(z-q.z)**2
  if(t<d){p=q;d=t}
 }
 return p
}
export function rim(x,z,walk=false){
 let p=closest(x,z)
 if(!p)return Infinity
 let d=Infinity
 for(let i of [p.i-1,p.i+1]){
  let q=routes[p.j][i];if(!q)continue
  let a=q.x-p.x,b=q.z-p.z,u=x-p.x,v=z-p.z,t=Math.min(1,Math.max(0,(a*u+b*v)/(a*a+b*b)))
  d=Math.min(d,Math.hypot(u-t*a,v-t*b)-(walk?8.1:p.j?5:6))
 }
 for(let h of hubs)d=Math.min(d,Math.hypot(x-h.cx,z-h.cz)-(walk?31.5:13.5))
 return d
}
export function region(x,z){
 return hubs.find(h=>Math.hypot(x-h.cx,z-h.cz)<40)?.name||(x>85?'Viaduc de Doraluna':z< -506?'Route des cimes':z< -246?'Vallée de Copperhay':'Route du port')
}
// Keep city routing local. Walk around any parked cars crossing the centreline.
export function travelPath(a,b,local,walk){
 if(!b)return []
 if(a.z>=-48&&b.z>=-48)return local(a,b)
 const u=a.z< -48?closest(a.x,a.z):null,v=b.z< -48?closest(b.x,b.z):null
 let stops=[]
 if(u&&v&&u.j===v.j){
  stops=routes[u.j].slice(Math.min(u.i,v.i),Math.max(u.i,v.i)+1)
  if(u.i>v.i)stops.reverse()
 }else{
  if(u)stops.push(...routes[u.j].slice(0,u.i+1).reverse())
  if(v)stops.push(...routes[v.j].slice(0,v.i+1))
 }
 let path=[],p=a
 for(let q of [...stops,b]){
  if(q!==b&&walk&&!walk(q.x,q.z))continue
  let leg=walk||p.z>=-46&&q.z>=-46?local(p,q):[q]
  if(!leg.length)return []
  path.push(...leg);p=q
 }
 return path
}
export const total=s=>hubs.filter(p=>s.stamps&p.bit).length
export function transfer(s,d,from,to){
 if(!s.ticket||s.home||d.seat||d.door||Math.hypot(from.x-s.x,from.z-s.z)>1.8||!!from.bit===!!to.bit)return false
 Object.assign(s,{x:to.x,z:to.z,angle:to.face??-Math.PI/2,mins:s.mins+(from.time||to.time)})
 s.yaw=Math.PI-s.angle
 return true
}
