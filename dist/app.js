(()=>{var Wc=Math.max,Xf=Math.min,qf=["Maintiens Garde au moment de l\u2019impact","Esquive quand le signal devient orange","Encha\xEEne deux directs puis un crochet"];function Yf(i=!1){return{training:i,lesson:0,time:0,hp:100,foe:100,energy:100,next:1.9,number:0,combo:0,until:0,slip:0,block:!1,counter:0,hurt:0,recoil:0,notice:"",fade:0,landed:0,avoided:0}}function Ao(i,e){i.notice=e,i.fade=.55}function gs(i,e){if(i.end)return;if(e==="release"){i.block=!1;return}if(e==="guard"){i.block=!0,i.buffer=null;return}if(i.punch&&!i.block&&i.punch.age>=.085){i.buffer=e;return}if(i.punch||i.hurt>0||i.slip>0||i.block)return;if(i.energy<(e==="hook"?21:e==="slip"?15:9)){Ao(i,"Reprends ton souffle");return}if(e==="slip"){i.slip=.46,i.energy-=15;return}let t=e==="hook";i.energy-=t?21:9,i.punch={hook:t,right:i.combo===1&&!t,age:0,contact:t?.24:.13,len:t?.53:.31}}var Xc=i=>!i.end&&i.next-i.time<=.44&&i.next>i.time;function I0(i,e){i.time+=e;for(let n of["slip","counter","hurt","recoil","fade"])i[n]=Wc(0,i[n]-e);i.time>i.until&&(i.combo=0),!i.punch&&!i.slip&&(i.energy=Xf(100,i.energy+e*(i.block?6:23)));let t=i.punch;if(t){if(t.age+=e,!t.hit&&t.age>=t.contact){t.hit=!0;let n=t.hook&&i.combo===2,r=!i.training&&!i.counter&&!n&&i.next-i.time>.8&&i.number%2===1,s=r?1:(n?21:t.hook?12:6)+(i.counter?6:0);i.training||(i.foe=Wc(0,i.foe-s)),r||(i.landed++,i.recoil=.2),Ao(i,r?"Par\xE9":n?"Un-deux-crochet !":i.counter?"Contre !":t.hook?"Crochet":t.right?"Droit":"Jab"),i.combo=t.hook||r?0:i.combo===1?2:1,i.until=i.time+.96,i.counter=0,i.training&&i.lesson===2&&n&&(i.end="Entra\xEEnement r\xE9ussi"),i.foe||(i.end="Victoire par K.-O.")}if(t.age>=t.len&&(i.punch=null,i.buffer)){let n=i.buffer;i.buffer=null,gs(i,n)}}if(!i.end&&i.time>=i.next){let n=i.block&&!i.punch&&i.energy>=5;i.slip>0?(i.avoided++,i.counter=.68,Ao(i,"Esquive \xB7 contre !"),i.training&&i.lesson===1&&i.lesson++):n?(i.avoided++,i.energy-=5,i.counter=.36,Ao(i,"Bloqu\xE9"),i.training&&i.lesson===0&&i.lesson++):(i.training||(i.hp=Wc(0,i.hp-(i.number%3===2?18:13))),i.hurt=.25,i.combo=0,i.punch=null,i.buffer=null,Ao(i,"Touch\xE9"),i.hp||(i.end="D\xE9faite par K.-O.")),i.lastHit=i.time,i.number++,i.next=i.training?i.lesson===2?1/0:i.time+2.35:i.time+[1.42,1.1,1.87,1.25,1.67][i.number%5]}!i.training&&!i.end&&i.time>=45&&(i.end=i.foe===i.hp?"Match nul":i.hp>i.foe?"Victoire aux points":"D\xE9faite aux points")}function jf(i,e){for(;e>0&&!i.end;){let t=Xf(e,.008333333333333333);I0(i,t),e-=t}}function Zf(i,e){if(!(!e.end||e.saved)){if(e.saved=!0,e.training){i.boxLesson=!0;return}i.fights=(i.fights||0)+1,e.end.startsWith("Victoire")&&(i.wins=(i.wins||0)+1)}}var D0=[["Luz","station","La gare ? Suis les valises. Et serre la tienne contre toi."],["Milo","pier","Tu vois le vieux qui p\xEAche au bout du quai ? C\u2019est Tom\xE1s. Demande-lui combien il en a pris, tu vas rire."],["Bea","diner","Chez Bluebird, demande le caf\xE9 avant le sandwich. Sinon il arrive froid."],["Sal","motel","Le Palmera a toujours une chambre de libre. Demande celle qui donne sur la baie."],["Isa","vinyl","In\xE9s cherche du monde. Si elle te demande si tu sais porter un carton, dis oui."],["Nico","gym","Le coach ferme tard. On entend encore la corde claquer depuis le trottoir."],["June","radio","Radio Sol ? Cherche le gros 97.7 sur la fa\xE7ade."],["Sa\xFAl","phone","La cabine marche encore. Faut juste tenir le fil bien droit."],["Mae","market","Si tu cherches Rosa, elle est au march\xE9. Elle va te faire courir, je te pr\xE9viens."],["Enzo","pier","Le quai, c\u2019est le seul coin du quartier o\xF9 je peux finir ma pause tranquille."],["Rita","market","Las Flores, tu le trouves au bruit. Tout le monde se parle en m\xEAme temps."],["Leo","diner","Six dollars au Bluebird, caf\xE9 compris. \xC0 ce prix-l\xE0, je cuisine plus."],["Ada","vinyl","Dis \xE0 In\xE9s que j\u2019attends toujours mon disque. Elle saura lequel."],["Tito","gym","J\u2019ai laiss\xE9 mes gants \xE0 Santa Luz. Si tu passes devant la salle, dis au coach que je reviens."],["Lola","station","Pour voir le lac, prends le car. Je me suis endormie au d\xE9part et r\xE9veill\xE9e \xE0 la derni\xE8re halte."]];function Jf(i,e){let t=null,n=2.25;for(let r of i){let s=Math.hypot(r.g.position.x-e.x,r.g.position.z-e.z);r.g.visible&&s<n&&(t=r,n=s)}return t}function qc(i,e){let[t,n,r]=D0[i.index];return{name:t,id:n,text:e.met&1<<i.index?"On se recroise ! Tu veux que je te remontre le chemin ?":r}}var Kf={motel:"Ra\xFAl",diner:"Dot",vinyl:"In\xE9s"};var N0=0,$f=1,U0=2;var zp=1,vh=2,Vi=3,yi=0,gn=1,Yt=2;var lr=0,Gs=1,Hr=2,Qf=3,ed=4,O0=5,Fr=100,F0=101,z0=102,td=103,nd=104,B0=200,k0=201,V0=202,G0=203,Pu=204,Lu=205,H0=206,W0=207,X0=208,q0=209,Y0=210,j0=211,Z0=212,J0=213,K0=214,$0=0,Q0=1,eg=2,al=3,tg=4,ng=5,ig=6,rg=7,Bp=0,sg=1,og=2,cr=0,ag=1,lg=2,cg=3,ug=4,hg=5,fg=6,id="attached",dg="detached",kp=300,Xs=301,qs=302,Iu=303,Du=304,jl=306,di=1e3,Tn=1001,Ho=1002,Qt=1003,ll=1004;var Oo=1005;var un=1006,yh=1007;var Mi=1008;var ur=1009,pg=1010,mg=1011,Mh=1012,Vp=1013,or=1014,Gi=1015,Wo=1016,Gp=1017,Hp=1018,kr=1020,gg=1021,Cn=1023,xg=1024,_g=1025,Vr=1026,Ys=1027,vg=1028,Wp=1029,yg=1030,Xp=1031,qp=1033,Yc=33776,jc=33777,Zc=33778,Jc=33779,rd=35840,sd=35841,od=35842,ad=35843,Yp=36196,ld=37492,cd=37496,ud=37808,hd=37809,fd=37810,dd=37811,pd=37812,md=37813,gd=37814,xd=37815,_d=37816,vd=37817,yd=37818,Md=37819,bd=37820,Sd=37821,Kc=36492,Td=36494,Ad=36495,Mg=36283,wd=36284,Ed=36285,Rd=36286,bg=2200,Sg=2201,Tg=2202,js=2300,Wr=2301,$c=2302,zs=2400,Bs=2401,cl=2402,bh=2500,Ag=2501,jp=0,Zl=1,oa=2,Zp=3e3,Gr=3001,wg=3200,Eg=3201,Jp=0,Rg=1,Kn="",At="srgb",tn="srgb-linear",Sh="display-p3",Jl="display-p3-linear",ul="linear",Ot="srgb",hl="rec709",fl="p3";var xs=7680;var Cd=519,Cg=512,Pg=513,Lg=514,Kp=515,Ig=516,Dg=517,Ng=518,Ug=519,Nu=35044;var Pd="300 es",Uu=1035,Hi=2e3,dl=2001,Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ld=1234567,Fo=Math.PI/180,Zs=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function en(i,e,t){return Math.max(e,Math.min(t,i))}function Th(i,e){return(i%e+e)%e}function Og(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Fg(i,e,t){return i!==e?(t-i)/(e-i):0}function zo(i,e,t){return(1-t)*i+t*e}function zg(i,e,t,n){return zo(i,e,1-Math.exp(-t*n))}function Bg(i,e=1){return e-Math.abs(Th(i,e*2)-e)}function kg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Hg(i,e){return i+Math.random()*(e-i)}function Wg(i){return i*(.5-Math.random())}function Xg(i){i!==void 0&&(Ld=i);let e=Ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qg(i){return i*Fo}function Yg(i){return i*Zs}function Ou(i){return(i&i-1)===0&&i!==0}function jg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zg(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $p={DEG2RAD:Fo,RAD2DEG:Zs,generateUUID:fi,clamp:en,euclideanModulo:Th,mapLinear:Og,inverseLerp:Fg,lerp:zo,damp:zg,pingpong:Bg,smoothstep:kg,smootherstep:Vg,randInt:Gg,randFloat:Hg,randFloatSpread:Wg,seededRandom:Xg,degToRad:qg,radToDeg:Yg,isPowerOfTwo:Ou,ceilPowerOfTwo:jg,floorPowerOfTwo:pl,setQuaternionFromProperEuler:Zg,normalize:Rt,denormalize:vi},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=r[0],p=r[3],m=r[6],M=r[1],v=r[4],S=r[7],T=r[2],w=r[5],R=r[8];return s[0]=o*x+a*M+l*T,s[3]=o*p+a*v+l*w,s[6]=o*m+a*S+l*R,s[1]=c*x+u*M+h*T,s[4]=c*p+u*v+h*w,s[7]=c*m+u*S+h*R,s[2]=f*x+d*M+g*T,s[5]=f*p+d*v+g*w,s[8]=f*m+d*S+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new mt;function Qp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jg(){let i=Xo("canvas");return i.style.display="block",i}var Id={};function Bo(i){i in Id||(Id[i]=!0,console.warn(i))}var Dd=new mt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Nd=new mt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ca={[tn]:{transfer:ul,primaries:hl,toReference:i=>i,fromReference:i=>i},[At]:{transfer:Ot,primaries:hl,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Jl]:{transfer:ul,primaries:fl,toReference:i=>i.applyMatrix3(Nd),fromReference:i=>i.applyMatrix3(Dd)},[Sh]:{transfer:Ot,primaries:fl,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Nd),fromReference:i=>i.applyMatrix3(Dd).convertLinearToSRGB()}},Kg=new Set([tn,Jl]),bt={enabled:!0,_workingColorSpace:tn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Kg.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ca[e].toReference,r=Ca[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ca[i].primaries},getTransfer:function(i){return i===Kn?ul:Ca[i].transfer}};function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eu(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,ml=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_s===void 0&&(_s=Xo("canvas")),_s.width=e.width,_s.height=e.height;let n=_s.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_s}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Hs(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hs(t[n]/255)*255):t[n]=Hs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$g=0,gl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=fi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(tu(r[o].image)):s.push(tu(r[o]))}else s=tu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function tu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qg=0,hn=class i extends Wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,r=Tn,s=un,o=Mi,a=Cn,l=ur,c=i.DEFAULT_ANISOTROPY,u=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=fi(),this.name="",this.source=new gl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Bo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Gr?At:Kn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Bo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===At?Gr:Zp}set encoding(e){Bo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Gr?At:Kn}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=kp;hn.DEFAULT_ANISOTROPY=1;var It=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,S=(d+1)/2,T=(m+1)/2,w=(u+f)/4,R=(h+x)/4,A=(g+p)/4;return v>S&&v>T?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=w/n,s=R/n):S>T?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=w/r,s=A/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=R/s,r=A/s),this.set(n,r,s,t),this}let M=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fu=class extends Wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Bo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Gr?At:Kn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new hn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new gl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xl=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zu=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let p=1-a,m=l*f+c*d+u*g+h*x,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let T=Math.sqrt(v),w=Math.atan2(T,m*M);p=Math.sin(p*w)/T,a=Math.sin(a*w)/T}let S=a*M;if(l=l*p+f*S,c=c*p+d*S,u=u*p+g*S,h=h*p+x*S,p===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new G,Ud=new Kt,$n=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(s,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),La.subVectors(this.max,wo),vs.subVectors(e.a,wo),ys.subVectors(e.b,wo),Ms.subVectors(e.c,wo),tr.subVectors(ys,vs),nr.subVectors(Ms,ys),Ir.subVectors(vs,Ms);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-Ir.z,Ir.y,tr.z,0,-tr.x,nr.z,0,-nr.x,Ir.z,0,-Ir.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-Ir.y,Ir.x,0];return!iu(t,vs,ys,Ms,La)||(t=[1,0,0,0,1,0,0,0,1],!iu(t,vs,ys,Ms,La))?!1:(Ia.crossVectors(tr,nr),t=[Ia.x,Ia.y,Ia.z],iu(t,vs,ys,Ms,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ui=[new G,new G,new G,new G,new G,new G,new G,new G],li=new G,Pa=new $n,vs=new G,ys=new G,Ms=new G,tr=new G,nr=new G,Ir=new G,wo=new G,La=new G,Ia=new G,Dr=new G;function iu(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Dr.fromArray(i,s);let a=r.x*Math.abs(Dr.x)+r.y*Math.abs(Dr.y)+r.z*Math.abs(Dr.z),l=e.dot(Dr),c=t.dot(Dr),u=n.dot(Dr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var e1=new $n,Eo=new G,ru=new G,Hn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):e1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Eo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(ru)),this.expandByPoint(Eo.copy(e.center).sub(ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new G,su=new G,Da=new G,ir=new G,ou=new G,Na=new G,au=new G,Xr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){su.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),ir.copy(this.origin).sub(su);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=ir.dot(this.direction),l=-ir.dot(Da),c=ir.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(su).addScaledVector(Da,f),d}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),r=Oi.dot(Oi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,r,s){ou.subVectors(t,e),Na.subVectors(n,e),au.crossVectors(ou,Na);let o=this.direction.dot(au),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ir.subVectors(this.origin,e);let l=a*this.direction.dot(Na.crossVectors(ir,Na));if(l<0)return null;let c=a*this.direction.dot(ou.cross(ir));if(c<0||l+c>o)return null;let u=-a*ir.dot(au);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,p)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/bs.setFromMatrixColumn(e,0).length(),s=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t1,e,n1)}lookAt(e,t,n){let r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),rr.crossVectors(n,Vn),rr.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),rr.crossVectors(n,Vn)),rr.normalize(),Ua.crossVectors(Vn,rr),r[0]=rr.x,r[4]=Ua.x,r[8]=Vn.x,r[1]=rr.y,r[5]=Ua.y,r[9]=Vn.y,r[2]=rr.z,r[6]=Ua.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],M=n[3],v=n[7],S=n[11],T=n[15],w=r[0],R=r[4],A=r[8],y=r[12],b=r[1],I=r[5],O=r[9],F=r[13],D=r[2],U=r[6],N=r[10],L=r[14],z=r[3],H=r[7],X=r[11],k=r[15];return s[0]=o*w+a*b+l*D+c*z,s[4]=o*R+a*I+l*U+c*H,s[8]=o*A+a*O+l*N+c*X,s[12]=o*y+a*F+l*L+c*k,s[1]=u*w+h*b+f*D+d*z,s[5]=u*R+h*I+f*U+d*H,s[9]=u*A+h*O+f*N+d*X,s[13]=u*y+h*F+f*L+d*k,s[2]=g*w+x*b+p*D+m*z,s[6]=g*R+x*I+p*U+m*H,s[10]=g*A+x*O+p*N+m*X,s[14]=g*y+x*F+p*L+m*k,s[3]=M*w+v*b+S*D+T*z,s[7]=M*R+v*I+S*U+T*H,s[11]=M*A+v*O+S*N+T*X,s[15]=M*y+v*F+S*L+T*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*d-n*l*d)+x*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+p*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+m*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],M=h*p*c-x*f*c+x*l*d-a*p*d-h*l*m+a*f*m,v=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,S=u*x*c-g*h*c+g*a*d-o*x*d-u*a*m+o*h*m,T=g*h*l-u*x*l-g*a*f+o*x*f+u*a*p-o*h*p,w=t*M+n*v+r*S+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=M*R,e[1]=(x*f*s-h*p*s-x*r*d+n*p*d+h*r*m-n*f*m)*R,e[2]=(a*p*s-x*l*s+x*r*c-n*p*c-a*r*m+n*l*m)*R,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*d-n*l*d)*R,e[4]=v*R,e[5]=(u*p*s-g*f*s+g*r*d-t*p*d-u*r*m+t*f*m)*R,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*R,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*R,e[8]=S*R,e[9]=(g*h*s-u*x*s-g*n*d+t*x*d+u*n*m-t*h*m)*R,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*m+t*a*m)*R,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*R,e[12]=T*R,e[13]=(u*x*r-g*h*r+g*n*f-t*x*f-u*n*p+t*h*p)*R,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*p-t*a*p)*R,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,x=o*u,p=o*h,m=a*h,M=l*c,v=l*u,S=l*h,T=n.x,w=n.y,R=n.z;return r[0]=(1-(x+m))*T,r[1]=(d+S)*T,r[2]=(g-v)*T,r[3]=0,r[4]=(d-S)*w,r[5]=(1-(f+m))*w,r[6]=(p+M)*w,r[7]=0,r[8]=(g+v)*R,r[9]=(p-M)*R,r[10]=(1-(f+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=bs.set(r[0],r[1],r[2]).length(),o=bs.set(r[4],r[5],r[6]).length(),a=bs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ci.copy(this);let c=1/s,u=1/o,h=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Hi){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,g;if(a===Hi)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===dl)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Hi){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*c,d=(n+r)*u,g,x;if(a===Hi)g=(o+s)*h,x=-2*h;else if(a===dl)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new G,ci=new Je,t1=new G(0,0,0),n1=new G(1,1,1),rr=new G,Ua=new G,Vn=new G,Od=new Je,Fd=new Kt,hr=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Od,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hr.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i1=0,zd=new G,Ss=new Kt,Fi=new Je,Oa=new G,Ro=new G,r1=new G,s1=new Kt,Bd=new G(1,0,0),kd=new G(0,1,0),Vd=new G(0,0,1),o1={type:"added"},a1={type:"removed"},Ft=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new hr,n=new Kt,r=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new mt}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(Vd,e)}translateOnAxis(e,t){return zd.copy(e).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(Vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Ro,Oa,this.up):Fi.lookAt(Oa,Ro,this.up),this.quaternion.setFromRotationMatrix(Fi),r&&(Fi.extractRotation(r.matrixWorld),Ss.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(o1)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a1)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,r1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,s1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Ft.DEFAULT_UP=new G(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new G,zi=new G,lu=new G,Bi=new G,Ts=new G,As=new G,Gd=new G,cu=new G,uu=new G,hu=new G,Fa=!1,Br=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ui.subVectors(e,t),r.cross(ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ui.subVectors(r,t),zi.subVectors(n,t),lu.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(zi),l=ui.dot(lu),c=zi.dot(zi),u=zi.dot(lu),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getUV(e,t,n,r,s,o,a,l){return Fa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Fa=!0),this.getInterpolation(e,t,n,r,s,o,a,l)}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static isFrontFacing(e,t,n,r){return ui.subVectors(n,t),zi.subVectors(e,t),ui.cross(zi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ui.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return Fa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Fa=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ts.subVectors(r,n),As.subVectors(s,n),cu.subVectors(e,n);let l=Ts.dot(cu),c=As.dot(cu);if(l<=0&&c<=0)return t.copy(n);uu.subVectors(e,r);let u=Ts.dot(uu),h=As.dot(uu);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ts,o);hu.subVectors(e,s);let d=Ts.dot(hu),g=As.dot(hu);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(As,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return Gd.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(Gd,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(Ts,o).addScaledVector(As,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},za={h:0,s:0,l:0};function fu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=bt.workingColorSpace){if(e=Th(e,1),t=en(t,0,1),n=en(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=fu(o,s,e+1/3),this.g=fu(o,s,e),this.b=fu(o,s,e-1/3)}return bt.toWorkingColorSpace(this,r),this}setStyle(e,t=At){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=em[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=eu(e.r),this.g=eu(e.g),this.b=eu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return bt.fromWorkingColorSpace(mn.copy(this),e),Math.round(en(mn.r*255,0,255))*65536+Math.round(en(mn.g*255,0,255))*256+Math.round(en(mn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.fromWorkingColorSpace(mn.copy(this),t);let n=mn.r,r=mn.g,s=mn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=At){bt.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,r=mn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+t,sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sr),e.getHSL(za);let n=zo(sr.h,za.h,t),r=zo(sr.s,za.s,t),s=zo(sr.l,za.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new We;We.NAMES=em;var l1=0,Pn=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Gs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Lu,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pu&&(n.blendSrc=this.blendSrc),this.blendDst!==Lu&&(n.blendDst=this.blendDst),this.blendEquation!==Fr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==al&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},St=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new G,Ba=new Le,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),r=Rt(r,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nu&&(e.usage=this.usage),e}};var _l=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vl=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}};var c1=0,Jn=new Je,du=new Ft,ws=new G,Gn=new $n,Co=new $n,on=new G,Et=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qp(e)?vl:_l)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new et(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Gn.min,Co.min),Gn.expandByPoint(on),on.addVectors(Gn.max,Co.max),Gn.expandByPoint(on)):(Gn.expandByPoint(Co.min),Gn.expandByPoint(Co.max))}Gn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)on.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(on));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(e,c),on.add(ws)),r=Math.max(r,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let b=0;b<a;b++)c[b]=new G,u[b]=new G;let h=new G,f=new G,d=new G,g=new Le,x=new Le,p=new Le,m=new G,M=new G;function v(b,I,O){h.fromArray(r,b*3),f.fromArray(r,I*3),d.fromArray(r,O*3),g.fromArray(o,b*2),x.fromArray(o,I*2),p.fromArray(o,O*2),f.sub(h),d.sub(h),x.sub(g),p.sub(g);let F=1/(x.x*p.y-p.x*x.y);isFinite(F)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-x.y).multiplyScalar(F),M.copy(d).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(F),c[b].add(m),c[I].add(m),c[O].add(m),u[b].add(M),u[I].add(M),u[O].add(M))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let b=0,I=S.length;b<I;++b){let O=S[b],F=O.start,D=O.count;for(let U=F,N=F+D;U<N;U+=3)v(n[U+0],n[U+1],n[U+2])}let T=new G,w=new G,R=new G,A=new G;function y(b){R.fromArray(s,b*3),A.copy(R);let I=c[b];T.copy(I),T.sub(R.multiplyScalar(R.dot(I))).normalize(),w.crossVectors(A,I);let F=w.dot(u[b])<0?-1:1;l[b*4]=T.x,l[b*4+1]=T.y,l[b*4+2]=T.z,l[b*4+3]=F}for(let b=0,I=S.length;b<I;++b){let O=S[b],F=O.start,D=O.count;for(let U=F,N=F+D;U<N;U+=3)y(n[U+0]),y(n[U+1]),y(n[U+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new G,s=new G,o=new G,a=new G,l=new G,c=new G,u=new G,h=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Ht(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hd=new Je,Nr=new Xr,ka=new Hn,Wd=new G,Es=new G,Rs=new G,Cs=new G,pu=new G,Va=new G,Ga=new Le,Ha=new Le,Wa=new Le,Xd=new G,qd=new G,Yd=new G,Xa=new G,qa=new G,at=class extends Ft{constructor(e=new Et,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Va.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(pu.fromBufferAttribute(h,e),o?Va.addScaledVector(pu,u):Va.addScaledVector(pu.sub(t),u))}t.add(Va)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),Nr.copy(e.ray).recast(e.near),!(ka.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(ka,Wd)===null||Nr.origin.distanceToSquared(Wd)>(e.far-e.near)**2))&&(Hd.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&Nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=M,T=v;S<T;S+=3){let w=a.getX(S),R=a.getX(S+1),A=a.getX(S+2);r=Ya(this,m,e,n,c,u,h,w,R,A),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=a.getX(p),v=a.getX(p+1),S=a.getX(p+2);r=Ya(this,o,e,n,c,u,h,M,v,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=M,T=v;S<T;S+=3){let w=S,R=S+1,A=S+2;r=Ya(this,m,e,n,c,u,h,w,R,A),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=p,v=p+1,S=p+2;r=Ya(this,o,e,n,c,u,h,M,v,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function u1(i,e,t,n,r,s,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===yi,a),l===null)return null;qa.copy(a),qa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:i}}function Ya(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Es),i.getVertexPosition(l,Rs),i.getVertexPosition(c,Cs);let u=u1(i,e,t,n,Es,Rs,Cs,Xa);if(u){r&&(Ga.fromBufferAttribute(r,a),Ha.fromBufferAttribute(r,l),Wa.fromBufferAttribute(r,c),u.uv=Br.getInterpolation(Xa,Es,Rs,Cs,Ga,Ha,Wa,new Le)),s&&(Ga.fromBufferAttribute(s,a),Ha.fromBufferAttribute(s,l),Wa.fromBufferAttribute(s,c),u.uv1=Br.getInterpolation(Xa,Es,Rs,Cs,Ga,Ha,Wa,new Le),u.uv2=u.uv1),o&&(Xd.fromBufferAttribute(o,a),qd.fromBufferAttribute(o,l),Yd.fromBufferAttribute(o,c),u.normal=Br.getInterpolation(Xa,Es,Rs,Cs,Xd,qd,Yd,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new G,materialIndex:0};Br.getNormal(Es,Rs,Cs,h.normal),u.face=h}return u}var kt=class i extends Et{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(h,2));function g(x,p,m,M,v,S,T,w,R,A,y){let b=S/R,I=T/A,O=S/2,F=T/2,D=w/2,U=R+1,N=A+1,L=0,z=0,H=new G;for(let X=0;X<N;X++){let k=X*I-F;for(let K=0;K<U;K++){let Y=K*b-O;H[x]=Y*M,H[p]=k*v,H[m]=D,c.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[m]=w>0?1:-1,u.push(H.x,H.y,H.z),h.push(K/R),h.push(1-X/A),L+=1}}for(let X=0;X<A;X++)for(let k=0;k<R;k++){let K=f+k+U*X,Y=f+k+U*(X+1),Q=f+(k+1)+U*(X+1),re=f+(k+1)+U*X;l.push(K,Y,re),l.push(Y,Q,re),z+=6}a.addGroup(d,z,y),d+=z,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=Js(i[t]);for(let r in n)e[r]=n[r]}return e}function h1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tm(i){return i.getRenderTarget()===null?i.outputColorSpace:bt.workingColorSpace}var f1={clone:Js,merge:Sn},d1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d1,this.fragmentShader=p1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=h1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},yl=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gt=class extends yl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=-90,Ls=1,Bu=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gt(Ps,Ls,e,t);r.layers=this.layers,this.add(r);let s=new Gt(Ps,Ls,e,t);s.layers=this.layers,this.add(s);let o=new Gt(Ps,Ls,e,t);o.layers=this.layers,this.add(o);let a=new Gt(Ps,Ls,e,t);a.layers=this.layers,this.add(a);let l=new Gt(Ps,Ls,e,t);l.layers=this.layers,this.add(l);let c=new Gt(Ps,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dl)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ml=class extends hn{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Xs,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ku=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Bo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Gr?At:Kn),this.texture=new Ml(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new kt(5,5,5),s=new Wn({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:lr});s.uniforms.tEquirect.value=t;let o=new at(r,s),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=un),new Bu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},mu=new G,m1=new G,g1=new mt,hi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mu.subVectors(n,t).cross(m1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||g1.getNormalMatrix(e),r=this.coplanarPoint(mu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ur=new Hn,ja=new G,Yo=class{constructor(e=new hi,t=new hi,n=new hi,r=new hi,s=new hi,o=new hi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],x=r[10],p=r[11],m=r[12],M=r[13],v=r[14],S=r[15];if(n[0].setComponents(l-s,f-c,p-d,S-m).normalize(),n[1].setComponents(l+s,f+c,p+d,S+m).normalize(),n[2].setComponents(l+o,f+u,p+g,S+M).normalize(),n[3].setComponents(l-o,f-u,p-g,S-M).normalize(),n[4].setComponents(l-a,f-h,p-x,S-v).normalize(),t===Hi)n[5].setComponents(l+a,f+h,p+x,S+v).normalize();else if(t===dl)n[5].setComponents(a,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){return Ur.center.set(0,0,0),Ur.radius=.7071067811865476,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ja.x=r.normal.x>0?e.max.x:e.min.x,ja.y=r.normal.y>0?e.max.y:e.min.y,ja.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nm(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function x1(i,e){let t=e.isWebGL2,n=new WeakMap;function r(c,u){let h=c.array,f=c.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,h,f),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function s(c,u,h){let f=u.array,d=u._updateRange,g=u.updateRanges;if(i.bindBuffer(h,c),d.count===-1&&g.length===0&&i.bufferSubData(h,0,f),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);if(h===void 0)n.set(c,r(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}var jt=class i extends Et{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let M=m*f-o;for(let v=0;v<c;v++){let S=v*h-s;g.push(S,-M,0),x.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let v=M+c*m,S=M+c*(m+1),T=M+1+c*(m+1),w=M+1+c*m;d.push(v,S,w),d.push(S,T,w)}this.setIndex(d),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},_1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b1=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,S1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,A1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w1=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,E1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,R1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,L1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,I1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,k1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,V1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,G1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,H1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,W1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z1=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,J1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ox=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,hx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_x=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Tx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Rx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,n_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,f_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,T_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,A_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,w_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,L_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,I_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,O_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,z_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,B_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,G_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,q_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Z_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,J_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:_1,alphahash_pars_fragment:v1,alphamap_fragment:y1,alphamap_pars_fragment:M1,alphatest_fragment:b1,alphatest_pars_fragment:S1,aomap_fragment:T1,aomap_pars_fragment:A1,batching_pars_vertex:w1,batching_vertex:E1,begin_vertex:R1,beginnormal_vertex:C1,bsdfs:P1,iridescence_fragment:L1,bumpmap_pars_fragment:I1,clipping_planes_fragment:D1,clipping_planes_pars_fragment:N1,clipping_planes_pars_vertex:U1,clipping_planes_vertex:O1,color_fragment:F1,color_pars_fragment:z1,color_pars_vertex:B1,color_vertex:k1,common:V1,cube_uv_reflection_fragment:G1,defaultnormal_vertex:H1,displacementmap_pars_vertex:W1,displacementmap_vertex:X1,emissivemap_fragment:q1,emissivemap_pars_fragment:Y1,colorspace_fragment:j1,colorspace_pars_fragment:Z1,envmap_fragment:J1,envmap_common_pars_fragment:K1,envmap_pars_fragment:$1,envmap_pars_vertex:Q1,envmap_physical_pars_fragment:hx,envmap_vertex:ex,fog_vertex:tx,fog_pars_vertex:nx,fog_fragment:ix,fog_pars_fragment:rx,gradientmap_pars_fragment:sx,lightmap_fragment:ox,lightmap_pars_fragment:ax,lights_lambert_fragment:lx,lights_lambert_pars_fragment:cx,lights_pars_begin:ux,lights_toon_fragment:fx,lights_toon_pars_fragment:dx,lights_phong_fragment:px,lights_phong_pars_fragment:mx,lights_physical_fragment:gx,lights_physical_pars_fragment:xx,lights_fragment_begin:_x,lights_fragment_maps:vx,lights_fragment_end:yx,logdepthbuf_fragment:Mx,logdepthbuf_pars_fragment:bx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:Tx,map_fragment:Ax,map_pars_fragment:wx,map_particle_fragment:Ex,map_particle_pars_fragment:Rx,metalnessmap_fragment:Cx,metalnessmap_pars_fragment:Px,morphcolor_vertex:Lx,morphnormal_vertex:Ix,morphtarget_pars_vertex:Dx,morphtarget_vertex:Nx,normal_fragment_begin:Ux,normal_fragment_maps:Ox,normal_pars_fragment:Fx,normal_pars_vertex:zx,normal_vertex:Bx,normalmap_pars_fragment:kx,clearcoat_normal_fragment_begin:Vx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Wx,opaque_fragment:Xx,packing:qx,premultiplied_alpha_fragment:Yx,project_vertex:jx,dithering_fragment:Zx,dithering_pars_fragment:Jx,roughnessmap_fragment:Kx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:Qx,shadowmap_pars_vertex:e_,shadowmap_vertex:t_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:r_,skinning_vertex:s_,skinnormal_vertex:o_,specularmap_fragment:a_,specularmap_pars_fragment:l_,tonemapping_fragment:c_,tonemapping_pars_fragment:u_,transmission_fragment:h_,transmission_pars_fragment:f_,uv_pars_fragment:d_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:x_,background_frag:__,backgroundCube_vert:v_,backgroundCube_frag:y_,cube_vert:M_,cube_frag:b_,depth_vert:S_,depth_frag:T_,distanceRGBA_vert:A_,distanceRGBA_frag:w_,equirect_vert:E_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:P_,meshbasic_vert:L_,meshbasic_frag:I_,meshlambert_vert:D_,meshlambert_frag:N_,meshmatcap_vert:U_,meshmatcap_frag:O_,meshnormal_vert:F_,meshnormal_frag:z_,meshphong_vert:B_,meshphong_frag:k_,meshphysical_vert:V_,meshphysical_frag:G_,meshtoon_vert:H_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:j_,sprite_vert:Z_,sprite_frag:J_},Pe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},_i={basic:{uniforms:Sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Sn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Sn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Sn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Sn([Pe.points,Pe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Sn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Sn([Pe.common,Pe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Sn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Sn([Pe.sprite,Pe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:Sn([Pe.common,Pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:Sn([Pe.lights,Pe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};_i.physical={uniforms:Sn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Za={r:0,b:0,g:0};function K_(i,e,t,n,r,s,o){let a=new We(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(p,m){let M=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===jl)?(u===void 0&&(u=new at(new kt(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Js(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=bt.getTransfer(v.colorSpace)!==Ot,(h!==v||f!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new at(new jt(2,2),new Wn({name:"BackgroundMaterial",uniforms:Js(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=bt.getTransfer(v.colorSpace)!==Ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,m){p.getRGB(Za,tm(i)),n.buffers.color.setClear(Za.r,Za.g,Za.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:g}}function $_(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=p(null),c=l,u=!1;function h(D,U,N,L,z){let H=!1;if(o){let X=x(L,N,U);c!==X&&(c=X,d(c.object)),H=m(D,L,N,z),H&&M(D,L,N,z)}else{let X=U.wireframe===!0;(c.geometry!==L.id||c.program!==N.id||c.wireframe!==X)&&(c.geometry=L.id,c.program=N.id,c.wireframe=X,H=!0)}z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(H||u)&&(u=!1,A(D,U,N,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function f(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function d(D){return n.isWebGL2?i.bindVertexArray(D):s.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?i.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function x(D,U,N){let L=N.wireframe===!0,z=a[D.id];z===void 0&&(z={},a[D.id]=z);let H=z[U.id];H===void 0&&(H={},z[U.id]=H);let X=H[L];return X===void 0&&(X=p(f()),H[L]=X),X}function p(D){let U=[],N=[],L=[];for(let z=0;z<r;z++)U[z]=0,N[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:L,object:D,attributes:{},index:null}}function m(D,U,N,L){let z=c.attributes,H=U.attributes,X=0,k=N.getAttributes();for(let K in k)if(k[K].location>=0){let Q=z[K],re=H[K];if(re===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),Q===void 0||Q.attribute!==re||re&&Q.data!==re.data)return!0;X++}return c.attributesNum!==X||c.index!==L}function M(D,U,N,L){let z={},H=U.attributes,X=0,k=N.getAttributes();for(let K in k)if(k[K].location>=0){let Q=H[K];Q===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));let re={};re.attribute=Q,Q&&Q.data&&(re.data=Q.data),z[K]=re,X++}c.attributes=z,c.attributesNum=X,c.index=L}function v(){let D=c.newAttributes;for(let U=0,N=D.length;U<N;U++)D[U]=0}function S(D){T(D,0)}function T(D,U){let N=c.newAttributes,L=c.enabledAttributes,z=c.attributeDivisors;N[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),z[D]!==U&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,U),z[D]=U)}function w(){let D=c.newAttributes,U=c.enabledAttributes;for(let N=0,L=U.length;N<L;N++)U[N]!==D[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function R(D,U,N,L,z,H,X){X===!0?i.vertexAttribIPointer(D,U,N,z,H):i.vertexAttribPointer(D,U,N,L,z,H)}function A(D,U,N,L){if(n.isWebGL2===!1&&(D.isInstancedMesh||L.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let z=L.attributes,H=N.getAttributes(),X=U.defaultAttributeValues;for(let k in H){let K=H[k];if(K.location>=0){let Y=z[k];if(Y===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let Q=Y.normalized,re=Y.itemSize,j=t.get(Y);if(j===void 0)continue;let ie=j.buffer,he=j.type,ce=j.bytesPerElement,we=n.isWebGL2===!0&&(he===i.INT||he===i.UNSIGNED_INT||Y.gpuType===Vp);if(Y.isInterleavedBufferAttribute){let Fe=Y.data,te=Fe.stride,be=Y.offset;if(Fe.isInstancedInterleavedBuffer){for(let le=0;le<K.locationSize;le++)T(K.location+le,Fe.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let le=0;le<K.locationSize;le++)S(K.location+le);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let le=0;le<K.locationSize;le++)R(K.location+le,re/K.locationSize,he,Q,te*ce,(be+re/K.locationSize*le)*ce,we)}else{if(Y.isInstancedBufferAttribute){for(let Fe=0;Fe<K.locationSize;Fe++)T(K.location+Fe,Y.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Fe=0;Fe<K.locationSize;Fe++)S(K.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Fe=0;Fe<K.locationSize;Fe++)R(K.location+Fe,re/K.locationSize,he,Q,re*ce,re/K.locationSize*Fe*ce,we)}}else if(X!==void 0){let Q=X[k];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(K.location,Q);break;case 3:i.vertexAttrib3fv(K.location,Q);break;case 4:i.vertexAttrib4fv(K.location,Q);break;default:i.vertexAttrib1fv(K.location,Q)}}}}w()}function y(){O();for(let D in a){let U=a[D];for(let N in U){let L=U[N];for(let z in L)g(L[z].object),delete L[z];delete U[N]}delete a[D]}}function b(D){if(a[D.id]===void 0)return;let U=a[D.id];for(let N in U){let L=U[N];for(let z in L)g(L[z].object),delete L[z];delete U[N]}delete a[D.id]}function I(D){for(let U in a){let N=a[U];if(N[D.id]===void 0)continue;let L=N[D.id];for(let z in L)g(L[z].object),delete L[z];delete N[D.id]}}function O(){F(),u=!0,c!==l&&(c=l,d(c.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:O,resetDefaultState:F,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:S,disableUnusedAttributes:w}}function Q_(i,e,t,n){let r=n.isWebGL2,s;function o(u){s=u}function a(u,h){i.drawArrays(s,u,h),t.update(h,s,1)}function l(u,h,f){if(f===0)return;let d,g;if(r)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](s,u,h,f),t.update(h,s,f)}function c(u,h,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(u[g],h[g]);else{d.multiDrawArraysWEBGL(s,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x];t.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function ev(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,S=o||e.has("OES_texture_float"),T=v&&S,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:v,floatFragmentTextures:S,floatVertexTextures:T,maxSamples:w}}function tv(i){let e=this,t=null,n=0,r=!1,s=!1,o=new hi,a=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let M=s?0:n,v=M*4,S=m.clippingState||null;l.value=S,S=u(g,f,v,d);for(let T=0;T!==v;++T)S[T]=t[T];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,S=d;v!==x;++v,S+=4)o.copy(h[v]).applyMatrix4(M,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function nv(i){let e=new WeakMap;function t(o,a){return a===Iu?o.mapping=Xs:a===Du&&(o.mapping=qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Iu||a===Du)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ku(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var fr=class extends yl{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ks=4,jd=[.125,.215,.35,.446,.526,.582],zr=20,gu=new fr,Zd=new We,xu=null,_u=0,vu=0,Or=(1+Math.sqrt(5))/2,Is=1/Or,Jd=[new G(1,1,1),new G(-1,1,1),new G(1,1,-1),new G(-1,1,-1),new G(0,Or,Is),new G(0,Or,-Is),new G(Is,0,Or),new G(-Is,0,Or),new G(Or,Is,0),new G(-Or,Is,0)],bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){xu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xu,_u,vu),e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Wo,format:Cn,colorSpace:tn,depthBuffer:!1},r=Kd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(s)),this._blurMaterial=rv(s,e,t)}return r}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,gu)}_sceneToCubeUV(e,t,n,r){let a=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Zd),u.toneMapping=cr,u.autoClear=!1;let d=new St({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new at(new kt,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(Zd),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;Ja(r,M*v,m>2?v:0,v,v),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Xs||e.mapping===qs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$d());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new at(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Ja(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,gu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Jd[(r-1)%Jd.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new at(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*zr-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):zr;p>zr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zr}`);let m=[],M=0;for(let R=0;R<zr;++R){let A=R/x,y=Math.exp(-A*A/2);m.push(y),R===0?M+=y:R<p&&(M+=2*y)}for(let R=0;R<m.length;R++)m[R]=m[R]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let S=this._sizeLods[r],T=3*S*(r>v-ks?r-v+ks:0),w=4*(this._cubeSize-S);Ja(t,T,w,3*S,2*S),l.setRenderTarget(t),l.render(h,gu)}};function iv(i){let e=[],t=[],n=[],r=i,s=i-ks+1+jd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-ks?l=jd[o-i+ks-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*d),v=new Float32Array(p*g*d),S=new Float32Array(m*g*d);for(let w=0;w<d;w++){let R=w%3*2/3-1,A=w>2?0:-1,y=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];M.set(y,x*g*w),v.set(f,p*g*w);let b=[w,w,w,w,w,w];S.set(b,m*g*w)}let T=new Et;T.setAttribute("position",new Ht(M,x)),T.setAttribute("uv",new Ht(v,p)),T.setAttribute("faceIndex",new Ht(S,m)),e.push(T),r>ks&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kd(i,e,t){let n=new pi(i,e,t);return n.texture.mapping=jl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ja(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function rv(i,e,t){let n=new Float32Array(zr),r=new G(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function $d(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function Qd(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function Ah(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Iu||l===Du,u=l===Xs||l===qs;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new bl(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&r(h)){t===null&&(t=new bl(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",s),f.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ov(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function av(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let v=0,S=M.length;v<S;v+=3){let T=M[v+0],w=M[v+1],R=M[v+2];f.push(T,w,w,R,R,T)}}else if(g!==void 0){let M=g.array;x=g.version;for(let v=0,S=M.length/3-1;v<S;v+=3){let T=v+0,w=v+1,R=v+2;f.push(T,w,w,R,R,T)}}else return;let p=new(Qp(f)?vl:_l)(f,1);p.version=x;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function lv(i,e,t,n){let r=n.isWebGL2,s;function o(d){s=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function u(d,g){i.drawElements(s,g,a,d*l),t.update(g,s,1)}function h(d,g,x){if(x===0)return;let p,m;if(r)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](s,g,a,d*l,x),t.update(g,s,x)}function f(d,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(s,g,0,a,d,0,x);let m=0;for(let M=0;M<x;M++)m+=g[M];t.update(m,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function cv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function uv(i,e){return i[0]-e[0]}function hv(i,e){return Math.abs(e[1])-Math.abs(i[1])}function fv(i,e,t){let n={},r=new Float32Array(8),s=new WeakMap,o=new It,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=d!==void 0?d.length:0,x=s.get(u);if(x===void 0||x.count!==g){let D=function(){O.dispose(),s.delete(u),u.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let M=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,T=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],A=0;M===!0&&(A=1),v===!0&&(A=2),S===!0&&(A=3);let y=u.attributes.position.count*A,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let I=new Float32Array(y*b*4*g),O=new xl(I,y,b,g);O.type=Gi,O.needsUpdate=!0;let F=A*4;for(let U=0;U<g;U++){let N=T[U],L=w[U],z=R[U],H=y*b*4*U;for(let X=0;X<N.count;X++){let k=X*F;M===!0&&(o.fromBufferAttribute(N,X),I[H+k+0]=o.x,I[H+k+1]=o.y,I[H+k+2]=o.z,I[H+k+3]=0),v===!0&&(o.fromBufferAttribute(L,X),I[H+k+4]=o.x,I[H+k+5]=o.y,I[H+k+6]=o.z,I[H+k+7]=0),S===!0&&(o.fromBufferAttribute(z,X),I[H+k+8]=o.x,I[H+k+9]=o.y,I[H+k+10]=o.z,I[H+k+11]=z.itemSize===4?o.w:1)}}x={count:g,texture:O,size:new Le(y,b)},s.set(u,x),u.addEventListener("dispose",D)}let p=0;for(let M=0;M<f.length;M++)p+=f[M];let m=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",f),h.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[u.id];if(g===void 0||g.length!==d){g=[];for(let v=0;v<d;v++)g[v]=[v,0];n[u.id]=g}for(let v=0;v<d;v++){let S=g[v];S[0]=v,S[1]=f[v]}g.sort(hv);for(let v=0;v<8;v++)v<d&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(uv);let x=u.morphAttributes.position,p=u.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let S=a[v],T=S[0],w=S[1];T!==Number.MAX_SAFE_INTEGER&&w?(x&&u.getAttribute("morphTarget"+v)!==x[T]&&u.setAttribute("morphTarget"+v,x[T]),p&&u.getAttribute("morphNormal"+v)!==p[T]&&u.setAttribute("morphNormal"+v,p[T]),r[v]=w,m+=w):(x&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),p&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),r[v]=0)}let M=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",M),h.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function dv(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Sl=class extends hn{constructor(e,t,n,r,s,o,a,l,c,u){if(u=u!==void 0?u:Vr,u!==Vr&&u!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Vr&&(n=or),n===void 0&&u===Ys&&(n=kr),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Qt,this.minFilter=l!==void 0?l:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},im=new hn,rm=new Sl(1,1);rm.compareFunction=Kp;var sm=new xl,om=new zu,am=new Ml,ep=[],tp=[],np=new Float32Array(16),ip=new Float32Array(9),rp=new Float32Array(4);function ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ep[r];if(s===void 0&&(s=new Float32Array(r),ep[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kl(i,e){let t=tp[e];t===void 0&&(t=new Int32Array(e),tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function _v(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),rn(t,n)}}function vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;ip.set(n),i.uniformMatrix3fv(this.addr,!1,ip),rn(t,n)}}function yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;np.set(n),i.uniformMatrix4fv(this.addr,!1,np),rn(t,n)}}function Mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function Av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function Cv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?rm:im;t.setTexture2D(e||s,r)}function Pv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||om,r)}function Lv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||am,r)}function Iv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||sm,r)}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return xv;case 35674:return _v;case 35675:return vv;case 35676:return yv;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return wv;case 36295:return Ev;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Nv(i,e){i.uniform1fv(this.addr,e)}function Uv(i,e){let t=ro(e,this.size,2);i.uniform2fv(this.addr,t)}function Ov(i,e){let t=ro(e,this.size,3);i.uniform3fv(this.addr,t)}function Fv(i,e){let t=ro(e,this.size,4);i.uniform4fv(this.addr,t)}function zv(i,e){let t=ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bv(i,e){let t=ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kv(i,e){let t=ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vv(i,e){i.uniform1iv(this.addr,e)}function Gv(i,e){i.uniform2iv(this.addr,e)}function Hv(i,e){i.uniform3iv(this.addr,e)}function Wv(i,e){i.uniform4iv(this.addr,e)}function Xv(i,e){i.uniform1uiv(this.addr,e)}function qv(i,e){i.uniform2uiv(this.addr,e)}function Yv(i,e){i.uniform3uiv(this.addr,e)}function jv(i,e){i.uniform4uiv(this.addr,e)}function Zv(i,e,t){let n=this.cache,r=e.length,s=Kl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||im,s[o])}function Jv(i,e,t){let n=this.cache,r=e.length,s=Kl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||om,s[o])}function Kv(i,e,t){let n=this.cache,r=e.length,s=Kl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||am,s[o])}function $v(i,e,t){let n=this.cache,r=e.length,s=Kl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||sm,s[o])}function Qv(i){switch(i){case 5126:return Nv;case 35664:return Uv;case 35665:return Ov;case 35666:return Fv;case 35674:return zv;case 35675:return Bv;case 35676:return kv;case 5124:case 35670:return Vv;case 35667:case 35671:return Gv;case 35668:case 35672:return Hv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return $v}}var Vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dv(t.type)}},Gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qv(t.type)}},Hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function sp(i,e){i.seq.push(e),i.map[e.id]=e}function ey(i,e,t){let n=i.name,r=n.length;for(yu.lastIndex=0;;){let s=yu.exec(n),o=yu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){sp(t,c===void 0?new Vu(a,i,e):new Gu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Hu(a),sp(t,h)),t=h}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ey(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ty=37297,ny=0;function iy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function ry(i){let e=bt.getPrimaries(bt.workingColorSpace),t=bt.getPrimaries(i),n;switch(e===t?n="":e===fl&&t===hl?n="LinearDisplayP3ToLinearSRGB":e===hl&&t===fl&&(n="LinearSRGBToLinearDisplayP3"),i){case tn:case Jl:return[n,"LinearTransferOETF"];case At:case Sh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ap(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+iy(i.getShaderSource(e),o)}else return r}function sy(i,e){let t=ry(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function oy(i,e){let t;switch(e){case ag:t="Linear";break;case lg:t="Reinhard";break;case cg:t="OptimizedCineon";break;case ug:t="ACESFilmic";break;case fg:t="AgX";break;case hg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ay(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Vs).join(`
`)}function ly(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Vs).join(`
`)}function cy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vs(i){return i!==""}function lp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(i){return i.replace(hy,dy)}var fy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function dy(i,e){let t=ft[e];if(t===void 0){let n=fy.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wu(t)}var py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(i){return i.replace(py,my)}function my(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hp(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function xy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case jl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _y(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===qs&&(e="ENVMAP_MODE_REFRACTION"),e}function vy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bp:e="ENVMAP_BLENDING_MULTIPLY";break;case sg:e="ENVMAP_BLENDING_MIX";break;case og:e="ENVMAP_BLENDING_ADD";break}return e}function yy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function My(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=gy(t),c=xy(t),u=_y(t),h=vy(t),f=yy(t),d=t.isWebGL2?"":ay(t),g=ly(t),x=cy(s),p=r.createProgram(),m,M,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Vs).join(`
`),m.length>0&&(m+=`
`),M=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Vs).join(`
`),M.length>0&&(M+=`
`)):(m=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),M=[d,hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cr?"#define TONE_MAPPING":"",t.toneMapping!==cr?ft.tonemapping_pars_fragment:"",t.toneMapping!==cr?oy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,sy("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),o=Wu(o),o=lp(o,t),o=cp(o,t),a=Wu(a),a=lp(a,t),a=cp(a,t),o=up(o),a=up(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let S=v+m+o,T=v+M+a,w=op(r,r.VERTEX_SHADER,S),R=op(r,r.FRAGMENT_SHADER,T);r.attachShader(p,w),r.attachShader(p,R),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function A(O){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(p).trim(),D=r.getShaderInfoLog(w).trim(),U=r.getShaderInfoLog(R).trim(),N=!0,L=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,w,R);else{let z=ap(r,w,"vertex"),H=ap(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Program Info Log: `+F+`
`+z+`
`+H)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||U==="")&&(L=!1);L&&(O.diagnostics={runnable:N,programLog:F,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:M}})}r.deleteShader(w),r.deleteShader(R),y=new Ws(r,p),b=uy(r,p)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(p,ty)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ny++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}var by=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qu(e),t.set(e,n)),n}},qu=class{constructor(e){this.id=by++,this.code=e,this.usedTimes=0}};function Sy(i,e,t,n,r,s,o){let a=new qo,l=new Xu,c=[],u=r.isWebGL2,h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return y===0?"uv":`uv${y}`}function p(y,b,I,O,F){let D=O.fog,U=F.geometry,N=y.isMeshStandardMaterial?O.environment:null,L=(y.isMeshStandardMaterial?t:e).get(y.envMap||N),z=L&&L.mapping===jl?L.image.height:null,H=g[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let X=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,k=X!==void 0?X.length:0,K=0;U.morphAttributes.position!==void 0&&(K=1),U.morphAttributes.normal!==void 0&&(K=2),U.morphAttributes.color!==void 0&&(K=3);let Y,Q,re,j;if(H){let ge=_i[H];Y=ge.vertexShader,Q=ge.fragmentShader}else Y=y.vertexShader,Q=y.fragmentShader,l.update(y),re=l.getVertexShaderID(y),j=l.getFragmentShaderID(y);let ie=i.getRenderTarget(),he=F.isInstancedMesh===!0,ce=F.isBatchedMesh===!0,we=!!y.map,Fe=!!y.matcap,te=!!L,be=!!y.aoMap,le=!!y.lightMap,$=!!y.bumpMap,se=!!y.normalMap,ve=!!y.displacementMap,xe=!!y.emissiveMap,C=!!y.metalnessMap,E=!!y.roughnessMap,ee=y.anisotropy>0,_e=y.clearcoat>0,fe=y.iridescence>0,de=y.sheen>0,Ie=y.transmission>0,Re=ee&&!!y.anisotropyMap,Ne=_e&&!!y.clearcoatMap,ze=_e&&!!y.clearcoatNormalMap,Xe=_e&&!!y.clearcoatRoughnessMap,ye=fe&&!!y.iridescenceMap,tt=fe&&!!y.iridescenceThicknessMap,qe=de&&!!y.sheenColorMap,je=de&&!!y.sheenRoughnessMap,Ve=!!y.specularMap,Ue=!!y.specularColorMap,Qe=!!y.specularIntensityMap,ct=Ie&&!!y.transmissionMap,Tt=Ie&&!!y.thicknessMap,it=!!y.gradientMap,Ce=!!y.alphaMap,_=y.alphaTest>0,V=!!y.alphaHash,W=!!y.extensions,Z=!!U.attributes.uv1,q=!!U.attributes.uv2,ne=!!U.attributes.uv3,me=cr;return y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(me=i.toneMapping),{isWebGL2:u,shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:Y,fragmentShader:Q,defines:y.defines,customVertexShaderID:re,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ce,instancing:he,instancingColor:he&&F.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:tn,map:we,matcap:Fe,envMap:te,envMapMode:te&&L.mapping,envMapCubeUVHeight:z,aoMap:be,lightMap:le,bumpMap:$,normalMap:se,displacementMap:f&&ve,emissiveMap:xe,normalMapObjectSpace:se&&y.normalMapType===Rg,normalMapTangentSpace:se&&y.normalMapType===Jp,metalnessMap:C,roughnessMap:E,anisotropy:ee,anisotropyMap:Re,clearcoat:_e,clearcoatMap:Ne,clearcoatNormalMap:ze,clearcoatRoughnessMap:Xe,iridescence:fe,iridescenceMap:ye,iridescenceThicknessMap:tt,sheen:de,sheenColorMap:qe,sheenRoughnessMap:je,specularMap:Ve,specularColorMap:Ue,specularIntensityMap:Qe,transmission:Ie,transmissionMap:ct,thicknessMap:Tt,gradientMap:it,opaque:y.transparent===!1&&y.blending===Gs,alphaMap:Ce,alphaTest:_,alphaHash:V,combine:y.combine,mapUv:we&&x(y.map.channel),aoMapUv:be&&x(y.aoMap.channel),lightMapUv:le&&x(y.lightMap.channel),bumpMapUv:$&&x(y.bumpMap.channel),normalMapUv:se&&x(y.normalMap.channel),displacementMapUv:ve&&x(y.displacementMap.channel),emissiveMapUv:xe&&x(y.emissiveMap.channel),metalnessMapUv:C&&x(y.metalnessMap.channel),roughnessMapUv:E&&x(y.roughnessMap.channel),anisotropyMapUv:Re&&x(y.anisotropyMap.channel),clearcoatMapUv:Ne&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ze&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(y.sheenRoughnessMap.channel),specularMapUv:Ve&&x(y.specularMap.channel),specularColorMapUv:Ue&&x(y.specularColorMap.channel),specularIntensityMapUv:Qe&&x(y.specularIntensityMap.channel),transmissionMapUv:ct&&x(y.transmissionMap.channel),thicknessMapUv:Tt&&x(y.thicknessMap.channel),alphaMapUv:Ce&&x(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(se||ee),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Z,vertexUv2s:q,vertexUv3s:ne,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(we||Ce),fog:!!D,useFog:y.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:F.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,useLegacyLights:i._useLegacyLights,decodeVideoTexture:we&&y.map.isVideoTexture===!0&&bt.getTransfer(y.map.colorSpace)===Ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Yt,flipSided:y.side===gn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:W&&y.extensions.derivatives===!0,extensionFragDepth:W&&y.extensions.fragDepth===!0,extensionDrawBuffers:W&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:W&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:W&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function m(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)b.push(I),b.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(M(b,y),v(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function S(y){let b=g[y.type],I;if(b){let O=_i[b];I=f1.clone(O.uniforms)}else I=y.uniforms;return I}function T(y,b){let I;for(let O=0,F=c.length;O<F;O++){let D=c[O];if(D.cacheKey===b){I=D,++I.usedTimes;break}}return I===void 0&&(I=new My(i,b,y,s),c.push(I)),I}function w(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),y.destroy()}}function R(y){l.remove(y)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:S,acquireProgram:T,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:A}}function Ty(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function Ay(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,g,x,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function a(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||Ay),n.length>1&&n.sort(f||fp),r.length>1&&r.sort(f||fp)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function wy(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new dp,i.set(n,[o])):r>=s.length?(o=new dp,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ey(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new We};break;case"SpotLight":t={position:new G,direction:new G,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Ry(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cy=0;function Py(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ly(i,e){let t=new Ey,n=Ry(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new G);let s=new G,o=new Je,a=new Je;function l(u,h){let f=0,d=0,g=0;for(let O=0;O<9;O++)r.probe[O].set(0,0,0);let x=0,p=0,m=0,M=0,v=0,S=0,T=0,w=0,R=0,A=0,y=0;u.sort(Py);let b=h===!0?Math.PI:1;for(let O=0,F=u.length;O<F;O++){let D=u[O],U=D.color,N=D.intensity,L=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=U.r*N*b,d+=U.g*N*b,g+=U.b*N*b;else if(D.isLightProbe){for(let H=0;H<9;H++)r.probe[H].addScaledVector(D.sh.coefficients[H],N);y++}else if(D.isDirectionalLight){let H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity*b),D.castShadow){let X=D.shadow,k=n.get(D);k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,r.directionalShadow[x]=k,r.directionalShadowMap[x]=z,r.directionalShadowMatrix[x]=D.shadow.matrix,S++}r.directional[x]=H,x++}else if(D.isSpotLight){let H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(U).multiplyScalar(N*b),H.distance=L,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,r.spot[m]=H;let X=D.shadow;if(D.map&&(r.spotLightMap[R]=D.map,R++,X.updateMatrices(D),D.castShadow&&A++),r.spotLightMatrix[m]=X.matrix,D.castShadow){let k=n.get(D);k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,r.spotShadow[m]=k,r.spotShadowMap[m]=z,w++}m++}else if(D.isRectAreaLight){let H=t.get(D);H.color.copy(U).multiplyScalar(N),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),r.rectArea[M]=H,M++}else if(D.isPointLight){let H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity*b),H.distance=D.distance,H.decay=D.decay,D.castShadow){let X=D.shadow,k=n.get(D);k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,r.pointShadow[p]=k,r.pointShadowMap[p]=z,r.pointShadowMatrix[p]=D.shadow.matrix,T++}r.point[p]=H,p++}else if(D.isHemisphereLight){let H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(N*b),H.groundColor.copy(D.groundColor).multiplyScalar(N*b),r.hemi[v]=H,v++}}M>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=d,r.ambient[2]=g;let I=r.hash;(I.directionalLength!==x||I.pointLength!==p||I.spotLength!==m||I.rectAreaLength!==M||I.hemiLength!==v||I.numDirectionalShadows!==S||I.numPointShadows!==T||I.numSpotShadows!==w||I.numSpotMaps!==R||I.numLightProbes!==y)&&(r.directional.length=x,r.spot.length=m,r.rectArea.length=M,r.point.length=p,r.hemi.length=v,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=T,r.pointShadowMap.length=T,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=T,r.spotLightMatrix.length=w+R-A,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=y,I.directionalLength=x,I.pointLength=p,I.spotLength=m,I.rectAreaLength=M,I.hemiLength=v,I.numDirectionalShadows=S,I.numPointShadows=T,I.numSpotShadows=w,I.numSpotMaps=R,I.numLightProbes=y,r.version=Cy++)}function c(u,h){let f=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let M=0,v=u.length;M<v;M++){let S=u[M];if(S.isDirectionalLight){let T=r.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(S.isSpotLight){let T=r.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let T=r.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),a.identity(),o.copy(S.matrixWorld),o.premultiply(m),a.extractRotation(o),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let T=r.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let T=r.hemi[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:r}}function pp(i,e){let t=new Ly(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(h){n.push(h)}function a(h){r.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Iy(i,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),l;return a===void 0?(l=new pp(i,e),t.set(s,[l])):o>=a.length?(l=new pp(i,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:n,dispose:r}}var Yu=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ju=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Uy(i,e,t){let n=new Yo,r=new Le,s=new Le,o=new It,a=new Yu({depthPacking:Eg}),l=new ju,c={},u=t.maxTextureSize,h={[yi]:gn,[gn]:yi,[Yt]:Yt},f=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Dy,fragmentShader:Ny}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new at(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zp;let m=this.type;this.render=function(w,R,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(lr),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=m!==Vi&&this.type===Vi,D=m===Vi&&this.type!==Vi;for(let U=0,N=w.length;U<N;U++){let L=w[U],z=L.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let H=z.getFrameExtents();if(r.multiply(H),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/H.x),r.x=s.x*H.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/H.y),r.y=s.y*H.y,z.mapSize.y=s.y)),z.map===null||F===!0||D===!0){let k=this.type!==Vi?{minFilter:Qt,magFilter:Qt}:{};z.map!==null&&z.map.dispose(),z.map=new pi(r.x,r.y,k),z.map.texture.name=L.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let X=z.getViewportCount();for(let k=0;k<X;k++){let K=z.getViewport(k);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),O.viewport(o),z.updateMatrices(L,k),n=z.getFrustum(),S(R,A,z.camera,L,this.type)}z.isPointLightShadow!==!0&&this.type===Vi&&M(z,A),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(y,b,I)};function M(w,R){let A=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new pi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,A,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,A,d,x,null)}function v(w,R,A,y){let b=null,I=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=A.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=b.uuid,F=R.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let U=D[F];U===void 0&&(U=b.clone(),D[F]=U,R.addEventListener("dispose",T)),b=U}if(b.visible=R.visible,b.wireframe=R.wireframe,y===Vi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:h[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=i.properties.get(b);O.light=A}return b}function S(w,R,A,y,b){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Vi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let F=e.update(w),D=w.material;if(Array.isArray(D)){let U=F.groups;for(let N=0,L=U.length;N<L;N++){let z=U[N],H=D[z.materialIndex];if(H&&H.visible){let X=v(w,H,y,b);w.onBeforeShadow(i,w,R,A,F,X,z),i.renderBufferDirect(A,null,F,X,w,z),w.onAfterShadow(i,w,R,A,F,X,z)}}}else if(D.visible){let U=v(w,D,y,b);w.onBeforeShadow(i,w,R,A,F,U,null),i.renderBufferDirect(A,null,F,U,w,null),w.onAfterShadow(i,w,R,A,F,U,null)}}let O=w.children;for(let F=0,D=O.length;F<D;F++)S(O[F],R,A,y,b)}function T(w){w.target.removeEventListener("dispose",T);for(let A in c){let y=c[A],b=w.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function Oy(i,e,t){let n=t.isWebGL2;function r(){let _=!1,V=new It,W=null,Z=new It(0,0,0,0);return{setMask:function(q){W!==q&&!_&&(i.colorMask(q,q,q,q),W=q)},setLocked:function(q){_=q},setClear:function(q,ne,me,Ee,ge){ge===!0&&(q*=Ee,ne*=Ee,me*=Ee),V.set(q,ne,me,Ee),Z.equals(V)===!1&&(i.clearColor(q,ne,me,Ee),Z.copy(V))},reset:function(){_=!1,W=null,Z.set(-1,0,0,0)}}}function s(){let _=!1,V=null,W=null,Z=null;return{setTest:function(q){q?ce(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(q){V!==q&&!_&&(i.depthMask(q),V=q)},setFunc:function(q){if(W!==q){switch(q){case $0:i.depthFunc(i.NEVER);break;case Q0:i.depthFunc(i.ALWAYS);break;case eg:i.depthFunc(i.LESS);break;case al:i.depthFunc(i.LEQUAL);break;case tg:i.depthFunc(i.EQUAL);break;case ng:i.depthFunc(i.GEQUAL);break;case ig:i.depthFunc(i.GREATER);break;case rg:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}W=q}},setLocked:function(q){_=q},setClear:function(q){Z!==q&&(i.clearDepth(q),Z=q)},reset:function(){_=!1,V=null,W=null,Z=null}}}function o(){let _=!1,V=null,W=null,Z=null,q=null,ne=null,me=null,Ee=null,ge=null;return{setTest:function(Te){_||(Te?ce(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Te){V!==Te&&!_&&(i.stencilMask(Te),V=Te)},setFunc:function(Te,Me,pe){(W!==Te||Z!==Me||q!==pe)&&(i.stencilFunc(Te,Me,pe),W=Te,Z=Me,q=pe)},setOp:function(Te,Me,pe){(ne!==Te||me!==Me||Ee!==pe)&&(i.stencilOp(Te,Me,pe),ne=Te,me=Me,Ee=pe)},setLocked:function(Te){_=Te},setClear:function(Te){ge!==Te&&(i.clearStencil(Te),ge=Te)},reset:function(){_=!1,V=null,W=null,Z=null,q=null,ne=null,me=null,Ee=null,ge=null}}}let a=new r,l=new s,c=new o,u=new WeakMap,h=new WeakMap,f={},d={},g=new WeakMap,x=[],p=null,m=!1,M=null,v=null,S=null,T=null,w=null,R=null,A=null,y=new We(0,0,0),b=0,I=!1,O=null,F=null,D=null,U=null,N=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=H>=1):X.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=H>=2);let k=null,K={},Y=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),re=new It().fromArray(Y),j=new It().fromArray(Q);function ie(_,V,W,Z){let q=new Uint8Array(4),ne=i.createTexture();i.bindTexture(_,ne),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<W;me++)n&&(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)?i.texImage3D(V,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,q):i.texImage2D(V+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,q);return ne}let he={};he[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(he[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ce(i.DEPTH_TEST),l.setFunc(al),xe(!1),C($f),ce(i.CULL_FACE),se(lr);function ce(_){f[_]!==!0&&(i.enable(_),f[_]=!0)}function we(_){f[_]!==!1&&(i.disable(_),f[_]=!1)}function Fe(_,V){return d[_]!==V?(i.bindFramebuffer(_,V),d[_]=V,n&&(_===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=V),_===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=V)),!0):!1}function te(_,V){let W=x,Z=!1;if(_)if(W=g.get(V),W===void 0&&(W=[],g.set(V,W)),_.isWebGLMultipleRenderTargets){let q=_.texture;if(W.length!==q.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,me=q.length;ne<me;ne++)W[ne]=i.COLOR_ATTACHMENT0+ne;W.length=q.length,Z=!0}}else W[0]!==i.COLOR_ATTACHMENT0&&(W[0]=i.COLOR_ATTACHMENT0,Z=!0);else W[0]!==i.BACK&&(W[0]=i.BACK,Z=!0);Z&&(t.isWebGL2?i.drawBuffers(W):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(W))}function be(_){return p!==_?(i.useProgram(_),p=_,!0):!1}let le={[Fr]:i.FUNC_ADD,[F0]:i.FUNC_SUBTRACT,[z0]:i.FUNC_REVERSE_SUBTRACT};if(n)le[td]=i.MIN,le[nd]=i.MAX;else{let _=e.get("EXT_blend_minmax");_!==null&&(le[td]=_.MIN_EXT,le[nd]=_.MAX_EXT)}let $={[B0]:i.ZERO,[k0]:i.ONE,[V0]:i.SRC_COLOR,[Pu]:i.SRC_ALPHA,[Y0]:i.SRC_ALPHA_SATURATE,[X0]:i.DST_COLOR,[H0]:i.DST_ALPHA,[G0]:i.ONE_MINUS_SRC_COLOR,[Lu]:i.ONE_MINUS_SRC_ALPHA,[q0]:i.ONE_MINUS_DST_COLOR,[W0]:i.ONE_MINUS_DST_ALPHA,[j0]:i.CONSTANT_COLOR,[Z0]:i.ONE_MINUS_CONSTANT_COLOR,[J0]:i.CONSTANT_ALPHA,[K0]:i.ONE_MINUS_CONSTANT_ALPHA};function se(_,V,W,Z,q,ne,me,Ee,ge,Te){if(_===lr){m===!0&&(we(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),_!==O0){if(_!==M||Te!==I){if((v!==Fr||w!==Fr)&&(i.blendEquation(i.FUNC_ADD),v=Fr,w=Fr),Te)switch(_){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hr:i.blendFunc(i.ONE,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}else switch(_){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}S=null,T=null,R=null,A=null,y.set(0,0,0),b=0,M=_,I=Te}return}q=q||V,ne=ne||W,me=me||Z,(V!==v||q!==w)&&(i.blendEquationSeparate(le[V],le[q]),v=V,w=q),(W!==S||Z!==T||ne!==R||me!==A)&&(i.blendFuncSeparate($[W],$[Z],$[ne],$[me]),S=W,T=Z,R=ne,A=me),(Ee.equals(y)===!1||ge!==b)&&(i.blendColor(Ee.r,Ee.g,Ee.b,ge),y.copy(Ee),b=ge),M=_,I=!1}function ve(_,V){_.side===Yt?we(i.CULL_FACE):ce(i.CULL_FACE);let W=_.side===gn;V&&(W=!W),xe(W),_.blending===Gs&&_.transparent===!1?se(lr):se(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),l.setFunc(_.depthFunc),l.setTest(_.depthTest),l.setMask(_.depthWrite),a.setMask(_.colorWrite);let Z=_.stencilWrite;c.setTest(Z),Z&&(c.setMask(_.stencilWriteMask),c.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),c.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),ee(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(_){O!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),O=_)}function C(_){_!==N0?(ce(i.CULL_FACE),_!==F&&(_===$f?i.cullFace(i.BACK):_===U0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),F=_}function E(_){_!==D&&(z&&i.lineWidth(_),D=_)}function ee(_,V,W){_?(ce(i.POLYGON_OFFSET_FILL),(U!==V||N!==W)&&(i.polygonOffset(V,W),U=V,N=W)):we(i.POLYGON_OFFSET_FILL)}function _e(_){_?ce(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function fe(_){_===void 0&&(_=i.TEXTURE0+L-1),k!==_&&(i.activeTexture(_),k=_)}function de(_,V,W){W===void 0&&(k===null?W=i.TEXTURE0+L-1:W=k);let Z=K[W];Z===void 0&&(Z={type:void 0,texture:void 0},K[W]=Z),(Z.type!==_||Z.texture!==V)&&(k!==W&&(i.activeTexture(W),k=W),i.bindTexture(_,V||he[_]),Z.type=_,Z.texture=V)}function Ie(){let _=K[k];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function Re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ze(){try{i.texSubImage2D.apply(i,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Xe(){try{i.texSubImage3D.apply(i,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ye(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function qe(){try{i.texStorage2D.apply(i,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function je(){try{i.texStorage3D.apply(i,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Ve(){try{i.texImage2D.apply(i,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Qe(_){re.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),re.copy(_))}function ct(_){j.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),j.copy(_))}function Tt(_,V){let W=h.get(V);W===void 0&&(W=new WeakMap,h.set(V,W));let Z=W.get(_);Z===void 0&&(Z=i.getUniformBlockIndex(V,_.name),W.set(_,Z))}function it(_,V){let Z=h.get(V).get(_);u.get(V)!==Z&&(i.uniformBlockBinding(V,Z,_.__bindingPointIndex),u.set(V,Z))}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},k=null,K={},d={},g=new WeakMap,x=[],p=null,m=!1,M=null,v=null,S=null,T=null,w=null,R=null,A=null,y=new We(0,0,0),b=0,I=!1,O=null,F=null,D=null,U=null,N=null,re.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ce,disable:we,bindFramebuffer:Fe,drawBuffers:te,useProgram:be,setBlending:se,setMaterial:ve,setFlipSided:xe,setCullFace:C,setLineWidth:E,setPolygonOffset:ee,setScissorTest:_e,activeTexture:fe,bindTexture:de,unbindTexture:Ie,compressedTexImage2D:Re,compressedTexImage3D:Ne,texImage2D:Ve,texImage3D:Ue,updateUBOMapping:Tt,uniformBlockBinding:it,texStorage2D:qe,texStorage3D:je,texSubImage2D:ze,texSubImage3D:Xe,compressedTexSubImage2D:ye,compressedTexSubImage3D:tt,scissor:Qe,viewport:ct,reset:Ce}}function Fy(i,e,t,n,r,s,o){let a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return d?new OffscreenCanvas(C,E):Xo("canvas")}function x(C,E,ee,_e){let fe=1;if((C.width>_e||C.height>_e)&&(fe=_e/Math.max(C.width,C.height)),fe<1||E===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let de=E?pl:Math.floor,Ie=de(fe*C.width),Re=de(fe*C.height);h===void 0&&(h=g(Ie,Re));let Ne=ee?g(Ie,Re):h;return Ne.width=Ie,Ne.height=Re,Ne.getContext("2d").drawImage(C,0,0,Ie,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Ie+"x"+Re+")."),Ne}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function p(C){return Ou(C.width)&&Ou(C.height)}function m(C){return a?!1:C.wrapS!==Tn||C.wrapT!==Tn||C.minFilter!==Qt&&C.minFilter!==un}function M(C,E){return C.generateMipmaps&&E&&C.minFilter!==Qt&&C.minFilter!==un}function v(C){i.generateMipmap(C)}function S(C,E,ee,_e,fe=!1){if(a===!1)return E;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de=E;if(E===i.RED&&(ee===i.FLOAT&&(de=i.R32F),ee===i.HALF_FLOAT&&(de=i.R16F),ee===i.UNSIGNED_BYTE&&(de=i.R8)),E===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(de=i.R8UI),ee===i.UNSIGNED_SHORT&&(de=i.R16UI),ee===i.UNSIGNED_INT&&(de=i.R32UI),ee===i.BYTE&&(de=i.R8I),ee===i.SHORT&&(de=i.R16I),ee===i.INT&&(de=i.R32I)),E===i.RG&&(ee===i.FLOAT&&(de=i.RG32F),ee===i.HALF_FLOAT&&(de=i.RG16F),ee===i.UNSIGNED_BYTE&&(de=i.RG8)),E===i.RGBA){let Ie=fe?ul:bt.getTransfer(_e);ee===i.FLOAT&&(de=i.RGBA32F),ee===i.HALF_FLOAT&&(de=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(de=Ie===Ot?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function T(C,E,ee){return M(C,ee)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==un?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function w(C){return C===Qt||C===ll||C===Oo?i.NEAREST:i.LINEAR}function R(C){let E=C.target;E.removeEventListener("dispose",R),y(E),E.isVideoTexture&&u.delete(E)}function A(C){let E=C.target;E.removeEventListener("dispose",A),I(E)}function y(C){let E=n.get(C);if(E.__webglInit===void 0)return;let ee=C.source,_e=f.get(ee);if(_e){let fe=_e[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&b(C),Object.keys(_e).length===0&&f.delete(ee)}n.remove(C)}function b(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let ee=C.source,_e=f.get(ee);delete _e[E.__cacheKey],o.memory.textures--}function I(C){let E=C.texture,ee=n.get(C),_e=n.get(E);if(_e.__webglTexture!==void 0&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(ee.__webglFramebuffer[fe]))for(let de=0;de<ee.__webglFramebuffer[fe].length;de++)i.deleteFramebuffer(ee.__webglFramebuffer[fe][de]);else i.deleteFramebuffer(ee.__webglFramebuffer[fe]);ee.__webglDepthbuffer&&i.deleteRenderbuffer(ee.__webglDepthbuffer[fe])}else{if(Array.isArray(ee.__webglFramebuffer))for(let fe=0;fe<ee.__webglFramebuffer.length;fe++)i.deleteFramebuffer(ee.__webglFramebuffer[fe]);else i.deleteFramebuffer(ee.__webglFramebuffer);if(ee.__webglDepthbuffer&&i.deleteRenderbuffer(ee.__webglDepthbuffer),ee.__webglMultisampledFramebuffer&&i.deleteFramebuffer(ee.__webglMultisampledFramebuffer),ee.__webglColorRenderbuffer)for(let fe=0;fe<ee.__webglColorRenderbuffer.length;fe++)ee.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(ee.__webglColorRenderbuffer[fe]);ee.__webglDepthRenderbuffer&&i.deleteRenderbuffer(ee.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let fe=0,de=E.length;fe<de;fe++){let Ie=n.get(E[fe]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),o.memory.textures--),n.remove(E[fe])}n.remove(E),n.remove(C)}let O=0;function F(){O=0}function D(){let C=O;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),O+=1,C}function U(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function N(C,E){let ee=n.get(C);if(C.isVideoTexture&&ve(C),C.isRenderTargetTexture===!1&&C.version>0&&ee.__version!==C.version){let _e=C.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(ee,C,E);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+E)}function L(C,E){let ee=n.get(C);if(C.version>0&&ee.__version!==C.version){re(ee,C,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+E)}function z(C,E){let ee=n.get(C);if(C.version>0&&ee.__version!==C.version){re(ee,C,E);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+E)}function H(C,E){let ee=n.get(C);if(C.version>0&&ee.__version!==C.version){j(ee,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+E)}let X={[di]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},k={[Qt]:i.NEAREST,[ll]:i.NEAREST_MIPMAP_NEAREST,[Oo]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[yh]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},K={[Cg]:i.NEVER,[Ug]:i.ALWAYS,[Pg]:i.LESS,[Kp]:i.LEQUAL,[Lg]:i.EQUAL,[Ng]:i.GEQUAL,[Ig]:i.GREATER,[Dg]:i.NOTEQUAL};function Y(C,E,ee){if(ee?(i.texParameteri(C,i.TEXTURE_WRAP_S,X[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,X[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,X[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,k[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,k[E.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(E.wrapS!==Tn||E.wrapT!==Tn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,w(E.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,w(E.minFilter)),E.minFilter!==Qt&&E.minFilter!==un&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,K[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let _e=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Qt||E.minFilter!==Oo&&E.minFilter!==Mi||E.type===Gi&&e.has("OES_texture_float_linear")===!1||a===!1&&E.type===Wo&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(i.texParameterf(C,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function Q(C,E){let ee=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",R));let _e=E.source,fe=f.get(_e);fe===void 0&&(fe={},f.set(_e,fe));let de=U(E);if(de!==C.__cacheKey){fe[de]===void 0&&(fe[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),fe[de].usedTimes++;let Ie=fe[C.__cacheKey];Ie!==void 0&&(fe[C.__cacheKey].usedTimes--,Ie.usedTimes===0&&b(E)),C.__cacheKey=de,C.__webglTexture=fe[de].texture}return ee}function re(C,E,ee){let _e=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_e=i.TEXTURE_3D);let fe=Q(C,E),de=E.source;t.bindTexture(_e,C.__webglTexture,i.TEXTURE0+ee);let Ie=n.get(de);if(de.version!==Ie.__version||fe===!0){t.activeTexture(i.TEXTURE0+ee);let Re=bt.getPrimaries(bt.workingColorSpace),Ne=E.colorSpace===Kn?null:bt.getPrimaries(E.colorSpace),ze=E.colorSpace===Kn||Re===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Xe=m(E)&&p(E.image)===!1,ye=x(E.image,Xe,!1,r.maxTextureSize);ye=xe(E,ye);let tt=p(ye)||a,qe=s.convert(E.format,E.colorSpace),je=s.convert(E.type),Ve=S(E.internalFormat,qe,je,E.colorSpace,E.isVideoTexture);Y(_e,E,tt);let Ue,Qe=E.mipmaps,ct=a&&E.isVideoTexture!==!0&&Ve!==Yp,Tt=Ie.__version===void 0||fe===!0,it=T(E,ye,tt);if(E.isDepthTexture)Ve=i.DEPTH_COMPONENT,a?E.type===Gi?Ve=i.DEPTH_COMPONENT32F:E.type===or?Ve=i.DEPTH_COMPONENT24:E.type===kr?Ve=i.DEPTH24_STENCIL8:Ve=i.DEPTH_COMPONENT16:E.type===Gi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Vr&&Ve===i.DEPTH_COMPONENT&&E.type!==Mh&&E.type!==or&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=or,je=s.convert(E.type)),E.format===Ys&&Ve===i.DEPTH_COMPONENT&&(Ve=i.DEPTH_STENCIL,E.type!==kr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=kr,je=s.convert(E.type))),Tt&&(ct?t.texStorage2D(i.TEXTURE_2D,1,Ve,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,Ve,ye.width,ye.height,0,qe,je,null));else if(E.isDataTexture)if(Qe.length>0&&tt){ct&&Tt&&t.texStorage2D(i.TEXTURE_2D,it,Ve,Qe[0].width,Qe[0].height);for(let Ce=0,_=Qe.length;Ce<_;Ce++)Ue=Qe[Ce],ct?t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Ue.width,Ue.height,qe,je,Ue.data):t.texImage2D(i.TEXTURE_2D,Ce,Ve,Ue.width,Ue.height,0,qe,je,Ue.data);E.generateMipmaps=!1}else ct?(Tt&&t.texStorage2D(i.TEXTURE_2D,it,Ve,ye.width,ye.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye.width,ye.height,qe,je,ye.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,ye.width,ye.height,0,qe,je,ye.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ct&&Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,Ve,Qe[0].width,Qe[0].height,ye.depth);for(let Ce=0,_=Qe.length;Ce<_;Ce++)Ue=Qe[Ce],E.format!==Cn?qe!==null?ct?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Ue.width,Ue.height,ye.depth,qe,Ue.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,Ve,Ue.width,Ue.height,ye.depth,0,Ue.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Ue.width,Ue.height,ye.depth,qe,je,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,Ve,Ue.width,Ue.height,ye.depth,0,qe,je,Ue.data)}else{ct&&Tt&&t.texStorage2D(i.TEXTURE_2D,it,Ve,Qe[0].width,Qe[0].height);for(let Ce=0,_=Qe.length;Ce<_;Ce++)Ue=Qe[Ce],E.format!==Cn?qe!==null?ct?t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,Ue.width,Ue.height,qe,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,Ve,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Ue.width,Ue.height,qe,je,Ue.data):t.texImage2D(i.TEXTURE_2D,Ce,Ve,Ue.width,Ue.height,0,qe,je,Ue.data)}else if(E.isDataArrayTexture)ct?(Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,Ve,ye.width,ye.height,ye.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,qe,je,ye.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,ye.width,ye.height,ye.depth,0,qe,je,ye.data);else if(E.isData3DTexture)ct?(Tt&&t.texStorage3D(i.TEXTURE_3D,it,Ve,ye.width,ye.height,ye.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,qe,je,ye.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,ye.width,ye.height,ye.depth,0,qe,je,ye.data);else if(E.isFramebufferTexture){if(Tt)if(ct)t.texStorage2D(i.TEXTURE_2D,it,Ve,ye.width,ye.height);else{let Ce=ye.width,_=ye.height;for(let V=0;V<it;V++)t.texImage2D(i.TEXTURE_2D,V,Ve,Ce,_,0,qe,je,null),Ce>>=1,_>>=1}}else if(Qe.length>0&&tt){ct&&Tt&&t.texStorage2D(i.TEXTURE_2D,it,Ve,Qe[0].width,Qe[0].height);for(let Ce=0,_=Qe.length;Ce<_;Ce++)Ue=Qe[Ce],ct?t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,qe,je,Ue):t.texImage2D(i.TEXTURE_2D,Ce,Ve,qe,je,Ue);E.generateMipmaps=!1}else ct?(Tt&&t.texStorage2D(i.TEXTURE_2D,it,Ve,ye.width,ye.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,qe,je,ye)):t.texImage2D(i.TEXTURE_2D,0,Ve,qe,je,ye);M(E,tt)&&v(_e),Ie.__version=de.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function j(C,E,ee){if(E.image.length!==6)return;let _e=Q(C,E),fe=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+ee);let de=n.get(fe);if(fe.version!==de.__version||_e===!0){t.activeTexture(i.TEXTURE0+ee);let Ie=bt.getPrimaries(bt.workingColorSpace),Re=E.colorSpace===Kn?null:bt.getPrimaries(E.colorSpace),Ne=E.colorSpace===Kn||Ie===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ze=E.isCompressedTexture||E.image[0].isCompressedTexture,Xe=E.image[0]&&E.image[0].isDataTexture,ye=[];for(let Ce=0;Ce<6;Ce++)!ze&&!Xe?ye[Ce]=x(E.image[Ce],!1,!0,r.maxCubemapSize):ye[Ce]=Xe?E.image[Ce].image:E.image[Ce],ye[Ce]=xe(E,ye[Ce]);let tt=ye[0],qe=p(tt)||a,je=s.convert(E.format,E.colorSpace),Ve=s.convert(E.type),Ue=S(E.internalFormat,je,Ve,E.colorSpace),Qe=a&&E.isVideoTexture!==!0,ct=de.__version===void 0||_e===!0,Tt=T(E,tt,qe);Y(i.TEXTURE_CUBE_MAP,E,qe);let it;if(ze){Qe&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ue,tt.width,tt.height);for(let Ce=0;Ce<6;Ce++){it=ye[Ce].mipmaps;for(let _=0;_<it.length;_++){let V=it[_];E.format!==Cn?je!==null?Qe?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_,0,0,V.width,V.height,je,V.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_,Ue,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_,0,0,V.width,V.height,je,Ve,V.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_,Ue,V.width,V.height,0,je,Ve,V.data)}}}else{it=E.mipmaps,Qe&&ct&&(it.length>0&&Tt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ue,ye[0].width,ye[0].height));for(let Ce=0;Ce<6;Ce++)if(Xe){Qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ye[Ce].width,ye[Ce].height,je,Ve,ye[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ue,ye[Ce].width,ye[Ce].height,0,je,Ve,ye[Ce].data);for(let _=0;_<it.length;_++){let W=it[_].image[Ce].image;Qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_+1,0,0,W.width,W.height,je,Ve,W.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_+1,Ue,W.width,W.height,0,je,Ve,W.data)}}else{Qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,je,Ve,ye[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ue,je,Ve,ye[Ce]);for(let _=0;_<it.length;_++){let V=it[_];Qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_+1,0,0,je,Ve,V.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,_+1,Ue,je,Ve,V.image[Ce])}}}M(E,qe)&&v(i.TEXTURE_CUBE_MAP),de.__version=fe.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ie(C,E,ee,_e,fe,de){let Ie=s.convert(ee.format,ee.colorSpace),Re=s.convert(ee.type),Ne=S(ee.internalFormat,Ie,Re,ee.colorSpace);if(!n.get(E).__hasExternalTextures){let Xe=Math.max(1,E.width>>de),ye=Math.max(1,E.height>>de);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,de,Ne,Xe,ye,E.depth,0,Ie,Re,null):t.texImage2D(fe,de,Ne,Xe,ye,0,Ie,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),se(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,fe,n.get(ee).__webglTexture,0,$(E)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,fe,n.get(ee).__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(C,E,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer&&!E.stencilBuffer){let _e=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(ee||se(E)){let fe=E.depthTexture;fe&&fe.isDepthTexture&&(fe.type===Gi?_e=i.DEPTH_COMPONENT32F:fe.type===or&&(_e=i.DEPTH_COMPONENT24));let de=$(E);se(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,_e,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,de,_e,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,_e,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(E.depthBuffer&&E.stencilBuffer){let _e=$(E);ee&&se(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,i.DEPTH24_STENCIL8,E.width,E.height):se(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let _e=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let fe=0;fe<_e.length;fe++){let de=_e[fe],Ie=s.convert(de.format,de.colorSpace),Re=s.convert(de.type),Ne=S(de.internalFormat,Ie,Re,de.colorSpace),ze=$(E);ee&&se(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Ne,E.width,E.height):se(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,Ne,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),N(E.depthTexture,0);let _e=n.get(E.depthTexture).__webglTexture,fe=$(E);if(E.depthTexture.format===Vr)se(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0);else if(E.depthTexture.format===Ys)se(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function we(C){let E=n.get(C),ee=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");ce(E.__webglFramebuffer,C)}else if(ee){E.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[_e]),E.__webglDepthbuffer[_e]=i.createRenderbuffer(),he(E.__webglDepthbuffer[_e],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),he(E.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(C,E,ee){let _e=n.get(C);E!==void 0&&ie(_e.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&we(C)}function te(C){let E=C.texture,ee=n.get(C),_e=n.get(E);C.addEventListener("dispose",A),C.isWebGLMultipleRenderTargets!==!0&&(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=E.version,o.memory.textures++);let fe=C.isWebGLCubeRenderTarget===!0,de=C.isWebGLMultipleRenderTargets===!0,Ie=p(C)||a;if(fe){ee.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(a&&E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer[Re]=[];for(let Ne=0;Ne<E.mipmaps.length;Ne++)ee.__webglFramebuffer[Re][Ne]=i.createFramebuffer()}else ee.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Re=0;Re<E.mipmaps.length;Re++)ee.__webglFramebuffer[Re]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(de)if(r.drawBuffers){let Re=C.texture;for(let Ne=0,ze=Re.length;Ne<ze;Ne++){let Xe=n.get(Re[Ne]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&se(C)===!1){let Re=de?E:[E];ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Ne=0;Ne<Re.length;Ne++){let ze=Re[Ne];ee.__webglColorRenderbuffer[Ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[Ne]);let Xe=s.convert(ze.format,ze.colorSpace),ye=s.convert(ze.type),tt=S(ze.internalFormat,Xe,ye,ze.colorSpace,C.isXRRenderTarget===!0),qe=$(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ee.__webglColorRenderbuffer[Ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),he(ee.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),Y(i.TEXTURE_CUBE_MAP,E,Ie);for(let Re=0;Re<6;Re++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let Ne=0;Ne<E.mipmaps.length;Ne++)ie(ee.__webglFramebuffer[Re][Ne],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ne);else ie(ee.__webglFramebuffer[Re],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);M(E,Ie)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){let Re=C.texture;for(let Ne=0,ze=Re.length;Ne<ze;Ne++){let Xe=Re[Ne],ye=n.get(Xe);t.bindTexture(i.TEXTURE_2D,ye.__webglTexture),Y(i.TEXTURE_2D,Xe,Ie),ie(ee.__webglFramebuffer,C,Xe,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,0),M(Xe,Ie)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?Re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Re,_e.__webglTexture),Y(Re,E,Ie),a&&E.mipmaps&&E.mipmaps.length>0)for(let Ne=0;Ne<E.mipmaps.length;Ne++)ie(ee.__webglFramebuffer[Ne],C,E,i.COLOR_ATTACHMENT0,Re,Ne);else ie(ee.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,Re,0);M(E,Ie)&&v(Re),t.unbindTexture()}C.depthBuffer&&we(C)}function be(C){let E=p(C)||a,ee=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let _e=0,fe=ee.length;_e<fe;_e++){let de=ee[_e];if(M(de,E)){let Ie=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Re=n.get(de).__webglTexture;t.bindTexture(Ie,Re),v(Ie),t.unbindTexture()}}}function le(C){if(a&&C.samples>0&&se(C)===!1){let E=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],ee=C.width,_e=C.height,fe=i.COLOR_BUFFER_BIT,de=[],Ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(C),Ne=C.isWebGLMultipleRenderTargets===!0;if(Ne)for(let ze=0;ze<E.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ze=0;ze<E.length;ze++){de.push(i.COLOR_ATTACHMENT0+ze),C.depthBuffer&&de.push(Ie);let Xe=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(Xe===!1&&(C.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),Ne&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ze]),Xe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ie]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ie])),Ne){let ye=n.get(E[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,ee,_e,0,0,ee,_e,fe,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ne)for(let ze=0;ze<E.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ze]);let Xe=n.get(E[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function $(C){return Math.min(r.maxSamples,C.samples)}function se(C){let E=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ve(C){let E=o.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function xe(C,E){let ee=C.colorSpace,_e=C.format,fe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Uu||ee!==tn&&ee!==Kn&&(bt.getTransfer(ee)===Ot?a===!1?e.has("EXT_sRGB")===!0&&_e===Cn?(C.format=Uu,C.minFilter=un,C.generateMipmaps=!1):E=ml.sRGBToLinear(E):(_e!==Cn||fe!==ur)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),E}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=N,this.setTexture2DArray=L,this.setTexture3D=z,this.setTextureCube=H,this.rebindTextures=Fe,this.setupRenderTarget=te,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=se}function zy(i,e,t){let n=t.isWebGL2;function r(s,o=Kn){let a,l=bt.getTransfer(o);if(s===ur)return i.UNSIGNED_BYTE;if(s===Gp)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Hp)return i.UNSIGNED_SHORT_5_5_5_1;if(s===pg)return i.BYTE;if(s===mg)return i.SHORT;if(s===Mh)return i.UNSIGNED_SHORT;if(s===Vp)return i.INT;if(s===or)return i.UNSIGNED_INT;if(s===Gi)return i.FLOAT;if(s===Wo)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===gg)return i.ALPHA;if(s===Cn)return i.RGBA;if(s===xg)return i.LUMINANCE;if(s===_g)return i.LUMINANCE_ALPHA;if(s===Vr)return i.DEPTH_COMPONENT;if(s===Ys)return i.DEPTH_STENCIL;if(s===Uu)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===vg)return i.RED;if(s===Wp)return i.RED_INTEGER;if(s===yg)return i.RG;if(s===Xp)return i.RG_INTEGER;if(s===qp)return i.RGBA_INTEGER;if(s===Yc||s===jc||s===Zc||s===Jc)if(l===Ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Yc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===jc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Jc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Yc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===jc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Zc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Jc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===rd||s===sd||s===od||s===ad)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===rd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===sd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===od)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===ad)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Yp)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===ld||s===cd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===ld)return l===Ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===cd)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===ud||s===hd||s===fd||s===dd||s===pd||s===md||s===gd||s===xd||s===_d||s===vd||s===yd||s===Md||s===bd||s===Sd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===ud)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===hd)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===fd)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===dd)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===pd)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===md)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===gd)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===xd)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===_d)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===vd)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===yd)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Md)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===bd)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Sd)return l===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Kc||s===Td||s===Ad)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Kc)return l===Ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Td)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ad)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Mg||s===wd||s===Ed||s===Rd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Kc)return a.COMPRESSED_RED_RGTC1_EXT;if(s===wd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ed)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Rd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===kr?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}var Zu=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xt=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},By={type:"move"},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(By)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ju=class extends Wi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=t.getContextAttributes(),p=null,m=null,M=[],v=[],S=new Le,T=null,w=new Gt;w.layers.enable(1),w.viewport=new It;let R=new Gt;R.layers.enable(2),R.viewport=new It;let A=[w,R],y=new Zu;y.layers.enable(1),y.layers.enable(2);let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=M[Y];return Q===void 0&&(Q=new ko,M[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=M[Y];return Q===void 0&&(Q=new ko,M[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=M[Y];return Q===void 0&&(Q=new ko,M[Y]=Q),Q.getHandSpace()};function O(Y){let Q=v.indexOf(Y.inputSource);if(Q===-1)return;let re=M[Q];re!==void 0&&(re.update(Y.inputSource,Y.frame,c||o),re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",D);for(let Y=0;Y<M.length;Y++){let Q=v[Y];Q!==null&&(v[Y]=null,M[Y].disconnect(Q))}b=null,I=null,e.setRenderTarget(p),d=null,f=null,h=null,r=null,m=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",F),r.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Q={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Q),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new pi(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:ur,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let Q=null,re=null,j=null;x.depth&&(j=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=x.stencil?Ys:Vr,re=x.stencil?kr:or);let ie={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(ie),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new pi(f.textureWidth,f.textureHeight,{format:Cn,type:ur,depthTexture:new Sl(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let he=e.properties.get(m);he.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),K.setContext(r),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function D(Y){for(let Q=0;Q<Y.removed.length;Q++){let re=Y.removed[Q],j=v.indexOf(re);j>=0&&(v[j]=null,M[j].disconnect(re))}for(let Q=0;Q<Y.added.length;Q++){let re=Y.added[Q],j=v.indexOf(re);if(j===-1){for(let he=0;he<M.length;he++)if(he>=v.length){v.push(re),j=he;break}else if(v[he]===null){v[he]=re,j=he;break}if(j===-1)break}let ie=M[j];ie&&ie.connect(re)}}let U=new G,N=new G;function L(Y,Q,re){U.setFromMatrixPosition(Q.matrixWorld),N.setFromMatrixPosition(re.matrixWorld);let j=U.distanceTo(N),ie=Q.projectionMatrix.elements,he=re.projectionMatrix.elements,ce=ie[14]/(ie[10]-1),we=ie[14]/(ie[10]+1),Fe=(ie[9]+1)/ie[5],te=(ie[9]-1)/ie[5],be=(ie[8]-1)/ie[0],le=(he[8]+1)/he[0],$=ce*be,se=ce*le,ve=j/(-be+le),xe=ve*-be;Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xe),Y.translateZ(ve),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();let C=ce+ve,E=we+ve,ee=$-xe,_e=se+(j-xe),fe=Fe*we/E*C,de=te*we/E*C;Y.projectionMatrix.makePerspective(ee,_e,fe,de,C,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function z(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;y.near=R.near=w.near=Y.near,y.far=R.far=w.far=Y.far,(b!==y.near||I!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,I=y.far);let Q=Y.parent,re=y.cameras;z(y,Q);for(let j=0;j<re.length;j++)z(re[j],Q);re.length===2?L(y,w,R):y.projectionMatrix.copy(w.projectionMatrix),H(Y,y,Q)};function H(Y,Q,re){re===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Zs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)};let X=null;function k(Y,Q){if(u=Q.getViewerPose(c||o),g=Q,u!==null){let re=u.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let j=!1;re.length!==y.cameras.length&&(y.cameras.length=0,j=!0);for(let ie=0;ie<re.length;ie++){let he=re[ie],ce=null;if(d!==null)ce=d.getViewport(he);else{let Fe=h.getViewSubImage(f,he);ce=Fe.viewport,ie===0&&(e.setRenderTargetTextures(m,Fe.colorTexture,f.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(m))}let we=A[ie];we===void 0&&(we=new Gt,we.layers.enable(ie),we.viewport=new It,A[ie]=we),we.matrix.fromArray(he.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(he.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(ce.x,ce.y,ce.width,ce.height),ie===0&&(y.matrix.copy(we.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),j===!0&&y.cameras.push(we)}}for(let re=0;re<M.length;re++){let j=v[re],ie=M[re];j!==null&&ie!==void 0&&ie.update(j,Q,c||o)}X&&X(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let K=new nm;K.setAnimationLoop(k),this.setAnimationLoop=function(Y){X=Y},this.dispose=function(){}}};function ky(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,tm(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,M,v,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*v,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Vy(i,e,t,n){let r={},s={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,v){let S=v.program;n.uniformBlockBinding(M,S)}function c(M,v){let S=r[M.id];S===void 0&&(g(M),S=u(M),r[M.id]=S,M.addEventListener("dispose",p));let T=v.program;n.updateUBOMapping(M,T);let w=e.render.frame;s[M.id]!==w&&(f(M),s[M.id]=w)}function u(M){let v=h();M.__bindingPointIndex=v;let S=i.createBuffer(),T=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,S),S}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=r[M.id],S=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,R=S.length;w<R;w++){let A=Array.isArray(S[w])?S[w]:[S[w]];for(let y=0,b=A.length;y<b;y++){let I=A[y];if(d(I,w,y,T)===!0){let O=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],D=0;for(let U=0;U<F.length;U++){let N=F[U],L=x(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,O+D,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,D),D+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,v,S,T){let w=M.value,R=v+"_"+S;if(T[R]===void 0)return typeof w=="number"||typeof w=="boolean"?T[R]=w:T[R]=w.clone(),!0;{let A=T[R];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return T[R]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(M){let v=M.uniforms,S=0,T=16;for(let R=0,A=v.length;R<A;R++){let y=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,I=y.length;b<I;b++){let O=y[b],F=Array.isArray(O.value)?O.value:[O.value];for(let D=0,U=F.length;D<U;D++){let N=F[D],L=x(N),z=S%T;z!==0&&T-z<L.boundary&&(S+=T-z),O.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=L.storage}}}let w=S%T;return w>0&&(S+=T-w),M.__size=S,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){let v=M.target;v.removeEventListener("dispose",p);let S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function m(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var jo=class{constructor(e={}){let{canvas:t=Jg(),context:n=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this._useLegacyLights=!1,this.toneMapping=cr,this.toneMappingExposure=1;let v=this,S=!1,T=0,w=0,R=null,A=-1,y=null,b=new It,I=new It,O=null,F=new We(0),D=0,U=t.width,N=t.height,L=1,z=null,H=null,X=new It(0,0,U,N),k=new It(0,0,U,N),K=!1,Y=new Yo,Q=!1,re=!1,j=null,ie=new Je,he=new Le,ce=new G,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Fe(){return R===null?L:1}let te=n;function be(P,J){for(let oe=0;oe<P.length;oe++){let ue=P[oe],ae=t.getContext(ue,J);if(ae!==null)return ae}return null}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",_,!1),t.addEventListener("webglcontextcreationerror",V,!1),te===null){let J=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&J.shift(),te=be(J,P),te===null)throw be(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&te instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),te.getShaderPrecisionFormat===void 0&&(te.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let le,$,se,ve,xe,C,E,ee,_e,fe,de,Ie,Re,Ne,ze,Xe,ye,tt,qe,je,Ve,Ue,Qe,ct;function Tt(){le=new ov(te),$=new ev(te,le,e),le.init($),Ue=new zy(te,le,$),se=new Oy(te,le,$),ve=new cv(te),xe=new Ty,C=new Fy(te,le,se,xe,$,Ue,ve),E=new nv(v),ee=new sv(v),_e=new x1(te,$),Qe=new $_(te,le,_e,$),fe=new av(te,_e,ve,Qe),de=new dv(te,fe,_e,ve),qe=new fv(te,$,C),Xe=new tv(xe),Ie=new Sy(v,E,ee,le,$,Qe,Xe),Re=new ky(v,xe),Ne=new wy,ze=new Iy(le,$),tt=new K_(v,E,ee,se,de,f,l),ye=new Uy(v,de,$),ct=new Vy(te,ve,$,se),je=new Q_(te,le,ve,$),Ve=new lv(te,le,ve,$),ve.programs=Ie.programs,v.capabilities=$,v.extensions=le,v.properties=xe,v.renderLists=Ne,v.shadowMap=ye,v.state=se,v.info=ve}Tt();let it=new Ju(v,te);this.xr=it,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let P=le.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=le.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(P){P!==void 0&&(L=P,this.setSize(U,N,!1))},this.getSize=function(P){return P.set(U,N)},this.setSize=function(P,J,oe=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,N=J,t.width=Math.floor(P*L),t.height=Math.floor(J*L),oe===!0&&(t.style.width=P+"px",t.style.height=J+"px"),this.setViewport(0,0,P,J)},this.getDrawingBufferSize=function(P){return P.set(U*L,N*L).floor()},this.setDrawingBufferSize=function(P,J,oe){U=P,N=J,L=oe,t.width=Math.floor(P*oe),t.height=Math.floor(J*oe),this.setViewport(0,0,P,J)},this.getCurrentViewport=function(P){return P.copy(b)},this.getViewport=function(P){return P.copy(X)},this.setViewport=function(P,J,oe,ue){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,J,oe,ue),se.viewport(b.copy(X).multiplyScalar(L).floor())},this.getScissor=function(P){return P.copy(k)},this.setScissor=function(P,J,oe,ue){P.isVector4?k.set(P.x,P.y,P.z,P.w):k.set(P,J,oe,ue),se.scissor(I.copy(k).multiplyScalar(L).floor())},this.getScissorTest=function(){return K},this.setScissorTest=function(P){se.setScissorTest(K=P)},this.setOpaqueSort=function(P){z=P},this.setTransparentSort=function(P){H=P},this.getClearColor=function(P){return P.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(P=!0,J=!0,oe=!0){let ue=0;if(P){let ae=!1;if(R!==null){let De=R.texture.format;ae=De===qp||De===Xp||De===Wp}if(ae){let De=R.texture.type,Ge=De===ur||De===or||De===Mh||De===kr||De===Gp||De===Hp,Ye=tt.getClearColor(),Ze=tt.getClearAlpha(),dt=Ye.r,ot=Ye.g,ut=Ye.b;Ge?(d[0]=dt,d[1]=ot,d[2]=ut,d[3]=Ze,te.clearBufferuiv(te.COLOR,0,d)):(g[0]=dt,g[1]=ot,g[2]=ut,g[3]=Ze,te.clearBufferiv(te.COLOR,0,g))}else ue|=te.COLOR_BUFFER_BIT}J&&(ue|=te.DEPTH_BUFFER_BIT),oe&&(ue|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",_,!1),t.removeEventListener("webglcontextcreationerror",V,!1),Ne.dispose(),ze.dispose(),xe.dispose(),E.dispose(),ee.dispose(),de.dispose(),Qe.dispose(),ct.dispose(),Ie.dispose(),it.dispose(),it.removeEventListener("sessionstart",ge),it.removeEventListener("sessionend",Te),j&&(j.dispose(),j=null),Me.stop()};function Ce(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function _(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let P=ve.autoReset,J=ye.enabled,oe=ye.autoUpdate,ue=ye.needsUpdate,ae=ye.type;Tt(),ve.autoReset=P,ye.enabled=J,ye.autoUpdate=oe,ye.needsUpdate=ue,ye.type=ae}function V(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function W(P){let J=P.target;J.removeEventListener("dispose",W),Z(J)}function Z(P){q(P),xe.remove(P)}function q(P){let J=xe.get(P).programs;J!==void 0&&(J.forEach(function(oe){Ie.releaseProgram(oe)}),P.isShaderMaterial&&Ie.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,oe,ue,ae,De){J===null&&(J=we);let Ge=ae.isMesh&&ae.matrixWorld.determinant()<0,Ye=He(P,J,oe,ue,ae);se.setMaterial(ue,Ge);let Ze=oe.index,dt=1;if(ue.wireframe===!0){if(Ze=fe.getWireframeAttribute(oe),Ze===void 0)return;dt=2}let ot=oe.drawRange,ut=oe.attributes.position,qt=ot.start*dt,kn=(ot.start+ot.count)*dt;De!==null&&(qt=Math.max(qt,De.start*dt),kn=Math.min(kn,(De.start+De.count)*dt)),Ze!==null?(qt=Math.max(qt,0),kn=Math.min(kn,Ze.count)):ut!=null&&(qt=Math.max(qt,0),kn=Math.min(kn,ut.count));let sn=kn-qt;if(sn<0||sn===1/0)return;Qe.setup(ae,ue,Ye,oe,Ze);let Ni,Bt=je;if(Ze!==null&&(Ni=_e.get(Ze),Bt=Ve,Bt.setIndex(Ni)),ae.isMesh)ue.wireframe===!0?(se.setLineWidth(ue.wireframeLinewidth*Fe()),Bt.setMode(te.LINES)):Bt.setMode(te.TRIANGLES);else if(ae.isLine){let pt=ue.linewidth;pt===void 0&&(pt=1),se.setLineWidth(pt*Fe()),ae.isLineSegments?Bt.setMode(te.LINES):ae.isLineLoop?Bt.setMode(te.LINE_LOOP):Bt.setMode(te.LINE_STRIP)}else ae.isPoints?Bt.setMode(te.POINTS):ae.isSprite&&Bt.setMode(te.TRIANGLES);if(ae.isBatchedMesh)Bt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)Bt.renderInstances(qt,sn,ae.count);else if(oe.isInstancedBufferGeometry){let pt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,kc=Math.min(oe.instanceCount,pt);Bt.renderInstances(qt,sn,kc)}else Bt.render(qt,sn)};function ne(P,J,oe){P.transparent===!0&&P.side===Yt&&P.forceSinglePass===!1?(P.side=gn,P.needsUpdate=!0,st(P,J,oe),P.side=yi,P.needsUpdate=!0,st(P,J,oe),P.side=Yt):st(P,J,oe)}this.compile=function(P,J,oe=null){oe===null&&(oe=P),p=ze.get(oe),p.init(),M.push(p),oe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(J.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),P!==oe&&P.traverseVisible(function(ae){ae.isLight&&ae.layers.test(J.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),p.setupLights(v._useLegacyLights);let ue=new Set;return P.traverse(function(ae){let De=ae.material;if(De)if(Array.isArray(De))for(let Ge=0;Ge<De.length;Ge++){let Ye=De[Ge];ne(Ye,oe,ae),ue.add(Ye)}else ne(De,oe,ae),ue.add(De)}),M.pop(),p=null,ue},this.compileAsync=function(P,J,oe=null){let ue=this.compile(P,J,oe);return new Promise(ae=>{function De(){if(ue.forEach(function(Ge){xe.get(Ge).currentProgram.isReady()&&ue.delete(Ge)}),ue.size===0){ae(P);return}setTimeout(De,10)}le.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let me=null;function Ee(P){me&&me(P)}function ge(){Me.stop()}function Te(){Me.start()}let Me=new nm;Me.setAnimationLoop(Ee),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(P){me=P,it.setAnimationLoop(P),P===null?Me.stop():Me.start()},it.addEventListener("sessionstart",ge),it.addEventListener("sessionend",Te),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(J),J=it.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,J,R),p=ze.get(P,M.length),p.init(),M.push(p),ie.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Y.setFromProjectionMatrix(ie),re=this.localClippingEnabled,Q=Xe.init(this.clippingPlanes,re),x=Ne.get(P,m.length),x.init(),m.push(x),pe(P,J,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(z,H),this.info.render.frame++,Q===!0&&Xe.beginShadows();let oe=p.state.shadowsArray;if(ye.render(oe,P,J),Q===!0&&Xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),tt.render(x,P),p.setupLights(v._useLegacyLights),J.isArrayCamera){let ue=J.cameras;for(let ae=0,De=ue.length;ae<De;ae++){let Ge=ue[ae];Oe(x,P,Ge,Ge.viewport)}}else Oe(x,P,J);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(v,P,J),Qe.resetDefaultState(),A=-1,y=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function pe(P,J,oe,ue){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)oe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Y.intersectsSprite(P)){ue&&ce.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ie);let Ge=de.update(P),Ye=P.material;Ye.visible&&x.push(P,Ge,Ye,oe,ce.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Y.intersectsObject(P))){let Ge=de.update(P),Ye=P.material;if(ue&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ce.copy(P.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),ce.copy(Ge.boundingSphere.center)),ce.applyMatrix4(P.matrixWorld).applyMatrix4(ie)),Array.isArray(Ye)){let Ze=Ge.groups;for(let dt=0,ot=Ze.length;dt<ot;dt++){let ut=Ze[dt],qt=Ye[ut.materialIndex];qt&&qt.visible&&x.push(P,Ge,qt,oe,ce.z,ut)}}else Ye.visible&&x.push(P,Ge,Ye,oe,ce.z,null)}}let De=P.children;for(let Ge=0,Ye=De.length;Ge<Ye;Ge++)pe(De[Ge],J,oe,ue)}function Oe(P,J,oe,ue){let ae=P.opaque,De=P.transmissive,Ge=P.transparent;p.setupLightsView(oe),Q===!0&&Xe.setGlobalState(v.clippingPlanes,oe),De.length>0&&Be(ae,De,J,oe),ue&&se.viewport(b.copy(ue)),ae.length>0&&ke(ae,J,oe),De.length>0&&ke(De,J,oe),Ge.length>0&&ke(Ge,J,oe),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Be(P,J,oe,ue){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;let De=$.isWebGL2;j===null&&(j=new pi(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")?Wo:ur,minFilter:Mi,samples:De?4:0})),v.getDrawingBufferSize(he),De?j.setSize(he.x,he.y):j.setSize(pl(he.x),pl(he.y));let Ge=v.getRenderTarget();v.setRenderTarget(j),v.getClearColor(F),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();let Ye=v.toneMapping;v.toneMapping=cr,ke(P,oe,ue),C.updateMultisampleRenderTarget(j),C.updateRenderTargetMipmap(j);let Ze=!1;for(let dt=0,ot=J.length;dt<ot;dt++){let ut=J[dt],qt=ut.object,kn=ut.geometry,sn=ut.material,Ni=ut.group;if(sn.side===Yt&&qt.layers.test(ue.layers)){let Bt=sn.side;sn.side=gn,sn.needsUpdate=!0,rt(qt,oe,ue,kn,sn,Ni),sn.side=Bt,sn.needsUpdate=!0,Ze=!0}}Ze===!0&&(C.updateMultisampleRenderTarget(j),C.updateRenderTargetMipmap(j)),v.setRenderTarget(Ge),v.setClearColor(F,D),v.toneMapping=Ye}function ke(P,J,oe){let ue=J.isScene===!0?J.overrideMaterial:null;for(let ae=0,De=P.length;ae<De;ae++){let Ge=P[ae],Ye=Ge.object,Ze=Ge.geometry,dt=ue===null?Ge.material:ue,ot=Ge.group;Ye.layers.test(oe.layers)&&rt(Ye,J,oe,Ze,dt,ot)}}function rt(P,J,oe,ue,ae,De){P.onBeforeRender(v,J,oe,ue,ae,De),P.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ae.onBeforeRender(v,J,oe,ue,P,De),ae.transparent===!0&&ae.side===Yt&&ae.forceSinglePass===!1?(ae.side=gn,ae.needsUpdate=!0,v.renderBufferDirect(oe,J,ue,ae,P,De),ae.side=yi,ae.needsUpdate=!0,v.renderBufferDirect(oe,J,ue,ae,P,De),ae.side=Yt):v.renderBufferDirect(oe,J,ue,ae,P,De),P.onAfterRender(v,J,oe,ue,ae,De)}function st(P,J,oe){J.isScene!==!0&&(J=we);let ue=xe.get(P),ae=p.state.lights,De=p.state.shadowsArray,Ge=ae.state.version,Ye=Ie.getParameters(P,ae.state,De,J,oe),Ze=Ie.getProgramCacheKey(Ye),dt=ue.programs;ue.environment=P.isMeshStandardMaterial?J.environment:null,ue.fog=J.fog,ue.envMap=(P.isMeshStandardMaterial?ee:E).get(P.envMap||ue.environment),dt===void 0&&(P.addEventListener("dispose",W),dt=new Map,ue.programs=dt);let ot=dt.get(Ze);if(ot!==void 0){if(ue.currentProgram===ot&&ue.lightsStateVersion===Ge)return $t(P,Ye),ot}else Ye.uniforms=Ie.getUniforms(P),P.onBuild(oe,Ye,v),P.onBeforeCompile(Ye,v),ot=Ie.acquireProgram(Ye,Ze),dt.set(Ze,ot),ue.uniforms=Ye.uniforms;let ut=ue.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ut.clippingPlanes=Xe.uniform),$t(P,Ye),ue.needsLights=Xt(P),ue.lightsStateVersion=Ge,ue.needsLights&&(ut.ambientLightColor.value=ae.state.ambient,ut.lightProbe.value=ae.state.probe,ut.directionalLights.value=ae.state.directional,ut.directionalLightShadows.value=ae.state.directionalShadow,ut.spotLights.value=ae.state.spot,ut.spotLightShadows.value=ae.state.spotShadow,ut.rectAreaLights.value=ae.state.rectArea,ut.ltc_1.value=ae.state.rectAreaLTC1,ut.ltc_2.value=ae.state.rectAreaLTC2,ut.pointLights.value=ae.state.point,ut.pointLightShadows.value=ae.state.pointShadow,ut.hemisphereLights.value=ae.state.hemi,ut.directionalShadowMap.value=ae.state.directionalShadowMap,ut.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,ut.spotShadowMap.value=ae.state.spotShadowMap,ut.spotLightMatrix.value=ae.state.spotLightMatrix,ut.spotLightMap.value=ae.state.spotLightMap,ut.pointShadowMap.value=ae.state.pointShadowMap,ut.pointShadowMatrix.value=ae.state.pointShadowMatrix),ue.currentProgram=ot,ue.uniformsList=null,ot}function ht(P){if(P.uniformsList===null){let J=P.currentProgram.getUniforms();P.uniformsList=Ws.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function $t(P,J){let oe=xe.get(P);oe.outputColorSpace=J.outputColorSpace,oe.batching=J.batching,oe.instancing=J.instancing,oe.instancingColor=J.instancingColor,oe.skinning=J.skinning,oe.morphTargets=J.morphTargets,oe.morphNormals=J.morphNormals,oe.morphColors=J.morphColors,oe.morphTargetsCount=J.morphTargetsCount,oe.numClippingPlanes=J.numClippingPlanes,oe.numIntersection=J.numClipIntersection,oe.vertexAlphas=J.vertexAlphas,oe.vertexTangents=J.vertexTangents,oe.toneMapping=J.toneMapping}function He(P,J,oe,ue,ae){J.isScene!==!0&&(J=we),C.resetTextureUnits();let De=J.fog,Ge=ue.isMeshStandardMaterial?J.environment:null,Ye=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:tn,Ze=(ue.isMeshStandardMaterial?ee:E).get(ue.envMap||Ge),dt=ue.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ot=!!oe.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),ut=!!oe.morphAttributes.position,qt=!!oe.morphAttributes.normal,kn=!!oe.morphAttributes.color,sn=cr;ue.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(sn=v.toneMapping);let Ni=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Bt=Ni!==void 0?Ni.length:0,pt=xe.get(ue),kc=p.state.lights;if(Q===!0&&(re===!0||P!==y)){let Zn=P===y&&ue.id===A;Xe.setState(ue,P,Zn)}let Vt=!1;ue.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==kc.state.version||pt.outputColorSpace!==Ye||ae.isBatchedMesh&&pt.batching===!1||!ae.isBatchedMesh&&pt.batching===!0||ae.isInstancedMesh&&pt.instancing===!1||!ae.isInstancedMesh&&pt.instancing===!0||ae.isSkinnedMesh&&pt.skinning===!1||!ae.isSkinnedMesh&&pt.skinning===!0||ae.isInstancedMesh&&pt.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&pt.instancingColor===!1&&ae.instanceColor!==null||pt.envMap!==Ze||ue.fog===!0&&pt.fog!==De||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Xe.numPlanes||pt.numIntersection!==Xe.numIntersection)||pt.vertexAlphas!==dt||pt.vertexTangents!==ot||pt.morphTargets!==ut||pt.morphNormals!==qt||pt.morphColors!==kn||pt.toneMapping!==sn||$.isWebGL2===!0&&pt.morphTargetsCount!==Bt)&&(Vt=!0):(Vt=!0,pt.__version=ue.version);let Pr=pt.currentProgram;Vt===!0&&(Pr=st(ue,J,ae));let Hf=!1,To=!1,Vc=!1,dn=Pr.getUniforms(),Lr=pt.uniforms;if(se.useProgram(Pr.program)&&(Hf=!0,To=!0,Vc=!0),ue.id!==A&&(A=ue.id,To=!0),Hf||y!==P){dn.setValue(te,"projectionMatrix",P.projectionMatrix),dn.setValue(te,"viewMatrix",P.matrixWorldInverse);let Zn=dn.map.cameraPosition;Zn!==void 0&&Zn.setValue(te,ce.setFromMatrixPosition(P.matrixWorld)),$.logarithmicDepthBuffer&&dn.setValue(te,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&dn.setValue(te,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,To=!0,Vc=!0)}if(ae.isSkinnedMesh){dn.setOptional(te,ae,"bindMatrix"),dn.setOptional(te,ae,"bindMatrixInverse");let Zn=ae.skeleton;Zn&&($.floatVertexTextures?(Zn.boneTexture===null&&Zn.computeBoneTexture(),dn.setValue(te,"boneTexture",Zn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ae.isBatchedMesh&&(dn.setOptional(te,ae,"batchingTexture"),dn.setValue(te,"batchingTexture",ae._matricesTexture,C));let Gc=oe.morphAttributes;if((Gc.position!==void 0||Gc.normal!==void 0||Gc.color!==void 0&&$.isWebGL2===!0)&&qe.update(ae,oe,Pr),(To||pt.receiveShadow!==ae.receiveShadow)&&(pt.receiveShadow=ae.receiveShadow,dn.setValue(te,"receiveShadow",ae.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Lr.envMap.value=Ze,Lr.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),To&&(dn.setValue(te,"toneMappingExposure",v.toneMappingExposure),pt.needsLights&&yt(Lr,Vc),De&&ue.fog===!0&&Re.refreshFogUniforms(Lr,De),Re.refreshMaterialUniforms(Lr,ue,L,N,j),Ws.upload(te,ht(pt),Lr,C)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Ws.upload(te,ht(pt),Lr,C),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&dn.setValue(te,"center",ae.center),dn.setValue(te,"modelViewMatrix",ae.modelViewMatrix),dn.setValue(te,"normalMatrix",ae.normalMatrix),dn.setValue(te,"modelMatrix",ae.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Zn=ue.uniformsGroups;for(let Hc=0,L0=Zn.length;Hc<L0;Hc++)if($.isWebGL2){let Wf=Zn[Hc];ct.update(Wf,Pr),ct.bind(Wf,Pr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Pr}function yt(P,J){P.ambientLightColor.needsUpdate=J,P.lightProbe.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function Xt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,J,oe){xe.get(P.texture).__webglTexture=J,xe.get(P.depthTexture).__webglTexture=oe;let ue=xe.get(P);ue.__hasExternalTextures=!0,ue.__hasExternalTextures&&(ue.__autoAllocateDepthBuffer=oe===void 0,ue.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,J){let oe=xe.get(P);oe.__webglFramebuffer=J,oe.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(P,J=0,oe=0){R=P,T=J,w=oe;let ue=!0,ae=null,De=!1,Ge=!1;if(P){let Ze=xe.get(P);Ze.__useDefaultFramebuffer!==void 0?(se.bindFramebuffer(te.FRAMEBUFFER,null),ue=!1):Ze.__webglFramebuffer===void 0?C.setupRenderTarget(P):Ze.__hasExternalTextures&&C.rebindTextures(P,xe.get(P.texture).__webglTexture,xe.get(P.depthTexture).__webglTexture);let dt=P.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(Ge=!0);let ot=xe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ot[J])?ae=ot[J][oe]:ae=ot[J],De=!0):$.isWebGL2&&P.samples>0&&C.useMultisampledRTT(P)===!1?ae=xe.get(P).__webglMultisampledFramebuffer:Array.isArray(ot)?ae=ot[oe]:ae=ot,b.copy(P.viewport),I.copy(P.scissor),O=P.scissorTest}else b.copy(X).multiplyScalar(L).floor(),I.copy(k).multiplyScalar(L).floor(),O=K;if(se.bindFramebuffer(te.FRAMEBUFFER,ae)&&$.drawBuffers&&ue&&se.drawBuffers(P,ae),se.viewport(b),se.scissor(I),se.setScissorTest(O),De){let Ze=xe.get(P.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ze.__webglTexture,oe)}else if(Ge){let Ze=xe.get(P.texture),dt=J||0;te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,Ze.__webglTexture,oe||0,dt)}A=-1},this.readRenderTargetPixels=function(P,J,oe,ue,ae,De,Ge){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ye=Ye[Ge]),Ye){se.bindFramebuffer(te.FRAMEBUFFER,Ye);try{let Ze=P.texture,dt=Ze.format,ot=Ze.type;if(dt!==Cn&&Ue.convert(dt)!==te.getParameter(te.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ut=ot===Wo&&(le.has("EXT_color_buffer_half_float")||$.isWebGL2&&le.has("EXT_color_buffer_float"));if(ot!==ur&&Ue.convert(ot)!==te.getParameter(te.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ot===Gi&&($.isWebGL2||le.has("OES_texture_float")||le.has("WEBGL_color_buffer_float")))&&!ut){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=P.width-ue&&oe>=0&&oe<=P.height-ae&&te.readPixels(J,oe,ue,ae,Ue.convert(dt),Ue.convert(ot),De)}finally{let Ze=R!==null?xe.get(R).__webglFramebuffer:null;se.bindFramebuffer(te.FRAMEBUFFER,Ze)}}},this.copyFramebufferToTexture=function(P,J,oe=0){let ue=Math.pow(2,-oe),ae=Math.floor(J.image.width*ue),De=Math.floor(J.image.height*ue);C.setTexture2D(J,0),te.copyTexSubImage2D(te.TEXTURE_2D,oe,0,0,P.x,P.y,ae,De),se.unbindTexture()},this.copyTextureToTexture=function(P,J,oe,ue=0){let ae=J.image.width,De=J.image.height,Ge=Ue.convert(oe.format),Ye=Ue.convert(oe.type);C.setTexture2D(oe,0),te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,oe.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,oe.unpackAlignment),J.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,ue,P.x,P.y,ae,De,Ge,Ye,J.image.data):J.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,ue,P.x,P.y,J.mipmaps[0].width,J.mipmaps[0].height,Ge,J.mipmaps[0].data):te.texSubImage2D(te.TEXTURE_2D,ue,P.x,P.y,Ge,Ye,J.image),ue===0&&oe.generateMipmaps&&te.generateMipmap(te.TEXTURE_2D),se.unbindTexture()},this.copyTextureToTexture3D=function(P,J,oe,ue,ae=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let De=P.max.x-P.min.x+1,Ge=P.max.y-P.min.y+1,Ye=P.max.z-P.min.z+1,Ze=Ue.convert(ue.format),dt=Ue.convert(ue.type),ot;if(ue.isData3DTexture)C.setTexture3D(ue,0),ot=te.TEXTURE_3D;else if(ue.isDataArrayTexture||ue.isCompressedArrayTexture)C.setTexture2DArray(ue,0),ot=te.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,ue.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,ue.unpackAlignment);let ut=te.getParameter(te.UNPACK_ROW_LENGTH),qt=te.getParameter(te.UNPACK_IMAGE_HEIGHT),kn=te.getParameter(te.UNPACK_SKIP_PIXELS),sn=te.getParameter(te.UNPACK_SKIP_ROWS),Ni=te.getParameter(te.UNPACK_SKIP_IMAGES),Bt=oe.isCompressedTexture?oe.mipmaps[ae]:oe.image;te.pixelStorei(te.UNPACK_ROW_LENGTH,Bt.width),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Bt.height),te.pixelStorei(te.UNPACK_SKIP_PIXELS,P.min.x),te.pixelStorei(te.UNPACK_SKIP_ROWS,P.min.y),te.pixelStorei(te.UNPACK_SKIP_IMAGES,P.min.z),oe.isDataTexture||oe.isData3DTexture?te.texSubImage3D(ot,ae,J.x,J.y,J.z,De,Ge,Ye,Ze,dt,Bt.data):oe.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),te.compressedTexSubImage3D(ot,ae,J.x,J.y,J.z,De,Ge,Ye,Ze,Bt.data)):te.texSubImage3D(ot,ae,J.x,J.y,J.z,De,Ge,Ye,Ze,dt,Bt),te.pixelStorei(te.UNPACK_ROW_LENGTH,ut),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,qt),te.pixelStorei(te.UNPACK_SKIP_PIXELS,kn),te.pixelStorei(te.UNPACK_SKIP_ROWS,sn),te.pixelStorei(te.UNPACK_SKIP_IMAGES,Ni),ae===0&&ue.generateMipmaps&&te.generateMipmap(ot),se.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),se.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,se.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Sh?"display-p3":"srgb",t.unpackColorSpace=bt.workingColorSpace===Jl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===At?Gr:Zp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Gr?At:tn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ku=class extends jo{};Ku.prototype.isWebGL1Renderer=!0;var Zo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Jo=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new G,qr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),r=Rt(r,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ko=class extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ds,Po=new G,Ns=new G,Us=new G,Os=new Le,Lo=new Le,lm=new Je,Ka=new G,Io=new G,$a=new G,mp=new Le,Mu=new Le,gp=new Le,Tl=class extends Ft{constructor(e=new Ko){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ks(t,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new qr(n,3,0,!1)),Ds.setAttribute("uv",new qr(n,2,3,!1))}this.geometry=Ds,this.material=e,this.center=new Le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),lm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Us.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Qa(Ka.set(-.5,-.5,0),Us,o,Ns,r,s),Qa(Io.set(.5,-.5,0),Us,o,Ns,r,s),Qa($a.set(.5,.5,0),Us,o,Ns,r,s),mp.set(0,0),Mu.set(1,0),gp.set(1,1);let a=e.ray.intersectTriangle(Ka,Io,$a,!1,Po);if(a===null&&(Qa(Io.set(-.5,.5,0),Us,o,Ns,r,s),Mu.set(0,1),a=e.ray.intersectTriangle(Ka,$a,Io,!1,Po),a===null))return;let l=e.ray.origin.distanceTo(Po);l<e.near||l>e.far||t.push({distance:l,point:Po.clone(),uv:Br.getInterpolation(Po,Ka,Io,$a,mp,Mu,gp,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Qa(i,e,t,n,r,s){Os.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Lo.x=s*Os.x-r*Os.y,Lo.y=r*Os.x+s*Os.y):Lo.copy(Os),i.copy(e),i.x+=Lo.x,i.y+=Lo.y,i.applyMatrix4(lm)}var xp=new G,_p=new It,vp=new It,Gy=new G,yp=new Je,el=new G,bu=new Hn,Mp=new Je,Su=new Xr,Al=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=id,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingBox.expandByPoint(el)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingSphere.expandByPoint(el)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bu.copy(this.boundingSphere),bu.applyMatrix4(r),e.ray.intersectsSphere(bu)!==!1&&(Mp.copy(r).invert(),Su.copy(e.ray).applyMatrix4(Mp),!(this.boundingBox!==null&&Su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Su)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===id?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;_p.fromBufferAttribute(r.attributes.skinIndex,e),vp.fromBufferAttribute(r.attributes.skinWeight,e),xp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=vp.getComponent(s);if(o!==0){let a=_p.getComponent(s);yp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Gy.copy(xp).applyMatrix4(yp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},$o=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qo=class extends hn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Qt,u=Qt,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bp=new Je,Hy=new Je,wl=class i{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Hy;bp.multiplyMatrices(a,t[s]),bp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qo(t,e,e,Cn,Gi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new $o),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Yr=class extends Ht{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new Je,Sp=new Je,tl=[],Tp=new $n,Wy=new Je,Do=new at,No=new Hn,$s=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Wy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Tp.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Tp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),No.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(No)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(n),e.ray.intersectsSphere(No)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fs),Sp.multiplyMatrices(n,Fs),Do.matrixWorld=Sp,Do.raycast(e,tl);for(let o=0,a=tl.length;o<a;o++){let l=tl[o];l.instanceId=s,l.object=this,t.push(l)}tl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ea=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ap=new G,wp=new G,Ep=new Je,Tu=new Xr,nl=new Hn,Qs=class extends Ft{constructor(e=new Et,t=new ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ap.fromBufferAttribute(t,r-1),wp.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ap.distanceTo(wp);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(r),nl.radius+=s,e.ray.intersectsSphere(nl)===!1)return;Ep.copy(r).invert(),Tu.copy(e.ray).applyMatrix4(Ep);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new G,u=new G,h=new G,f=new G,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,o.start),M=Math.min(g.count,o.start+o.count);for(let v=m,S=M-1;v<S;v+=d){let T=g.getX(v),w=g.getX(v+1);if(c.fromBufferAttribute(p,T),u.fromBufferAttribute(p,w),Tu.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(f);A<e.near||A>e.far||t.push({distance:A,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),M=Math.min(p.count,o.start+o.count);for(let v=m,S=M-1;v<S;v+=d){if(c.fromBufferAttribute(p,v),u.fromBufferAttribute(p,v+1),Tu.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},Rp=new G,Cp=new G,El=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Rp.fromBufferAttribute(t,r),Cp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Rp.distanceTo(Cp);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Rl=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ta=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pp=new Je,$u=new Xr,il=new Hn,rl=new G,Cl=class extends Ft{constructor(e=new Et,t=new ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),il.radius+=s,e.ray.intersectsSphere(il)===!1)return;Pp.copy(r).invert(),$u.copy(e.ray).applyMatrix4(Pp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);rl.fromBufferAttribute(h,p),Lp(rl,p,l,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)rl.fromBufferAttribute(h,g),Lp(rl,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Lp(i,e,t,n,r,s,o){let a=$u.distanceSqToPoint(i);if(a<t){let l=new G;$u.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var dr=class extends hn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Le:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new G,r=[],s=[],o=[],a=new G,l=new Je;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new G)}s[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(en(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(en(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},na=class extends Qn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new Le,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qu=class extends na{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var sl=new G,Au=new wh,wu=new wh,Eu=new wh,jr=class extends Qn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(sl.subVectors(r[0],r[1]).add(r[0]),c=sl);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(sl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=sl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Au.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,p),wu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,p),Eu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),wu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Eu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Au.calc(l),wu.calc(l),Eu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ip(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Xy(i,e){let t=1-i;return t*t*e}function qy(i,e){return 2*(1-i)*i*e}function Yy(i,e){return i*i*e}function Vo(i,e,t,n){return Xy(i,e)+qy(i,t)+Yy(i,n)}function jy(i,e){let t=1-i;return t*t*t*e}function Zy(i,e){let t=1-i;return 3*t*t*i*e}function Jy(i,e){return 3*(1-i)*i*i*e}function Ky(i,e){return i*i*i*e}function Go(i,e,t,n,r){return jy(i,e)+Zy(i,t)+Jy(i,n)+Ky(i,r)}var Pl=class extends Qn{constructor(e=new Le,t=new Le,n=new Le,r=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Go(e,r.x,s.x,o.x,a.x),Go(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eh=class extends Qn{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Go(e,r.x,s.x,o.x,a.x),Go(e,r.y,s.y,o.y,a.y),Go(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends Qn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},th=class extends Qn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends Qn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Vo(e,r.x,s.x,o.x),Vo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends Qn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Vo(e,r.x,s.x,o.x),Vo(e,r.y,s.y,o.y),Vo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Ip(a,l.x,c.x,u.x,h.x),Ip(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Le().fromArray(r))}return this}},nh=Object.freeze({__proto__:null,ArcCurve:Qu,CatmullRomCurve3:jr,CubicBezierCurve:Pl,CubicBezierCurve3:eh,EllipseCurve:na,LineCurve:Ll,LineCurve3:th,QuadraticBezierCurve:Il,QuadraticBezierCurve3:Dl,SplineCurve:Nl}),ih=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new nh[r.type]().fromJSON(r))}return this}},rh=class extends ih{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ll(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Il(this.currentPoint.clone(),new Le(e,t),new Le(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Pl(this.currentPoint.clone(),new Le(e,t),new Le(n,r),new Le(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Nl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new na(e,t,n,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sh=class i extends Et{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=en(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new G,f=new Le,d=new G,g=new G,x=new G,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=t;M++){let v=n+M*u*r,S=Math.sin(v),T=Math.cos(v);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*S,h.y=e[w].y,h.z=e[w].x*T,o.push(h.x,h.y,h.z),f.x=M/t,f.y=w/(e.length-1),a.push(f.x,f.y);let R=l[3*w+0]*S,A=l[3*w+1],y=l[3*w+0]*T;c.push(R,A,y)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let S=v+M*e.length,T=S,w=S+e.length,R=S+e.length+1,A=S+1;s.push(T,w,A),s.push(R,A,w)}this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ul=class i extends sh{constructor(e=1,t=1,n=4,r=8){let s=new rh;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ol=class i extends Et{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new G,u=new Le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},An=class i extends Et{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,x=[],p=n/2,m=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function M(){let S=new G,T=new G,w=0,R=(t-e)/n;for(let A=0;A<=s;A++){let y=[],b=A/s,I=b*(t-e)+e;for(let O=0;O<=r;O++){let F=O/r,D=F*l+a,U=Math.sin(D),N=Math.cos(D);T.x=I*U,T.y=-b*n+p,T.z=I*N,h.push(T.x,T.y,T.z),S.set(U,R,N).normalize(),f.push(S.x,S.y,S.z),d.push(F,1-b),y.push(g++)}x.push(y)}for(let A=0;A<r;A++)for(let y=0;y<s;y++){let b=x[y][A],I=x[y+1][A],O=x[y+1][A+1],F=x[y][A+1];u.push(b,I,F),u.push(I,O,F),w+=6}c.addGroup(m,w,0),m+=w}function v(S){let T=g,w=new Le,R=new G,A=0,y=S===!0?e:t,b=S===!0?1:-1;for(let O=1;O<=r;O++)h.push(0,p*b,0),f.push(0,b,0),d.push(.5,.5),g++;let I=g;for(let O=0;O<=r;O++){let D=O/r*l+a,U=Math.cos(D),N=Math.sin(D);R.x=y*N,R.y=p*b,R.z=y*U,h.push(R.x,R.y,R.z),f.push(0,b,0),w.x=U*.5+.5,w.y=N*.5*b+.5,d.push(w.x,w.y),g++}for(let O=0;O<r;O++){let F=T+O,D=I+O;S===!0?u.push(D,D+1,F):u.push(D+1,D,F),A+=3}c.addGroup(m,A,S===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fl=class i extends An{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zl=class i extends Et{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new G,S=new G,T=new G;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],S),d(t[w+2],T),l(v,S,T,M)}function l(M,v,S,T){let w=T+1,R=[];for(let A=0;A<=w;A++){R[A]=[];let y=M.clone().lerp(S,A/w),b=v.clone().lerp(S,A/w),I=w-A;for(let O=0;O<=I;O++)O===0&&A===w?R[A][O]=y:R[A][O]=y.clone().lerp(b,O/I)}for(let A=0;A<w;A++)for(let y=0;y<2*(w-A)-1;y++){let b=Math.floor(y/2);y%2===0?(f(R[A][b+1]),f(R[A+1][b]),f(R[A][b])):(f(R[A][b+1]),f(R[A+1][b+1]),f(R[A+1][b]))}}function c(M){let v=new G;for(let S=0;S<s.length;S+=3)v.x=s[S+0],v.y=s[S+1],v.z=s[S+2],v.normalize().multiplyScalar(M),s[S+0]=v.x,s[S+1]=v.y,s[S+2]=v.z}function u(){let M=new G;for(let v=0;v<s.length;v+=3){M.x=s[v+0],M.y=s[v+1],M.z=s[v+2];let S=p(M)/2/Math.PI+.5,T=m(M)/Math.PI+.5;o.push(S,1-T)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){let v=o[M+0],S=o[M+2],T=o[M+4],w=Math.max(v,S,T),R=Math.min(v,S,T);w>.9&&R<.1&&(v<.2&&(o[M+0]+=1),S<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function d(M,v){let S=M*3;v.x=e[S+0],v.y=e[S+1],v.z=e[S+2]}function g(){let M=new G,v=new G,S=new G,T=new G,w=new Le,R=new Le,A=new Le;for(let y=0,b=0;y<s.length;y+=9,b+=6){M.set(s[y+0],s[y+1],s[y+2]),v.set(s[y+3],s[y+4],s[y+5]),S.set(s[y+6],s[y+7],s[y+8]),w.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),T.copy(M).add(v).add(S).divideScalar(3);let I=p(T);x(w,b+0,M,I),x(R,b+2,v,I),x(A,b+4,S,I)}}function x(M,v,S,T){T<0&&M.x===1&&(o[v]=M.x-1),S.x===0&&S.z===0&&(o[v]=T/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var eo=class i extends zl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Bl=class i extends zl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zr=class i extends Et{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/r,d=new G,g=new Le;for(let x=0;x<=r;x++){for(let p=0;p<=n;p++){let m=s+p/n*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<r;x++){let p=x*(n+1);for(let m=0;m<n;m++){let M=m+p,v=M,S=M+n+1,T=M+n+2,w=M+1;a.push(v,S,w),a.push(S,T,w)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Jr=class i extends Et{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new G,f=new G,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let M=[],v=m/n,S=0;m===0&&o===0?S=.5/t:m===n&&l===Math.PI&&(S=-.5/t);for(let T=0;T<=t;T++){let w=T/t;h.x=-e*Math.cos(r+w*s)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(r+w*s)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(w+S,1-v),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let v=u[m][M+1],S=u[m][M],T=u[m+1][M],w=u[m+1][M+1];(m!==0||o>0)&&d.push(v,S,w),(m!==n-1||l<Math.PI)&&d.push(S,T,w)}this.setIndex(d),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kr=class i extends Et{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new G,h=new G,f=new G;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,p=d/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,p=(r+1)*(d-1)+g-1,m=(r+1)*(d-1)+g,M=(r+1)*d+g;o.push(x,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var kl=class i extends Et{constructor(e=new Dl(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new Le,u=new G,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function x(){for(let v=0;v<t;v++)p(v);p(s===!1?t:0),M(),m()}function p(v){u=e.getPointAt(v/t,u);let S=o.normals[v],T=o.binormals[v];for(let w=0;w<=r;w++){let R=w/r*Math.PI*2,A=Math.sin(R),y=-Math.cos(R);l.x=y*S.x+A*T.x,l.y=y*S.y+A*T.y,l.z=y*S.z+A*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let S=1;S<=r;S++){let T=(r+1)*(v-1)+(S-1),w=(r+1)*v+(S-1),R=(r+1)*v+S,A=(r+1)*(v-1)+S;g.push(T,w,A),g.push(w,R,A)}}function M(){for(let v=0;v<=t;v++)for(let S=0;S<=r;S++)c.x=v/t,c.y=S/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ct=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jp,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ei=class extends Ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ol(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $y(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qy(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Dp(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function cm(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var pr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oh=class extends pr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zs,endingEnd:zs}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bs:s=e,a=2*t-n;break;case cl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bs:o=e,l=2*n-t;break;case cl:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*p+(1.5+d)*x+.5*g,S=d*p-d*x;for(let T=0;T!==a;++T)s[T]=m*o[u+T]+M*o[c+T]+v*o[l+T]+S*o[h+T];return s}},Vl=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},ah=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ol(t,this.TimeBufferType),this.values=ol(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ol(e.times,Array),values:ol(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case Wr:t=this.InterpolantFactoryMethodLinear;break;case $c:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return $c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&$y(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===$c,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Wr;var mr=class extends ti{};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=js;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends ti{};Gl.prototype.ValueTypeName="color";var Xi=class extends ti{};Xi.prototype.ValueTypeName="number";var lh=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Kt.slerpFlat(s,0,o,c-a,o,c,l);return s}},bi=class extends ti{InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}};bi.prototype.ValueTypeName="quaternion";bi.prototype.DefaultInterpolation=Wr;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends ti{};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=js;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends ti{};qi.prototype.ValueTypeName="vector";var to=class{constructor(e,t=-1,n,r=bh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(t2(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(ti.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=Qy(l);l=Dp(l,1,u),c=Dp(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Xi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,x){if(d.length!==0){let p=[],m=[];cm(d,p,m,g),p.length!==0&&x.push(new h(f,p,m))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let p=[],m=[];for(let M=0;M!==f[g].morphTargets.length;++M){let v=f[g];p.push(v.time),m.push(v.morphTarget===x?1:0)}r.push(new Xi(".morphTargetInfluence["+x+"]",p,m))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(qi,d+".position",f,"pos",r),n(bi,d+".quaternion",f,"rot",r),n(qi,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function e2(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xi;case"vector":case"vector2":case"vector3":case"vector4":return qi;case"color":return Gl;case"quaternion":return bi;case"bool":case"boolean":return mr;case"string":return gr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function t2(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=e2(i.type);if(i.times===void 0){let t=[],n=[];cm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ar={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ch=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},n2=new ch,Yi=class{constructor(e){this.manager=e!==void 0?e:n2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},uh=class extends Error{constructor(e,t){super(e),this.response=t}},ia=class extends Yi{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ar.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:n,onError:r});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ki[e],h=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){M();function M(){h.read().then(({done:v,value:S})=>{if(v)m.close();else{x+=S.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,R=u.length;w<R;w++){let A=u[w];A.onProgress&&A.onProgress(T)}m.enqueue(S),M()}})}}});return new Response(p)}else throw new uh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ar.add(e,c);let u=ki[e];delete ki[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ki[e];if(u===void 0)throw this.manager.itemError(e),c;delete ki[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var hh=class extends Yi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ar.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Xo("img");function l(){u(),ar.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var no=class extends Yi{constructor(e){super(e)}load(e,t,n,r){let s=new hn,o=new hh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},io=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ra=class extends io{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ru=new Je,Np=new G,Up=new G,sa=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Np.setFromMatrixPosition(e.matrixWorld),t.position.copy(Np),Up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Up),t.updateMatrixWorld(),Ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fh=class extends sa{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Zs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Hl=class extends io{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new fh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Op=new Je,Uo=new G,Cu=new G,dh=class extends sa{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Uo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Uo),Cu.copy(n.position),Cu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cu),n.updateMatrixWorld(),r.makeTranslation(-Uo.x,-Uo.y,-Uo.z),Op.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Op)}},Wl=class extends io{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ph=class extends sa{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xr=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Xl=class extends Yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ar.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ar.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),ar.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});ar.add(e,l),s.manager.itemStart(e)}};var mh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){Kt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let o=this._workIndex*s;Kt.multiplyQuaternionsFlat(e,o,e,t,e,n),Kt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){let o=1-r;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*r}}},Eh="\\[\\]\\.:\\/",i2=new RegExp("["+Eh+"]","g"),Rh="[^"+Eh+"]",r2="[^"+Eh.replace("\\.","")+"]",s2=/((?:WC+[\/:])*)/.source.replace("WC",Rh),o2=/(WCOD+)?/.source.replace("WCOD",r2),a2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),l2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),c2=new RegExp("^"+s2+o2+a2+l2+"$"),u2=["material","materials","bones","map"],gh=class{constructor(e,t,n){let r=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i2,"")}static parseTrackName(e){let t=c2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);u2.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=gh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xh=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:zs,endingEnd:zs};for(let c=0;c!==o;++c){let u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Sg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Ag:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case bh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,o=n===Tg;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===bg){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){let a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Bs,r.endingEnd=Bs):(e?r.endingStart=this.zeroSlopeAtStart?Bs:zs:r.endingStart=cl,t?r.endingEnd=this.zeroSlopeAtEnd?Bs:zs:r.endingEnd=cl)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},h2=new Float32Array(1),ql=class extends Wi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let f=r[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;g=new mh(Lt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Vl(new Float32Array(2),new Float32Array(2),1,h2),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,o=typeof e=="string"?to.findByName(r,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=bh),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new xh(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?to.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Yl=class{constructor(e,t,n=0,r=1/0){this.ray=new Xr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new qo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return _h(e,this,n,t),n.sort(Fp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)_h(e[r],this,n,t);return n.sort(Fp),n}};function Fp(i,e){return i.distance-e.distance}function _h(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)_h(r[s],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var so={motel:"Prendre la chambre",vinyl:"Parler \xE0 In\xE9s",diner:"Lire le menu"},Qr={x:0,z:-.85},$l=(i,e)=>Math.abs(i)<=4.94&&e>=-1.08&&e<=3.16&&(Math.abs(i)<2.57||Math.abs(e-.63)<.69);function um(i){let e=new xt,t={},n=new Map,r=new kt,s=new An(.5,.5,1,20),o=16770745,a=13211480,l=6699058,c=2171955;for(let[u,h,f,d]of[["motel","PALMERA",1210228,15830372],["vinyl","MAR\xC9A",4795478,15834162],["diner","BLUEBIRD",2713472,14239555]]){let x=function(M,v,S,T,w,R,A,y=r){n.has(A)||n.set(A,new Ct({color:A,roughness:.65}));let b=new at(y,n.get(A));return b.position.set(M,v,S),b.scale.set(T,w,R),b.receiveShadow=!0,b.castShadow=w>.09,g.add(b),b},p=function(M,v,S,T,w,R,A,y){let b=i(768,144),I=b.getContext("2d");I.fillStyle=A,I.fillRect(0,0,768,144),I.fillStyle=y,I.textAlign="center",I.font="bold 104px sans-serif",I.fillText(R,384,110,740);let O=new dr(b);O.colorSpace=At;let F=new at(new jt(T,w),new St({map:O}));return F.position.set(M,v,S),g.add(F),F},g=t[u]=new xt;e.add(g),x(0,-.12,0,11.4,.22,7.4,l);for(let M=0;M<16;M++)for(let v=0;v<10;v++)x((M-7.5)*.7,-.02,(v-4.5)*.72,.694,.04,.714,u==="diner"?(M+v)%2?o:c:(M+v)%2?12089170:13076320);x(0,1.66,-3.62,11.4,3.32,.19,f);for(let M of[-1,1]){x(M*5.61,1.16,0,.18,2.32,7.22,f);for(let v of[.15,1.7,2.24])x(M*5.49,v,0,.09,.09,7.2,a);x(M*3.71,.19,3.55,3.75,.38,.16,f);for(let v of[-1,2.24])if(x(M*4.18,.39,v,2.65,.78,1.37,l),x(M*4.18,.79,v,2.69,.09,1.42,o),u==="diner")x(M*4.17,1.08,v+Math.sign(v)*.54,2.6,.58,.27,d),x(M*4.17,.89,v,2.6,.18,.92,d);else if(u==="vinyl")for(let S=0;S<5;S++)for(let T=0;T<6;T++)x(M*(3.22+S*.48),1.01,v+T*.17-.45,.43,.48,.055,[d,o,c,f,4232336][(T+S)%5]).rotation.x=-.26;else{x(M*4.17,1.04,v,2.55,.37,1.24,f);for(let S=0;S<3;S++)x(M*(3.39+S*.78),1.3,v,.72,.16,.68,S===1?d:o).rotation.y=.15}for(let v=0;v<4;v++){let S=M*(2.45+v*.79);if(x(S,2.17,-3.5,.74,1.69,.1,a),x(S,2.17,-3.425,.65,1.59,.07,u==="motel"?16426867:o),u==="vinyl")for(let T of[1.8,2.52])x(S,T,-3.36,.59,.056,.59,c,s).rotation.x=Math.PI/2,x(S,T,-3.32,.22,.055,.22,v%2?f:d,s).rotation.x=Math.PI/2;else if(u==="motel")x(S,1.78,-3.36,.65,.76,.07,3704977),x(S,2.48,-3.36,.42,.05,.42,o,s).rotation.x=Math.PI/2;else for(let T=0;T<6;T++)x(S,1.64+T*.2,-3.35,.49,.055,.06,T%3?f:d)}}x(0,.54,-1.92,5.48,1.08,1.04,f);for(let M=-13;M<=13;M++)x(M*.2,.51,-1.39,.05,.94,.045,l);x(0,1.09,-1.92,5.62,.12,1.19,o),x(0,1,-1.36,5.53,.06,.09,a),x(1.63,1.33,-1.92,.76,.36,.6,c),x(1.63,1.56,-2.09,.73,.19,.24,a);for(let M=0;M<6;M++)x(1.38+M*.1,1.52,-1.78,.07,.05,.16,o);if(u==="motel"){for(let M=0;M<8;M++)x(-2+M*.18,1.3,-1.81,.12,.32,.44,M%2?d:f);x(-.63,1.23,-1.7,.24,.16,.24,a,s)}else if(u==="vinyl")x(-1.5,1.22,-1.89,1.28,.14,.95,l),x(-1.58,1.31,-1.89,.84,.05,.84,c,s),x(-1.58,1.35,-1.89,.26,.04,.26,d,s),x(-1.19,1.39,-1.94,.04,.04,.68,o).rotation.y=-.3;else for(let M=0;M<5;M++)x(-1.94+M*.29,1.32,-1.91,.22,.34,.22,M%2?d:a,s);p(0,2.49,-3.48,3.85,.85,h,"#241f35","#ffdb92"),x(0,1.96,-3.46,3.82,.06,.06,d);let m=new Map;for(let M of g.children){if(M.material.map)continue;let v=M.geometry.id+"-"+M.material.id;m.has(v)||m.set(v,[]),m.get(v).push(M)}for(let M of m.values()){if(M.length<2)continue;let v=new $s(M[0].geometry,M[0].material,M.length);M.forEach((S,T)=>{S.updateMatrix(),v.setMatrixAt(T,S.matrix),g.remove(S)}),v.castShadow=M.some(S=>S.castShadow),v.receiveShadow=!0,g.add(v)}p(0,.015,2.98,2.2,.51,"SORTIE","#222639","#ffe5bb").rotation.x=-Math.PI/2}return{root:e,rooms:t,show(u){for(let h in t)t[h].visible=u===h}}}var oo=Object.fromEntries([["port","Port Calderhook","P",-260,-170,0,16,12],["farm","Copperhay","C",-324,-425,-16,0,21],["lake","Lake Aldercrest","A",-305,-728,-16,0,34],["beach","Doraluna Beach","L",412,-284,16,0,16]].map(([i,e,t,n,r,s,o,a],l)=>[i,{id:i,name:e,short:e,icon:t,cx:n,cz:r,dx:s,dz:o,time:a,x:n+s,z:r+o,face:Math.atan2(s,o),bit:1<<l,task:"Explorer "+e,act:"Voir la halte"}])),Ln=Object.values(oo),ao=Ln.map(i=>[i.cx+i.dx*1.45,i.cz+i.dz*1.45,i.dx?9:18,i.dx?18:9,8,"station"]),Si=[[[0,-46],[0,-83],[-12,-123],[-63,-148],[-130,-165],[-205,-170],[-260,-170],[-299,-173],[-332,-201],[-345,-266],[-319,-330],[-324,-381],[-324,-425],[-324,-469],[-288,-548],[-332,-617],[-305,-681],[-305,-728]],[[142,-46],[142,-87],[161,-125],[217,-149],[308,-158],[374,-186],[410,-218],[412,-251],[412,-284]]].map((i,e)=>{let t=new jr(i.map(([n,r])=>new G(n,0,r)));return t.arcLengthDivisions=1200,t.getSpacedPoints(Math.ceil(t.getLength()/5)).map(({x:n,z:r},s)=>({x:n,z:r,i:s,j:e}))}),Ql=new Map,hm=(i,e)=>Math.floor(i/32)*1024+Math.floor(e/32);for(let i of Si)for(let e of i)for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++){let r=hm(e.x+32*t,e.z+32*n);Ql.has(r)||Ql.set(r,[]),Ql.get(r).push(e)}function Ch(i,e){let t=1/0,n;for(let r of Ql.get(hm(i,e))||[]){let s=(i-r.x)**2+(e-r.z)**2;s<t&&(n=r,t=s)}return n}function _r(i,e,t=!1){let n=Ch(i,e);if(!n)return 1/0;let r=1/0;for(let s of[n.i-1,n.i+1]){let o=Si[n.j][s];if(!o)continue;let a=o.x-n.x,l=o.z-n.z,c=i-n.x,u=e-n.z,h=Math.min(1,Math.max(0,(a*c+l*u)/(a*a+l*l)));r=Math.min(r,Math.hypot(c-h*a,u-h*l)-(t?8.1:n.j?5:6))}for(let s of Ln)r=Math.min(r,Math.hypot(i-s.cx,e-s.cz)-(t?31.5:13.5));return r}function fm(i,e){return Ln.find(t=>Math.hypot(i-t.cx,e-t.cz)<40)?.name||(i>85?"Viaduc de Doraluna":e<-506?"Route des cimes":e<-246?"Vall\xE9e de Copperhay":"Route du port")}function ec(i,e,t,n){if(!e)return[];if(i.z>=-48&&e.z>=-48)return t(i,e);let r=i.z<-48?Ch(i.x,i.z):null,s=e.z<-48?Ch(e.x,e.z):null,o=[];r&&s&&r.j===s.j?(o=Si[r.j].slice(Math.min(r.i,s.i),Math.max(r.i,s.i)+1),r.i>s.i&&o.reverse()):(r&&o.push(...Si[r.j].slice(0,r.i+1).reverse()),s&&o.push(...Si[s.j].slice(0,s.i+1)));let a=[],l=i;for(let c of[...o,e]){if(c!==e&&n&&!n(c.x,c.z))continue;let u=n||l.z>=-46&&c.z>=-46?t(l,c):[c];if(!u.length)return[];a.push(...u),l=c}return a}var Ph=i=>Ln.filter(e=>i.stamps&e.bit).length;function dm(i,e,t,n){return!i.ticket||i.home||e.seat||e.door||Math.hypot(t.x-i.x,t.z-i.z)>1.8||!!t.bit==!!n.bit?!1:(Object.assign(i,{x:n.x,z:n.z,angle:n.face??-Math.PI/2,mins:i.mins+(t.time||n.time)}),i.yaw=Math.PI-i.angle,!0)}function Lh(i,e,t,n,r){i.beginPath();for(let s of t)i.lineTo(...e(s.x,s.z));i.lineWidth=n,i.strokeStyle=r,i.stroke()}function lo(i,e,t,n,r){i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()}function Ih(i,e,t,n=!1){i.save(),i.lineCap=i.lineJoin="round",n&&Lh(i,e,Si[0],85*t,"#7eb7a2");for(let r of Ln)lo(i,...e(r.cx,r.cz),32*t,"#e1c49b");for(let[r,s]of[[17,"#e1c49b"],[11,"#58616a"],[.45,"#ffe4a8"]]){for(let o of Si)Lh(i,e,o,r*t,s);if(r===11)for(let o of Ln)lo(i,...e(o.cx,o.cz),13.55*t,s)}i.fillStyle="#884838";for(let[r,s,o,a]of ao)i.fillRect(...e(r-o/2,s-a/2),o*t,a*t);i.restore()}function pm(i,e,t,n,r,s){let o=i.getContext("2d"),a=.94,l=(u,h)=>[484+(u-28)*a,434+(h+355)*a];o.fillStyle="#145663",o.fillRect(0,0,968,868),Ih(o,l,a,!0),o.fillStyle="#dfbf94",o.fillRect(...l(-33,-50),192*a,99*a),n?.length&&Lh(o,l,[e,...n],5,"#ffcc57");let c=[...Ln,{name:"Miraluz",x:63,z:0,icon:"M"}];o.font="bold 30px sans-serif",o.textBaseline="middle";for(let u of c){let[h,f]=l(u.x,u.z),d=u.x<0?1:-1;lo(o,h,f,27,"#102b36"),lo(o,h,f,23,u.id===t?"#ffcd56":"#fff1cc"),o.textAlign="center",o.fillStyle="#102b36",o.fillText(e.stamps&u.bit?"\u2713":u.icon,h,f+2),o.textAlign=d===1?"left":"right",o.lineWidth=9,o.strokeStyle="#123642",o.fillStyle="#fff1cc",o.strokeText(u.name,h+d*36,f),o.fillText(u.name,h+d*36,f)}lo(o,...l(e.x,e.z),11,"#122c36"),lo(o,...l(e.x,e.z),8,"#69ffe7"),i.onclick=u=>{let h=i.getBoundingClientRect();for(let f of c){let[d,g]=l(f.x,f.z),x=((u.clientX-h.left)*968/h.width-d)*(f.x<0?1:-1);if(Math.abs((u.clientY-h.top)*868/h.height-g)<39&&x>=-36&&x<44+o.measureText(f.name).width)return f.id?r(f.id):s()}}}function es(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Et,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=mm(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=mm(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function mm(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.array.length}let o=new e(s),a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;let l=new Ht(o,t,n);return r!==void 0&&(l.gpuType=r),l}function Dh(i,e){if(e===jp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===oa||e===Zl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===oa)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var tc=class extends Yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Qh(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=xr.extractUrlBase(e);o=xr.resolveURL(c,this.path)}else o=xr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ia(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ym){try{o[gt.KHR_BINARY_GLTF]=new ef(e)}catch(h){r&&r(h);return}s=JSON.parse(o[gt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new lf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case gt.KHR_MATERIALS_UNLIT:o[h]=new zh;break;case gt.KHR_DRACO_MESH_COMPRESSION:o[h]=new tf(s,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:o[h]=new nf;break;case gt.KHR_MESH_QUANTIZATION:o[h]=new rf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function f2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fh=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new We(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],tn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $r(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Wl(u),c.distance=h;break;case"spot":c=new Hl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,yr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},zh=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return St}extendParams(e,t,n){let r=[];e.color=new We(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],tn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,At))}return Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},kh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(a,a)}return Promise.all(s)}},Vh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],tn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,At)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Hh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Wh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],tn),Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},qh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],tn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,At)),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Jh=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Kh=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},$h=class{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},Qh=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==ii.TRIANGLES&&c.mode!==ii.TRIANGLE_STRIP&&c.mode!==ii.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let x=new Je,p=new G,m=new Kt,M=new G(1,1,1),v=new $s(g.geometry,g.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&M.fromBufferAttribute(l.SCALE,S),v.setMatrixAt(S,x.compose(p,m,M));for(let S in l)if(S==="_COLOR_0"){let T=l[S];v.instanceColor=new Yr(T.array,T.itemSize,T.normalized)}else S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"&&g.geometry.setAttribute(S,l[S]);Ft.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},ym="glTF",aa=12,gm={JSON:1313821514,BIN:5130562},ef=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,aa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-aa,s=new DataView(e,aa),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===gm.JSON){let c=new Uint8Array(e,aa+o,a);this.content=n.decode(c)}else if(l===gm.BIN){let c=aa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},tf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=of[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=of[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=co[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}h(d)},a,c,tn,f)})})}},nf=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},rf=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},nc=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,x=g-c,p=-2*d+3*f,m=d-f,M=1-p,v=m-f+h;for(let S=0;S!==a;S++){let T=o[x+S+a],w=o[x+S+l]*u,R=o[g+S+a],A=o[g+S]*u;s[S]=M*T+v*w+p*R+m*A}return s}},d2=new Kt,sf=class extends nc{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return d2.fromArray(s).normalize().toArray(s),s}},ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},co={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xm={9728:Qt,9729:un,9984:ll,9985:yh,9986:Oo,9987:Mi},_m={33071:Tn,33648:Ho,10497:di},Nh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},of={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},p2={CUBICSPLINE:void 0,LINEAR:Wr,STEP:js},Uh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function m2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),i.DefaultMaterial}function ts(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function g2(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function x2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _2(i){let e,t=i.extensions&&i.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Oh(t.attributes):e=i.indices+":"+Oh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Oh(i.targets[n]);return e}function Oh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function af(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function v2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var y2=new Je,lf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new f2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,s=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||r&&s<98?this.textureLoader=new no(this.options.manager):this.textureLoader=new Xl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ia(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return ts(s,a,r),yr(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(xr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Nh[r.type],a=co[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Ht(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Nh[r.type],c=co[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,p;if(d&&d!==h){let m=Math.floor(f/d),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,v=t.cache.get(M);v||(x=new c(a,m*d,r.count*d/u),v=new Ks(x,d/u),t.cache.add(M,v)),p=new qr(v,l,f%d/u,g)}else a===null?x=new c(r.count*l):x=new c(a,f,r.count*l),p=new Ht(x,l,g);if(r.sparse!==void 0){let m=Nh.SCALAR,M=co[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,S=r.sparse.values.byteOffset||0,T=new M(o[1],v,r.sparse.count*m),w=new c(o[2],S,r.sparse.count*l);a!==null&&(p=new Ht(p.array.slice(),p.itemSize,p.normalized));for(let R=0,A=T.length;R<A;R++){let y=T[R];if(p.setX(y,w[R*l]),l>=2&&p.setY(y,w[R*l+1]),l>=3&&p.setZ(y,w[R*l+2]),l>=4&&p.setW(y,w[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=xm[f.magFilter]||un,u.minFilter=xm[f.minFilter]||Mi,u.wrapS=_m[f.wrapS]||di,u.wrapT=_m[f.wrapT]||di,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let p=new hn(x);p.needsUpdate=!0,f(p)}),t.load(xr.resolveURL(h,s.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),h.userData.mimeType=o.mimeType||v2(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[gt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ta,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ea,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ct}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[gt.KHR_MATERIALS_UNLIT]){let h=r[gt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],tn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,At)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Yt);let u=s.alphaMode||Uh.OPAQUE;if(u===Uh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Uh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==St&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Le(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==St&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==St){let h=s.emissiveFactor;a.emissive=new We().setRGB(h[0],h[1],h[2],tn)}return s.emissiveTexture!==void 0&&o!==St&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,At)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),yr(h,s),t.associations.set(h,{materials:e}),s.extensions&&ts(r,h,s),h})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return vm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=_2(c),h=r[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=vm(new Et,c,t),r[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?m2(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],p=o[d],m,M=c[d];if(p.mode===ii.TRIANGLES||p.mode===ii.TRIANGLE_STRIP||p.mode===ii.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new Al(x,M):new at(x,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ii.TRIANGLE_STRIP?m.geometry=Dh(m.geometry,Zl):p.mode===ii.TRIANGLE_FAN&&(m.geometry=Dh(m.geometry,oa));else if(p.mode===ii.LINES)m=new El(x,M);else if(p.mode===ii.LINE_STRIP)m=new Qs(x,M);else if(p.mode===ii.LINE_LOOP)m=new Rl(x,M);else if(p.mode===ii.POINTS)m=new Cl(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&x2(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),yr(m,s),p.extensions&&ts(r,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&ts(r,h[0],s),h[0];let f=new xt;s.extensions&&ts(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Gt($p.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new fr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Je;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wl(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],g=r.samplers[d.sampler],x=d.target,p=x.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,M=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],p=h[4],m=[];for(let M=0,v=f.length;M<v;M++){let S=f[M],T=d[M],w=g[M],R=x[M],A=p[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let y=n._createAnimationTracks(S,T,w,R,A);if(y)for(let b=0;b<y.length;b++)m.push(y[b])}return new to(s,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,y2)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new $o:c.length>1?u=new xt:c.length===1?u=c[0]:u=new Ft,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),yr(u,s),s.extensions&&ts(n,u,s),s.matrix!==void 0){let h=new Je;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new xt;n.name&&(s.name=r.createUniqueName(n.name)),yr(s,n),n.extensions&&ts(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof Pn||f instanceof hn)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];vr[s.path]===vr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(vr[s.path]){case vr.weights:c=Xi;break;case vr.rotation:c=bi;break;case vr.position:case vr.scale:c=qi;break;default:n.itemSize===1?c=Xi:c=qi;break}let u=r.interpolation!==void 0?p2[r.interpolation]:Wr,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+vr[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=af(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof bi?sf:nc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function M2(i,e,t){let n=e.attributes,r=new $n;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new G(l[0],l[1],l[2]),new G(c[0],c[1],c[2])),a.normalized){let u=af(co[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new G,l=new G;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=af(co[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new Hn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function vm(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=of[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return bt.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),yr(i,e),M2(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?g2(i,e.targets,t):i})}var la=158,Ti=[52,96,142],ji=[[-41,4],[-19.75,4.25],[17,4.5],[39.5,4]],Mr=[[38,-35,11,18,14,"hotel"],[39,-2,10,19,9,"salon"],[38,34,11,19,10,"cafe"],[66,-30.5,13,9,10,"florist"],[82,-30.5,14,9,17,"suites"],[73,7,23,7,5.5,"market"],[73,-6,5.4,5.4,2.4,"fountain"],[66,28.5,12,10,8,"bakery"],[82,28.5,13,10,13,"post"],[119,-30.5,27,9.5,7,"gym"],[111,-1.5,13,19,22,"bank"],[128,-1.5,12,19,10,"auto"],[119,29,28,10,12,"radio"],[153,-30,7,22,15,"east"],[153,-1,7,17,19,"east"],[153,30,7,24,11,"east"]],rc=[...Ti.flatMap(i=>[-25.6,23.1].map(e=>[i-6.2,e,.17,.17,6,"lamp"])),...[-1,1].flatMap(i=>[[73+i*5.87,3.01,9.32,1.08,1.25,"fruit"],[119+i*5.7,-25.1,.56,.56,2.1,"bag"]])],Zi=[36,44,60,86,104,135,148].flatMap(i=>[-13.65,10.96].map(e=>[i,e])),hf=(i,e)=>e<-48?fm(i,e):i<32?"Front de mer":i<96?"Las Flores":"Santa Luz",ff={market:{x:73,z:1.55,name:"March\xE9 Las Flores",short:"March\xE9",icon:"F",task:"Retrouver Rosa au march\xE9",act:"Parler \xE0 Rosa",face:0},gym:{x:119,z:-24.5,name:"Boxe Santa Luz",short:"Boxe",icon:"G",task:"R\xE9cup\xE9rer la cassette",act:"Voir le coach",face:Math.PI},radio:{x:119,z:22.8,name:"Radio Sol 97.7",short:"Radio",icon:"S",task:"Livrer la cassette \xE0 Radio Sol",act:"Sonner au studio",face:0}};function bm(i,e){if(e<-48)return _r(i,e);let t=Math.min(Math.abs(i)-6,Math.abs(e-17)-4.5,Math.abs(e+19.75)-4.25,Math.max(Math.abs(Math.abs(i)-27.18)-2.11,-19.75-e,e-17));return i<44?t:Math.min(t,Math.abs(i-52)-5,Math.abs(i-96)-5,Math.abs(i-142)-5,Math.max(52-i,i-142,Math.min(Math.abs(e+41),Math.abs(e-39.5))-4))}var df=[];function cf(i,e,t,n){df.push([{x:i,z:e},{x:t,z:n}])}var ic=[-27.18,0,27.18,...Ti];for(let[i]of ji){let e=i===-41||i===39.5;for(let t=e?3:0;t<ic.length-1;t++)cf(ic[t],i,ic[t+1],i);e||cf(142,i,148,i)}for(let i of ic){let e=i===0?[-46,-19.75,17,46]:i<32?[-19.75,17]:[-41,-19.75,17,39.5];for(let t=1;t<e.length;t++)cf(i,e[t-1],i,e[t])}var uf=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function Mm(i){let e,t=1/0;for(let n of df){let[r,s]=n,o={x:Math.min(s.x,Math.max(r.x,i.x)),z:Math.min(s.z,Math.max(r.z,i.z))},a=uf(o,i);a<t&&(t=a,e={pair:n,q:o})}return e}function ca(i,e){return ec(i,e,b2)}function b2(i,e){if(!e)return[];let t=Mm(i),n=Mm(e===ff.market?{x:i.x<75?52:96,z:1.55}:e);if(t.pair===n.pair)return[t.q,n.q,e];let r=a=>a.x+":"+a.z,s=new Set,o=[{p:t.q,c:0,path:[]}];for(;o.length;){o.sort((u,h)=>h.c-u.c);let{p:a,c:l,path:c}=o.pop();if(!s.has(r(a))){if(s.add(r(a)),c=[...c,a],a===n.q||uf(a,n.q)<.001)return[...c,e];for(let u of df)if(!(!(a===t.q&&u===t.pair)&&!u.some(h=>r(h)===r(a))))for(let h of u===n.pair?[n.q]:u)s.has(r(h))||o.push({p:h,c:l+uf(a,h),path:c})}}return[]}var Dt={motel:{x:-11.65,z:-1.6,name:"Motel Palmera",short:"Motel",icon:"M",task:"Trouver une chambre",act:"Entrer au motel",price:24},phone:{x:10,z:-10.5,name:"Cabine t\xE9l\xE9phonique",short:"Cabine",icon:"T",task:"Appeler la maison",act:"D\xE9crocher"},vinyl:{x:11.55,z:-34,name:"Disques Mar\xE9a",short:"Disquaire",icon:"D",task:"Chercher du travail",act:"Parler \xE0 In\xE9s"},diner:{x:11.6,z:4.7,name:"Diner Bluebird",short:"Diner",icon:"R",task:"Manger au Bluebird",act:"Lire le menu",price:6},station:{x:-11.6,z:33,name:"Gare routi\xE8re",short:"Gare",icon:"B",task:"Acheter le pass",act:"Au guichet",price:10},pier:{x:-30,z:17,name:"Quai des P\xE9licans",short:"Quai",icon:"Q",task:"Regarder la baie",act:"Sur le quai"},...ff,...oo},br=[[-18.8,34,11.6,23,5.1,"depot"],[-19,-1.7,12,25,9.3,"motel"],[-19,-35.7,12,19,12,"club"],[19,34.1,12,22,10,"cinema"],[18.4,5.1,10.8,12.4,4.7,"diner"],[19,-8.7,12,11,8.4,"bar"],[19,-35.7,12,19,7.4,"shop"]],In=[[-4.7,38,2.1,10.4,"bus"],[-4.74,24,1.96,4.85,0],[-4.74,7.6,1.96,4.85,2],[-4.74,-11,1.96,4.85,3],[4.74,-2.5,1.96,4.85,1],[4.74,-37.4,1.96,4.85,4],[4.74,31,1.96,4.85,0],[-4.74,-30,1.96,4.85,5],[4.74,42,1.96,4.85,2]],Xn=In.map(i=>[...i]),ri=[],Sr=[];for(let i of[-1,1]){for(let e of[-44,-32,-14,0,10,26,43])ri.push([i*6.92,e+.38*i]);for(let e of[-38,-7,7,31])Sr.push([i*6.42,e]);for(let e of[-45,-39,-28,-12,-4,6,25,35,44])ri.push([i*(Math.abs(e)<14?30.9:28.7),e+.5*i])}var ns=[[-8.3,29],[-8.3,-10.9],[8.3,37],[8.3,-30],[-29.7,5],[-29.7,-8]],uo=[...ao,...br,...Mr,...rc,...Zi.map(([i,e])=>[i,e,.56,.56]),...In,...ri.map(([i,e])=>[i,e,.56,.56]),...Sr.map(([i,e])=>[i,e,.29,.29]),...ns.map(([i,e])=>[i,e,.68,2.05]),[11.15,-10.52,1,1.1],[12.35,1,1.25,1.55],[12.35,8.5,1.25,1.55],[-11.65,5.6,.4,.4],[-11.65,-.9,.4,.4],[-11.65,-10.9,.4,.4],...Array.from({length:6},(i,e)=>[11.3,-49+e*17,.22,.22])],sc=[[-1,-1.98,.16,3.05],[-1,2.6,.16,1.96],[-4.75,-1.45,1.95,3.03],[-2.78,-2.42,1.6,1],[-5,1.6,1.25,.76],[2.46,-2.6,6.1,1.25],[2,-.5,2.25,1.25],[5.3,-1.36,1.2,1.2],[-1.72,-1.7,.42,.42]],pf=[[-2.75,-1.05,"Ouvrir le carnet bleu","Lire"],[-3.88,1.45,"Fermer le sac de sport","Fermer le sac"],[2,.82,"Prendre le caf\xE9 avec maman","S\u2019asseoir"],[4.28,-.48,"D\xE9crocher le t\xE9l\xE9phone rouge","D\xE9crocher"],[5,1.75,"Dire au revoir et partir","Ouvrir la porte"]].map(([i,e,t,n])=>({x:i,z:e,task:t,act:n,icon:"\u2726",name:t})),lt=(i,e,t)=>Math.max(e,Math.min(t,i)),_t=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Pt=(i,e,t)=>i+(e-i)*t,_n=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t;function xn(i,e,t=!1,n=t?.25:.31){if(t==="shop")return $l(i,e);if(!t&&e<-48){if(_r(i,e,!0)>0)return!1}else if(i<(t?-5.55:-31.1)||i>(t?5.55:la)||Math.abs(e)>(t?3.04:48))return!1;for(let r of t?sc:uo)if(Math.abs(i-r[0])<r[2]*.5+n&&Math.abs(e-r[1])<r[3]*.5+n)return!1;return!0}function ua(i,e,t){let n=t?.25:.31,r=e.x-i.x,s=e.z-i.z;if(!t&&Math.min(i.z,e.z)<-48){let o=Math.ceil(Math.hypot(r,s)/.4);for(let a=1;a<o;a++)if(i.z+s*a/o<-48&&_r(i.x+r*a/o,i.z+s*a/o,!0)>0)return!1}for(let o of t?sc:uo){let a=o[0]-i.x,l=o[1]-i.z,c=o[2]*.5+n,u=o[3]*.5+n;if(!r&&Math.abs(a)>=c||!s&&Math.abs(l)>=u)continue;let h=0,f=1;if(r){let d=a/r,g=c/Math.abs(r);h=Math.max(h,d-g),f=Math.min(f,d+g)}if(s){let d=l/s,g=u/Math.abs(s);h=Math.max(h,d-g),f=Math.min(f,d+g)}if(h<f-1e-10)return!1}return!0}function is(i,e,t=!1){return t?Sm(i,e,!0):xn(e.x,e.z)?_t(i,e)<35&&ua(i,e,!1)?[e]:ec(i,e,Sm,xn):[]}function Sm(i,e,t=!1){if(!xn(e.x,e.z,t))return[];if(ua(i,e,t))return[e];let n=t?.19:.66,r=[{x:i.x,z:i.z,u:0,v:0,c:0,f:0}],s=new Set,o=new Map;for(let a=0;a<5e4&&r.length;a++){let l=0;for(let h=1;h<r.length;h++)r[h].f<r[l].f&&(l=h);let c=r[l];r[l]=r[r.length-1],r.pop();let u=c.u*4096+c.v;if(!s.has(u)){if(s.add(u),_t(c,e)<n*5&&ua(c,e,t)){let h=[e];for(;c.prev;)h.push({x:c.x,z:c.z}),c=c.prev;let f=[],d=i;for(;h.length;){let g=0;for(;g<h.length-1&&!ua(d,h[g],t);)g++;d=h[g],f.push(d),h.length=g}return f}for(let[h,f]of[[1,0],[-1,0],[0,1],[0,-1],[-1,1],[1,1],[-1,-1],[1,-1]]){let d=c.u+h,g=c.v+f,x=i.x+d*n,p=i.z+g*n,m=d*4096+g;if(s.has(m)||!xn(x,p,t)||!ua(c,{x,z:p},t))continue;let M=c.c+Math.hypot(h,f)*n;M>=(o.get(m)??1/0)||(o.set(m,M),r.push({x,z:p,u:d,v:g,c:M,f:M+Math.hypot(x-e.x,p-e.z)*1.23,prev:c}))}}}return[]}function ho(i=!1,e=-1){return{version:2,home:i,choice:e,x:i?-3:-9.45,z:i?.5:36.4,angle:i?2.9:Math.PI,yaw:0,mins:i?346:1112,money:40,step:0,room:!1,call:!1,job:"none",meal:!1,ticket:!1,view:!1}}function rs(i){return i.home?"home":i.room?i.call?i.job==="none"?"vinyl":i.job==="carry"?"motel":i.film===1?"station":i.film===2?"pier":i.runTape===1?"gym":i.runTape===2?"radio":null:"phone":"motel"}var wn=(i,e)=>e==="home"?pf[i.step]:Dt[e],ss=(i,e)=>i.film===1&&e==="station"?"Demander la pellicule au chauffeur":i.film===2&&e==="pier"?"Rapporter la pellicule \xE0 Tom\xE1s":e==="station"&&i.ticket?"Prendre le car":e==="motel"&&i.job==="carry"?"Livrer les disques au motel":wn(i,e)?.task||(i.z<-48?"Explorer Santa Velora":"Explorer Miraluz");function En(i,e){let t=n=>{i.money-=n};if(i.home)return!1;if(e==="motel"&&!i.room&&i.money>=24)t(24),i.room=!0;else if(e==="phone"&&i.room&&!i.call)i.call=!0;else if((e==="carry"||e==="auto")&&i.call&&i.job==="none")i.job=e,e==="auto"&&(t(-8),i.mins+=18);else if(e==="deliver"&&i.job==="carry")i.job="done",t(-12);else if(e==="diner"&&!i.meal&&i.money>=6)i.meal=!0,t(6),i.mins+=6;else if(e==="station"&&!i.ticket&&i.money>=10)i.ticket=!0,t(10);else if(e==="takeRun"&&!i.runTape&&["done","auto"].includes(i.job))i.runTape=1;else if(e==="getTape"&&i.runTape===1)i.runTape=2;else if(e==="airTape"&&i.runTape===2)i.runTape=3,t(-15);else if(e==="film"&&!i.film&&i.runTape===3)i.film=1;else if(e==="collect"&&i.film===1)i.film=2;else if(e==="paid"&&i.film===2)i.film=3,t(-5);else if(e==="gift"&&i.film===2)i.film=4;else if(e==="pier"&&!i.view)i.view=!0;else return!1;return!0}var mf=["Maman n\u2019a pas cru ton histoire de cl\xE9s.","Ta s\u0153ur a compris que tu cachais quelque chose.","Maman a promis de rentrer avec Ruth."],Tm=[[["Maman","Attends. Ta s\u0153ur reste avec moi. Tu peux r\xE9p\xE9ter ce que le type de la station voulait ce matin ?"],["Jayley","\u2026 C\u2019\xE9tait pas la station."],["Ta s\u0153ur","On sait, Jay. On voulait juste que tu nous le dises."]],[["Ta s\u0153ur","Maman croit que je vais chercher un crayon. Alors t\u2019as trente secondes. C\u2019\xE9tait qui, le type au t\xE9l\xE9phone ?"],["Jayley","Quelqu\u2019un qui voulait me faire peur."],["Ta s\u0153ur","\xC7a a march\xE9 sur moi. La prochaine fois, fais-moi rire apr\xE8s."]],[["Maman","Je suis rentr\xE9e avec Ruth. Elle a pris deux rues de plus pour v\xE9rifier que personne ne nous suivait."],["Jayley","Tu lui diras merci."],["Maman","Je lui dirai quand elle aura fini de piquer dans ton g\xE2teau. Tu as un toit, au moins ?"],["Jayley","Chambre douze. Et la mer, si je me penche beaucoup."]]];function ha(i){return i?.version===2&&(i.film===void 0||i.runTape===3&&[1,2,3,4].includes(i.film))&&(i.stamps===void 0||Number.isInteger(i.stamps)&&i.stamps>=0&&i.stamps<=15)&&Number.isInteger(i.step)&&i.step>=0&&i.step<5&&Number.isInteger(i.choice)&&i.choice>=(i.home&&i.step>=4||i.call?0:-1)&&i.choice<3&&[i.x,i.z,i.mins,i.yaw,i.angle,i.money].every(Number.isFinite)&&xn(i.x,i.z,i.home)&&["auto","carry","none","done"].includes(i.job)&&(!i.call||i.room)&&(!i.home||!i.room)&&(i.job==="none"||i.call)&&[void 0,0,1,2,3].includes(i.runTape)&&(!i.runTape||["done","auto"].includes(i.job))&&i.money===(i.film===3?5:0)+(i.runTape===3?15:0)+40-24*i.room-6*i.meal-10*i.ticket+(i.job==="auto"?8:i.job==="done"?12:0)}function Am(){let i=new xt,e=new kt,t={};function n(d,g,x,p,m,M,v,S=i){let T=new at(e,t[v]??=new Ct({color:v}));return T.scale.set(p,m,M),T.position.set(d,g,x),S.add(T),T.castShadow=T.receiveShadow=!0,T}let r=10180152,s=5254697,o=16770477,a=2389111,l=13121832;n(0,-.24,0,12.3,.46,7.3,s);for(let d=0;d<24;d++)for(let g=0;g<14;g++)n(d/2-5.75,-.035,g/2-3.25,.497,.07,.497,d<10?[13142357,12090442][d%2]:[15320215,5470324][(d+g)%2]);for(let d=0;d<48;d++)n(d/4-5.875,1.35,-3.56,.248,2.7,.18,d%2?r:11233350);for(let d of[-3.6,2.4]){n(d,1.65,-3.41,2.6,1.7,.14,s),n(d,1.65,-3.3,2.42,1.55,.1,10082012);for(let g=-1;g<2;g++)n(d+g*.72,1.25,-3.23,.86,.81,.04,4351096).rotation.z=.76;n(d,1.1,-3.17,2.45,.42,.04,a),n(d,1.68,-3.12,.07,1.55,.07,o),n(d,1.7,-3.12,2.43,.07,.07,o)}n(-1,1,-2,.15,2,3,s),n(-1,.52,2.55,.15,1.04,1.9,s),n(-4.75,.28,-1.45,1.85,.56,3,o),n(-4.75,.63,-2.46,1.34,.2,.6,16774106),n(-4.75,.58,-1.12,1.91,.16,2.05,a);for(let d=0;d<5;d++)n(-4.75,.67,-1.85+d*.35,1.91,.02,.055,15706188);n(-2.78,.41,-2.42,1.6,.82,1,r),n(-2.75,.88,-2.3,.65,.1,.76,1200485).rotation.y=-.2,n(-4.6,.02,1.75,2.6,.03,2,10763818);for(let d of[1,2.5])n(-4.6,.042,d,2.55,.02,.08,o);n(-5,.32,1.6,1.25,.57,.76,3752245);for(let d of[-5.35,-4.65])n(d,.33,1.6,.09,.59,.79,s);n(.12,1,-2.56,1.3,2,1.25,o),n(.6,1.22,-1.9,.09,.5,.1,s);for(let d=0;d<5;d++)n(1.34+d*.74,.5,-2.65,.71,1,1,r),n(1.34+d*.74,.75,-2.12,.24,.055,.05,s);n(2.82,1.04,-2.65,3.8,.12,1.12,o),n(2,.78,-.5,2.25,.15,1.25,r);for(let d of[1.1,2.9])for(let g of[-1,0])n(d,.39,g,.11,.78,.11,s);for(let d of[1.56,2.3])n(d,.98,-.38,.22,.26,.22,o),n(d,1.12,-.38,.16,.01,.16,s);n(5.3,.55,-1.36,1.2,1.1,1.2,r),n(5.25,1.2,-1.36,.63,.22,.58,l),n(5.25,1.39,-1.51,.85,.17,.22,l),n(5.88,1.15,1.7,.18,2.3,1.65,a),n(5.73,1,2.2,.17,.15,.15,o);function c(d,g,x,p,m){let M=new xt;i.add(M),M.position.set(d,0,g);let v=14256990,S=(...T)=>n(...T,M);M.feet=[];for(let T of[-1,1])M.feet.push(S(T*.135,.36,0,.24,.72,.28,2507101)),S(T*.135,.095,.04,.255,.18,.4,o),S(T*.33,.97,0,.16,.61,.23,v),m&&S(T*.33,1.1,0,.18,.4,.27,x);S(0,1,0,.54,.67,.34,x),S(0,1.55,0,.43,.45,.4,v),S(0,1.8,0,.52,.2,.47,p),S(0,1.57,-.18,.52,m?.67:.51,.19,p);for(let T of[-1,1])S(.11*T,1.6,.21,.05,.05,.02,s);return m||S(0,1.47,.22,.23,.06,.03,p),M.scale.setScalar(m?.91:1),M}let u=c(-1.72,-1.7,15375657,6895902,1),h=c(2,-1.68,a,s,1);h.visible=!1;let f=new Map;for(let d of i.children.slice())if(d.isMesh){d.updateMatrix();let g=d.geometry.clone().applyMatrix4(d.matrix),x=f.get(d.material)||[];f.set(d.material,x),x.push(g),i.remove(d)}for(let[d,g]of f){let x=new at(es(g),d);x.receiveShadow=!0,x.castShadow=!0,i.add(x)}return{root:i,mom:h,sis:u}}var S2="Une photo de vous trois au lac, gliss\xE9e devant un dessin de la maison. Au dos, ta s\u0153ur a \xE9crit \xAB Pour que tu te rappelles qui a pris la photo. \xBB",wm=["La station. Ils retrouvent plus les cl\xE9s.","Un type qui voulait savoir d\u2019o\xF9 je tiens mon charme. J\u2019ai prot\xE9g\xE9 ta vie priv\xE9e.","Il conna\xEEt tes horaires. Il veut que je sache que vous \xEAtes encore l\xE0 quand je serai parti."],Em=["Tu viens de leur dire de me laisser en dehors de \xE7a.","T\u2019as deux minutes pour en trouver une meilleure.","Je rentrerai avec Ruth. Appelle ce soir, m\xEAme si c\u2019est pour me dire que t\u2019as peur."],T2=["Ta m\xE8re range sa tasse encore pleine. Elle te laisse ouvrir la porte.","Ta s\u0153ur rit, puis te serre le bras quand maman se retourne.","Ta m\xE8re note un deuxi\xE8me num\xE9ro au dos du billet te prend contre elle."];function Rm(i,e){return[[["Ta s\u0153ur","Si maman demande, t\u2019\xE9tais d\xE9j\xE0 r\xE9veill\xE9. Ouvre le carnet. Doucement."],["Le cadeau",S2],["Jayley","T\u2019as encore mis ton doigt devant l\u2019objectif."],["Ta s\u0153ur","T\u2019auras qu\u2019\xE0 revenir en faire une autre."]],[["Le sac","Un jean, deux t-shirts, ton carnet. Dans la poche int\xE9rieure, un aller simple pour Miraluz et 40 dollars. Tu entends les cl\xE9s de maman."]],[["Maman","Il te reste combien, une fois le car pay\xE9 ?"],["Jayley","Quarante."],["Maman","Et pour revenir ?"],["Jayley","Tu pourrais au moins attendre que je parte avant de me faire revenir."],["Maman","Elle te tend ses pourboires. Tu lui refermes les doigts dessus."],["Jayley","Garde \xE7a pour son dossier d\u2019inscription."],["Maman","Alors appelle ce soir. M\xEAme si t\u2019as rien \xE0 raconter."]],[["Une voix famili\xE8re","T\u2019as oubli\xE9 un truc, Parker."],["Jayley","J\u2019ai rendu les cl\xE9s hier."],["La voix","Ta m\xE8re finit \xE0 cinq heures le jeudi. C\u2019est long, le chemin du retour \xE0 pied."],["Jayley","Tu la laisses en dehors de \xE7a."]],[["Sur le seuil",T2[e]],["Ta s\u0153ur","H\xE9, Jay ! La prochaine photo, c\u2019est toi qui la prends."]]][i]}var{abs:mi,min:fo,max:po,sin:ac,cos:A2,hypot:oc,sqrt:w2,PI:os,exp:Ai}=Math,RM=2*os,E2=1.69,Cm=4.48,gf=9.81;function Mt(i,e,t){let n=lt((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Tr(i,e){return bm(i,e)}function Ji(i,e,t=!1){if(t)return 0;let n=Tr(i,e);return n<-.085?-.115:n<.118?.027:0}function _f(i){if(i.home)return 0;let e=Tr(i.x,i.z);return-.115+.115*Mt(-.23,.23,e)}function wi(i){return{vx:0,vz:0,speed:0,facing:i.angle,base:_f(i),y:_f(i),vy:0,turn:0,phase:.22,duty:.6,stride:1.45,effort:0,pace:0,tilt:0,bank:0,brake:0,airborne:!1,load:0,landing:0,cooldown:0,travel:0,windup:0,flight:0,airTime:0,vault:null,events:[],takeoff:0,leg:1,jumpSpeed:0,walked:0,braced:0}}function lc(i){!i.airborne&&!i.vault&&(i.vx=i.vz=i.speed=0,i.windup=0,i.load=0)}function vf(i,e=ac(i.angle),t=A2(i.angle)){if(i.home||mi(e)<.73||mi(t)>.58)return null;let n=Math.sign(e);for(let r of ns){let s=n*(r[0]-i.x);if(s<.644||s>1.67||mi(r[1]-i.z)>.952)continue;let o=r[0]+1.2*n;if(!xn(o,i.z))continue;let a=!0;for(let c=1;c<=28&&a;c++){let u=Pt(i.x,o,c/28);for(let h of uo)if((h[0]!==r[0]||h[1]!==r[1])&&mi(h[0]-u)<h[2]*.5+.32&&mi(h[1]-i.z)<h[3]*.5+.32){a=!1;break}}let l=po(0,.866-s);if(a&&xn(i.x-n*l,i.z))return{from:i.x,to:o,d:n,bench:r[0],z:i.z,back:l}}return null}function Pm(i,e){return e.home||i.airborne||i.windup>0||i.cooldown>0||i.vault?!1:(i.vault=vf(e),i.windup=i.vault?.116:i.speed>2?.084:.143,i.prep=i.windup,i.leg=i.phase>.5?-1:1,i.jumpSpeed=i.speed,i.load=0,i.vault&&(i.vx=i.vz=0,i.facing=i.vault.d*os/2),!0)}function xf(i,e,t,n){if(!xn(i,e,t.home))return!1;if(!t.home&&n){for(let r of n)if(mi(i-r.x)<1.238&&mi(e-r.z)<2.732&&(mi(t.x-r.x)>=1.238||mi(t.z-r.z)>=2.732))return!1}return!0}function R2(i,e,t,n){let r=e.x,s=e.z,o=e.angle,a=i.speed,l=n.point,c=l?l.x-e.x:n.x||0,u=l?l.z-e.z:n.z||0,h=oc(c,u),f=l?1:lt((h-.11)/.89,0,1),d=e.home?1.98:n.run||l?Cm:E2,g=d*f,x=h>1e-4?Math.atan2(c,u):e.angle;if(l&&(g=fo(g,w2(2*(n.final?14:23)*h))),i.vault){if(e.angle=_n(e.angle,i.vault.d*os/2,1-Ai(-27*t)),i.airborne){let T=fo(1,(i.airTime+t)/i.flight),{from:w,to:R,bench:A,z:y}=i.vault,b=w-i.vault.back*i.vault.d;e.x=Pt(b,R,Mt(0,1,T))+(A-(b+R)*.5)*ac(os*T)**2,e.z=y}}else{let T=l?h>1e-10:h>1e-4&&f>.001,w=T?c/h:0,R=T?u/h:0;if(l){let I=a+lt(g-a,-22*t,12*t),O=fo(h,I*t);i.vx=w*O/t,i.vz=R*O/t}else{let I=w*i.vx+R*i.vz,F=(!T||I<0||g<a?16.8:a<1.6?12.4:8.7)*t;i.airborne&&(F=t*(T?3.6:.55));let D=w*g-i.vx,U=R*g-i.vz,N=fo(1,F/po(1e-8,oc(D,U)));i.vx+=D*N,i.vz+=U*N}let A=e.x+t*i.vx,y=e.z+t*i.vz,b=l?null:n.cars;if(xf(A,y,e,b)?(e.x=A,e.z=y):(xf(A,e.z,e,b)?e.x=A:i.vx=0,xf(e.x,y,e,b)?e.z=y:i.vz=0),T){let I=oc(i.vx,i.vz)>.46?Math.atan2(i.vx,i.vz):x,O=i.airborne?3.8:l?15:a>2.6?9.8:13.6;mi(_n(I,x,1)-I)>2.35&&!i.airborne&&(I=x);let F=_n(e.angle,I,1-Ai(-(l?19:16)*t));e.angle+=lt(F-e.angle,-O*t,O*t)}i.facing=x}let p=oc(e.x-r,e.z-s);i.walked+=p,i.speed=p/t,i.base=_f(e);let m=(i.speed-a)/t,M=(e.angle-o)/t;if(i.turn+=(M-i.turn)*(1-Ai(-13*t)),i.bank+=(lt(-i.turn*i.speed*.021,-.245,.245)-i.bank)*(1-Ai(-11*t)),i.tilt+=(lt(m*.011,-.14,.135)-i.tilt)*(1-Ai(-12*t)),i.brake+=(lt(-m*.063,0,1)-i.brake)*(1-Ai(-17*t)),i.braced+=(lt(f-i.speed/d,0,1)-i.braced)*(1-Ai(-11*t)),i.landing=po(0,i.landing-t),i.cooldown=po(0,i.cooldown-t),i.windup>0){i.windup=po(0,i.windup-t);let T=1-i.windup/i.prep;if(i.load=ac(T*os)*.76+ac(os*.5*T)*.24,i.vault&&(e.x=i.vault.from-i.vault.d*i.vault.back*Mt(0,1,T)),!i.windup){i.airborne=!0,i.airTime=0,i.takeoff=i.base,i.y=i.base,i.jumpSpeed=po(i.jumpSpeed,i.speed);let w=e.x<-11.2&&e.x>-13.1&&[41.88,32.66,27.35].some(R=>mi(R-e.z)<2.1);i.launch=i.vault?3.67:w?2.45:3.02+.235*fo(1,i.jumpSpeed/Cm),i.vy=i.launch,i.flight=2*i.launch/gf,i.events.push({kind:"push",x:e.x,z:e.z,energy:.62})}}if(i.airborne){if(i.airTime+=t,i.vy=i.launch-gf*i.airTime,i.y=i.takeoff+(i.launch-.5*gf*i.airTime)*i.airTime,i.travel=lt(i.airTime/i.flight,0,1),i.load*=Ai(-t*39),i.vy<0&&i.y<=i.base+1e-5){let T=lt(-i.vy/3.3,.52,1.22);i.vault&&(e.x=i.vault.to,e.z=i.vault.z,i.vx=i.vault.d*fo(2.5,i.jumpSpeed),i.vz=0),i.y=i.base,i.vy=0,i.airborne=!1,i.vault=null,i.travel=0,i.landing=.285,i.cooldown=.225,i.phase=i.leg===1?.018:.518,i.events.push({kind:"land",x:e.x,z:e.z,energy:T})}}else i.y=i.base;let v=Mt(1.82,3.8,i.speed),S=Mt(.025,.75,i.speed);if(i.pace+=(v-i.pace)*(1-Ai(-t*12)),i.effort+=(S-i.effort)*(1-Ai(-t*(S>i.effort?16:14))),i.stride=Pt(1.47,2.89,i.pace)*Pt(.66,1,Mt(.32,1.55,i.speed)),i.duty=Pt(.59,.325,i.pace),!i.airborne&&i.windup===0){let T=i.phase;i.phase+=p/i.stride,Math.floor(i.phase*2)!==Math.floor(T*2)&&i.speed>.34&&i.landing<.13&&i.events.push({kind:"step",x:e.x,z:e.z,energy:.45+.5*i.pace,foot:i.phase>=1?1:-1}),i.phase%=1}}function yf(i,e,t,n={}){let r=Math.max(1,Math.ceil(t*120)),s=t/r;if(s<=0)return 0;let o=i.walked;for(let a=0;a<r;a++)R2(i,e,s,n);return(i.walked-o)/t}var mo=i=>i.landing>0?Math.sin(os*((.285-i.landing)/.285)**.61):0;function C2(i,e,t){let{kind:n,x:r,z:s,energy:o,foot:a}=i,l=n==="land",c=Ji(r,s,e)<0,u=Math.floor(t*(l?.32:.19)),h=new Float32Array(u),f=0,d=0,g=a===1?73:175,x=(e?135:c?85:98)+(a===1?5:-4);for(let p=0;p<u;p++){g=Math.imul(g,1664525)+1013904223>>>0;let m=g/2147483648-1,M=p/t;f+=(m-f)*.11,d+=(f-d)*.15;let v=Math.sin(6.283*(M*x*.68+1.6*(1-Math.exp(-41*M))))*.32+d,S=(.45*m+f)*Math.exp(-81*M),T=v*Math.exp(-(l?24:36)*M)+S*.49,w=M-(l?.047:.033);w>0&&(T+=Math.min(w*470,1)*(d*.65+(m*.13+f*.68)*(c?1.32:.78))*Math.exp(-w*(l?24:49))),h[p]=T*Math.min(1,M*900)*o*(l?.91:n==="push"?.51:.59)}return h}function Lm(){let i,e,t,n=0,r=!1,s=[130.81,164.81,196,246.94,110,130.81,164.81,196,87.31,110,130.81,164.81,98,123.47,146.83,196];function o(T,w=.14,R=.06,A="sine",y=0){if(!i||!r)return;let b=i.createOscillator(),I=i.createGain(),O=i.currentTime+y;b.type=A,b.frequency.value=T,b.connect(I).connect(e),I.gain.setValueAtTime(1e-4,O),I.gain.exponentialRampToValueAtTime(R,O+.017),I.gain.exponentialRampToValueAtTime(1e-4,O+w),b.start(O),b.stop(O+w+.01)}let a=new Map;function l(T,w){if(!r||!i)return;let R=i.createBufferSource(),A=i.createGain(),y=[T.kind,w?"wood":Ji(T.x,T.z)<0?"road":"slab",T.foot].join("/");if(!a.has(y)){let b=C2({...T,energy:1},w,i.sampleRate),I=i.createBuffer(1,b.length,i.sampleRate);I.getChannelData(0).set(b),a.set(y,I)}R.buffer=a.get(y),R.playbackRate.value=.965+Math.random()*.07,A.gain.value=T.energy*.91,R.connect(A).connect(e),R.start()}let c,u,h,f,d=!1;async function g(){if(!i||d)return;d=!0;async function T(w){let R=await fetch(w);return i.decodeAudioData(await R.arrayBuffer())}try{c=await T(window.nsgrEngine||"art/moteur.wav"),u=await T(window.nsgrDoor||"art/portiere.wav")}catch{d=!1}}function x(){if(!r||!u)return;let T=i.createBufferSource();T.buffer=u,T.connect(e),T.start()}function p(T){if(!r||!T||document.hidden){h&&(f.gain.setTargetAtTime(1e-4,i.currentTime,.028),h.stop(i.currentTime+.17),h=null);return}c&&(h||(h=i.createBufferSource(),h.buffer=c,h.loop=!0,f=i.createGain(),f.gain.value=0,h.connect(f).connect(e),h.playbackRate.value=.58,h.start()),h.playbackRate.setTargetAtTime(.23+T.rev/2210,i.currentTime,.038),f.gain.setTargetAtTime(.6+T.rev/5555,i.currentTime,.06))}function m(){if(!r||document.hidden||h)return;let T=n%16,w=Math.floor(n/16)%4*4;if([0,3,6,9,10,14].includes(T)&&o(s[w]*.5*(T===6||T===14?2:1),.29,.135,"triangle"),[2,8,13].includes(T))for(let R of[1,2,3])o(s[w+R]*2,T===8?.55:.24,.038,"sine",.007*R);T%4===0&&o(56,.17,.19),(T===4||T===12)&&(o(190,.101,.038,"triangle"),o(323,.105,.026,"triangle")),(n%32===22||n%32===25||n%32===29)&&o(s[w+n%4]*4,.44,.03,"sine"),n++}function M(){try{i||(i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.connect(i.destination),t=setInterval(m,164)),i.resume(),r=!r,e.gain.value=r?.57:0,r?(o(620),g()):p(null)}catch{r=!1}return r}function v(){for(let T=0;T<3;T++)o(489,.12,.064,"sine",T*.151),o(623,.12,.046,"sine",T*.151)}function S(){o(560,.12,.072,"sine"),o(810,.19,.05,"sine",.072)}return{toggle:M,ring:v,blip:S,tone:o,impact:l,door:x,motor:p,on:()=>r}}var P2=(...i)=>new G(...i),DM=P2(0,1,0);var{cos:$i,sin:Ei,abs:nt,sign:Im,PI:si,max:fa,min:cc,exp:hc,hypot:Dm,tan:L2}=Math,fc=2*si,I2=["Vela GT","Marino","Altair","Belmont","Vela S","Marino LX"],dc=["#d24732","#78c8bb","#527e9f","#edb15c","#dc5939","#569985"],Mf=i=>I2[i.type]||"Santa Velora",Nm=i=>Math.round(nt(i.speed)*3.6),Um=uo.filter(i=>!In.includes(i)||i===In[0]).map(([i,e,t,n])=>({x:i,z:e,w:t*.5,l:n*.5})),as=(i,e,t,n)=>Pt(i,e,1-hc(-n*t)),uc=(i,e,t)=>i+lt(e-i,-t,t);function go(i,e,t){let n=$i(i.angle),r=Ei(i.angle);return{x:i.x+n*e+r*t,z:i.z-r*e+n*t}}function Ki(i,e,t=.99,n=2.46,r=0){let s=i.x-e.x,o=i.z-e.z;if(nt(s)>t+n+3+r||nt(o)>t+n+3+r)return!1;let a=i.angle,l=e.angle||0,c=$i(a),u=Ei(a),h=$i(l),f=Ei(l),d=nt(c*h+u*f),g=nt(u*h-c*f),x=1+r,p=2.48+r;return nt(s*c-o*u)<x+t*d+n*g&&nt(s*u+o*c)<p+t*g+n*d&&nt(s*h-o*f)<t+x*d+p*g&&nt(s*f+o*h)<n+x*g+p*d}function da(i,e,t=!0){let n=nt($i(i.angle)),r=nt(Ei(i.angle));if(i.z<-46?_r(i.x,i.z,!0)>-1.6:i.x-n-r*2.48<-31.5||i.x+n+r*2.48>la||nt(i.z)+r+n*2.48>49.13)return"limite";for(let s of Um)if(Ki(i,s,s.w,s.l))return"fixe";for(let s of e.fleet)if(s&&i.id!==s.id&&Ki(i,s))return"stationnement";if(t){for(let s of e.traffic)if(Ki(i,s))return"circulation"}for(let s of[-.79,.79])for(let o of[-1.47,1.47]){let a=go(i,s,o);if(Tr(a.x,a.z)>1.12)return"trottoir"}return""}function bf(i){for(let e of i.fleet)if(e){let t=In[e.id],n=nt($i(e.angle)),r=nt(Ei(e.angle));t[0]=e.x,t[1]=e.z,t[2]=1.98*n+4.91*r,t[3]=4.91*n+1.98*r}}function D2(){for(let[i,e]of Xn.entries())Object.assign(In[i],e)}function Om(i){let[e,t,,,n]=Xn[i];return{x:e,z:t,type:n,id:i,angle:e<0?si:0,speed:0,steer:0,spin:0,slip:0,omega:0,roll:0,pitch:0,y:-.114,brake:!1,hand:!1,rev:850,gear:1,reverseTimer:0,cool:0,impact:0,launch:0,assist:0,slide:0}}function pc(i){D2();let e={fleet:[null,...Xn.slice(1).map((t,n)=>Om(n+1))],traffic:[],seat:0,door:null,approach:null,events:[],clock:0,view:0,look:0,hold:0,orbit:0,trip:0,leaving:!1};if(!i.home&&Array.isArray(i.cars)&&i.cars.length===Xn.length-1){let t=e.fleet.map((n,r)=>{let s=i.cars[r-1];return!n||!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite)||nt(s[2])>fc+.001?n:{...n,x:s[0],z:s[1],angle:s[2]}});if(t.some(n=>n&&da(n,{fleet:t},!1))||(e.fleet=t),bf(e),Number.isInteger(i.seat)&&e.fleet[i.seat]){e.seat=i.seat,e.view=i.viewCar===1?1:0,e.trip=lt(Number(i.trip)||0,0,1e6);let n=e.fleet[e.seat];n.z>-48&&nt(n.x)>3.72&&nt(n.x)<5.25&&nt(Ei(n.angle))<.035&&$i(n.angle)*n.x>0&&(n.assist=1),mc(i,n),i.yaw=si-i.angle}}if(!i.home&&!e.seat&&!xn(i.x,i.z)){let t=null;for(let n=.22;n<6&&!t;n+=.23)for(let r=0;r<6.28;r+=.42){let s=i.x+$i(r)*n,o=i.z+Ei(r)*n;if(xn(s,o)){t={x:s,z:o};break}}Object.assign(i,t||{x:-9.45,z:36.4})}for(let t=0;t<8;t++){let n=t%2?-1:1,r={x:n*1.85+(t<4?0:t<6?52:96),z:-42+t%4*26,dir:n,v:0,angle:n===1?0:si,cruise:5.72+t*.55};for(let s=0;s<90&&(e.fleet.some(o=>o&&Ki(o,r,1,2.48,.5))||e.traffic.some(o=>Ki(r,o,1,2.48,1))||_t(i,r)<4);s++)r.z=(r.z+49)%94-47;e.traffic.push(r)}return e}function Sf(i){return!!i&&(i.home?ha(i):ha({...i,x:-9.45,z:36.4})&&Number.isFinite(i.x)&&Number.isFinite(i.z)&&(i.z<-48?_r(i.x,i.z,!0)<=0:i.x>=-31.5&&i.x<=la&&i.z<=49))}function Fm(i,e){return e.door?null:i.home?ha(i)?{...i}:null:!e.seat&&!ha(i)||!Sf(i)?null:{...i,seat:e.seat,trip:e.trip,viewCar:e.view,cars:e.fleet.slice(1).map(t=>[t.x,t.z,t.angle%fc])}}function mc(i,e){i.x=e.x,i.z=e.z,i.angle=e.angle}function zm(i,e){return e.traffic.some(t=>nt(i.x-t.x)<1.36&&nt(i.z-t.z)<3.15)}function Bm(i,e,t){let n=[];for(let r of[1,-1])for(let s of[1.64,1.94,2.41,2.92,3.44])for(let o of[.21,-.57,.79]){let a=go(i,s*r,o);if(!xn(a.x,a.z,!1,.338)||zm(a,e))continue;let l=!0;for(let c=1.03;c<s;c+=.16){let u=go(i,c*r,o);if(Um.some(h=>nt(h.x-u.x)<h.w+.2&&nt(h.z-u.z)<h.l+.2)||e.fleet.some(h=>h&&h!==i&&Ki(h,u,.22,.22))){l=!1;break}}l&&n.push({...a,id:i.id,side:r,rank:s-1.6+nt(o-.21)*.7+(r===1?0:.18)+(t&&Tr(a.x,a.z)<0?1.32:0)})}return n}function km(i,e,t=0){let n=[];for(let r of e.fleet)if(r&&(!t||t===r.id))for(let s of Bm(r,e,!1))s.cost=_t(i,s)+s.rank,n.push(s);n.sort((r,s)=>r.cost-s.cost);for(let r of n){let s=is(i,r);if(s.length)return{point:r,path:s,car:e.fleet[r.id]}}return null}function Vm(i,e,t){if(i.home||e.door||e.seat||!t||_t(i,t)>.54||zm(t,e))return!1;let n=e.fleet[t.id];return!n||_t(n,i)>4.12?!1:(e.approach=null,e.door={in:!0,point:t,id:t.id,side:t.side,elapsed:0,f:0},e.events.push("door"),!0)}function Tf(i,e){let t=e.fleet[e.seat];if(!t||e.door)return!1;if(nt(t.speed)>.32)return e.leaving=!0,!0;t.speed=t.omega=t.slip=t.steer=0,e.leaving=!1,bf(e);let n=Bm(t,e,!0).sort((r,s)=>r.rank-s.rank)[0];return n?(e.door={in:!1,point:n,id:t.id,side:n.side,elapsed:0,f:0},e.events.push("door"),!0):(e.events.push("blocked"),!1)}function N2(i,e,t){let n=e.door,r=e.fleet[n.id];n.elapsed+=t,n.f=cc(1,n.elapsed/.87);let s=n.in?n.f:1-n.f;n.in&&s>=.55&&!e.seat?(e.seat=r.id,e.trip=0,e.orbit=e.hold=0,e.look=0,r.assist=r.z>-48&&nt(r.x)>3.72&&nt(r.x)<5.25&&nt(Ei(r.angle))<.035&&$i(r.angle)*r.x>0?1:0,r.launch=0,r.steer=r.speed=r.slip=r.omega=0,mc(i,r),i.yaw=si-r.angle,e.events.push("start")):!n.in&&s<=.55&&e.seat&&(e.seat=0,e.view=0,e.look=0,e.orbit=0,i.x=n.point.x,i.z=n.point.z,i.angle=r.angle+n.side*si/2,i.yaw=si-i.angle,e.events.push("out")),!e.seat&&n.in&&(i.angle=_n(i.angle,r.angle-n.side*si/2,1-hc(-t*17))),n.f>=1&&(e.door=null,e.events.push("shut"))}function U2(i,e,t){for(let n of i.traffic){let r=(e.z-n.z)*n.dir,s=!i.seat&&nt(e.x-n.x)<1.77&&r>-.35&&r<7;if(i.door){let c=i.door.point;nt(c.x-n.x)<1.6&&(c.z-n.z)*n.dir>0&&(c.z-n.z)*n.dir<8&&(s=!0)}for(let c of i.traffic)c!==n&&nt(n.x-c.x)<3&&n.dir===c.dir&&(c.z-n.z)*n.dir>0&&(c.z-n.z)*n.dir<8.5&&(s=!0);for(let c of i.fleet)c&&nt(c.x-n.x)<4.4&&(c.z-n.z)*n.dir>0&&Ki(c,{x:n.x,z:n.z+n.dir*3.35},1.23,5.55,.18)&&(s=!0);n.v=uc(n.v,s?0:n.cruise,t*(s?16:4.7));let o=n.z+n.dir*n.v*t,a=o*n.dir>48,l={x:n.x,z:a?-47*n.dir:o};if(i.fleet.some(c=>c&&Ki(c,l,1,2.49,.045))||a&&(_t(e,l)<5||i.traffic.some(c=>c!==n&&Ki(c,l,1,3)))){n.v=0;continue}if(!i.seat&&nt(e.x-n.x)<1.42&&r>0&&r<2.8){n.v=0;continue}n.z=l.z}}function O2(i,e,t,n){let r=e.fleet[e.seat],s=r.speed,o=nt(s),a=e.leaving?0:lt(n.gas||0,0,1),l=e.leaving?1:lt(n.brake||0,0,1),c=r.hand=!!n.hand&&!e.leaving,u=lt(n.steer||0,-1,1);if((nt(u)>.06||l||c)&&(r.assist=0),r.assist&&a){let I=Im(r.x),O=I*1.93,D=(I<0?si:0)+lt((O-r.x)*I*.192,-.45,.45);u=lt((_n(r.angle,D,1)-r.angle)*2.72,-1,1),(r.launch>23||nt(O-r.x)<.06&&nt(Ei(r.angle))<.014)&&(r.assist=0)}let h=.683/(1+.0055*o*o);r.steer=uc(r.steer,u*h,t*(nt(u)>.05?2.36:3.58));let f=[5.62,4.52,5.03,4.39,5.93,4.81][r.type];r.brake=!!(c||l&&s>=-.07||a&&s<-.07||e.leaving),l&&nt(s)<.09&&!a&&!c&&!e.leaving?r.reverseTimer+=t:(!l||a||c||s>.09)&&(r.reverseTimer=0),c||e.leaving||l&&a?r.speed=uc(s,0,t*(e.leaving?10.3:c?6.6:8.8)):l&&s>0?r.speed=fa(0,s-10.4*t*l):a&&s<0?r.speed=cc(0,s+9.84*t*a):l&&r.reverseTimer>.31?r.speed=fa(-5.65,s-(3.78+.48*s)*t*l):a?r.speed=cc(17.5,s+fa(.18,f-.016*s*s-.059*s)*a*t):r.speed=uc(s,0,(1.02+.012*s*s)*t);let d=(r.speed-s)/t,g=r.speed*L2(r.steer)/2.69*(c?1.45:1);r.omega=as(r.omega,lt(g,-2.36,2.36),t,c?5.4:10.1),nt(r.speed)<.04&&(r.omega=0),r.slip=as(r.slip,lt(-r.omega*o*(c?.079:.014),-.72,.72),t,c?4.7:8.4),r.slide=lt((nt(r.slip)-.078)*2.6+(c?o*.085:0),0,1);let x=r.x,p=r.z,m=r.angle,M=r.angle+r.omega*t,v=r.speed*t,S=(M+r.angle)*.5+r.slip,T=Ei(S)*v,w=$i(S)*v;r.angle=M%fc,r.x+=T,r.z+=w;let R=da(r,e);if(r.cool=fa(0,r.cool-t),r.impact*=hc(-t*9),R){r.angle=m;let I=!da(r,e);if(!I){r.x=x,r.z=p;for(let O of nt(T)>nt(w)?["x","z"]:["z","x"]){let F=r[O];r[O]+=O==="x"?T:w,da(r,e)&&(r[O]=F)}I=Dm(r.x-x,r.z-p)>nt(v)*.75}r.omega=0,r.slip*=.68,(!I||o>3.9)&&(o>1.3&&!r.cool&&(e.events.push(R==="limite"?"edge":"bump"),r.cool=.72,r.impact=cc(1,o*.12)),r.speed=I?r.speed*.87:0,r.assist=0)}let A=Dm(r.x-x,r.z-p);r.launch+=A,e.trip+=A,r.spin=(r.spin+A*Im(s||r.speed)/.338)%fc;let y=0;for(let I of[-.81,.81])for(let O of[-1.39,1.39]){let F=go(r,I,O);y+=Mt(-.2,.15,Tr(F.x,F.z))*.02875}r.y=as(r.y,-.115+y,t,16),r.pitch=as(r.pitch,lt(-d*.0055+r.impact*.07,-.048,.074),t,9.3),r.roll=as(r.roll,lt(r.omega*r.speed*.0065,-.102,.102),t,7.85);let b=nt(r.speed);r.gear=r.speed<-.07?-1:b<6.25?1:b<11.38?2:3,r.rev=as(r.rev,840+(r.gear===1?b*635:r.gear===2?1200+(b-6.25)*489:r.gear===3?1530+(b-11.38)*388:b*531)+a*431,t,10.38),mc(i,r),e.hold=fa(0,e.hold-t),e.hold||(e.orbit=as(e.orbit,0,t,4)),i.yaw=_n(i.yaw,si-r.angle+e.orbit,1-hc(-t*7.8)),e.leaving&&nt(r.speed)<.32&&Tf(i,e)}function Af(i,e,t,n={}){if(e.home||t<=0)return;let r=Math.ceil(t*120),s=t/r;for(let o=0;o<r;o++)i.door?N2(e,i,s):i.seat&&O2(e,i,s,n),U2(i,e,s),i.clock+=s}function Gm(i,e){if(!i.seat||i.door)return!1;let t=i.fleet[i.seat];for(let[n,r]of[[Xn[t.id][0],Xn[t.id][1]],[-2,27],[2,-29],[0,17],[0,-19.75],[-27.15,0],[27.15,0]]){let s={...Om(t.id),x:n,z:r,angle:n<0?si:0};if(!da(s,i))return Object.assign(t,s),mc(e,t),e.yaw=si-t.angle,i.leaving=!1,i.hold=i.orbit=i.look=0,bf(i),!0}return!1}var{cos:xo,sin:gc,atan2:wf,hypot:xc,PI:Hm}=Math,Dn=16770747,pa=1602162,vn=2636098,ma=12994101,_c=16763475,ls=10247738,ga=new Fl(.5,1,7),vc=new eo(.5,0),Ef=(i,e,t=0)=>{let n=t?new Zr(t,i,64):new Ol(i,64),r=n.attributes.uv;for(let s=0;s<r.count;s++)r.setXY(s,r.getX(s)*i/3,r.getY(s)*i/3);return n.rotateX(-Hm/2).translate(0,e,0)};function Wm({root:i,group:e,add:t,box:n,rod:r,bar:s,oval:o,bake:a,sign:l,pane:c,paint:u,lit:h,roadMat:f,paving:d,ocean:g,floor:x,surf:p}){let m=73,M=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,v=[],S=[];function T(b,I,O){let F=e(i,b,0,I);return v.push({x:b,z:I,r:O,g:F}),F}function w(b){a(b);for(let I of b.children)[d,f,g].includes(I.material)&&(I.castShadow=!1,S.push(I))}let R=e(i);x(R,40,-464,1460,986,-2.36,g,19),w(R);function A(b,I,O,F){r(b,I,F*.26,O,.43,F*.64,.43,6833718);for(let D=0;D<3;D++)t(b,ga,I,F*(.42+.18*D),O,F*(.56-.104*D),F*.55,F*(.56-.104*D),[1986883,3630147,5800007][D])}function y(b,I,O,F){let D=(M()-.5)*1.8;s(b,[I,-.44,O],[I+D,F,O],.41,ls);for(let U=0;U<11;U++){let N=e(b,I+D,F,O,U*2.4);N.rotation.order="YXZ",N.rotation.x=-.74+U*.14;for(let L=0;L<2;L++)t(N,vc,0,-.26*L,.81+L*1.35,.96-L*.24,.26,2.25,[5800247,9149253,3371848][U%3]).rotation.x=.37*L}}for(let b of Si){let I=b[0].j===1,O=I?5:6,F=b.map((D,U)=>{let N=b[Math.max(0,U-1)],L=b[Math.min(b.length-1,U+1)],z=wf(L.x-N.x,L.z-N.z);return{...D,dx:xo(z),dz:-gc(z)}});for(let D=0;D<F.length-1;D+=20){let H=function(X,k,K,Y,Q=16777215){let re=[],j=[];for(let he=D;he<U;he++){Y===d&&(K=Ln.some(ce=>xc(ce.cx-F[he].x,ce.cz-F[he].z)<12)?-.128:-.012);for(let[ce,we]of[[he,X],[he+1,X],[he,k],[he,k],[he+1,X],[he+1,k]])re.push(...z(ce,we,K)),j.push(we/6,ce*.833)}let ie=new Et;ie.setAttribute("position",new et(re,3)),ie.setAttribute("uv",new et(j,2)),ie.computeVertexNormals(),t(L,ie,0,0,0,1,1,1,Q,Y)},U=Math.min(F.length-1,D+20),N=F[D+U>>1],L=T(N.x,N.z,116),z=(X,k,K)=>{let Y=F[X];return[Y.x-N.x+k*Y.dx,K,Y.z-N.z+k*Y.dz]};H(-O,O,-.109,f),H(-.087,.087,-.092,h,_c);for(let X of[-1,1])H(X<0?-8.6:O,X<0?-O:8.6,-.012,d),H(X*O-.38*X-.067,X*O-.38*X+.067,-.094,h,Dn);for(let X=D;X<U;X++){let k=F[X],K=F[X+1],Y=xc(k.x-K.x,k.z-K.z),Q=Math.min(...Ln.map(j=>xc(k.x-j.cx,k.z-j.cz))),re=e(L,(k.x+K.x)/2-N.x,0,(k.z+K.z)/2-N.z,wf(K.x-k.x,K.z-k.z));n(re,0,-.61,0,17.33,.96,Y+1.25,11179391),X%2===1&&n(re,.24,-.091,0,.082,.01,2.88,16767603);for(let j of[-1,1])if(Q>31&&(s(L,z(X,j*8.46,.73),z(X+1,j*8.46,.73),.16,I?Dn:10398373,u),n(re,j*8.37,.44,0,.21,1.14,.18,vn),n(re,j*8.37,1,0,.24,.13,.22,_c,h),I&&n(re,j*8.28,.19,0,.36,.48,Y+.8,15125936)),X%5===3&&Q>37&&(r(re,j*7.9,3.55,0,.13,7.2,.13,vn),s(re,[j*7.9,6.91,0],[j*5.7,7.55,0],.115,vn),n(re,5.51*j,7.54,0,1.34,.14,.58,vn),n(re,5.47*j,7.44,0,1.03,.095,.46,16764021,h)),!I&&X>7&&Q>33&&(k.z<-246||j===1)&&(t(re,vc,22*j,-3.9,0,32,7.3,36,k.z<-246?8357693:6915154),X%2===0&&A(re,j*(12+M()*6),0,5+M()*8),X%4===0&&Q>65&&t(re,vc,j*55,-6,0,45,34+M()*42,50,5269580),X%2))for(let ie=0;ie<4;ie++)t(re,vc,j*(9.6+M()*2),-.4,ie-1.6,2.4,1+M()*2.2,2.65,9010538);if(I&&X%4===0&&n(re,0,-2.51,0,12,3,.99,12162930),I&&[20,42].includes(X)){for(let j of[-1,1]){n(re,9.21*j,8.48,0,1.37,22.4,2.32,12868672),n(re,9.21*j,17.97,0,1.49,.47,2.55,Dn),n(re,9.21*j,19.84,0,.34,.45,.34,ma,h);for(let ie of[-7,-5,-3,3,5,7])s(re,[j*9.21,17.84-Math.abs(ie)*.52,0],[j*9,.29,ie*4],.133,Dn)}for(let j of[10.47,16.9])n(re,0,j,0,18.16,1.06,1.73,11290934)}}w(L)}}for(let b of Ln){let I=T(b.cx,b.cz,120),O=b.id==="port",F=b.id==="farm",D=b.id==="lake",U=b.id==="beach",N=U?16373401:F?12035160:D?9016405:12102040;t(I,Ef(D?32.8:39,-.023,13.4),0,0,0,1,1,1,N,d),r(I,0,-1.82,0,D?65:77,3.16,D?65:77,N),t(I,Ef(13.55,-.102),0,0,0,1,1,1,16777215,f);let L=e(I,b.dx*1.45,0,b.dz*1.45,wf(-b.dx,-b.dz)),z=U?pa:D?3756355:F?11744809:1528946,H=U?16757915:D?ls:F?10240301:14593634,X={port:"CALDERHOOK   \u2022   03",farm:"COPPERHAY",lake:"ALDERCREST",beach:"DORALUNA"}[b.id];n(L,0,2.78,0,18,5.56,9,H,p.plaster);for(let k of[-1,1]){F||D?n(L,0,6.23,k*2.46,19,.3,5.7,z,u).rotation.x=.373*k:n(L,0,5.54+k*.23,0,18.73,.27,9.87,k>0?z:Dn);for(let K=1;K<=3;K++)c(L,K*2.38*k,2.05,4.59,2.35,2.35,Dn);n(L,k*8.68,2.76,4.57,.42,5.67,.43,Dn),n(L,k*8.68,2.08,6.22,.21,4.16,.2,z),n(L,k*.54,1.56,4.61,.97,3.12,.16,z),n(L,k*.54,2.02,4.71,.78,1.75,.07,vn,u),s(L,[k*.23,1.08,4.82],[k*.23,1.61,4.82],.07,Dn)}if(n(L,0,3.96,5.44,18.51,.21,2.25,z),n(L,0,4.73,5.08,11.44,1.66,.35,vn),l(L,0,4.73,5.3,11.23,1.51,X,U?"#bb4052":F?"#83291f":"#163b42","#ffdf9a",U?"script":"neon"),O){for(let k of[-21,18]){let K=e(I,k,0,-22,.1);for(let Y of[-1,1])s(K,[Y*3,0,0],[Y*.7,15,0],.81,_c),s(K,[0,16,0],[Y*10,13,0],.15,vn),s(K,[8+Y*.24,13,0],[8+Y*.15,6,0],.055,vn);n(K,0,13,0,24,1,1.53,_c),n(K,0,12,0,3.56,2.17,2.6,vn,u),n(K,8,6,0,1.35,.61,.7,ma);for(let Y=0;Y<4;Y++){let Q=e(K,0,1.25+2.55*(Y%2),-4-Math.floor(Y/2)*3);n(Q,0,0,0,10.6,2.51,2.84,[pa,ma,vn,pa][Y]);for(let re=-5;re<=5;re+=.5)n(Q,re,0,1.46,.08,2.47,.1,vn)}}for(let k of[-10,1,12]){r(I,k,11,53,4.1,29,4.1,9719612);for(let K=0;K<4;K++)r(I,k,14+K*3,53,4.17,1.31,4.17,Dn)}n(I,0,2,53,37,11,13,6575185)}else if(U){for(let k=0;k<13;k++)Math.abs(xo(k*.44))>.32&&y(I,30*xo(k*.44),30*gc(k*.44),6+M()*6);for(let k of[-1,1]){let K=e(I,47,0,k*16);n(K,13,12,0,17,29,16,15504245);for(let Y=0;Y<9;Y++)n(K,13,2.9*Y,0,19,.46,17,Dn),n(K,4.43,2.9*Y+1.28,0,.28,1.66,15,pa,u);n(K,6,16,0,2.56,27,3,16301451),n(K,6,29,0,1.62,4,1.77,Dn)}for(let k=-2;k<=2;k++){let K=e(I,-24,0,k*5.3);r(K,0,1.24,0,.075,2.48,.075,ls),t(K,ga,0,2.57,0,3.84,.93,3.84,k%2?ma:pa);for(let Y of[-1,1])n(K,.71,.24,Y*.88,2.18,.26,.81,Dn)}}else if(F){for(let k=0;k<2;k++){r(I,-24,7,14+k*6,5.61,14,5.61,11646388,u),t(I,ga,-24,15,14+k*6,6.06,2.37,6.06,vn);for(let K=1;K<14;K+=2)r(I,-24,K,14+k*6,5.73,.136,5.73,vn)}for(let k=-6;k<=6;k++){r(I,18,.73,k*4,.23,1.68,.23,ls),n(I,32,.48,k*4,24,1.05,3.61,k%2?10718516:12429899);for(let K of[-1,1])A(I,K*46,k*6,7+M()*7)}for(let k of[.81,1.32])n(I,18,k,0,.115,.173,48,Dn)}else{t(I,Ef(128,-.74),0,0,0,1,1,1,9689334,g);for(let k=0;k<=70;k++){let K=2.03+k*5.49/70,Y=105+18*M(),Q=20+17*M()+11*xo(K*7),re=Y*xo(K),j=Y*gc(K);t(I,ga,re,Q*.45,j,51,Q*1.25,51,5596258),Q>28&&t(I,ga,re,Q*.948,j,11,Q*.27,11,16378589),A(I,81*xo(K),81*gc(K),6+6*M())}for(let k=0;k<19;k++)n(I,28+k*.88,-.012,-3,.853,.15,4,ls);for(let k of[-1,1])for(let K=0;K<6;K++)r(I,28+K*3,-.74,-3+k*2,.24,3.67,.24,ls);for(let k=0;k<4;k++){let K=e(I,47+k*4,-.54,-8+k*5.5,k*1.43);r(K,0,0,0,1.81,.51,4.35,k%2?ma:Dn),r(K,0,.26,0,1.55,.09,3.86,ls),r(K,0,.32,0,1.3,.09,3.45,vn)}}w(I)}for(let[b,I,O]of[[0,-72,"PORT  CALDERHOOK"],[142,-72,"DORALUNA  BEACH"]]){let F=T(b,I,20);for(let D of[-1,1])r(F,D*9,3.61,0,.27,7.22,.27,vn);n(F,0,7.18,0,18.8,.4,.52,vn),l(F,0,6.91,.37,11.4,1.75,O,"#135345","#fff9da"),l(e(F,0,0,0,Hm),0,6.91,.37,11.4,1.75,"MIRALUZ","#135345","#fff9da"),w(F)}return{hidden:S,step(b){for(let I of v)I.g.visible=xc(b.x-I.x,b.z-I.z)<I.r+146}}}var F2=new jt,{PI:yc,sin:Xm,cos:qm}=Math,fn=16770751,Ri=2110790,Rf=1342329,cs=13123638,Mc=16765049,z2={hotel:["HOTEL ROSA",15240823,2712149],salon:["Lola",16762743,10302786],cafe:["CAF\xC9 NORTE",6928556,2049381],florist:["FLORISTA",14191734,2192977],suites:["LOS ARCOS",15720378,11558211],market:["MERCADO  LAS  FLORES",15972180,cs],bakery:["PANADER\xCDA",16239492,2250337],post:["CORREOS",9749439,1198960],gym:["SANTA LUZ   \u2022   BOXING CLUB",11753023,Ri],bank:["BANCO VELORA",14669245,2713964],auto:["CALLE  8   MOTOR",7705500,10825012],radio:["RADIO SOL   97.7 FM",15907477,Rf],east:["",8431015,Ri]};function Ym({city:i,group:e,add:t,box:n,bar:r,rod:s,oval:o,sign:a,pane:l,paint:c,lit:u,glass:h,surf:f,floor:d,roadMat:g,paving:x,palm:p,windows:m,random:M,bake:v}){let S=e(i.parent),T=[e(i.parent),e(i.parent)];function w(A,y,b,I){let O=(A+y)/2,F=(b+I)/2,D=y-A,U=I-b;d(S,O,F,D,U,0,x);for(let N of[-1,1]){n(S,O+N*D/2,-.051,F,.15,.15,U,fn),n(S,O,-.051,F+N*U/2,D,.15,.15,fn);for(let L of[-1,1])n(S,O+N*D/2,-.038,F+L*(U/2-1.24),.17,.142,2.4,cs),n(S,O+N*(D/2-1.24),-.038,F+L*U/2,2.4,.142,.17,cs)}}d(S,98,0,122,114,-.115,g,6);for(let[A,y]of[[32,47],[57,91],[101,137],[147,159]])w(A,y,-15.5,12.5),A===32||A===147?(w(A,y,-49,-24),w(A,y,21.5,49)):(w(A,y,-37,-24),w(A,y,21.5,35.5),w(A,y,-49,-45),w(A,y,43.5,49));for(let A of Ti){for(let y=-49;y<49;y+=3.5)if(ji.every(([b])=>Math.abs(b-y)>5.4)){n(S,A,-.104,y,.125,.012,2,Mc);for(let b of[-1,1])n(S,A+4.57*b,-.106,y,.08,.012,2.9,fn)}for(let[y]of ji)for(let b=-4;b<=4;b++)for(let I of[-1,1])A===142&&I===1&&Math.abs(y)>30||A===52&&I===-1&&Math.abs(y)>30||n(S,A+I*6.43,-.105,y+b*.87,1.96,.012,.46,fn)}for(let[A]of ji)for(let y=Math.abs(A)>30?57.5:31;y<143;y+=3.8)Ti.every(b=>Math.abs(y-b)>8)&&n(S,y,-.105,A,2.38,.011,.094,Mc);for(let A=32;A<159;A+=3.76)for(let y of[-49.5,49.5])y<0&&Math.abs(A-142)<10||(n(S,A,.3,y,3.8,.89,.54,12627353),n(S,A,.72,y,3.8,.09,.55,fn),n(S,A,.47,y,1.5,.18,.56,cs));n(S,158.7,1,0,.7,2.4,100,10191472);for(let[A,y]of Zi)p(i,A,y,6+M()*3.6);for(let A of Ti)for(let y of[-25.6,23.1]){let b=e(S,A-6.2,0,y);s(b,0,3,0,.14,6,.14,Ri),r(b,[0,5.65,0],[2.43,6.27,0],.085,Ri),n(b,2.64,6.26,0,1.13,.14,.42,Ri),n(b,2.67,6.16,0,1.02,.08,.33,Mc,u),a(e(b,0,3.84,0,yc),0,0,.1,2.83,.56,A===52?"LAS FLORES":A===96?"SANTA LUZ":"AV. DEL SOL","#135755","#fff4d3")}let R=e(S,73,0,-6);for(let[A,y,b,I]of[[.14,5.38,.26,fn],[.39,4.92,.36,Rf],[.59,5.06,.12,fn],[.68,4.77,.062,4041143],[1,.68,1.22,fn],[1.68,2.43,.2,Rf],[1.79,2.28,.05,5951180],[2,.31,.4,fn]])s(R,0,A,0,y,b,y,I,c);for(let A=0;A<12;A++){let y=A*yc/6;r(R,[1.13*qm(y),1.81,1.13*Xm(y)],[1.42*qm(y),.69,1.42*Xm(y)],.048,10153196,u)}for(let[A,y,b,I,O,F]of Mr){if(F==="fountain")continue;let D=e(T[+(A>96)],A,0,y),[U,N,L]=z2[F],z=F==="market",H=F==="gym";n(D,0,O/2,0,b,O,I,N,f.plaster),n(D,0,O-.23,0,b+.55,.39,I+.55,L),n(D,0,O+.075,0,b+.75,.22,I+.75,fn),n(D,0,O+.53,0,b*.71,1,I*.56,N);for(let k=0;k<3;k++){let K=b*(k-1)*.18;n(D,K,O+1.24,0,1.4,.72,1.21,8882054);for(let Y=0;Y<3;Y++)n(D,K,O+1.09+Y*.14,.616,1.19,.06,.02,Ri)}let X=A>147||A===39?3:y>0?2:0;for(let k=0;k<4;k++){let K=k%2?I:b,Y=e(D,0,0,0,k*yc/2);Y.translateZ((k%2?b:I)/2);let Q=Math.max(2,Math.floor(K/2.87)),re=(K-.82)/Q;n(Y,0,.31,.018,K,.61,.09,L),n(Y,0,3.76,.18,K+.17,.24,.63,L);for(let ie=0;ie<Q;ie++){let he=(ie-(Q-1)/2)*re;if(k===X)if(H||F==="radio"){l(Y,he,1.73,.12,re-.27,2.51,L);for(let ce=0;ce<6;ce++)n(Y,he,2.88-ce*.118,.28,re-.21,.073,.12,L);if(ie===1||ie===Q-2)if(H){n(Y,he,1.44,.29,1.27,1.63,.045,16768934),a(Y,he,1.95,.32,1.22,.42,"VIERNES","#a8312c","#fff0cf"),a(Y,he,1.02,.32,1.22,.61,"BOXEO","#242c38","#fff0cf");for(let ce of[-1,1])o(Y,he+.21*ce,1.55,.338,.41,.38,.07,cs)}else a(Y,he,1.65,.32,1.74,.56,"ON AIR","#96212a","#ffdfb4","neon")}else l(Y,he,1.73,.12,re-.27,2.51,L,z?0:(ie+Math.floor(A))%4,ie%4);else n(Y,he,1.88,.046,re-.31,2.13,.08,Ri),n(Y,he,1.85,.115,re-.45,1.84,.085,8890796,h),n(Y,he,1.85,.18,.062,1.9,.05,fn);for(let ce=5.52;ce<O-1;ce+=3){let we=F==="bank"?re-.13:re*.65;n(Y,he,ce,.064,we+.2,1.97,.14,L),t(Y,F2,he,ce,.14,we,1.83,1,16777215,m),n(Y,he,ce-.98,.2,we+.43,.11,.44,fn),k===X&&(n(Y,he,ce,.16,.072,1.89,.09,fn),(F==="hotel"||F==="suites"||F==="salon")&&(n(Y,he,ce-1.04,.55,re-.08,.15,1.32,fn),n(Y,he,ce-.59,1.12,re-.15,.83,.09,L),n(Y,he,ce-.15,1.12,re-.11,.07,.17,fn)))}}if(k!==X||!U)continue;let j=Math.min(K-.61,Math.max(4,U.length*.63));if(z||H||F==="cafe"||F==="florist"||F==="bakery"){let ie=Math.round(K/.6);for(let he=0;he<ie;he++){let ce=(he-(ie-1)/2)*K/ie,we=he%2?fn:L;n(Y,ce,3.19,.94,K/ie+.006,.085,1.96,we).rotation.x=.31,n(Y,ce,2.77,1.85,K/ie,.3,.085,we)}}else n(Y,0,3.21,.66,K+.07,.25,1.55,L),n(Y,0,3.04,1.36,K-.24,.08,.11,Mc,u);if(n(Y,0,4.21,.38,j+.28,1.38,.32,Ri),a(Y,0,4.21,.55,j,1.2,U,H?"#80232b":z?"#176253":"#193a49","#ffe6ab",F==="salon"?"script":"neon"),z){for(let ie=-4;ie<=4;ie++)if(ie){let he=ie*2.35;n(Y,he,.5,.5,2.12,.96,.93,10379318);for(let ce=0;ce<4;ce++)n(Y,he,.21+ce*.19,1,2.19,.135,.04,13206601);for(let ce=0;ce<12;ce++)o(Y,he+(ce%6-2.5)*.301,1.055+M()*.07,.3+Math.floor(ce/6)*.41,.295,.286,.32,[14369828,15768358,6986821][Math.abs(ie)%3])}}if(H)for(let ie of[-1,1])s(Y,ie*5.7,2.31,.65,.045,1.49,.045,Ri),s(Y,ie*5.7,1.37,.65,.54,1.4,.54,cs),s(Y,ie*5.7,1.93,.65,.565,.22,.565,Ri)}if(F==="radio"){let k=e(D,0,O+1,0);for(let K=0;K<8;K++){let Y=1.63-K*.18,Q=Y-.18,re=K%2?cs:fn,j=K*3;for(let ie of[-1,1])for(let he of[-1,1])r(k,[ie*Y,j,he*Y],[ie*Q,j+3,he*Q],.133,re),r(k,[ie*Y,j,he*Y],[-ie*Q,j+3,he*Q],.06,re),r(k,[ie*Y,j,he*Y],[ie*Q,j+3,-he*Q],.06,re)}o(k,0,24,0,.54,.67,.54,16725287,u);for(let K of[0,yc])a(e(D,0,O+2.42,0,K),0,0,4.67,11.52,2.42,"SOL  97.7","#922934","#ffedac","neon")}}for(let A of[S,...T])v(A);return T}function B2(){let e=new Uint8Array(1048576),t=8146,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(f){let d=Float32Array.from({length:f*f},n),g=f-1,x=(p,m)=>d[(p&g)+f*(m&g)];return(p,m)=>{let M=p*f/512,v=m*f/512,S=M|0,T=v|0,w=M-S,R=v-T;return w*=w*(3-2*w),R*=R*(3-2*R),(1-R)*((1-w)*x(S,T)+w*x(S+1,T))+R*((1-w)*x(S,T+1)+w*x(S+1,T+1))}}let[s,o,a,l,c,u]=[4,8,16,32,64,128].map(r);for(let f=0;f<512;f++)for(let d=0;d<512;d++){let g=4*(d+f*512);e[g]=255*(.78*n()+.22*u(d,f)),e[g+1]=255*(.44*s(d,f)+.26*o(d,f)+.14*a(d,f)+.09*l(d,f)+.05*c(d,f)+.02*u(d,f)),e[g+2]=255*(.49*l(d,f)+.27*c(d,f)+.16*u(d,f)+.08*n()),e[g+3]=255}let h=new Qo(e,512,512,Cn);return h.magFilter=un,h.minFilter=Mi,h.generateMipmaps=!0,h.wrapS=h.wrapT=di,h.needsUpdate=!0,h}var Cf=`
#include <project_vertex>
place=(modelMatrix*vec4(transformed,1.)).xyz;
`;function k2(i,e,t){return i.customProgramCacheKey=()=>e,i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=`varying vec3 place;
`+n.vertexShader.replace("#include <project_vertex>",Cf),n.fragmentShader=`varying vec3 place;
  uniform sampler2D speck;
  uniform sampler2D mirrorMap;
  uniform mat4 mirrorVP;
  `+n.fragmentShader;let r=e==="plaster"?`
   vec2 wall=vec2(place.x+place.z,place.y);
   vec3 gr=texture2D(speck,wall*.24).rgb;
   float stain=texture2D(speck,wall*vec2(.18,.034)).g;
   float age=1.0-smoothstep(0.,.85,wall.y+.27*gr.g);
   outgoingLight*=.99+(gr.r-.5)*.24+(gr.b-.5)*.18+(gr.g-.5)*.25+(stain-.5)*.35-age*.5;
   outgoingLight+=vec3(.014,.007,.004)*gr.g;
  `:`
   vec2 p=place.xz;
   vec3 m0=texture2D(speck,p*vec2(.089,.078)).rgb;
   vec3 m1=texture2D(speck,p*.237).rgb;
   vec3 m2=texture2D(speck,p*.53).rgb;
   vec3 V=normalize(cameraPosition-place);
   float graze=pow(1.-clamp(V.y,.0,1.),3.);
   float gutter=1.-smoothstep(.15,.83,abs(abs(p.x)-5.68));
   float moist=m0.g*.63+m1.g*.31+m2.b*.06;
   float gloss=smoothstep(.525,.608,moist+gutter*.185);
   vec4 q=mirrorVP*vec4(place,1.);
   vec2 uvR=q.xy/q.w*.5+.5;
   vec2 rough=vec2(m2.b-.5,m1.b-.5)*vec2(.055,.105)+vec2(m1.r-.5,m0.r-.5)*.075;
   uvR+=rough*mix(1.,.092,gloss);
   vec3 refl=texture2D(mirrorMap,clamp(uvR,.004,.996)).rgb;
   vec3 ray=reflect(-V,vec3(0.,1.,0.));
   float alignment=max(0.,dot(ray,normalize(vec3(.216,.255,-1.))));
   float h=pow(alignment,74.)*.23+pow(alignment,900.)*1.05;
   float grain=m1.r*.4+m0.r*.6;
   float patina=(moist-.5)*.83+(grain-.5)*.67+(m2.b-.5)*.25;
   `+(e==="tarmac"?`
   float track=smoothstep(.0,.3,abs(abs(abs(p.x)-1.93)-.65));
   float border=1.-smoothstep(.04,.23,abs(abs(p.x)-5.9));
   outgoingLight*=clamp(.84+patina+track*.15-border*.42-gloss*.58,.22,1.37);
   float spec=.061+(.18+gloss*.43)*graze+gloss*.22;
   outgoingLight=mix(outgoingLight,refl,spec*.73);
   outgoingLight+=vec3(1.,.53,.18)*h*(.04+gloss*.69+.25*graze)*(.36+grain);
   `:`
   float edge=(1.-smoothstep(0.,.53,abs(abs(p.x)-6.04)));
   float base=1.-smoothstep(0.,2.55,abs(abs(p.x)-13.));
   float band=1.-smoothstep(0.,1.4,abs(abs(p.x)-6.68));
   gloss*=.3+.64*band;
   outgoingLight*=clamp(.97+patina*.86-.31*edge-.27*base-.49*gloss,.28,1.29);
   outgoingLight+=refl*(.037+graze*.082+gloss*.35);
   outgoingLight+=vec3(1.,.52,.23)*h*(.044+.24*gloss)*(.3+grain);
   `);n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",r+`
#include <opaque_fragment>`)},i}function jm(i){let e=new pi(384,216,{depthBuffer:!0,stencilBuffer:!1}),t=B2(),n=new Gt,r=new G,s=new G,o={speck:{value:t},mirrorMap:{value:e.texture},mirrorVP:{value:new Je}},a=(x,p)=>k2(x,p,o),l=a(new Ct({roughness:.93,vertexColors:!0}),"plaster"),c=0,u=!0,h=new G,f=new Kt;function d(x,p){let m=Math.min(i?.34:.46,(i?432:768)/Math.max(x,p));e.setSize(Math.max(32,Math.round(x*m)),Math.max(32,Math.round(p*m))),u=!0}function g(x,p,m,M){if(i&&!u&&c++%2===1&&h.distanceToSquared(m.position)<.4&&f.angleTo(m.quaternion)<.085)return;u=!1,h.copy(m.position),f.copy(m.quaternion),r.copy(m.position),r.y=-r.y-.23,m.getWorldDirection(s),s.y*=-1,n.position.copy(r),n.up.set(0,-1,0),n.lookAt(s.add(r)),n.projectionMatrix.copy(m.projectionMatrix),n.updateMatrixWorld(),o.mirrorVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let v=M.map(w=>w.visible),S=x.getRenderTarget(),T=x.shadowMap.autoUpdate;M.forEach(w=>w.visible=!1),x.shadowMap.autoUpdate=!1;try{x.setRenderTarget(e),x.render(p,n)}finally{x.setRenderTarget(S),x.shadowMap.autoUpdate=T,M.forEach((w,R)=>w.visible=v[R])}}return{map:t,bind:a,plaster:l,reflect:g,resize:d}}function Zm(i){let e=new Wn({side:gn,depthWrite:!1,uniforms:{textureN:{value:i}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
 uniform sampler2D textureN;
 void main(){
  vec3 u=normalize(v);
  float h=max(u.y,0.);
  float r=distance(u,normalize(vec3(.216,.255,-1.)));
  float sun=exp(-r*3.1);
  vec3 sky=mix(vec3(.98,.52,.288),vec3(.245,.39,.585),smoothstep(.035,.43,h));
  sky=mix(sky,vec3(.032,.119,.265),smoothstep(.28,.92,h));
  vec2 p=u.xz/(h+.12)*vec2(.186,.28);
  vec3 a=texture2D(textureN,p).rgb,b=texture2D(textureN,p*2.7+.3).rgb;
  float n=a.g*.63+b.g*.26+a.b*.082+b.b*.028;
  float cloud=smoothstep(.48,.65,n)*smoothstep(.04,.16,h)*.82;
  vec3 vapor=mix(vec3(1.,.681,.419),vec3(.32,.288,.38),smoothstep(.46,.69,n));
  vapor+=vec3(.62,.27,.078)*sun;
  sky=mix(sky,vapor,cloud);
  sky+=vec3(1.,.52,.147)*(.64*sun+.86*exp(-r*13.4))+vec3(1.,1.,.85)*(1.-smoothstep(.019,.022,r));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
 }`}),t=new at(new Jr(201,32,20),e);return t.frustumCulled=!1,t.renderOrder=-2,t}function xa(i,e=!1){return i.customProgramCacheKey=()=>e?"storefront":"glazing",i.onBeforeCompile=t=>{t.vertexShader=`varying vec3 place;varying vec3 outside;
`+t.vertexShader.replace("#include <project_vertex>",Cf+"outside=normalize(mat3(modelMatrix)*normal);"),t.fragmentShader=`varying vec3 place;varying vec3 outside;
`+t.fragmentShader,e&&(t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
   vec3 vu=normalize(cameraPosition-place);
   vec2 offset=vec2(dot(vu,vec3(outside.z,0.,-outside.x)),vu.y);
   vec2 sq=floor(vMapUv*2.)*.5;
   vec2 glassUV=clamp(vMapUv-offset*.057,sq+.007,sq+.493);
   diffuseColor*=texture2D(map,glassUV);
  `)),t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 N=normalize(outside);
   vec3 V=normalize(cameraPosition-place);
   vec3 R=reflect(-V,N);
   float path=atan(R.z,R.x)*4.45;
   float strip=floor(path);
   float randomH=fract(sin(strip*12.89)*459.128);
   float building=.135+.46*randomH;
   float windowG=step(.24,fract(path*7.))*step(.44,fract(R.y*19.));
   vec3 structure=mix(vec3(.032,.067,.095),vec3(.18,.16,.17),randomH)*(1.-.52*windowG);
   vec3 above=mix(vec3(.94,.48,.21),vec3(.156,.322,.52),smoothstep(.05,.69,R.y));
   vec3 env=mix(structure,above,smoothstep(building-.004,building+.004,R.y));
   env+=vec3(.59,.32,.11)*exp(-45.*abs(R.y-.055));
   env=mix(vec3(.02,.038,.065),env,smoothstep(-.16,.02,R.y));
   float fres=pow(1.-abs(dot(V,N)),3.);
   `+(e?`
   outgoingLight=outgoingLight*(.84-.5*fres)+env*(.16+.63*fres);
   `:`
   outgoingLight=outgoingLight*.39+env*(.32+.54*fres);
   `)+`
   #include <opaque_fragment>
  `)},i}function bc(i){i.customProgramCacheKey=()=>"polished",i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 place;varying vec3 outside;
`+e.vertexShader.replace("#include <project_vertex>",Cf+"outside=normalize(mat3(modelMatrix)*normal);"),e.fragmentShader=`varying vec3 place; varying vec3 outside;
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 N=normalize(outside);
   vec3 V=normalize(cameraPosition-place);
   vec3 R=reflect(-V,N);
   float path=atan(R.z,R.x)*4.45;
   float randomH=fract(sin(floor(path)*12.89)*459.128);
   float building=.135+.46*randomH;
   float windowG=step(.24,fract(path*7.))*step(.44,fract(R.y*19.));
   vec3 structure=mix(vec3(.032,.067,.095),vec3(.18,.16,.17),randomH)*(1.-.52*windowG);
   vec3 above=mix(vec3(.97,.57,.27),vec3(.21,.36,.52),smoothstep(.05,.69,R.y));
   vec3 env=mix(structure,above,smoothstep(building-.008,building+.008,R.y));
   env+=vec3(.97,.53,.18)*exp(-23.*abs(R.y-.055));
   env=mix(vec3(.034,.026,.031),env,smoothstep(-.16,.02,R.y));
   float fres=pow(1.-abs(dot(V,N)),3.);
   float sunLight=pow(max(0.,dot(R,normalize(vec3(.216,.255,-1.)))),67.);
   outgoingLight+=env*(.17+.54*fres)+vec3(1.,.61,.22)*sunLight;
   #include <opaque_fragment>
  `)}}var{cos:Sc,sin:_a,PI:Ci}=Math;function Jm({root:i,group:e,add:t,box:n,bar:r,bake:s,texture:o,footprint:a,shell:l,paint:c,lit:u,mobile:h}){let f=new Ct({roughness:.27,metalness:.29,vertexColors:!0,side:Yt});bc(f);let d=xa(new Ct({color:7902366,metalness:.25,roughness:.17,transparent:!0,opacity:.48,depthWrite:!1,vertexColors:!0,side:Yt})),g=1315867,x=2303275,p=14144455,m=15764003,M=[11347994,3184518,2509159,12220984,12795945,2318683],v=[16757592,15656905,13084777,16770764,16772282,11980988],S=new An(1,1,1,h?20:32),T=new Kr(.207,.015,6,h?20:30),w=o(128,128,O=>{let F=O.createRadialGradient(64,64,0,64,64,64);for(let[D,U]of[[0,1],[.12,.57],[.36,.17],[.75,.033],[1,0]])F.addColorStop(D,"rgba(255,255,255,"+U+")");O.fillStyle=F,O.fillRect(0,0,128,128)});function R(O,F,D,U,N,L){let z=new Tl(new Ko({map:w,color:L,transparent:!0,blending:Hr,depthWrite:!1}));return z.position.set(F,D,U),z.scale.set(N,N*.68,1),O.add(z),z}function A(O,F,D,...U){let N=[],L=[];for(let H of[0,1,2,0,2,3])N.push(...U[H]),L.push(H===1||H===2?1:0,H>=2?1:0);let z=new Et;z.setAttribute("position",new et(N,3)),z.setAttribute("uv",new et(L,2)),z.computeVertexNormals(),t(O,z,0,0,0,1,1,1,F,D)}function y(O,F,D){let U=new xt,N=e(U,0,0,0);U.position.set(O*.899,.338,F);let L=(z,H,X,k,K)=>{let Y=t(N,S,O*z,0,0,H,X,H,k,K);return Y.rotation.z=Ci/2,Y};L(0,.336,.226,1184279),L(.107,.318,.041,2302503),L(.124,.297,.016,1316122),L(.133,.222,.019,p,c),L(.148,.197,.025,2631466),t(N,T,O*.146,0,0,1,1,1,p,c).rotation.y=Ci/2;for(let z=0;z<(D?14:7);z++){let H=Ci*2*z/(D?14:7),X=D?.138:.115;n(N,O*.164,_a(H)*X,Sc(H)*X,.018,D?.024:.048,D?.119:.164,D?13943198:11315361,c).rotation.x=-H}L(.17,.067,.028,13485747,c),L(.188,.039,.013,4207665);for(let z=0;z<5;z++)n(N,O*.191,.051*_a(z*1.257),.051*Sc(z*1.257),.014,.016,.016,p);return s(N),{pivot:U,roll:N,z:F}}function b(O){let[F,D,,,U]=Xn[O],N=M[U],L=v[U],z=U%2===1,H=new xt,X=e(i,F,-.115,D,F<0?Ci:0),k=e(X),K=[],Y=[],Q=[],re=z?1.434:1.381,j=z?-1.127:-.916,ie=z?.419:.262;a(k,0,0,3.54,6.52,.017);for(let le of[-1,1])for(let $ of[-1,1])a(k,le*.884,1.42*$,.84,1.12,.021);s(k),n(H,0,.382,0,1.55,.411,4.59,g),n(H,0,.568,.021,1.721,.449,4.642,N,c),l(H,[[.68,.948,2.38,-2.36,.129],[.755,.967,2.37,-2.36,.136,.021],[.837,.923,2.22,-2.28,.116,.067],[.887,.851,1.13,-1.62,.145]],N,f),l(H,[[re-.04,.747,ie+.066,j-.04,.093],[re+.014,.721,ie,j,.1],[re+.034,.618,ie-.182,j+.14,.12]],U===3?16769200:N,f),A(H,2503493,d,[-.815,.885,1.095],[.815,.885,1.095],[.724,re,ie],[-.724,re,ie]),A(H,2503744,d,[.818,.897,-1.679],[-.818,.897,-1.679],[-.701,re,j],[.701,re,j]),n(H,0,.892,-1.691,1.626,.031,.042,g),n(H,0,.892,1.095,1.61,.024,.044,g);for(let le of[-1,1]){let $=ee=>le*ee,se=(ee,_e,fe)=>[$(ee),_e,fe];for(let ee of[-1,1]){let _e=ee*1.42,fe=y(le,_e,z);Y.push(fe),X.add(fe.pivot);for(let de=0;de<14;de++){let Ie=de/14*Ci,Re=(de+1)/14*Ci,Ne=se(.968,.319+.402*_a(Ie),_e+.419*Sc(Ie)),ze=se(.968,.319+.402*_a(Re),_e+.419*Sc(Re));A(H,N,f,Ne,ze,se(.961,.756,ze[2]),se(.961,.756,Ne[2])),r(H,Ne,ze,.029,z?p:3679013,c)}for(let de of[-1,1])r(H,se(.968,.319,_e+de*.419),se(.948,.223,_e+de*.427),.026,x);n(H,$(.903),.46,ee*2.091,.119,.496,.506,N,c),n(H,$(.964),.568,ee*2.069,.023,.061,.421,x),n(H,$(.965),.645,ee*2.174,.024,.078,.152,ee>0?m:11936798,u),n(H,$(.91),.246,ee*2.055,.128,.064,.444,g)}n(H,$(.88),.471,0,.136,.51,2.024,1907488),n(H,$(.927),.234,0,.088,.096,2.048,N,c),n(H,$(.975),.25,0,.011,.036,2.023,x),n(H,$(.946),.493,-.916,.041,.421,.199,N,c);let ve=z?-.292:-.796;z&&(n(H,$(.951),.51,-.649,.027,.475,.673,N,c),n(H,$(.974),.683,-.787,.03,.044,.21,p,c),n(H,$(.971),.558,-.652,.017,.041,.704,g));let xe=new xt,C=e(xe,0,0,0),E=.999-ve;if(xe.position.set($(.951),0,.999),n(C,0,.514,-E/2,.055,.475,E-.016,N,c),n(C,$(.031),.549,-E/2,.023,.051,E-.02,x),n(C,$(.041),.568,-E/2,.012,.014,E-.01,p,c),n(C,$(.033),.699,-E+.186,.026,.059,.207,g),n(C,$(.05),.716,-E+.186,.026,.021,.189,p,c),n(C,$(.03),.742,-E/2,.013,.019,E-.028,L,c),A(C,N,f,se(.023,.749,-.015),se(.023,.749,-E),se(-.104,.894,-E),se(-.104,.894,0)),r(C,se(-.103,.894,-E),se(-.104,.894,-.002),.042,z?p:g,c),A(C,2241355,d,se(-.095,.886,-E),se(-.104,.889,.004),se(-.227,re-.041,ie-.977),se(-.219,re-.041,-E+.023)),r(C,se(-.104,.895,-E),se(-.216,re-.023,-E+.014),.049,g),r(C,se(-.1,.877,-.061),se(.092,1.008,-.15),.041,x),n(C,$(.12),1.014,-.154,.181,.113,.111,N,c),n(C,$(.122),1.014,-.214,.157,.088,.021,p,d),s(C),Q.push({k:le,hinge:xe}),A(H,2504260,d,se(.838,.898,-1.513),se(.846,.891,ve),se(.738,re-.036,ve+.028),se(.719,re-.036,j+.058)),A(H,N,f,se(.82,.887,-1.71),se(.856,.887,-1.39),se(.734,re,j+.095),se(.701,re+.01,j-.043)),r(H,se(.835,.894,1.061),se(.721,re,.36+(z?.093:-.072)),.074,N,c),r(H,se(.751,re-.018,j),se(.751,re-.018,ie+.06),.039,z?p:x,c),r(H,se(.791,.907,-1.692),se(.674,re-.013,j+.022),.041,x),r(H,se(.84,.898,-1.62),se(.84,.898,ve),.042,z?p:g,c),n(H,$(.916),.779,-1.587,.025,.02,1.271,L,c),!z)for(let ee=0;ee<4;ee++)r(H,se(.849,.923+ee*.056,-1.36+ee*.091),se(.854,.923+ee*.056,-1.214+ee*.091),.03,x);r(H,se(.53,.87,1.17),se(.579,.823,2.149),.015,4271400),n(H,$(.425),.673,-.545,.486,.548,.185,3286564).rotation.x=-.19,n(H,$(.425),1.01,-.61,.335,.207,.142,4600878),n(H,$(.425),.447,-.21,.527,.133,.672,4994096),n(H,$(.392),.765,-1.126,.648,.205,.28,2697003)}n(H,0,.889,-.32,1.636,.017,2.638,2301473),n(H,0,.722,.721,1.64,.282,.404,x),n(H,0,.844,.487,1.577,.099,.151,3286817),t(H,T,.406,.834,.271,.871,.871,.861,g).rotation.x=.268;for(let le of[-1,1]){let $=new xt;if($.position.z=le*2.38,$.rotation.y=le<0?Ci:0,n($,0,.325,0,1.813,.136,.074,x),n($,0,.429,.016,1.938,.127,.146,z?p:N,c),n($,0,.446,.09,1.94,.054,.03,g),n($,0,.502,.087,1.853,.019,.02,p,c),n($,0,.634,.012,1.847,.232,.033,g),le===1){for(let se=0;se<6;se++)n($,0,.563+.027*se,.039,.76,.011,.012,11512742,c);n($,0,.64,.041,.073,.12,.02,12884820,c)}for(let se of[-1,1])if(le<0){n($,se*.585,.637,.032,.615,.169,.04,5707032);for(let ve=0;ve<4;ve++){let xe=.352+ve*.149;n($,se*xe,.64,.055,.128,.13,.017,ve===3?15295e3:9704976,u);for(let C=0;C<3;C++)n($,se*xe,.599+.04*C,.07,.124,.014,.013,ve===3?16750113:15148818,u)}}else{for(let ve=0;ve<2;ve++)n($,se*(.512+.191*ve),.645,.035,.178,.135,.039,16113578,u),n($,se*(.512+.191*ve),.65,.057,.14,.088,.009,16773326,u);n($,se*.838,.645,.041,.062,.143,.026,m,u)}if(le<0){let se=o(256,96,(ve,xe,C)=>{ve.fillStyle="#ffedcd",ve.fillRect(0,0,xe,C),ve.fillStyle="#a4412d",ve.font="bold 17px sans-serif",ve.textAlign="center",ve.fillText("SANTA  VELORA",128,20),ve.fillStyle="#192e49",ve.font="bold 60px sans-serif",ve.fillText("MLZ  "+(180+O),128,77,226),ve.strokeStyle="#514c50",ve.lineWidth=7,ve.strokeRect(0,0,xe,C)});t($,new jt,0,.632,.075,.459,.171,1,16777215,new St({map:se,vertexColors:!0}));for(let ve of[-1,1]){let xe=t($,S,ve*.656,.206,.023,.07,.169,.07,p,c);xe.rotation.x=Ci/2,t($,S,ve*.656,.206,.112,.053,.013,.053,g).rotation.x=Ci/2}if(!z){for(let ve of[-1,1])n($,ve*.58,.859,-.22,.065,.132,.113,g);n($,0,.926,-.22,1.807,.051,.172,N,c).rotation.x=.14}}H.add($)}s(H);for(let le of Q)H.add(le.hinge);X.add(H),X.updateWorldMatrix(!0,!0);let he=new xt,ce=new Map,we=X.matrixWorld.clone().invert();X.traverse(le=>{if(!le.isMesh)return;ce.has(le.material)||ce.set(le.material,[]);let $=le.geometry.clone();$.applyMatrix4(new Je().multiplyMatrices(we,le.matrixWorld)),ce.get(le.material).push($)});for(let[le,$]of ce){let se=new at(es($),le);se.castShadow=!le.isMeshBasicMaterial&&le!==d,se.receiveShadow=!0,he.add(se),$.forEach(ve=>ve.dispose())}i.add(he);let Fe=new St({color:16726307}),te=new St({color:16775640});for(let le of[-1,1]){let $=new at(new kt(.413,.081,.017),Fe);$.position.set(le*.503,.642,-2.463),H.add($);let se=new at(new kt(.157,.071,.02),te);se.position.set(le*.331,.344,-2.428),H.add(se);let ve=R(H,le*.52,.639,-2.491,1.31,16723730),xe=R(H,le*.62,.626,2.456,1.36,16768426),C=new at(new jt(.835,2.56),new St({color:16722704,transparent:!0,depthWrite:!1,map:w,blending:Hr}));C.rotation.x=-Ci/2,C.position.set(le*.55,.014,-2.95),X.add(C),K.push({light:$,reverse:se,red:ve,warm:xe,trail:C})}function be(le,$){let se=$.seat===O,ve=$.door?.id===O?$.door:null;if(X.position.set(le.x,le.y,le.z),X.rotation.y=le.angle,X.visible=!!(se||ve),he.visible=!X.visible,he.visible){he.position.copy(X.position),he.rotation.y=le.angle;return}H.rotation.x=le.pitch,H.rotation.z=le.roll,H.position.y=se?.0025*_a($.clock*31)+le.impact*.013:0;for(let xe of Q)xe.hinge.rotation.y=ve&&xe.k===ve.side?-xe.k*1.04*Mt(0,.29,ve.f)*(1-Mt(.61,1,ve.f)):0;for(let xe of Y)xe.pivot.rotation.y=xe.z>0?le.steer:0,xe.roll.rotation.x=le.spin;for(let xe of K)xe.light.visible=se&&le.brake,xe.reverse.visible=se&&le.gear===-1,xe.red.visible=xe.warm.visible=xe.trail.visible=se,xe.red.material.opacity=le.brake?.98:.32,xe.warm.material.opacity=.57,xe.trail.material.opacity=le.brake?.825:.276}return{base:X,body:H,update:be}}let I=Xn.map((O,F)=>F?b(F):null);return{list:I,step(O){for(let F=1;F<I.length;F++)I[F].update(O.fleet[F],O)}}}var{cos:Km,sin:V2,PI:gi}=Math;function $m({city:i,group:e,add:t,box:n,bar:r,rod:s,oval:o,sign:a,texture:l,paint:c,lit:u,leaf:h}){let f=1788,d=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,g=b=>b[Math.floor(d()*b.length)],x=11372640,p=1913656,m=16770758,M=5534777,v=new St({transparent:!0,opacity:.66,depthWrite:!1,vertexColors:!0,map:l(128,128,b=>{let I=b.createRadialGradient(64,64,3,64,64,64);I.addColorStop(0,"rgba(24,16,16,1)"),I.addColorStop(.64,"rgba(24,12,16,.47)"),I.addColorStop(1,"rgba(24,12,16,0)"),b.fillStyle=I,b.fillRect(0,0,128,128)})}),S=new jt;function T(b,I,O,F){t(i,S,b,.008,I,O,F,1,16777215,v).rotation.x=-gi/2}for(let[b,I]of ri)T(b,I,2.1,2.55);for(let[b,I]of ns)T(b,I,1.58,3.55);for(let[b,I]of Sr){T(b,I,1.22,1.22);let O=Math.sign(b);for(let D of[.14,.27,.68,.85,5.91,6.37])s(i,b,D,I,D<1?.318:.157,.052,D<1?.318:.157,x,c);let F=e(i,b,0,I,-O*gi/2);n(F,0,2.1,.089,.455,.657,.047,p),I===31||I===-38?a(F,0,2.1,.121,.426,.618,"BUS","#175162","#fff1c6"):a(F,0,2.1,.121,.426,.618,"P","#1e6963","#f5eace")}for(let b of[-1,1]){for(let I of[22.42,11.44,-14.53,-25.1,34.81,-35]){let O=b*5.639;n(i,O,-.107,I,.451,.018,.884,1710882);for(let F=0;F<12;F++)n(i,O,-.09,I-.395+.071*F,.429,.016,.026,6838605,c);for(let F of[-1,1])n(i,O+F*.207,-.093,I,.026,.014,.865,9797994)}for(let I of[-20,17]){let O=e(i,b*5.05,0,I);s(O,0,-.106,0,.678,.025,.678,2499881),s(O,0,-.091,0,.554,.01,.554,6380114);for(let F=-3;F<=3;F++)n(O,0,-.084,F*.058,.46-.054*Math.abs(F),.012,.025,3352626)}for(let I=0;I<264;I++){let O=b*(5.34+d()**1.9*4.4),F=d()*92-46,D=Math.abs(O)<6.13||Math.abs(F-17)<4.5||Math.abs(F+19.75)<4.24?-.099:.009,U=t(i,S,O,D,F,.014+d()*.034,.04+d()*.089,1,g([10380342,12814667,6902316,6436644,8218946,13152123]));U.rotation.order="YXZ",U.rotation.x=-gi/2,U.rotation.y=d()*gi}}for(let[b,I,O,F]of[[-13,11.09,0,"OCEAN  DR"],[13,11.41,0,"PALM  AVE"],[-13,-14.48,gi,"PALM  AVE"],[13,-25.99,0,"MAR\xC9A  ST"]]){let D=-Math.sign(b),U=e(i,b,3.05,I,O),N=D*Km(O);r(U,[0,.33,0],[N*1.72,.33,0],.053,p),n(U,N*.89,.024,0,1.57,.395,.092,p),a(U,N*.89,.024,.052,1.54,.37,F,"#17493f","#fffddb")}function w(b,I,O,F){n(b,I,.315,O,F,.51,.42,13085573),n(b,I,.56,O,F+.09,.118,.485,m),n(b,I,.617,O,F-.07,.043,.388,4468511);for(let D=0;D<F*18;D++){let U=I+(d()-.5)*(F-.12),N=O+(d()-.5)*.37,L=.22+d()*.487,z=o(b,U,.56+L*.41,N,.181,L,.122,g([2638381,2774327,M,6782258,9741379]));if(z.rotation.z=d()*1.34-.67,z.rotation.x=(N-O)*3.2,D%2===0){let H=g([13643084,16744833,15483703,14703436]);for(let X=0;X<3;X++)o(b,U+Km(X*2)*.049,.51+L,N+V2(X*2)*.056,.099,.085,.075,H)}}}let R=new St({transparent:!0,opacity:.56,blending:Hr,depthWrite:!1,vertexColors:!0,side:Yt,map:l(128,128,b=>{let I=b.createRadialGradient(64,64,0,64,64,63);for(let[O,F]of[[0,1],[.12,.64],[.36,.27],[.71,.075],[1,0]])I.addColorStop(O,"rgba(255,244,221,"+F+")");b.fillStyle=I,b.fillRect(0,0,128,128)})});function A(b,I,O,F,D,U,N){t(b,S,I,O,F,D,U,1,N,R)}function y([b,I,O,F,D,U],N,L,z,H,X){let k=U==="depot",K=U==="motel",Y=U==="diner";for(let Q of[-1,1]){let re=Q*(F/2-.63);if((k||K||U==="cinema")&&w(N,Q*(F/2-2.27),.249,3.01),Q===1)for(let ie of[.36,.42,.48])n(N,0,ie,.031,F,.035,.092,L);let j=e(N,Q*F/2,0,-O/2,Q*gi/2);for(let ie of[.38,.46,.54,2.75,2.88])n(j,0,ie,.071,O,.063,.071,L);n(j,-O*.31,1.591,.108,1.39,2.413,.119,5654340),n(j,-O*.31,1.535,.18,1.229,2.354,.063,L),n(j,-O*.31+.42,1.39,.249,.09,.19,.09,x,c);for(let ie=0;ie<7;ie++)n(j,-O*.31,.619+ie*.044,.228,.678,.029,.036,p);for(let ie of[-1,1])s(j,ie*(O*.5-.51),D*.5,.108,.107,D,.107,x,c);if(k||K||Y||U==="cinema"){let ie=K?"PALMERA":k?"SANTA VELORA":Y?"Bluebird":"CINE  MIRAMAR",he=K?"MOTOR LODGE    \u2022    POOL    \u2022    A/C":k?"INTERCITY    \u2022    TICKETS    \u2022    PARCELS":Y?"BURGERS    \u2022    PIE    \u2022    COFFEE":"TWO SHOWS NIGHTLY",ce=K?"#923544":k?"#224861":Y?"#b03437":"#7b2c37";n(j,1,1.665,.134,6.32,1.845,.156,7950404),a(j,1,1.88,.221,6.17,1.206,ie,ce,"#fff0c8",Y||K?"script":"neon"),a(j,1,1.031,.221,6.17,.412,he,"#f9d59d",ce)}if(k||K){let ie=H+Q*1.28;n(N,ie,2.16,.192,.15,.78,.27,p),s(N,ie,2.16,.38,.149,.56,.149,16769697,u);for(let he of[-1,1])s(N,ie,2.16+he*.3,.38,.211,.098,.211,x,c);A(N,ie,2.16,.51,1.1,1.42,16751185)}U!=="bar"&&(n(N,re,2.11,.425,.158,1.06,.105,p),r(N,[re,2.12,.42],[re,2.89,X-.149],.055,x,c))}for(let Q=-F/2+.63;Q<F/2;Q+=1.02)n(N,Q,2.83,X/2,.043,.063,X-.024,7557445),(K||Y||U==="cinema")&&(o(N,Q,2.89,X+.099,.089,.089,.092,16770743,u),A(N,Q,2.89,X+.156,.664,.664,16750650));for(let Q=-F/2+1.3;Q<F/2;Q+=2.1){n(N,Q,2.845,.8,.82,.055,.254,8742230,c);let re=t(N,S,Q,2.792,.8,1.44,.78,1,16751445,R);re.rotation.x=gi/2}if(k)for(let Q of[-7.88,1.34,6.65]){let re=e(N,Q,2.474,1.21,-gi/2),j=Q<0?"BAY   3":Q<3?"TICKETS":"BAY   2";n(re,0,0,0,1.554,.412,.092,p);for(let ie of[-1,1])s(re,.52*ie,.315,0,.031,.41,.031,x);a(re,0,0,.049,1.51,.376,j,"#193d4a","#ffde8d"),a(e(re,0,0,0,gi),0,0,.049,1.51,.376,j,"#193d4a","#ffde8d")}if(K){for(let Q of[-7.3,-.8,9.2])for(let re of[.09,.52,.62,2.53,2.66,2.776])s(N,Q,re,1.35,re<.56?.44:.288,.052,re<.56?.44:.288,x,c);for(let Q of[-1,1]){let re=e(N,-5.2+.327*Q,6.63,1.54,Q*gi/2);for(let j=-2;j<3;j++)A(re,0,j*1.2,.09,2.42,2.7,16463400);for(let j=0;j<23;j++)for(let ie of[-1,1])o(re,ie*.727,3.07-j*.277,.112,.063,.063,.063,16771216,u)}}}return{wall:y,alphaShadow:v,glow:R}}function Qm({root:i,horizon:e,group:t,add:n,box:r,bar:s,rod:o,paint:a,lit:l,sign:c}){let u=[];r(e,-100,.06,0,66,.69,211,8416605);for(let d=-68;d<80;d+=7){for(let g of[-1,1])s(e,[-61,2.4,d],[-61,4.71,d+g*1.93],.449,10191472);r(e,-58.1,5.48,d,.179,.743,7.04,10651763),r(e,-58,5.86,d,.142,.159,7.04,5391174),r(e,-61,4.752,d,5.78,.372,7.013,5720395),r(e,-67,.58,d,1.53,.81,7,10783601),r(e,-67.12,1.096,d,.234,.266,7,15845279),d%2&&(s(e,[-58,5.67,d],[-58,9.3,d],.085,4078914),r(e,-58.56,9.31,d,1.16,.124,.165,4078914),r(e,-58.99,9.245,d,.41,.13,.166,16763764,l))}for(let d=-49;d<50;d+=6.5){let g=t(e,-38.5,0,d);r(g,0,-.116,0,1.592,.31,6.51,9198135);for(let x of[-1,1])o(g,.772,.012,x*2.9,.263,2.184,.263,5587511),o(g,.772,1.124,x*2.9,.351,.182,.351,14930875),r(g,-4,-.115,x*2.7,7.08,.32,.527,10776134)}for(let d of[-35,-24,-10,2,11,26,38]){let g=t(i,-44.5,0,d,.28*Math.sin(d));u.push(g);let x=new An(1,.67,.95,10);n(g,x,0,-.124,0,1.258,1,3.636,16248532,a),o(g,0,.29,0,2.572,.165,7.322,2113614),o(g,0,.417,0,2.441,.122,7.06,16773067),r(g,0,.69,-.38,1.57,.607,2.94,15655114);for(let p of[-1,1])for(let m of[-1,1])r(g,p*.793,.76,m*.51-.48,.031,.241,.91,2503492);o(g,0,4,.34,.074,7.4,.074,12627350),s(g,[0,1.91,.37],[0,1.91,-2.14],.09,11972263);for(let p of[-1,1])s(g,[0,.421,p*3.1],[0,7.34,.34],.023,3682095);r(g,0,7.24,.033,.033,.35,.64,d>0?13189429:2714235)}let h=t(e,-31.74,1.13,17,gi/2);r(h,0,0,0,2.42,.482,.108,7753005),c(h,0,0,.061,2.385,.44,"PELICAN  PIER","#13483f","#fff2c4");for(let d of[-1,1])o(h,.78*d,-.256,0,.067,.91,.067,6046516);let f=function(d){for(let[g,x]of u.entries())x.position.y=.045*Math.sin(d*.72+g*3.1),x.rotation.z=Math.sin(d*.631+g)*.027};return f.boats=u,f}var an=Math.PI,Nn=Math.sin,oi=Math.cos,Tc=(...i)=>new G(...i),e0=i=>new We(i),Un=16772557,us=2109504,Ac=1995124,_o=13191992;var G2=8972763;function t0(i,e,t,n){let r=jm(t),s=8357,o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=_=>_[Math.floor(o()*_.length)];function l(_,V,W,Z=1){let q=e(_,V);W(q.getContext("2d"),_,V);let ne=new dr(q);return ne.colorSpace=At,ne.wrapS=ne.wrapT=di,ne.repeat.setScalar(Z),ne.anisotropy=4,ne}let c=new xt;i.add(c);let u=(_,V=0,W=0,Z=0,q=0)=>{let ne=new xt;return _.add(ne),ne.position.set(V,W,Z),ne.rotation.y=q,ne},h=new Ct({vertexColors:!0,roughness:.89}),f=new Ct({vertexColors:!0,roughness:.32,metalness:.18}),d=new Ct({vertexColors:!0,roughness:.18,metalness:.38}),g=new St({vertexColors:!0}),x=new Ct({vertexColors:!0,side:Yt,roughness:.82});xa(d),bc(f),n&&(n.colorSpace=At,n.anisotropy=4);let p=n?xa(new St({map:n,vertexColors:!0}),!0):null,m=new eo(.5,0),M=new kt,v=new Jr(.5,8,6),S=new An(.5,.5,1,9),T=new An(.5,.5,1,16),w=new Map;function R(_,V,W,Z,q,ne,me,Ee,ge,Te=h){let Me=new at(V,Te);return Me.position.set(W,Z,q),Me.scale.set(ne,me,Ee),_.add(Me),Me.tint=ge,Me}let A=(_,...V)=>R(_,M,...V),y=(_,...V)=>R(_,V[3]<.199?m:v,...V),b=(_,...V)=>R(_,S,...V),I=Tc(0,1,0);function O(_,V,W,Z,q,ne=h){let me=Tc(...V),Ee=Tc(...W),ge=me.clone().lerp(Ee,.5),Te=b(_,ge.x,ge.y,ge.z,Z,me.distanceTo(Ee),Z,q,ne);return Te.quaternion.setFromUnitVectors(I,Ee.sub(me).normalize()),Te}function F(_){_.updateWorldMatrix(!0,!0);let V=_.matrixWorld.clone().invert(),W=new Map,Z=new Je;_.traverse(q=>{if(!q.isMesh||q.tint===void 0)return;let ne=q.geometry,me=q.material;ne.index&&(w.has(ne)||w.set(ne,ne.toNonIndexed()),ne=w.get(ne));let Ee=ne.clone();Ee.applyMatrix4(Z.multiplyMatrices(V,q.matrixWorld));let ge=e0(q.tint),Te=Ee.attributes.position.count,Me=new Float32Array(Te*3);for(let pe=0;pe<Te;pe++){let Oe=Ee.attributes.position.getY(pe),Be=me.isMeshBasicMaterial?1:.67+.33*lt((Oe+.05)/1.64,0,1);(me===N||me===U)&&(Be=1),Me[pe*3]=ge.r*Be,Me[pe*3+1]=ge.g*Be,Me[pe*3+2]=ge.b*Be}Ee.setAttribute("color",new Ht(Me,3)),W.has(me)||W.set(me,[]),W.get(me).push(Ee)}),_.clear();for(let[q,ne]of W){let me=es(ne,!1),Ee=new at(me,q);Ee.castShadow=!q.isMeshBasicMaterial&&q!==d,Ee.receiveShadow=!0,_.add(Ee),ne.forEach(ge=>ge.dispose())}return _}function D(_,V,W,Z){for(let q=0;q<Z;q++)_.fillStyle=o()>.5?"rgba(246,215,197,.16)":"rgba(34,24,30,.18)",_.fillRect(o()*V,o()*W,o()*2+.4,o()*1.75+.3)}let U=new Ct({map:l(512,512,(_,V,W)=>{_.fillStyle="#48474c",_.fillRect(0,0,V,W),D(_,V,W,41500);for(let Z=0;Z<55;Z++)_.fillStyle="rgba(6,23,30,.034)",_.fillRect(o()*V,0,o()*21+2,W);_.strokeStyle="#312f3466",_.lineWidth=1.5;for(let Z=0;Z<9;Z++){_.beginPath();let q=o()*510,ne=o()*500;_.moveTo(q,ne);for(let me=0;me<20;me++)_.lineTo(q+=o()*10-4,ne+=o()*9-2);_.stroke()}}),roughness:.68,vertexColors:!0}),N=new Ct({map:l(512,512,(_,V,W)=>{_.fillStyle="#756965",_.fillRect(0,0,V,W);for(let Z=0;Z<512;Z+=128)for(let q=0;q<512;q+=128)_.fillStyle=a(["#b9a698","#bea99b","#c7b2a1","#c4b5aa","#c1ad9f"]),_.fillRect(Z+1,q+1,126.5,126.5),_.fillStyle="#36282925",_.fillRect(Z+1,q+1,126,2),_.fillRect(Z+1,q+1,2,126),_.fillStyle="#ffedde77",_.fillRect(Z+1,q+126,126,1),_.fillRect(Z+126,q+1,1,126);D(_,V,W,24500)}),vertexColors:!0});function L(_,V,W,Z,q,ne,me,Ee=5.8){let ge=new jt(Z,q),Te=ge.attributes.uv;for(let pe=0;pe<4;pe++)Te.setXY(pe,Te.getX(pe)*Z/Ee,Te.getY(pe)*q/Ee);let Me=R(_,ge,V,ne,W,1,1,1,16777215,me);return Me.rotation.x=-an/2,Me}function z(_,V,W,Z,q,ne,me,Ee,ge,Te="block"){let Me=128,pe=Math.max(96,Math.round(Me*q/ne)),Oe=l(pe,Me,(ke,rt,st)=>{ke.fillStyle=Ee,ke.fillRect(0,0,rt,st),ke.strokeStyle=ge,ke.lineWidth=st*.02,ke.strokeRect(4,4,rt-8,st-8),ke.fillStyle=ge,ke.textAlign="center",ke.textBaseline="middle",ke.font=Te==="script"?"bold italic 84px Georgia, serif":"900 84px Arial, sans-serif",ke.shadowColor=ge,ke.shadowBlur=Te==="neon"?13:0,ke.fillText(me,rt*.5,st*.55,rt*.88)}),Be=new St({map:Oe,vertexColors:!0});return R(_,new jt,V,W,Z,q,ne,1,16777215,Be)}let H=new Ct({vertexColors:!0,roughness:.36,metalness:.12,map:l(128,192,(_,V,W)=>{let Z=_.createLinearGradient(0,0,0,W);Z.addColorStop(0,"#527789"),Z.addColorStop(.55,"#304655"),Z.addColorStop(.61,"#efb483"),Z.addColorStop(.71,"#977465"),Z.addColorStop(1,"#243944"),_.fillStyle=Z,_.fillRect(0,0,V,W),_.fillStyle="#182930ac";for(let q=0;q<V;q+=11)_.fillRect(q,108+o()*30,12,W);for(let q=0;q<V;q+=14)_.fillStyle="#fff6d51f",_.fillRect(q,0,3,W);_.fillStyle="#20262e92",_.fillRect(0,0,V,22);for(let q=0;q<52;q+=6)_.fillRect(0,q,V,2);_.fillStyle="#fff0c51f",_.beginPath(),_.moveTo(122,0),_.lineTo(119,111),_.lineTo(28,192),_.lineTo(0,192),_.fill()})});function X(_,V,W,Z,q,ne,me=Un,Ee=-1,ge=0){let Te=Ee>=0&&p;if(Te){let Me=new jt,pe=Me.attributes.uv,Oe=Ee%2*.5,Be=Ee<2?.5:0;for(let ke=0;ke<4;ke++){let rt=pe.getX(ke),st=ge<0?.103:.233,ht=ge<0?.039+(-ge-1)*.103:ge%2*.247;ge>=2&&ge%4>1&&(rt=1-rt),pe.setXY(ke,Oe+.005+ht+st*rt,Be+.038+pe.getY(ke)*.438)}R(_,Me,V,W,Z+.101,q,ne,1,16777215,p);for(let ke of[-1,1])A(_,V+ke*(q/2-.022),W,Z+.135,.05,ne+.08,.087,11770999,f),A(_,V,W+ke*(ne/2-.011),Z+.135,q,.043,.09,11905684,f);for(let ke=0;ke<ge%4+1;ke++)A(_,V,W+ne*.455-ke*.046,Z+.144,q,.026,.072,6835521)}A(_,V,W,Z,q+.14,ne+.16,.17,me),Te||R(_,new jt,V,W,Z+.101,q,ne,1,16777215,H),A(_,V,W,Z+.12,.045,ne,.045,3491656),A(_,V,W+ne*.32,Z+.118,q,.04,.05,us),A(_,V,W-ne/2-.084,Z+.12,q+.27,.14,.29,me)}r.bind(U,"tarmac"),r.bind(N,"paving");let k=u(c);L(k,0,0,74,114,-.115,U,6);for(let _ of[-1,1]){for(let[V,W]of[[-36,24],[-1.5,28],[35,27]]){let Z=V===-1.5;if(Z){L(k,_*15.535,V,19.07,W,0,N),L(k,_*30.645,V,2.71,W,0,N);for(let q of[25.07,29.29])for(let ne=0;ne<28;ne++)A(k,_*q,-.051,V-13.5+ne,.157,.165,.989,ne<3||ne>24?_o:15391934);for(let q of[25.48,28.88])A(k,_*q,-.107,V,.065,.01,26.8,15655103);for(let q of[-14.81,11.81])for(let ne of[-1,1])A(k,_*27.18+ne*.88,-.108,q,1.52,.012,.16,15127721);for(let q of[-19.75,17])for(let ne=8;ne<24;ne+=4)A(k,ne*_,-.106,q,2.5,.012,.086,16172642)}else L(k,_*19,V,26,W,0,N);for(let q=-W/2+.5;q<W/2;q+=1)A(k,_*6.03,-.049,V+q,.23,.17,.993,Math.abs(q)>W*.5-3?_o:15061164);for(let q of[-1,1])A(k,_*(Z?15.535:19),-.05,V+q*W/2,Z?19.07:26,.14,.17,14993062),Z&&A(k,_*30.645,-.05,V+q*W/2,2.71,.14,.17,14993062)}A(k,_*.11,-.109,0,.074,.009,109,14920274),_<0&&A(k,_*31.95,.26,0,.35,.68,100,Un);for(let V=-49;V<49;V+=4)_<0&&A(k,_*31.9,.55,V,.51,1.3,.51,13877411),_<0&&A(k,_*31.9,1.23,V,.61,.09,.61,Un),Math.abs(V-17)>4&&Math.abs(V+20)>4&&A(k,_*3.71,-.107,V,.095,.01,2.4,14470067);for(let V of[17,-19.75]){for(let W=0;W<10;W++)A(k,-5.45+W*1.21,-.104,V+_*2.9,.66,.01,1.88,15326409);A(k,_*2,-.102,V+_*4.65,3.8,.01,.28,Un)}}let K=l(512,256,(_,V,W)=>{_.clearRect(0,0,V,W);for(let Z of[-1,1])for(let q=46;q>=0;q--){let ne=(q+.21*o())/48,me=ne*V,Ee=(.28+.72*Nn(an*(ne*.96+.04))**.61)*(1-ne**6),ge=Ee*(95+o()*30),Te=Math.min(511,me+Ee*(44+105*ne)),Me=128+Z*ge;_.fillStyle=a(["#dbd481","#89a361","#cada93","#b8ba6e","#eff0bc"]),_.beginPath(),_.moveTo(me,128-Z*1),_.quadraticCurveTo(me+(Te-me)*.24,128+Z*ge*.79,Te,Me),_.quadraticCurveTo(me+16,128+Z*ge*.46,me+14,128-Z*1),_.closePath(),_.fill(),_.strokeStyle="#fff3c780",_.lineWidth=1.16,_.beginPath(),_.moveTo(me+6,128),_.quadraticCurveTo(me+15,128+Z*ge*.55,Te,Me),_.stroke()}_.fillStyle="#efe484",_.beginPath(),_.moveTo(0,122),_.lineTo(V,128),_.lineTo(0,134),_.fill()});K.wrapS=K.wrapT=Tn,x.map=K,x.alphaTest=.34,x.roughness=.69,x.shadowSide=Yt;let Y=new Ct({roughness:.89,vertexColors:!0,map:l(256,256,(_,V,W)=>{_.fillStyle="#a28469",_.fillRect(0,0,V,W);for(let Z=0;Z<34;Z++)_.strokeStyle=a(["#54342654","#6c493a6a","#d2aa87ab","#31212160"]),_.lineWidth=1+o()*4,_.beginPath(),_.moveTo(0,Z*8-2),_.bezierCurveTo(56,Z*8+9,173,Z*8-11,V,Z*8-2),_.stroke();D(_,V,W,15280)})});function Q(_,V,W,Z){let q=o()*an*2,ne=V,me=W;for(let Be=0;Be<12;Be++){let ke=V+(Be+1)**2*.006*oi(q),rt=W+(Be+1)**2*.006*Nn(q),st=.421-Be*.014+.141*Math.exp(-Be*1.1);O(_,[ne,Be*Z/12-.025,me],[ke,(Be+1)*Z/12+.024,rt],st,a([14532771,15653065,12627352]),Y),b(_,ne,Be*Z/12,me,st+.01,.048,st+.01,4468776),ne=ke,me=rt}let Ee=[],ge=[],Te=[],Me=[];for(let Be=0;Be<16;Be++){let ke=Be*2.403+q,rt=oi(ke),st=Nn(ke),ht=(2.18+o()*1.69)*(Z/7.6)**.5,$t=3.33-Be*.192,He=1.93+o()*1.01,yt=e0(Be>13?a([9793595,7951921,5329447]):a([5013332,7510089,6847790,8759128,3627316,6524215,10399312])),Xt=(J,oe=0)=>[ne+ht*J*rt-oe*st,Z+$t*J-He*J*J-.47*Math.abs(oe)+.045*Nn(J*12+ke),me+ht*J*st+oe*rt],P=.54+o()*.29;for(let J=0;J<7;J++){let oe=J/7,ue=(J+1)/7;for(let ae of[-1,1])for(let[De,Ge]of[[oe,0],[ue,0],[ue,ae],[oe,0],[ue,ae],[oe,ae]]){Ee.push(...Xt(De,P*Ge)),Te.push(De,Ge*.5+.5);let Ye=Tc((2*De*He-$t)/ht*rt-.33*st*ae,1,(2*De*He-$t)/ht*st+.33*rt*ae).normalize();ge.push(...Ye.toArray());let Ze=.71+De*.45;Me.push(yt.r*Ze,yt.g*Ze,yt.b*Ze)}}}let pe=new Et;for(let[Be,ke,rt]of[["position",Ee,3],["normal",ge,3],["uv",Te,2],["color",Me,3]])pe.setAttribute(Be,new et(ke,rt));let Oe=new at(pe,x);_.add(Oe),Oe.keep=!0;for(let Be=0;Be<6;Be++)y(_,ne+.23*Nn(Be),Z-.29,me+.23*oi(Be),.34,.57,.35,6571820);A(_,V,.008,W,1.08,.015,1.22,7625285);for(let Be of[-1,1])A(_,V+Be*.54,.015,W,.055,.034,1.24,10256480),A(_,V,.015,W+Be*.61,1.11,.034,.042,9927002);for(let Be=0;Be<13;Be++){let ke=an*2*o(),rt=.24+o()*.19,st=y(_,V+rt*Nn(ke),.067,W+rt*oi(ke),.116,.19+o()*.15,.085,a([4807969,6713651,4477988,3560229]));st.rotation.z=-Nn(ke)*.96,st.rotation.x=oi(ke)*.96}}for(let[_,V]of ri)Q(k,_,V,5.9+o()*4.1);for(let[_,V]of Sr){let W=Math.sign(_);b(k,_,3.3,V,.13,6.6,.13,4801354),b(k,_,.42,V,.28,.84,.28,us),O(k,[_,6.5,V],[_-W*2.1,7.2,V],.085,4406849),A(k,_-W*2.25,7.17,V,.92,.19,.38,us),A(k,_-W*2.25,7.06,V,.83,.08,.32,16767892,g)}for(let _=-49;_<53;_+=17){b(k,11.3,4.76,_,.21,9.52,.21,5652018),A(k,11.3,8.94,_,2.29,.17,.14,3813425);for(let V of[10.5,11.56,12.05])for(let W=0;W<9;W++){let Z=q=>[V,9.08-.65*Nn(q*an/9),_+q*17/9];O(k,Z(W),Z(W+1),.023,2695466)}}for(let[_,V]of ns){let W=u(k,_,0,V,Math.sign(_)*an/2);for(let Z=0;Z<4;Z++)A(W,0,.49,.15*Z-.22,2.1,.07,.13,11497803),Z<3&&A(W,0,.65+Z*.15,-.28,2.1,.121,.055,11365705);for(let Z of[-.78,.78])A(W,Z,.25,0,.09,.49,.55,Ac),A(W,Z,.71,-.32,.08,.7,.07,Ac)}function re(_,V,W){A(_,V,.32,W,.97,.64,1.13,14270888),A(_,V,.65,W,1.09,.12,1.25,Un);for(let Z=0;Z<21;Z++){let q=(o()-.5)*.81,ne=o()-.5,me=y(_,V+q,.95,W+ne,.28,.43+o()*.46,.242,a([6780485,2971968,5341278]));me.rotation.z=-q*1.9,me.rotation.x=ne*1.3,Z%3===0&&y(_,V+q,1.26,W+ne,.165,.19,.166,16141143)}}let j={motel:[16167061,2853005,"PALMERA","#125b61","#ffffbd"],depot:[15256994,2383213,"SANTA VELORA  \u2022  BUS","#153851","#ffde89"],bar:[7386800,15033425,"LA PERLA","#b3392c","#fbe2ae"],club:[14792040,3362936,"CASA DEL SOL","#25425b","#ffd283"],cinema:[14277561,12800841,"CIN\xC9 MIRAMAR","#892c39","#ffeba3"],diner:[6926269,9776957,"Bluebird","#ac3739","#ffdc90"],shop:[15571834,3687513,"MAR\xC9A   \u2022   RECORDS","#282438","#ffc89a"]},ie=$m({city:k,group:u,add:R,box:A,bar:O,rod:b,oval:y,sign:z,texture:l,paint:f,lit:g,leaf:x});function he(_){let[V,W,Z,q,ne,me]=_,Ee=Math.sign(V),ge=u(k,V-Ee*Z/2,0,W,-Ee*an/2),[Te,Me,pe,Oe,Be]=j[me];A(ge,0,ne/2,-Z/2,q,ne,Z,Te,r.plaster),A(ge,0,ne-.2,-Z/2,q+.41,.29,Z+.49,Me);for(let He of[.16,3.15,ne-.57,ne+.1])A(ge,0,He,-Z/2,q+.28,.17,Z+.25,Un);for(let He=0;He<4;He++){let yt=o()*(q-3)-q/2+1.5;A(ge,yt,ne+.36,-3-o()*6,1.5,.84,1.94,10262160)}for(let He=4.83;He<ne-1;He+=2.74){let yt=Math.floor(q/2.9);for(let Xt=0;Xt<yt;Xt++){let P=q*((Xt+.5)/yt-.5);if(X(ge,P,He,0,1.7,1.59),me==="motel"||me==="club"){A(ge,P,He-.31,.76,2.83,.07,.09,Me);for(let J=-1.38;J<1.46;J+=.3)A(ge,P+J,He-.69,.76,.048,.78,.05,Me);A(ge,P,He-1.11,.42,3.14,.21,1.01,Un)}else if(Xt%2===1){A(ge,P,He-.66,.25,.82,.39,.45,10656913);for(let J=0;J<5;J++)A(ge,P,He-.78+.056*J,.49,.66,.032,.01,5525068)}}for(let Xt of[-1,1])for(let P=0;P<4;P++){let J=u(ge,Xt*q/2,0,-1.7-P*2.94,Xt*an/2);X(J,0,He,0,1.65,1.69)}}let ke=Dt[me],rt=ke?(ke.z-W)*Ee:0,st={shop:1,diner:0,bar:0,motel:2,depot:3}[me]??-1,ht=Math.floor(q/2.31);for(let He=0;He<ht;He++){let yt=q*((He+.5)/ht-.5);Math.abs(yt-rt)>2.02&&X(ge,yt,1.65,0,q/ht-.27,2.13,Un,me==="motel"&&Math.abs(yt-rt)>5?-1:st,me==="motel"?yt<rt?-1:-4:He)}A(ge,rt,1.38,.13,2.29,2.73,.26,Me);for(let He of[-1,1])X(ge,rt+He*.49,1.6,.25,.77,1.87,us,st,He<0?-2:-3),O(ge,[rt+He*.17,.89,.41],[rt+He*.17,1.42,.41],.052,Un);let $t=me==="depot"?2.78:1.75;ie.wall(_,ge,Me,Te,rt,$t),A(ge,0,2.96,$t/2,q+.13,.22,$t,Me);for(let He of[0,.14])A(ge,0,2.9+He,$t+.03,q+.19,.047,.09,He?G2:16756330,g);for(let He=-q/2+1.3;He<q/2;He+=2.1)A(ge,He,2.811,.8,.69,.037,.19,16768407,g);A(ge,rt,3.59,.36,Math.min(q-.6,9.7)+.21,1.23,.57,Me),z(ge,rt,3.59,.664,Math.min(q-.6,9.7),1.08,pe,Oe,Be,me==="diner"?"script":"neon");for(let He of[-1,1]){let yt=He*(q/2-.46);A(ge,yt,1.53,.1,.63,3.06,.53,Me);for(let Xt=0;Xt<4;Xt++)A(ge,yt,2.17+Xt*.192,.4,.65,.045,.045,Un)}if(me==="diner"&&(re(ge,4.1,.68),re(ge,-3.4,.68)),me==="motel"){for(let yt of[-7.3,-.8,9.2])b(ge,yt,1.5,1.35,.24,3,.24,Me),b(ge,yt,.27,1.35,.42,.55,.42,Un);let He=u(ge,-5.2,0,1.54);A(He,0,6.63,0,.43,6.62,1.73,_o);for(let yt of[-1,1]){let Xt=u(He,.23*yt,6.63,0,yt*an/2);A(Xt,0,0,0,1.7,6.43,.101,10366776);for(let P of[-1,1])A(Xt,.79*P,0,.07,.055,6.35,.055,16767880,g);for(let P=0;P<5;P++)z(Xt,0,2.4-1.2*P,.085,1.13,1.13,"MOTEL"[P],"#9c2735","#ffe1a3","neon")}z(ge,2.12,1.82,.33,1.51,.67,"VACANCY","#582c3b","#ff9772","neon")}}br.forEach(he);let ce=u(k,11.15,0,-10.52,-an/2);A(ce,0,1.25,-.43,1,2.5,.18,Ac),A(ce,0,2.32,0,1.06,.4,1.02,Un),z(ce,0,2.31,.53,.98,.31,"PHONE","#265785","#ffffff");for(let _ of[-.465,.465])A(ce,_,1.09,0,.055,2.18,.97,4228758,d),A(ce,_,1.1,.46,.085,2.2,.09,Un);A(ce,0,1.32,-.24,.49,.81,.3,us),A(ce,0,1.29,-.079,.25,.26,.06,9870756),O(ce,[-.21,1.15,.06],[-.21,1.56,.06],.104,_o);let we=Ym({city:k,group:u,add:R,box:A,bar:O,rod:b,oval:y,sign:z,pane:X,paint:f,lit:g,glass:d,surf:r,floor:L,roadMat:U,paving:N,palm:Q,windows:H,random:o,bake:F}),Fe=[];k.traverse(_=>{_.keep&&(_.updateWorldMatrix(!0,!1),Fe.push(_.geometry.clone().applyMatrix4(_.matrixWorld)))}),F(k);let te=new at(es(Fe),x);te.castShadow=!0,k.add(te);let be=u(c),le=[0,1,2].map(_=>{let V=l(768,768,(W,Z,q)=>{W.fillStyle=["#e9d8bd","#76868e","#edc1a8"][_],W.fillRect(0,0,Z,q);for(let ne=0;ne<8;ne++){let me=96*ne;for(let Ee=0;Ee<12;Ee++){let ge=64*Ee,Te=[7,2,12][_],Me=[60,87,53][_],pe=64-Te*2;W.fillStyle="#192327",W.fillRect(ge+Te-2,me+4,pe+4,Me+6);let Oe=o()<(_===1?.097:.17),Be=W.createLinearGradient(ge,me,ge+12,me+Me);if(Be.addColorStop(0,Oe?"#f9d99e":a(["#314553","#1c3246","#39546d","#425162"])),Be.addColorStop(1,Oe?"#f2945d":a(["#c28f68","#678698","#79909d","#485666"])),W.fillStyle=Be,W.fillRect(ge+Te,me+7,pe,Me-1),W.fillStyle=Oe?"#783e32aa":"#eee5d043",o()<.66&&W.fillRect(ge+Te,me+6,pe,o()*Me*.91),W.fillStyle="#162837ad",W.fillRect(ge+32,me+4,2,Me+4),_!==1){if(W.fillStyle="#584d47ab",W.fillRect(ge,me+76,64,5),W.fillStyle="#fff4c997",W.fillRect(ge,me+81,64,3),_===2){W.fillStyle="#4b5553",W.fillRect(ge,me+51,64,3);for(let ke=0;ke<64;ke+=8)W.fillRect(ge+ke,me+53,2,23)}}else W.fillStyle="#fff6d8a4",W.fillRect(ge,me,2,96)}}});return new St({map:V,vertexColors:!0})});function $(_,V,W,Z,q,ne){let me=le[ne%3],Ee=a([15061956,11190229,15518651,11909059,15254441]),ge=new kt(W,q,Z),Te=ge.attributes.uv;for(let Me=0;Me<24;Me++){let pe=Me<8?Z:W;Te.setXY(Me,(Te.getX(Me)*Math.round(pe/1.49)+ne%5)/12,Te.getY(Me)*Math.max(3,Math.floor(q/2.87))/8)}if(R(be,ge,_,q*.5,V,1,1,1,Ee,me),A(be,_,q+.19,V,W+.33,.42,Z+.33,14796729),A(be,_,q+.79,V,W*.67,1.4,Z*.54,10191483),ne%4===0&&(b(be,_,q+2.69,V,.13,4.52,.13,us),A(be,_,q+5,V,.2,.26,.2,16727332,g)),ne%3!==1)for(let Me of[-1,1])for(let pe of[-1,1])A(be,_+W*.483*Me,q/2,V+Z*.478*pe,W*.055,q,Z*.091,13287858);else ne%2===1&&A(be,_+W*.14,q*.44,V+Z*.52,W*.55,q*.88,Z*.13,8557207)}for(let _ of[-1,1]){for(let V=0;V<36;V++){let W=_*(172+o()*54),Z=o()*165-82;_<0&&(W=-76-o()*38);let q=6+o()**2*37,ne=5+o()*9,me=6+o()*9;$(W,Z,ne,me,q,V)}for(let V=0;V<20;V++){let W=(V%10-4.5)*10+o()*4-2,Z=_*(62+Math.floor(V/10)*16+o()*6),q=(V<10?7:13)+o()**1.8*25,ne=5+o()*6;_<0&&W>8&&W<33&&(q*=.44),V===4&&(q=34),(_>0||Math.abs(W)>16)&&$(W,Z,ne,8,q,V+1)}for(let V=0;V<10;V++)se(_<0?-36:164,V*11-53)}function se(_,V){b(be,_,4,V,.3,8,.29,6046264);for(let W=0;W<7;W++)y(be,_+Nn(W),8,V+oi(W),3.7,.74,1.3,4613451).rotation.y=W}for(let _ of[-1,1])for(let V=0;V<14;V++)(_>0||Math.abs(59+V*9-142)>15)&&$(59+V*9,_*(61+o()*6),8.65,11,8+o()*31,V);A(be,101,-.12,56,122,.27,13,11835523),A(be,0,-.12,56,97,.27,12,11835523);for(let _ of[-49.5,49.5])for(let V=-30;V<32;V+=3.8)if(!(_<0&&Math.abs(V)<10)){A(be,V,.57,_,3.5,.3,.2,16773071);for(let W of[-1,1])A(be,V+W,.4,_,.21,.9,.2,us),A(be,V+W*.53,.57,_,.78,.31,.22,13912883)}for(let _=-67;_<80;_+=7)A(be,-61,1.6,_,1.45,7,1.34,10589321),A(be,-61,5,_,6,.71,7.05,12099737);let ve=Qm({root:c,horizon:be,group:u,add:R,box:A,bar:O,rod:b,paint:f,lit:g,sign:z});for(let _ of ve.boats)F(_);let xe=new Ct({map:l(512,512,(_,V,W)=>{_.fillStyle="#367b88",_.fillRect(0,0,V,W);for(let Z=0;Z<6900;Z++)_.fillStyle=o()>.36?"#12274326":"#fcd69956",_.fillRect(o()*512,o()*512,o()*25+1,o()*1.9+.3)}),vertexColors:!0,roughness:.36});L(be,-73,0,86,200,-.55,xe,13),F(be),be.children.forEach(_=>_.castShadow=!1);let C=Wm({root:c,group:u,add:R,box:A,rod:b,bar:O,oval:y,bake:F,sign:z,pane:X,paint:f,lit:g,roadMat:U,paving:N,ocean:xe,floor:L,surf:r}),E=Zm(r.map);c.add(E);let ee=k.children.filter(_=>_.material===N||_.material===U||_.material===ie.alphaShadow);ee.push(...C.hidden),ee.forEach(_=>_.castShadow=!1);let _e=[],fe=new St({transparent:!0,opacity:.83,depthWrite:!1,vertexColors:!0,map:l(128,128,(_,V,W)=>{let Z=_.createRadialGradient(64,64,5,64,64,64);Z.addColorStop(0,"rgba(8,6,12,1)"),Z.addColorStop(.55,"rgba(13,9,16,.91)"),Z.addColorStop(1,"rgba(13,9,16,0)"),_.fillStyle=Z,_.fillRect(0,0,V,W)})}),de=12174022,Ie=1513501,Re=1446935,Ne=new An(.5,.5,1,t?16:24);function ze(_,V,W,Z,q,ne,me=1){let Ee=R(_,new jt,V,ne,W,Z,q,1,16777215,fe);Ee.rotation.x=-an/2}function Xe(_,V,W,Z){let q=[],ne=[],me=([Te,Me,pe,Oe,Be,ke=0])=>[[-Me+Be,Te-ke,pe],[Me-Be,Te-ke,pe],[Me,Te,pe-Be],[Me,Te,Oe+Be],[Me-Be,Te,Oe],[-Me+Be,Te,Oe],[-Me,Te,Oe+Be],[-Me,Te,pe-Be]],Ee=me(V[0]);for(let Te=1;Te<V.length;Te++){let Me=me(V[Te]);for(let pe=0;pe<8;pe++){let Oe=(pe+1)%8;q.push(...Ee[pe],...Ee[Oe],...Me[Oe],...Ee[pe],...Me[Oe],...Me[pe]),ne.push(0,0,1,0,1,1,0,0,1,1,0,1)}Ee=Me}for(let Te=1;Te<7;Te++)q.push(...Ee[0],...Ee[Te],...Ee[Te+1]),ne.push(0,0,1,0,1,1);let ge=new Et;ge.setAttribute("position",new et(q,3)),ge.setAttribute("uv",new et(ne,2)),ge.computeVertexNormals(),R(_,ge,0,0,0,1,1,1,W,Z)}function ye(_,V,W,Z,q){let ne=u(c,_,-.105,V,Z===1?0:an),me=W==="bus",Ee=[9516076,8829866,2179416,15381098,12869188,4092775][W]??13878960,ge=me?2.36:1.93,Te=me?10.46:4.85;if(ze(ne,0,0,ge*1.67,Te*1.39,.006),A(ne,0,.389,0,ge-.27,.29,Te-.19,Ie),me){Xe(ne,[[.42,1.1,5.08,-5.08,.22],[.55,1.19,5.23,-5.23,.16],[1.68,1.19,5.23,-5.23,.16],[2.98,1.136,5.11,-5.11,.16],[3.17,1.02,5,-5,.26]],Ee,f),Xe(ne,[[1.81,1.202,5.24,-5.24,.17],[2.73,1.164,5.16,-5.16,.18]],1654875,d);for(let Me=-5;Me<=5;Me++)A(ne,0,2.25,Me*.985,2.394,1.01,.087,13745043,f);for(let[Me,pe]of[[1.12,_o],[1.365,Ac],[2.91,_o]])A(ne,0,Me,0,ge+.061,.19,Te-.14,pe,f);for(let Me of[-1,1]){let pe=u(ne,Me*1.2,0,0,Me*an/2);for(let Oe=0;Oe<5;Oe++){A(pe,0,.62+Oe*.07,.021,5.816,.027,.02,de,f);for(let Be of[-1,1])A(pe,Be*4.49,.62+Oe*.07,.021,1.07,.027,.02,de,f)}for(let Oe=-4;Oe<5;Oe++)A(pe,Oe,1.71,.017,.025,.085,.033,Ie);for(let Oe of[-3,0,3])A(pe,Oe,1.28,.032,.016,.79,.017,Ie);for(let Oe of[-4.75,-1.75,1.75,4.75])A(pe,Oe,3.012,.003,.138,.068,.075,16750644,g);z(pe,.19,1.57,.026,2.86,.22,"S A N T A   V E L O R A","#d3c6ae","#32445d");for(let Oe of[-4.54,4.54])z(pe,Oe,1.58,.024,.52,.21,"4108","#d3c6ae","#30455c");for(let Oe of[-1,1])O(ne,[Me*1.25,1.76,Oe*4.74],[Me*1.28,1.96,Oe*4.91],.042,de,f)}A(ne,0,3.23,-1,1.6,.24,2.2,7106672),z(ne,0,2.94,Te/2+.043,1.78,.41,"MIRALUZ","#202435","#ffb54d")}else{let Me=W%2?.02:-.053;Xe(ne,[[.34,.863,2.29,-2.31,.17],[.53,.951,2.418,-2.413,.098],[.83,.973,2.41,-2.41,.096],[.94,.935,2.37,-2.36,.135,.067],[1.005,.838,1.1,-1.76,.141]],Ee,f),Xe(ne,[[.964,.873,1.07,-1.74,.083],[1.472+Me,.756,.399,-1.202,.08]],2110278,d),Xe(ne,[[1.449+Me,.786,.447,-1.25,.126],[1.505+Me,.75,.386,-1.169,.18],[1.532+Me,.671,.26,-1.064,.19]],W===3?16772557:Ee,f);for(let pe of[-1,1]){O(ne,[pe*.816,.974,1.08],[pe*.713,1.49+Me,.384],.059,de,f),O(ne,[pe*.821,.976,-1.7],[pe*.733,1.47+Me,-1.195],.136,Ee,f),O(ne,[pe*.881,.98,-.28],[pe*.756,1.47+Me,-.28],.059,Ie);for(let Oe of[-1.46,-.28,.96])A(ne,pe*.968,.686,Oe,.014,.543,.02,3156524);for(let Oe of[-1.12,-.128])A(ne,pe*.982,.869,Oe,.043,.039,.18,de,f);A(ne,pe*.958,.429,0,.028,.04,4.42,de,f),A(ne,pe*.969,.71,0,.018,.032,4.61,de,f),A(ne,pe*.885,1.005,-.35,.037,.036,2.66,de,f),A(ne,pe*1.008,1.09,.814,.176,.117,.118,Ee,f),A(ne,pe*1.012,1.098,.752,.154,.095,.032,de,d),O(ne,[pe*.825,.978,.82],[pe*.972,1.089,.83],.04,Ie)}}for(let Me of[-1,1]){let pe=Me*Te*.5;A(ne,0,.491,pe,ge-.06,.161,.14,de,f),A(ne,0,.491,pe+Me*.077,ge-.09,.038,.025,Ie),A(ne,0,.737,pe,ge-.164,.283,.072,Ie);for(let Oe=0;Oe<5;Oe++)A(ne,0,.653+Oe*.046,pe+Me*.044,.83,.016,.028,de,f);A(ne,0,.485,pe+Me*.091,.423,.157,.021,Un);for(let Oe=-2;Oe<=2;Oe++)A(ne,.058*Oe,.481,pe+Me*.107,.033,.081,.013,2507862);for(let Oe of[-1,1]){for(let ht=0;ht<2;ht++)A(ne,Oe*(.546+ht*.187),.756,pe+Me*.055,.159,.128,.04,Me===1?16772548:13908517,g);A(ne,Oe*.737,.637,pe+Me*.057,.21,.046,.026,16755522,g);let Be=Me*(me?3.43:1.557),ke=ge*.49,rt=(ht,$t,He,yt,Xt,P)=>{let J=R(ne,Ne,Oe*ht,$t,Be,He,yt,He,Xt,P);J.rotation.z=an/2},st=me?.452:.338;rt(ke-.061,st,st*2,.24,Re),rt(ke+.052,st,st*1.34,.046,de,f),rt(ke+.08,st,st*1.14,.026,4539216),rt(ke+.105,st,st*.72,.033,12303791,f);for(let ht=0;ht<6;ht++)A(ne,Oe*(ke+.099),st+st*.424*Nn(ht*an/3),Be+st*.424*oi(ht*an/3),.042,.035,.038,de,f);ze(ne,Oe*(ke-.054),Be,.72,1.16,.01)}}F(ne),q&&_e.push({x:_,z:V,g:ne,dir:Z,speed:5.7+o()*2.2,v:0})}ye(Xn[0][0],Xn[0][1],"bus",-1,!1);let tt=Jm({root:c,group:u,add:R,box:A,bar:O,oval:y,bake:F,texture:l,footprint:ze,shell:Xe,paint:f,lit:g,sign:z,mobile:t});for(let _=0;_<8;_++)ye((_%2?-1.85:1.85)+(_<4?0:_<6?52:96),-42+_%4*26,_%6,_%2?-1:1,!0);let qe=[],je=[],Ve=new An(.49,.39,1,8),Ue=new An(.48,.408,1,8);function Qe(_,V,W,Z){let q=u(c,_,0,V,W===1?0:an),ne=[],me=a([11102791,13867121,7946028,12418135]),Ee=a([13066566,4292231,15522994,7219517,14929086,2965330]),ge=a([2376033,4207672,10648144,3358799]),Te=a([2104346,4404010,8935226,2498591]),Me=a([11838871,3615785,1778994]),pe=u(q),Oe=.94+.112*o(),Be=.9+o()*.22;q.scale.set(Be,Oe,Be),y(pe,0,1.207,0,.427,.647,.263,Ee),y(pe,0,1.347,0,.484,.237,.267,Ee),R(pe,Ve,0,1.146,0,.423,.419,.27,Ee),y(pe,0,.925,0,.365,.249,.28,ge),b(pe,0,.981,0,.365,.046,.265,3615006),A(pe,0,.978,.139,.065,.042,.016,11964242),b(pe,0,1.447,0,.142,.25,.143,me),b(pe,0,1.437,0,.215,.044,.204,Ee),y(pe,0,1.611,.013,.213,.282,.235,me),y(pe,0,1.559,.033,.179,.185,.187,me);for(let ht of[-1,1])y(pe,ht*.043,1.615,.118,.026,.014,.017,3153695),y(pe,ht*.044,1.633,.113,.046,.01,.025,Te),y(pe,ht*.104,1.595,.012,.034,.057,.044,me),O(pe,[ht*.084,1.424,.076],[ht*.025,1.33,.142],.031,16177320);if(y(pe,0,1.586,.129,.036,.059,.044,me),y(pe,0,1.532,.116,.047,.012,.014,8405044),y(pe,0,1.702,-.007,.242,.158,.253,Te),y(pe,0,1.645,-.075,.222,.21,.128,Te),Z%3===0)y(pe,0,1.531,-.106,.252,.363,.19,Te),y(pe,.101,1.524,-.046,.058,.279,.115,Te);else if(Z%3===1)y(pe,0,1.714,.01,.254,.14,.261,1386809),y(pe,0,1.68,.125,.23,.033,.221,1386809);else for(let ht=0;ht<7;ht++)y(pe,.091*Nn(ht),1.726+.021*oi(ht),.073*oi(ht),.116,.122,.105,Te);Z%2===0&&(O(pe,[.151,1.414,-.046],[-.182,.933,-.102],.033,4665382),O(pe,[.151,1.414,.032],[-.168,.933,.142],.033,4665382),y(pe,-.185,.854,.036,.106,.219,.311,7289385)),F(pe);for(let ht of[-1,1]){let $t=u(q,ht*.091,.923,0),He=u(q,ht*.232,1.367,0);R($t,Ve,0,-.214,0,.181,.423,.202,ge),y($t,0,-.411,.004,.144,.139,.148,ge),F($t);let yt=u($t,0,-.415,0);R(yt,Ue,0,-.209,0,.141,.403,.163,ge),y(yt,0,-.437,.039,.127,.118,.279,Me),y(yt,0,-.478,.039,.134,.043,.288,2301473),F(yt),R(He,Ve,0,-.099,0,.164,.183,.16,Ee),y(He,0,-.04,0,.167,.195,.18,Ee),b(He,0,-.246,0,.092,.133,.103,me),y(He,0,-.312,0,.094,.108,.102,me),R(He,Ve,0,-.432,.045,.099,.272,.096,me).rotation.x=-.304,y(He,0,-.596,.102,.069,.154,.087,me),F(He),ne.push({k:ht,leg:$t,arm:He,shin:yt})}let ke=.78+o()*.57,rt=u(q);ze(rt,0,0,.744,.812,.014),F(rt);let st={x:_,z:V,g:q,dir:W,speed:ke,limbs:ne,body:pe,index:Z,phase:_,rest:0};return Z<15?(qe.push(st),t&&ee.push(q)):je.push(st),st}for(let _=0;_<10;_++)Qe((_%2===0?-1:1)*(7.9+o()*1.8),-43+_*9,_%3?-1:1,_);for(let[_,V]of[45.4,58.4,89.3,102.6,148.4].entries())Qe(V,-28+_*13,_%2?1:-1,_+10);let ct={};for(let[_,V]of[["vinyl",15],["motel",17],["diner",18]])ct[_]=Qe(0,-2.91,1,V);for(let[_,V,W]of[[-30,15.92,16],[73,2.65,21],[118,-24.5,20],[-11.6,31.9,22]])Qe(_,V,1,W);function Tt(_,V,W,Z){let q=V.x-_.x,ne=V.z-_.z;_.g.rotation.y=_n(_.g.rotation.y,Math.hypot(q,ne)<5?Math.atan2(q,ne):0,1-Math.exp(-Z*5)),_.body.position.y=.008*Nn(W*2+_.index),_.body.rotation.y=.055*oi(W+_.index);for(let me of _.limbs)me.arm.rotation.x=-.13+.078*Nn(W*1.6+me.k+_.index)}function it(_,V,W,Z){ct[_]&&Tt(ct[_],V,W,Z)}function Ce(_,V,W,Z){C.step(W),we[0].visible=W.x<154,we[1].visible=W.x>(t?0:-20),E.position.set(W.x,0,W.z),ve(V),xe.map.offset.set(V*.008,V*.003),tt.step(Z);for(let q=0;q<_e.length;q++){let ne=Z.traffic[q];_e[q].g.position.z=_e[q].z=ne.z}for(let q of je)Object.values(ct).includes(q)||Tt(q,W,V,_);for(let q of qe){Math.abs(q.z)>46&&(q.dir=q.z>0?-1:1);let ne=!Z.seat&&Math.hypot(q.x-W.x,q.z-W.z)<2.35;q.rest=lt(q.rest+_*(ne?5:-3),0,1),q.z+=_*q.dir*q.speed*(1-q.rest),q.phase+=_*4.86*q.speed*(1-q.rest);let me=q.phase,Ee=Nn(me)*(1-q.rest),ge=Math.abs(W.z-q.z),Te=q.x-W.x,Me=Math.sign(Te||1)*Math.max(0,1-Math.max(0,ge-(Z.seat?3.5:1.6))/1.8)*Math.max(0,(Z.seat?2.16:1.26)-Math.abs(Te));q.g.position.set(q.x+Me,Tr(q.x,q.z)<0?-.105:0,q.z),q.body.rotation.y=.097*Ee,q.body.position.y=-.018+.016*oi(me*2),q.g.visible=(!t||ge<33)&&(ge>3.9||Math.abs(q.g.position.x-W.x)>.84),q.g.rotation.y=_n(q.g.rotation.y,ne?Math.atan2(W.x-q.g.position.x,W.z-q.z):q.dir>0?0:an,1-Math.exp(-_*6));for(let pe of q.limbs){let Oe=.045+.56*Math.max(0,oi(me)*pe.k)**1.68*(1-q.rest);pe.arm.rotation.x=Ee*pe.k*.33-.074,pe.leg.rotation.x=-Ee*pe.k*.384-.48*Oe,pe.shin.rotation.x=Oe}}}return{root:c,tick:Ce,staff:ct,service:it,walkers:qe,pool:tt,traffic:_e,excluded:ee,reflect:r.reflect,resize:r.resize}}var{abs:s0,min:o0,max:yo,sin:On,cos:Ar,sqrt:a0,hypot:H2,PI:vo}=Math,l0=2*vo,Pi=(...i)=>new G(...i),wr=()=>new Kt,W2=i=>Math.atan2(On(i),Ar(i)),X2=[[-.044,.097],[-.031,.102],[-.007,.107],[.104,.111],[.13,.112],[.165,.11],[.184,.107],[.206,.102],[.224,.09]];function va(i){let e=-1;for(let[t,n]of X2)e=yo(e,n*Ar(i)+t*On(i));return e+.002}function n0(i,e,t){let n=i["Cuisse"+e],r=i["Jambe"+e],s=i["Pied"+e],o=i["Orteils"+e],a=f=>f.getWorldPosition(Pi()),l=a(r).sub(a(n)),c=a(s).sub(a(r)),u=l.length(),h=c.length();return{a:n,b:r,c:s,d:o,side:t,l:u,r:h,upper:l.normalize(),lower:c.normalize(),start:a(n).sub(a(i.Bassin)),q1:n.getWorldQuaternion(wr()),q2:r.getWorldQuaternion(wr()),q3:s.getWorldQuaternion(wr()),lock:!1,plant:Pi(),target:Pi(),hip:Pi(),knee:Pi(),ground:0,foot:Pi(),yaw:0,roll:0,phase:0}}var hs=Pi(),wc=Pi(),i0=Pi(),Pf=wr(),Lf=wr(),r0=wr(),If=wr(),c0=new hr;function q2(i,e){let{a:t,b:n,c:r,upper:s,lower:o,l:a,r:l,target:c,hip:u,knee:h,side:f}=i;hs.subVectors(c,u);let d=lt(hs.length(),s0(a-l)+1e-4,a+l-2e-4);hs.normalize(),wc.set(.087*f,0,1),wc.addScaledVector(hs,-wc.dot(hs)).normalize();let g=(a*a-l*l+d*d)/(2*d);h.copy(u).addScaledVector(hs,g).addScaledVector(wc,a0(yo(a*a-g*g,0))),c.copy(u).addScaledVector(hs,d),Pf.setFromUnitVectors(s,i0.subVectors(h,u).normalize()).multiply(i.q1),Lf.setFromUnitVectors(o,i0.subVectors(c,h).normalize()).multiply(i.q2),r0.setFromEuler(c0.set(i.roll,i.yaw,0,"YXZ")).multiply(i.q3),t.quaternion.copy(If.copy(e).invert()).multiply(Pf),n.quaternion.copy(If.copy(Pf).invert()).multiply(Lf),r.quaternion.copy(If.copy(Lf).invert()).multiply(r0)}function Y2(i,e,t){let n=i.side,r=t.pace,s=t.effort,o=e.angle,a=(t.phase+(n===1?0:.5))%1,l=t.duty,c=t.stride*l,u=c*Pt(.421,.342,r),h=u-c,f=a/l,d=Mt(.56,1,f),x=-.207*(1-Mt(0,.255,f))*(1-r*.66)+(.946+.164*r)*d,p=u-t.stride*a,m=0,M=a<l;if(!M){let F=(a-l)/(1-l),D=Mt(.025,.878,F);p=Pt(h,u,D)-.033*On(l0*F),x=(.946+.164*r)*(1-Mt(.09,.74,F))-.207*(1-r*.66)*Mt(.62,.95,F),m=(.092+.197*r)*On(vo*F)**1.17*(1+.47*Ar(vo*F)),p-=.137*r*On(vo*F)**1.52}let v=n*Pt(.143,.086-.021*r,s);p=Pt(.006,p,s),m*=s,x*=s;let S=Ar(o),T=On(o),w=n*.035*s,R=e.x+v*S+p*T,A=e.z-v*T+p*S;if((!M||t.airborne||s<.36||a<i.phase-.2)&&(i.lock=!1),M&&s>=.36&&!t.airborne){i.lock||(i.plant.set(R,0,A),i.lock=!0,i.heading=o);let F=W2(i.heading-o),D=H2(R-i.plant.x,A-i.plant.z),U=Mt(.36,.9,s)*(1-Mt(.12,.54,s0(F)))*(1-Mt(.061,.21,D));R=Pt(R,i.plant.x,U),A=Pt(A,i.plant.z,U),v=lt((R-e.x)*S-(A-e.z)*T,n===1?.036:-.23,n===1?.23:-.036),p=(R-e.x)*T+(A-e.z)*S,w+=F*U}i.phase=a;let y=.109*On(x)+(x>0?.184:-.024)*(1-Ar(x));p+=y;let b=n*t.leg,I=Ji(e.x+v*S+p*T,e.z-v*T+p*S,e.home);if(!e.home)for(let F of[-.045,.115,.194]){let D=p+F;I=yo(I,Ji(e.x+v*S+D*T,e.z-v*T+D*S))}M||(m+=s*.038*On(vo*(a-l)/(1-l)));let O=I-t.y+va(x)+m;if(t.airborne){let F=t.travel,D=Mt(0,.29,F),U=Mt(.62,1,F),N=D-U,L=Mt(.35,3.8,t.jumpSpeed),z=!!t.vault,H=z?Mt(.015,.274,F)*(1-Mt(.69,.967,F)):N,X=b===1,k=z?X?.285:-.053:X?.078+L*.232:-.132-L*.252,K=n===t.leg?.244:-.121,Y=z?X?.192:.73:X?.035:.89;if(x=Pt(Pt(x,0,U),Y,D-U),p=Pt(Pt(p,K*(.5+.45*L),U),k,D-U),v=Pt(v,n*(z?.154:.125),N),z){let Q=Mt(0,.14,F)*(1-Mt(.238,.438,F)),re=t.vault.d*(t.vault.bench-e.x);p=Pt(p,-.159,Q),x=Pt(x,.968,Q),F<.255&&(p=o0(p,re-.595+.138*On(x)))}O=va(x)+m*(1-D)+H*(z?.52:X?.145+.095*L:.103+.034*L),O=yo(O,I-t.y+va(x)),w*=1-D}else if(t.landing>0){let F=Mt(0,.19,.285-t.landing);p=Pt((n===t.leg?.244:-.121)*(.5+.45*Mt(.35,3.8,t.jumpSpeed)),p,F),O=I-t.y+Pt(.114,va(x)+m,F),x*=F}i.yaw=w,i.roll=x,i.ground=I,i.target.set(v,O,p)}function u0(i,e){let t=[n0(i,"L",1),n0(i,"R",-1)],n=i.Bassin,r=wr(),s=n.getWorldPosition(Pi());function o(a,l){let c=l.effort,u=l.phase*l0,h=l.pace,f=Ar(u*2),d=l.bank,g=l.airborne?On(vo*l.travel):0,x=mo(l),p=c*(1-g),m=p*(.032-.019*h)*On(u-.17),M=Pt(-.035-.031*f,-.071-.053*On(2*u-.31),h)*p;e.position.set(m+d*.081,M-.115*l.load-.152*x-.026*l.brake+.02*g,.032*l.tilt),r.setFromEuler(c0.set(.017*p,-.122*Ar(u)*p,-.048*On(u)*p+d*.21,"YXZ")),n.quaternion.copy(r);let v=0;for(let w of t){Y2(w,a,l),w.hip.copy(w.start).applyQuaternion(r).add(s).add(e.position);let{hip:R,target:A}=w,y=(w.l+w.r-.0015)**2-(R.x-A.x)**2-(R.z-A.z)**2;v=yo(v,R.y-A.y-a0(yo(.05,y)))}v=o0(.16,v),e.position.y-=v;let S=Ar(a.angle),T=On(a.angle);for(let w of t){w.hip.y-=v,q2(w,r);let{x:R,y:A,z:y}=w.target;w.foot.set(a.x+R*S+y*T,l.y+A-va(w.roll),a.z-R*T+y*S)}return t}return{place:o,legs:t}}var yn=(...i)=>new G(...i),Df=Kt,h0=2*Math.PI;function f0(i,e=!0){let t=new xt,n=i.scene,r=new xt;t.add(r),r.add(n);let s={},o={},a=[];n.updateMatrixWorld(!0),n.traverse(be=>{be.isBone&&(s[be.name]=be,o[be.name]={rot:be.quaternion.clone(),parent:be.parent.getWorldQuaternion(new Df).invert()}),be.isMesh&&(be.frustumCulled=!1,be.castShadow=e,be.receiveShadow=!0,be.material?.alphaTest>0&&(be.material.alphaToCoverage=!0,be.material.map.anisotropy=4),be.morphTargetInfluences&&a.push(be))});let l=n.getObjectByName("Jayley");if(l?.isSkinnedMesh){let{position:be,skinWeight:le,skinIndex:$}=l.geometry.attributes,se=["MainR","MainL"].map(ve=>l.skeleton.bones.indexOf(s[ve]));for(let ve=0;ve<be.count;ve++)be.getY(ve)<.904&&Math.abs(be.getX(ve))>.165&&($.setXYZW(ve,se[+(be.getX(ve)>0)],0,0,0),le.setXYZW(ve,1,0,0,0));le.needsUpdate=$.needsUpdate=!0}let c=new ql(n);c.clipAction(i.animations[0]).play();let h=new xt,f=new xt;r.add(h),h.add(f);function d(be,le,$,se,ve,xe){let C=new at(le,new Ct({color:$,roughness:.82}));return C.position.set(se,ve,xe),be.add(C),C.castShadow=e,C}let g=6117442;f.position.set(-.347,.895,-.172),f.rotation.x=.22;let x=d(f,new Ul(.155,.304,5,12),g,0,0,0);x.rotation.x=Math.PI/2,x.scale.x=.8;for(let be of[-1,1]){let le=d(f,new Kr(.154,.014,5,20),4404002,0,0,be*.14);le.scale.x=.83;let $=d(f,new Kr(.142,.006,5,20),12161383,0,0,be*.218);$.scale.x=.83}d(f,new kt(.012,.062,.105),11901544,-.128,0,.002);let p=u0(s,r),m=[yn(),yn(-.197,1.158,-.169),yn(.08,1.428,-.147),yn(.14,1.536,-.052),yn(.146,1.55,.034),yn(.113,1.485,.147),yn(.032,1.368,.197),yn(-.133,1.195,.172),yn()],M=m.map(be=>be.clone()),v=new jr(M),S=28,T=6,w=new kl(v,S,.022,T,!1),R=d(h,w,5588532,0,0,0);R.frustumCulled=!1;let A=d(h,new kt(.061,.053,.04),12819556,.041,1.344,.188),y=s.Thorax.matrixWorld.clone().invert(),b=new Je,I=yn(),O=yn(),F=yn(),D=yn(),U=yn();function N(){s.Thorax.updateWorldMatrix(!0,!1),b.copy(r.matrixWorld).invert().multiply(s.Thorax.matrixWorld).multiply(y),f.updateMatrix(),M[0].set(0,.106,-.153).applyMatrix4(f.matrix),M.at(-1).set(0,.11,.155).applyMatrix4(f.matrix);for(let $=1;$<M.length-1;$++)M[$].copy(m[$]).applyMatrix4(b);M[1].lerp(M[0],.14),M[7].lerp(M[8],.12),A.position.copy(M[6]),A.quaternion.setFromRotationMatrix(b),A.rotateZ(-.66);let{position:be,normal:le}=w.attributes;F.set(.85,-.54,0);for(let $=0;$<=S;$++){v.getPoint($/S,I),v.getTangent($/S,O),D.crossVectors(O,F).normalize(),F.crossVectors(D,O);for(let se=0;se<=T;se++){let ve=h0*se/T,xe=$*(T+1)+se;U.copy(F).multiplyScalar(-Math.cos(ve)).addScaledVector(D,Math.sin(ve)),le.setXYZ(xe,U.x,U.y,U.z),U.multiplyScalar(.018).add(I),be.setXYZ(xe,U.x,U.y,U.z)}}be.needsUpdate=le.needsUpdate=!0}let L=new xt;r.add(L),d(L,new kt(.082,.211,.218),12160342,0,0,0),d(L,new kt(.087,.012,.22),16501901,0,.044,0),d(L,new kt(.085,.213,.012),7624247,0,0,.027),d(L,new kt(.004,.061,.118),16770749,-.043,-.043,.026);let z=yn(),H=new Je,X=new hr,k=new Df,K=new Df,Y=Object.values(s).map(be=>[be,be.quaternion.clone()]),Q=0,re=0,j=0,ie=0,he=0;function ce(be,le,$=0,se=0,ve=1){let xe=s[be],C=o[be];k.setFromEuler(X.set(le,$,se,"YXZ")).premultiply(C.parent).multiply(K.copy(C.parent).invert()).multiply(C.rot),xe.quaternion.slerp(k,ve)}function we(be,le,$,se){for(let[ye,tt]of Y)ye.quaternion.copy(tt);c.update(be);for(let[ye,tt]of Y)tt.copy(ye.quaternion);t.position.set(le.x,$.y,le.z),t.rotation.y=le.angle;let ve=h0*$.phase,xe=$.pace,C=$.airborne?Math.sin(Math.PI*$.travel):0,E=$.airborne?Mt(0,.27,$.travel)*(1-Mt(.62,1,$.travel)):0,ee=$.load,_e=mo($),fe=$.effort*(1-E),de=Math.cos(ve-.11),Ie=Math.sin(ve),Re=ee*.198+.276*_e+C*($.vault?.318:.128),Ne=de*fe*.136,ze=$.tilt+$.bank*.025,Xe=lt($.turn*.038,-.32,.32);h.visible=le.home?le.step>=2:!le.room,L.visible=!le.home&&le.job==="carry",p.place(le,$),he=lt(fe+ee+_e+C*2+Math.abs(Xe)*2+Math.abs(ze)*3,0,1),ce("Colonne",(.044+.122*xe)*fe+Re*.67+ze*.67,Ne+.26*Xe,$.bank*.49-.041*Ie*fe,he),ce("Thorax",.035*xe*fe+.44*Re+ze*.24,Ne*.84+.32*Xe,.039*Ie*fe+.27*$.bank,he),ce("Cou",-.114*xe*fe-.54*Re-.39*ze,-Ne*.45+.29*Xe,-$.bank*.39,he),ce("Tete",-.019*fe-.045*xe*fe-.26*Re-.24*ze-.034*_e,-Ne*.43+Xe*.35,-.28*$.bank,he);for(let[ye,tt]of[[1,"L"],[-1,"R"]]){let qe=de*ye,je=ye*$.leg===1,Ve=ye<0,Ue=h.visible&&Ve,Qe=(.381+.283*xe)*(Ue?.75:1),ct=fe*(Qe*qe+.073+.354*xe),Tt=(-.069-.733*xe-.121*Math.max(0,-qe))*fe,it=(.012+.033*xe)*fe+(Ue?.179:0);ct+=.74*ee+.19*_e,ct=Pt(ct,je?.82:-.708,E),Tt=Pt(Tt,je?-.42:-.783,E),it+=.186*_e+C*($.vault?.568:.356),L.visible&&Ve&&(ct=.265+.082*qe*fe,Tt=-1.42,it=-.011),ce("Clavicule"+tt,0,.024*qe*fe,.034*ye*(C-.41*_e),he),ce("Bras"+tt,ct,-ye*.071*fe,ye*it,Ue||L.visible&&Ve?1:he),ce("AvantBras"+tt,Tt,-ye*.092*xe*fe,0,L.visible&&Ve?1:he),ce("Main"+tt,.086*qe*xe*fe,ye*.079*fe,0,he)}if(L.visible&&(r.updateWorldMatrix(!0,!1),H.copy(r.matrixWorld).invert(),s.MainR.getWorldPosition(z).applyMatrix4(H),L.position.copy(z).add(te.set(.048,.05,-.049)),L.rotation.set(.071+.055*Ie*fe,.045,.093)),h.visible){let ye=Math.max(1,Math.ceil(be*120)),tt=be/ye;for(let qe=0;qe<ye;qe++)re+=(112*(.119*Ie*fe+.41*ze+.24*C-.227*_e-Q)-13*re)*tt,Q+=re*tt,ie+=(125*(.128*de*fe+.73*$.bank-j)-15*ie)*tt,j+=ie*tt;f.position.set(-.348-Math.abs(j)*.085,.891+.03*Ie*fe+.047*C-.033*_e,-.198-.31*Q),f.rotation.set(.191+.086*de*fe+.46*Q,j,.039*Ie*fe+.19*j),N()}}function Fe(be,le){h.visible=L.visible=!1;for(let[ve,xe]of Y)ve.quaternion.copy(xe);c.update(le);for(let[ve,xe]of Y)xe.copy(ve.quaternion);let $=Math.cos(be.angle),se=Math.sin(be.angle);t.position.set(be.x+.417*$-.26*se,be.y-.52,be.z-.417*se-.26*$),t.rotation.y=be.angle,r.position.set(0,0,0),r.rotation.x=0,s.Bassin.quaternion.identity(),ce("Colonne",-.12+be.pitch),ce("Thorax",.052,-be.steer*.19,be.roll*.36),ce("Cou",.05,-be.steer*.23),ce("Tete",.031,be.steer*.53);for(let ve of[-1,1]){let xe=ve===1?"L":"R";ce("Cuisse"+xe,-1.62,0,.03*ve),ce("Jambe"+xe,1.18),ce("Pied"+xe,.3),ce("Bras"+xe,-.58+be.steer*ve*.34,0,ve*.041),ce("AvantBras"+xe,-.91,be.steer*.42)}}let te=yn();return{anchor:t,update:we,sit:Fe,model:n,feet:p.legs,duff:h,parcel:L,body:r}}var Ec=(...i)=>new G(...i);function d0(i,e,t,n=!1,r=null){let s=new Jo,o=new Gt(54,1,.065,255),a=new fr,l=new $r(16764565,2.44),c=new ra(14740479,13867139,1.66);s.add(l,c,l.target),i.outputColorSpace=At,i.shadowMap.enabled=!0,i.shadowMap.type=vh,l.castShadow=!0,l.shadow.mapSize.setScalar(n?1024:2048),Object.assign(l.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.12,far:115}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=.037,l.shadow.bias=-32e-5;let u=new Zo(15971989,.0091);s.fog=u;let h=t0(s,e,n,r),f=Am(),d=f0(t),g=um(e);s.add(g.root,f.root,d.anchor);for(let[j,ie]of Object.entries(h.staff))g.rooms[j].add(ie.g);let x=e(128,128),p=x.getContext("2d"),m=p.createRadialGradient(64,64,2,64,64,62);m.addColorStop(0,"rgba(24,16,24,.82)"),m.addColorStop(.52,"rgba(20,12,20,.43)"),m.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=m,p.fillRect(0,0,128,128);let M=new at(new jt(2,2),new St({map:new dr(x),transparent:!0,opacity:.85,color:3152932,depthWrite:!1}));M.scale.set(.55,.41,1),M.rotation.x=-Math.PI/2,s.add(M);let v=d.feet.map(()=>{let j=new at(M.geometry,M.material.clone());return j.rotation.order="YXZ",j.rotation.x=-Math.PI/2,j.scale.set(.146,.239,1),s.add(j),j}),S=0,T=null,w=4.25,R=null;function A(j,ie,he){let ce=Math.max(0,ie.y-ie.base),we=ie.base+.46*ce-.052*mo(ie)-.027*ie.load;(j.home!==T||R!==ie)&&(S=we,T=j.home,R=ie,w=N),S+=(we-S)*(1-Math.exp(-he*12)),M.material.opacity=.35*Math.exp(-ce*1.9),M.scale.set(.53+.21*ce,.42+.32*ce,1),M.position.set(j.x,.018+Ji(j.x,j.z,j.home),j.z);for(let Fe=0;Fe<v.length;Fe++){let te=v[Fe],be=d.feet[Fe],le=be.foot,$=j.angle+be.yaw,se=le.x+.068*Math.sin($),ve=le.z+.068*Math.cos($),xe=Ji(se,ve,j.home);te.visible=le.y-xe<.235,te.rotation.y=$,te.position.set(se,xe+.007,ve),te.material.opacity=.87*Math.exp(-Math.max(0,le.y-xe)*12.8)}}let y=new xt,b=new at(new Zr(.69,.75,48),new St({color:16764502,side:Yt,transparent:!0,opacity:.82}));b.rotation.x=-Math.PI/2,y.add(b);let I=new at(new Bl(.198),new St({color:16767604}));I.scale.y=1.48,y.add(I),s.add(y);let O=Ec(),F=Ec(),D=[...ao,...br,...Mr,...rc,...In,...[...ri,...Zi].map(([j,ie])=>[j,ie,.44,.44,10,1]),...Sr.map(([j,ie])=>[j,ie,.21,.21,7,1]),[11.15,-10.52,1,1.1,2.7,1]],U=.136,N=4.25;function L(j,ie){i.setSize(j,ie,!1),h.resize(j,ie);let he=j/ie;o.aspect=he,o.fov=he<.83?61:54,o.updateProjectionMatrix();let ce=Math.max(14.58,12.4*he);Object.assign(a,{left:-ce/2,right:ce/2,bottom:-ce/(2*he),top:ce/(2*he),near:.04,far:80}),a.position.set(.5,16,14),a.lookAt(0,0,0),a.updateProjectionMatrix()}function z(j,ie,he){if(j.home)return a;let ce=j.yaw;O.set(j.x,1.34+S+.36*(U-.136),j.z),F.set(-Math.sin(ce)*Math.cos(U),Math.sin(U),Math.cos(ce)*Math.cos(U));let we=N+.165*he.pace*he.effort;for(let Fe=.4;Fe<=we;Fe+=.16){let te=j.x+Fe*F.x,be=j.z+Fe*F.z;if(In.some(le=>le[4]!=="bus"&&Math.abs(te-le[0])<le[2]*.5+.23&&Math.abs(be-le[1])<le[3]*.5+.23)){F.y=Math.max(F.y,Math.min(.78,(1.83-O.y)/Fe));break}}for(let Fe=.4;Fe<=we;Fe+=.135){let te=j.x+Fe*F.x,be=j.z+Fe*F.z,le=O.y+Fe*F.y;if(D.some($=>Math.abs(te-$[0])<$[2]*.5+.23&&Math.abs(be-$[1])<$[3]*.5+.23&&le<($[5]?$[4]+.2:$[4]==="bus"?3.55:1.72))){we=Math.max(.36,Fe-.21);break}}return w=we<=w||!ie?we:w+(we-w)*(1-Math.exp(-ie*7.7)),we=w,o.position.copy(O).addScaledVector(F,we),o.position.y=Math.max(.44,o.position.y),o.lookAt(O),d.anchor.visible=we>1.08,o}let H=new at(new jt(2,2),new Wn({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 coord;void main(){coord=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 coord;void main(){float v=smoothstep(.22,1.98,dot(coord,coord));gl_FragColor=vec4(.051,.031,.053,.224*v);}"}));H.frustumCulled=!1,H.renderOrder=5e3,h.root.add(H),h.excluded.push(H);let X=null,k=null,K=3;function Y(j,ie,he){let ce=ie.fleet[ie.seat],we=Math.abs(ce.speed),Fe=ie.look||ce.gear<0&&we>.35,te=ie.view===1&&!Fe,be=te?Math.PI-ce.angle:j.yaw+(Fe?Math.PI:0),le=Math.sin(be),$=-Math.cos(be),se=ce.y,ve=lt(N+2.55+we*.083,5.55,10),xe=(U+.178)*ve+.76,C=(o.aspect<.82?65:55)+Math.min(7,we*.55);if(te){let E=go(ce,.15,1.08);o.position.set(E.x,se+1.37-ce.pitch*.8,E.z),O.set(E.x+le*12,se-.34-ce.pitch*4,E.z+$*12),C=o.aspect<.82?81:76}else{O.set(ce.x+le*(1.15+we*.096),se+1.11,ce.z+$*(1.15+we*.096));let E=lt(xe,2.1,7.3);for(let ee=.75;ee<ve;ee+=.33){let _e=ce.x-le*ee,fe=ce.z-$*ee;for(let de of D){if(de===In[ce.id]||Math.abs(_e-de[0])>de[2]*.5+.25||Math.abs(fe-de[1])>de[3]*.5+.25)continue;let Ie=de[5]?de[4]+.36:de[4]==="bus"?3.74:1.69;if(Ie>5.5){if(de[2]>3){ve=Math.max(2.84,ee-.38),E=Math.max(E,4.2);break}}else E=Math.max(E,Math.min(6.7,1.33+(Ie-1.04)*ve/ee))}}K=E>=K?E:K+(E-K)*(1-Math.exp(-he*7)),o.position.set(ce.x-ve*le,se+K+ce.impact*.043*Math.sin(ie.clock*83),ce.z-ve*$)}return o.fov=C,o.updateProjectionMatrix(),o.lookAt(O),o}function Q(j,ie,he,ce,we,Fe=wi(j),te=null){te||(k??=pc(j),te=k);let be=!!te.seat;X!==j.home&&(X=j.home,f.root.visible=X,h.root.visible=!X,s.fog=X?null:u,s.background=new We(X?1256504:16429956),c.intensity=X?1.95:1.75,l.intensity=X?1.81:3.72,c.color.set(X?16772834:14740479),c.groundColor.set(X?12358295:13867139),l.color.set(X?16767662:16764565));let le=j.home?0:Math.round(j.x/2)*2,$=j.home?0:Math.round((j.z-6)/2)*2;if(l.position.set(le+(j.home?23:10.8),j.home?31:15,$-(j.home?40:50)),l.target.position.set(le,0,$),g.show(j.store),h.service(j.store,j,he,ie),f.root.visible=j.home===!0,f.mom.visible=j.step>=2,j.home||h.tick(ie,he,j,te),M.visible=!be,v.forEach(xe=>xe.visible=!be),d.anchor.visible=!0,be)d.sit(te.fleet[te.seat],ie),d.anchor.visible=te.view!==1||!!te.look||te.fleet[te.seat].gear<0;else if(d.update(ie,j,Fe,he),A(j,Fe,ie),te.door){let xe=te.door,C=te.fleet[xe.id],E=xe.in?xe.f:1-xe.f,ee=lt((E-.165)/.404,0,1);d.anchor.position.lerp(Ec(C.x,C.y-.417,C.z),ee*.642),d.body.rotation.x=.39*ee}else d.body.rotation.x=0;y.visible=!!we,we&&(y.position.set(we.x,.055,we.z),I.position.y=2.19+Math.sin(he*3)*.088,I.rotation.y=he*1.72),!be&&o.fov!==(o.aspect<.83?61:54)&&(o.fov=o.aspect<.83?61:54,o.updateProjectionMatrix());let se=be?Y(j,te,ie):z(j,ie,Fe);if(j.home||h.reflect(i,s,se,[y,d.anchor,M,...v,...h.excluded]),i.render(s,se),!we)return null;let ve=Ec(we.x,2.47,we.z).project(se);return[ve.x,ve.y,ve.z]}let re;return{box:j=>{re??=b(),re(i,j,o.aspect)},draw:Q,resize:L,jay:d,city:h,scene:s,cam:o,homeCam:a,look:j=>U=lt(U+j,-.15,.85),zoom:j=>N=lt(N+j,2.15,6.6)}}var Rc=2*Math.PI;function Cc(i,e,t,n,r="map",s=0,o=null,a=null){let l=i.getContext("2d"),c=i.width,u=i.height,h=r==="radar",f=r==="map",d=c<650,g=e.home,x="#fff1cc",p="#132d39",m="#ffd46f",M="#84e7cf",v="#e14a33",S="#218184",T=g?Math.min(c/14,u/11):h?c/(a?.seat?64:47):f?Math.min(c/202,u/115):a?.seat?Math.min(c/44,u/52):Math.min(c/37,u/40),w=f?63:g?0:e.x,R=f||g?0:e.z,A=(U,N)=>[c/2+(U-w)*T,u/2+(N-R)*T];function y(U,N,L,z,H){l.fillStyle=H;let[X,k]=A(U-L/2,N-z/2);l.fillRect(X,k,L*T+.25,z*T+.25)}function b(U,N,L,z){l.beginPath(),l.arc(...A(U,N),L,0,Rc),l.fillStyle=z,l.fill()}function I(U,N,L,z,H=p){l.font="bold "+z+"px Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle=H,l.fillText(U,...A(N,L))}function O(U,N,L,z,H,X=p){b(U,N,L+2,p),b(U,N,L,H),I(z,U,N+.04,L*1.14,X)}if(l.fillStyle=h?"#174b54":"#186174",l.fillRect(0,0,c,u),g){y(0,0,12.15,7.26,"#ead2a4"),y(-3.52,0,4.96,7.06,"#cf8654");for(let[U,N,L,z]of sc)y(U,N,L,z,"#7c503e");y(-4.75,-1.23,1.81,2.13,S),y(-2.78,-2.36,.74,.68,p),y(5.3,-1.36,.59,.56,v),e.step>=2&&b(2,-1.58,T*.23,S)}else{let N=function(L,z,H=!1){let X=h?Math.max(T,2):T;l.save(),l.translate(...A(L.x,L.z)),l.rotate(-L.angle),l.fillStyle="#06152155",l.fillRect(-.85*X,-2.14*X,2.1*X,4.96*X),l.fillStyle=z,l.fillRect(-X,-2.43*X,X*2,4.86*X),l.strokeStyle=H?"#fff5b4":p,l.lineWidth=H?2.75:1,l.strokeRect(-X,-2.43*X,2*X,4.86*X),l.fillStyle="#203242",l.fillRect(-.85*X,-1.54*X,X*1.7,2.65*X),l.fillStyle=z,l.fillRect(-.75*X,-.89*X,X*1.5,1.15*X);for(let k of[-1,1])l.fillStyle="#fff4c4",l.fillRect((k*.59-.28)*X,2.16*X,.56*X,.24*X),l.fillStyle=H&&L.brake?"#ff3e14":"#ac3929",l.fillRect((k*.59-.31)*X,-2.48*X,.62*X,.24*X);H&&(l.fillStyle="#ffdc75",l.beginPath(),l.moveTo(-X,2.9*X),l.lineTo(X,2.9*X),l.lineTo(0,3.92*X),l.fill()),l.restore()};!f&&e.z<0&&Ih(l,A,T),y(63,0,192,99,"#e1c49b"),y(0,0,12,105,"#58616a");for(let L of[17,-19.75])y(63,L,191,8.7,"#58616a");for(let L of[-1,1])y(L*29.4,0,4.75,97,"#6da180");for(let L of[-1,1])y(27.18*L,-1.5,4.22,29,"#58616a");for(let L=-49;L<52;L+=4)y(0,L,.19,2,m);for(let L=0;L<10;L++)for(let z of[-22.65,14,-16.84,20])y(-5.41+L*1.18,z,.54,1.79,"#cbc4ab");for(let L of Ti)y(L,0,10,99,"#58616a");for(let[L,z]of ji)Math.abs(L)>30&&y(97,L,90,z*2,"#58616a");for(let L of Ti)for(let z=-47;z<48;z+=4)ji.every(([H])=>Math.abs(H-z)>5)&&y(L,z,.22,1.97,m);for(let[L]of ji)for(let z=Math.abs(L)>30?58:32;z<142;z+=4)Ti.every(H=>Math.abs(z-H)>5)&&y(z,L,2,.22,m);for(let[L,z,H,X,k,K]of Mr){if(K==="fountain"){b(L,z,T*2.7,x),b(L,z,T*2.17,"#3299af"),b(L,z,T*.83,x);continue}if(y(L+.56,z+.7,H,X,"#875849"),y(L,z,H,X,x),y(L,z,H-.95,X-.95,["gym","radio","market"].includes(K)?"#c3493b":L>96?"#476582":"#338465"),!f&&!h)for(let Y=-1;Y<=1;Y++)y(L+Y*H*.25,z,1.44,1.61,"#18394388")}let U=!h&&!f;if(U){for(let L of[-1,1]){y(L*6.01,0,.24,98,"#fdf1cc");for(let z=-49;z<50;z+=4)Math.abs(z-17)>4&&Math.abs(z+20)>4&&y(L*3.71,z,.085,2.38,"#d7c6a9");for(let z=-49;z<49;z+=1.46)Math.abs(z-17)>4.4&&Math.abs(z+20)>4.4&&y(L*9.58,z,6.9,.024,"#6a504934");for(let z=6.5;z<13;z+=1.46)y(L*z,0,.02,97,"#43252c0e")}for(let L=-49;L<50;L+=6.5)y(-38.6,L,1.52,6.51,"#a47958"),y(-42,L,.42,4.26,"#eee8c9"),y(-42,L,.71,2.18,"#88bdc2"),y(-42,L+.82,.71,.24,"#1c4259");for(let[L,z,H,X,k]of br)y(L-k*.12,z+k*.22,H,X,"#46222237")}for(let[L,z,H,X,k,K]of br){if(y(L+.65,z+1,H,X,"#997459"),y(L,z,H,X,x),y(L,z,H-1.09,X-1,K==="motel"?"#d26553":K==="shop"?p:S),U){let Y=L-Math.sign(L)*H*.5;y(Y,z,2.3,X,"#273842"),y(Y-Math.sign(L),z,.19,X,"#ffb550");for(let Q=-X/2+.63;Q<X/2;Q+=1.62)y(Y-Math.sign(L)*.39,z+Q,.84,.16,"#ffe7a7");for(let Q=1.6;Q<H-1;Q+=1.23)y(L-H/2+Q,z,.059,X-1.42,"#1228322e");for(let Q of[-1,0,1])y(L+1.67,z+Q*X*.25,1.45,1.52,"#172a34aa")}if(!h)for(let Y=-1;Y<=1;Y++)y(L+2,z+Y*X*.25,1.4,1.46,"#ffffff3b")}for(let[L,z]of[...ri,...Zi])b(L+.33,z+.3,T*.94,"#263f3655"),b(L,z,T*.83,"#316948"),b(L-.12,z-.19,T*.51,"#699050");for(let[L,z,H,X,k]of In.slice(0,1))y(L,z,H,X,k==="bus"?"#eee0bc":p),y(L,z,H*.74,X*.47,"#9bafaa");if(U){for(let[L,z]of[...ri,...Zi]){l.save(),l.translate(...A(L,z));for(let H=0;H<10;H++)l.rotate(2.4),l.fillStyle=["#306447","#89a440","#49894c"][H%3],l.beginPath(),l.ellipse(T*.53,0,T*(.61+.28*Math.sin(H)),T*.159,.12,0,Rc),l.fill();l.restore()}for(let[L,z,H,X,k]of In.slice(0,1)){y(L-H*.39,z,.092,X*.91,"#b37759"),y(L,z-.12,H*.72,X*.27,k==="bus"?"#ced4c0":"#b09f89");for(let K of[-1,1])y(L+K*H*.34,z+X*.46,H*.185,.128,"#ff8551")}}if(a){for(let L of a.fleet)L&&L.id!==a.seat&&N(L,dc[L.type]);if(!f)for(let L of a.traffic)N(L,L.dir===1?"#e1c593":"#d9b4a1")}if(f)for(let[L,z]of[[0,"FRONT DE MER"],[65,"LAS FLORES"],[126,"SANTA LUZ"]])I(z,L,-53.4,T*3.48,x)}let F=g?pf[e.step]:Dt[t];if((F||n.length)&&(!a?.seat||n.length)){l.beginPath(),l.moveTo(...A(e.x,e.z));for(let U of n.length?n:[F])l.lineTo(...A(U.x,U.z));l.lineJoin="round",l.lineCap="round",l.strokeStyle="#282335ae",l.lineWidth=h?8:6,l.stroke(),l.strokeStyle=m,l.lineWidth=h?5:3.9,l.stroke()}let D=h?11:f?17:Math.max(14,T*.67);if(!g)for(let[U,N]of Object.entries(Dt))t!==U&&(!f||!N.bit)&&O(N.x,N.z,D,N.icon,p,x);if(F){let U=F.x,N=F.z;if(h&&!g&&_t(e,F)>(a?.seat?26:19.8)){let L=(a?.seat?26:19.8)/_t(e,F);U=e.x+(U-e.x)*L,N=e.z+(N-e.z)*L}O(U,N,D*1.24,F.icon,m)}if(!g&&a?.seat){let U=a.fleet[a.seat],N=Math.max(T,h?2.34:f?3.5:2);l.save(),l.translate(...A(U.x,U.z)),l.rotate(-U.angle),l.fillStyle="#0a1525",l.fillRect(-1.16*N,-2.6*N,2.32*N,5.2*N),l.fillStyle=dc[U.type],l.fillRect(-N,-2.43*N,2*N,4.86*N),l.strokeStyle=m,l.lineWidth=2,l.strokeRect(-N,-2.43*N,2*N,4.86*N),l.fillStyle=p,l.fillRect(-.85*N,-1.56*N,1.7*N,2.62*N),l.fillStyle=dc[U.type],l.fillRect(-.7*N,-.93*N,1.4*N,1.18*N);for(let L of[-1,1])l.fillStyle="#fff9ce",l.fillRect((L*.62-.26)*N,N*2.15,N*.52,.31*N),l.fillStyle=U.brake?"#ff4424":"#993334",l.fillRect((L*.62-.26)*N,-N*2.45,N*.52,.33*N);l.fillStyle=m,l.beginPath(),l.moveTo(-N,2.95*N),l.lineTo(N,2.95*N),l.lineTo(0,3.76*N),l.fill(),l.restore()}else{let[U,N]=A(e.x,e.z),L=h?15:f?10:Math.max(12,Math.min(28,T*.5)),z=o?Math.max(0,o.y-o.base):0;z>.01&&(l.fillStyle="rgba(10,26,38,.44)",l.beginPath(),l.ellipse(U,N,L,L*.55,0,0,Rc),l.fill()),l.save(),l.translate(U,N-z*L*1.65),l.rotate(e.angle+Math.PI),L*=1+z*.27,l.beginPath(),l.moveTo(0,-L*1.35),l.lineTo(L,L),l.lineTo(0,.64*L),l.lineTo(-L,L),l.closePath(),l.fillStyle=h?"white":M,l.lineWidth=h?4:3,l.strokeStyle=p,l.fill(),l.stroke(),l.restore()}return h&&(l.fillStyle=p,l.beginPath(),l.arc(c/2,17,14,0,Rc),l.fill(),l.font="bold 17px sans-serif",l.fillStyle=x,l.fillText("N",c/2,18)),{screen:(U,N)=>({x:(U*c-c/2)/T+w,z:(N*u-u/2)/T+R}),scale:T}}var Se=i=>document.getElementById(i),wa=i=>'<svg aria-hidden="true"><use href="#'+i+'"/></svg>',jn=Lm(),Ae,Sa={},B,$e,xi=null,cn=!1,Lc=!1,Ii,Wt="loading",Mn=0,Nt={},Dc=[0,0],Zt=[],zt=!1,Qi,er=[],Rr=0,Nc=null,bo=!1,y0="nsgr-forty-bucks-02",ds=matchMedia("(pointer:coarse)").matches,Yn,Oc=!0;try{let i=JSON.parse(localStorage.getItem(y0));Sf(i)&&(Yn=i)}catch{Oc=!1}function Ut(){if(!B||!Ae||$e?.airborne||$e?.vault||$e?.windup)return;let i=Fm(B,Ae);if(i){i.pin=Qi||null,Yn=i;try{localStorage.setItem(y0,JSON.stringify(Yn))}catch{Oc=!1}}}var vt=(i,e)=>{Se(i).textContent!==e&&(Se(i).textContent=e)};function M0(){jn.motor(null),cn=!1,Ke(),Se("title").hidden=!1,Se("hud").hidden=!0,Se("start").innerHTML=(Yn?"Continuer":"Jouer \xE0 Miraluz")+wa("go"),vt("intro",Yn?"Nouvelle partie":"Depuis le prologue"),vt("subtitle",Yn?(Yn.home?"Lake Aldercrest":"Miraluz")+"   \xB7   "+ms(Yn.money)+"   \xB7   "+(rs(Yn)?ss(Yn,rs(Yn)):"Balade libre"):"Un aller simple. Quarante dollars en poche.")}var p0,m0;function Bn(i){clearTimeout(p0),vt("toast",i),Se("toast").hidden=!1,p0=setTimeout(()=>Se("toast").hidden=!0,3300)}function ps(i,e=6100){clearTimeout(m0),vt("tip",i),Se("tip").hidden=!1,m0=setTimeout(()=>Se("tip").hidden=!0,e)}var ms=i=>i+" $",Ea=i=>[Math.floor(i/60)%24,Math.floor(i)%60].map(e=>("0"+e).slice(-2)).join(" h "),j2=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},Uf=1,Pc=0;function Fc(){let i=Math.min(ds?1.45:1.75,devicePixelRatio||1,Math.sqrt((ds?108e4:211e4)/(innerWidth*innerHeight)))*Uf,e=Math.round(i*innerWidth),t=Math.round(i*innerHeight);Wt==="3D"?Ii.resize(e,t):(Se("alt").width=e,Se("alt").height=t),cn&&B&&Gf(0,0)}var Of;function Ta(){B?.inside&&(delete B.inside,$e=wi(B),Di(),ai()),Wt="plan",Se("scene").hidden=!0,Se("alt").hidden=!1,Fc(),cn&&ps("Mode plan \xB7 La 3D demande WebGL. Tu peux continuer \xE0 jouer ici.",6500)}async function Z2(){if(Wt!=="loading")return;let i=Se("scene"),e;try{if(e=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"})||i.getContext("webgl",{antialias:!0}),!e)return Ta();let t=new jo({canvas:i,context:e,antialias:!0,powerPreference:"high-performance"}),n=new no().loadAsync(window.miraluzRooms||"art/interieurs.jpg").catch(()=>null),r=await new tc().loadAsync("Jayley-V8.glb",s=>{s.total&&vt("loadtext","Jayley Parker \xB7 "+Math.min(99,Math.round(100*s.loaded/s.total))+" %")});vt("loadtext","Ouverture du quartier\u2026"),Ii=d0(t,j2,r,ds,await n),Wt="3D",Fc(),i.addEventListener("webglcontextlost",s=>{s.preventDefault(),Ta()})}catch(t){console.warn("Affichage de secours",t),Ta()}}window.addEventListener("resize",Fc);function So(){Sa={};for(let i of document.querySelectorAll("[data-pad]"))i.classList.remove("down");Nt={},Fn=null,Mo=null,Dc=[0,0],Se("joy").firstElementChild.style.transform=""}function Di(){Ae&&(Ae.approach=null),zt=!1,Zt=[],xi=null,$e&&lc($e),So()}function Ke(){if(!Se("modal").hidden){let i=Se("paper").querySelector("video");i&&(i.pause(),i.removeAttribute("src"),i.load())}Se("modal").hidden=!0,Se("paper").replaceChildren(),Nc=null}function wt(i,e,t=[],n="",r=null,s=""){jn.motor(null),Ke(),Di(),Se("tip").hidden=!0;let o=Se("modal"),a=Se("paper");if(o.className=n,o.hidden=!1,Nc=r,a.innerHTML=(s?"<small>"+s+"</small>":"")+'<h2 id="heading">'+i+"</h2>"+e,r){let l=document.createElement("button");l.className="cross",l.setAttribute("aria-label","Fermer"),l.innerHTML=wa("close"),l.onclick=r,a.append(l)}for(let[l,c]of t){let u=document.createElement("button");u.className="choice "+(a.querySelector(".choice")?"outline":"primary")+(t.length===1?" only":""),u.innerHTML=l+wa("go"),u.onclick=c,a.append(u)}a.scrollTop=0}function b0(){let i=jn.toggle();for(let e of document.querySelectorAll(".audio"))e.innerHTML=wa(i?"sound":"quiet"),e.setAttribute("aria-label",i?"Couper le son":"Activer le son")}document.querySelector(".audio").onclick=b0;var ln=null,g0={j:"jab",i:"hook",k:"guard",l:"slip"};function J2(){wt("Boxe Santa Luz","<p>Tu es en rouge. Maintiens la garde ou esquive au signal orange. Rel\xE2che la garde avant de riposter. La jauge jaune indique ton souffle.</p><p>"+(B.boxLesson?"Entra\xEEnement valid\xE9":"Trois exercices avec le coach")+" \xB7 "+(B.wins||0)+" victoires sur "+(B.fights||0)+" matchs</p>",[["Entra\xEEnement",()=>Uc(!0)],["Combat libre \xB7 45 s",()=>Uc(!1)],["Retour en ville",()=>Rn(null)]],"",Ke,"Santa Luz \xB7 1984")}function Uc(i){Di(),Ke(),Ut(),ln=Yf(i),Se("hud").hidden=!0,Se("bout").hidden=!1,Rr=performance.now()}function Ic(){ln=null,Se("bout").hidden=!0,Se("hud").hidden=!1,Ke(),So(),Li(),Ut(),Rr=performance.now()}function zc(){if(!ln)return;ln.block=!1;let i=()=>{Rr=performance.now(),Ke()};wt("Temps mort","<p>Deux directs puis un crochet pour encha\xEEner. Lors du signal orange, esquive puis frappe pour contrer.</p>",[["Reprendre",i],["Recommencer",()=>Uc(ln.training)],["Quitter le ring",Ic]],"",i,"Boxe Santa Luz")}Se("rest").onclick=zc;for(let i of document.querySelectorAll("[data-box]"))i.onpointerdown=e=>{!ln||!Se("modal").hidden||(e.preventDefault(),i.setPointerCapture(e.pointerId),gs(ln,i.dataset.box))},i.onlostpointercapture=i.onpointercancel=i.onpointerup=()=>{ln&&i.dataset.box==="guard"&&gs(ln,"release")};function K2(i){let e=ln,t=e.number,n=e.landed;jf(e,Math.min(i,.1)),(t!==e.number||n!==e.landed)&&jn.tone(e.hurt?68:104,.08,.105,"triangle"),Se("energy").value=e.energy,Se("boxhp").value=e.hp,Se("rival").value=e.foe,vt("points",e.hp+""),vt("timer",e.training?Math.min(3,e.lesson+1)+"/3":String(Math.max(0,Math.ceil(45-e.time)))),vt("coach",e.training?qf[e.lesson]:e.combo===2?"Crochet !":e.combo?"Deuxi\xE8me direct":"Santa Luz \xB7 Combat libre");let r=Xc(e);Se("bell").classList.toggle("hot",r),vt("bell",r?"\u26A0  Impact imminent":e.fade?e.notice:e.block?"Garde haute":e.counter?"Contre !":"");try{Ii.box(e)}catch(s){console.warn(s),Ic(),Bn("Ring indisponible sur cet appareil.");return}e.end&&(Zf(B,e),Ut(),wt(e.end,"<p>"+e.landed+" coups r\xE9ussis \xB7 "+e.avoided+" d\xE9fenses r\xE9ussies</p><p>"+(e.training?"Tu peux utiliser tous ces gestes en combat libre.":"Jayley "+e.hp+" \xB7 Coin bleu "+e.foe)+"</p>",[[e.training?"Combat libre":"Revanche",()=>Uc(!1)],["Retour en ville",Ic]],"",Ic,"Boxe Santa Luz"))}function Ra(){if(ln)return zc();Ut(),wt("Pause","<p>"+(B.home?"Lake Aldercrest":"Miraluz")+" \xB7 "+Ea(B.mins)+" \xB7 "+ms(B.money)+'</p><p class="muted">'+(Oc?"Partie enregistr\xE9e dans ce navigateur.":"Sauvegarde temporaire, garde cet onglet ouvert.")+" "+(Wt==="3D"?"Vue 3D":"Vue en plan")+"</p>",[["Reprendre",Ke],...Ae?.seat&&!Ae.door?[["Replacer la voiture",eM]]:[],...!B.home&&!B.inside&&Wt==="3D"?[["Rep\xE9rer la salle de boxe",()=>Rn("gym")]]:[],["Carnet et plan",Cr],[jn.on()?"Couper le son":"Activer le son",()=>{b0(),Ra()}],["Commandes",S0],["Retour au titre",M0]],"",Ke,"Forty Bucks")}Se("menu").onclick=Ra;function S0(){let i=cn?Ra:Ke;wt("Commandes",'<p><b>Au volant</b><br>Choisis Conduire ou appuie sur F pour rejoindre une voiture gar\xE9e. Utilise les fl\xE8ches ou ZQSD. Maintiens Frein ou S pour reculer apr\xE8s l\u2019arr\xEAt. Espace actionne le frein \xE0 main. V change de vue. Sortir ou F arr\xEAte la voiture et fait descendre Jayley.</p><p><b>\xC9cran tactile</b><br>D\xE9place le stick \xE0 gauche. Glisse sur la rue pour tourner la cam\xE9ra et touche le coureur pour changer d\u2019allure. Dehors, touche <b>Sauter</b> pour bondir. Face \xE0 un banc, attends que <b>Franchir</b> apparaisse.</p><p><b>Clavier et souris</b><br>ZQSD, WASD ou fl\xE8ches pour marcher. Maj pour courir. Espace pour sauter ou franchir un banc de face. Glisse avec la souris pour regarder autour de toi. Molette pour zoomer.</p><p><b>Y aller</b> te guide jusqu\u2019au rep\xE8re. Une fois sur place, utilise le m\xEAme bouton ou E pour agir. Le carnet permet de choisir une autre adresse. Les deux rues transversales m\xE8nent \xE0 Las Flores et Santa Luz, \xE0 l\u2019est. Apr\xE8s ton premier salaire, retrouve Rosa au march\xE9.</p><p class="muted">M ouvre le plan. \xC9chap met en pause. Sans WebGL, le quartier se joue en vue de dessus, avec le nord en haut.</p>',[["Retour",i]],"",i,"No Saints Get Rich I")}Se("guide").onclick=S0;Se("credits").onclick=()=>wt("Cr\xE9dits",'<p>Prototype 0.10 \xB7 Une cr\xE9ation de Lucas Pouzin.<br>Santa Velora, \xE9t\xE9 1984.</p><p>Mod\xE8le de Jayley r\xE9alis\xE9 avec Blender et des \xE9l\xE9ments de MakeHuman Community. V\xEAtements adapt\xE9s de Mindfront et punkduck. Visuels de r\xE9f\xE9rence et fonds des vitrines cr\xE9\xE9s avec OpenAI. Rendu 3D par Three.js.</p><p>Polices Bebas Neue, DM Sans et Caveat. Musique synth\xE9tis\xE9e en temps r\xE9el.</p><p class="muted">Cet extrait couvre la maison des Parker et le front de mer, Las Flores et Santa Luz. Deux routes relient Miraluz aux quatre haltes de Santa Velora.</p><a href="Credits.txt" target="_blank" rel="noopener">Sources et licences</a>',[["Retour",Ke]],"",Ke,"Forty Bucks");Se("trailer").onclick=()=>{wt("Au volant \xE0 Miraluz",'<video autoplay muted loop playsinline controls src="art/arrivee.mp4" aria-label="Parcours en trois dimensions \xE0 Miraluz"></video><p class="muted">V0.5 \xB7 Du trottoir de la gare au quai, avec les deux cam\xE9ras du jeu. Active le son pour entendre le moteur.</p>',[],"cinema",Ke,"Miraluz  \u2022  1984")};async function Aa(i){if(Lc)return;Lc=!0,Ke(),Se("loading").hidden=!1,Di(),B={...i},Ae=pc(B),$e=wi(B),Qi=!B.home&&Object.hasOwn(Dt,B.pin)?B.pin:null,bo=!1,Bf=fs=-10,Se("sprint").setAttribute("aria-pressed","false"),await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t))),await Z2();let e=B.inside;e&&(Wt==="3D"&&!Ae.seat&&!B.home&&Object.hasOwn(so,e.store)&&_t(B,Dt[e.store])<1.8&&$l(e.x,e.z)&&Number.isFinite(e.angle)?$e=wi(e):delete B.inside),Se("title").hidden=!0,Se("loading").hidden=!0,cn=!0,Se("hud").hidden=!1,Se("toast").hidden=!0,Lc=!1,Rr=performance.now(),Li(),Ut();try{Gf(0,0)}catch{Ta()}Ae.seat?A0():Wt==="plan"?ps("Mode plan \xB7 WebGL indisponible. \xAB Conduire \xBB reste disponible.",6e3):ps(B.home?"Rejoins le rep\xE8re avec \xAB Y aller \xBB.":ds?"Touche Conduire pour rejoindre une voiture.":"F pour conduire \xB7 ZQSD ou fl\xE8ches \xB7 E pour agir \xB7 Espace pour sauter",5400),Oc||Bn("Sauvegarde limit\xE9e \xE0 cet onglet")}Se("start").onclick=()=>Aa(Yn||ho());Se("intro").onclick=()=>Yn?wt("Recommencer ?","<p>La nouvelle partie remplacera ta progression dans ce navigateur.</p>",[["Garder ma partie",Ke],["Commencer \xE0 Lake Aldercrest",()=>Aa(ho(!0))],["Arriver \xE0 Miraluz",()=>Aa(ho())]],"",Ke):Aa(ho(!0));function Er(i,e){let t=0;function n(){if(t>=i.length)return e();let[r,s]=i[t++],o=r==="Maman"?1:r==="Ta s\u0153ur"?2:r==="Jayley"?0:-1,a=o<0?"":'<div class="photo" style="background-position:'+o*50+'% top"></div>';wt(r,a+"<p>"+s+"</p>",[[t===i.length?"Continuer":"Suite",n]],"speech")}n()}function T0(i){let e=["Mentir sur les cl\xE9s","Faire une blague","Dire la v\xE9rit\xE9"],t=B.home?"C\u2019\xE9tait qui ?":"Ce matin, quelqu\u2019un t\u2019a menac\xE9 en citant les horaires de ta m\xE8re. Qu\u2019est-ce que tu lui as r\xE9pondu quand elle t\u2019a demand\xE9 qui c\u2019\xE9tait ?";wt(B.home?"Maman":"Le matin du d\xE9part","<p>"+t+"</p>",e.map((n,r)=>[n,()=>{B.choice=r,Er([["Jayley",wm[r]],["Maman",Em[r]]],()=>{i(),Ut()})}]),"speech")}function $2(){function i(){B.step++,B.mins=[346,349,354,361,366][B.step],qn()}B.step===3&&jn.ring(),Er(Rm(B.step,B.choice),()=>{if(B.step===3)return T0(i);if(B.step===4)return wt("Un aller simple",'<img class="route" src="art/ile.webp" alt="Carte de Santa Velora"><p>Le car traverse Copperhay. Au-dessus de Port Calderhook, les tours de Miraluz se d\xE9coupent enfin sur la mer.</p><p><b>'+mf[B.choice]+"</b></p>",[["Descendre \xE0 la gare",()=>Aa(ho(!1,B.choice))]],"",null,"Le voyage \xB7 40 $");i()})}function Q2(i){Di(),B.inside={home:"shop",store:i,x:0,z:2.55,angle:Math.PI,yaw:0},$e=wi(B.inside),ai(),Ut(),ps("Rejoins le comptoir ou touche \xAB Y aller \xBB. F pour sortir.",3500)}function kf(){B.inside&&(Di(),delete B.inside,$e=wi(B),Li(),Ut())}Se("outside").onclick=kf;function Ff(i){if(!B.inside&&Wt==="3D"&&Object.hasOwn(so,i))return Q2(i);if(B.home)return $2();let e='<p class="muted">Dans ta poche \xB7 '+ms(B.money)+"</p>",t=["Repartir",()=>{Ke(),Qi=null,Li()}];function n(r,s,o,a,l,c){let u=o>B.money?[t]:[[l+"  \xB7  "+o+" $",()=>{En(B,a)?qn(c):Ke()}],t];wt(r,"<p>"+s+"</p>"+e,u,"",Ke,Dt[i].name)}if(i==="motel")return B.room?B.job==="carry"?Er([["R\xE9ception","Les 45 tours d\u2019In\xE9s ! La derni\xE8re fois elle a mis deux jours. Toi, je retiens ton nom."],["Jayley","Retiens aussi que le ventilateur fait un bruit d\u2019h\xE9lice."]],()=>{En(B,"deliver")?x0():Ke()}):wt("Chambre 12","<p>Ta cl\xE9 porte un petit palmier orange. Ton sac est \xE0 l\u2019abri pour cette nuit.</p>",[["Retour",Ke]],"",Ke,"Motel Palmera"):n("La chambre 12","\xAB Au bout de la coursive, c\xF4t\xE9 baie. Le ventilateur fait un bruit d\u2019h\xE9lice. S\u2019il s\u2019arr\xEAte, l\xE0, il faut t\u2019inqui\xE9ter. \xBB",24,"motel","Prendre la chambre","Cl\xE9 n\xB0 12 re\xE7ue \xB7 Sac d\xE9pos\xE9");if(i==="phone"){let r=function(){jn.ring(),Er([["Le standard","Appel en PCV pour la famille Parker. Ne quittez pas\u2026"],...Tm[B.choice],["Jayley","Demain je te raconte la suite. Faut que je me trouve un boulot."]],()=>{En(B,"phone"),qn("Appel en PCV \xB7 0 $")})};return B.room?B.call?wt("Appel pass\xE9","<p>"+["Tu as fini par parler de la menace devant ta m\xE8re et ta s\u0153ur.","Ta s\u0153ur a d\xE9croch\xE9 en cachette. Elle attend que tu lui dises tout.","Ta m\xE8re est rentr\xE9e avec Ruth."][B.choice]+"</p>",[["Raccrocher",Ke]],"",Ke,"Lake Aldercrest"):B.choice===-1?T0(r):r():wt("Cabine publique","<p>Elle voudra savoir o\xF9 tu dors. Trouve une adresse avant d\u2019appeler maman.</p>",[["Rep\xE9rer le motel",()=>Rn("motel")],t],"",Ke)}if(i==="diner")return B.meal?wt("Bluebird","<p>Il reste une tache de moutarde sur le ticket. Le caf\xE9 \xE9tait offert.</p>",[t],"",Ke):n("Le sp\xE9cial du jour","Pain grill\xE9, jambon, cornichons et un caf\xE9 serr\xE9. Le comptoir donne sur le boulevard.",6,"diner","Commander","Repas termin\xE9 \xB7 \u22126 $");if(i==="station"||oo[i]){let l=function(h){if(!xn(Dt[h].x,Dt[h].z)||!dm(B,Ae,s,Dt[h]))return Bn("Arr\xEAt inaccessible.");$e=wi(B),Qi=h,Ke(),Li(),Ut(),Bn(Dt[h].name+" \xB7 "+Ea(B.mins))},c=function(){let h=r?Ln.map(f=>[f.name+" \xB7 "+f.time+" min",()=>l(f.id)]):[["Miraluz \xB7 "+s.time+" min",()=>l("station")]];wt("Velora Transit","<p>Trajet en acc\xE9l\xE9r\xE9. Ta voiture reste ici.</p>",[...h,["Retour",()=>Ff(i)]],"",a,s.name)},r=i==="station",s=Dt[i],o={port:"Un docker a \xE9crit son num\xE9ro sur le guichet. \xAB Pour le boulot, appeler avant cinq heures. \xBB",farm:"Le chauffeur me reconna\xEEt. Il me demande si ma m\xE8re a fini par vendre le vieux pick-up.",lake:"Je connais ce virage par c\u0153ur. Ma s\u0153ur et moi, on faisait la course du panneau jusqu\u2019au lac.",beach:"Du sable dans mes baskets. J\u2019ai m\xEAme pas quitt\xE9 la route."};r||(B.stamps=(B.stamps||0)|s.bit,Ut());let a=()=>{Qi=null,Ke(),Li(),Ut()},u=[];return r&&B.film===1&&u.push(["Pr\xE9senter le ticket n\xB0 36",()=>Er([["Chauffeur","La petite bo\xEEte jaune ? J\u2019ai failli la mettre \xE0 la poubelle."],["Jayley","Il y a quoi dessus ?"],["Chauffeur","Aucune id\xE9e. Et \xE0 moins de bosser au labo, tu vas devoir lui demander."]],()=>{En(B,"collect")&&qn("Pellicule r\xE9cup\xE9r\xE9e \xB7 Retour au quai")})]),B.ticket?u.push([r?"Choisir une ligne":"Retour en car",c]):B.money>=10&&u.push(["Acheter le pass \xB7 10 $",()=>{En(B,"station")&&(Ut(),c())}]),r||u.push(["Carte de l\u2019\xEEle",()=>Cr(!0)]),u.push(["Repartir \xE0 pied",a]),wt(s.name,"<p>"+(o[i]||"Quatre lignes au d\xE9part de Miraluz.")+"</p><p><b>"+Ph(B)+"/4 haltes tamponn\xE9es</b> \xB7 "+(B.ticket?"Pass Velora actif":"Pass illimit\xE9 \xE0 10 $")+"</p>"+e,u,"",a,"Carnet de Jayley")}if(["market","gym","radio"].includes(i)){if(i==="gym"&&Wt==="3D"&&B.runTape!==1)return J2();let r=Dt[i].name,s=(a,l,c)=>wt(a,"<p>"+l+"</p>",c,"",Ke,r);if(B.runTape===3)return s("Apr\xE8s le direct",{market:"Rosa a remis sa radio sous le comptoir. Sur la vitre, elle a scotch\xE9 la photo du petit avec ses gants.",gym:"Derri\xE8re la porte, un gamin r\xE9p\xE8te sa d\xE9dicace. Les autres lui r\xE9clament des autographes.",radio:"Une cassette \xE9tiquet\xE9e \xAB Santa Luz, premier combat \xBB s\xE8che sur le rebord de la fen\xEAtre."}[i],[t]);if(i==="market"&&!B.runTape)return["auto","done"].includes(B.job)?s("Avant le direct","\xAB Mon fils gagne son premier combat et moi je suis coinc\xE9e ici \xE0 vendre des mangues. Le coach a enregistr\xE9 son interview. R\xE9cup\xE8re la cassette \xE0 Santa Luz et porte-la \xE0 Radio Sol. Je veux entendre la voix de mon petit sur ce fichu poste. \xBB",[["Accepter la course  \xB7  +15 $",()=>{En(B,"takeRun")&&qn("Avant le direct \xB7 Direction Santa Luz")}],t]):s("Le poste de Rosa","Rosa tape sur une petite radio \xE0 piles. \xAB Tu cherches du boulot ? Termine d\xE9j\xE0 ton service chez In\xE9s. Apr\xE8s, passe me voir. \xBB",[["Reprendre l\u2019objectif",()=>Rn(null)],t]);if(i==="gym"&&B.runTape===1)return s("Face B","Le coach te tend une cassette rembobin\xE9e au crayon. \xAB La face A, c\u2019est ma femme au karaok\xE9. Si la radio passe \xE7a, je suis un homme mort. \xBB",[["Prendre la cassette",()=>{En(B,"getTape")&&qn("Cassette en poche \xB7 Radio Sol 97.7")}],t]);if(i==="radio"&&B.runTape===2)return s("En r\xE9gie","Le voyant rouge s\u2019allume derri\xE8re la vitre. Une main passe par le guichet. \xAB T\u2019as trente secondes. C\u2019est quel c\xF4t\xE9 ? \xBB",[["Donner la cassette, face B",()=>Er([["Radio Sol","On finit la soir\xE9e avec le vainqueur de Santa Luz. Tu veux remercier qui ?"],["Le gamin","Ma m\xE8re. M\u2019man, si tu m\u2019\xE9coutes, mets les mangues au frais. J\u2019ai la l\xE8vre en vrac."]],()=>{En(B,"airTape")&&(qn(),wt("Avant le direct","<p>Radio Sol te paie 15 $. En sortant du studio, tu croises Rosa. Son p\xE8re Tom\xE1s a besoin d\u2019un coup de main au quai des P\xE9licans.</p>",[["Rep\xE9rer le quai",()=>Rn("pier")],["Plus tard",Ke]],"",Ke,"Mission termin\xE9e"))})],t]);let o=rs(B)||"market";return s(r,i==="gym"?"Les cordes du ring grincent. Au mur, une affiche pour le combat de ce soir porte le nom de Rosa, du march\xE9 Las Flores.":i==="radio"?"\xAB Les interviews, c\u2019est au guichet. T\u2019as quelque chose \xE0 nous faire \xE9couter ? \xBB":"\xAB D\xE9p\xEAche-toi, ils ont d\xE9j\xE0 pass\xE9 la m\xE9t\xE9o ! \xBB",[[Dt[o].name,()=>Rn(o)],t])}if(i==="pier"&&B.runTape===3){let r=(s,o)=>wt("Tom\xE1s","<p>"+s+"</p>",o,"",Ke,"La derni\xE8re bobine \xB7 Quai des P\xE9licans");return B.film?B.film===1?r("Donne le ticket au chauffeur. Trente-six. C\u2019est aussi le nombre de photos que j\u2019ai prises ce soir.",[["Rep\xE9rer la gare",()=>Rn("station")],t]):B.film===2?r("La voil\xE0 ! Sur la derni\xE8re, on voit Rosa coll\xE9e \xE0 sa radio au march\xE9. Le petit va enfin me croire quand je lui dis qu\u2019elle a pas rat\xE9 une seconde. Tiens, cinq dollars pour ta peine.",[["Accepter les 5 $",()=>{En(B,"paid")&&qn("La derni\xE8re bobine \xB7 +5 $")}],["Garde-les pour le tirage",()=>Er([["Tom\xE1s","Alors prends celle-l\xE0. La jet\xE9e avant la temp\xEAte de 72. T\u2019as vu la taille des bateaux ?"]],()=>{En(B,"gift")&&qn("Photo de la jet\xE9e ajout\xE9e au carnet")})]]):r(B.film===3?"J\u2019ai encore deux cannes et trente-six photos. Bonne soir\xE9e, finalement.":"Le grand bateau sur ta photo, c\u2019est celui de mon p\xE8re. Le petit sur le pont, c\u2019est moi.",[t]):r("J\u2019ai photographi\xE9 le premier combat de mon petit-fils. La pellicule est rest\xE9e dans le car. Le chauffeur me la garde \xE0 la gare, mais si je laisse mes cannes ici, elles finissent chez le pr\xEAteur sur gages.",[["Aller \xE0 la gare",()=>{En(B,"film")&&qn("Ticket n\xB0 36 \xB7 Gare routi\xE8re")}],t])}if(i==="pier")return En(B,"pier"),Ut(),Er([["Jayley","L\xE0-bas, derri\xE8re le viaduc, c\u2019est Doraluna Beach. Para\xEEt qu\u2019ils te servent le champagne au petit d\xE9j."],["Jayley","D\xE9j\xE0, je vais voir combien \xE7a co\xFBte, un caf\xE9."]],()=>qn("Quai des P\xE9licans d\xE9couvert"));if(i==="vinyl")return B.call?B.job==="carry"?wt("La livraison","<p>D\xE9pose les 45 tours \xE0 la r\xE9ception du Palmera. On te remettra 12 $ sur place.</p>",[["Rep\xE9rer le motel",()=>Rn("motel")],t],"",Ke):B.job!=="none"?wt("Merci, Parker","<p>\xAB Je t\u2019ai not\xE9 sur le carnet des extras. Repasse un de ces quatre. \xBB</p>",[t],"",Ke,"In\xE9s"):wt("Un service pour In\xE9s","<p>\xAB J\u2019ai une pile de disques pour le juke-box du Palmera. Douze dollars si tu les portes maintenant. Sinon, aide-moi \xE0 ranger le stock, je te donne huit. \xBB</p>",[["Livrer \xE0 pied  \xB7  +12 $",()=>{En(B,"carry"),qn("Colis re\xE7u \xB7 Direction le Palmera")}],["Simuler le rangement  \xB7  18 min, +8 $",()=>{En(B,"auto")&&x0()}],t],"",Ke,"Mar\xE9a Records"):wt("Mar\xE9a Records","<p>Une annonce sur la porte cherche un coursier ce soir. Tu as promis d\u2019appeler \xE0 la maison avant de chercher du travail.</p>",[["Suivre l\u2019objectif",()=>Rn(rs(B))],t],"",Ke)}function x0(){qn(),wt("Premi\xE8re paie","<p>Ta cl\xE9 est dans ta poche. Tu as donn\xE9 des nouvelles \xE0 la maison et gagn\xE9 <b>"+(B.job==="done"?12:8)+" $</b>. Pour une premi\xE8re journ\xE9e, tu t\u2019en sors.</p><p>Il te reste <b>"+ms(B.money)+"</b>. Rosa, au march\xE9 Las Flores, cherche un coursier pour Radio Sol.</p>",[["Rep\xE9rer le march\xE9",()=>Rn("market")],["Explorer librement",Ke]],"",Ke,"Miraluz \xB7 Fin de la mission")}function qn(i){Ke(),jn.blip(),Qi=null,Li(),Ut(),i&&Bn(i)}function zn(){return Qi||rs(B)}function Li(){Di();let i=wn(B,zn());er=i?Ae.seat?ca(B,i):is(B,i,B.home):[],B.home&&B.step===3&&jn.ring(),ai()}function Rn(i){Ke(),Qi=i,Li(),Ut(),i!==null&&!Bc()&&ps(Ae.seat?"Rep\xE8re plac\xE9 \xB7 Garde un \u0153il sur le plan.":"Rep\xE8re plac\xE9 \xB7 Utilise \xAB Y aller \xBB pour suivre le chemin.",3900)}function Cr(i){if(B.inside)return wt(Dt[B.inside.store].name,"<p>"+ss(B,zn())+"</p>",[["Retour",Ke],["Sortir",()=>{Ke(),kf()}]],"",Ke);if(B.home)return wt("Le carnet bleu","<p>"+(B.step>0?"Au dos de la photo, ta s\u0153ur a not\xE9 \xAB Pour que tu te rappelles qui a pris la photo. \xBB":"Le carnet bleu t\u2019attend sur la table pr\xE8s du lit.")+"</p><p><b>"+ss(B,"home")+"</b></p>",[["Reprendre",Ke]],"",Ke,"Lake Aldercrest");let e=[B.film===1?"Consigne n\xB0 36":B.film===2?"Pellicule de Tom\xE1s":B.film===4?"Photo de la jet\xE9e":B.film===3?"Re\xE7u de Tom\xE1s":null,B.runTape===2?"Cassette du combat":B.runTape===3?"Re\xE7u de Radio Sol":null,B.room?"Cl\xE9 n\xB0 12":"Sac de sport",B.ticket?"Pass Velora":null,B.meal?"Re\xE7u du Bluebird":null,B.job==="carry"?"Colis de 45 tours":null].filter(Boolean).join(" \xB7 "),t=zn(),n=typeof i=="boolean"?i:B.z<-48||!!oo[t],r='<div class="regions"><button id="town" aria-pressed="'+!n+'">Miraluz</button><button id="isle" aria-pressed="'+n+'">\xCEle \xB7 '+Ph(B)+"/4</button></div>",s=n?'<canvas id="island" width="968" height="868" aria-label="Santa Velora"></canvas>':'<canvas id="atlas" width="940" height="534" aria-label="Plan de Miraluz"></canvas>';wt(n?"Santa Velora":"Miraluz",r+'<div class="spread">'+s+"<div><small>"+(t?"Prochaine \xE9tape":"Balade libre")+"</small><p><b>"+ss(B,t)+'</b></p><div id="places"></div><p class="muted">Choisis une adresse pour d\xE9placer le rep\xE8re.</p></div></div><p>'+e+"<br>"+ms(B.money)+" \xB7 "+Ea(B.mins)+"</p>"+(B.choice!==-1?'<p class="muted">'+(B.call?"Tu as appel\xE9 la maison. ":mf[B.choice])+"</p>":""),[["Reprendre",Ke]],"plan",Ke,"Carnet de Jayley"),Se("town").onclick=()=>Cr(!1),Se("isle").onclick=()=>Cr(!0);for(let[a,l]of Object.entries(Dt).filter(([c,u])=>n?u.bit||c==="station":!u.bit).sort(([c],[u])=>+(u===t)-+(c===t))){let c=document.createElement("button");c.className="line"+(t===a?" current":""),c.innerHTML="<b>"+l.icon+"</b>"+l.name+"<span>"+Math.round(_t(B,l))+" m</span>",c.onclick=()=>Rn(a),Se("places").append(c)}if(n)return pm(Se("island"),B,t,Ae.seat?ca(B,wn(B,t)):er,Rn,()=>Cr(!1));let o=Cc(Se("atlas"),B,zn(),Ae.seat?ca(B,wn(B,zn())):er,"map",Mn,$e,Ae);Se("atlas").onclick=a=>{let l=Se("atlas").getBoundingClientRect(),c=o.screen((a.clientX-l.left)/l.width,(a.clientY-l.top)/l.height),u=Object.keys(Dt).sort((h,f)=>_t(Dt[h],c)-_t(Dt[f],c))[0];_t(Dt[u],c)<7&&Rn(u)}}Se("map").onclick=Se("journal").onclick=Cr;var ba=()=>B.home?.66:1.75;function Bc(){if(Ae.seat||Ae.door||Ae.approach)return null;let i=zn(),e=wn(B,i);if(e&&_t(B,e)<ba())return i;if(B.runTape===1||B.runTape===2)return null;if(Wt==="3D"&&!B.home){for(let t of Object.keys(so))if(_t(B,Dt[t])<ba())return t}if(!B.home&&!Qi)for(let[t,n]of Object.entries(Dt)){if(t==="pier"&&B.runTape===3&&_t(B,n)<ba())return t;if(!(_t(B,n)>=ba()||B.runTape===3&&["market","gym","radio"].includes(t))&&!(t==="motel"&&B.room||t==="phone"&&(!B.room||B.call)||t==="vinyl"&&(!B.call||B.job!=="none")||t==="diner"&&B.meal||t==="pier"&&B.view))return t}return null}function A0(){ps(ds?"Gaz pour avancer \xB7 Maintiens Frein pour reculer":"ZQSD ou fl\xE8ches \xB7 Espace pour d\xE9raper \xB7 V pour la vue \xB7 F pour sortir",4600)}function eM(){Gm(Ae,B)?(Ke(),Di(),Ut(),ai(),ps("Voiture replac\xE9e \xE0 l\u2019arr\xEAt.")):Bn("Aucun emplacement libre.")}function zf(){if(B.inside)return kf();if(!cn||!Se("modal").hidden||B.home||Ae.door||$e.airborne||$e.windup||$e.vault)return;if(Ae.seat){So(),Tf(B,Ae),ai();return}if(Ae.approach){Li();return}Di();let i=km(B,Ae);if(!i)return Bn("Rapproche-toi d\u2019une voiture gar\xE9e.");Ae.approach=i.point,Zt=i.path,zt=!0,Se("tip").hidden=!0,ai()}function w0(){Ae.seat&&Wt==="3D"&&(Ae.view=1-Ae.view,Ae.hold=Ae.orbit=0,Ut(),Bn(Ae.view?"Vue capot":"Vue ext\xE9rieure"))}Se("car").onclick=Se("outCar").onclick=zf;Se("viewCar").onclick=w0;for(let i of document.querySelectorAll("[data-pad]")){let e=i.dataset.pad;i.oncontextmenu=n=>n.preventDefault(),i.onpointerdown=n=>{!cn||!Ae.seat||!Se("modal").hidden||Ae.door||Ae.leaving||(n.preventDefault(),i.setPointerCapture(n.pointerId),Sa[e]=n.pointerId,i.classList.add("down"))};let t=n=>{Sa[e]===n.pointerId&&(delete Sa[e],i.classList.remove("down"))};i.onpointerup=i.onpointercancel=i.onlostpointercapture=t}function tM(){if(Ae.events.length){for(let i of Ae.events.splice(0))i==="start"&&(fs=-10,er=[],A0()),i==="out"&&(er=[],$e=wi(B),Se("tip").hidden=!0,So()),i==="shut"&&(jn.door(),Ut(),fs=-10),i==="blocked"&&Bn("Porti\xE8res bloqu\xE9es. Avance un peu."),i==="edge"&&Bn("Fin de la route \xB7 Maintiens le frein pour reculer.");ai()}}function E0(){return Wt!=="3D"||B.home||B.inside||zt||Ae.approach||Ae.seat||Ae.door||$e.airborne||$e.windup||$e.vault?null:Jf(Ii.city.walkers,B)}function R0(){let i=E0();if(!i||!cn||!Se("modal").hidden)return;let{name:e,id:t,text:n}=qc(i,B);B.met=(B.met||0)|1<<i.index,B.angle=Math.atan2(i.g.position.x-B.x,i.z-B.z),Ut();let r=[["Rep\xE9rer \xB7 "+Dt[t].name,()=>Rn(t)]],s=rs(B);s&&s!==t&&r.push(["Revenir \xE0 la mission",()=>Rn(s)]),r.push(["Merci",Ke]),wt(e,"<p>"+n+"</p>",r,"",Ke,"Dans la rue")}Se("talk").onclick=R0;function ai(){let i=E0();Se("talk").hidden=!i,i&&vt("talk","Parler \xB7 "+qc(i,B).name);let e=zn(),t=wn(B,e),n=Bc(),r=Ae.fleet[Ae.seat];if(Se("hud").classList.toggle("riding",!!r),Se("wheelHUD").hidden=!r,Se("car").hidden=B.home,Se("car").disabled=!!($e.airborne||$e.windup||Ae.door),vt("carText",Ae.approach?"Annuler":"Conduire"),r){vt("where",hf(B.x,B.z)),vt("clock",Ea(B.mins)),vt("cash",ms(B.money));let l=t&&_t(B,t)<(e==="market"?26:t.bit?18:11.2);vt("objective",l?"Descends de voiture":t?ss(B,e):"Balade libre"),vt("distance",t?t.name+" \xB7 "+Math.round(_t(B,t))+" m":Math.round(Ae.trip)+" m parcourus"),vt("kmh",String(Nm(r))),vt("model",Mf(r)),vt("gear",r.gear<0?"R":String(r.gear)),Se("rpm").style.setProperty("--rest",Math.round(100-lt(r.rev/55,0,100))+"%"),Se("outCar").disabled=!!(Ae.door||Ae.leaving),vt("outCar",Ae.leaving?"Arr\xEAt\u2026":"Sortir"),Se("viewCar").hidden=Wt!=="3D",Se("map").hidden=!1;return}vt("where",B.home?"Lake Aldercrest":hf(B.x,B.z)),vt("clock",Ea(B.mins)),vt("cash",ms(B.money)),vt("objective",ss(B,e)),vt("distance",t?(B.home?"":t.name+" \xB7 ")+Math.round(_t(B,t))+" m":"Miraluz");let s=B.inside;Se("outside").hidden=!s;let o=zt?"Arr\xEAter":n?n==="motel"&&B.job==="carry"?"Livrer le colis":wn(B,n).act:t?"Y aller":"Choisir un lieu";s?(vt("where",Dt[s.store].name),vt("objective",s.store==="motel"&&B.room?B.job==="carry"?"Livrer le colis":"R\xE9ception":so[s.store]),vt("distance","Comptoir \xB7 "+Math.round(_t(s,Qr))+" m"),o=zt?"Arr\xEAter":_t(s,Qr)<.9?"Voir "+Kf[s.store]:"Y aller"):!zt&&n==="pier"&&B.runTape===3?o="Voir Tom\xE1s":!zt&&n==="station"&&B.film===1?o="Voir le chauffeur":Wt==="3D"&&n&&Object.hasOwn(so,n)&&!zt&&(o="Entrer"),Se("act").dataset.label!==o&&(Se("act").dataset.label=o,Se("act").innerHTML=(!n&&!zt?wa("flag"):"")+o),Se("map").hidden=B.home,Se("sprint").hidden=B.home,Se("leap").hidden=B.home;let a=!!($e.airborne||$e.windup||$e.vault||Ae.door);if(s)for(let l of["car","map","sprint","leap"])Se(l).hidden=!0;if(Ae.approach&&(vt("objective","Rejoins la voiture"),vt("distance",Mf(Ae.fleet[Ae.approach.id])+" \xB7 "+Math.round(_t(B,Ae.approach))+" m")),Se("act").disabled=a,!B.home){let l=!!($e.vault||!a&&vf(B)),c=l?"Franchir":"Sauter";vt("leapText",c),Se("leap").classList.toggle("ready",l),Se("leap").title=c+" (Espace)",Se("leap").disabled=a||$e.cooldown>0}}function C0(){B.inside||Ae?.seat||Ae?.door||!cn||!Se("modal").hidden||B.home||$e.airborne||$e.windup||$e.cooldown>0||(Ut(),Pm($e,B)&&(Ae.approach=null,zt=!1,Zt=[],xi=null,ai()))}Se("leap").onclick=C0;function Vf(){if(Ae?.seat||Ae?.door||!cn||!Se("modal").hidden||$e.airborne||$e.windup||$e.vault)return;if(zt){Li();return}if(B.inside){let t=B.inside;if(_t(t,Qr)<.9)return Ff(t.store);Zt=Math.abs(t.x)>=2.57?[{x:0,z:t.z},Qr]:[Qr],zt=!0;return}let i=Bc(),e=wn(B,zn());if(i)return Ff(i);if(!e)return Cr();Zt=is(B,e,B.home),zt=Zt.length>0,zt||Bn("Rapproche-toi de la rue pour relancer le guidage."),ai()}Se("act").onclick=Vf;Se("sprint").onclick=()=>{bo=!bo,Se("sprint").setAttribute("aria-pressed",bo),Bn(bo?"Course activ\xE9e":"Marche")};var Fn=null,Mo=null,ya=[0,0];function Nf(i,e){let t=Math.max(1,Math.hypot(i,e)/40);Dc=[i/t/40,e/t/40],Se("joy").firstElementChild.style.transform="translate("+i/t+"px,"+e/t+"px)"}function nM(i){if(!cn||!Se("modal").hidden)return;let e=i.currentTarget===Se("joy");if(i.type==="pointerdown"){if(i.button!==0)return;if(i.currentTarget.setPointerCapture(i.pointerId),Ae.seat){Fn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0};return}if(e||i.pointerType==="touch"&&i.clientX<innerWidth*.42&&!B.home&&Mo===null){let t=Se("joy").getBoundingClientRect();ya=e?[t.left+t.width/2,t.top+t.height/2]:[i.clientX,i.clientY],Mo=i.pointerId,e&&Nf(i.clientX-ya[0],i.clientY-ya[1])}else Fn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0}}else if(i.type==="pointermove"){if(i.pointerId===Mo){Nf(i.clientX-ya[0],i.clientY-ya[1]);return}if(!Fn||Fn.id!==i.pointerId)return;let t=i.clientX-Fn.x,n=i.clientY-Fn.y;if(Fn.x=i.clientX,Fn.y=i.clientY,Fn.d+=Math.abs(t)+Math.abs(n),B.inside||B.home||Wt==="plan")return;if(Ae.seat){Ae.orbit=lt(Ae.orbit-t*.0061,-Math.PI,Math.PI),Ae.hold=1.5;return}xi=null,B.yaw-=t*.0061,Ii.look(n*.004)}else{if(i.pointerId===Mo&&(Mo=null,Nf(0,0)),!B.inside&&!Ae.seat&&!Ae.door&&Fn?.id===i.pointerId&&i.type==="pointerup"&&Fn.d<8){let t,n=i.clientX/innerWidth,r=i.clientY/innerHeight;if(Wt==="plan"&&Of)t=Of.screen(n,r);else if(B.home){let s=new Yl;s.setFromCamera({x:n*2-1,y:1-r*2},Ii.homeCam),t=s.ray.intersectPlane(new hi(new G(0,1,0),0),new G)}if(t&&!$e.airborne&&!$e.windup&&!$e.vault){let s=wn(B,zn());if(s&&_t(t,s)<ba()*1.42)return Vf();xn(t.x,t.z,B.home)&&(Ae.approach=null,Zt=is(B,{x:t.x,z:t.z},B.home),zt=!!Zt.length)}}Fn?.id===i.pointerId&&(Fn=null)}}for(let i of["scene","alt","joy"])for(let e of["pointerdown","pointermove","pointerup","pointercancel","lostpointercapture"])Se(i).addEventListener(e,nM);Se("scene").onwheel=i=>{!ln&&cn&&Ii&&Se("modal").hidden&&Ii.zoom(Math.sign(i.deltaY)*.42)};function iM(i){let e=i.key.toLowerCase();if(i.repeat||Lc){cn&&(e===" "||e.startsWith("arrow"))&&i.preventDefault();return}if(!Se("modal").hidden){if(e==="escape"&&Nc){Nc();return}if(["e"," "].includes(e)){let t=Se("paper").querySelectorAll("button.choice");t.length===1&&(i.preventDefault(),t[0].click())}return}if(cn){if(ln){if(i.preventDefault(),e==="escape"||e==="p")return zc();g0[e]&&gs(ln,g0[e]);return}if(e==="escape"||e==="p")return i.preventDefault(),Ra();if(e==="t")return i.preventDefault(),R0();if(e==="m"||e==="c")return i.preventDefault(),Cr();if(e==="f"&&!B.home)return i.preventDefault(),zf();if(Ae.seat){if(e==="v")return i.preventDefault(),w0();if(e==="e")return i.preventDefault(),zf();(e===" "||e.startsWith("arrow"))&&i.preventDefault(),Nt[e]=1;return}if(e===" "&&!B.home)return i.preventDefault(),C0();if(e==="e"||e===" ")return i.preventDefault(),Vf();e.startsWith("arrow")&&i.preventDefault(),Nt[e]=1}}window.addEventListener("keydown",iM);window.addEventListener("keyup",i=>{let e=i.key.toLowerCase();delete Nt[e],ln&&e==="k"&&gs(ln,"release")});window.addEventListener("blur",()=>{ln&&Se("modal").hidden&&zc(),So(),cn&&Ut()});window.addEventListener("pagehide",()=>{cn&&Ut()});document.addEventListener("visibilitychange",()=>{document.hidden&&cn&&(Ut(),So(),Se("modal").hidden&&Ra())});var _0=0,Bf=0,v0=0,fs=0,Ma=0;function rM(i){let e=c=>Sa[c]!==void 0;if(Ae.seat||Ae.door){let c=+!!(Nt.a||Nt.q||Nt.arrowleft||e("left"))-+!!(Nt.d||Nt.arrowright||e("right")),u=+!!(Nt.w||Nt.z||Nt.arrowup||e("gas")),h=+!!(Nt.s||Nt.arrowdown||e("brake"));return Af(Ae,B,i,{steer:c,gas:u,brake:h,hand:!!Nt[" "]||e("hand")}),tM(),Math.abs(Ae.fleet[Ae.seat]?.speed||0)}Af(Ae,B,i);let t=(Nt.d||Nt.arrowright||0)-(Nt.a||Nt.q||Nt.arrowleft||0)+Dc[0],n=(Nt.w||Nt.z||Nt.arrowup||0)-(Nt.s||Nt.arrowdown||0)-Dc[1];if(B.inside){let c=B.inside;Math.hypot(t,n)>.14&&(zt=!1,Zt=[]);let u=zt?Zt[0]:null,h=yf($e,c,i,{x:t,z:-n,point:u,final:Zt.length===1});return u&&_t(c,u)<.015&&(Zt.shift(),Zt.length||(zt=!1,lc($e),c.angle=Math.PI,Ut())),h}let r=Wt==="3D"&&!B.home?B.yaw:0,s=t*Math.cos(r)+n*Math.sin(r),o=-n*Math.cos(r)+t*Math.sin(r);Math.hypot(s,o)>.13?(Ae.approach=null,zt=!1,Zt=[],xi=null):s=o=0;let a=zt&&Zt.length?Zt[0]:null;a?(xi=null,!B.home&&Wt==="3D"&&(B.yaw=_n(B.yaw,Math.atan2(a.x-B.x,B.z-a.z),1-Math.exp(-i*3.1)))):xi!==null&&(B.angle=_n(B.angle,xi,1-Math.exp(-i*10)),B.yaw=_n(B.yaw,xi,1-Math.exp(-i*5.5)),Math.abs(_n(B.yaw,xi,1)-B.yaw)<.007&&(xi=null));let l=yf($e,B,i,{x:s,z:o,run:bo||!!Nt.shift,point:a,final:Zt.length===1,cars:Ae.traffic});if(a&&_t(B,a)<1e-5){if(Zt.shift(),Ma=0,!Zt.length){if(zt=!1,lc($e),Ae.approach){let u=Ae.approach;return Ae.approach=null,Vm(B,Ae,u)||Bn("Passage occup\xE9 \xB7 R\xE9essaie dans un instant."),ai(),l}let c=Bc();c&&(jn.tone(785,.14,.08),B.home||(xi=wn(B,c).face??(wn(B,c).x<0?-Math.PI/2:Math.PI/2))),Ut(),ai()}}else a&&l<.001&&i>0?(Ma+=i,Ma>.23&&(Di(),Ma=0,Bn("Chemin bloqu\xE9. Relance le guidage."))):Ma=0;return l}function Gf(i,e){if(B.inside){Se("label").hidden=!0,Ii.draw({...B.inside,step:B.room?0:2},i,Mn,e,Qr,$e,Ae);return}let t=Ae.approach||wn(B,zn()),n;Wt==="3D"?n=Ii.draw(B,i,Mn,e,t,$e,Ae):Of=Cc(Se("alt"),B,Ae.approach?null:zn(),zt?Zt:er,"play",Mn,$e,Ae);let r=t&&n&&n[2]<1&&n[2]>-1&&Math.abs(n[0])<.81&&Math.abs(n[1])<.57&&!B.home&&_t(B,t)>3.7&&_t(B,t)<32;Se("label").hidden=!r,r&&(Se("label").style.left=(1+n[0])*50+"%",Se("label").style.top=(1-n[1])*50+"%",vt("label",(t.short||"Voiture")+" \xB7 "+Math.round(_t(B,t))+" m")),!B.home&&(!i||Mn-Bf>.075)&&(Bf=Mn,Cc(Se("radar"),B,Ae.approach?null:zn(),zt?Zt:er,"radar",Mn,$e,Ae))}function P0(i){if(requestAnimationFrame(P0),!cn||!Se("modal").hidden||document.hidden){Rr=i;return}if(ds&&i-Rr<28)return;let e=Math.min(Ae.seat?.25:1.3,Math.max(0,(i-Rr)/1e3));if(Rr=i,Mn+=e,ln)return K2(e);B.home||(B.mins+=e*.2),ds&&Wt==="3D"&&!B.home&&Uf>.69&&(Pc=Math.max(0,Pc+(e>.049&&e<.5?e:-e*.74)),Pc>2.65&&(Uf*=.82,Pc=0,Fc()));let t=0,n=Math.max(1,Math.ceil(e/.034));for(let r=0;r<n;r++)t+=rM(e/n)/n;if($e.events.length)for(let r of $e.events.splice(0))jn.impact(r,B.home);if(jn.motor(Ae.fleet[Ae.seat]),Ae.seat&&Mn-fs>.28&&(er=ca(B,wn(B,zn())),fs=Mn),!B.inside&&Mn-fs>.65&&!Ae.seat&&!Ae.door&&!zt&&!$e.airborne&&!$e.vault){let r=wn(B,zn());er=r?is(B,r,B.home):[],fs=Mn}Mn-_0>(Ae.seat?.046:.095)&&(ai(),_0=Mn),Mn-v0>2&&(Ut(),v0=Mn);try{Gf(Math.min(.12,e),t)}catch(r){if(Wt==="3D")console.warn("3D interrompue",r),Ta();else throw r}}M0();requestAnimationFrame(P0);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
