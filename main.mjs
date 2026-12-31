import {stairEntry,validStair,landing,besideExit,stairPath,top} from './stairs.mjs'
import {cameraNames,nextCamera} from './cockpit.mjs'
import {react,delayCall,crowdLine,breakUp,nameOf} from './crowd.mjs'
import {atDesk,beginRaid,tills,pending,emptyFor} from './register.mjs'
import {racks,wearing,owned,quote,dress} from './wardrobe.mjs'
import {atms,gigs,workTarget,balance,runs,instruction,baggage,takeJob,progress,bankMove} from './economy.mjs'
import {paints,inventory,prices,available,owns} from './ownership.mjs'
import {damage,repair,zones} from './mechanics.mjs'
import {clockRate,climate,nextTime} from './weather.mjs'
import {alarm,privateCar,witnesses,report,patrol,restore,status as policeStatus} from './patrol.mjs'
import {challenge,moveDuel} from './duel.mjs'
import {bout,tick,input,record,warning,lessons} from './boxing.mjs'
import {closestLocal,localInfo,staff} from './locals.mjs'
import {stores as counters} from './shops.mjs'
import {allSpaces,annexes,levels,allowedRoom,sideDoor,levelLabel} from './floors.mjs'
import {insideOK,pointOf,spaceOf,toDesk,roomPath,upstairs,roomNames,entrances} from './places.mjs'
import {hubs,stopsOutside,total,transfer} from './island.mjs'
import {chart} from './chart.mjs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {poi,morning,clamp,dist,ease,turn,pass,findPath,next,fresh,goal,task,valid,apply,calls,reasons} from './game.mjs'
import {script,answers,replies} from './house.mjs'
import {soundtrack} from './audio.mjs'
import {view} from './view.mjs'
import {motion,simulate,jump,vaultAt,interrupt} from './motion.mjs'
import {deliverCar,vehicleState,resumable,snapshot,enter,leave,advanceDrive,selectDoor,titleOf,kmh,rescue} from './drive.mjs'
import {district,roadPath} from './east.mjs'
import {mapDraw} from './atlas.mjs'
const $=s=>document.getElementById(s),icon=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>',audio=soundtrack()
let drive,pads={},s,motor,faceTo=null,active=false,busy=false,engine,mode='loading',t=0,keys={},stick=[0,0],route=[],walking=false,chosen,guide=[],last=0,modalExit=null,run=false
const SAVE='nsgr-forty-bucks-02',touch=matchMedia('(pointer:coarse)').matches
let slot,storeOK=true
try{let data=JSON.parse(localStorage.getItem(SAVE));if(resumable(data))slot=data}catch{storeOK=false}
function save(){
 if(!s||!drive||motor?.airborne||motor?.vault||motor?.windup)return
 const state=snapshot(s,drive);if(!state)return
 state.pin=chosen||null;slot=state
 try{localStorage.setItem(SAVE,JSON.stringify(slot))}catch{storeOK=false}
}
const set=(id,txt)=>{if($(id).textContent!==txt)$(id).textContent=txt}
function showTitle(){
 audio.rain(0)
 audio.motor(null);active=false;close();$('title').hidden=false;$('hud').hidden=true
 $('start').innerHTML=(slot?'Continuer':'Jouer à Miraluz')+icon('go')
 set('intro',slot?'Nouvelle partie':'Depuis le prologue')
 set('subtitle',slot?(slot.home?'Lake Aldercrest':'Miraluz')+'   ·   '+money(slot.money)+'   ·   '+(next(slot)?task(slot,next(slot)):'Balade libre'):'Un aller simple. Quarante dollars en poche.')
}
let toastId,tipId
function toast(text){clearTimeout(toastId);set('toast',text);$('toast').hidden=false;toastId=setTimeout(()=>$('toast').hidden=true,3300)}
function tip(text,ms=6100){clearTimeout(tipId);set('tip',text);$('tip').hidden=false;tipId=setTimeout(()=>$('tip').hidden=true,ms)}
const money=n=>n+' $'
const stamp=n=>[Math.floor(n/60)%24,Math.floor(n)%60].map(x=>('0'+x).slice(-2)).join(' h ')
const surface=(w,h)=>{let canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;return canvas}
let qualityScale=1,slowTime=0
function resize(){
 let scale=Math.min(touch?1.45:1.75,devicePixelRatio||1,Math.sqrt((touch?1080000:2110000)/(innerWidth*innerHeight)))*qualityScale
 let w=Math.round(scale*innerWidth),h=Math.round(scale*innerHeight)
 if(mode==='3D')engine.resize(w,h)
 else {$('alt').width=w;$('alt').height=h}
 if(active&&s)render(0,0)
}
let fallbackView
function fallback(){
 if(fight)leaveRing()
 if(s?.inside){delete s.inside;motor=motion(s);halt();updateHUD()}
 mode='plan';$('scene').hidden=true;$('alt').hidden=false;resize()
 if(active)tip('Mode plan · La 3D demande WebGL. Tu peux continuer à jouer ici.',6500)
}
async function prepare(){
 if(mode!=='loading')return
 let canvas=$('scene'),ctx
 try{
  ctx=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'})||canvas.getContext('webgl',{antialias:true})
  if(!ctx)return fallback()
  const renderer=new T.WebGLRenderer({canvas,context:ctx,antialias:true,powerPreference:'high-performance'})
  const interiors=new T.TextureLoader().loadAsync(window.miraluzRooms||'art/interieurs.jpg').catch(()=>null)
  const model=await new GLTFLoader().loadAsync('Jayley-V8.glb',e=>{if(e.total)set('loadtext','Jayley Parker · '+Math.min(99,Math.round(100*e.loaded/e.total))+' %')})
  set('loadtext','Ouverture du quartier…')
  engine=view(renderer,surface,model,touch,await interiors);mode='3D';resize()
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()})
 }catch(err){console.warn('Affichage de secours',err);fallback()}
}
window.addEventListener('resize',resize)
function resetInput(){
 pads={};for(const b of document.querySelectorAll('[data-pad]'))b.classList.remove('down')
 keys={};drag=null;joyId=null;stick=[0,0];$('joy').firstElementChild.style.transform=''
}
let passage=null
function halt(){passage=null;if(drive)drive.approach=null;walking=false;route=[];faceTo=null;if(motor)interrupt(motor);resetInput()}
function close(){
 if(!$('modal').hidden){let v=$('paper').querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}}
 $('modal').hidden=true;$('paper').replaceChildren();modalExit=null
}
function panel(title,content,options=[],type='',exit=null,caption=''){
 audio.rain(0);audio.motor(null);close();halt();$('tip').hidden=true
 const modal=$('modal'),p=$('paper')
 modal.className=type;modal.hidden=false;modalExit=exit
 p.innerHTML=(caption?'<small>'+caption+'</small>':'')+'<h2 id="heading">'+title+'</h2>'+content
 if(exit){let b=document.createElement('button');b.className='cross';b.setAttribute('aria-label','Fermer');b.innerHTML=icon('close');b.onclick=exit;p.append(b)}
 for(let [label,fn] of options){
  let b=document.createElement('button');b.className='choice '+(p.querySelector('.choice')?'outline':'primary')+(options.length===1?' only':'')
  b.innerHTML=label+icon('go');b.onclick=fn;p.append(b)
 }
 p.scrollTop=0
}
function toggle(){
 const on=audio.toggle()
 for(let el of document.querySelectorAll('.audio')){el.innerHTML=icon(on?'sound':'quiet');el.setAttribute('aria-label',on?'Couper le son':'Activer le son')}
}
document.querySelector('.audio').onclick=toggle
let fight=null
const controls={j:'jab',i:'hook',k:'guard',l:'slip'}
function boxMenu(){
 panel('Boxe Santa Luz','<p>Tu es en rouge. Maintiens la garde ou esquive au signal orange. Relâche la garde avant de riposter. La jauge jaune indique ton souffle.</p><p>'+ (s.boxLesson?'Entraînement validé':'Trois exercices avec le coach')+' · '+(s.wins||0)+' victoires sur '+(s.fights||0)+' matchs</p>',[
  ['Entraînement',()=>begin(true)],['Combat libre · 45 s',()=>begin(false)],['Retour en ville',()=>pick(null)]
 ],'',close,'Santa Luz · 1984')
}
function duel(w,name){
 const b=challenge(s,w,name)
 if(!b){close();return toast('Retrouve '+name+' sur un passage dégagé.')}
 halt();close();save();fight=b
 b.angle=Math.atan2(w.g.position.z-s.z,w.g.position.x-s.x)
 $('hud').hidden=true;$('bout').hidden=false;$('bout').classList.add('street')
 set('opponent',name);last=performance.now()
}
function begin(training){
 halt();close();save();fight=bout(training)
 $('hud').hidden=true;$('bout').hidden=false
 last=performance.now()
}
function leaveRing(){
 if(fight?.street){
  s.yaw=fight.angle
  motor=motion(s);drive.duelist=null
  $('bout').classList.remove('street');set('opponent','COIN BLEU')
  $('footpad').firstElementChild.style.transform=''
 }
 fight=null;$('bout').hidden=true;$('hud').hidden=false
 close();resetInput();redirect();save();last=performance.now()
}
function pauseRing(){
 if(!fight)return
 fight.block=false
 const resume=()=>{last=performance.now();close()}
 if(fight.street)return panel('Duel avec '+fight.name,'<p>Déplace-toi avec le stick ou les flèches. Approche-toi pour toucher. À plus de sept mètres, le duel s’arrête.</p>',[['Reprendre',resume],['Arrêter le duel',leaveRing]],'',resume,'Miraluz')
 panel('Temps mort','<p>Deux directs puis un crochet pour enchaîner. Lors du signal orange, esquive puis frappe pour contrer.</p>',[['Reprendre',resume],['Recommencer',()=>begin(fight.training)],['Quitter le ring',leaveRing]],'',resume,'Boxe Santa Luz')
}
$('rest').onclick=pauseRing
for(const button of document.querySelectorAll('[data-box]')){
 button.onpointerdown=e=>{
  if(!fight||!$('modal').hidden)return
  e.preventDefault();button.setPointerCapture(e.pointerId);input(fight,button.dataset.box)
 }
 button.onlostpointercapture=button.onpointercancel=button.onpointerup=()=>{
  if(fight&&button.dataset.box==='guard')input(fight,'release')
 }
}
function boxFrame(dt){
 const b=fight,n=b.number,k=b.landed
 if(b.street){
  const h=Math.min(.1,dt)
  const right=(keys.d||keys.arrowright||0)-(keys.a||keys.q||keys.arrowleft||0)+stick[0]
  const front=(keys.w||keys.z||keys.arrowup||0)-(keys.s||keys.arrowdown||0)-stick[1]
  drive.duelist=b.rival
  advanceDrive(drive,s,h)
  moveDuel(b,s,motor,h,right,front,drive.traffic)
  s.mins+=h*clockRate
 }else tick(b,Math.min(dt,.1))
 if(n!==b.number||k!==b.landed)audio.tone(b.hurt?68:104,.08,.105,'triangle')
 $('energy').value=b.energy;$('boxhp').value=b.hp;$('rival').value=b.foe
 set('points',b.hp+'');set('timer',b.training?(Math.min(3,b.lesson+1)+'/3'):String(Math.max(0,Math.ceil(45-b.time))))
 set('coach',b.training?lessons[b.lesson]:b.combo===2?'Crochet !':b.combo?'Deuxième direct':b.street?(b.obstructed?'Passage bloqué':b.range>1.18?'Rapproche-toi':'À portée')+' · '+b.range.toFixed(1)+' m':'Santa Luz · Combat libre')
 const ready=warning(b)
 $('bell').classList.toggle('hot',ready)
 set('bell',ready?'⚠  Impact imminent':b.fade?b.notice:b.block?'Garde haute':b.counter?'Contre !':'')
 try{if(b.street)engine.draw(s,Math.min(dt,.1),t,motor.speed,null,motor,drive,b);else engine.box(b)}catch(e){console.warn(e);leaveRing();toast('Ring indisponible sur cet appareil.');return}
 if(b.end){
  record(s,b);save()
  if(b.street)return panel(b.end,'<p>'+b.name+' · '+b.landed+' coups réussis · '+b.avoided+' défenses</p><p>Duels gagnés · '+(s.duelWins||0)+' / '+(s.duels||0)+'</p>',[['Reprendre la balade',leaveRing]],'',leaveRing,'Miraluz · Duel')
  panel(b.end,'<p>'+b.landed+' coups réussis · '+b.avoided+' défenses réussies</p><p>'+(b.training?'Tu peux utiliser tous ces gestes en combat libre.':'Jayley '+b.hp+' · Coin bleu '+b.foe)+'</p>',[[b.training?'Combat libre':'Revanche',()=>begin(false)],['Retour en ville',leaveRing]],'',leaveRing,'Boxe Santa Luz')
 }
}

