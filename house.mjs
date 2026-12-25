import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export function house(){
let scene=new T.Group()
let cube=new T.BoxGeometry(),mats={}
function box(x,y,z,w,h,d,c,p=scene){let o=new T.Mesh(cube,mats[c]??=new T.MeshStandardMaterial({color:c}));o.scale.set(w,h,d);o.position.set(x,y,z);p.add(o);o.castShadow=o.receiveShadow=true;return o}
let oak=0x9b5638,dark=0x502e29,ivory=0xffe5ad,teal=0x247477,red=0xc83928
box(0,-.24,0,12.3,.46,7.3,dark)
for(let i=0;i<24;i++)for(let j=0;j<14;j++)box(i/2-5.75,-.035,j/2-3.25,.497,.07,.497,i<10?[0xc88955,0xb87c4a][i%2]:[0xe9c497,0x537874][(i+j)%2])
for(let i=0;i<48;i++)box(i/4-5.875,1.35,-3.56,.248,2.7,.18,i%2?oak:0xab6846)
for(let x of [-3.6,2.4]){
 box(x,1.65,-3.41,2.6,1.7,.14,dark);box(x,1.65,-3.3,2.42,1.55,.1,0x99d6dc)
 for(let j=-1;j<2;j++)box(x+j*.72,1.25,-3.23,.86,.81,.04,0x426478).rotation.z=.76
 box(x,1.1,-3.17,2.45,.42,.04,teal);box(x,1.68,-3.12,.07,1.55,.07,ivory);box(x,1.7,-3.12,2.43,.07,.07,ivory)
}
box(-1,1,-2,.15,2,3,dark);box(-1,.52,2.55,.15,1.04,1.9,dark)
box(-4.75,.28,-1.45,1.85,.56,3,ivory);box(-4.75,.63,-2.46,1.34,.2,.6,0xfff3da)
box(-4.75,.58,-1.12,1.91,.16,2.05,teal)
for(let i=0;i<5;i++)box(-4.75,.67,-1.85+i*.35,1.91,.02,.055,0xefa84c)
box(-2.78,.41,-2.42,1.6,.82,1,oak);box(-2.75,.88,-2.3,.65,.1,.76,0x125165).rotation.y=-.2
box(-4.6,.02,1.75,2.6,.03,2,0xa43e2a);for(let z of [1,2.5])box(-4.6,.042,z,2.55,.02,.08,ivory)
box(-5,.32,1.6,1.25,.57,.76,0x394135);for(let x of [-5.35,-4.65])box(x,.33,1.6,.09,.59,.79,dark)
box(.12,1,-2.56,1.3,2,1.25,ivory);box(.6,1.22,-1.9,.09,.5,.1,dark)
for(let i=0;i<5;i++){box(1.34+i*.74,.5,-2.65,.71,1,1,oak);box(1.34+i*.74,.75,-2.12,.24,.055,.05,dark)}
box(2.82,1.04,-2.65,3.8,.12,1.12,ivory)
box(2,.78,-.5,2.25,.15,1.25,oak)
for(let x of [1.1,2.9])for(let z of [-1,0])box(x,.39,z,.11,.78,.11,dark)
for(let x of [1.56,2.3]){box(x,.98,-.38,.22,.26,.22,ivory);box(x,1.12,-.38,.16,.01,.16,dark)}
box(5.3,.55,-1.36,1.2,1.1,1.2,oak);box(5.25,1.2,-1.36,.63,.22,.58,red);box(5.25,1.39,-1.51,.85,.17,.22,red)
box(5.88,1.15,1.7,.18,2.3,1.65,teal);box(5.73,1,2.2,.17,.15,.15,ivory)
function human(x,z,shirt,hair,k){
 let g=new T.Group();scene.add(g);g.position.set(x,0,z);let skin=0xd98b5e
 let b=(...v)=>box(...v,g);g.feet=[]
 for(let a of [-1,1]){g.feet.push(b(a*.135,.36,0,.24,.72,.28,0x26415d));b(a*.135,.095,.04,.255,.18,.4,ivory);b(a*.33,.97,0,.16,.61,.23,skin);if(k)b(a*.33,1.1,0,.18,.4,.27,shirt)}
 b(0,1,0,.54,.67,.34,shirt);b(0,1.55,0,.43,.45,.4,skin);b(0,1.8,0,.52,.2,.47,hair);b(0,1.57,-.18,.52,k?.67:.51,.19,hair)
 for(let i of [-1,1])b(.11*i,1.6,.21,.05,.05,.02,dark)
 if(!k)b(0,1.47,.22,.23,.06,.03,hair)
 g.scale.setScalar(k?.91:1);return g
}

let sis=human(-1.72,-1.7,0xea9d29,0x69391e,1),mom=human(2,-1.68,teal,dark,1);mom.visible=false
let m=new Map()
for(let obj of scene.children.slice())if(obj.isMesh){
 obj.updateMatrix();let g=obj.geometry.clone().applyMatrix4(obj.matrix)
 let arr=m.get(obj.material)||[];m.set(obj.material,arr);arr.push(g);scene.remove(obj)
}
for(let [mat,gs] of m){let o=new T.Mesh(mergeGeometries(gs),mat);o.receiveShadow=true;o.castShadow=true;scene.add(o)}
return {root:scene,mom,sis}
}
export const gift='Une photo de vous trois au lac, glissée devant un dessin de la maison. Au dos, ta sœur a écrit « Pour que tu te rappelles qui a pris la photo. »'
export const replies=['La station. Ils retrouvent plus les clés.','Un type qui voulait savoir d’où je tiens mon charme. J’ai protégé ta vie privée.','Il connaît tes horaires. Il veut que je sache que vous êtes encore là quand je serai parti.']
export const answers=['Tu viens de leur dire de me laisser en dehors de ça.','T’as deux minutes pour en trouver une meilleure.','Je rentrerai avec Ruth. Appelle ce soir, même si c’est pour me dire que t’as peur.']
export const bye=['Ta mère range sa tasse encore pleine. Elle te laisse ouvrir la porte.','Ta sœur rit, puis te serre le bras quand maman se retourne.','Ta mère note un deuxième numéro au dos du billet te prend contre elle.']
export function script(n,choice){
 let seq=[
 [['Ta sœur','Si maman demande, t’étais déjà réveillé. Ouvre le carnet. Doucement.'],['Le cadeau',gift],['Jayley','T’as encore mis ton doigt devant l’objectif.'],['Ta sœur','T’auras qu’à revenir en faire une autre.']],
 [['Le sac','Un jean, deux t-shirts, ton carnet. Dans la poche intérieure, un aller simple pour Miraluz et 40 dollars. Tu entends les clés de maman.']],
 [['Maman','Il te reste combien, une fois le car payé ?'],['Jayley','Quarante.'],['Maman','Et pour revenir ?'],['Jayley','Tu pourrais au moins attendre que je parte avant de me faire revenir.'],['Maman','Elle te tend ses pourboires. Tu lui refermes les doigts dessus.'],['Jayley','Garde ça pour son dossier d’inscription.'],['Maman','Alors appelle ce soir. Même si t’as rien à raconter.']],
 [['Une voix familière','T’as oublié un truc, Parker.'],['Jayley','J’ai rendu les clés hier.'],['La voix','Ta mère finit à cinq heures le jeudi. C’est long, le chemin du retour à pied.'],['Jayley','Tu la laisses en dehors de ça.']],
 [['Sur le seuil',bye[choice]],['Ta sœur','Hé, Jay ! La prochaine photo, c’est toi qui la prends.']]
 ][n];return seq}
