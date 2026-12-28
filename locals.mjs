export const locals=[
 ['Luz','station','La gare ? Suis les valises. Et serre la tienne contre toi.'],
 ['Milo','pier','Tu vois le vieux qui pêche au bout du quai ? C’est Tomás. Demande-lui combien il en a pris, tu vas rire.'],
 ['Bea','diner','Chez Bluebird, demande le café avant le sandwich. Sinon il arrive froid.'],
 ['Sal','motel','Le Palmera a toujours une chambre de libre. Demande celle qui donne sur la baie.'],
 ['Isa','vinyl','Inés cherche du monde. Si elle te demande si tu sais porter un carton, dis oui.'],
 ['Nico','gym','Le coach ferme tard. On entend encore la corde claquer depuis le trottoir.'],
 ['June','radio','Radio Sol ? Cherche le gros 97.7 sur la façade.'],
 ['Saúl','phone','La cabine marche encore. Faut juste tenir le fil bien droit.'],
 ['Mae','market','Si tu cherches Rosa, elle est au marché. Elle va te faire courir, je te préviens.'],
 ['Enzo','pier','Le quai, c’est le seul coin du quartier où je peux finir ma pause tranquille.'],
 ['Rita','market','Las Flores, tu le trouves au bruit. Tout le monde se parle en même temps.'],
 ['Leo','diner','Six dollars au Bluebird, café compris. À ce prix-là, je cuisine plus.'],
 ['Ada','vinyl','Dis à Inés que j’attends toujours mon disque. Elle saura lequel.'],
 ['Tito','gym','J’ai laissé mes gants à Santa Luz. Si tu passes devant la salle, dis au coach que je reviens.'],
 ['Lola','station','Pour voir le lac, prends le car. Je me suis endormie au départ et réveillée à la dernière halte.']
]
export function closestLocal(walkers,pos){
 let nearest=null,best=2.25
 for(const w of walkers){
  const d=Math.hypot(w.g.position.x-pos.x,w.g.position.z-pos.z)
  if(!w.fear&&!w.path?.length&&w.g.visible&&d<best){nearest=w;best=d}
 }
 return nearest
}
export function localInfo(w,s){
 const [name,id,text]=locals[w.index]
 return {name,id,text:s.met&(1<<w.index)?'On se recroise ! Tu veux que je te remontre le chemin ?':text}
}
export const staff={motel:'Raúl',diner:'Dot',vinyl:'Inés'}