function waitMenu(){
 const options=[['Aube',365],['Midi',720],['Coucher du soleil',1112],['Nuit',1320],['Prochaine averse','rain']].map(([label,mins])=>{
  const target=nextTime(s.mins,mins)
  const day=Math.floor(target/1440)>Math.floor(s.mins/1440)?' demain':''
  return [label+' · '+stamp(target)+day,()=>{
   s.mins=target;save();close();updateHUD();last=performance.now()
   toast(stamp(target)+' · '+climate(target).label)
  }]
 })
 panel('Attendre','<p>'+stamp(s.mins)+' · '+climate(s.mins).label+'</p><p>Choisis jusqu’à quelle heure attendre ici.</p>',[...options,['Retour',settings]],'',settings,'Santa Velora')
}
function diagnostics(){
 const c=drive.fleet[drive.seat],wear=damage(c)
 const available=wear&&!s.pursuit&&!drive.door&&Math.abs(c.speed)<=.15
 const choices=available?[['Réparer · 30 min · Gratuit',()=>{
  if(repair(s,drive)){resetInput();save();close();updateHUD();toast('Réparation terminée · '+stamp(s.mins))}
 }]]:[]
 choices.push(['Retour',settings])
 const note=!wear?'Aucune réparation nécessaire.':s.pursuit?'Le dépannage sera disponible après la poursuite.':!available?'Arrête la voiture pour demander un dépannage.':'Le dépanneur peut intervenir sur place.'
 panel(titleOf(c),'<p><b>'+ (wear===100?'Moteur en panne':'État · '+(100-wear)+' %')+'</b></p><p>'+zones.map((name,i)=>name+' · '+c.dents[i]+' points de dégâts').join('<br>')+'</p><p>'+note+'</p>',choices,'',settings,'Diagnostic')
}
function settings(){
 if(fight)return pauseRing()
 save()
 panel('Pause','<p>'+(s.home?'Lake Aldercrest':'Miraluz')+' · '+stamp(s.mins)+' · '+money(s.money)+'</p><p class="muted">'+(storeOK?'Partie enregistrée dans ce navigateur.':'Sauvegarde temporaire, garde cet onglet ouvert.')+' '+(mode==='3D'?'Vue 3D':'Vue en plan')+'</p>',[
 ['Reprendre',close],...(!s.home&&!s.inside?[['Petits boulots',jobBoard],['Compte et distributeurs',account],['Ma garde-robe',()=>wardrobe()],['Mon garage',collection]]:[]),...(drive.seat?[['Diagnostic et dépannage',diagnostics]]:[]),...(!s.home&&!s.pursuit&&!drive.door&&!motor.airborne&&!motor.vault&&(!drive.seat||Math.abs(drive.fleet[drive.seat].speed)<.3)?[['Attendre · '+climate(s.mins).label,waitMenu]]:[]),...(drive?.seat&&!drive.door&&!s.pursuit?[['Replacer la voiture',recoverCar]]:[]),...(!s.home&&!s.inside&&mode==='3D'?[['Repérer la salle de boxe',()=>pick('gym')]]:[]),['Carnet et plan',journal],[audio.on()?'Couper le son':'Activer le son',()=>{toggle();settings()}],['Commandes',help],['Retour au titre',showTitle]],'',close,'Forty Bucks')
}
$('menu').onclick=settings
function help(){
 let back=active?settings:close
 panel('Commandes','<p><b>Intérieurs 3D</b><br>Choisis une adresse sur le plan, puis Entrer à la porte. Pour monter à pied, ouvre Pièces puis Escalier. Dans les marches, Pièces guide Jayley vers un étage. Déplace-toi au stick, touche le sol ou choisis Y aller. Pièces ou R ouvre le plan des étages. Choisis une salle et Jayley rejoint la porte latérale. Dans les ateliers, active les objets au repère. Vue ou V alterne entre la caméra derrière Jayley, ses yeux et la vue du dessus. En vue subjective, glisse à droite de l’écran pour regarder autour de toi. Sortir ou F te ramène dans la rue.</p><p><b>Véhicules</b><br>Touche la caméra ou appuie sur V pour passer de la vue extérieure au capot puis au poste de conduite. La chaussée humide allonge les freinages. Les dégâts limitent la puissance. À l’arrêt, hors poursuite, choisis Pause puis Diagnostic et dépannage.</p><p><b>Police</b><br>Un vol ou un choc violent devant témoins déclenche une poursuite. Éloigne-toi de la patrouille et reste hors de vue pendant le décompte. À proximité, trois secondes à l’arrêt entraînent une interpellation.</p><p><b>Défi amical</b><br>À pied en 3D, approche un passant, touche Parler puis Défi amical. Utilise le stick ou les flèches pour régler ta distance. Deux directs puis un crochet enchaînent trois frappes.</p><p><b>Au volant</b><br>Choisis Conduire ou appuie sur F pour rejoindre une voiture garée. Utilise les flèches ou ZQSD. Maintiens Frein ou S pour reculer après l’arrêt. Espace actionne le frein à main. V change de vue. Sortir ou F arrête la voiture et fait descendre Jayley.</p><p><b>Écran tactile</b><br>Déplace le stick à gauche. Glisse sur la rue pour tourner la caméra et touche le coureur pour changer d’allure. Dehors, touche <b>Sauter</b> pour bondir. Face à un banc, attends que <b>Franchir</b> apparaisse.</p><p><b>Clavier et souris</b><br>ZQSD, WASD ou flèches pour marcher. Maj pour courir. Espace pour sauter ou franchir un banc de face. Glisse avec la souris pour regarder autour de toi. Molette pour zoomer.</p><p><b>Y aller</b> te guide jusqu’au repère. Une fois sur place, utilise le même bouton ou E pour agir. Le carnet permet de choisir une autre adresse. Les deux rues transversales mènent à Las Flores et Santa Luz, à l’est. Après ton premier salaire, retrouve Rosa au marché.</p><p class="muted">M ouvre le plan. Échap met en pause. Sans WebGL, le quartier se joue en vue de dessus, avec le nord en haut.</p>',[['Retour',back]],'',back,'No Saints Get Rich I')
}
$('guide').onclick=help
$('credits').onclick=()=>panel('Crédits','<p>Prototype 0.27 · Une création de Lucas Pouzin.<br>Santa Velora, été 1984.</p><p>Modèle de Jayley réalisé avec Blender et des éléments de MakeHuman Community. Vêtements adaptés de Mindfront et punkduck. Visuels de référence et fonds des vitrines créés avec OpenAI. Rendu 3D par Three.js.</p><p>Polices Bebas Neue, DM Sans et Caveat. Musique synthétisée en temps réel.</p><p class="muted">Cet extrait couvre la maison des Parker et le front de mer, Las Flores et Santa Luz. Deux routes relient Miraluz aux quatre haltes de Santa Velora.</p><a href="Credits.txt" target="_blank" rel="noopener">Sources et licences</a>',[['Retour',close]],'',close,'Forty Bucks')
function trailer(rooms){
 const title=rooms?'Les intérieurs':'Au volant à Miraluz'
 const note=rooms?'Sept pièces filmées dans le moteur du jeu, sans son. En 3D, entre dans un bâtiment puis choisis Pièces pour les explorer.':'Du trottoir de la gare au quai, avec les deux caméras du jeu. Active le son pour entendre le moteur.'
 const video='<video autoplay muted loop playsinline controls src="art/'+(rooms?'etages':'arrivee')+'.mp4" aria-label="'+title+'"></video>'
 panel(title,video+'<p class="muted">'+note+'</p>',[[rooms?'Voir la conduite':'Voir les intérieurs',()=>trailer(!rooms)],['Retour au titre',close]],'cinema',close,'Miraluz  •  1984')
}
$('quay').onclick=()=>location.href='quai.html'
$('trailer').onclick=()=>trailer(true)
async function start(initial){
 if(busy)return
 busy=true;close();$('loading').hidden=false;halt();s={...initial};restore(s);drive=vehicleState(s);motor=motion(s);chosen=!s.home&&Object.hasOwn(poi,s.pin)?s.pin:null;run=false;lastRadar=lastGuide=-10;$('sprint').setAttribute('aria-pressed','false')
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
 await prepare()
 if(mode==='3D')engine.city.resetCrowd()
 s.visits=[...new Set((Array.isArray(s.visits)?s.visits:[]).filter(id=>Object.hasOwn(counters,id)))]
 const knownSpaces=(list,source)=>[...new Set((Array.isArray(list)?list:[]).filter(id=>typeof id==='string'&&Object.hasOwn(source,id)&&(id!=='room12'||s.room)))]
 s.explored=knownSpaces(s.explored,allSpaces)
 s.devices=knownSpaces(s.devices,annexes)
 const room=s.inside
 if(room){
  if(mode==='3D'&&!drive.seat&&!s.home&&Object.hasOwn(counters,room.store)&&dist(s,poi[room.store])<1.8&&room.home==='shop'&&(!room.space||allowedRoom(room.store,room.space,s.room))&&(room.stairs?validStair(room):insideOK(room.x,room.z,spaceOf(room)))&&Number.isFinite(room.angle)){
   if(!room.stairs)noteVisit(room.store,room.space)
   if(![0,1,2].includes(room.view))room.view=0
   if(!Number.isFinite(room.yaw))room.yaw=0
   if(!Number.isFinite(room.tilt))room.tilt=0
   motor=motion(room)
  }
  else delete s.inside
 }
 $('title').hidden=true;$('loading').hidden=true
 active=true;$('hud').hidden=false;$('toast').hidden=true;busy=false;last=performance.now()
 redirect();save()
 try{render(0,0)}catch(e){fallback()}
 if(drive.seat)driveHelp()
 else if(mode==='plan')tip('Mode plan · WebGL indisponible. « Conduire » reste disponible.',6000)
 else if(s.inside)tip('Vue pour changer de caméra · Sortir pour retrouver la rue')
 else tip(s.home?'Rejoins le repère avec « Y aller ».':touch?'Touche Conduire pour rejoindre une voiture.':'F pour conduire · ZQSD ou flèches · E pour agir · Espace pour sauter',5400)
 if(!storeOK)toast('Sauvegarde limitée à cet onglet')
}
$('start').onclick=()=>start(slot||fresh())
$('intro').onclick=()=>slot?panel('Recommencer ?','<p>La nouvelle partie remplacera ta progression dans ce navigateur.</p>',[['Garder ma partie',close],['Commencer à Lake Aldercrest',()=>start(fresh(true))],['Arriver à Miraluz',()=>start(fresh())]],'',close):start(fresh(true))
function lines(seq,done){
 let i=0
 function line(){
  if(i>=seq.length)return done()
  let [who,txt]=seq[i++],face=who==='Maman'?1:who==='Ta sœur'?2:who==='Jayley'?0:-1
  let photo=face<0?'':'<div class="photo" style="background-position:'+face*50+'% top"></div>'
  panel(who,photo+'<p>'+txt+'</p>',[[i===seq.length?'Continuer':'Suite',line]],'speech')
 }
 line()
}
function family(after){
 const labels=['Mentir sur les clés','Faire une blague','Dire la vérité']
 let txt=s.home?'C’était qui ?':'Ce matin, quelqu’un t’a menacé en citant les horaires de ta mère. Qu’est-ce que tu lui as répondu quand elle t’a demandé qui c’était ?'
 panel(s.home?'Maman':'Le matin du départ','<p>'+txt+'</p>',labels.map((l,i)=>[l,()=>{
  s.choice=i
  lines([['Jayley',replies[i]],['Maman',answers[i]]],()=>{after();save()})
 }]),'speech')

}
function playHome(){
 function advance(){s.step++;s.mins=[346,349,354,361,366][s.step];finish()}
 if(s.step===3)audio.ring()
 lines(script(s.step,s.choice),()=>{
  if(s.step===3)return family(advance)
  if(s.step===4)return panel('Un aller simple','<img class="route" src="art/ile.webp" alt="Carte de Santa Velora"><p>Le car traverse Copperhay. Au-dessus de Port Calderhook, les tours de Miraluz se découpent enfin sur la mer.</p><p><b>'+reasons[s.choice]+'</b></p>',[['Descendre à la gare',()=>start(fresh(false,s.choice))]],'',null,'Le voyage · 40 $')
  advance()
 })
}
function noteVisit(id,space){
 if(!s.visits?.includes(id))s.visits=[...(s.visits||[]),id]
 if(space&&!s.explored?.includes(space))s.explored=[...(s.explored||[]),space]
}
function visit(id,space){
 if(space&&!allowedRoom(id,space,s.room))return
 close();halt();noteVisit(id,space)
 s.inside={home:'shop',store:id,space,x:0,z:2.55,angle:Math.PI,yaw:0,tilt:0,view:s.inside?.view||0}
 motor=motion(s.inside);updateHUD();save()
 tip(space?'« Y aller » pour rejoindre le repère · Pièces pour changer de salle.':(touch?'Pièces pour explorer les étages · Vue pour la caméra.':'R pour les pièces · V pour la caméra · F pour sortir.'),3400)
}
function changeView(){
 const q=s.inside
 if(!q||q.raid!==undefined)return
 q.view=((q.view||0)+1)%3;q.yaw=0;q.tilt=0
 $('tip').hidden=true
 toast([q.stairs?'Vue de côté':'Derrière Jayley','Vue subjective · Glisse pour regarder autour de toi','Vue du dessus'][q.view])
 save()
}
$('roomView').onclick=changeView
$('rooms').onclick=floorPanel
const nearDoor=q=>dist(q,sideDoor(spaceOf(q)))<.76
const activated=id=>!!s.devices?.includes(id)
function deviceLabel(q){
 const kind=annexes[q.space].kind,on=activated(q.space)
 if(kind==='locker')return on?'Fermer':'Ouvrir'
 if(['mist','flowers'].includes(kind))return on?'Arrêter':'Arroser'
 if(['mirror','tv','drums','grill','slides','console','oven','mic','computer','enlarge'].includes(kind))return on?'Éteindre':'Allumer'
 if(on)return 'Arrêter'
 if(kind==='bag')return 'Balancer'
 if(kind==='lift')return 'Lever'
 if(kind==='scope')return 'Orienter'
 if(kind==='projector')return 'Projeter'
 return 'Activer'
}
function useDevice(q){
 const device=annexes[q.space]
 if(!device||dist(q,device.focus)>=.9)return
 const wasOn=activated(q.space)
 s.devices=wasOn?s.devices.filter(id=>id!==q.space):[...(s.devices||[]),q.space]
 audio.blip();save();updateHUD();$('tip').hidden=true
 toast(device.action+(device.kind==='locker'?(wasOn?' fermé':' ouvert'):wasOn?' · Arrêt':' · En marche'))
}
function enterStairs(q){
 halt();s.inside=stairEntry(q);motor=motion(s.inside);updateHUD();save()
 tip('Avance au joystick ou choisis ta destination dans Pièces.',4200)
}
function chooseSpace(q,id,stairs=false){
 if(q!==s.inside||q.raid!==undefined)return
 if(q.stairs){
  if(id&&!allowedRoom(q.store,id,s.room))return toast('Clé requise à la réception.')
  close();halt()
  const level=allSpaces[id]?.level||0
  if(besideExit(q)&&landing(q)===level)return visit(q.store,id)
  route=stairPath(q,level)
  if(!route.length)return
  passage={id,level,opening:0};walking=true;updateHUD()
  return
 }
 if(!stairs&&id===q.space)return
 if(id&&!allowedRoom(q.store,id,s.room))return toast('Récupère la clé à la réception.')
 close();halt()
 const door=sideDoor(spaceOf(q))
 route=nearDoor(q)?[]:roomPath(q,door)
 if(!route.length&&!nearDoor(q))return toast('Rapproche-toi de la porte latérale.')
 passage={id,door,stairs,opening:0}
 walking=true;updateHUD()
}
function floorPanel(){
 const q=s.inside
 if(!q||q.raid!==undefined)return
 const building=poi[q.store],spaces=levels[q.store]
 const seen=1+spaces.filter(id=>s.explored?.includes(id)).length
 panel(building.name,'<div id="floorlist"></div><p class="muted">'+(q.stairs?'Choisis un étage pour le rejoindre à pied. Le joystick interrompt le guidage.':'Choisis une pièce pour un accès rapide. Sortir ramène dans la rue.')+'</p>',[['Rester ici',close]],'plan floors',close,seen+' / '+(spaces.length+1)+' pièces visitées')
 if(!q.stairs&&top(q.store)>0){
  const b=document.createElement('button')
  b.className='line'
  b.innerHTML='<b>↗</b><div>Escalier<small>Monter et descendre à pied</small></div><span>→</span>'
  b.onclick=()=>chooseSpace(q,undefined,true)
  $('floorlist').append(b)
 }
 for(const id of [undefined,...spaces]){
  const item=allSpaces[id],current=!q.stairs&&id===q.space,locked=id&&!allowedRoom(q.store,id,s.room)
  const visited=!id||s.explored?.includes(id)
  const b=document.createElement('button')
  b.className='line'+(current?' current':'')
  b.innerHTML='<b>'+(item?.level||'RDC')+'</b><div>'+(item?.title||'Salle principale')+'<small>'+(current?'Tu es ici':locked?'Clé disponible à la réception · 24 $':item?.action||(!id?counters[q.store]:levelLabel(item.level)))+'</small></div><span>'+(current?'●':locked?'Clé requise':visited?'✓':'→')+'</span>'
  b.disabled=!!(current||locked)
  b.onclick=()=>chooseSpace(q,id)
  $('floorlist').append(b)
 }
}
function privateRoom(q){
 const actions=[['Se changer',()=>wardrobe()]]
 if(q.space==='room12')actions.unshift(['Dormir',waitMenu])
 actions.push(['Redescendre',()=>visit(q.store)],['Rester ici',close])
 panel(roomNames[q.space],'<p>'+({room12:'Le ventilo tourne. Ton sac est sur le banc, la clé dans ta poche.',suite:'Troisième étage, côté mer. Le réceptionniste a laissé la porte ouverte pour la visite.',flat:'Le loyer inclut la kitchenette. Pour la vue sur la baie, il faut se pencher très loin.'})[q.space]+'</p>',actions,'',close,poi[q.store].name)
}
function arcade(sequence=[],step=0){
 const icons=['◆','●','▲','■']
 const replay=()=>arcade([])
 if(!step)sequence=[...sequence,Math.floor(Math.random()*4)]
 panel('Mémoire vive','<p>Reproduis la suite de symboles dans l’ordre. Un symbole de plus à chaque manche.</p><p id="pattern" class="pattern">'+sequence.map(i=>icons[i]).join(' ')+'</p>',icons.map((symbol,i)=>[symbol,()=>{
  if(i!==sequence[step])return panel('Fin de partie','<p>Manches réussies · '+(sequence.length-1)+'</p>',[['Rejouer',replay],['Quitter la borne',close]],'',close,'Salón Estrella')
  audio.blip()
  if(step+1<sequence.length)return arcade(sequence,step+1)
  if(sequence.length===8)return panel('Sans faute','<p>Huit manches réussies. Ton nom clignote sur la borne.</p>',[['Rejouer',replay],['Quitter la borne',close]],'',close,'Salón Estrella')
  arcade(sequence)
 }]),'',close,'Estrella · Manche '+sequence.length+' / 8')
 const pattern=$('pattern')
 if(step)pattern.textContent='● '.repeat(step)+'…'
 else {
  const keys=[...$('paper').querySelectorAll('button.choice')]
  for(const b of keys)b.disabled=true
  setTimeout(()=>{pattern.textContent='À toi !';for(const b of keys)b.disabled=false},700+sequence.length*340)
 }
}
function explore(id){
 const back=['Retour',close],time=['Attendre ici',waitMenu]
 const go=to=>[poi[to].name,()=>pick(to)]
 const show=(line,opts)=>panel(poi[id].name,'<p>'+line+'</p>',[...opts,back],'',close,district(s.x,s.z)+' · '+stamp(s.mins))
 if(id==='hotel'||id==='suites')return show(id==='hotel'?'« La 305 est libre. Vous voulez voir la chambre ? »':'« La cuisine a été refaite en mai. Le 4A est ouvert aux visites. »',s.inside?[['Visiter · '+roomNames[upstairs[id]],()=>visit(id,upstairs[id])]]:[time])
 if(id==='cinema')return panel('Miraluz, 1984','<video muted autoplay controls playsinline src="art/arrivee.mp4" aria-label="Traversée de Miraluz"></video>',[['Fin de séance',close]],'cinema',close,'Ciné Miramar · Séance gratuite')
 if(id==='arcade')return arcade()
 if(id==='post')return jobBoard()
 if(id==='laundry')return wardrobe()
 if(id==='club')return show('« Le disquaire d’en face me garde les nouveautés. Va voir Inés de ma part. »',[[audio.on()?'Couper le son':'Activer le son',()=>{toggle();close()}],go('vinyl')])
 if(id==='photo')return show(s.film===4?'« La jetée avant la tempête de 72… Ce cliché de Tomás, je le reconnaîtrais entre mille. »':'Sur le fil sèchent trois tirages, la jetée, les façades de Miraluz et le soleil sur la baie. Le photographe passe ses soirées à pêcher.',[go('pier')])
 if(id==='florist')return show('« Le camion de Rosa dépose mes fleurs avant de filer au marché. Tu la trouveras près de la fontaine. »',[go('market'),time])
 if(id==='bar')return show('Au dos d’un dessous de verre, une adresse griffonnée à la main. Casa del Sol, en face du disquaire.',[go('club'),time])
 if(id==='bakery')return show('« Je livre le Bluebird à la première heure. Ils font encore le spécial à six dollars. »',[go('diner'),time])
 if(id==='cafe')return show('Une table est libre près de la fenêtre. La patronne règle sa radio sur le 97.7.',[time,go('radio')])
}
function demand(){
 const q=s.inside
 if(!atDesk(s)||walking||q.raid!==undefined||!$('modal').hidden)return
 const id=q.store,till=tills[id],wait=emptyFor(s,id)
 if(wait)return panel('Caisse vide','<p>« '+till.again+' »</p><p>Retour dans '+wait+' min en jeu.</p>',[['Retour',close]],'',close,staff[id])
 panel('Braquer la caisse ?','<p>La police sera alertée. Attends '+till.seconds+' secondes pour récupérer '+money(till.cash)+', puis sème la patrouille pour garder le butin.</p><p>Si tu pars avant, la police te cherchera quand même.</p>',[
  ['Renoncer',close],['Lancer le braquage',()=>{
   if(!beginRaid(s))return close()
   close();halt();save();updateHUD()
   audio.tone(138,.12,.13,'triangle')
   const line=id==='vinyl'&&s.job==='none'?'Pose ce disque. Je vais ouvrir la caisse.':till.line
   toast(staff[id]+' · « '+line+' »')
  }]
 ],'',close,poi[id].name)
}
function flee(){
 if(!alarm(s,drive))return
 if(mode==='3D')react(engine.city.walkers,s,false)
 motor=motion(s);halt();redirect();save()
 audio.siren(.06)
 toast(pending(s)?'Butin · '+money(pending(s))+' · Sème la police':'Tu es sorti sans argent · Police alertée')
}
function outside(){
 if(s.inside?.raid!==undefined)return flee()
 if(!s.inside)return
 halt();delete s.inside;motor=motion(s);redirect();save()
}
$('outside').onclick=outside
function driveToCar(id){
 const q=selectDoor(s,drive,id)
 if(!q)return panel('Accès bloqué','<p>Aucune portière accessible. Tu peux rappeler le véhicule chez Calle 8 Motor.</p>',[['Repérer la concession',()=>pick('dealer')],['Retour',close]],'',close)
 close();halt();drive.approach=q.point;route=q.path;walking=true
 $('tip').hidden=true;updateHUD()
}
function collection(){
 const cars=s.garage||[]
 const options=[]
 if(!drive.seat&&!s.pursuit&&!s.inside&&!drive.door&&!motor.airborne&&!motor.vault&&!motor.windup){
  for(const a of cars){
   const c=drive.fleet[a.id]
   options.push(['Rejoindre '+titleOf(c)+' · '+Math.round(dist(s,c))+' m',()=>driveToCar(a.id)])
  }
 }
 options.push(['Repérer Calle 8 Motor',()=>pick('dealer')],['Retour',settings])
 const list=cars.map(a=>{
  const c=drive.fleet[a.id]
  return '<p><b>'+titleOf(c)+'</b> · '+(100-damage(c))+' %<br>'+paints[a.paint][0]+' / '+paints[a.accent][0]+' · '+district(c.x,c.z)+'</p>'
 }).join('')
 panel('Mon garage',list||'<p>Achète ta première voiture à Santa Luz. Tu pourras la retrouver ici.</p>',options,'',settings,cars.length+' / 3 · Jayley Parker')
}
function dealership(){
 const options=inventory.map(id=>[titleOf(drive.fleet[id])+' · '+(owns(s,id)?'Mon garage':money(prices[id])),()=>configure(id)])
 options.push(['Repartir',()=>{finish();outside()}])
 panel('Calle 8 Motor','<p>Occasions révisées · Peinture incluse</p><p><b>'+money(available(s))+' disponibles</b>'+(s.room?'':' · 24 $ réservés au motel')+'</p>',options,'',close,'Santa Luz · Concession et garage')
}
function configure(id){
 const car=drive.fleet[id],old=car.finish
 const style=old?{...old}:{paint:({4:1,2:3,6:2})[id],accent:0}
 let angle=-1.05
 const swatches=key=>'<div class="tones">'+paints.map(([name,color],i)=>'<button data-part="'+key+'" data-tone="'+i+'" style="background:'+color+'" aria-label="'+name+'"></button>').join('')+'</div>'
 const allowed=old||available(s)>=prices[id]
 const html='<div class="dealergrid"><div><canvas id="carview" width="840" height="400" aria-label="Aperçu de la peinture"></canvas><div class="angles"><button id="rotateL">↶ Tourner</button><button id="rotateR">Tourner ↷</button></div></div><div>Carrosserie · <b id="coatname"></b>'+swatches('paint')+'Toit · <b id="trimname"></b>'+swatches('accent')+'<small>'+(old?'État actuel · '+(100-damage(car))+' %':allowed?'Solde après achat · '+money(s.money-prices[id]):'Il manque '+money(prices[id]-available(s)))+'</small></div></div>'
 const ok=()=>{
  if(!deliverCar(s,drive,id,style.paint,style.accent))return panel('Livraison impossible','<p>Libère une place devant le garage. Aucun débit.</p>',[['Retour',dealership]],'',close)
  if(s.inside)outside()
  chosen=null;redirect();save();audio.blip()
  panel(titleOf(car),'<p>Ta voiture est devant Calle 8 Motor. Tu peux la retrouver dans Pause → Mon garage.</p><p><b>Solde · '+money(s.money)+'</b></p>',[['Monter',()=>driveToCar(id)],['Rester à pied',close]],'',close,old?'Voiture livrée':'Clés reçues')
 }
 const options=allowed?[[old?'Appliquer et rappeler · Gratuit':'Acheter · '+money(prices[id]),ok]]:[]
 options.push(['Retour',dealership])
 panel(titleOf(car),html,options,'showroom',dealership,old?'Mon garage · Aperçu à neuf':'Calle 8 Motor · Occasion')
 function preview(){
  set('coatname',paints[style.paint][0]);set('trimname',paints[style.accent][0])
  for(const el of document.querySelectorAll('[data-tone]'))el.setAttribute('aria-pressed',String(style[el.dataset.part]===+el.dataset.tone))
  if(mode==='3D'){
   try{engine.preview($('carview'),id,style,angle);render(0,0);return}catch(err){console.warn('Aperçu 3D',err)}
  }
  $('carview').hidden=true;document.querySelector('.angles').hidden=true
 }
 for(const el of document.querySelectorAll('[data-tone]'))el.onclick=()=>{style[el.dataset.part]=+el.dataset.tone;preview()}
 $('rotateL').onclick=()=>{angle-=Math.PI/4;preview()}
 $('rotateR').onclick=()=>{angle+=Math.PI/4;preview()}
 preview()
}

