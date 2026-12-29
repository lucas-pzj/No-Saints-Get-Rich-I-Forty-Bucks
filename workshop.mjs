import * as T from 'three'
const ink=0x131e2c,black=0x15141c,steel=0x677889,ivory=0xffefcf,red=0xbc3633,steel2=0xa9bbc0,brass=0xc58446,teal=0x198b78,wood=0x814537,yellow=0xffca39
const PI=Math.PI,tones=[red,teal,yellow,ivory,0x5979c3]
// The movable assembly uses its own pivot. All coordinates here are local
// to the work island. No additional frame loops or physics timers are needed.
export function machine(kit,room,pool,accent,wall){
 const {root,box,cyl,disc,hoop,oval,bar,pieces,batch}=kit
 const {kind,work}=room,[x,z,w,d]=work
 const fixed=new T.Group(),moving=new T.Group(),powered=new T.Group()
 root.add(fixed);fixed.position.set(x,0,z);fixed.add(moving,powered)
 const start=pieces.length
 function part(group,make){
  const n=pieces.length
  make()
  batch(pieces.splice(n),group)
 }
 function motion(y,build,animate){
  moving.position.y=y;part(moving,build);run=animate
 }
 const lit=make=>part(powered,make)
 let run=()=>{}
 function bench(top=ivory){
  for(let a of [-1,1])for(let b of [-1,1])box(a*(w*.5-.19),.43,b*(d*.5-.16),.14,.86,.14,ink)
  box(0,.84,0,w,.13,d,top)
  box(0,.7,0,w-.11,.14,d-.12,steel)
  box(0,.709,d*.5-.043,w-.14,.052,.045,accent)
 }
 function chest(c=wall){
  box(0,.62,0,w-.05,1.24,d-.065,c)
  for(let a of [-1,1]){
   box(a*w*.47,.65,0,.071,1.29,d,steel2)
   box(0,.65+a*.52,0,w,.074,d,ink)
  }
  for(let i=0;i<5;i++)disc(-.7+i*.334,1.023,d*.5,.12,.07,steel)
 }
 function screen(u,y,v,size=1){
  box(u,y,v,1.43*size,1.09*size,.68*size,steel)
  box(u,y,v+.35*size,1.33*size,.96*size,.07,ink)
  lit(()=>{
   box(u,y,v+.393*size,1.19*size,.84*size,.022,0x216463,true)
   for(let j=0;j<7;j++){
    const width=.36+.63*Math.abs(Math.sin(j+y))
    box(u+(.5*width-.477)*size,y+(.28-j*.087)*size,v+.411*size,width*size,.041*size,.02,0x98fdd2,true)
   }
  })
 }
 function rotor(u,y,v,r){
  disc(u,y,v,r,.093,steel)
  for(let j=0;j<6;j++){
   const a=j*PI/3
   disc(u+r*.317*Math.cos(a),y+r*.317*Math.sin(a),v+.056,r*.227,.025,ink)
  }
  disc(u,y,v+.066,r*.19,.07,accent)
 }
 function pots(flower){
  for(let i=-2;i<=2;i++){
   const u=i*.52
   cyl(u,1.103,0,.47,.39,.47,0xbb5c45)
   for(let j=0;j<7;j++){
    const a=2.41*j,b=.46+.317*Math.sin(i+j)**2,v=u+.204*Math.sin(a)
    bar([u,1.3,0],[v,1.29+b,.25*Math.cos(a)],.043,teal)
    oval(v,1.22+b*.78,.25*Math.cos(a),.156,b*.63,.19,0x549b3b).rotation.z=-.66*Math.sin(a)
    if(flower)oval(v,1.3+b,.25*Math.cos(a),.203,.2,.2,tones[j%5])
   }
  }
 }
 if(kind==='belt'){
  bench(ink)
  for(let i=-12;i<=12;i++)cyl(i*.16,.922,0,.142,1.63,.148,steel).rotation.x=PI/2
  for(let a of [-1,1]){
   box(1.47,1.54,a*.79,.42,1.18,.15,wall)
   box(1.47,2.14,0,.42,.16,1.73,accent)
  }
  motion(1.28,()=>{
   for(let a of [-1,1]){
    box(a*.53,0,0,.94,.58,.88,a<0?wood:accent)
    for(let b of [-1,1])box(a*.53+b*.302,0,0,.065,.593,.9,ink)
    box(a*.53,.335,0,.306,.098,.061,steel)
   }
  },t=>{moving.position.x=.95*Math.sin(1.38*t)})
 }else if(['washer','roast','cooler'].includes(kind)){
  box(0,1.18,0,2.43,2.36,1.36,kind==='washer'?ivory:kind==='roast'?brass:steel)
  box(0,2.14,.69,2.27,.268,.076,ink)
  disc(0,1.04,.69,1.85,.06,steel2);disc(0,1.04,.745,1.66,.08,ink)
  for(let i=0;i<7;i++)disc(.27+i*.107,2.14,.76,.072,.054,i%2?red:ivory)
  motion(1.04,()=>{
   for(let j=0;j<6;j++){
    const a=PI*j/3
    oval(.494*Math.cos(a),.494*Math.sin(a),.791,.63,.24,.062,kind==='washer'?tones[j%5]:steel2).rotation.z=a+.39
   }
   disc(0,0,.821,.33,.079,accent)
  },t=>{moving.rotation.z=-t*3.1})
 }else if(['tv','computer','edit','reader','board'].includes(kind)){
  bench(wood)
  if(kind==='edit')for(let a of [-1,1])screen(a*.656,1.53,-.18,.89)
  else if(kind==='board'){
   box(0,1.68,-.193,2.49,1.52,.14,0x11684f)
   for(let j=0;j<4;j++)for(let i=-3;i<=3;i++){
    box(i*.327,1.16+j*.317,-.08,.22,.174,.084,ink)
    lit(()=>disc(i*.327,1.16+j*.317,-.019,.083,.045,(i+j)%2?yellow:red,true))
   }
  }else screen(0,1.593,-.18,1.212)
  for(let j=0;j<3;j++)for(let i=-6;i<=6;i++)box(i*.107,.935,.38+j*.111,.092,.067,.095,ivory)
  if(kind==='tv')for(let s of [-1,1])bar([0,2.19,0],[s*.55,2.84,0],.035,steel)
  if(kind==='computer')for(let s of [-1,1])box(s*1.14,1.46,0,.36,1.13,.91,steel)
 }else if(['deck','reels','projector'].includes(kind)){
  bench(wood)
  if(kind==='deck'){
   box(0,1,0,2.39,.18,1.36,ink)
   cyl(0,1.15,0,1.31,.119,1.31,steel)
   cyl(0,1.226,0,1.22,.044,1.22,black)
   cyl(0,1.261,0,.387,.03,.387,accent)
   bar([1,1.3,-.48],[.374,1.3,.19],.06,ivory)
   motion(1.287,()=>box(.104,0,0,.13,.02,.061,ivory),t=>{moving.rotation.y=3*t})
  }else{
   const film=kind==='projector'
   box(0,1.442,0,1.643,1.089,.719,wall)
   const y=film?2.16:1.75
   const spin=[]
   moving.position.y=y
   run=t=>spin.forEach((obj,i)=>{obj.rotation.z=-t*(i?2.4:2.7)})
   for(let a of [-1,1]){
    const hub=new T.Group()
    moving.add(hub);hub.position.x=.531*a;spin.push(hub)
    part(hub,()=>rotor(0,0,.465,.96))
   }
   if(film){
    disc(0,1.316,.53,.553,.52,ink)
    lit(()=>disc(0,1.316,.804,.441,.067,ivory,true))
   }else for(let j=-3;j<=3;j++)box(j*.156,1.115,.4,.14,.137,.107,j%2?ivory:red)
  }
 }else if(['grill','oven'].includes(kind)){
  chest(steel)
  box(0,.584,.77,2.11,.677,.082,ink)
  box(0,.889,.851,2.13,.063,.071,ivory)
  box(0,2.59,0,2.73,.34,1.314,steel)
  box(-1.24,3.396,-.31,.154,1.287,.286,ink)
  box(1.24,3.396,-.31,.154,1.287,.286,ink)
  lit(()=>{for(let i=-4;i<=4;i++)box(i*.193,.54,.819,.13,.369,.021,0xff682f,true)})
  for(let i=-2;i<=2;i++){
   if(kind==='grill'){
    box(i*.444,1.266,0,.113,.055,1.305,ink)
    cyl(i*.438,1.361,0,.376,.143,.376,wood)
   }else oval(i*.455,1.412,0,.382,.387,1.116,brass)
  }
 }else if(['mirror','rack','locker'].includes(kind)){
  if(kind==='mirror'){
   bench(wood)
   box(0,1.95,-.57,2.53,2.08,.166,wood)
   box(0,1.94,-.46,2.177,1.81,.11,0x84a4b8)
   for(let i=-4;i<=4;i++)cyl(i*.21,1.082,0,.109,.346,.109,tones[Math.abs(i)])
   lit(()=>{for(let a of [-1,1])for(let j=0;j<7;j++)disc(a*1.16,1.18+j*.257,-.393,.151,.093,ivory,true)})
  }else if(kind==='locker'){
   box(0,1.291,-.36,2.641,2.58,.78,ink)
   for(let i=-1;i<=1;i++){
    box(i*.864,1.31,.033,.82,2.48,.06,wall)
    for(let j=0;j<4;j++)box(i*.864,2.291-j*.096,.071,.54,.048,.03,ink)
   }
   motion(1.31,()=>{
    box(.353,0,.092,.672,2.38,.064,steel)
    box(.553,0,.13,.123,.23,.05,accent)
   },t=>{moving.position.x=-.341;moving.rotation.y=-.83-.64*Math.sin(t)})
  }else{
   cyl(0,1.104,0,.08,2.2,.08,steel)
   motion(2.163,()=>{
    cyl(0,0,0,1.36,.096,1.36,brass)
    for(let j=0;j<9;j++){
     let a=j*PI/4.5
     box(.58*Math.sin(a),-.81,.58*Math.cos(a),.34,1.456,.274,tones[j%5]).rotation.y=a
    }
   },t=>{moving.rotation.y=.83*t})
  }
 }else if(kind==='drums'){
  box(0,.113,0,4,.211,1.886,wood)
  disc(0,.846,.17,1.24,.96,red);disc(0,.846,.68,1.16,.101,ivory);disc(0,.846,.74,.407,.066,ink)
  for(let a of [-1,1]){
   cyl(a*.714,1.332,-.11,.695,.51,.681,red)
   cyl(a*.714,1.597,-.11,.71,.041,.71,ivory)
   cyl(a*1.391,1.13,0,.048,1.936,.048,steel)
   cyl(a*1.391,2.114,0,.878,.06,.878,brass).rotation.z=.145*a
   lit(()=>{for(let j=0;j<4;j++)disc(a*(.53+j*.42),.134,.959,.12,.064,j%2?accent:yellow,true)})
  }
 }else if(kind==='pool'||kind==='chess'){
  bench(wood)
  if(kind==='pool'){
   box(0,.931,0,3.88,.059,1.766,teal)
   for(let a of [-1,1])for(let i=-1;i<=1;i++)cyl(i*1.813,.971,a*.804,.22,.036,.22,ink)
   for(let i=0;i<4;i++)for(let j=0;j<=i;j++)oval(.34+i*.19,1.065,(j-i*.5)*.216,.205,.205,.205,tones[(i+j)%5])
   motion(1.071,()=>oval(0,0,0,.21,.21,.21,ivory),t=>{moving.position.x=-.691-.83*Math.cos(t*2)})
  }else{
   for(let i=0;i<8;i++)for(let j=0;j<8;j++){
    const u=(i-3.5)*.173,v=(j-3.5)*.173
    box(u,.928,v,.173,.038,.173,(i+j)%2?ink:ivory)
    if(j===0||j===7)cyl(u,1.068,v,.108,.247,.111,j===0?red:brass)
   }
   motion(1.045,()=>cyl(0,0,0,.109,.188,.107,brass),t=>{moving.position.z=.29*Math.cos(t*2)})
  }
 }else if(kind==='mist'||kind==='flowers'){
  bench(wood)
  pots(kind==='flowers')
  for(let a of [-1,1])box(a*1.374,1.82,-.51,.045,2.13,.059,steel)
  box(0,2.9,-.51,2.8,.146,.14,brass)
  motion(2.43,()=>{
   for(let i=0;i<37;i++)oval(Math.sin(i*3)*1.293,.313*Math.cos(i),.18*Math.sin(i),.031,.083,.037,0x96edff,true)
  },t=>{moving.position.y=2.46-(t*1.8%1)})
 }else if(['press','sewing','mixer','stamp','type','counter'].includes(kind)){
  bench(wood)
  if(kind==='mixer'){
   cyl(0,1.321,.132,1.146,.85,1.146,steel2)
   box(0,1.772,-.497,.677,1.756,.51,red)
   oval(0,2.434,0,1.015,.643,1.454,red)
   motion(1.954,()=>{
    cyl(0,0,.18,.079,.623,.086,steel)
    box(0,-.153,.18,.56,.091,.077,ink)
   },t=>{moving.rotation.y=3*t})
  }else if(kind==='type'||kind==='counter'){
   box(0,1.121,0,1.756,.446,1,ink)
   for(let j=0;j<3;j++)for(let i=-5;i<=5;i++)cyl(i*.134,1.375,.12+j*.145,.111,.063,.111,ivory)
   box(0,1.504,-.286,1.814,.36,.33,steel)
   motion(1.839,()=>{
    box(0,0,-.43,1.12,.753,.046,ivory)
    for(let i=0;i<5;i++)box(0,.27-i*.079,-.4,.736,.031,.023,ink)
   },t=>{moving.position.x=.38*Math.cos(2.23*t)})
  }else{
   box(-.786,1.454,-.22,.437,1.081,.68,wall)
   box(0,2,-.22,1.985,.39,.681,wall)
   box(0,.992,0,1.877,.154,1.091,steel2)
   const needle=kind==='sewing'
   motion(1.621,()=>{
    cyl(.54,0,-.19,needle?.048:.17,.72,needle?.048:.17,ink)
    if(!needle)box(.49,-.278,-.18,.814,.149,.81,steel)
   },t=>{moving.position.y=1.613+.181*Math.cos(t*(needle?13:3.71))})
   if(needle)for(let i=0;i<5;i++)cyl(-.76+i*.316,2.367,-.24,.157,.316,.157,tones[i])
  }
 }else if(kind==='lift'||kind==='motor'){
  if(kind==='lift'){
   for(let a of [-1,1]){
    box(a*1.867,1.389,0,.238,2.791,.36,red)
    for(let j=0;j<5;j++)box(a*1.867,.387+j*.216,.19,.237,.101,.027,yellow).rotation.z=a*.282
   }
   motion(.24,()=>{
    box(0,0,0,3.54,.21,1.697,steel)
    for(let a of [-1,1])box(0,.09,a*.82,3.41,.148,.096,accent)
   },t=>{moving.position.y=.718-.495*Math.cos(t*1.252)})
   const car=pool?.list[4]?.parked.clone()
   if(car){
    car.visible=true;car.position.set(0,.148,0);car.scale.multiplyScalar(.699);car.rotation.y=PI/2;moving.add(car)
   }else part(moving,()=>box(0,.521,0,2.83,.861,1.36,red))
  }else{
   bench(ink)
   box(0,1.323,0,1.72,.76,1.08,steel)
   for(let a of [-1,1])for(let i=0;i<4;i++){
    const u=(i-1.5)*.392
    cyl(u,1.761,a*.266,.317,.678,.317,steel2).rotation.x=.448*a
    cyl(u,2.084,a*.38,.321,.124,.321,red)
   }
   motion(1.413,()=>rotor(0,0,.625,.837),t=>{moving.rotation.z=3.344*t})
  }
 }else if(kind==='bag'){
  for(let a of [-1,1])box(1.21*a,1.565,0,.104,3.139,.15,steel)
  box(0,3.139,0,2.55,.14,.181,steel)
  motion(3.1,()=>{
   for(let a of [-1,1])bar([0,0,0],[.277*a,-.478,0],.035,steel)
   cyl(0,-1.421,0,.801,1.928,.81,red)
   for(let y of [-.61,-.77,-2.16])cyl(0,y,0,.821,.096,.821,ivory)
   box(0,-1.21,.39,.387,.359,.04,ink)
  },t=>{moving.rotation.z=.297*Math.sin(t*2.7)})
 }else if(kind==='bike'){
  for(let a of [-1,1]){
   bar([a*.87,.41,0],[0,.91,0],.107,steel)
   box(a*.869,.13,0,.16,.169,1.167,ink)
   bar([a*.87,.13,0],[a*.717,1.61,0],.074,steel)
  }
  box(-.717,1.61,0,.499,.135,.366,ink)
  box(.717,1.61,0,.115,.104,.901,ink)
  motion(.684,()=>{rotor(0,0,.036,.928)
   for(let a of [-1,1])box(.41*a,0,.262,.245,.11,.342,red)
  },t=>{moving.rotation.z=-t*3})
 }else if(kind==='scope'||kind==='flash'||kind==='mic'){
  for(let j=0;j<3;j++)bar([0,1.356,0],[Math.cos(j*2.094)*.777,.064,Math.sin(j*2.094)*.717],.064,steel2)
  cyl(0,1.622,0,.117,.668,.117,ink)
  if(kind==='scope'){
   motion(2,()=>{
    bar([-.793,0,0],[.772,.448,0],.492,ivory)
    bar([.599,.407,0],[.841,.454,0],.557,ink)
    bar([-.968,-.052,0],[-.786,0,0],.216,ink)
   },t=>{moving.rotation.y=-.37-.58*Math.sin(.82*t)})
  }else if(kind==='flash'){
   box(0,1.96,0,1.48,.937,.454,ink)
   disc(0,1.94,.294,.708,.489,steel)
   disc(0,1.94,.574,.6,.098,black)
   box(0,2.648,0,.55,.44,.432,steel)
   lit(()=>box(0,2.672,.244,.45,.26,.057,ivory,true))
   run=t=>{powered.visible=Math.cos(5*t)>.67}
  }else{
   oval(0,2.03,0,.45,.719,.418,steel2)
   for(let i=-3;i<=3;i++)box(0,2.05+i*.066,.201,.322,.03,.021,ink)
   hoop(0,2.021,.441,.633,ink)
   lit(()=>disc(0,1.72,.236,.09,.04,red,true))
  }
 }else if(kind==='vault'){
  box(0,1.306,-.318,2.781,2.612,.816,steel)
  disc(0,1.356,.145,2.382,.311,steel2);disc(0,1.356,.29,2.157,.159,ink)
  for(let i=0;i<12;i++)disc(.967*Math.cos(i*PI/6),1.356+.967*Math.sin(i*PI/6),.428,.11,.137,brass)
  motion(1.356,()=>{
   hoop(0,0,.513,1.489,brass)
   for(let i=0;i<3;i++)box(0,0,.525,.079,1.36,.116,brass).rotation.z=i*PI/3
   disc(0,0,.577,.33,.109,steel)
  },t=>{moving.rotation.z=t*.747})
 }else if(kind==='easel'||kind==='slides'||kind==='enlarge'){
  for(let a of [-1,1])bar([a*.784,.03,0],[a*.174,2.782,-.328],.09,brass)
  box(0,1.825,-.23,2.35,1.664,.153,wood)
  box(0,1.825,-.122,2.212,1.541,.069,ivory)
  const print=()=>{box(0,1.822,-.066,2.025,1.321,.039,0xf18a65,true)
   disc(.446,2.081,-.019,.546,.046,0xffdf96,true)
   for(let i=-4;i<=4;i++)box(i*.221,1.446,.021,.223,.48+Math.sin(i)*.163,.041,teal)
  }
  if(kind==='easel')print()
  else lit(print)
  if(kind==='enlarge'){
   box(0,.528,0,2.239,1.051,1.4,ink)
   box(0,2.842,0,1.067,.42,.851,red)
  }
 }else if(kind==='winch'||kind==='surf'){
  bench(ink)
  if(kind==='winch'){
   for(let a of [-1,1])cyl(a*1.246,1.599,0,1.449,.179,1.448,red).rotation.z=PI/2
   for(let i=-6;i<=6;i++)cyl(i*.165,1.599,0,1.074,.159,1.074,brass).rotation.z=PI/2
   motion(1.57,()=>box(0,0,.534,2,.081,.052,ink),t=>{moving.rotation.x=t*1.287})
  }else{
   for(let a of [-1,1])box(a*.977,1.318,0,.139,.837,.65,brass)
   motion(1.694,()=>{
    oval(0,0,0,3.852,.961,.235,ivory)
    box(0,0,.106,3.181,.145,.028,accent)
    disc(1.1,0,.152,.284,.03,red)
   },t=>{moving.rotation.x=.718*Math.sin(t*1.25)})
  }
 }else if(['console','radio','pinball'].includes(kind)){
  bench(ink)
  for(let i=-1;i<=1;i++){
   box(i*.851,1.409,-.459,.799,.966,.338,steel)
   if(kind==='radio')hoop(i*.85,1.692,-.233,.43,ink)
   else box(i*.851,1.492,-.26,.661,.576,.051,ink)
   lit(()=>{for(let j=0;j<4;j++)box(i*.851,1.315+j*.1,-.182,.493,.045,.02,j%2?accent:yellow,true)})
  }
  for(let i=-5;i<=5;i++){
   box(i*.223,.954,.171,.083,.061,.686,steel2)
   box(i*.223,1.027,.192+.225*Math.sin(i),.119,.09,.121,tones[(i+5)%5])
  }
  motion(1.85,()=>{for(let a of [-1,1])disc(a*.988,0,-.226,.116,.094,red,true)},t=>{moving.position.y=1.697+.18*Math.sin(t*4)})
 }else throw new Error('Objet inconnu '+kind)
 batch(pieces.splice(start),fixed)
 const status=new T.Group();fixed.add(status)
 part(status,()=>{for(let a of [-1,1])box(a*(w*.5-.13),.04,0,.05,.058,d*.788,accent,true)})
 // Use elapsed running time so a switch never teleports a rotating prop.
 let elapsed=0,previous
 return {update(t,on,actor){
  if(previous!==undefined&&on)elapsed+=Math.max(0,Math.min(.1,t-previous))
  previous=t;powered.visible=status.visible=!!on
  if(on)run(elapsed)
  else if(kind==='locker'){moving.rotation.y=0;moving.position.x=-.341}
  if(kind==='mist'||kind==='flowers')moving.visible=!!on
  fixed.visible=!(actor&&actor.view!==1&&actor.z<z-d/2&&Math.abs(actor.x-x)<w/2+.24)
 }}
}
