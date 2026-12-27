const max=Math.max,min=Math.min
export const lessons=['Maintiens Garde au moment de l’impact','Esquive quand le signal devient orange','Enchaîne deux directs puis un crochet']
export function bout(training=false){
 return {training,lesson:0,time:0,hp:100,foe:100,energy:100,next:1.9,number:0,combo:0,until:0,slip:0,block:false,counter:0,hurt:0,recoil:0,notice:'',fade:0,landed:0,avoided:0}
}
function say(b,text){b.notice=text;b.fade=.55}
export function input(b,key){
 if(b.end)return
 if(key==='release'){b.block=false;return}
 if(key==='guard'){b.block=true;b.buffer=null;return}
 if(b.punch&&!b.block&&b.punch.age>=.085){b.buffer=key;return}
 if(b.punch||b.hurt>0||b.slip>0||b.block)return
 if(b.energy<(key==='hook'?21:key==='slip'?15:9)){say(b,'Reprends ton souffle');return}
 if(key==='slip'){b.slip=.46;b.energy-=15;return}
 const hook=key==='hook'
 b.energy-=hook?21:9
 b.punch={hook,right:b.combo===1&&!hook,age:0,contact:hook?.24:.13,len:hook?.53:.31}
}
export const warning=b=>!b.end&&b.next-b.time<=.44&&b.next>b.time
function advance(b,dt){
 b.time+=dt
 for(const k of ['slip','counter','hurt','recoil','fade'])b[k]=max(0,b[k]-dt)
 if(b.time>b.until)b.combo=0
 if(!b.punch&&!b.slip)b.energy=min(100,b.energy+dt*(b.block?6:23))
 const p=b.punch
 if(p){
  p.age+=dt
  if(!p.hit&&p.age>=p.contact){
   p.hit=true
   if(b.street&&(b.obstructed||b.range>(p.hook?1.08:1.22))){
    b.combo=0;say(b,'Hors de portée')
   }else{
   const chain=p.hook&&b.combo===2
   const blocked=!b.training&&!b.counter&&!chain&&b.next-b.time>.8&&b.number%2===1
   const damage=blocked?1:(chain?21:p.hook?12:6)+(b.counter?6:0)
   if(!b.training)b.foe=max(0,b.foe-damage)
   if(!blocked){b.landed++;b.recoil=.2}
   say(b,blocked?'Paré':chain?'Un-deux-crochet !':b.counter?'Contre !':p.hook?'Crochet':p.right?'Droit':'Jab')
   b.combo=p.hook||blocked?0:b.combo===1?2:1;b.until=b.time+.96;b.counter=0
   if(b.training&&b.lesson===2&&chain)b.end='Entraînement réussi'
   if(!b.foe)b.end='Victoire par K.-O.'
   }
  }
  if(p.age>=p.len){
   b.punch=null
   if(b.buffer){const key=b.buffer;b.buffer=null;input(b,key)}
  }
 }
 if(!b.end&&b.time>=b.next){
  const guard=b.block&&!b.punch&&b.energy>=5
  if(b.street&&(b.range>1.18||b.obstructed)){
   say(b,'Coup évité')
  }else if(b.slip>0){
   b.avoided++;b.counter=.68;say(b,'Esquive · contre !')
   if(b.training&&b.lesson===1)b.lesson++
  }else if(guard){
   b.avoided++;b.energy-=5;b.counter=.36;say(b,'Bloqué')
   if(b.training&&b.lesson===0)b.lesson++
  }else{
   if(!b.training)b.hp=max(0,b.hp-(b.number%3===2?18:13))
   b.hurt=.25;b.combo=0;b.punch=null;b.buffer=null;say(b,'Touché')
   if(!b.hp)b.end='Défaite par K.-O.'
  }
  b.lastHit=b.time;b.number++
  b.next=b.training?(b.lesson===2?Infinity:b.time+2.35):b.time+[1.42,1.1,1.87,1.25,1.67][b.number%5]
 }
 if(!b.training&&!b.end&&b.time>=45)b.end=b.foe===b.hp?'Match nul':b.hp>b.foe?'Victoire aux points':'Défaite aux points'
}
export function tick(b,dt){
 while(dt>0&&!b.end){const h=min(dt,1/120);advance(b,h);dt-=h}
}
export function record(s,b){
 if(!b.end||b.saved)return
 b.saved=true
 if(b.street){
  if(b.end!=='Duel interrompu'){
   s.duels=(s.duels||0)+1
   if(b.end.startsWith('Victoire'))s.duelWins=(s.duelWins||0)+1
  }
  return
 }
 if(b.training){s.boxLesson=true;return}
 s.fights=(s.fights||0)+1
 if(b.end.startsWith('Victoire'))s.wins=(s.wins||0)+1
}
