// Port Calderhook. Shared metre-scale scenery for Three.js and the Godot physics scene.
export function harbour(){
 let seed=1984
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pick=a=>a[Math.floor(rand()*a.length)],objects=[],signs=[],posts=[]
 const add=(shape,c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>objects.push([shape,c,x,y,z,w,h,d,rx,ry,rz])
 const box=(...v)=>add('box',...v),lit=(...v)=>add('light',...v),round=(...v)=>add('round',...v)
 const bar=(c,a,b,width)=>{
  let [x,y,z]=a,[X,Y,Z]=b
  box(c,(x+X)/2,(y+Y)/2,(z+Z)/2,width,Math.hypot(X-x,Y-y,Z-z),width,Math.atan2(Z-z,Y-y),0,-Math.atan2(X-x,Math.hypot(Y-y,Z-z)))
 }
 const gold=0xcf925a,dark=0x232039,cream=0xffdea6,warm=0xffb05a,iron=0x29354a
 const names=['Café Velora','Palmera','Maréa Discos','Flores Alba','La Brisa','Cinema Sol','Hotel del Mar','Casa Lola','Ocaso','Alameda']
 for(let i=0;i<10;i++){
  const z=11-10*i,tone=pick([0xdcae89,0xe1b597,0xf1d1a1,0xc17f74]),trim=pick([0x6a2840,0x184754,0x993c36,0x3c3051]),n=3+i%3
  box(tone,-10,2+n*1.55,z,8,4+n*3.1,10)
  box(trim,-5.94,1.9,z,.29,3.8,9.91)
  for(let j=-2;j<=2;j++){
   const u=z+j*1.87
   lit(pick([0xffae62,0xffd782,0xf0783e]),-5.77,1.6,u,.08,2.52,1.68)
   for(let p of [-.78,0,.78])box(dark,-5.68,1.58,u+p,.13,2.73,.064)
   for(let y of [.34,2.22,2.83])box(trim,-5.64,y,u,.15,.082,1.83)
   for(let k=0;k<8;k++)box(pick([trim,gold,dark]),-5.71,.48+rand()*.32,u+rand()*1.5-.75,.05,.54,.11)
   for(let l=0;l<n;l++){
    const y=5.52+l*3.1
    box(cream,-5.93,y,u,.23,2.42,1.54)
    const pane=rand()<.31?lit:box
    pane(pane===lit?warm:0x34304a,-5.78,y,u,.14,2.15,1.26)
    box(tone,-5.65,y,u,.1,2.2,.068)
    box(cream,-5.71,y+1.18,u,.42,.13,1.66)
    if(l<2){
     box(iron,-5.19,y-.35,u,.06,.058,1.9)
     for(let m=-4;m<=4;m++)box(iron,-5.2,y-.8,u+m*.21,.04,.89,.036)
     if(j%2===0)for(let f=0;f<10;f++)round(pick([0xe24b89,0x475637,0x7d9152,0xec6fb1]),-5.21,y-.25+rand()*.21,u+rand()*1.6-.8,.29,.26,.29)
    }
   }
  }
  for(let l=0;l<=n;l++)box(cream,-5.74,4.14+3.1*l,z,1.45,.21,10)
  box(dark,-9,4.34+3.1*n,z,8,.35,10)
  for(let a=0;a<24;a++){
   let u=z-4.6+a*.4,c=a%2?trim:cream
   box(c,-4.99,3.05,u,1.66,.08,.401,0,0,-.34)
   box(c,-4.2,2.67,u,.075,.29,.401)
   if(a%2===0)lit(warm,-4.19,2.51,u,.074,.073,.075)
  }
  box(trim,-5.38,3.71,z,.28,.66,9.74)
  signs.push([names[i],-5.22,3.71,z])
 }
 function tree(x,z,size,pink){
  const branch=0x503642
  box(branch,x,1.54*size,z,.22*size,3.1*size,.24*size,0,0,.048)
  for(let j=0;j<7;j++){
   let a=j*2.4,r=size*(.35+rand()*1.45),u=x+r*Math.cos(a),v=z+r*Math.sin(a),y=size*(3.52+rand()*1.25)
   bar(branch,[x,1.8*size,z],[u,y,v],.128*size)
   for(let n=0;n<12;n++){
    let c=pick(pink?[0xff95ad,0xe95487,0xb53769,0xf279a9,0x912d5b]:[0x718238,0x334c3c,0x8c9845,0x496044])
    add('leaf',c,u+size*(rand()-.5)*1.75,y+size*(rand()-.5)*1.16,v+size*(rand()-.5)*1.84,size*1.24,size*.95,size*1.16,rand(),rand(),rand())
   }
  }
 }
 for(let z=12;z>=-82;z-=8){
  for(let x of [3.65,-3.52]) {
   if(x<0&&z%16===-4)continue
   posts.push([x,z])
   box(iron,x,1.69,z,.092,3.38,.092)
   for(let [y,w,h] of [[.27,.26,.54],[.6,.19,.16],[3.19,.44,.08],[3.93,.52,.11],[4.05,.23,.17],[4.19,.065,.24]])box(iron,x,y,z,w,h,w)
   lit(0xffcc79,x,3.57,z,.353,.68,.353)
   for(let a of [-.18,.18])for(let b of [-.18,.18])box(dark,x+a,3.56,z+b,.036,.69,.036)
  }
  tree(-2.87,z-3.1,1+rand()*.32,z%24!==-12)
  posts.push([-2.87,z-3.1])
  box(0x996c5e,4.55,.38,z,.43,.76,.53)
  box(cream,4.55,.8,z,.56,.11,.63)
 }
 for(let i=0;i<380;i++)box(iron,4.53,.39,14-i*.26,.036,.72,.036)
 box(gold,4.53,.76,-35,.08,.066,99)
 box(0x654958,-.52,-1,-35,10.6,1.98,99)
 // Across the channel, a pair of distinctive copper domes and a working port light.
 for(let i=0;i<31;i++){
  const z=45-6*i,h=6+rand()*10,x=54+rand()*4
  box(pick([0xc2918a,0xd39872,0xc7a696]),x,h/2,z,12,h,6)
  box(iron,x,h,z,12.6,.54,6.3)
  for(let j=0;j<3;j++)for(let y=2;y<h-1;y+=2.6)(rand()<.46?lit:box)(rand()<.58?warm:dark,x-6.1,y,z+j*1.8-1.8,.22,1.51,.91)
  tree(45,z,.86+rand()*.54,i%3===0)
 }
 box(0x614557,55,-1,-50,26,3,200)
 for(let z of [-38,-62]){
  round(0x498380,52,16,z,14,13,14)
  box(gold,52,23,z,.32,5,.32)
 }
 for(let n=0;n<8;n++){
  let y=n*3+1,w=5-n*.37
  add('post',n%2?0xa94435:0xffe6c6,33,y,-57,w,3,w)
 }
 add('post',dark,33,23.7,-57,5,.5,5)
 lit(cream,33,25,-57,2.56,2.38,2.56)
 add('post',iron,33,26.4,-57,4.2,.41,4.2)
 round(0x326364,33,26.7,-57,3.8,2.2,3.8)
 box(gold,33,29,-57,.18,4,.18)
 for(let j=0;j<4;j++){
  const x=5+j*9
  box(0xaa7770,x,1,-48,1.25,4.8,4)
  for(let k=0;k<17;k++){
   let a=k*Math.PI/16
   box(0xf4c198,x+4.5-4.5*Math.cos(a),2.65*Math.sin(a)-.26,-48,.98,.69,3.8,0,0,Math.PI*.5-a)
  }
 }
 box(0xc89174,23,2.98,-48,37,.94,4)
 box(iron,23,4.2,-46.2,37,.092,.09)
 for(let j=0;j<76;j++)box(iron,4.8+j*.48,3.83,-46.2,.045,.79,.05)
 for(let j=0;j<14;j++)lit(warm,5+j*2.7,3.15,-45.97,.28,.16,.12)
 for(let [x,z,r] of [[15,-42,2.12],[32,-23,1.34],[9,-76,1.56]]){
  round(cream,x,10+r*3,z,r*2.02,r*2.48,r*2.02)
  for(let k=0;k<8;k++)round(k%2?0xde5840:0x346591,x+r*.71*Math.sin(k*.785),10+r*3,z+r*.71*Math.cos(k*.785),r*.70,r*2.25,r*.70)
  box(0x70462c,x,10+r*1.44,z,.52,.61,.52)
 }
 for(let [x,z,c] of [[15,-11,0x227e86],[35,-26,0xa03e40],[18,-66,0x284974]]){
  round(c,x,.12,z,3.54,1.72,10.15)
  box(cream,x,.79,z,3.15,.22,7.44)
  box(c,x,1.34,z,2.52,1.09,4.7)
  for(let n=-2;n<=2;n++)lit(warm,x-1.27,1.37,z+n*.86,.067,.65,.7)
  box(cream,x,1.98,z,2.92,.17,5.43)
  box(iron,x,2.8,z,.055,2.2,.055)
  lit(0xff5d4a,x,3.86,z,.13,.14,.13)
  for(let n=-3;n<=3;n++)box(iron,x-1.49,1.2,z+n,.05,.79,.05)
  box(iron,x-1.49,1.58,z,.055,.05,6.4)
 }
 return {objects,signs,posts}
}