function wardrobe(shop=false){
 if(s.pursuit)return toast('Sème la police avant de te changer.')
 let look=wearing(s).slice(),angle=.27
 const html='<div class="fitting"><div><canvas id="look" width="400" height="500" aria-label="Essayage de Jayley"></canvas><div class="angles"><button id="turnL" aria-label="Tourner à gauche">↶</button><button id="turnR" aria-label="Tourner à droite">↷</button></div></div><div>'+
  racks.map((r,k)=>'<div>'+r.label+' · <b id="garment'+k+'"></b></div><div class="tones">'+r.items.map(([name,color],i)=>shop||owned(s,k,i)?'<button data-rack="'+k+'" data-item="'+i+'" style="background:'+color+'" aria-label="'+name+'"></button>':'').join('')+'</div>').join('')+
  '<div id="budget"></div></div></div>'
 const confirm=()=>{
  const cost=quote(s,look)
  if(!dress(s,look))return
  if(shop)finish(cost?'Tenue équipée · −'+money(cost):'Tenue équipée')
  else{close();save();audio.blip();toast('Tenue équipée')}
 }
 const buttons=[['Porter la tenue',confirm]]
 if(!shop)buttons.push(['Repérer Lola',()=>pick('lola')])
 buttons.push(['Annuler',close])
 panel(shop?'Lola':'Ma garde-robe',html,buttons,'showroom fittingRoom',close,shop?'Las Flores · Essayage':'Jayley Parker · Mes vêtements')
 const accept=$('paper').querySelector('.choice')
 function preview(){
  const price=quote(s,look),left=available(s)-price
  for(const el of document.querySelectorAll('[data-rack]'))el.setAttribute('aria-pressed',String(look[el.dataset.rack]===+el.dataset.item))
  racks.forEach((r,k)=>set('garment'+k,r.items[look[k]][0]+(owned(s,k,look[k])?'':' · '+money(r.price))))
  set('budget',shop?(left<0?'Il manque '+money(-left):'Disponible après achat · '+money(left))+(s.room?'':' · 24 $ réservés au motel'):'Retrouve les autres coloris chez Lola.')
  accept.disabled=left<0
  accept.innerHTML=(price?'Acheter et porter · '+money(price):'Porter la tenue')+icon('go')
  if(mode==='3D'){
   try{engine.tryOn($('look'),look,angle);render(0,0);return}catch(err){console.warn('Essayage',err)}
  }
  $('look').parentElement.hidden=true
  document.querySelector('.fitting').style.display='block'
 }
 for(const el of document.querySelectorAll('[data-rack]'))el.onclick=()=>{
  look=look.slice();look[el.dataset.rack]=+el.dataset.item;preview()
 }
 $('turnL').onclick=()=>{angle-=Math.PI/4;preview()}
 $('turnR').onclick=()=>{angle+=Math.PI/4;preview()}
 preview()
}
function jobBoard(){
 if(s.pursuit)return panel('Petits boulots','<p>Sème la police avant de travailler.</p>',[['Retour',close]],'',close)
 if(s.shift){
  const job=gigs[s.shift.id]
  const quit=()=>panel('Quitter le boulot ?','<p>Tu ne seras pas payé pour ce service. Ta progression dans l’histoire reste intacte.</p>',[
   ['Continuer le boulot',()=>pick(null)],['Abandonner',()=>{delete s.shift;finish('Service annulé')}]
  ],'',jobBoard)
  return panel(job.title,'<p>'+job.brief+'</p><p><b>'+instruction(s)+' · '+poi[workTarget(s)].name+'</b></p>',[
   ['Reprendre le boulot',()=>pick(null)],['Abandonner…',quit]
  ],'',close,'Étape '+(s.shift.index+1)+' / '+job.route.length+' · '+money(job.pay))
 }
 const options=Object.entries(gigs).map(([id,j])=>[j.title+' · '+money(j.pay),()=>panel(j.title,
  '<p>'+j.brief+'</p><p>Départ · '+poi[j.route[0]].name+'<br>Paie en espèces · '+money(j.pay)+'</p>',
  [['Accepter',()=>{if(takeJob(s,id)){if(s.inside)outside();finish(instruction(s))}}],['Retour',jobBoard]],'',jobBoard,'Services terminés · '+runs(s,id))])
 panel('Petits boulots','<p>Choisis un service. Une fois payé, tu retrouveras ton objectif précédent dans l’histoire.</p>',options,'',close,'Miraluz · Offres du jour')
}
function jobAtStop(error=false){
 const step=s.shift,job=gigs[step.id],place=poi[workTarget(s)].name
 function submit(answer){
  if(!progress(s,poi,step,answer)){
   if(s.shift===step&&step.id==='bags')return jobAtStop(true)
   return close()
  }
  if(s.shift&&step.id==='bags'){save();audio.blip();return jobAtStop()}
  if(s.shift){if(s.inside)outside();return finish(instruction(s)+' · '+poi[workTarget(s)].name)}
  finish()
  panel(job.title,'<p>Service terminé. Tu as maintenant <b>'+money(s.money)+'</b> en poche.</p>',[
   ['Reprendre ma route',close],['Autre boulot',()=>{if(s.inside)outside();jobBoard()}]
  ],'',close,'Paie reçue · +'+money(job.pay))
 }
 if(step.id==='bags'){
  const {board,city}=baggage(s)
  return panel('Étiquette · '+city,'<p>'+board.map((name,i)=>'Quai '+(i+1)+' — '+name).join('<br>')+'</p>'+(error?'<p>Ce car ne va pas à '+city+'. Vérifie le tableau.</p>':''),
   board.map((_,i)=>['Quai '+(i+1),()=>submit(i+1)]),'',close,'Gare · Valise '+(step.index+1)+' / 4')
 }
 panel(place,'<p>'+job.brief+'</p>',[[instruction(s),()=>submit()]],'',close,job.title+' · '+(step.index+1)+' / '+job.route.length)
}
function funds(){
 return '<p>En poche · '+money(s.money)+'<br>En banque · <b>'+money(balance(s))+'</b></p>'+(s.room?'':'<p class="muted">24 $ restent en poche pour la chambre.</p>')
}
function account(){
 const history=(s.statement||[]).map(r=>stamp(r.mins)+' · '+(gigs[r.title]?.title|| (r.title==='deposit'?'Dépôt':'Retrait'))+' · '+money(Math.abs(r.sum))).join('<br>')
 const choices=Object.keys(atms).sort((a,b)=>dist(s,poi[a])-dist(s,poi[b])).map(id=>[poi[id].name+' · '+Math.round(dist(s,poi[id]))+' m',()=>pick(id)])
 panel('Mon compte',funds()+'<p>Les achats se règlent en espèces. Choisis un distributeur pour t’y rendre.</p>'+(history?'<p class="muted">'+history+'</p>':''),choices,'',settings,'Jayley Parker · Dernières opérations')
}
function atmMenu(id,note=''){
 const name=poi[id].name
 const back=()=>atmMenu(id)
 function amounts(deposit){
  const limit=deposit?available(s):balance(s)
  const options=[...new Set([1,5,10,limit])].filter(n=>n<=limit).map(n=>[(n===limit?'Tout · ':'')+money(n),()=>{
   if(!bankMove(s,id,deposit?n:-n))return back()
   save();updateHUD();audio.blip();atmMenu(id,(deposit?'Dépôt':'Retrait')+' confirmé · '+money(n))
  }])
  panel(deposit?'Déposer':'Retirer',funds(),options,'',back,poi[id].name)
 }
 const choices=[]
 if(available(s)>0)choices.push(['Déposer',()=>amounts(true)])
 if(balance(s)>0)choices.push(['Retirer',()=>amounts(false)])
 choices.push(['Terminer',()=>finish()])
 panel(name,funds()+(note?'<p>'+note+'</p>':''),choices,'',()=>finish(),'Banco · Sans frais')
}
function interact(id){
 if(!s.inside&&mode==='3D'&&Object.hasOwn(counters,id))return visit(id)
 if(s.shift&&id===workTarget(s))return jobAtStop()
 if(Object.hasOwn(atms,id)||id==='bank')return atmMenu(id)
 if(id==='lola')return wardrobe(true)
 if(id==='dealer')return dealership()
 if(Object.hasOwn(entrances,id))return explore(id)
 if(s.home)return playHome()
 const extra='<p class="muted">Dans ta poche · '+money(s.money)+'</p>'
 const cancel=['Repartir',()=>{close();chosen=null;if(s.inside)outside();else redirect()}]
 function offer(title,body,price,code,ok,after){
  const budget=code==='motel'?s.money:available(s)
  if(price>budget&&price<=s.money)body+=' Les 24 $ de la chambre sont mis de côté.'
  let buttons=price>budget?[cancel]:[[ok+'  ·  '+price+' $',()=>{if(apply(s,code)){
   finish(after)
   if(code==='motel'&&s.inside)interact('motel')
  }else close()}],cancel]
  panel(title,'<p>'+body+'</p>'+extra,buttons,'',close,poi[id].name)
 }
 if(id==='motel'){
  if(!s.room)return offer('La chambre 12','« Au bout de la coursive, côté baie. Le ventilateur fait un bruit d’hélice. S’il s’arrête, là, il faut t’inquiéter. »',24,'motel','Prendre la chambre','Clé n° 12 reçue · Sac déposé')
  if(s.job==='carry')return lines([['Réception','Les 45 tours d’Inés ! La dernière fois elle a mis deux jours. Toi, je retiens ton nom.'],['Jayley','Retiens aussi que le ventilateur fait un bruit d’hélice.']],()=>{if(apply(s,'deliver'))completeJob();else close()})
  return panel('Chambre 12','<p>Ta clé porte un petit palmier orange. Ton sac est à l’abri pour cette nuit.</p>',s.inside?[['Monter dans la chambre',()=>visit('motel','room12')],['Rester à la réception',close]]:[['Retour',close]],'',close,'Motel Palmera')
 }
 if(id==='phone'){
  if(!s.room)return panel('Cabine publique','<p>Elle voudra savoir où tu dors. Trouve une adresse avant d’appeler maman.</p>',[['Repérer le motel',()=>pick('motel')],cancel],'',close)
  if(s.call)return panel('Appel passé','<p>'+['Tu as fini par parler de la menace devant ta mère et ta sœur.','Ta sœur a décroché en cachette. Elle attend que tu lui dises tout.','Ta mère est rentrée avec Ruth.'][s.choice]+'</p>',[['Raccrocher',close]],'',close,'Lake Aldercrest')
  function call(){audio.ring();lines([['Le standard','Appel en PCV pour la famille Parker. Ne quittez pas…'],...calls[s.choice],['Jayley','Demain je te raconte la suite. Faut que je me trouve un boulot.']],()=>{apply(s,'phone');finish('Appel en PCV · 0 $')})}
  if(s.choice===-1)return family(call)
  return call()
 }
 if(id==='diner'){
  if(s.meal)return panel('Bluebird','<p>Il reste une tache de moutarde sur le ticket. Le café était offert.</p>',[cancel],'',close)
  return offer('Le spécial du jour','Pain grillé, jambon, cornichons et un café serré. Le comptoir donne sur le boulevard.',6,'diner','Commander','Repas terminé · −6 $')
 }
 if(id==='station'||stopsOutside[id]){
  const station=id==='station',stop=poi[id]
  const notes={
   port:'Un docker a écrit son numéro sur le guichet. « Pour le boulot, appeler avant cinq heures. »',
   farm:'Le chauffeur me reconnaît. Il me demande si ma mère a fini par vendre le vieux pick-up.',
   lake:'Je connais ce virage par cœur. Ma sœur et moi, on faisait la course du panneau jusqu’au lac.',
   beach:'Du sable dans mes baskets. J’ai même pas quitté la route.'
  }
  if(!station){s.stamps=(s.stamps||0)|stop.bit;save()}
  const back=()=>{chosen=null;close();if(s.inside)outside();else{redirect();save()}}
  function travel(to){
   if(!pass(poi[to].x,poi[to].z)||!transfer(s,drive,stop,poi[to]))return toast('Arrêt inaccessible.')
   delete s.inside;motor=motion(s);chosen=to;close();redirect();save();toast(poi[to].name+' · '+stamp(s.mins))
  }
  function bus(){
   const opts=station?hubs.map(p=>[p.name+' · '+p.time+' min',()=>travel(p.id)]):[['Miraluz · '+stop.time+' min',()=>travel('station')]]
   panel('Velora Transit','<p>Trajet en accéléré. Ta voiture reste ici.</p>',[...opts,['Retour',()=>interact(id)]],'',back,stop.name)
  }
  let options=[]
  if(id==='port')options.push(['Quai du Phare · balade 3D',()=>{save();location.href='quai.html'}])
  if(station&&s.film===1)options.push(['Présenter le ticket n° 36',()=>lines([['Chauffeur','La petite boîte jaune ? J’ai failli la mettre à la poubelle.'],['Jayley','Il y a quoi dessus ?'],['Chauffeur','Aucune idée. Et à moins de bosser au labo, tu vas devoir lui demander.']],()=>{if(apply(s,'collect'))finish('Pellicule récupérée · Retour au quai')})])
  if(s.ticket)options.push([station?'Choisir une ligne':'Retour en car',bus])
  else if(available(s)>=10)options.push(['Acheter le pass · 10 $',()=>{if(apply(s,'station')){save();bus()}}])
  if(!station)options.push(['Carte de l’île',()=>{if(s.inside)outside();journal(true)}])
  options.push(['Repartir à pied',back])
  return panel(stop.name,'<p>'+(notes[id]||'Quatre lignes au départ de Miraluz.')+'</p><p><b>'+total(s)+'/4 haltes tamponnées</b> · '+(s.ticket?'Pass Velora actif':'Pass illimité à 10 $'+(!s.room&&available(s)<10?' · 24 $ réservés au motel':''))+'</p>'+extra,options,'',back,'Carnet de Jayley')
 }
 if(['market','gym','radio'].includes(id)){
  if(id==='gym'&&mode==='3D'&&s.runTape!==1)return boxMenu()
  const here=poi[id].name
  const scene=(title,body,options)=>panel(title,'<p>'+body+'</p>',options,'',close,here)
  if(s.runTape===3)return scene('Après le direct',({market:'Rosa a remis sa radio sous le comptoir. Sur la vitre, elle a scotché la photo du petit avec ses gants.',gym:'Derrière la porte, un gamin répète sa dédicace. Les autres lui réclament des autographes.',radio:'Une cassette étiquetée « Santa Luz, premier combat » sèche sur le rebord de la fenêtre.'})[id],[cancel])
  if(id==='market'&&!s.runTape){
   if(!['auto','done'].includes(s.job))return scene('Le poste de Rosa','Rosa tape sur une petite radio à piles. « Tu cherches du boulot ? Termine déjà ton service chez Inés. Après, passe me voir. »',[['Reprendre l’objectif',()=>pick(null)],cancel])
   return scene('Avant le direct','« Mon fils gagne son premier combat et moi je suis coincée ici à vendre des mangues. Le coach a enregistré son interview. Récupère la cassette à Santa Luz et porte-la à Radio Sol. Je veux entendre la voix de mon petit sur ce fichu poste. »',[['Accepter la course  ·  +15 $',()=>{if(apply(s,'takeRun'))finish('Avant le direct · Direction Santa Luz')}],cancel])
  }
  if(id==='gym'&&s.runTape===1)return scene('Face B','Le coach te tend une cassette rembobinée au crayon. « La face A, c’est ma femme au karaoké. Si la radio passe ça, je suis un homme mort. »',[['Prendre la cassette',()=>{if(apply(s,'getTape'))finish('Cassette en poche · Radio Sol 97.7')}],cancel])
  if(id==='radio'&&s.runTape===2)return scene('En régie','Le voyant rouge s’allume derrière la vitre. Une main passe par le guichet. « T’as trente secondes. C’est quel côté ? »',[['Donner la cassette, face B',()=>lines([['Radio Sol','On finit la soirée avec le vainqueur de Santa Luz. Tu veux remercier qui ?'],['Le gamin','Ma mère. M’man, si tu m’écoutes, mets les mangues au frais. J’ai la lèvre en vrac.']],()=>{if(apply(s,'airTape')){finish();panel('Avant le direct','<p>Radio Sol te paie 15 $. En sortant du studio, tu croises Rosa. Son père Tomás a besoin d’un coup de main au quai des Pélicans.</p>',[['Repérer le quai',()=>pick('pier')],['Plus tard',close]],'',close,'Mission terminée')}})],cancel])
  const dest=next(s)||'market'
  return scene(here,id==='gym'?'Les cordes du ring grincent. Au mur, une affiche pour le combat de ce soir porte le nom de Rosa, du marché Las Flores.':id==='radio'?'« Les interviews, c’est au guichet. T’as quelque chose à nous faire écouter ? »':'« Dépêche-toi, ils ont déjà passé la météo ! »',[[poi[dest].name,()=>pick(dest)],cancel])
 }
 if(id==='pier'&&s.runTape===3){
  const show=(text,opts)=>panel('Tomás','<p>'+text+'</p>',opts,'',close,'La dernière bobine · Quai des Pélicans')
  if(!s.film)return show('J’ai photographié le premier combat de mon petit-fils. La pellicule est restée dans le car. Le chauffeur me la garde à la gare, mais si je laisse mes cannes ici, elles finissent chez le prêteur sur gages.',[['Aller à la gare',()=>{if(apply(s,'film'))finish('Ticket n° 36 · Gare routière')}],cancel])
  if(s.film===1)return show('Donne le ticket au chauffeur. Trente-six. C’est aussi le nombre de photos que j’ai prises ce soir.',[['Repérer la gare',()=>pick('station')],cancel])
  if(s.film===2)return show('La voilà ! Sur la dernière, on voit Rosa collée à sa radio au marché. Le petit va enfin me croire quand je lui dis qu’elle a pas raté une seconde. Tiens, cinq dollars pour ta peine.',[
   ['Accepter les 5 $',()=>{if(apply(s,'paid'))finish('La dernière bobine · +5 $')}],
   ['Garde-les pour le tirage',()=>lines([['Tomás','Alors prends celle-là. La jetée avant la tempête de 72. T’as vu la taille des bateaux ?']],()=>{if(apply(s,'gift'))finish('Photo de la jetée ajoutée au carnet')})]
  ])
  return show(s.film===3?'J’ai encore deux cannes et trente-six photos. Bonne soirée, finalement.':'Le grand bateau sur ta photo, c’est celui de mon père. Le petit sur le pont, c’est moi.',[cancel])
 }
 if(id==='pier'){
  apply(s,'pier');save()
  return lines([['Jayley','Là-bas, derrière le viaduc, c’est Doraluna Beach. Paraît qu’ils te servent le champagne au petit déj.'],['Jayley','Déjà, je vais voir combien ça coûte, un café.']],()=>finish('Quai des Pélicans découvert'))
 }
 if(id==='vinyl'){
  if(!s.call)return panel('Maréa Records','<p>Une annonce sur la porte cherche un coursier ce soir. Tu as promis d’appeler à la maison avant de chercher du travail.</p>',[['Suivre l’objectif',()=>pick(next(s))],cancel],'',close)
  if(s.job==='carry')return panel('La livraison','<p>Dépose les 45 tours à la réception du Palmera. On te remettra 12 $ sur place.</p>',[['Repérer le motel',()=>pick('motel')],cancel],'',close)
  if(s.job!=='none')return panel('Merci, Parker','<p>« Je t’ai noté sur le carnet des extras. Repasse un de ces quatre. »</p>',[cancel],'',close,'Inés')
  return panel('Un service pour Inés','<p>« J’ai une pile de disques pour le juke-box du Palmera. Douze dollars si tu les portes maintenant. Sinon, aide-moi à ranger le stock, je te donne huit. »</p>',[
   ['Livrer à pied  ·  +12 $',()=>{apply(s,'carry');finish('Colis reçu · Direction le Palmera')}],
   ['Simuler le rangement  ·  18 min, +8 $',()=>{if(apply(s,'auto'))completeJob()}],cancel
  ],'',close,'Maréa Records')
 }
}
function completeJob(){
 finish()
 panel('Première paie','<p>Ta clé est dans ta poche. Tu as donné des nouvelles à la maison et gagné <b>'+(s.job==='done'?12:8)+' $</b>. Pour une première journée, tu t’en sors.</p><p>Il te reste <b>'+money(s.money)+'</b>. Rosa, au marché Las Flores, cherche un coursier pour Radio Sol.</p>',[['Repérer le marché',()=>pick('market')],['Explorer librement',close]],'',close,'Miraluz · Fin de la mission')
}
function finish(msg){close();audio.blip();chosen=null;redirect();save();if(msg)toast(msg)}
function targetId(){return chosen||next(s)}
function redirect(){
 halt()
 const p=goal(s,targetId());guide=p?(drive.seat?roadPath(s,p):findPath(s,p,s.home)):[]
 if(s.home&&s.step===3)audio.ring()
 updateHUD()
}
function pick(id){
 close();if(s.inside)outside();chosen=id;redirect();save()
 if(id!==null&&!nearby())tip(drive.seat?'Repère placé · Garde un œil sur le plan.':'Repère placé · Utilise « Y aller » pour suivre le chemin.',3900)
}
function directory(){
 const rows=Object.keys(counters).sort((a,b)=>dist(s,poi[a])-dist(s,poi[b]))
 const count=rows.filter(id=>s.visits?.includes(id)).length
 const pieces=count+(s.explored?.length||0)
 panel('Intérieurs','<p>'+pieces+' / '+(rows.length+Object.keys(allSpaces).length)+' pièces visitées. Choisis une adresse pour rejoindre sa porte.</p><div id="directory"></div>',[['Retour au plan',()=>journal()]],'plan',()=>journal(),'Santa Velora · '+count+' / '+rows.length+' visités')
 for(const id of rows){
  const p=poi[id],b=document.createElement('button')
  b.className='line'+(id===targetId()?' current':'')
  const done=Number(!!s.visits?.includes(id))+levels[id].filter(room=>s.explored?.includes(room)).length
  const note=done+' / '+(levels[id].length+1)+' pièces · '+(upstairs[id]?roomNames[upstairs[id]]:counters[id])
  const seen=s.visits?.includes(id)
  b.innerHTML='<b>'+(seen?'✓':p.icon)+'</b><div>'+p.name+'<small>'+note+'</small></div><span>'+Math.round(dist(s,p))+' m</span>'
  b.onclick=()=>pick(id)
  $('directory').append(b)
 }
}
function journal(island){
 if(s.inside?.raid!==undefined)return
 if(s.inside)return panel(allSpaces[s.inside.space]?.title||poi[s.inside.store].name,'<p>'+task(s,targetId())+'</p>',[['Retour',close],['Pièces du bâtiment',floorPanel],['Intérieurs',directory],['Sortir',()=>{close();outside()}]],'',close)
 if(s.home)return panel('Le carnet bleu','<p>'+(s.step>0?'Au dos de la photo, ta sœur a noté « Pour que tu te rappelles qui a pris la photo. »':'Le carnet bleu t’attend sur la table près du lit.')+'</p><p><b>'+task(s,'home')+'</b></p>',[['Reprendre',close]],'',close,'Lake Aldercrest')
 let items=[s.film===1?'Consigne n° 36':s.film===2?'Pellicule de Tomás':s.film===4?'Photo de la jetée':s.film===3?'Reçu de Tomás':null,s.runTape===2?'Cassette du combat':s.runTape===3?'Reçu de Radio Sol':null,s.room?'Clé n° 12':'Sac de sport',s.ticket?'Pass Velora':null,s.meal?'Reçu du Bluebird':null,s.job==='carry'?'Colis de 45 tours':null].filter(Boolean).join(' · ')
 let id=targetId()
 let wide=typeof island==='boolean'?island:s.z< -48||!!stopsOutside[id]
 const tabs='<div class="regions"><button id="town" aria-pressed="'+!wide+'">Miraluz</button><button id="isle" aria-pressed="'+wide+'">Île · '+total(s)+'/4</button>'+(mode==='3D'?'<button id="roomsTab">Intérieurs</button>':'')+'<button id="extras">Boulots</button></div>'
 const canvas=wide?'<canvas id="island" width="968" height="868" aria-label="Santa Velora"></canvas>':'<canvas id="atlas" width="940" height="534" aria-label="Plan de Miraluz"></canvas>'
 panel(wide?'Santa Velora':'Miraluz',tabs+'<div class="spread">'+canvas+'<div><small>'+(id?'Prochaine étape':'Balade libre')+'</small><p><b>'+task(s,id)+'</b></p><div id="places"></div><p class="muted">Choisis une adresse pour déplacer le repère.</p></div></div><p>'+items+'<br>'+money(s.money)+' · Banque '+money(balance(s))+' · '+stamp(s.mins)+'</p>'+(s.choice!==-1?'<p class="muted">'+(s.call?'Tu as appelé la maison. ':reasons[s.choice])+'</p>':''),[['Reprendre',close]],'plan',close,'Carnet de Jayley')
 if(mode==='3D')$('roomsTab').onclick=directory
 $('extras').onclick=jobBoard
 $('town').onclick=()=>journal(false)
 $('isle').onclick=()=>journal(true)
 for(let [name,p] of Object.entries(poi).filter(([name,p])=>wide?p.bit||name==='station':!p.bit).sort(([a],[b])=>Number(b===id)-Number(a===id))){

  let b=document.createElement('button');b.className='line'+(id===name?' current':'');b.innerHTML='<b>'+p.icon+'</b>'+p.name+'<span>'+Math.round(dist(s,p))+' m</span>';b.onclick=()=>pick(name);$('places').append(b)
 }
 if(wide)return chart($('island'),s,id,drive.seat?roadPath(s,goal(s,id)):guide,pick,()=>journal(false))
 let m=mapDraw($('atlas'),s,targetId(),drive.seat?roadPath(s,goal(s,targetId())):guide,'map',t,motor,drive)
 $('atlas').onclick=e=>{let b=$('atlas').getBoundingClientRect(),pt=m.screen((e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height)
  const k=m.nearest(pt);if(k)pick(k)}
}
$('map').onclick=$('journal').onclick=journal
const radius=()=>s.home?.66:1.75
function nearby(){
 if(drive.seat||drive.door||drive.approach)return null
 const n=targetId(),p=goal(s,n)
 if(p&&dist(s,p)<radius())return n
 if(!s.home){
  const best=[...Object.keys(atms),...Object.keys(counters),'phone'].filter(id=>dist(s,poi[id])<radius()).sort((a,b)=>dist(s,poi[a])-dist(s,poi[b]))[0]
  if(best&&(mode==='3D'||Object.hasOwn(atms,best)))return best
 }
 if(s.runTape===1||s.runTape===2)return null
 if(!s.home&&!chosen)for(let [id,o] of Object.entries(poi)){
  if(id==='pier'&&s.runTape===3&&dist(s,o)<radius())return id
  if(dist(s,o)>=radius()||s.runTape===3&&['market','gym','radio'].includes(id))continue
  if(id==='motel'&&s.room||id==='phone'&&(!s.room||s.call)||id==='vinyl'&&(!s.call||s.job!=='none')||id==='diner'&&s.meal||id==='pier'&&s.view)continue
  return id
 }
 return null
}
function driveHelp(){
 tip(touch?'Gaz pour avancer · Maintiens Frein pour reculer':'ZQSD ou flèches · Espace pour déraper · V pour la vue · F pour sortir',4600)
}
function recoverCar(){
 if(s.pursuit)return toast('Repositionnement indisponible pendant une poursuite.')
 if(rescue(drive,s)){close();halt();save();updateHUD();tip('Voiture replacée à l’arrêt.')}
 else toast('Aucun emplacement libre.')
}
function carAction(){
 if(s.inside)return outside()
 if(!active||!$('modal').hidden||s.home||drive.door||motor.airborne||motor.windup||motor.vault)return
 if(drive.seat){resetInput();leave(s,drive);updateHUD();return}
 if(drive.approach){redirect();return}
 halt()
 const q=selectDoor(s,drive)
 if(!q)return toast('Rapproche-toi d’une voiture garée.')
 function approach(dest){
  close();drive.approach=dest.point;route=dest.path;walking=true
  $('tip').hidden=true;updateHUD()
 }
 if(!privateCar(q.car.id)||owns(s,q.car.id))return approach(q)
 const options=[['Voler la voiture',()=>approach(q)]]
 const free=[1,5,...(s.garage||[]).map(a=>a.id)].map(i=>selectDoor(s,drive,i)).filter(Boolean).sort((a,b)=>a.point.cost-b.point.cost)[0]
 if(free)options.push(['Voiture autorisée · '+Math.round(dist(s,free.point))+' m',()=>approach(free)])
 options.push(['Annuler',close])
 panel(titleOf(q.car),'<p>Cette voiture est privée. Si un passant ou un conducteur te voit la prendre, il peut prévenir la police.</p>',options,'',close,'Miraluz · Stationnement')
}
function carView(){
 if(drive.seat&&mode==='3D'){drive.view=nextCamera(drive.view);drive.hold=drive.orbit=0;save();toast(cameraNames[drive.view])}
}
$('car').onclick=$('outCar').onclick=carAction
$('viewCar').onclick=carView
for(const button of document.querySelectorAll('[data-pad]')){
 const key=button.dataset.pad
 button.oncontextmenu=e=>e.preventDefault()
 button.onpointerdown=e=>{
  if(!active||!drive.seat||!$('modal').hidden||drive.door||drive.leaving)return
  e.preventDefault();button.setPointerCapture(e.pointerId);pads[key]=e.pointerId;button.classList.add('down')
 }
 const release=e=>{if(pads[key]===e.pointerId){delete pads[key];button.classList.remove('down')}}
 button.onpointerup=button.onpointercancel=button.onlostpointercapture=release
}
function incident(theft){
 const {caller,count}=mode==='3D'?react(engine.city.walkers,s,!s.pursuit):{count:0}
 const totalSeen=count+witnesses(s,drive)
 if(report(s,drive,totalSeen,caller?delayCall:0)){
  $('tip').hidden=true
  if(caller)s.pursuit.caller=caller.index
  toast(caller?nameOf(caller)+' · « Appelez la police ! »':(totalSeen?totalSeen+' témoin'+(totalSeen>1?'s':''):'Patrouille')+' · '+(theft?'Vol signalé':'Collision signalée'))
  save()
 }else if(theft&&!s.pursuit)toast('Aucun témoin · Vol non signalé')
}
let sirenAt=0
function policeHUD(){
 const p=s.pursuit
 $('mission').classList.toggle('wanted',!!p)
 if(!p)return
 if(p.call>0){
  const caller=engine?.city.walkers[p.caller]
  set('where',caller?nameOf(caller)+' donne l’alerte':'Témoin')
  set('objective','Signalement en cours')
  set('distance','Police alertée dans '+Math.ceil(p.call)+' s')
  return
 }
 set('where','Police · '+Math.round(dist(s,p.officer||p))+' m')
 set('objective',policeStatus(p)+(pending(s)?' · '+money(pending(s)):''))
 set('distance',p.stop>.05?'Éloigne-toi':p.lost>0?'Reste hors de vue':'Sème la patrouille')
}
function driveEvents(){
 if(!drive.events.length)return
 for(let e of drive.events.splice(0)){
  if(e==='start'){lastGuide=-10;guide=[];driveHelp();if(privateCar(drive.seat)&&!owns(s,drive.seat))incident(true)}
  if(e==='damage'||e==='broken'){
   audio.tone(80,.17,.18,'triangle')
   save()
   if(e==='broken')tip('Panne · Pause → Diagnostic et dépannage',5800)
   else toast('État du véhicule · '+(100-damage(drive.fleet[drive.seat]))+' %')
  }
  if(e==='crash')incident(false)
  if(e==='out'){guide=[];motor=motion(s);$('tip').hidden=true;resetInput()}
  if(e==='shut'){audio.door();save();lastGuide=-10}
  if(e==='blocked')toast('Portières bloquées. Avance un peu.')
  if(e==='edge')toast('Fin de la route · Maintiens le frein pour reculer.')
 }
 updateHUD()
}
function contact(){
 if(s.pursuit)return null
 if(mode!=='3D'||s.home||s.inside||walking||drive.approach||drive.seat||drive.door||motor.airborne||motor.windup||motor.vault)return null
 return closestLocal(engine.city.walkers,s)
}
function talk(){
 if(s.inside)return demand()
 const w=contact()
 if(!w||!active||!$('modal').hidden)return
 if(w.pair){
  const [a,b]=w.pair.people
  return panel(nameOf(a)+' et '+nameOf(b),'<p>« '+w.pair.lines[0]+' »</p><p>« '+w.pair.lines[1]+' »</p>',[
   ['Calmer le jeu',()=>{breakUp(w);close();toast(nameOf(b)+' · « OK, on en reparle demain. »');updateHUD()}],
   ['Les laisser discuter',close]
  ],'',close,'Dans la rue')
 }
 const {name,id,text}=localInfo(w,s)
 s.met=(s.met||0)|(1<<w.index)
 s.angle=Math.atan2(w.g.position.x-s.x,w.z-s.z)
 save()
 let options=[['Repérer · '+poi[id].name,()=>pick(id)]]
 if(challenge(s,w,name))options.push(['Défi amical · 45 s',()=>duel(w,name)])
 const dest=next(s)
 if(dest&&dest!==id)options.push(['Revenir à la mission',()=>pick(dest)])
 options.push(['Merci',close])
 panel(name,'<p>'+text+'</p>',options,'',close,'Dans la rue')
}
$('talk').onclick=talk
function updateHUD(){
 const w=contact()
 $('talk').hidden=!w
 if(w)set('talk',w.pair?'Intervenir':'Parler · '+localInfo(w,s).name)
 const line=mode==='3D'&&!drive.seat&&!s.inside&&$('toast').hidden?crowdLine(engine.city.walkers,s):''
 $('streetLine').hidden=!line
 if(line)set('streetLine',line)
 let id=targetId(),p=goal(s,id),near=nearby()
 const car=drive.fleet[drive.seat]
 $('hud').classList.toggle('riding',!!car)
 $('wheelHUD').hidden=!car;$('car').hidden=s.home
 $('car').disabled=!!(motor.airborne||motor.windup||drive.door)
 set('carText',drive.approach?'Annuler':'Conduire')
 if(car){
  set('where',district(s.x,s.z)+' · '+climate(s.mins).label)
  set('clock',stamp(s.mins));set('cash',money(s.money))
  const closeBy=p&&dist(s,p)<(id==='market'?26:p.bit?18:11.2)
  set('objective',closeBy?'Descends de voiture':p?task(s,id):'Balade libre')
  set('distance',p?p.name+' · '+Math.round(dist(s,p))+' m':Math.round(drive.trip)+' m parcourus')
  set('kmh',String(kmh(car)));set('model',damage(car)===100?'Panne':titleOf(car)+' · '+(100-damage(car))+' %')
  $('model').style.color=damage(car)>=60?'#ff947a':''
  set('gear',damage(car)===100?'–':car.gear<0?'R':String(car.gear))
  $('rpm').style.setProperty('--rest',Math.round(100-clamp(car.rev/55,0,100))+'%')
  $('outCar').disabled=!!(drive.door||drive.leaving);set('outCar',drive.leaving?'Arrêt…':'Sortir')
  $('viewCar').hidden=mode!=='3D';$('map').hidden=false;policeHUD()
  return
 }
 set('where',s.home?'Lake Aldercrest':district(s.x,s.z)+' · '+climate(s.mins).label)
 set('clock',stamp(s.mins));set('cash',money(s.money))
 set('objective',task(s,id))
 set('distance',p?(s.home?'':p.name+' · ')+Math.round(dist(s,p))+' m':'Miraluz')
 const room=s.inside
 $('rooms').hidden=$('roomView').hidden=$('outside').hidden=!room||room.raid!==undefined
 let label=walking?'Arrêter':near?(near==='motel'&&s.job==='carry'?'Livrer le colis':goal(s,near).act):p?'Y aller':'Choisir un lieu'
 if(room?.stairs){
  const here=landing(room),floor=here===null?'Escalier':levelLabel(here)
  set('where',poi[room.store].short+' · '+floor)
  set('objective',passage?'Vers '+(allSpaces[passage.id]?.title||'la salle principale'):'Pièces pour choisir un étage')
  set('distance',passage?levelLabel(passage.level):'RDC — '+top(room.store))
  label=walking?'Arrêter':besideExit(room)?'Entrer':'Pièces'
 }else if(room){
  const job=s.shift&&room.store===workTarget(s)&&!room.space
  const item=allSpaces[room.space],device=annexes[room.space]
  const target=passage?.door||pointOf(room),distance=dist(room,target)
  const name=item?levelLabel(item.level)+' · '+poi[room.store].short:poi[room.store].name
  const objective=passage?'Rejoindre la porte':device?item.title:job?instruction(s):room.space?(room.space==='room12'?'Dormir ou se changer':'Visiter le logement'):room.store==='motel'&&s.room?(s.job==='carry'?'Livrer le colis':'Chambre 12'):counters[room.store]
  set('where',name);set('objective',objective)
  set('distance',(passage?'Porte':device?.action||'Repère')+' · '+Math.round(distance)+' m')
  label=walking?'Arrêter':nearDoor(room)?'Pièces':distance>=.9?'Y aller':device?deviceLabel(room):job?'Travailler':room.space?'Options':staff[room.store]?'Voir '+staff[room.store]:'Interagir'
  if(room.raid!==undefined){
   label='Fuir sans butin'
   set('objective',staff[room.store]+' ouvre la caisse')
   set('distance',money(tills[room.store].cash)+' · '+Math.ceil(tills[room.store].seconds-room.raid)+' s')
  }else if(!walking&&atDesk(s)){
   $('talk').hidden=false
   set('talk',emptyFor(s,room.store)?'Caisse vide':'Braquer…')
  }
 }else if(!walking&&near==='pier'&&s.runTape===3)label='Voir Tomás'
 else if(mode!=='3D'&&!walking&&near==='station'&&s.film===1)label='Voir le chauffeur'
 else if(mode==='3D'&&near&&Object.hasOwn(counters,near)&&!walking)label='Entrer'
 if(mode!=='3D'&&!room&&!walking&&s.shift&&near===workTarget(s))label=s.shift.id==='bags'?'Trier':s.shift.index?'Livrer':'Récupérer'
 policeHUD()
 if(s.pursuit&&!walking)label='Poursuite'
 if($('act').dataset.label!==label){$('act').dataset.label=label;$('act').innerHTML=(!near&&!walking?icon('flag'):'')+label}
 $('map').hidden=s.home;$('sprint').hidden=s.home;$('leap').hidden=s.home
 const locked=!!(motor.airborne||motor.windup||motor.vault||drive.door)
 if(room)for(let key of ['car','map','sprint','leap'])$(key).hidden=true
 if(drive.approach){set('objective','Rejoins la voiture');set('distance',titleOf(drive.fleet[drive.approach.id])+' · '+Math.round(dist(s,drive.approach))+' m')}
 $('act').disabled=locked
 if(!s.home){
  const canVault=!!(motor.vault||!locked&&vaultAt(s)),word=canVault?'Franchir':'Sauter'
  set('leapText',word);$('leap').classList.toggle('ready',canVault)
  $('leap').title=word+' (Espace)';$('leap').disabled=locked||motor.cooldown>0
 }
}
function leap(){
 if(s.inside)return
 if(drive?.seat||drive?.door)return
 if(!active||!$('modal').hidden||s.home||motor.airborne||motor.windup||motor.cooldown>0)return
 save()
 if(jump(motor,s)){drive.approach=null;walking=false;route=[];faceTo=null;updateHUD()}
}
$('leap').onclick=leap
function act(){
 if(drive?.seat||drive?.door)return
 if(!active||!$('modal').hidden||motor.airborne||motor.windup||motor.vault)return
 if(walking){redirect();return}
 if(s.pursuit)return toast('Éloigne-toi du repère de police et reste hors de vue.')
 if(s.inside){
  const q=s.inside
  if(q.raid!==undefined)return flee()
  if(q.stairs){
   if(!besideExit(q))return floorPanel()
   return chooseSpace(q,landing(q)?levels[q.store][landing(q)]:undefined)
  }
  if(nearDoor(q))return floorPanel()
  if(dist(q,pointOf(q))<.9)return annexes[q.space]?useDevice(q):q.space?privateRoom(q):interact(q.store)
  route=toDesk(q);walking=true;return
 }
 let near=nearby(),p=goal(s,targetId())
 if(near)return interact(near)
 if(!p)return journal()
 route=findPath(s,p,s.home);walking=route.length>0
 if(!walking)toast('Rapproche-toi de la rue pour relancer le guidage.')
 updateHUD()
}
$('act').onclick=act
$('sprint').onclick=()=>{run=!run;$('sprint').setAttribute('aria-pressed',run);toast(run?'Course activée':'Marche')}
let drag=null,joyId=null,joyStart=[0,0]
function placeStick(x,y){
 let d=Math.max(1,Math.hypot(x,y)/40)
 stick=[x/d/40,y/d/40]
 $('joy').firstElementChild.style.transform='translate('+x/d+'px,'+y/d+'px)'
}
const pad=$('footpad')
function duelPad(e){
 if(!fight?.street||!$('modal').hidden)return
 if(e.type==='pointerdown'&&joyId===null){joyId=e.pointerId;pad.setPointerCapture(joyId)}
 if(joyId!==e.pointerId)return
 if(e.type==='pointerdown'||e.type==='pointermove'){
  const r=pad.getBoundingClientRect()
  placeStick(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)
  pad.firstElementChild.style.transform='translate('+stick[0]*28+'px,'+stick[1]*28+'px)'
 }else{joyId=null;placeStick(0,0);pad.firstElementChild.style.transform=''}
}
for(const ev of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])pad.addEventListener(ev,duelPad)
function pointer(e){
 if(!active||!$('modal').hidden)return
 let isJoy=e.currentTarget===$('joy')
 if(e.type==='pointerdown'){
  if(e.button!==0)return
  e.currentTarget.setPointerCapture(e.pointerId)
  if(drive.seat){drag={id:e.pointerId,x:e.clientX,y:e.clientY,d:0};return}
  if(isJoy||e.pointerType==='touch'&&e.clientX<innerWidth*.42&&!s.home&&joyId===null){
   let bounds=$('joy').getBoundingClientRect()
   joyStart=isJoy?[bounds.left+bounds.width/2,bounds.top+bounds.height/2]:[e.clientX,e.clientY];joyId=e.pointerId
   if(isJoy)placeStick(e.clientX-joyStart[0],e.clientY-joyStart[1])
  }else drag={id:e.pointerId,x:e.clientX,y:e.clientY,d:0}
 }else if(e.type==='pointermove'){
  if(e.pointerId===joyId){placeStick(e.clientX-joyStart[0],e.clientY-joyStart[1]);return}
  if(!drag||drag.id!==e.pointerId)return
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.d+=Math.abs(dx)+Math.abs(dy)
  if(s.inside?.view===1&&s.inside.raid===undefined){
   s.inside.yaw+=dx*.0061;s.inside.tilt=clamp(s.inside.tilt-dy*.004,-1.2,1.05);return
  }
  if(s.inside||s.home||mode==='plan')return
  if(drive.seat){drive.orbit=clamp(drive.orbit-dx*.0061,-Math.PI,Math.PI);drive.hold=1.5;return}
  faceTo=null;s.yaw-=dx*.0061;engine.look(dy*.004)
 }else{
  if(e.pointerId===joyId){joyId=null;placeStick(0,0)}
  const tap=drag?.id===e.pointerId&&e.type==='pointerup'&&drag.d<8
  if(s.inside&&tap&&s.inside.view!==1&&s.inside.raid===undefined){
   if(s.inside.stairs){drag=null;return floorPanel()}
   const q=s.inside,ray=new T.Raycaster()
   ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-2*e.clientY/innerHeight},q.view===2?engine.homeCam:engine.cam)
   const hit=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3())
   if(hit){
    const focus=pointOf(q)
    if(dist(hit,sideDoor(spaceOf(q)))<.72){drag=null;return floorPanel()}
    const path=roomPath(q,dist(hit,focus)<.74?focus:{x:hit.x,z:hit.z})
    if(path.length){passage=null;route=path;walking=true;$('tip').hidden=true}
   }
  }
  if(!s.inside&&!drive.seat&&!drive.door&&tap){
   let p,u=e.clientX/innerWidth,v=e.clientY/innerHeight
   if(mode==='plan'&&fallbackView)p=fallbackView.screen(u,v)
   else if(s.home){const ray=new T.Raycaster();ray.setFromCamera({x:u*2-1,y:1-v*2},engine.homeCam);p=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3())}
   if(p&&!motor.airborne&&!motor.windup&&!motor.vault){
    let target=goal(s,targetId())
    if(target&&dist(p,target)<radius()*1.42)return act()
    if(pass(p.x,p.z,s.home)){drive.approach=null;route=findPath(s,{x:p.x,z:p.z},s.home);walking=!!route.length}
   }
  }
  if(drag?.id===e.pointerId)drag=null
 }
}
for(let id of ['scene','alt','joy'])for(let ev of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])$(id).addEventListener(ev,pointer)
$('scene').onwheel=e=>{if(!fight&&active&&engine&&$('modal').hidden)engine.zoom(Math.sign(e.deltaY)*.42)}
function keypress(e){
 const k=e.key.toLowerCase()
 if(e.repeat||busy){if(active&&(k===' '||k.startsWith('arrow')))e.preventDefault();return}
 if(!$('modal').hidden){
  if(k==='escape'&&modalExit){modalExit();return}
  if(['e',' '].includes(k)){
   let buttons=$('paper').querySelectorAll('button.choice')
   if(buttons.length===1){e.preventDefault();buttons[0].click()}
  }
  return
 }
 if(!active)return
 if(fight){
  e.preventDefault()
  if(k==='escape'||k==='p')return pauseRing()
  if(fight.street)keys[k]=1
  if(controls[k])input(fight,controls[k])
  return
 }
 if(k==='escape'||k==='p'){e.preventDefault();return settings()}
 if(k==='t'){e.preventDefault();return talk()}
 if(k==='m'||k==='c'){e.preventDefault();return journal()}
 if(k==='r'&&s.inside){e.preventDefault();return floorPanel()}
 if(k==='v'&&s.inside){e.preventDefault();return changeView()}
 if(k==='f'&&!s.home){e.preventDefault();return carAction()}
 if(drive.seat){
  if(k==='v'){e.preventDefault();return carView()}
  if(k==='e'){e.preventDefault();return carAction()}
  if(k===' '||k.startsWith('arrow'))e.preventDefault()
  keys[k]=1;return
 }
 if(k===' '&&!s.home){e.preventDefault();return leap()}
 if(k==='e'||k===' '){e.preventDefault();return act()}
 if(k.startsWith('arrow'))e.preventDefault()
 keys[k]=1
}
window.addEventListener('keydown',keypress)
window.addEventListener('keyup',e=>{const k=e.key.toLowerCase();delete keys[k];if(fight&&k==='k')input(fight,'release')})
window.addEventListener('blur',()=>{if(fight&&$('modal').hidden)pauseRing();resetInput();if(active)save()})
window.addEventListener('pagehide',()=>{if(active)save()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active){save();resetInput();if($('modal').hidden)settings()}})
let lastHUD=0,lastRadar=0,lastSave=0,lastGuide=0,stuck=0
function move(dt){
 const held=name=>pads[name]!==undefined
 if(drive.seat||drive.door){
  const steer=Number(!!(keys.a||keys.q||keys.arrowleft||held('left')))-Number(!!(keys.d||keys.arrowright||held('right')))
  const gas=Number(!!(keys.w||keys.z||keys.arrowup||held('gas'))),brake=Number(!!(keys.s||keys.arrowdown||held('brake')))
  advanceDrive(drive,s,dt,{steer,gas,brake,hand:!!keys[' ']||held('hand')})
  driveEvents()
  return Math.abs(drive.fleet[drive.seat]?.speed||0)
 }
 advanceDrive(drive,s,dt)
 let right=(keys.d||keys.arrowright||0)-(keys.a||keys.q||keys.arrowleft||0)+stick[0],front=(keys.w||keys.z||keys.arrowup||0)-(keys.s||keys.arrowdown||0)-stick[1]
 if(s.inside){
  const q=s.inside
  if(q.raid!==undefined){
   const seconds=tills[q.store].seconds
   if(q.raid<seconds*.58&&q.raid+dt>=seconds*.58)audio.blip()
   q.raid=Math.min(seconds,q.raid+dt)
   if(q.raid>=seconds)flee()
   return 0
  }
  if(Math.hypot(right,front)>.14){walking=false;route=[];passage=null}
  if(passage&&!route.length){
   passage.opening=Math.min(1,passage.opening+dt*2.35)
   q.angle=q.stairs?Math.PI:Math.PI/2
   if(q.view===1)q.yaw=turn(q.yaw,q.stairs?0:Math.PI/2,1-Math.exp(-dt*12))
   if(passage.opening>=1){
    if(passage.stairs)enterStairs(q)
    else if(!q.stairs||besideExit(q)&&landing(q)===passage.level)visit(q.store,passage.id)
    else halt()
   }
   return 0
  }
  let point=walking?route[0]:null
  if(q.view===1&&point)q.yaw=turn(q.yaw,Math.atan2(point.x-q.x,q.z-point.z),1-Math.exp(-dt*5.2))
  const y=q.view===1?q.yaw:0
  const speed=simulate(motor,q,dt,{x:right*Math.cos(y)+front*Math.sin(y),z:-front*Math.cos(y)+right*Math.sin(y),point,final:route.length===1})
  if(point&&dist(q,point)<.015){
   route.shift()
   if(!route.length){
    walking=!!passage;interrupt(motor);q.angle=passage?Math.PI/2:Math.PI
    if(q.view===1&&dist(q,pointOf(q))<.08){q.yaw=0;q.tilt=-.22}
    save()
   }
  }
  return speed
 }
 let y=mode==='3D'&&!s.home?s.yaw:0,dx=right*Math.cos(y)+front*Math.sin(y),dz=-front*Math.cos(y)+right*Math.sin(y)
 if(Math.hypot(dx,dz)>.13){drive.approach=null;walking=false;route=[];faceTo=null}
 else dx=dz=0
 const point=walking&&route.length?route[0]:null
 if(point){
  faceTo=null
  if(!s.home&&mode==='3D')s.yaw=turn(s.yaw,Math.atan2(point.x-s.x,s.z-point.z),1-Math.exp(-dt*3.1))
 }else if(faceTo!==null){
  s.angle=turn(s.angle,faceTo,1-Math.exp(-dt*10))
  s.yaw=turn(s.yaw,faceTo,1-Math.exp(-dt*5.5))
  if(Math.abs(turn(s.yaw,faceTo,1)-s.yaw)<.007)faceTo=null
 }
 const speed=simulate(motor,s,dt,{x:dx,z:dz,run:run||!!keys.shift,point,final:route.length===1,cars:drive.traffic})
 if(point&&dist(s,point)<.00001){
  route.shift();stuck=0
  if(!route.length){
   walking=false;interrupt(motor)
   if(drive.approach){
    const q=drive.approach;drive.approach=null
    if(!enter(s,drive,q))toast('Passage occupé · Réessaie dans un instant.')
    updateHUD();return speed
   }
   const spot=nearby()
   if(spot){
    audio.tone(785,.14,.08)
    if(!s.home)faceTo=goal(s,spot).face??(goal(s,spot).x<0?-Math.PI/2:Math.PI/2)
   }
   save();updateHUD()
  }
 }else if(point&&speed<.001&&dt>0){
  stuck+=dt;if(stuck>.23){halt();stuck=0;toast('Chemin bloqué. Relance le guidage.')}
 }else stuck=0
 return speed
}
function render(dt,speed){
 if(s.inside){
  $('label').hidden=true
  const q=s.inside,reacting=q.raid!==undefined
  const focus=q.stairs?null:passage?.door||pointOf(q)
  engine.draw({...q,store:spaceOf(q),opening:passage?.opening||0,enabled:activated(q.space),reaction:reacting?Math.max(.001,q.raid/tills[q.store].seconds):0,outfit:s.outfit,step:s.room?0:2},dt,t,speed,!focus||reacting||dist(q,focus)<.9?null:focus,motor,drive)
  return
 }
 let p=drive.approach||goal(s,targetId()),a
 if(mode==='3D')a=engine.draw(s,dt,t,speed,p,motor,drive)
 else fallbackView=mapDraw($('alt'),s,drive.approach?null:targetId(),walking?route:guide,'play',t,motor,drive)
 let show=p&&a&&a[2]<1&&a[2]>-1&&Math.abs(a[0])<.81&&Math.abs(a[1])<.57&&!s.home&&dist(s,p)>3.7&&dist(s,p)<32
 $('label').hidden=!show
 if(show){$('label').style.left=((1+a[0])*50)+'%';$('label').style.top=((1-a[1])*50)+'%';set('label',(p.short||'Voiture')+' · '+Math.round(dist(s,p))+' m')}
 if(!s.home&&(!dt||t-lastRadar>.075)){lastRadar=t;mapDraw($('radar'),s,drive.approach?null:targetId(),walking?route:guide,'radar',t,motor,drive)}
}

