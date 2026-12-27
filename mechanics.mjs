const {abs,min,max,sin,cos}=Math
export const zones=['Avant','Arrière','Flanc droit','Flanc gauche']
export function readDamage(a){
 return Array.isArray(a)&&a.length===4&&a.every(n=>Number.isInteger(n)&&n>=0&&n<=100)?a.slice():[0,0,0,0]
}
export const damage=c=>min(100,c.dents.reduce((sum,n)=>sum+n,0))
export function impactZone(c,other,reverse){
 if(!other)return reverse?1:0
 const dx=other.x-c.x,dz=other.z-c.z,side=dx*cos(c.angle)-dz*sin(c.angle),fore=dx*sin(c.angle)+dz*cos(c.angle)
 if(abs(side)>.9&&abs(fore)<abs(side)*1.48)return side<0?2:3
 return fore<0?1:0
}
export function dent(c,zone,speed,scraped=false){
 if(speed<2.8||damage(c)>=100)return 0
 const cost=max(1,Math.round((speed-2)**1.65*.63*(scraped?.24:1)))
 const amount=min(cost,100-damage(c))
 c.dents[zone]+=amount
 if(damage(c)===100){c.speed=0;c.omega=0;c.rev=0;c.slip=0}
 return amount
}
export function repair(s,d){
 const c=d.fleet[d.seat]
 if(!c||s.pursuit||d.door||abs(c.speed)>.15||!damage(c))return false
 c.dents.fill(0);c.speed=c.omega=c.impact=c.cool=c.slip=c.reverseTimer=0
 c.rev=850;s.mins+=30
 return true
}
// Use the undamaged mesh as the reference so repairs and reloads are reversible.
export function deform(x,y,z,dents){
 const side=dents[x<0?2:3]/100,end=dents[z<0?1:0]/100
 const fold=end*min(1,max(0,(abs(z)-1.48)/.96))**1.6
 const crush=side*min(1,max(0,(abs(x)-.54)/.4))*max(0,1-(z/1.49)**2)*max(0,1-((y-.75)/.63)**2)
 const crease=max(0,min(1,(y-.66)*5))
 const ripple=.046*sin(8*x+z*2.7)*crease
 return [x*(1-.055*fold)-Math.sign(x)*crush*.265,
  y+fold*(.053*x+.04+.075*crease+ripple)+crush*.042*sin(z*17),
  z-Math.sign(z)*fold*(.46+.039*x+.39*ripple)]
}
