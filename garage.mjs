import {cockpit} from './cockpit.mjs'
import {paints as swatches,inventory} from './ownership.mjs'
import {damage,deform} from './mechanics.mjs'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {glazing,clearcoat} from './surfaces.mjs'
import {origins} from './game.mjs'
import {smooth} from './motion.mjs'
const {cos,sin,PI}=Math
export function garage({root,group,add,box,bar,bake,texture,footprint,shell,paint,lit,mobile}){
 const enamel=new T.MeshStandardMaterial({roughness:.27,metalness:.29,vertexColors:true,side:T.DoubleSide})
 clearcoat(enamel)
 const mirror=glazing(new T.MeshStandardMaterial({color:0x78949e,metalness:.25,roughness:.17,transparent:true,opacity:.48,depthWrite:false,vertexColors:true,side:T.DoubleSide}))
 const windscreen=glazing(mirror.clone());windscreen.side=T.FrontSide
 const black=0x14141b,trim=0x23252b,silver=0xd7d3c7,amber=0xf08a23
 const pal=[0xad281a,0x309786,0x264967,0xba7a38,0xc34029,0x23615b]
 const paints=[0xffb358,0xeee7c9,0xc7a869,0xffe6cc,0xffecba,0xb6d0bc]
 const rubber=new T.CylinderGeometry(1,1,1,mobile?20:32),rim=new T.TorusGeometry(.207,.015,6,mobile?20:30)
 const halo=texture(128,128,g=>{
  const grad=g.createRadialGradient(64,64,0,64,64,64)
  for(const [a,b] of [[0,1],[.12,.57],[.36,.17],[.75,.033],[1,0]])grad.addColorStop(a,'rgba(255,255,255,'+b+')')
  g.fillStyle=grad;g.fillRect(0,0,128,128)
 })
 function glow(p,x,y,z,size,color){
  let a=new T.Sprite(new T.SpriteMaterial({map:halo,color,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
  a.position.set(x,y,z);a.scale.set(size,size*.68,1);p.add(a);return a
 }
 function plane(g,col,m,...corners){
  const pos=[],uv=[]
  for(let n of [0,1,2,0,2,3]){pos.push(...corners[n]);uv.push(n===1||n===2?1:0,n>=2?1:0)}
  const a=new T.BufferGeometry()
  a.setAttribute('position',new T.Float32BufferAttribute(pos,3));a.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  a.computeVertexNormals();add(g,a,0,0,0,1,1,1,col,m)
 }
 function wheel(side,z,classic){
  const pivot=new T.Group(),roll=group(pivot,0,0,0)
  pivot.position.set(side*.899,.338,z)
  const disc=(offset,r,w,c,m)=>{const a=add(roll,rubber,side*offset,0,0,r,w,r,c,m);a.rotation.z=PI/2;return a}
  disc(0,.336,.226,0x121217);disc(.107,.318,.041,0x232227);disc(.124,.297,.016,0x14151a)
  disc(.133,.222,.019,silver,paint);disc(.148,.197,.025,0x28272a)
  add(roll,rim,side*.146,0,0,1,1,1,silver,paint).rotation.y=PI/2
  for(let i=0;i<(classic?14:7);i++){
   const a=PI*2*i/(classic?14:7),h=classic?.138:.115
   box(roll,side*.164,sin(a)*h,cos(a)*h,.018,classic?.024:.048,classic?.119:.164,classic?0xd4c19e:0xaca8a1,paint).rotation.x=-a
  }
  disc(.17,.067,.028,0xcdc6b3,paint);disc(.188,.039,.013,0x403431)
  for(let i=0;i<5;i++)box(roll,side*.191,.051*sin(i*1.257),.051*cos(i*1.257),.014,.016,.016,silver)
  bake(roll)
  return {pivot,roll,z}
 }
 function build(id){
  const [x,z,,,type]=origins[id],coat=pal[type],stripe=paints[type],classic=type%2===1
  const body=new T.Group(),base=group(root,x,-.115,z,x<0?PI:0),shade=group(base),lamps=[],wheels=[],doors=[]
  const custom=inventory.includes(id)
  const panel=custom?enamel.clone():null,detail=custom?enamel.clone():null
  if(custom){clearcoat(panel);clearcoat(detail)}
  let current
  function colorize(finish){
   const old=current
   if(custom){
    panel.color.set(finish?swatches[finish.paint][1]:coat)
    detail.color.set(finish?swatches[finish.accent][1]:coat)
   }
   current=finish;return old
  }
  colorize()
  function finishParts(part){
   if(custom)part.traverse(o=>{
    if(o.tint!==coat&&o.tint!==stripe)return
    o.material=o.tint===stripe?detail:panel;o.tint=0xffffff
   })
   bake(part)
  }
  const roof=classic?1.434:1.381,end=classic?-1.127:-.916,front=classic?.419:.262
  footprint(shade,0,0,3.54,6.52,.017)
  for(let k of [-1,1])for(let f of [-1,1])footprint(shade,k*.884,1.42*f,.84,1.12,.021)
  bake(shade)
  box(body,0,.382,0,1.55,.411,4.59,black)
  box(body,0,.508,.021,1.721,.342,4.642,coat,paint)
  shell(body,[[.68,.948,2.38,-2.36,.129],[.755,.967,2.37,-2.36,.136,.021],[.837,.923,2.22,-2.28,.116,.067],[.887,.851,1.13,-1.62,.145]],coat,enamel,false)
  shell(body,[[roof-.04,.747,front+.066,end-.04,.093],[roof+.014,.721,front,end,.1],[roof+.034,.618,front-.182,end+.14,.12]],custom?stripe:type===3?0xffe0b0:coat,enamel)
  plane(body,0x263345,windscreen,[-.815,.885,1.095],[.815,.885,1.095],[.724,roof,front],[-.724,roof,front])
  plane(body,0x263440,mirror,[.818,.897,-1.679],[-.818,.897,-1.679],[-.701,roof,end],[.701,roof,end])
  box(body,0,.892,-1.691,1.626,.031,.042,black);box(body,0,.892,1.095,1.61,.024,.044,black)
  for(let k of [-1,1]){
   const X=a=>k*a,D=(x,y,z)=>[X(x),y,z]
   for(let f of [-1,1]){
    let zc=f*1.42
    const w=wheel(k,zc,classic);wheels.push(w);base.add(w.pivot)
    for(let i=0;i<14;i++){
     const a=i/14*PI,b=(i+1)/14*PI,p=D(.968,.319+.402*sin(a),zc+.419*cos(a)),q=D(.968,.319+.402*sin(b),zc+.419*cos(b))
     plane(body,coat,enamel,p,q,D(.961,.756,q[2]),D(.961,.756,p[2]))
     bar(body,p,q,.029,classic?silver:0x382325,paint)
    }
    for(let j of [-1,1])bar(body,D(.968,.319,zc+j*.419),D(.948,.223,zc+j*.427),.026,trim)
    box(body,X(.903),.46,f*2.091,.119,.496,.506,coat,paint)
    box(body,X(.964),.568,f*2.069,.023,.061,.421,trim)
    box(body,X(.965),.645,f*2.174,.024,.078,.152,f>0?amber:0xb6241e,lit)
    box(body,X(.91),.246,f*2.055,.128,.064,.444,black)
   }
   box(body,X(.88),.471,0,.136,.51,2.024,0x1d1b20)
   box(body,X(.927),.234,0,.088,.096,2.048,coat,paint)
   box(body,X(.975),.25,0,.011,.036,2.023,trim)
   box(body,X(.946),.493,-.916,.041,.421,.199,coat,paint)
   const edge=classic?-.292:-.796
   if(classic){
    box(body,X(.951),.51,-.649,.027,.475,.673,coat,paint)
    box(body,X(.974),.683,-.787,.03,.044,.21,silver,paint)
    box(body,X(.971),.558,-.652,.017,.041,.704,black)
   }
   const hinge=new T.Group(),leaf=group(hinge,0,0,0),length=.999-edge
   hinge.position.set(X(.951),0,.999)
   box(leaf,0,.514,-length/2,.055,.475,length-.016,coat,paint)
   box(leaf,X(.031),.549,-length/2,.023,.051,length-.02,trim)
   box(leaf,X(.041),.568,-length/2,.012,.014,length-.01,silver,paint)
   box(leaf,X(.033),.699,-length+.186,.026,.059,.207,black)
   box(leaf,X(.05),.716,-length+.186,.026,.021,.189,silver,paint)
   box(leaf,X(.03),.742,-length/2,.013,.019,length-.028,stripe,paint)
   plane(leaf,coat,enamel,D(.023,.749,-.015),D(.023,.749,-length),D(-.104,.894,-length),D(-.104,.894,0))
   bar(leaf,D(-.103,.894,-length),D(-.104,.894,-.002),.042,classic?silver:black,paint)
   plane(leaf,0x22334b,mirror,D(-.095,.886,-length),D(-.104,.889,.004),D(-.227,roof-.041,front-.977),D(-.219,roof-.041,-length+.023))
   bar(leaf,D(-.104,.895,-length),D(-.216,roof-.023,-length+.014),.049,black)
   bar(leaf,D(-.1,.877,-.061),D(.092,1.008,-.15),.041,trim)
   box(leaf,X(.12),1.014,-.154,.181,.113,.111,coat,paint)
   box(leaf,X(.122),1.014,-.214,.157,.088,.021,silver,mirror)
   finishParts(leaf);doors.push({k,hinge})
   plane(body,0x263644,mirror,D(.838,.898,-1.513),D(.846,.891,edge),D(.738,roof-.036,edge+.028),D(.719,roof-.036,end+.058))
   plane(body,coat,enamel,D(.82,.887,-1.71),D(.856,.887,-1.39),D(.734,roof,end+.095),D(.701,roof+.01,end-.043))
   bar(body,D(.835,.894,1.061),D(.721,roof,.36+(classic?.093:-.072)),.074,coat,paint)
   bar(body,D(.751,roof-.018,end),D(.751,roof-.018,front+.06),.039,classic?silver:trim,paint)
   bar(body,D(.791,.907,-1.692),D(.674,roof-.013,end+.022),.041,trim)
   bar(body,D(.84,.898,-1.62),D(.84,.898,edge),.042,classic?silver:black,paint)
   box(body,X(.916),.779,-1.587,.025,.02,1.271,stripe,paint)
   if(!classic)for(let i=0;i<4;i++)bar(body,D(.849,.923+i*.056,-1.36+i*.091),D(.854,.923+i*.056,-1.214+i*.091),.03,trim)
   bar(body,D(.53,.87,1.17),D(.579,.823,2.149),.015,0x412d28)
   box(body,X(.425),.673,-.545,.486,.548,.185,0x322624).rotation.x=-.19
   box(body,X(.425),1.01,-.61,.335,.207,.142,0x46342e)
   box(body,X(.425),.447,-.21,.527,.133,.672,0x4c3430)
   box(body,X(.392),.765,-1.126,.648,.205,.28,0x29272b)
  }
  box(body,0,.686,-.32,1.636,.018,2.638,0x231e21)
  box(body,0,.878,-1.45,1.62,.02,.46,0x29272b)
  box(body,0,.878,.914,1.62,.02,.416,0x231e21)
  box(body,0,.711,-.088,.224,.255,1.025,0x332725)
  box(body,0,.846,.088,.173,.018,.247,trim)
  bar(body,[0,.832,.098],[0,.94,.06],.025,silver,paint)
  box(body,0,.952,.06,.073,.054,.064,black)
  for(const k of [-1,1]){
   box(body,k*.818,.731,-.2,.09,.306,1.802,0x312c29)
   box(body,k*.778,.816,-.077,.063,.043,.417,0x54443b)
   box(body,k*.777,.852,.253,.023,.024,.153,silver,paint)
   box(body,k*.38,roof-.044,front-.118,.537,.033,.171,0x322c29)
  }
  box(body,0,roof-.023,(front+end)/2,1.42,.022,front-end,0x36302f)
  box(body,0,.722,.721,1.64,.282,.404,trim)
  for(const k of [-1,1])box(body,k*.803,.887,.402,.055,.025,1.24,trim)
  box(body,0,.844,.487,1.577,.099,.151,0x322721)
  // Stamped bonnet ridges and ventilation at the foot of the screen.
  for(const k of [-1,1]){
   bar(body,[k*.472,.894,1.14],[k*.549,.841,2.185],.014,classic?silver:coat,paint)
   for(let j=0;j<7;j++)box(body,k*(.121+j*.041),.886,1.239,.019,.012,.137,trim).rotation.x=.054
   box(body,k*.637,.81,-1.994,.385,.018,.023,trim)
   box(body,k*.674,.309,2.428,.21,.057,.032,0xf4c888,lit)
   box(body,k*.819,.302,-2.425,.111,.04,.019,0x9e2619,lit)
   for(let j=0;j<4;j++)box(body,k*.425,.999+j*.022,-.686,.24,.007,.008,0x64493c)
   box(body,k*.437,.934,-1.157,.316,.122,.151,0x46342e)
  }
  if(!classic){
   shell(body,[[.867,.323,1.77,1.22,.04],[.914,.286,1.65,1.27,.047]],coat,enamel)
   box(body,0,.891,1.719,.46,.029,.012,black).rotation.x=-.35
  }
  for(let f of [-1,1]){
   const face=new T.Group();face.position.z=f*2.38;face.rotation.y=f<0?PI:0
   box(face,0,.325,0,1.813,.136,.074,trim)
   box(face,0,.429,.016,1.938,.127,.146,classic?silver:coat,paint)
   box(face,0,.446,.09,1.94,.054,.03,black)
   box(face,0,.502,.087,1.853,.019,.02,silver,paint)
   box(face,0,.634,.012,1.847,.232,.033,black)
   if(f===1){
    if(classic){
     for(let i=-9;i<=9;i++)box(face,i*.039,.64,.04,.013,.177,.024,silver,paint)
    }else for(let i=0;i<6;i++)box(face,0,.563+.027*i,.039,.76,.011,.012,0xafaba6,paint)
    for(let k of [-1,1]){
     box(face,0,.64+k*.096,.045,.789,.013,.022,silver,paint)
     box(face,k*.39,.64,.045,.013,.192,.022,silver,paint)
    }
    box(face,0,.64,.041,.073,.12,.02,0xc49b54,paint)
   }
   for(let k of [-1,1]){
    if(f<0){
     box(face,k*.585,.637,.032,.615,.169,.04,0x571518)
     for(let i=0;i<4;i++){
      const u=.352+i*.149
      box(face,k*u,.64,.055,.128,.13,.017,i===3?0xe96218:0x941610,lit)
      for(let j=0;j<3;j++)box(face,k*u,.599+.04*j,.07,.124,.014,.013,i===3?0xff9621:0xe72712,lit)
     }
    }else{
     for(let j=0;j<2;j++){
      box(face,k*(.512+.191*j),.645,.035,.178,.135,.039,0xf5dfaa,lit)
      box(face,k*(.512+.191*j),.65,.057,.14,.088,.009,0xfff0ce,lit)
     }
     box(face,k*.838,.645,.041,.062,.143,.026,amber,lit)
    }
   }
   if(f<0){
    for(const k of [-1,1])box(face,0,.64+.107*k,.06,1.802,.012,.018,classic?silver:trim,paint)
    box(face,0,.77,.007,.112,.037,.036,silver,paint)
    const tag=texture(256,96,(ctx,w,h)=>{
     ctx.fillStyle='#ffedcd';ctx.fillRect(0,0,w,h);ctx.fillStyle='#a4412d';ctx.font='bold 17px sans-serif';ctx.textAlign='center'
     ctx.fillText('SANTA  VELORA',128,20);ctx.fillStyle='#192e49';ctx.font='bold 60px sans-serif'
     ctx.fillText('MLZ  '+(180+id),128,77,226)
     ctx.strokeStyle='#514c50';ctx.lineWidth=7;ctx.strokeRect(0,0,w,h)
    })
    add(face,new T.PlaneGeometry(),0,.632,.075,.459,.171,1,0xffffff,new T.MeshBasicMaterial({map:tag,vertexColors:true}))
    for(let k of [-1,1]){
     const pipe=add(face,rubber,k*.656,.206,.023,.07,.169,.07,silver,paint);pipe.rotation.x=PI/2
     add(face,rubber,k*.656,.206,.112,.053,.013,.053,black).rotation.x=PI/2
    }
    if(!classic){
     for(let k of [-1,1])box(face,k*.58,.859,-.22,.065,.132,.113,black)
     box(face,0,.926,-.22,1.807,.051,.172,coat,paint).rotation.x=.14
    }
   }
   body.add(face)
  }
  finishParts(body)
  for(const a of doors)body.add(a.hinge)
  base.add(body)
  // Stationary cars share the exact same silhouette with all static parts batched.
  base.updateWorldMatrix(true,true)
  const parked=new T.Group(),parts=new Map(),inv=base.matrixWorld.clone().invert()
  base.traverse(o=>{
   if(!o.isMesh)return
   if(!parts.has(o.material))parts.set(o.material,[])
   const a=o.geometry.clone()
   a.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
   parts.get(o.material).push(a)
  })
  for(let [material,geos] of parts){
   const o=new T.Mesh(mergeGeometries(geos),material)
   o.castShadow=!material.isMeshBasicMaterial&&material!==mirror;o.receiveShadow=true
   parked.add(o);geos.forEach(g=>g.dispose())
  }
  root.add(parked)
  const brake=new T.MeshBasicMaterial({color:0xff3923}),back=new T.MeshBasicMaterial({color:0xfff9d8})
  for(let k of [-1,1]){
   const light=new T.Mesh(new T.BoxGeometry(.413,.081,.017),brake);light.position.set(k*.503,.642,-2.463);body.add(light)
   const reverse=new T.Mesh(new T.BoxGeometry(.157,.071,.02),back);reverse.position.set(k*.331,.344,-2.428);body.add(reverse)
   const red=glow(body,k*.52,.639,-2.491,1.31,0xff2f12),warm=glow(body,k*.62,.626,2.456,1.36,0xffddaa)
   const trail=new T.Mesh(new T.PlaneGeometry(.835,2.56),new T.MeshBasicMaterial({color:0xff2b10,transparent:true,depthWrite:false,map:halo,blending:T.AdditiveBlending}))
   trail.rotation.x=-PI/2;trail.position.set(k*.55,.014,-2.95);base.add(trail)
   lamps.push({light,reverse,red,warm,trail})
  }
  // The door meshes use hinge coordinates. Keep their hinges and wheels operational.
  let previous='0,0,0,0'
  const originals=new Map()
  function reshape(c){
   if(previous==='0,0,0,0'&&!damage(c))return
   const key=c.dents.join(',')
   if(previous===key)return
   previous=key
   function bend(mesh,ox=0,oz=0){
    const g=mesh.geometry,p=g.attributes.position
    if(!originals.has(mesh))originals.set(mesh,{pos:p.array.slice(),normal:g.attributes.normal.array.slice()})
    const src=originals.get(mesh)
    if(!damage(c)){
     p.array.set(src.pos);g.attributes.normal.array.set(src.normal);g.attributes.normal.needsUpdate=true
    }else{
     for(let i=0;i<p.count;i++){
      const n=i*3,[x,y,z]=deform(src.pos[n]+ox,src.pos[n+1],src.pos[n+2]+oz,c.dents)
      p.setXYZ(i,x-ox,y,z-oz)
     }
     g.computeVertexNormals()
    }
    p.needsUpdate=true;g.computeBoundingSphere()
   }
   for(const o of body.children)if(o.isMesh&&o.geometry.attributes.color)bend(o)
   for(const {hinge} of doors)hinge.traverse(o=>{if(o.isMesh)bend(o,hinge.position.x,hinge.position.z)})
   for(const l of lamps)for(const bulb of [l.light,l.reverse,l.red,l.warm]){
    const p=bulb.userData.rest??=bulb.position.clone()
    bulb.position.set(...deform(p.x,p.y,p.z,c.dents))
   }
  }
  let smoke
  function update(c,d){
   if(current!==c.finish)colorize(c.finish)
   reshape(c)
   const wear=damage(c)
   if(wear>=60&&!smoke){
    smoke=Array.from({length:mobile?5:9},()=>{
     const a=new T.Sprite(new T.SpriteMaterial({map:halo,color:0xbbc5c6,transparent:true,depthWrite:false}))
     base.add(a);return a
    })
   }
   if(smoke)smoke.forEach((a,i)=>{
    const u=(d.clock*.61+i/smoke.length)%1
    a.visible=wear>=60
    a.position.set(.13+sin(7*u+i)*.16+u*.44,.91+u*1.86,1.71-u*(.4+Math.abs(c.speed)*.21))
    a.scale.setScalar(.66+u*1.78);a.material.opacity=(wear-48)*.012*(1-u)
   })
   const active=d.seat===id,j=d.door?.id===id?d.door:null
   base.position.set(c.x,c.y,c.z);base.rotation.y=c.angle
   base.visible=!!(active||j||wear);parked.visible=!base.visible
   if(parked.visible){parked.position.copy(base.position);parked.rotation.y=c.angle;return}
   body.rotation.x=active?c.pitch:0;body.rotation.z=active?c.roll:0
   body.position.y=active&&wear<100?.0025*sin(d.clock*31)+c.impact*.013:0
   for(const a of doors)a.hinge.rotation.y=j&&a.k===j.side?-a.k*1.04*smooth(0,.29,j.f)*(1-smooth(.61,1,j.f)):0
   for(const a of wheels){a.pivot.rotation.y=a.z>0?c.steer:0;a.roll.rotation.x=c.spin}
   for(let l of lamps){
    l.light.visible=active&&c.brake;l.reverse.visible=active&&c.gear===-1
    l.red.visible=l.warm.visible=l.trail.visible=active&&wear<100
    l.red.material.opacity=c.brake?.98:.32;l.warm.material.opacity=.57
    l.trail.material.opacity=c.brake?.825:.276
   }
  }
  return {base,body,parked,colorize,update,roof,front}
 }
 const list=origins.map((o,i)=>i?build(i):null)
 const cabin=cockpit({box,bar,group,add,bake,texture,lit})
 return {list,cabin,step(d,weather){
  for(let i=1;i<list.length;i++)list[i].update(d.fleet[i],d)
  cabin.update(list[d.seat],d,weather)
 }}
}