function animate(now){
 requestAnimationFrame(animate)
 if(!active||!$('modal').hidden||document.hidden){last=now;return}
 if(touch&&now-last<28)return
 let dt=Math.min(drive.seat?.25:1.3,Math.max(0,(now-last)/1000));last=now;t+=dt
 audio.rain(s.home||s.inside||fight&&!fight.street?0:climate(s.mins).rain)
 if(fight)return boxFrame(dt)
 if(!s.home)s.mins+=dt*clockRate
 // Lower the render resolution on slower touch devices without resizing the HUD.
 if(touch&&mode==='3D'&&!s.home&&qualityScale>.69){
  slowTime=Math.max(0,slowTime+(dt>.049&&dt<.5?dt:-dt*.74))
  if(slowTime>2.65){qualityScale*=.82;slowTime=0;resize()}
 }
 let speed=0,n=Math.max(1,Math.ceil(dt/.034))
 for(let i=0;i<n;i++){
  speed+=move(dt/n)/n
  if(!s.pursuit)continue
  const loot=pending(s)
  const outcome=patrol(s,drive,dt/n)
  if(outcome==='dispatched'){toast('Patrouille en route');save();updateHUD()}
  if(outcome==='caught'){
   save();updateHUD()
   panel('Interpellation',(loot?'<p>La police a saisi les '+money(loot)+' du braquage.</p>':'')+'<p>Le contrôle a duré 30 minutes. Tu peux reprendre ton trajet. Ton argent et tes missions sont conservés.</p>',[['Reprendre',close]],'',close,'Police de Miraluz')
   return
  }
  if(outcome==='escape'){save();toast(loot?'Recherche levée · +'+money(loot):'Recherche levée');updateHUD()}
 }
 if(s.pursuit&&!(s.pursuit.call>0)&&t>=sirenAt){
  const gain=.055*clamp(1-dist(s,s.pursuit)/55,0,1)
  if(gain>.001)audio.siren(gain)
  sirenAt=t+.86
 }
 if(motor.events.length)for(const e of motor.events.splice(0))audio.impact(e,s.home)
 audio.motor(drive.seat&&damage(drive.fleet[drive.seat])<100?drive.fleet[drive.seat]:null)
 if(drive.seat&&t-lastGuide>.28){guide=roadPath(s,goal(s,targetId()));lastGuide=t}
 if(!s.inside&&t-lastGuide>.65&&!drive.seat&&!drive.door&&!walking&&!motor.airborne&&!motor.vault){let p=goal(s,targetId());guide=p?findPath(s,p,s.home):[];lastGuide=t}
 if(t-lastHUD>(drive.seat?.046:.095)){updateHUD();lastHUD=t}
 if(t-lastSave>2){save();lastSave=t}
 try{render(Math.min(.12,dt),speed)}catch(e){if(mode==='3D'){console.warn('3D interrompue',e);fallback()}else throw e}
}
showTitle();requestAnimationFrame(animate)
