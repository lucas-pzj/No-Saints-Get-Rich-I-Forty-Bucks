(()=>{var d0=0,Of=1,p0=2;var bp=1,uh=2,Ni=3,mi=0,dn=1,Wt=2;var sr=0,Ds=1,Br=2,Ff=3,zf=4,m0=5,Dr=100,g0=101,x0=102,Bf=103,kf=104,_0=200,v0=201,y0=202,M0=203,Mu=204,bu=205,b0=206,S0=207,T0=208,A0=209,w0=210,E0=211,R0=212,C0=213,P0=214,L0=0,I0=1,D0=2,el=3,N0=4,U0=5,O0=6,F0=7,Sp=0,z0=1,B0=2,or=0,k0=1,V0=2,H0=3,G0=4,W0=5,X0=6,Vf="attached",q0="detached",Tp=300,Os=301,Fs=302,Su=303,Tu=304,Wl=306,si=1e3,yn=1001,zo=1002,Jt=1003,tl=1004;var Lo=1005;var on=1006,hh=1007;var gi=1008;var ar=1009,Y0=1010,j0=1011,fh=1012,Ap=1013,ir=1014,Ui=1015,Bo=1016,wp=1017,Ep=1018,Or=1020,Z0=1021,Sn=1023,J0=1024,K0=1025,Fr=1026,zs=1027,$0=1028,Rp=1029,Q0=1030,Cp=1031,Pp=1033,zc=33776,Bc=33777,kc=33778,Vc=33779,Hf=35840,Gf=35841,Wf=35842,Xf=35843,Lp=36196,qf=37492,Yf=37496,jf=37808,Zf=37809,Jf=37810,Kf=37811,$f=37812,Qf=37813,ed=37814,td=37815,nd=37816,id=37817,rd=37818,sd=37819,od=37820,ad=37821,Hc=36492,ld=36494,cd=36495,eg=36283,ud=36284,hd=36285,fd=36286,tg=2200,ng=2201,ig=2202,Bs=2300,kr=2301,Gc=2302,Cs=2400,Ps=2401,nl=2402,dh=2500,rg=2501,Ip=0,Xl=1,$o=2,Dp=3e3,zr=3001,sg=3200,og=3201,Np=0,ag=1,Gn="",xt="srgb",$t="srgb-linear",ph="display-p3",ql="display-p3-linear",il="linear",Lt="srgb",rl="rec709",sl="p3";var ls=7680;var dd=519,lg=512,cg=513,ug=514,Up=515,hg=516,fg=517,dg=518,pg=519,Au=35044;var pd="300 es",wu=1035,Oi=2e3,ol=2001,Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],md=1234567,Io=Math.PI/180,ks=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function mh(i,e){return(i%e+e)%e}function mg(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function gg(i,e,t){return i!==e?(t-i)/(e-i):0}function Do(i,e,t){return(1-t)*i+t*e}function xg(i,e,t,n){return Do(i,e,1-Math.exp(-t*n))}function _g(i,e=1){return e-Math.abs(mh(i,e*2)-e)}function vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Mg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bg(i,e){return i+Math.random()*(e-i)}function Sg(i){return i*(.5-Math.random())}function Tg(i){i!==void 0&&(md=i);let e=md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ag(i){return i*Io}function wg(i){return i*ks}function Eu(i){return(i&i-1)===0&&i!==0}function Eg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function al(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rg(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function pi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Op={DEG2RAD:Io,RAD2DEG:ks,generateUUID:ri,clamp:Kt,euclideanModulo:mh,mapLinear:mg,inverseLerp:gg,lerp:Do,damp:xg,pingpong:_g,smoothstep:vg,smootherstep:yg,randInt:Mg,randFloat:bg,randFloatSpread:Sg,seededRandom:Tg,degToRad:Ag,radToDeg:wg,isPowerOfTwo:Eu,ceilPowerOfTwo:Eg,floorPowerOfTwo:al,setQuaternionFromProperEuler:Rg,normalize:bt,denormalize:pi},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=r[0],p=r[3],m=r[6],y=r[1],_=r[4],b=r[7],S=r[2],w=r[5],C=r[8];return s[0]=o*x+a*y+l*S,s[3]=o*p+a*_+l*w,s[6]=o*m+a*b+l*C,s[1]=c*x+u*y+h*S,s[4]=c*p+u*_+h*w,s[7]=c*m+u*b+h*C,s[2]=f*x+d*y+g*S,s[5]=f*p+d*_+g*w,s[8]=f*m+d*b+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new ht;function Fp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cg(){let i=ko("canvas");return i.style.display="block",i}var gd={};function No(i){i in gd||(gd[i]=!0,console.warn(i))}var xd=new ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_d=new ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ba={[$t]:{transfer:il,primaries:rl,toReference:i=>i,fromReference:i=>i},[xt]:{transfer:Lt,primaries:rl,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ql]:{transfer:il,primaries:sl,toReference:i=>i.applyMatrix3(_d),fromReference:i=>i.applyMatrix3(xd)},[ph]:{transfer:Lt,primaries:sl,toReference:i=>i.convertSRGBToLinear().applyMatrix3(_d),fromReference:i=>i.applyMatrix3(xd).convertLinearToSRGB()}},Pg=new Set([$t,ql]),gt={enabled:!0,_workingColorSpace:$t,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Pg.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=ba[e].toReference,r=ba[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return ba[i].primaries},getTransfer:function(i){return i===Gn?il:ba[i].transfer}};function Ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cs,ll=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cs===void 0&&(cs=ko("canvas")),cs.width=e.width,cs.height=e.height;let n=cs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ns(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ns(t[n]/255)*255):t[n]=Ns(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lg=0,cl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ri(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(qc(r[o].image)):s.push(qc(r[o]))}else s=qc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ig=0,an=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,r=yn,s=on,o=gi,a=Sn,l=ar,c=i.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=ri(),this.name="",this.source=new cl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===zr?xt:Gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===xt?zr:Dp}set encoding(e){No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===zr?xt:Gn}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Tp;an.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(d+1)/2,S=(m+1)/2,w=(u+f)/4,C=(h+x)/4,T=(g+p)/4;return _>b&&_>S?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=w/n,s=C/n):b>S?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=w/r,s=T/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=C/s,r=T/s),this.set(n,r,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ru=class extends Fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(No("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===zr?xt:Gn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new an(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new cl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Ru{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ul=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cu=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let p=1-a,m=l*f+c*d+u*g+h*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let S=Math.sqrt(_),w=Math.atan2(S,m*y);p=Math.sin(p*w)/S,a=Math.sin(a*w)/S}let b=a*y;if(l=l*p+f*b,c=c*p+d*b,u=u*p+g*b,h=h*p+x*b,p===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new V,vd=new Zt,Wn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(s,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),Ta.subVectors(this.max,Mo),us.subVectors(e.a,Mo),hs.subVectors(e.b,Mo),fs.subVectors(e.c,Mo),$i.subVectors(hs,us),Qi.subVectors(fs,hs),Rr.subVectors(us,fs);let t=[0,-$i.z,$i.y,0,-Qi.z,Qi.y,0,-Rr.z,Rr.y,$i.z,0,-$i.x,Qi.z,0,-Qi.x,Rr.z,0,-Rr.x,-$i.y,$i.x,0,-Qi.y,Qi.x,0,-Rr.y,Rr.x,0];return!jc(t,us,hs,fs,Ta)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,us,hs,fs,Ta))?!1:(Aa.crossVectors($i,Qi),t=[Aa.x,Aa.y,Aa.z],jc(t,us,hs,fs,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ri=[new V,new V,new V,new V,new V,new V,new V,new V],ei=new V,Sa=new Wn,us=new V,hs=new V,fs=new V,$i=new V,Qi=new V,Rr=new V,Mo=new V,Ta=new V,Aa=new V,Cr=new V;function jc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Cr.fromArray(i,s);let a=r.x*Math.abs(Cr.x)+r.y*Math.abs(Cr.y)+r.z*Math.abs(Cr.z),l=e.dot(Cr),c=t.dot(Cr),u=n.dot(Cr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Dg=new Wn,bo=new V,Zc=new V,Un=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(bo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(Zc)),this.expandByPoint(bo.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ci=new V,Jc=new V,wa=new V,er=new V,Kc=new V,Ea=new V,$c=new V,Vr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jc.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),er.copy(this.origin).sub(Jc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=er.dot(this.direction),l=-er.dot(wa),c=er.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Jc).addScaledVector(wa,f),d}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),r=Ci.dot(Ci)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,r,s){Kc.subVectors(t,e),Ea.subVectors(n,e),$c.crossVectors(Kc,Ea);let o=this.direction.dot($c),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;er.subVectors(this.origin,e);let l=a*this.direction.dot(Ea.crossVectors(er,Ea));if(l<0)return null;let c=a*this.direction.dot(Kc.cross(er));if(c<0||l+c>o)return null;let u=-a*er.dot($c);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,p)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ds.setFromMatrixColumn(e,0).length(),s=1/ds.setFromMatrixColumn(e,1).length(),o=1/ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ng,e,Ug)}lookAt(e,t,n){let r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),tr.crossVectors(n,Dn),tr.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),tr.crossVectors(n,Dn)),tr.normalize(),Ra.crossVectors(Dn,tr),r[0]=tr.x,r[4]=Ra.x,r[8]=Dn.x,r[1]=tr.y,r[5]=Ra.y,r[9]=Dn.y,r[2]=tr.z,r[6]=Ra.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],_=n[7],b=n[11],S=n[15],w=r[0],C=r[4],T=r[8],v=r[12],M=r[1],L=r[5],F=r[9],z=r[13],N=r[2],O=r[6],U=r[10],P=r[14],B=r[3],H=r[7],G=r[11],k=r[15];return s[0]=o*w+a*M+l*N+c*B,s[4]=o*C+a*L+l*O+c*H,s[8]=o*T+a*F+l*U+c*G,s[12]=o*v+a*z+l*P+c*k,s[1]=u*w+h*M+f*N+d*B,s[5]=u*C+h*L+f*O+d*H,s[9]=u*T+h*F+f*U+d*G,s[13]=u*v+h*z+f*P+d*k,s[2]=g*w+x*M+p*N+m*B,s[6]=g*C+x*L+p*O+m*H,s[10]=g*T+x*F+p*U+m*G,s[14]=g*v+x*z+p*P+m*k,s[3]=y*w+_*M+b*N+S*B,s[7]=y*C+_*L+b*O+S*H,s[11]=y*T+_*F+b*U+S*G,s[15]=y*v+_*z+b*P+S*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*d-n*l*d)+x*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+p*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+m*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],y=h*p*c-x*f*c+x*l*d-a*p*d-h*l*m+a*f*m,_=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,b=u*x*c-g*h*c+g*a*d-o*x*d-u*a*m+o*h*m,S=g*h*l-u*x*l-g*a*f+o*x*f+u*a*p-o*h*p,w=t*y+n*_+r*b+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=y*C,e[1]=(x*f*s-h*p*s-x*r*d+n*p*d+h*r*m-n*f*m)*C,e[2]=(a*p*s-x*l*s+x*r*c-n*p*c-a*r*m+n*l*m)*C,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*d-n*l*d)*C,e[4]=_*C,e[5]=(u*p*s-g*f*s+g*r*d-t*p*d-u*r*m+t*f*m)*C,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*C,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*C,e[8]=b*C,e[9]=(g*h*s-u*x*s-g*n*d+t*x*d+u*n*m-t*h*m)*C,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*m+t*a*m)*C,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*C,e[12]=S*C,e[13]=(u*x*r-g*h*r+g*n*f-t*x*f-u*n*p+t*h*p)*C,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*p-t*a*p)*C,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,x=o*u,p=o*h,m=a*h,y=l*c,_=l*u,b=l*h,S=n.x,w=n.y,C=n.z;return r[0]=(1-(x+m))*S,r[1]=(d+b)*S,r[2]=(g-_)*S,r[3]=0,r[4]=(d-b)*w,r[5]=(1-(f+m))*w,r[6]=(p+y)*w,r[7]=0,r[8]=(g+_)*C,r[9]=(p-y)*C,r[10]=(1-(f+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ds.set(r[0],r[1],r[2]).length(),o=ds.set(r[4],r[5],r[6]).length(),a=ds.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ti.copy(this);let c=1/s,u=1/o,h=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Oi){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,g;if(a===Oi)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ol)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Oi){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*c,d=(n+r)*u,g,x;if(a===Oi)g=(o+s)*h,x=-2*h;else if(a===ol)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ds=new V,ti=new Ze,Ng=new V(0,0,0),Ug=new V(1,1,1),tr=new V,Ra=new V,Dn=new V,yd=new Ze,Md=new Zt,lr=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lr.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Og=0,bd=new V,ps=new Zt,Pi=new Ze,Ca=new V,So=new V,Fg=new V,zg=new Zt,Sd=new V(1,0,0),Td=new V(0,1,0),Ad=new V(0,0,1),Bg={type:"added"},kg={type:"removed"},Nt=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new lr,n=new Zt,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ze},normalMatrix:{value:new ht}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(Td,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(Td,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(So,Ca,this.up):Pi.lookAt(Ca,So,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),ps.setFromRotationMatrix(Pi),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Bg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,zg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Nt.DEFAULT_UP=new V(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new V,Li=new V,Qc=new V,Ii=new V,ms=new V,gs=new V,wd=new V,eu=new V,tu=new V,nu=new V,Pa=!1,Ur=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ni.subVectors(e,t),r.cross(ni);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ni.subVectors(r,t),Li.subVectors(n,t),Qc.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Li),l=ni.dot(Qc),c=Li.dot(Li),u=Li.dot(Qc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getUV(e,t,n,r,s,o,a,l){return Pa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Pa=!0),this.getInterpolation(e,t,n,r,s,o,a,l)}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static isFrontFacing(e,t,n,r){return ni.subVectors(n,t),Li.subVectors(e,t),ni.cross(Li).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ni.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return Pa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Pa=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ms.subVectors(r,n),gs.subVectors(s,n),eu.subVectors(e,n);let l=ms.dot(eu),c=gs.dot(eu);if(l<=0&&c<=0)return t.copy(n);tu.subVectors(e,r);let u=ms.dot(tu),h=gs.dot(tu);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ms,o);nu.subVectors(e,s);let d=ms.dot(nu),g=gs.dot(nu);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(gs,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return wd.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(wd,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},La={h:0,s:0,l:0};function iu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=gt.workingColorSpace){if(e=mh(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=iu(o,s,e+1/3),this.g=iu(o,s,e),this.b=iu(o,s,e-1/3)}return gt.toWorkingColorSpace(this,r),this}setStyle(e,t=xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=zp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}copyLinearToSRGB(e){return this.r=Xc(e.r),this.g=Xc(e.g),this.b=Xc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return gt.fromWorkingColorSpace(fn.copy(this),e),Math.round(Kt(fn.r*255,0,255))*65536+Math.round(Kt(fn.g*255,0,255))*256+Math.round(Kt(fn.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(fn.copy(this),t);let n=fn.r,r=fn.g,s=fn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=xt){gt.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,r=fn.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(La);let n=Do(nr.h,La.h,t),r=Do(nr.s,La.s,t),s=Do(nr.l,La.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new He;He.NAMES=zp;var Vg=0,Tn=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Ds,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=bu,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mu&&(n.blendSrc=this.blendSrc),this.blendDst!==bu&&(n.blendDst=this.blendDst),this.blendEquation!==Dr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==el&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new V,Ia=new Le,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Au,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Au&&(e.usage=this.usage),e}};var hl=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fl=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Hg=0,Hn=new Ze,ru=new Nt,xs=new V,Nn=new Wn,To=new Wn,rn=new V,Mt=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fp(e)?fl:hl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return ru.lookAt(e),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ke(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];To.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Nn.min,To.min),Nn.expandByPoint(rn),rn.addVectors(Nn.max,To.max),Nn.expandByPoint(rn)):(Nn.expandByPoint(To.min),Nn.expandByPoint(To.max))}Nn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(rn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)rn.fromBufferAttribute(a,c),l&&(xs.fromBufferAttribute(e,c),rn.add(xs)),r=Math.max(r,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let M=0;M<a;M++)c[M]=new V,u[M]=new V;let h=new V,f=new V,d=new V,g=new Le,x=new Le,p=new Le,m=new V,y=new V;function _(M,L,F){h.fromArray(r,M*3),f.fromArray(r,L*3),d.fromArray(r,F*3),g.fromArray(o,M*2),x.fromArray(o,L*2),p.fromArray(o,F*2),f.sub(h),d.sub(h),x.sub(g),p.sub(g);let z=1/(x.x*p.y-p.x*x.y);isFinite(z)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-x.y).multiplyScalar(z),y.copy(d).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(z),c[M].add(m),c[L].add(m),c[F].add(m),u[M].add(y),u[L].add(y),u[F].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let M=0,L=b.length;M<L;++M){let F=b[M],z=F.start,N=F.count;for(let O=z,U=z+N;O<U;O+=3)_(n[O+0],n[O+1],n[O+2])}let S=new V,w=new V,C=new V,T=new V;function v(M){C.fromArray(s,M*3),T.copy(C);let L=c[M];S.copy(L),S.sub(C.multiplyScalar(C.dot(L))).normalize(),w.crossVectors(T,L);let z=w.dot(u[M])<0?-1:1;l[M*4]=S.x,l[M*4+1]=S.y,l[M*4+2]=S.z,l[M*4+3]=z}for(let M=0,L=b.length;M<L;++M){let F=b[M],z=F.start,N=F.count;for(let O=z,U=z+N;O<U;O+=3)v(n[O+0]),v(n[O+1]),v(n[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Bt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new Ze,Pr=new Vr,Da=new Un,Rd=new V,_s=new V,vs=new V,ys=new V,su=new V,Na=new V,Ua=new Le,Oa=new Le,Fa=new Le,Cd=new V,Pd=new V,Ld=new V,za=new V,Ba=new V,st=class extends Nt{constructor(e=new Mt,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Na.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(su.fromBufferAttribute(h,e),o?Na.addScaledVector(su,u):Na.addScaledVector(su.sub(t),u))}t.add(Na)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Pr.copy(e.ray).recast(e.near),!(Da.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Da,Rd)===null||Pr.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Ed.copy(s).invert(),Pr.copy(e.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&Pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,S=_;b<S;b+=3){let w=a.getX(b),C=a.getX(b+1),T=a.getX(b+2);r=ka(this,m,e,n,c,u,h,w,C,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),_=a.getX(p+1),b=a.getX(p+2);r=ka(this,o,e,n,c,u,h,y,_,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,S=_;b<S;b+=3){let w=b,C=b+1,T=b+2;r=ka(this,m,e,n,c,u,h,w,C,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=p,_=p+1,b=p+2;r=ka(this,o,e,n,c,u,h,y,_,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Gg(i,e,t,n,r,s,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===mi,a),l===null)return null;Ba.copy(a),Ba.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ba);return c<t.near||c>t.far?null:{distance:c,point:Ba.clone(),object:i}}function ka(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,_s),i.getVertexPosition(l,vs),i.getVertexPosition(c,ys);let u=Gg(i,e,t,n,_s,vs,ys,za);if(u){r&&(Ua.fromBufferAttribute(r,a),Oa.fromBufferAttribute(r,l),Fa.fromBufferAttribute(r,c),u.uv=Ur.getInterpolation(za,_s,vs,ys,Ua,Oa,Fa,new Le)),s&&(Ua.fromBufferAttribute(s,a),Oa.fromBufferAttribute(s,l),Fa.fromBufferAttribute(s,c),u.uv1=Ur.getInterpolation(za,_s,vs,ys,Ua,Oa,Fa,new Le),u.uv2=u.uv1),o&&(Cd.fromBufferAttribute(o,a),Pd.fromBufferAttribute(o,l),Ld.fromBufferAttribute(o,c),u.normal=Ur.getInterpolation(za,_s,vs,ys,Cd,Pd,Ld,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new V,materialIndex:0};Ur.getNormal(_s,vs,ys,h.normal),u.face=h}return u}var kt=class i extends Mt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function g(x,p,m,y,_,b,S,w,C,T,v){let M=b/C,L=S/T,F=b/2,z=S/2,N=w/2,O=C+1,U=T+1,P=0,B=0,H=new V;for(let G=0;G<U;G++){let k=G*L-z;for(let K=0;K<O;K++){let W=K*M-F;H[x]=W*y,H[p]=k*_,H[m]=N,c.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[m]=w>0?1:-1,u.push(H.x,H.y,H.z),h.push(K/C),h.push(1-G/T),P+=1}}for(let G=0;G<T;G++)for(let k=0;k<C;k++){let K=f+k+O*G,W=f+k+O*(G+1),$=f+(k+1)+O*(G+1),q=f+(k+1)+O*G;l.push(K,W,q),l.push(W,$,q),B+=6}a.addGroup(d,B,v),d+=B,f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let r in n)e[r]=n[r]}return e}function Wg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bp(i){return i.getRenderTarget()===null?i.outputColorSpace:gt.workingColorSpace}var Xg={clone:Vs,merge:vn},qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qg,this.fragmentShader=Yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=Wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},dl=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gt=class extends dl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,bs=1,Pu=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gt(Ms,bs,e,t);r.layers=this.layers,this.add(r);let s=new Gt(Ms,bs,e,t);s.layers=this.layers,this.add(s);let o=new Gt(Ms,bs,e,t);o.layers=this.layers,this.add(o);let a=new Gt(Ms,bs,e,t);a.layers=this.layers,this.add(a);let l=new Gt(Ms,bs,e,t);l.layers=this.layers,this.add(l);let c=new Gt(Ms,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ol)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pl=class extends an{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Os,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lu=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(No("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===zr?xt:Gn),this.texture=new pl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new kt(5,5,5),s=new On({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:sr});s.uniforms.tEquirect.value=t;let o=new st(r,s),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=on),new Pu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ou=new V,jg=new V,Zg=new ht,ii=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ou.subVectors(n,t).cross(jg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ou),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zg.getNormalMatrix(e),r=this.coplanarPoint(ou).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lr=new Un,Va=new V,Ho=class{constructor(e=new ii,t=new ii,n=new ii,r=new ii,s=new ii,o=new ii){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],x=r[10],p=r[11],m=r[12],y=r[13],_=r[14],b=r[15];if(n[0].setComponents(l-s,f-c,p-d,b-m).normalize(),n[1].setComponents(l+s,f+c,p+d,b+m).normalize(),n[2].setComponents(l+o,f+u,p+g,b+y).normalize(),n[3].setComponents(l-o,f-u,p-g,b-y).normalize(),n[4].setComponents(l-a,f-h,p-x,b-_).normalize(),t===Oi)n[5].setComponents(l+a,f+h,p+x,b+_).normalize();else if(t===ol)n[5].setComponents(a,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Va.x=r.normal.x>0?e.max.x:e.min.x,Va.y=r.normal.y>0?e.max.y:e.min.y,Va.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Jg(i,e){let t=e.isWebGL2,n=new WeakMap;function r(c,u){let h=c.array,f=c.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,h,f),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function s(c,u,h){let f=u.array,d=u._updateRange,g=u.updateRanges;if(i.bindBuffer(h,c),d.count===-1&&g.length===0&&i.bufferSubData(h,0,f),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);if(h===void 0)n.set(c,r(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}var Xt=class i extends Mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let y=m*f-o;for(let _=0;_<c;_++){let b=_*h-s;g.push(b,-y,0),x.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,b=y+c*(m+1),S=y+1+c*(m+1),w=y+1+c*m;d.push(_,b,w),d.push(b,S,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t1=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,n1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i1=`#ifdef USE_AOMAP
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
#endif`,r1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,a1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,y1=`#define PI 3.141592653589793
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
} // validated`,M1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b1=`vec3 transformedNormal = objectNormal;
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
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E1="gl_FragColor = linearToOutputTexel( gl_FragColor );",R1=`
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
}`,C1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,k1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G1=`uniform bool receiveShadow;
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
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z1=`PhysicalMaterial material;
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
#endif`,J1=`struct PhysicalMaterial {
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
}`,K1=`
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ix=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ax=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,r_=`#define DISTANCE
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
}`,s_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`uniform float scale;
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
}`,c_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,h_=`uniform vec3 diffuse;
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
}`,f_=`#define LAMBERT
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
}`,d_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,v_=`#define PHONG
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
}`,y_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,b_=`#define TOON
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
}`,S_=`#define TOON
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
}`,T_=`uniform float size;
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
}`,A_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,E_=`uniform vec3 color;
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
}`,R_=`uniform float rotation;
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
}`,C_=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Kg,alphahash_pars_fragment:$g,alphamap_fragment:Qg,alphamap_pars_fragment:e1,alphatest_fragment:t1,alphatest_pars_fragment:n1,aomap_fragment:i1,aomap_pars_fragment:r1,batching_pars_vertex:s1,batching_vertex:o1,begin_vertex:a1,beginnormal_vertex:l1,bsdfs:c1,iridescence_fragment:u1,bumpmap_pars_fragment:h1,clipping_planes_fragment:f1,clipping_planes_pars_fragment:d1,clipping_planes_pars_vertex:p1,clipping_planes_vertex:m1,color_fragment:g1,color_pars_fragment:x1,color_pars_vertex:_1,color_vertex:v1,common:y1,cube_uv_reflection_fragment:M1,defaultnormal_vertex:b1,displacementmap_pars_vertex:S1,displacementmap_vertex:T1,emissivemap_fragment:A1,emissivemap_pars_fragment:w1,colorspace_fragment:E1,colorspace_pars_fragment:R1,envmap_fragment:C1,envmap_common_pars_fragment:P1,envmap_pars_fragment:L1,envmap_pars_vertex:I1,envmap_physical_pars_fragment:W1,envmap_vertex:D1,fog_vertex:N1,fog_pars_vertex:U1,fog_fragment:O1,fog_pars_fragment:F1,gradientmap_pars_fragment:z1,lightmap_fragment:B1,lightmap_pars_fragment:k1,lights_lambert_fragment:V1,lights_lambert_pars_fragment:H1,lights_pars_begin:G1,lights_toon_fragment:X1,lights_toon_pars_fragment:q1,lights_phong_fragment:Y1,lights_phong_pars_fragment:j1,lights_physical_fragment:Z1,lights_physical_pars_fragment:J1,lights_fragment_begin:K1,lights_fragment_maps:$1,lights_fragment_end:Q1,logdepthbuf_fragment:ex,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:nx,logdepthbuf_vertex:ix,map_fragment:rx,map_pars_fragment:sx,map_particle_fragment:ox,map_particle_pars_fragment:ax,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphcolor_vertex:ux,morphnormal_vertex:hx,morphtarget_pars_vertex:fx,morphtarget_vertex:dx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:_x,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Sx,opaque_fragment:Tx,packing:Ax,premultiplied_alpha_fragment:wx,project_vertex:Ex,dithering_fragment:Rx,dithering_pars_fragment:Cx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Dx,shadowmap_vertex:Nx,shadowmask_pars_fragment:Ux,skinbase_vertex:Ox,skinning_pars_vertex:Fx,skinning_vertex:zx,skinnormal_vertex:Bx,specularmap_fragment:kx,specularmap_pars_fragment:Vx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Gx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:jx,worldpos_vertex:Zx,background_vert:Jx,background_frag:Kx,backgroundCube_vert:$x,backgroundCube_frag:Qx,cube_vert:e_,cube_frag:t_,depth_vert:n_,depth_frag:i_,distanceRGBA_vert:r_,distanceRGBA_frag:s_,equirect_vert:o_,equirect_frag:a_,linedashed_vert:l_,linedashed_frag:c_,meshbasic_vert:u_,meshbasic_frag:h_,meshlambert_vert:f_,meshlambert_frag:d_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:x_,meshphong_vert:__,meshphong_frag:v_,meshphysical_vert:y_,meshphysical_frag:M_,meshtoon_vert:b_,meshtoon_frag:S_,points_vert:T_,points_frag:A_,shadow_vert:w_,shadow_frag:E_,sprite_vert:R_,sprite_frag:C_},Pe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},di={basic:{uniforms:vn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:vn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:vn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:vn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:vn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:vn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:vn([Pe.points,Pe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:vn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:vn([Pe.common,Pe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:vn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:vn([Pe.sprite,Pe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:vn([Pe.common,Pe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:vn([Pe.lights,Pe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};di.physical={uniforms:vn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Ha={r:0,b:0,g:0};function P_(i,e,t,n,r,s,o){let a=new He(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(p,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Wl)?(u===void 0&&(u=new st(new kt(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Vs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=gt.getTransfer(_.colorSpace)!==Lt,(h!==_||f!==_.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new st(new Xt(2,2),new On({name:"BackgroundMaterial",uniforms:Vs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=gt.getTransfer(_.colorSpace)!==Lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,m){p.getRGB(Ha,Bp(i)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:g}}function L_(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=p(null),c=l,u=!1;function h(N,O,U,P,B){let H=!1;if(o){let G=x(P,U,O);c!==G&&(c=G,d(c.object)),H=m(N,P,U,B),H&&y(N,P,U,B)}else{let G=O.wireframe===!0;(c.geometry!==P.id||c.program!==U.id||c.wireframe!==G)&&(c.geometry=P.id,c.program=U.id,c.wireframe=G,H=!0)}B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(H||u)&&(u=!1,T(N,O,U,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function f(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function d(N){return n.isWebGL2?i.bindVertexArray(N):s.bindVertexArrayOES(N)}function g(N){return n.isWebGL2?i.deleteVertexArray(N):s.deleteVertexArrayOES(N)}function x(N,O,U){let P=U.wireframe===!0,B=a[N.id];B===void 0&&(B={},a[N.id]=B);let H=B[O.id];H===void 0&&(H={},B[O.id]=H);let G=H[P];return G===void 0&&(G=p(f()),H[P]=G),G}function p(N){let O=[],U=[],P=[];for(let B=0;B<r;B++)O[B]=0,U[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:P,object:N,attributes:{},index:null}}function m(N,O,U,P){let B=c.attributes,H=O.attributes,G=0,k=U.getAttributes();for(let K in k)if(k[K].location>=0){let $=B[K],q=H[K];if(q===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),$===void 0||$.attribute!==q||q&&$.data!==q.data)return!0;G++}return c.attributesNum!==G||c.index!==P}function y(N,O,U,P){let B={},H=O.attributes,G=0,k=U.getAttributes();for(let K in k)if(k[K].location>=0){let $=H[K];$===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&($=N.instanceColor));let q={};q.attribute=$,$&&$.data&&(q.data=$.data),B[K]=q,G++}c.attributes=B,c.attributesNum=G,c.index=P}function _(){let N=c.newAttributes;for(let O=0,U=N.length;O<U;O++)N[O]=0}function b(N){S(N,0)}function S(N,O){let U=c.newAttributes,P=c.enabledAttributes,B=c.attributeDivisors;U[N]=1,P[N]===0&&(i.enableVertexAttribArray(N),P[N]=1),B[N]!==O&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,O),B[N]=O)}function w(){let N=c.newAttributes,O=c.enabledAttributes;for(let U=0,P=O.length;U<P;U++)O[U]!==N[U]&&(i.disableVertexAttribArray(U),O[U]=0)}function C(N,O,U,P,B,H,G){G===!0?i.vertexAttribIPointer(N,O,U,B,H):i.vertexAttribPointer(N,O,U,P,B,H)}function T(N,O,U,P){if(n.isWebGL2===!1&&(N.isInstancedMesh||P.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let B=P.attributes,H=U.getAttributes(),G=O.defaultAttributeValues;for(let k in H){let K=H[k];if(K.location>=0){let W=B[k];if(W===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(W=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(W=N.instanceColor)),W!==void 0){let $=W.normalized,q=W.itemSize,te=t.get(W);if(te===void 0)continue;let oe=te.buffer,he=te.type,fe=te.bytesPerElement,Ee=n.isWebGL2===!0&&(he===i.INT||he===i.UNSIGNED_INT||W.gpuType===Ap);if(W.isInterleavedBufferAttribute){let Fe=W.data,re=Fe.stride,ve=W.offset;if(Fe.isInstancedInterleavedBuffer){for(let ue=0;ue<K.locationSize;ue++)S(K.location+ue,Fe.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let ue=0;ue<K.locationSize;ue++)b(K.location+ue);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let ue=0;ue<K.locationSize;ue++)C(K.location+ue,q/K.locationSize,he,$,re*fe,(ve+q/K.locationSize*ue)*fe,Ee)}else{if(W.isInstancedBufferAttribute){for(let Fe=0;Fe<K.locationSize;Fe++)S(K.location+Fe,W.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Fe=0;Fe<K.locationSize;Fe++)b(K.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Fe=0;Fe<K.locationSize;Fe++)C(K.location+Fe,q/K.locationSize,he,$,q*fe,q/K.locationSize*Fe*fe,Ee)}}else if(G!==void 0){let $=G[k];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(K.location,$);break;case 3:i.vertexAttrib3fv(K.location,$);break;case 4:i.vertexAttrib4fv(K.location,$);break;default:i.vertexAttrib1fv(K.location,$)}}}}w()}function v(){F();for(let N in a){let O=a[N];for(let U in O){let P=O[U];for(let B in P)g(P[B].object),delete P[B];delete O[U]}delete a[N]}}function M(N){if(a[N.id]===void 0)return;let O=a[N.id];for(let U in O){let P=O[U];for(let B in P)g(P[B].object),delete P[B];delete O[U]}delete a[N.id]}function L(N){for(let O in a){let U=a[O];if(U[N.id]===void 0)continue;let P=U[N.id];for(let B in P)g(P[B].object),delete P[B];delete U[N.id]}}function F(){z(),u=!0,c!==l&&(c=l,d(c.object))}function z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:F,resetDefaultState:z,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:b,disableUnusedAttributes:w}}function I_(i,e,t,n){let r=n.isWebGL2,s;function o(u){s=u}function a(u,h){i.drawArrays(s,u,h),t.update(h,s,1)}function l(u,h,f){if(f===0)return;let d,g;if(r)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](s,u,h,f),t.update(h,s,f)}function c(u,h,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(u[g],h[g]);else{d.multiDrawArraysWEBGL(s,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x];t.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function D_(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,b=o||e.has("OES_texture_float"),S=_&&b,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:S,maxSamples:w}}function N_(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ii,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let y=s?0:n,_=y*4,b=m.clippingState||null;l.value=b,b=u(g,f,_,d);for(let S=0;S!==_;++S)b[S]=t[S];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,b=d;_!==x;++_,b+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function U_(i){let e=new WeakMap;function t(o,a){return a===Su?o.mapping=Os:a===Tu&&(o.mapping=Fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Su||a===Tu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Lu(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var cr=class extends dl{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ls=4,Id=[.125,.215,.35,.446,.526,.582],Nr=20,au=new cr,Dd=new He,lu=null,cu=0,uu=0,Ir=(1+Math.sqrt(5))/2,Ss=1/Ir,Nd=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,Ir,Ss),new V(0,Ir,-Ss),new V(Ss,0,Ir),new V(-Ss,0,Ir),new V(Ir,Ss,0),new V(-Ir,Ss,0)],ml=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lu,cu,uu),e.scissorTest=!1,Ga(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Bo,format:Sn,colorSpace:$t,depthBuffer:!1},r=Ud(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ud(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O_(s)),this._blurMaterial=F_(s,e,t)}return r}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,au)}_sceneToCubeUV(e,t,n,r){let a=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Dd),u.toneMapping=or,u.autoClear=!1;let d=new _t({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new st(new kt,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(Dd),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Ga(r,y*_,m>2?_:0,_,_),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Os||e.mapping===Fs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Od());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Ga(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,au)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nd[(r-1)%Nd.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new st(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Nr-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Nr;p>Nr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Nr}`);let m=[],y=0;for(let C=0;C<Nr;++C){let T=C/x,v=Math.exp(-T*T/2);m.push(v),C===0?y+=v:C<p&&(y+=2*v)}for(let C=0;C<m.length;C++)m[C]=m[C]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let b=this._sizeLods[r],S=3*b*(r>_-Ls?r-_+Ls:0),w=4*(this._cubeSize-b);Ga(t,S,w,3*b,2*b),l.setRenderTarget(t),l.render(h,au)}};function O_(i){let e=[],t=[],n=[],r=i,s=i-Ls+1+Id.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Ls?l=Id[o-i+Ls-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*d),_=new Float32Array(p*g*d),b=new Float32Array(m*g*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,T=w>2?0:-1,v=[C,T,0,C+2/3,T,0,C+2/3,T+1,0,C,T,0,C+2/3,T+1,0,C,T+1,0];y.set(v,x*g*w),_.set(f,p*g*w);let M=[w,w,w,w,w,w];b.set(M,m*g*w)}let S=new Mt;S.setAttribute("position",new Bt(y,x)),S.setAttribute("uv",new Bt(_,p)),S.setAttribute("faceIndex",new Bt(b,m)),e.push(S),r>Ls&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ud(i,e,t){let n=new oi(i,e,t);return n.texture.mapping=Wl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ga(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function F_(i,e,t){let n=new Float32Array(Nr),r=new V(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:gh(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Od(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Fd(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function gh(){return`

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
	`}function z_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Su||l===Tu,u=l===Os||l===Fs;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new ml(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&r(h)){t===null&&(t=new ml(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",s),f.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function B_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function k_(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,b=y.length;_<b;_+=3){let S=y[_+0],w=y[_+1],C=y[_+2];f.push(S,w,w,C,C,S)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,b=y.length/3-1;_<b;_+=3){let S=_+0,w=_+1,C=_+2;f.push(S,w,w,C,C,S)}}else return;let p=new(Fp(f)?fl:hl)(f,1);p.version=x;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function V_(i,e,t,n){let r=n.isWebGL2,s;function o(d){s=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function u(d,g){i.drawElements(s,g,a,d*l),t.update(g,s,1)}function h(d,g,x){if(x===0)return;let p,m;if(r)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](s,g,a,d*l,x),t.update(g,s,x)}function f(d,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(s,g,0,a,d,0,x);let m=0;for(let y=0;y<x;y++)m+=g[y];t.update(m,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function H_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function G_(i,e){return i[0]-e[0]}function W_(i,e){return Math.abs(e[1])-Math.abs(i[1])}function X_(i,e,t){let n={},r=new Float32Array(8),s=new WeakMap,o=new wt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=d!==void 0?d.length:0,x=s.get(u);if(x===void 0||x.count!==g){let N=function(){F.dispose(),s.delete(u),u.removeEventListener("dispose",N)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],C=u.morphAttributes.color||[],T=0;y===!0&&(T=1),_===!0&&(T=2),b===!0&&(T=3);let v=u.attributes.position.count*T,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let L=new Float32Array(v*M*4*g),F=new ul(L,v,M,g);F.type=Ui,F.needsUpdate=!0;let z=T*4;for(let O=0;O<g;O++){let U=S[O],P=w[O],B=C[O],H=v*M*4*O;for(let G=0;G<U.count;G++){let k=G*z;y===!0&&(o.fromBufferAttribute(U,G),L[H+k+0]=o.x,L[H+k+1]=o.y,L[H+k+2]=o.z,L[H+k+3]=0),_===!0&&(o.fromBufferAttribute(P,G),L[H+k+4]=o.x,L[H+k+5]=o.y,L[H+k+6]=o.z,L[H+k+7]=0),b===!0&&(o.fromBufferAttribute(B,G),L[H+k+8]=o.x,L[H+k+9]=o.y,L[H+k+10]=o.z,L[H+k+11]=B.itemSize===4?o.w:1)}}x={count:g,texture:F,size:new Le(v,M)},s.set(u,x),u.addEventListener("dispose",N)}let p=0;for(let y=0;y<f.length;y++)p+=f[y];let m=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",f),h.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[u.id];if(g===void 0||g.length!==d){g=[];for(let _=0;_<d;_++)g[_]=[_,0];n[u.id]=g}for(let _=0;_<d;_++){let b=g[_];b[0]=_,b[1]=f[_]}g.sort(W_);for(let _=0;_<8;_++)_<d&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(G_);let x=u.morphAttributes.position,p=u.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let b=a[_],S=b[0],w=b[1];S!==Number.MAX_SAFE_INTEGER&&w?(x&&u.getAttribute("morphTarget"+_)!==x[S]&&u.setAttribute("morphTarget"+_,x[S]),p&&u.getAttribute("morphNormal"+_)!==p[S]&&u.setAttribute("morphNormal"+_,p[S]),r[_]=w,m+=w):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),p&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),r[_]=0)}let y=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function q_(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var gl=class extends an{constructor(e,t,n,r,s,o,a,l,c,u){if(u=u!==void 0?u:Fr,u!==Fr&&u!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Fr&&(n=ir),n===void 0&&u===zs&&(n=Or),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vp=new an,Hp=new gl(1,1);Hp.compareFunction=Up;var Gp=new ul,Wp=new Cu,Xp=new pl,zd=[],Bd=[],kd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=zd[r];if(s===void 0&&(s=new Float32Array(r),zd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yl(i,e){let t=Bd[e];t===void 0&&(t=new Int32Array(e),Bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Y_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function K_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Hd.set(n),i.uniformMatrix2fv(this.addr,!1,Hd),en(t,n)}}function $_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Vd.set(n),i.uniformMatrix3fv(this.addr,!1,Vd),en(t,n)}}function Q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;kd.set(n),i.uniformMatrix4fv(this.addr,!1,kd),en(t,n)}}function ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function lv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?Hp:Vp;t.setTexture2D(e||s,r)}function cv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Wp,r)}function uv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Xp,r)}function hv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Gp,r)}function fv(i){switch(i){case 5126:return Y_;case 35664:return j_;case 35665:return Z_;case 35666:return J_;case 35674:return K_;case 35675:return $_;case 35676:return Q_;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return rv;case 36294:return sv;case 36295:return ov;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return hv}}function dv(i,e){i.uniform1fv(this.addr,e)}function pv(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function mv(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function gv(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function xv(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _v(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vv(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yv(i,e){i.uniform1iv(this.addr,e)}function Mv(i,e){i.uniform2iv(this.addr,e)}function bv(i,e){i.uniform3iv(this.addr,e)}function Sv(i,e){i.uniform4iv(this.addr,e)}function Tv(i,e){i.uniform1uiv(this.addr,e)}function Av(i,e){i.uniform2uiv(this.addr,e)}function wv(i,e){i.uniform3uiv(this.addr,e)}function Ev(i,e){i.uniform4uiv(this.addr,e)}function Rv(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Vp,s[o])}function Cv(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Wp,s[o])}function Pv(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Xp,s[o])}function Lv(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Gp,s[o])}function Iv(i){switch(i){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return xv;case 35675:return _v;case 35676:return vv;case 5124:case 35670:return yv;case 35667:case 35671:return Mv;case 35668:case 35672:return bv;case 35669:case 35673:return Sv;case 5125:return Tv;case 36294:return Av;case 36295:return wv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Lv}}var Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fv(t.type)}},Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Iv(t.type)}},Nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function Gd(i,e){i.seq.push(e),i.map[e.id]=e}function Dv(i,e,t){let n=i.name,r=n.length;for(hu.lastIndex=0;;){let s=hu.exec(n),o=hu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Gd(t,c===void 0?new Iu(a,i,e):new Du(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Nu(a),Gd(t,h)),t=h}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Dv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Wd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Nv=37297,Uv=0;function Ov(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Fv(i){let e=gt.getPrimaries(gt.workingColorSpace),t=gt.getPrimaries(i),n;switch(e===t?n="":e===sl&&t===rl?n="LinearDisplayP3ToLinearSRGB":e===rl&&t===sl&&(n="LinearSRGBToLinearDisplayP3"),i){case $t:case ql:return[n,"LinearTransferOETF"];case xt:case ph:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Xd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Ov(i.getShaderSource(e),o)}else return r}function zv(i,e){let t=Fv(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Bv(i,e){let t;switch(e){case k0:t="Linear";break;case V0:t="Reinhard";break;case H0:t="OptimizedCineon";break;case G0:t="ACESFilmic";break;case X0:t="AgX";break;case W0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function kv(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Is).join(`
`)}function Vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Is).join(`
`)}function Hv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Is(i){return i!==""}function qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(i){return i.replace(Wv,qv)}var Xv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function qv(i,e){let t=at[e];if(t===void 0){let n=Xv.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uu(t)}var Yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(Yv,jv)}function jv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zd(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Zv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function Jv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Os:case Fs:e="ENVMAP_TYPE_CUBE";break;case Wl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Kv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fs&&(e="ENVMAP_MODE_REFRACTION"),e}function $v(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sp:e="ENVMAP_BLENDING_MULTIPLY";break;case z0:e="ENVMAP_BLENDING_MIX";break;case B0:e="ENVMAP_BLENDING_ADD";break}return e}function Qv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ey(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Zv(t),c=Jv(t),u=Kv(t),h=$v(t),f=Qv(t),d=t.isWebGL2?"":kv(t),g=Vv(t),x=Hv(s),p=r.createProgram(),m,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Is).join(`
`),m.length>0&&(m+=`
`),y=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Is).join(`
`),y.length>0&&(y+=`
`)):(m=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),y=[d,Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?at.tonemapping_pars_fragment:"",t.toneMapping!==or?Bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,zv("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),o=Uu(o),o=qd(o,t),o=Yd(o,t),a=Uu(a),a=qd(a,t),a=Yd(a,t),o=jd(o),a=jd(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=_+m+o,S=_+y+a,w=Wd(r,r.VERTEX_SHADER,b),C=Wd(r,r.FRAGMENT_SHADER,S);r.attachShader(p,w),r.attachShader(p,C),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function T(F){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(p).trim(),N=r.getShaderInfoLog(w).trim(),O=r.getShaderInfoLog(C).trim(),U=!0,P=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,w,C);else{let B=Xd(r,w,"vertex"),H=Xd(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Program Info Log: `+z+`
`+B+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(N===""||O==="")&&(P=!1);P&&(F.diagnostics={runnable:U,programLog:z,vertexShader:{log:N,prefix:m},fragmentShader:{log:O,prefix:y}})}r.deleteShader(w),r.deleteShader(C),v=new Us(r,p),M=Gv(r,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(p,Nv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Uv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=C,this}var ty=0,Ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=ty++,this.code=e,this.usedTimes=0}};function ny(i,e,t,n,r,s,o){let a=new Vo,l=new Ou,c=[],u=r.isWebGL2,h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function p(v,M,L,F,z){let N=F.fog,O=z.geometry,U=v.isMeshStandardMaterial?F.environment:null,P=(v.isMeshStandardMaterial?t:e).get(v.envMap||U),B=P&&P.mapping===Wl?P.image.height:null,H=g[v.type];v.precision!==null&&(d=r.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let G=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,k=G!==void 0?G.length:0,K=0;O.morphAttributes.position!==void 0&&(K=1),O.morphAttributes.normal!==void 0&&(K=2),O.morphAttributes.color!==void 0&&(K=3);let W,$,q,te;if(H){let Ie=di[H];W=Ie.vertexShader,$=Ie.fragmentShader}else W=v.vertexShader,$=v.fragmentShader,l.update(v),q=l.getVertexShaderID(v),te=l.getFragmentShaderID(v);let oe=i.getRenderTarget(),he=z.isInstancedMesh===!0,fe=z.isBatchedMesh===!0,Ee=!!v.map,Fe=!!v.matcap,re=!!P,ve=!!v.aoMap,ue=!!v.lightMap,Q=!!v.bumpMap,se=!!v.normalMap,be=!!v.displacementMap,Se=!!v.emissiveMap,R=!!v.metalnessMap,E=!!v.roughnessMap,ee=v.anisotropy>0,_e=v.clearcoat>0,pe=v.iridescence>0,xe=v.sheen>0,Ne=v.transmission>0,Ce=ee&&!!v.anisotropyMap,Ue=_e&&!!v.clearcoatMap,Be=_e&&!!v.clearcoatNormalMap,Ge=_e&&!!v.clearcoatRoughnessMap,Me=pe&&!!v.iridescenceMap,$e=pe&&!!v.iridescenceThicknessMap,je=xe&&!!v.sheenColorMap,qe=xe&&!!v.sheenRoughnessMap,ke=!!v.specularMap,Oe=!!v.specularColorMap,nt=!!v.specularIntensityMap,I=Ne&&!!v.transmissionMap,J=Ne&&!!v.thicknessMap,Z=!!v.gradientMap,j=!!v.alphaMap,A=v.alphaTest>0,Y=!!v.alphaHash,ne=!!v.extensions,ye=!!O.attributes.uv1,ae=!!O.attributes.uv2,Te=!!O.attributes.uv3,me=or;return v.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(me=i.toneMapping),{isWebGL2:u,shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:$,defines:v.defines,customVertexShaderID:q,customFragmentShaderID:te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:fe,instancing:he,instancingColor:he&&z.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:$t,map:Ee,matcap:Fe,envMap:re,envMapMode:re&&P.mapping,envMapCubeUVHeight:B,aoMap:ve,lightMap:ue,bumpMap:Q,normalMap:se,displacementMap:f&&be,emissiveMap:Se,normalMapObjectSpace:se&&v.normalMapType===ag,normalMapTangentSpace:se&&v.normalMapType===Np,metalnessMap:R,roughnessMap:E,anisotropy:ee,anisotropyMap:Ce,clearcoat:_e,clearcoatMap:Ue,clearcoatNormalMap:Be,clearcoatRoughnessMap:Ge,iridescence:pe,iridescenceMap:Me,iridescenceThicknessMap:$e,sheen:xe,sheenColorMap:je,sheenRoughnessMap:qe,specularMap:ke,specularColorMap:Oe,specularIntensityMap:nt,transmission:Ne,transmissionMap:I,thicknessMap:J,gradientMap:Z,opaque:v.transparent===!1&&v.blending===Ds,alphaMap:j,alphaTest:A,alphaHash:Y,combine:v.combine,mapUv:Ee&&x(v.map.channel),aoMapUv:ve&&x(v.aoMap.channel),lightMapUv:ue&&x(v.lightMap.channel),bumpMapUv:Q&&x(v.bumpMap.channel),normalMapUv:se&&x(v.normalMap.channel),displacementMapUv:be&&x(v.displacementMap.channel),emissiveMapUv:Se&&x(v.emissiveMap.channel),metalnessMapUv:R&&x(v.metalnessMap.channel),roughnessMapUv:E&&x(v.roughnessMap.channel),anisotropyMapUv:Ce&&x(v.anisotropyMap.channel),clearcoatMapUv:Ue&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Be&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:je&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(v.sheenRoughnessMap.channel),specularMapUv:ke&&x(v.specularMap.channel),specularColorMapUv:Oe&&x(v.specularColorMap.channel),specularIntensityMapUv:nt&&x(v.specularIntensityMap.channel),transmissionMapUv:I&&x(v.transmissionMap.channel),thicknessMapUv:J&&x(v.thicknessMap.channel),alphaMapUv:j&&x(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(se||ee),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:ye,vertexUv2s:ae,vertexUv3s:Te,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(Ee||j),fog:!!N,useFog:v.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ee&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===Lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wt,flipSided:v.side===dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ne&&v.extensions.derivatives===!0,extensionFragDepth:ne&&v.extensions.fragDepth===!0,extensionDrawBuffers:ne&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ne&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ne&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(y(M,v),_(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function y(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function _(v,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function b(v){let M=g[v.type],L;if(M){let F=di[M];L=Xg.clone(F.uniforms)}else L=v.uniforms;return L}function S(v,M){let L;for(let F=0,z=c.length;F<z;F++){let N=c[F];if(N.cacheKey===M){L=N,++L.usedTimes;break}}return L===void 0&&(L=new ey(i,M,v,s),c.push(L)),L}function w(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),v.destroy()}}function C(v){l.remove(v)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:b,acquireProgram:S,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:T}}function iy(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function ry(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,g,x,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function a(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||ry),n.length>1&&n.sort(f||Jd),r.length>1&&r.sort(f||Jd)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function sy(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Kd,i.set(n,[o])):r>=s.length?(o=new Kd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function oy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new He};break;case"SpotLight":t={position:new V,direction:new V,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function ay(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ly=0;function cy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function uy(i,e){let t=new oy,n=ay(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new V);let s=new V,o=new Ze,a=new Ze;function l(u,h){let f=0,d=0,g=0;for(let F=0;F<9;F++)r.probe[F].set(0,0,0);let x=0,p=0,m=0,y=0,_=0,b=0,S=0,w=0,C=0,T=0,v=0;u.sort(cy);let M=h===!0?Math.PI:1;for(let F=0,z=u.length;F<z;F++){let N=u[F],O=N.color,U=N.intensity,P=N.distance,B=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=O.r*U*M,d+=O.g*U*M,g+=O.b*U*M;else if(N.isLightProbe){for(let H=0;H<9;H++)r.probe[H].addScaledVector(N.sh.coefficients[H],U);v++}else if(N.isDirectionalLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity*M),N.castShadow){let G=N.shadow,k=n.get(N);k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,r.directionalShadow[x]=k,r.directionalShadowMap[x]=B,r.directionalShadowMatrix[x]=N.shadow.matrix,b++}r.directional[x]=H,x++}else if(N.isSpotLight){let H=t.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(O).multiplyScalar(U*M),H.distance=P,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,r.spot[m]=H;let G=N.shadow;if(N.map&&(r.spotLightMap[C]=N.map,C++,G.updateMatrices(N),N.castShadow&&T++),r.spotLightMatrix[m]=G.matrix,N.castShadow){let k=n.get(N);k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,r.spotShadow[m]=k,r.spotShadowMap[m]=B,w++}m++}else if(N.isRectAreaLight){let H=t.get(N);H.color.copy(O).multiplyScalar(U),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),r.rectArea[y]=H,y++}else if(N.isPointLight){let H=t.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity*M),H.distance=N.distance,H.decay=N.decay,N.castShadow){let G=N.shadow,k=n.get(N);k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,r.pointShadow[p]=k,r.pointShadowMap[p]=B,r.pointShadowMatrix[p]=N.shadow.matrix,S++}r.point[p]=H,p++}else if(N.isHemisphereLight){let H=t.get(N);H.skyColor.copy(N.color).multiplyScalar(U*M),H.groundColor.copy(N.groundColor).multiplyScalar(U*M),r.hemi[_]=H,_++}}y>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=d,r.ambient[2]=g;let L=r.hash;(L.directionalLength!==x||L.pointLength!==p||L.spotLength!==m||L.rectAreaLength!==y||L.hemiLength!==_||L.numDirectionalShadows!==b||L.numPointShadows!==S||L.numSpotShadows!==w||L.numSpotMaps!==C||L.numLightProbes!==v)&&(r.directional.length=x,r.spot.length=m,r.rectArea.length=y,r.point.length=p,r.hemi.length=_,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=S,r.pointShadowMap.length=S,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=S,r.spotLightMatrix.length=w+C-T,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=T,r.numLightProbes=v,L.directionalLength=x,L.pointLength=p,L.spotLength=m,L.rectAreaLength=y,L.hemiLength=_,L.numDirectionalShadows=b,L.numPointShadows=S,L.numSpotShadows=w,L.numSpotMaps=C,L.numLightProbes=v,r.version=ly++)}function c(u,h){let f=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let y=0,_=u.length;y<_;y++){let b=u[y];if(b.isDirectionalLight){let S=r.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(b.isSpotLight){let S=r.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let S=r.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),o.copy(b.matrixWorld),o.premultiply(m),a.extractRotation(o),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let S=r.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let S=r.hemi[p];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:r}}function $d(i,e){let t=new uy(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(h){n.push(h)}function a(h){r.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function hy(i,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),l;return a===void 0?(l=new $d(i,e),t.set(s,[l])):o>=a.length?(l=new $d(i,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:n,dispose:r}}var zu=class extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bu=class extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
}`;function py(i,e,t){let n=new Ho,r=new Le,s=new Le,o=new wt,a=new zu({depthPacking:og}),l=new Bu,c={},u=t.maxTextureSize,h={[mi]:dn,[dn]:mi,[Wt]:Wt},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:fy,fragmentShader:dy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new st(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bp;let m=this.type;this.render=function(w,C,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let v=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(sr),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=m!==Ni&&this.type===Ni,N=m===Ni&&this.type!==Ni;for(let O=0,U=w.length;O<U;O++){let P=w[O],B=P.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let H=B.getFrameExtents();if(r.multiply(H),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/H.x),r.x=s.x*H.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/H.y),r.y=s.y*H.y,B.mapSize.y=s.y)),B.map===null||z===!0||N===!0){let k=this.type!==Ni?{minFilter:Jt,magFilter:Jt}:{};B.map!==null&&B.map.dispose(),B.map=new oi(r.x,r.y,k),B.map.texture.name=P.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let G=B.getViewportCount();for(let k=0;k<G;k++){let K=B.getViewport(k);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),F.viewport(o),B.updateMatrices(P,k),n=B.getFrustum(),b(C,T,B.camera,P,this.type)}B.isPointLightShadow!==!0&&this.type===Ni&&y(B,T),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(v,M,L)};function y(w,C){let T=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new oi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,T,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,T,d,x,null)}function _(w,C,T,v){let M=null,L=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=T.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let F=M.uuid,z=C.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let O=N[z];O===void 0&&(O=M.clone(),N[z]=O,C.addEventListener("dispose",S)),M=O}if(M.visible=C.visible,M.wireframe=C.wireframe,v===Ni?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=T}return M}function b(w,C,T,v,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let z=e.update(w),N=w.material;if(Array.isArray(N)){let O=z.groups;for(let U=0,P=O.length;U<P;U++){let B=O[U],H=N[B.materialIndex];if(H&&H.visible){let G=_(w,H,v,M);w.onBeforeShadow(i,w,C,T,z,G,B),i.renderBufferDirect(T,null,z,G,w,B),w.onAfterShadow(i,w,C,T,z,G,B)}}}else if(N.visible){let O=_(w,N,v,M);w.onBeforeShadow(i,w,C,T,z,O,null),i.renderBufferDirect(T,null,z,O,w,null),w.onAfterShadow(i,w,C,T,z,O,null)}}let F=w.children;for(let z=0,N=F.length;z<N;z++)b(F[z],C,T,v,M)}function S(w){w.target.removeEventListener("dispose",S);for(let T in c){let v=c[T],M=w.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}function my(i,e,t){let n=t.isWebGL2;function r(){let A=!1,Y=new wt,ne=null,ye=new wt(0,0,0,0);return{setMask:function(ae){ne!==ae&&!A&&(i.colorMask(ae,ae,ae,ae),ne=ae)},setLocked:function(ae){A=ae},setClear:function(ae,Te,me,ge,Ie){Ie===!0&&(ae*=ge,Te*=ge,me*=ge),Y.set(ae,Te,me,ge),ye.equals(Y)===!1&&(i.clearColor(ae,Te,me,ge),ye.copy(Y))},reset:function(){A=!1,ne=null,ye.set(-1,0,0,0)}}}function s(){let A=!1,Y=null,ne=null,ye=null;return{setTest:function(ae){ae?fe(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(ae){Y!==ae&&!A&&(i.depthMask(ae),Y=ae)},setFunc:function(ae){if(ne!==ae){switch(ae){case L0:i.depthFunc(i.NEVER);break;case I0:i.depthFunc(i.ALWAYS);break;case D0:i.depthFunc(i.LESS);break;case el:i.depthFunc(i.LEQUAL);break;case N0:i.depthFunc(i.EQUAL);break;case U0:i.depthFunc(i.GEQUAL);break;case O0:i.depthFunc(i.GREATER);break;case F0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ae}},setLocked:function(ae){A=ae},setClear:function(ae){ye!==ae&&(i.clearDepth(ae),ye=ae)},reset:function(){A=!1,Y=null,ne=null,ye=null}}}function o(){let A=!1,Y=null,ne=null,ye=null,ae=null,Te=null,me=null,ge=null,Ie=null;return{setTest:function(Re){A||(Re?fe(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Re){Y!==Re&&!A&&(i.stencilMask(Re),Y=Re)},setFunc:function(Re,De,Ye){(ne!==Re||ye!==De||ae!==Ye)&&(i.stencilFunc(Re,De,Ye),ne=Re,ye=De,ae=Ye)},setOp:function(Re,De,Ye){(Te!==Re||me!==De||ge!==Ye)&&(i.stencilOp(Re,De,Ye),Te=Re,me=De,ge=Ye)},setLocked:function(Re){A=Re},setClear:function(Re){Ie!==Re&&(i.clearStencil(Re),Ie=Re)},reset:function(){A=!1,Y=null,ne=null,ye=null,ae=null,Te=null,me=null,ge=null,Ie=null}}}let a=new r,l=new s,c=new o,u=new WeakMap,h=new WeakMap,f={},d={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,b=null,S=null,w=null,C=null,T=null,v=new He(0,0,0),M=0,L=!1,F=null,z=null,N=null,O=null,U=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=H>=2);let k=null,K={},W=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),q=new wt().fromArray(W),te=new wt().fromArray($);function oe(A,Y,ne,ye){let ae=new Uint8Array(4),Te=i.createTexture();i.bindTexture(A,Te),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<ne;me++)n&&(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)?i.texImage3D(Y,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(Y+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return Te}let he={};he[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(he[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),fe(i.DEPTH_TEST),l.setFunc(el),Se(!1),R(Of),fe(i.CULL_FACE),se(sr);function fe(A){f[A]!==!0&&(i.enable(A),f[A]=!0)}function Ee(A){f[A]!==!1&&(i.disable(A),f[A]=!1)}function Fe(A,Y){return d[A]!==Y?(i.bindFramebuffer(A,Y),d[A]=Y,n&&(A===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Y),A===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Y)),!0):!1}function re(A,Y){let ne=x,ye=!1;if(A)if(ne=g.get(Y),ne===void 0&&(ne=[],g.set(Y,ne)),A.isWebGLMultipleRenderTargets){let ae=A.texture;if(ne.length!==ae.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,me=ae.length;Te<me;Te++)ne[Te]=i.COLOR_ATTACHMENT0+Te;ne.length=ae.length,ye=!0}}else ne[0]!==i.COLOR_ATTACHMENT0&&(ne[0]=i.COLOR_ATTACHMENT0,ye=!0);else ne[0]!==i.BACK&&(ne[0]=i.BACK,ye=!0);ye&&(t.isWebGL2?i.drawBuffers(ne):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ne))}function ve(A){return p!==A?(i.useProgram(A),p=A,!0):!1}let ue={[Dr]:i.FUNC_ADD,[g0]:i.FUNC_SUBTRACT,[x0]:i.FUNC_REVERSE_SUBTRACT};if(n)ue[Bf]=i.MIN,ue[kf]=i.MAX;else{let A=e.get("EXT_blend_minmax");A!==null&&(ue[Bf]=A.MIN_EXT,ue[kf]=A.MAX_EXT)}let Q={[_0]:i.ZERO,[v0]:i.ONE,[y0]:i.SRC_COLOR,[Mu]:i.SRC_ALPHA,[w0]:i.SRC_ALPHA_SATURATE,[T0]:i.DST_COLOR,[b0]:i.DST_ALPHA,[M0]:i.ONE_MINUS_SRC_COLOR,[bu]:i.ONE_MINUS_SRC_ALPHA,[A0]:i.ONE_MINUS_DST_COLOR,[S0]:i.ONE_MINUS_DST_ALPHA,[E0]:i.CONSTANT_COLOR,[R0]:i.ONE_MINUS_CONSTANT_COLOR,[C0]:i.CONSTANT_ALPHA,[P0]:i.ONE_MINUS_CONSTANT_ALPHA};function se(A,Y,ne,ye,ae,Te,me,ge,Ie,Re){if(A===sr){m===!0&&(Ee(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),A!==m0){if(A!==y||Re!==L){if((_!==Dr||w!==Dr)&&(i.blendEquation(i.FUNC_ADD),_=Dr,w=Dr),Re)switch(A){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Br:i.blendFunc(i.ONE,i.ONE);break;case Ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Br:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}b=null,S=null,C=null,T=null,v.set(0,0,0),M=0,y=A,L=Re}return}ae=ae||Y,Te=Te||ne,me=me||ye,(Y!==_||ae!==w)&&(i.blendEquationSeparate(ue[Y],ue[ae]),_=Y,w=ae),(ne!==b||ye!==S||Te!==C||me!==T)&&(i.blendFuncSeparate(Q[ne],Q[ye],Q[Te],Q[me]),b=ne,S=ye,C=Te,T=me),(ge.equals(v)===!1||Ie!==M)&&(i.blendColor(ge.r,ge.g,ge.b,Ie),v.copy(ge),M=Ie),y=A,L=!1}function be(A,Y){A.side===Wt?Ee(i.CULL_FACE):fe(i.CULL_FACE);let ne=A.side===dn;Y&&(ne=!ne),Se(ne),A.blending===Ds&&A.transparent===!1?se(sr):se(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),l.setFunc(A.depthFunc),l.setTest(A.depthTest),l.setMask(A.depthWrite),a.setMask(A.colorWrite);let ye=A.stencilWrite;c.setTest(ye),ye&&(c.setMask(A.stencilWriteMask),c.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),c.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ee(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(A){F!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),F=A)}function R(A){A!==d0?(fe(i.CULL_FACE),A!==z&&(A===Of?i.cullFace(i.BACK):A===p0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),z=A}function E(A){A!==N&&(B&&i.lineWidth(A),N=A)}function ee(A,Y,ne){A?(fe(i.POLYGON_OFFSET_FILL),(O!==Y||U!==ne)&&(i.polygonOffset(Y,ne),O=Y,U=ne)):Ee(i.POLYGON_OFFSET_FILL)}function _e(A){A?fe(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function pe(A){A===void 0&&(A=i.TEXTURE0+P-1),k!==A&&(i.activeTexture(A),k=A)}function xe(A,Y,ne){ne===void 0&&(k===null?ne=i.TEXTURE0+P-1:ne=k);let ye=K[ne];ye===void 0&&(ye={type:void 0,texture:void 0},K[ne]=ye),(ye.type!==A||ye.texture!==Y)&&(k!==ne&&(i.activeTexture(ne),k=ne),i.bindTexture(A,Y||he[A]),ye.type=A,ye.texture=Y)}function Ne(){let A=K[k];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Be(){try{i.texSubImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ge(){try{i.texSubImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function $e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function qe(){try{i.texStorage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ke(){try{i.texImage2D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function nt(A){q.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),q.copy(A))}function I(A){te.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),te.copy(A))}function J(A,Y){let ne=h.get(Y);ne===void 0&&(ne=new WeakMap,h.set(Y,ne));let ye=ne.get(A);ye===void 0&&(ye=i.getUniformBlockIndex(Y,A.name),ne.set(A,ye))}function Z(A,Y){let ye=h.get(Y).get(A);u.get(Y)!==ye&&(i.uniformBlockBinding(Y,ye,A.__bindingPointIndex),u.set(Y,ye))}function j(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},k=null,K={},d={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,b=null,S=null,w=null,C=null,T=null,v=new He(0,0,0),M=0,L=!1,F=null,z=null,N=null,O=null,U=null,q.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:fe,disable:Ee,bindFramebuffer:Fe,drawBuffers:re,useProgram:ve,setBlending:se,setMaterial:be,setFlipSided:Se,setCullFace:R,setLineWidth:E,setPolygonOffset:ee,setScissorTest:_e,activeTexture:pe,bindTexture:xe,unbindTexture:Ne,compressedTexImage2D:Ce,compressedTexImage3D:Ue,texImage2D:ke,texImage3D:Oe,updateUBOMapping:J,uniformBlockBinding:Z,texStorage2D:je,texStorage3D:qe,texSubImage2D:Be,texSubImage3D:Ge,compressedTexSubImage2D:Me,compressedTexSubImage3D:$e,scissor:nt,viewport:I,reset:j}}function gy(i,e,t,n,r,s,o){let a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return d?new OffscreenCanvas(R,E):ko("canvas")}function x(R,E,ee,_e){let pe=1;if((R.width>_e||R.height>_e)&&(pe=_e/Math.max(R.width,R.height)),pe<1||E===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let xe=E?al:Math.floor,Ne=xe(pe*R.width),Ce=xe(pe*R.height);h===void 0&&(h=g(Ne,Ce));let Ue=ee?g(Ne,Ce):h;return Ue.width=Ne,Ue.height=Ce,Ue.getContext("2d").drawImage(R,0,0,Ne,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Ne+"x"+Ce+")."),Ue}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function p(R){return Eu(R.width)&&Eu(R.height)}function m(R){return a?!1:R.wrapS!==yn||R.wrapT!==yn||R.minFilter!==Jt&&R.minFilter!==on}function y(R,E){return R.generateMipmaps&&E&&R.minFilter!==Jt&&R.minFilter!==on}function _(R){i.generateMipmap(R)}function b(R,E,ee,_e,pe=!1){if(a===!1)return E;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe=E;if(E===i.RED&&(ee===i.FLOAT&&(xe=i.R32F),ee===i.HALF_FLOAT&&(xe=i.R16F),ee===i.UNSIGNED_BYTE&&(xe=i.R8)),E===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(xe=i.R8UI),ee===i.UNSIGNED_SHORT&&(xe=i.R16UI),ee===i.UNSIGNED_INT&&(xe=i.R32UI),ee===i.BYTE&&(xe=i.R8I),ee===i.SHORT&&(xe=i.R16I),ee===i.INT&&(xe=i.R32I)),E===i.RG&&(ee===i.FLOAT&&(xe=i.RG32F),ee===i.HALF_FLOAT&&(xe=i.RG16F),ee===i.UNSIGNED_BYTE&&(xe=i.RG8)),E===i.RGBA){let Ne=pe?il:gt.getTransfer(_e);ee===i.FLOAT&&(xe=i.RGBA32F),ee===i.HALF_FLOAT&&(xe=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(xe=Ne===Lt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function S(R,E,ee){return y(R,ee)===!0||R.isFramebufferTexture&&R.minFilter!==Jt&&R.minFilter!==on?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function w(R){return R===Jt||R===tl||R===Lo?i.NEAREST:i.LINEAR}function C(R){let E=R.target;E.removeEventListener("dispose",C),v(E),E.isVideoTexture&&u.delete(E)}function T(R){let E=R.target;E.removeEventListener("dispose",T),L(E)}function v(R){let E=n.get(R);if(E.__webglInit===void 0)return;let ee=R.source,_e=f.get(ee);if(_e){let pe=_e[E.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&M(R),Object.keys(_e).length===0&&f.delete(ee)}n.remove(R)}function M(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let ee=R.source,_e=f.get(ee);delete _e[E.__cacheKey],o.memory.textures--}function L(R){let E=R.texture,ee=n.get(R),_e=n.get(E);if(_e.__webglTexture!==void 0&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(ee.__webglFramebuffer[pe]))for(let xe=0;xe<ee.__webglFramebuffer[pe].length;xe++)i.deleteFramebuffer(ee.__webglFramebuffer[pe][xe]);else i.deleteFramebuffer(ee.__webglFramebuffer[pe]);ee.__webglDepthbuffer&&i.deleteRenderbuffer(ee.__webglDepthbuffer[pe])}else{if(Array.isArray(ee.__webglFramebuffer))for(let pe=0;pe<ee.__webglFramebuffer.length;pe++)i.deleteFramebuffer(ee.__webglFramebuffer[pe]);else i.deleteFramebuffer(ee.__webglFramebuffer);if(ee.__webglDepthbuffer&&i.deleteRenderbuffer(ee.__webglDepthbuffer),ee.__webglMultisampledFramebuffer&&i.deleteFramebuffer(ee.__webglMultisampledFramebuffer),ee.__webglColorRenderbuffer)for(let pe=0;pe<ee.__webglColorRenderbuffer.length;pe++)ee.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(ee.__webglColorRenderbuffer[pe]);ee.__webglDepthRenderbuffer&&i.deleteRenderbuffer(ee.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let pe=0,xe=E.length;pe<xe;pe++){let Ne=n.get(E[pe]);Ne.__webglTexture&&(i.deleteTexture(Ne.__webglTexture),o.memory.textures--),n.remove(E[pe])}n.remove(E),n.remove(R)}let F=0;function z(){F=0}function N(){let R=F;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),F+=1,R}function O(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function U(R,E){let ee=n.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.version>0&&ee.__version!==R.version){let _e=R.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(ee,R,E);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+E)}function P(R,E){let ee=n.get(R);if(R.version>0&&ee.__version!==R.version){q(ee,R,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+E)}function B(R,E){let ee=n.get(R);if(R.version>0&&ee.__version!==R.version){q(ee,R,E);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+E)}function H(R,E){let ee=n.get(R);if(R.version>0&&ee.__version!==R.version){te(ee,R,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+E)}let G={[si]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},k={[Jt]:i.NEAREST,[tl]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[hh]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},K={[lg]:i.NEVER,[pg]:i.ALWAYS,[cg]:i.LESS,[Up]:i.LEQUAL,[ug]:i.EQUAL,[dg]:i.GEQUAL,[hg]:i.GREATER,[fg]:i.NOTEQUAL};function W(R,E,ee){if(ee?(i.texParameteri(R,i.TEXTURE_WRAP_S,G[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,G[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,G[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,k[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,k[E.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(E.wrapS!==yn||E.wrapT!==yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,w(E.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,w(E.minFilter)),E.minFilter!==Jt&&E.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,K[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let _e=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Jt||E.minFilter!==Lo&&E.minFilter!==gi||E.type===Ui&&e.has("OES_texture_float_linear")===!1||a===!1&&E.type===Bo&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(i.texParameterf(R,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function $(R,E){let ee=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",C));let _e=E.source,pe=f.get(_e);pe===void 0&&(pe={},f.set(_e,pe));let xe=O(E);if(xe!==R.__cacheKey){pe[xe]===void 0&&(pe[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),pe[xe].usedTimes++;let Ne=pe[R.__cacheKey];Ne!==void 0&&(pe[R.__cacheKey].usedTimes--,Ne.usedTimes===0&&M(E)),R.__cacheKey=xe,R.__webglTexture=pe[xe].texture}return ee}function q(R,E,ee){let _e=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_e=i.TEXTURE_3D);let pe=$(R,E),xe=E.source;t.bindTexture(_e,R.__webglTexture,i.TEXTURE0+ee);let Ne=n.get(xe);if(xe.version!==Ne.__version||pe===!0){t.activeTexture(i.TEXTURE0+ee);let Ce=gt.getPrimaries(gt.workingColorSpace),Ue=E.colorSpace===Gn?null:gt.getPrimaries(E.colorSpace),Be=E.colorSpace===Gn||Ce===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Ge=m(E)&&p(E.image)===!1,Me=x(E.image,Ge,!1,r.maxTextureSize);Me=Se(E,Me);let $e=p(Me)||a,je=s.convert(E.format,E.colorSpace),qe=s.convert(E.type),ke=b(E.internalFormat,je,qe,E.colorSpace,E.isVideoTexture);W(_e,E,$e);let Oe,nt=E.mipmaps,I=a&&E.isVideoTexture!==!0&&ke!==Lp,J=Ne.__version===void 0||pe===!0,Z=S(E,Me,$e);if(E.isDepthTexture)ke=i.DEPTH_COMPONENT,a?E.type===Ui?ke=i.DEPTH_COMPONENT32F:E.type===ir?ke=i.DEPTH_COMPONENT24:E.type===Or?ke=i.DEPTH24_STENCIL8:ke=i.DEPTH_COMPONENT16:E.type===Ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Fr&&ke===i.DEPTH_COMPONENT&&E.type!==fh&&E.type!==ir&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=ir,qe=s.convert(E.type)),E.format===zs&&ke===i.DEPTH_COMPONENT&&(ke=i.DEPTH_STENCIL,E.type!==Or&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Or,qe=s.convert(E.type))),J&&(I?t.texStorage2D(i.TEXTURE_2D,1,ke,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,ke,Me.width,Me.height,0,je,qe,null));else if(E.isDataTexture)if(nt.length>0&&$e){I&&J&&t.texStorage2D(i.TEXTURE_2D,Z,ke,nt[0].width,nt[0].height);for(let j=0,A=nt.length;j<A;j++)Oe=nt[j],I?t.texSubImage2D(i.TEXTURE_2D,j,0,0,Oe.width,Oe.height,je,qe,Oe.data):t.texImage2D(i.TEXTURE_2D,j,ke,Oe.width,Oe.height,0,je,qe,Oe.data);E.generateMipmaps=!1}else I?(J&&t.texStorage2D(i.TEXTURE_2D,Z,ke,Me.width,Me.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me.width,Me.height,je,qe,Me.data)):t.texImage2D(i.TEXTURE_2D,0,ke,Me.width,Me.height,0,je,qe,Me.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){I&&J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,ke,nt[0].width,nt[0].height,Me.depth);for(let j=0,A=nt.length;j<A;j++)Oe=nt[j],E.format!==Sn?je!==null?I?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Oe.width,Oe.height,Me.depth,je,Oe.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,ke,Oe.width,Oe.height,Me.depth,0,Oe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Oe.width,Oe.height,Me.depth,je,qe,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,ke,Oe.width,Oe.height,Me.depth,0,je,qe,Oe.data)}else{I&&J&&t.texStorage2D(i.TEXTURE_2D,Z,ke,nt[0].width,nt[0].height);for(let j=0,A=nt.length;j<A;j++)Oe=nt[j],E.format!==Sn?je!==null?I?t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Oe.width,Oe.height,je,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,j,ke,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?t.texSubImage2D(i.TEXTURE_2D,j,0,0,Oe.width,Oe.height,je,qe,Oe.data):t.texImage2D(i.TEXTURE_2D,j,ke,Oe.width,Oe.height,0,je,qe,Oe.data)}else if(E.isDataArrayTexture)I?(J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,ke,Me.width,Me.height,Me.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,je,qe,Me.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,Me.width,Me.height,Me.depth,0,je,qe,Me.data);else if(E.isData3DTexture)I?(J&&t.texStorage3D(i.TEXTURE_3D,Z,ke,Me.width,Me.height,Me.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,je,qe,Me.data)):t.texImage3D(i.TEXTURE_3D,0,ke,Me.width,Me.height,Me.depth,0,je,qe,Me.data);else if(E.isFramebufferTexture){if(J)if(I)t.texStorage2D(i.TEXTURE_2D,Z,ke,Me.width,Me.height);else{let j=Me.width,A=Me.height;for(let Y=0;Y<Z;Y++)t.texImage2D(i.TEXTURE_2D,Y,ke,j,A,0,je,qe,null),j>>=1,A>>=1}}else if(nt.length>0&&$e){I&&J&&t.texStorage2D(i.TEXTURE_2D,Z,ke,nt[0].width,nt[0].height);for(let j=0,A=nt.length;j<A;j++)Oe=nt[j],I?t.texSubImage2D(i.TEXTURE_2D,j,0,0,je,qe,Oe):t.texImage2D(i.TEXTURE_2D,j,ke,je,qe,Oe);E.generateMipmaps=!1}else I?(J&&t.texStorage2D(i.TEXTURE_2D,Z,ke,Me.width,Me.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,je,qe,Me)):t.texImage2D(i.TEXTURE_2D,0,ke,je,qe,Me);y(E,$e)&&_(_e),Ne.__version=xe.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function te(R,E,ee){if(E.image.length!==6)return;let _e=$(R,E),pe=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+ee);let xe=n.get(pe);if(pe.version!==xe.__version||_e===!0){t.activeTexture(i.TEXTURE0+ee);let Ne=gt.getPrimaries(gt.workingColorSpace),Ce=E.colorSpace===Gn?null:gt.getPrimaries(E.colorSpace),Ue=E.colorSpace===Gn||Ne===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Be=E.isCompressedTexture||E.image[0].isCompressedTexture,Ge=E.image[0]&&E.image[0].isDataTexture,Me=[];for(let j=0;j<6;j++)!Be&&!Ge?Me[j]=x(E.image[j],!1,!0,r.maxCubemapSize):Me[j]=Ge?E.image[j].image:E.image[j],Me[j]=Se(E,Me[j]);let $e=Me[0],je=p($e)||a,qe=s.convert(E.format,E.colorSpace),ke=s.convert(E.type),Oe=b(E.internalFormat,qe,ke,E.colorSpace),nt=a&&E.isVideoTexture!==!0,I=xe.__version===void 0||_e===!0,J=S(E,$e,je);W(i.TEXTURE_CUBE_MAP,E,je);let Z;if(Be){nt&&I&&t.texStorage2D(i.TEXTURE_CUBE_MAP,J,Oe,$e.width,$e.height);for(let j=0;j<6;j++){Z=Me[j].mipmaps;for(let A=0;A<Z.length;A++){let Y=Z[A];E.format!==Sn?qe!==null?nt?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,A,0,0,Y.width,Y.height,qe,Y.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,A,Oe,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,A,0,0,Y.width,Y.height,qe,ke,Y.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,A,Oe,Y.width,Y.height,0,qe,ke,Y.data)}}}else{Z=E.mipmaps,nt&&I&&(Z.length>0&&J++,t.texStorage2D(i.TEXTURE_CUBE_MAP,J,Oe,Me[0].width,Me[0].height));for(let j=0;j<6;j++)if(Ge){nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Me[j].width,Me[j].height,qe,ke,Me[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Oe,Me[j].width,Me[j].height,0,qe,ke,Me[j].data);for(let A=0;A<Z.length;A++){let ne=Z[A].image[j].image;nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,A+1,0,0,ne.width,ne.height,qe,ke,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,A+1,Oe,ne.width,ne.height,0,qe,ke,ne.data)}}else{nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,qe,ke,Me[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Oe,qe,ke,Me[j]);for(let A=0;A<Z.length;A++){let Y=Z[A];nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,A+1,0,0,qe,ke,Y.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,A+1,Oe,qe,ke,Y.image[j])}}}y(E,je)&&_(i.TEXTURE_CUBE_MAP),xe.__version=pe.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function oe(R,E,ee,_e,pe,xe){let Ne=s.convert(ee.format,ee.colorSpace),Ce=s.convert(ee.type),Ue=b(ee.internalFormat,Ne,Ce,ee.colorSpace);if(!n.get(E).__hasExternalTextures){let Ge=Math.max(1,E.width>>xe),Me=Math.max(1,E.height>>xe);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,xe,Ue,Ge,Me,E.depth,0,Ne,Ce,null):t.texImage2D(pe,xe,Ue,Ge,Me,0,Ne,Ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),se(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,pe,n.get(ee).__webglTexture,0,Q(E)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,pe,n.get(ee).__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(R,E,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer&&!E.stencilBuffer){let _e=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(ee||se(E)){let pe=E.depthTexture;pe&&pe.isDepthTexture&&(pe.type===Ui?_e=i.DEPTH_COMPONENT32F:pe.type===ir&&(_e=i.DEPTH_COMPONENT24));let xe=Q(E);se(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,_e,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,_e,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,_e,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(E.depthBuffer&&E.stencilBuffer){let _e=Q(E);ee&&se(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,i.DEPTH24_STENCIL8,E.width,E.height):se(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let _e=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let pe=0;pe<_e.length;pe++){let xe=_e[pe],Ne=s.convert(xe.format,xe.colorSpace),Ce=s.convert(xe.type),Ue=b(xe.internalFormat,Ne,Ce,xe.colorSpace),Be=Q(E);ee&&se(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ue,E.width,E.height):se(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Ue,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);let _e=n.get(E.depthTexture).__webglTexture,pe=Q(E);if(E.depthTexture.format===Fr)se(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0);else if(E.depthTexture.format===zs)se(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Ee(R){let E=n.get(R),ee=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");fe(E.__webglFramebuffer,R)}else if(ee){E.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[_e]),E.__webglDepthbuffer[_e]=i.createRenderbuffer(),he(E.__webglDepthbuffer[_e],R,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),he(E.__webglDepthbuffer,R,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(R,E,ee){let _e=n.get(R);E!==void 0&&oe(_e.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Ee(R)}function re(R){let E=R.texture,ee=n.get(R),_e=n.get(E);R.addEventListener("dispose",T),R.isWebGLMultipleRenderTargets!==!0&&(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=E.version,o.memory.textures++);let pe=R.isWebGLCubeRenderTarget===!0,xe=R.isWebGLMultipleRenderTargets===!0,Ne=p(R)||a;if(pe){ee.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(a&&E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer[Ce]=[];for(let Ue=0;Ue<E.mipmaps.length;Ue++)ee.__webglFramebuffer[Ce][Ue]=i.createFramebuffer()}else ee.__webglFramebuffer[Ce]=i.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)ee.__webglFramebuffer[Ce]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(xe)if(r.drawBuffers){let Ce=R.texture;for(let Ue=0,Be=Ce.length;Ue<Be;Ue++){let Ge=n.get(Ce[Ue]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&se(R)===!1){let Ce=xe?E:[E];ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Ce.length;Ue++){let Be=Ce[Ue];ee.__webglColorRenderbuffer[Ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[Ue]);let Ge=s.convert(Be.format,Be.colorSpace),Me=s.convert(Be.type),$e=b(Be.internalFormat,Ge,Me,Be.colorSpace,R.isXRRenderTarget===!0),je=Q(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,$e,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,ee.__webglColorRenderbuffer[Ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),he(ee.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),W(i.TEXTURE_CUBE_MAP,E,Ne);for(let Ce=0;Ce<6;Ce++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)oe(ee.__webglFramebuffer[Ce][Ue],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ue);else oe(ee.__webglFramebuffer[Ce],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);y(E,Ne)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){let Ce=R.texture;for(let Ue=0,Be=Ce.length;Ue<Be;Ue++){let Ge=Ce[Ue],Me=n.get(Ge);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture),W(i.TEXTURE_2D,Ge,Ne),oe(ee.__webglFramebuffer,R,Ge,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,0),y(Ge,Ne)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let Ce=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?Ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ce,_e.__webglTexture),W(Ce,E,Ne),a&&E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)oe(ee.__webglFramebuffer[Ue],R,E,i.COLOR_ATTACHMENT0,Ce,Ue);else oe(ee.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,Ce,0);y(E,Ne)&&_(Ce),t.unbindTexture()}R.depthBuffer&&Ee(R)}function ve(R){let E=p(R)||a,ee=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let _e=0,pe=ee.length;_e<pe;_e++){let xe=ee[_e];if(y(xe,E)){let Ne=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ce=n.get(xe).__webglTexture;t.bindTexture(Ne,Ce),_(Ne),t.unbindTexture()}}}function ue(R){if(a&&R.samples>0&&se(R)===!1){let E=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],ee=R.width,_e=R.height,pe=i.COLOR_BUFFER_BIT,xe=[],Ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),Ue=R.isWebGLMultipleRenderTargets===!0;if(Ue)for(let Be=0;Be<E.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Be=0;Be<E.length;Be++){xe.push(i.COLOR_ATTACHMENT0+Be),R.depthBuffer&&xe.push(Ne);let Ge=Ce.__ignoreDepthValues!==void 0?Ce.__ignoreDepthValues:!1;if(Ge===!1&&(R.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),Ue&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Be]),Ge===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ne]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ne])),Ue){let Me=n.get(E[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,ee,_e,0,0,ee,_e,pe,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ue)for(let Be=0;Be<E.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Be]);let Ge=n.get(E[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}}function Q(R){return Math.min(r.maxSamples,R.samples)}function se(R){let E=n.get(R);return a&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(R){let E=o.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function Se(R,E){let ee=R.colorSpace,_e=R.format,pe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===wu||ee!==$t&&ee!==Gn&&(gt.getTransfer(ee)===Lt?a===!1?e.has("EXT_sRGB")===!0&&_e===Sn?(R.format=wu,R.minFilter=on,R.generateMipmaps=!1):E=ll.sRGBToLinear(E):(_e!==Sn||pe!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),E}this.allocateTextureUnit=N,this.resetTextureUnits=z,this.setTexture2D=U,this.setTexture2DArray=P,this.setTexture3D=B,this.setTextureCube=H,this.rebindTextures=Fe,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=se}function xy(i,e,t){let n=t.isWebGL2;function r(s,o=Gn){let a,l=gt.getTransfer(o);if(s===ar)return i.UNSIGNED_BYTE;if(s===wp)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Ep)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Y0)return i.BYTE;if(s===j0)return i.SHORT;if(s===fh)return i.UNSIGNED_SHORT;if(s===Ap)return i.INT;if(s===ir)return i.UNSIGNED_INT;if(s===Ui)return i.FLOAT;if(s===Bo)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Z0)return i.ALPHA;if(s===Sn)return i.RGBA;if(s===J0)return i.LUMINANCE;if(s===K0)return i.LUMINANCE_ALPHA;if(s===Fr)return i.DEPTH_COMPONENT;if(s===zs)return i.DEPTH_STENCIL;if(s===wu)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===$0)return i.RED;if(s===Rp)return i.RED_INTEGER;if(s===Q0)return i.RG;if(s===Cp)return i.RG_INTEGER;if(s===Pp)return i.RGBA_INTEGER;if(s===zc||s===Bc||s===kc||s===Vc)if(l===Lt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===zc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Bc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===kc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Vc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===zc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Bc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===kc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Vc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Hf||s===Gf||s===Wf||s===Xf)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Hf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Gf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Wf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Xf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Lp)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===qf||s===Yf)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===qf)return l===Lt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Yf)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===jf||s===Zf||s===Jf||s===Kf||s===$f||s===Qf||s===ed||s===td||s===nd||s===id||s===rd||s===sd||s===od||s===ad)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===jf)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Zf)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Jf)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Kf)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===$f)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Qf)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ed)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===td)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===nd)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===id)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===rd)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===sd)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===od)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===ad)return l===Lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Hc||s===ld||s===cd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Hc)return l===Lt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===ld)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===cd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===eg||s===ud||s===hd||s===fd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Hc)return a.COMPRESSED_RED_RGTC1_EXT;if(s===ud)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===hd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===fd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Or?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}var ku=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},dt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_y={type:"move"},Uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_y)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vu=class extends Fi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=t.getContextAttributes(),p=null,m=null,y=[],_=[],b=new Le,S=null,w=new Gt;w.layers.enable(1),w.viewport=new wt;let C=new Gt;C.layers.enable(2),C.viewport=new wt;let T=[w,C],v=new ku;v.layers.enable(1),v.layers.enable(2);let M=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=y[W];return $===void 0&&($=new Uo,y[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=y[W];return $===void 0&&($=new Uo,y[W]=$),$.getGripSpace()},this.getHand=function(W){let $=y[W];return $===void 0&&($=new Uo,y[W]=$),$.getHandSpace()};function F(W){let $=_.indexOf(W.inputSource);if($===-1)return;let q=y[$];q!==void 0&&(q.update(W.inputSource,W.frame,c||o),q.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",N);for(let W=0;W<y.length;W++){let $=_[W];$!==null&&(_[W]=null,y[W].disconnect($))}M=null,L=null,e.setRenderTarget(p),d=null,f=null,h=null,r=null,m=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",z),r.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new oi(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let $=null,q=null,te=null;x.depth&&(te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=x.stencil?zs:Fr,q=x.stencil?Or:ir);let oe={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(oe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new oi(f.textureWidth,f.textureHeight,{format:Sn,type:ar,depthTexture:new gl(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let he=e.properties.get(m);he.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),K.setContext(r),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function N(W){for(let $=0;$<W.removed.length;$++){let q=W.removed[$],te=_.indexOf(q);te>=0&&(_[te]=null,y[te].disconnect(q))}for(let $=0;$<W.added.length;$++){let q=W.added[$],te=_.indexOf(q);if(te===-1){for(let he=0;he<y.length;he++)if(he>=_.length){_.push(q),te=he;break}else if(_[he]===null){_[he]=q,te=he;break}if(te===-1)break}let oe=y[te];oe&&oe.connect(q)}}let O=new V,U=new V;function P(W,$,q){O.setFromMatrixPosition($.matrixWorld),U.setFromMatrixPosition(q.matrixWorld);let te=O.distanceTo(U),oe=$.projectionMatrix.elements,he=q.projectionMatrix.elements,fe=oe[14]/(oe[10]-1),Ee=oe[14]/(oe[10]+1),Fe=(oe[9]+1)/oe[5],re=(oe[9]-1)/oe[5],ve=(oe[8]-1)/oe[0],ue=(he[8]+1)/he[0],Q=fe*ve,se=fe*ue,be=te/(-ve+ue),Se=be*-ve;$.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Se),W.translateZ(be),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let R=fe+be,E=Ee+be,ee=Q-Se,_e=se+(te-Se),pe=Fe*Ee/E*R,xe=re*Ee/E*R;W.projectionMatrix.makePerspective(ee,_e,pe,xe,R,E),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function B(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;v.near=C.near=w.near=W.near,v.far=C.far=w.far=W.far,(M!==v.near||L!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),M=v.near,L=v.far);let $=W.parent,q=v.cameras;B(v,$);for(let te=0;te<q.length;te++)B(q[te],$);q.length===2?P(v,w,C):v.projectionMatrix.copy(w.projectionMatrix),H(W,v,$)};function H(W,$,q){q===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(q.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ks*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)};let G=null;function k(W,$){if(u=$.getViewerPose(c||o),g=$,u!==null){let q=u.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let te=!1;q.length!==v.cameras.length&&(v.cameras.length=0,te=!0);for(let oe=0;oe<q.length;oe++){let he=q[oe],fe=null;if(d!==null)fe=d.getViewport(he);else{let Fe=h.getViewSubImage(f,he);fe=Fe.viewport,oe===0&&(e.setRenderTargetTextures(m,Fe.colorTexture,f.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(m))}let Ee=T[oe];Ee===void 0&&(Ee=new Gt,Ee.layers.enable(oe),Ee.viewport=new wt,T[oe]=Ee),Ee.matrix.fromArray(he.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(he.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(fe.x,fe.y,fe.width,fe.height),oe===0&&(v.matrix.copy(Ee.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),te===!0&&v.cameras.push(Ee)}}for(let q=0;q<y.length;q++){let te=_[q],oe=y[q];te!==null&&oe!==void 0&&oe.update(te,$,c||o)}G&&G(W,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let K=new kp;K.setAnimationLoop(k),this.setAnimationLoop=function(W){G=W},this.dispose=function(){}}};function vy(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Bp(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,b)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===dn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===dn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function yy(i,e,t,n){let r={},s={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){let b=_.program;n.uniformBlockBinding(y,b)}function c(y,_){let b=r[y.id];b===void 0&&(g(y),b=u(y),r[y.id]=b,y.addEventListener("dispose",p));let S=_.program;n.updateUBOMapping(y,S);let w=e.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function u(y){let _=h();y.__bindingPointIndex=_;let b=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=r[y.id],b=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,C=b.length;w<C;w++){let T=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,M=T.length;v<M;v++){let L=T[v];if(d(L,w,v,S)===!0){let F=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],N=0;for(let O=0;O<z.length;O++){let U=z[O],P=x(U);typeof U=="number"||typeof U=="boolean"?(L.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,F+N,L.__data)):U.isMatrix3?(L.__data[0]=U.elements[0],L.__data[1]=U.elements[1],L.__data[2]=U.elements[2],L.__data[3]=0,L.__data[4]=U.elements[3],L.__data[5]=U.elements[4],L.__data[6]=U.elements[5],L.__data[7]=0,L.__data[8]=U.elements[6],L.__data[9]=U.elements[7],L.__data[10]=U.elements[8],L.__data[11]=0):(U.toArray(L.__data,N),N+=P.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,b,S){let w=y.value,C=_+"_"+b;if(S[C]===void 0)return typeof w=="number"||typeof w=="boolean"?S[C]=w:S[C]=w.clone(),!0;{let T=S[C];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return S[C]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(y){let _=y.uniforms,b=0,S=16;for(let C=0,T=_.length;C<T;C++){let v=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,L=v.length;M<L;M++){let F=v[M],z=Array.isArray(F.value)?F.value:[F.value];for(let N=0,O=z.length;N<O;N++){let U=z[N],P=x(U),B=b%S;B!==0&&S-B<P.boundary&&(b+=S-B),F.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=P.storage}}}let w=b%S;return w>0&&(b+=S-w),y.__size=b,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){let _=y.target;_.removeEventListener("dispose",p);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function m(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Go=class{constructor(e={}){let{canvas:t=Cg(),context:n=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this._useLegacyLights=!1,this.toneMapping=or,this.toneMappingExposure=1;let _=this,b=!1,S=0,w=0,C=null,T=-1,v=null,M=new wt,L=new wt,F=null,z=new He(0),N=0,O=t.width,U=t.height,P=1,B=null,H=null,G=new wt(0,0,O,U),k=new wt(0,0,O,U),K=!1,W=new Ho,$=!1,q=!1,te=null,oe=new Ze,he=new Le,fe=new V,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Fe(){return C===null?P:1}let re=n;function ve(D,ie){for(let ce=0;ce<D.length;ce++){let de=D[ce],le=t.getContext(de,ie);if(le!==null)return le}return null}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",A,!1),t.addEventListener("webglcontextcreationerror",Y,!1),re===null){let ie=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&ie.shift(),re=ve(ie,D),re===null)throw ve(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&re instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),re.getShaderPrecisionFormat===void 0&&(re.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ue,Q,se,be,Se,R,E,ee,_e,pe,xe,Ne,Ce,Ue,Be,Ge,Me,$e,je,qe,ke,Oe,nt,I;function J(){ue=new B_(re),Q=new D_(re,ue,e),ue.init(Q),Oe=new xy(re,ue,Q),se=new my(re,ue,Q),be=new H_(re),Se=new iy,R=new gy(re,ue,se,Se,Q,Oe,be),E=new U_(_),ee=new z_(_),_e=new Jg(re,Q),nt=new L_(re,ue,_e,Q),pe=new k_(re,_e,be,nt),xe=new q_(re,pe,_e,be),je=new X_(re,Q,R),Ge=new N_(Se),Ne=new ny(_,E,ee,ue,Q,nt,Ge),Ce=new vy(_,Se),Ue=new sy,Be=new hy(ue,Q),$e=new P_(_,E,ee,se,xe,f,l),Me=new py(_,xe,Q),I=new yy(re,be,Q,se),qe=new I_(re,ue,be,Q),ke=new V_(re,ue,be,Q),be.programs=Ne.programs,_.capabilities=Q,_.extensions=ue,_.properties=Se,_.renderLists=Ue,_.shadowMap=Me,_.state=se,_.info=be}J();let Z=new Vu(_,re);this.xr=Z,this.getContext=function(){return re},this.getContextAttributes=function(){return re.getContextAttributes()},this.forceContextLoss=function(){let D=ue.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ue.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(D){D!==void 0&&(P=D,this.setSize(O,U,!1))},this.getSize=function(D){return D.set(O,U)},this.setSize=function(D,ie,ce=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=D,U=ie,t.width=Math.floor(D*P),t.height=Math.floor(ie*P),ce===!0&&(t.style.width=D+"px",t.style.height=ie+"px"),this.setViewport(0,0,D,ie)},this.getDrawingBufferSize=function(D){return D.set(O*P,U*P).floor()},this.setDrawingBufferSize=function(D,ie,ce){O=D,U=ie,P=ce,t.width=Math.floor(D*ce),t.height=Math.floor(ie*ce),this.setViewport(0,0,D,ie)},this.getCurrentViewport=function(D){return D.copy(M)},this.getViewport=function(D){return D.copy(G)},this.setViewport=function(D,ie,ce,de){D.isVector4?G.set(D.x,D.y,D.z,D.w):G.set(D,ie,ce,de),se.viewport(M.copy(G).multiplyScalar(P).floor())},this.getScissor=function(D){return D.copy(k)},this.setScissor=function(D,ie,ce,de){D.isVector4?k.set(D.x,D.y,D.z,D.w):k.set(D,ie,ce,de),se.scissor(L.copy(k).multiplyScalar(P).floor())},this.getScissorTest=function(){return K},this.setScissorTest=function(D){se.setScissorTest(K=D)},this.setOpaqueSort=function(D){B=D},this.setTransparentSort=function(D){H=D},this.getClearColor=function(D){return D.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(D=!0,ie=!0,ce=!0){let de=0;if(D){let le=!1;if(C!==null){let ze=C.texture.format;le=ze===Pp||ze===Cp||ze===Rp}if(le){let ze=C.texture.type,Ve=ze===ar||ze===ir||ze===fh||ze===Or||ze===wp||ze===Ep,Je=$e.getClearColor(),Qe=$e.getClearAlpha(),ct=Je.r,it=Je.g,rt=Je.b;Ve?(d[0]=ct,d[1]=it,d[2]=rt,d[3]=Qe,re.clearBufferuiv(re.COLOR,0,d)):(g[0]=ct,g[1]=it,g[2]=rt,g[3]=Qe,re.clearBufferiv(re.COLOR,0,g))}else de|=re.COLOR_BUFFER_BIT}ie&&(de|=re.DEPTH_BUFFER_BIT),ce&&(de|=re.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",A,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),Ue.dispose(),Be.dispose(),Se.dispose(),E.dispose(),ee.dispose(),xe.dispose(),nt.dispose(),I.dispose(),Ne.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ie),Z.removeEventListener("sessionend",Re),te&&(te.dispose(),te=null),De.stop()};function j(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function A(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=be.autoReset,ie=Me.enabled,ce=Me.autoUpdate,de=Me.needsUpdate,le=Me.type;J(),be.autoReset=D,Me.enabled=ie,Me.autoUpdate=ce,Me.needsUpdate=de,Me.type=le}function Y(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ne(D){let ie=D.target;ie.removeEventListener("dispose",ne),ye(ie)}function ye(D){ae(D),Se.remove(D)}function ae(D){let ie=Se.get(D).programs;ie!==void 0&&(ie.forEach(function(ce){Ne.releaseProgram(ce)}),D.isShaderMaterial&&Ne.releaseShaderCache(D))}this.renderBufferDirect=function(D,ie,ce,de,le,ze){ie===null&&(ie=Ee);let Ve=le.isMesh&&le.matrixWorld.determinant()<0,Je=Pt(D,ie,ce,de,le);se.setMaterial(de,Ve);let Qe=ce.index,ct=1;if(de.wireframe===!0){if(Qe=pe.getWireframeAttribute(ce),Qe===void 0)return;ct=2}let it=ce.drawRange,rt=ce.attributes.position,Ht=it.start*ct,In=(it.start+it.count)*ct;ze!==null&&(Ht=Math.max(Ht,ze.start*ct),In=Math.min(In,(ze.start+ze.count)*ct)),Qe!==null?(Ht=Math.max(Ht,0),In=Math.min(In,Qe.count)):rt!=null&&(Ht=Math.max(Ht,0),In=Math.min(In,rt.count));let nn=In-Ht;if(nn<0||nn===1/0)return;nt.setup(le,de,Je,ce,Qe);let Ei,Ot=qe;if(Qe!==null&&(Ei=_e.get(Qe),Ot=ke,Ot.setIndex(Ei)),le.isMesh)de.wireframe===!0?(se.setLineWidth(de.wireframeLinewidth*Fe()),Ot.setMode(re.LINES)):Ot.setMode(re.TRIANGLES);else if(le.isLine){let ut=de.linewidth;ut===void 0&&(ut=1),se.setLineWidth(ut*Fe()),le.isLineSegments?Ot.setMode(re.LINES):le.isLineLoop?Ot.setMode(re.LINE_LOOP):Ot.setMode(re.LINE_STRIP)}else le.isPoints?Ot.setMode(re.POINTS):le.isSprite&&Ot.setMode(re.TRIANGLES);if(le.isBatchedMesh)Ot.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else if(le.isInstancedMesh)Ot.renderInstances(Ht,nn,le.count);else if(ce.isInstancedBufferGeometry){let ut=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Nc=Math.min(ce.instanceCount,ut);Ot.renderInstances(Ht,nn,Nc)}else Ot.render(Ht,nn)};function Te(D,ie,ce){D.transparent===!0&&D.side===Wt&&D.forceSinglePass===!1?(D.side=dn,D.needsUpdate=!0,yt(D,ie,ce),D.side=mi,D.needsUpdate=!0,yt(D,ie,ce),D.side=Wt):yt(D,ie,ce)}this.compile=function(D,ie,ce=null){ce===null&&(ce=D),p=Be.get(ce),p.init(),y.push(p),ce.traverseVisible(function(le){le.isLight&&le.layers.test(ie.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),D!==ce&&D.traverseVisible(function(le){le.isLight&&le.layers.test(ie.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),p.setupLights(_._useLegacyLights);let de=new Set;return D.traverse(function(le){let ze=le.material;if(ze)if(Array.isArray(ze))for(let Ve=0;Ve<ze.length;Ve++){let Je=ze[Ve];Te(Je,ce,le),de.add(Je)}else Te(ze,ce,le),de.add(ze)}),y.pop(),p=null,de},this.compileAsync=function(D,ie,ce=null){let de=this.compile(D,ie,ce);return new Promise(le=>{function ze(){if(de.forEach(function(Ve){Se.get(Ve).currentProgram.isReady()&&de.delete(Ve)}),de.size===0){le(D);return}setTimeout(ze,10)}ue.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let me=null;function ge(D){me&&me(D)}function Ie(){De.stop()}function Re(){De.start()}let De=new kp;De.setAnimationLoop(ge),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(D){me=D,Z.setAnimationLoop(D),D===null?De.stop():De.start()},Z.addEventListener("sessionstart",Ie),Z.addEventListener("sessionend",Re),this.render=function(D,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(ie),ie=Z.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,ie,C),p=Be.get(D,y.length),p.init(),y.push(p),oe.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),W.setFromProjectionMatrix(oe),q=this.localClippingEnabled,$=Ge.init(this.clippingPlanes,q),x=Ue.get(D,m.length),x.init(),m.push(x),Ye(D,ie,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(B,H),this.info.render.frame++,$===!0&&Ge.beginShadows();let ce=p.state.shadowsArray;if(Me.render(ce,D,ie),$===!0&&Ge.endShadows(),this.info.autoReset===!0&&this.info.reset(),$e.render(x,D),p.setupLights(_._useLegacyLights),ie.isArrayCamera){let de=ie.cameras;for(let le=0,ze=de.length;le<ze;le++){let Ve=de[le];We(x,D,Ve,Ve.viewport)}}else We(x,D,ie);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),D.isScene===!0&&D.onAfterRender(_,D,ie),nt.resetDefaultState(),T=-1,v=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Ye(D,ie,ce,de){if(D.visible===!1)return;if(D.layers.test(ie.layers)){if(D.isGroup)ce=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ie);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||W.intersectsSprite(D)){de&&fe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(oe);let Ve=xe.update(D),Je=D.material;Je.visible&&x.push(D,Ve,Je,ce,fe.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||W.intersectsObject(D))){let Ve=xe.update(D),Je=D.material;if(de&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),fe.copy(D.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),fe.copy(Ve.boundingSphere.center)),fe.applyMatrix4(D.matrixWorld).applyMatrix4(oe)),Array.isArray(Je)){let Qe=Ve.groups;for(let ct=0,it=Qe.length;ct<it;ct++){let rt=Qe[ct],Ht=Je[rt.materialIndex];Ht&&Ht.visible&&x.push(D,Ve,Ht,ce,fe.z,rt)}}else Je.visible&&x.push(D,Ve,Je,ce,fe.z,null)}}let ze=D.children;for(let Ve=0,Je=ze.length;Ve<Je;Ve++)Ye(ze[Ve],ie,ce,de)}function We(D,ie,ce,de){let le=D.opaque,ze=D.transmissive,Ve=D.transparent;p.setupLightsView(ce),$===!0&&Ge.setGlobalState(_.clippingPlanes,ce),ze.length>0&&vt(le,ze,ie,ce),de&&se.viewport(M.copy(de)),le.length>0&&It(le,ie,ce),ze.length>0&&It(ze,ie,ce),Ve.length>0&&It(Ve,ie,ce),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function vt(D,ie,ce,de){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;let ze=Q.isWebGL2;te===null&&(te=new oi(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")?Bo:ar,minFilter:gi,samples:ze?4:0})),_.getDrawingBufferSize(he),ze?te.setSize(he.x,he.y):te.setSize(al(he.x),al(he.y));let Ve=_.getRenderTarget();_.setRenderTarget(te),_.getClearColor(z),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear();let Je=_.toneMapping;_.toneMapping=or,It(D,ce,de),R.updateMultisampleRenderTarget(te),R.updateRenderTargetMipmap(te);let Qe=!1;for(let ct=0,it=ie.length;ct<it;ct++){let rt=ie[ct],Ht=rt.object,In=rt.geometry,nn=rt.material,Ei=rt.group;if(nn.side===Wt&&Ht.layers.test(de.layers)){let Ot=nn.side;nn.side=dn,nn.needsUpdate=!0,Xe(Ht,ce,de,In,nn,Ei),nn.side=Ot,nn.needsUpdate=!0,Qe=!0}}Qe===!0&&(R.updateMultisampleRenderTarget(te),R.updateRenderTargetMipmap(te)),_.setRenderTarget(Ve),_.setClearColor(z,N),_.toneMapping=Je}function It(D,ie,ce){let de=ie.isScene===!0?ie.overrideMaterial:null;for(let le=0,ze=D.length;le<ze;le++){let Ve=D[le],Je=Ve.object,Qe=Ve.geometry,ct=de===null?Ve.material:de,it=Ve.group;Je.layers.test(ce.layers)&&Xe(Je,ie,ce,Qe,ct,it)}}function Xe(D,ie,ce,de,le,ze){D.onBeforeRender(_,ie,ce,de,le,ze),D.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),le.onBeforeRender(_,ie,ce,de,D,ze),le.transparent===!0&&le.side===Wt&&le.forceSinglePass===!1?(le.side=dn,le.needsUpdate=!0,_.renderBufferDirect(ce,ie,de,le,D,ze),le.side=mi,le.needsUpdate=!0,_.renderBufferDirect(ce,ie,de,le,D,ze),le.side=Wt):_.renderBufferDirect(ce,ie,de,le,D,ze),D.onAfterRender(_,ie,ce,de,le,ze)}function yt(D,ie,ce){ie.isScene!==!0&&(ie=Ee);let de=Se.get(D),le=p.state.lights,ze=p.state.shadowsArray,Ve=le.state.version,Je=Ne.getParameters(D,le.state,ze,ie,ce),Qe=Ne.getProgramCacheKey(Je),ct=de.programs;de.environment=D.isMeshStandardMaterial?ie.environment:null,de.fog=ie.fog,de.envMap=(D.isMeshStandardMaterial?ee:E).get(D.envMap||de.environment),ct===void 0&&(D.addEventListener("dispose",ne),ct=new Map,de.programs=ct);let it=ct.get(Qe);if(it!==void 0){if(de.currentProgram===it&&de.lightsStateVersion===Ve)return Dt(D,Je),it}else Je.uniforms=Ne.getUniforms(D),D.onBuild(ce,Je,_),D.onBeforeCompile(Je,_),it=Ne.acquireProgram(Je,Qe),ct.set(Qe,it),de.uniforms=Je.uniforms;let rt=de.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(rt.clippingPlanes=Ge.uniform),Dt(D,Je),de.needsLights=vo(D),de.lightsStateVersion=Ve,de.needsLights&&(rt.ambientLightColor.value=le.state.ambient,rt.lightProbe.value=le.state.probe,rt.directionalLights.value=le.state.directional,rt.directionalLightShadows.value=le.state.directionalShadow,rt.spotLights.value=le.state.spot,rt.spotLightShadows.value=le.state.spotShadow,rt.rectAreaLights.value=le.state.rectArea,rt.ltc_1.value=le.state.rectAreaLTC1,rt.ltc_2.value=le.state.rectAreaLTC2,rt.pointLights.value=le.state.point,rt.pointLightShadows.value=le.state.pointShadow,rt.hemisphereLights.value=le.state.hemi,rt.directionalShadowMap.value=le.state.directionalShadowMap,rt.directionalShadowMatrix.value=le.state.directionalShadowMatrix,rt.spotShadowMap.value=le.state.spotShadowMap,rt.spotLightMatrix.value=le.state.spotLightMatrix,rt.spotLightMap.value=le.state.spotLightMap,rt.pointShadowMap.value=le.state.pointShadowMap,rt.pointShadowMatrix.value=le.state.pointShadowMatrix),de.currentProgram=it,de.uniformsList=null,it}function Ft(D){if(D.uniformsList===null){let ie=D.currentProgram.getUniforms();D.uniformsList=Us.seqWithValue(ie.seq,D.uniforms)}return D.uniformsList}function Dt(D,ie){let ce=Se.get(D);ce.outputColorSpace=ie.outputColorSpace,ce.batching=ie.batching,ce.instancing=ie.instancing,ce.instancingColor=ie.instancingColor,ce.skinning=ie.skinning,ce.morphTargets=ie.morphTargets,ce.morphNormals=ie.morphNormals,ce.morphColors=ie.morphColors,ce.morphTargetsCount=ie.morphTargetsCount,ce.numClippingPlanes=ie.numClippingPlanes,ce.numIntersection=ie.numClipIntersection,ce.vertexAlphas=ie.vertexAlphas,ce.vertexTangents=ie.vertexTangents,ce.toneMapping=ie.toneMapping}function Pt(D,ie,ce,de,le){ie.isScene!==!0&&(ie=Ee),R.resetTextureUnits();let ze=ie.fog,Ve=de.isMeshStandardMaterial?ie.environment:null,Je=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:$t,Qe=(de.isMeshStandardMaterial?ee:E).get(de.envMap||Ve),ct=de.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,it=!!ce.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),rt=!!ce.morphAttributes.position,Ht=!!ce.morphAttributes.normal,In=!!ce.morphAttributes.color,nn=or;de.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(nn=_.toneMapping);let Ei=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Ot=Ei!==void 0?Ei.length:0,ut=Se.get(de),Nc=p.state.lights;if($===!0&&(q===!0||D!==v)){let Vn=D===v&&de.id===T;Ge.setState(de,D,Vn)}let zt=!1;de.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==Nc.state.version||ut.outputColorSpace!==Je||le.isBatchedMesh&&ut.batching===!1||!le.isBatchedMesh&&ut.batching===!0||le.isInstancedMesh&&ut.instancing===!1||!le.isInstancedMesh&&ut.instancing===!0||le.isSkinnedMesh&&ut.skinning===!1||!le.isSkinnedMesh&&ut.skinning===!0||le.isInstancedMesh&&ut.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&ut.instancingColor===!1&&le.instanceColor!==null||ut.envMap!==Qe||de.fog===!0&&ut.fog!==ze||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==Ge.numPlanes||ut.numIntersection!==Ge.numIntersection)||ut.vertexAlphas!==ct||ut.vertexTangents!==it||ut.morphTargets!==rt||ut.morphNormals!==Ht||ut.morphColors!==In||ut.toneMapping!==nn||Q.isWebGL2===!0&&ut.morphTargetsCount!==Ot)&&(zt=!0):(zt=!0,ut.__version=de.version);let wr=ut.currentProgram;zt===!0&&(wr=yt(de,ie,le));let Nf=!1,yo=!1,Uc=!1,un=wr.getUniforms(),Er=ut.uniforms;if(se.useProgram(wr.program)&&(Nf=!0,yo=!0,Uc=!0),de.id!==T&&(T=de.id,yo=!0),Nf||v!==D){un.setValue(re,"projectionMatrix",D.projectionMatrix),un.setValue(re,"viewMatrix",D.matrixWorldInverse);let Vn=un.map.cameraPosition;Vn!==void 0&&Vn.setValue(re,fe.setFromMatrixPosition(D.matrixWorld)),Q.logarithmicDepthBuffer&&un.setValue(re,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&un.setValue(re,"isOrthographic",D.isOrthographicCamera===!0),v!==D&&(v=D,yo=!0,Uc=!0)}if(le.isSkinnedMesh){un.setOptional(re,le,"bindMatrix"),un.setOptional(re,le,"bindMatrixInverse");let Vn=le.skeleton;Vn&&(Q.floatVertexTextures?(Vn.boneTexture===null&&Vn.computeBoneTexture(),un.setValue(re,"boneTexture",Vn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}le.isBatchedMesh&&(un.setOptional(re,le,"batchingTexture"),un.setValue(re,"batchingTexture",le._matricesTexture,R));let Oc=ce.morphAttributes;if((Oc.position!==void 0||Oc.normal!==void 0||Oc.color!==void 0&&Q.isWebGL2===!0)&&je.update(le,ce,wr),(yo||ut.receiveShadow!==le.receiveShadow)&&(ut.receiveShadow=le.receiveShadow,un.setValue(re,"receiveShadow",le.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Er.envMap.value=Qe,Er.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),yo&&(un.setValue(re,"toneMappingExposure",_.toneMappingExposure),ut.needsLights&&wi(Er,Uc),ze&&de.fog===!0&&Ce.refreshFogUniforms(Er,ze),Ce.refreshMaterialUniforms(Er,de,P,U,te),Us.upload(re,Ft(ut),Er,R)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Us.upload(re,Ft(ut),Er,R),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&un.setValue(re,"center",le.center),un.setValue(re,"modelViewMatrix",le.modelViewMatrix),un.setValue(re,"normalMatrix",le.normalMatrix),un.setValue(re,"modelMatrix",le.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let Vn=de.uniformsGroups;for(let Fc=0,f0=Vn.length;Fc<f0;Fc++)if(Q.isWebGL2){let Uf=Vn[Fc];I.update(Uf,wr),I.bind(Uf,wr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return wr}function wi(D,ie){D.ambientLightColor.needsUpdate=ie,D.lightProbe.needsUpdate=ie,D.directionalLights.needsUpdate=ie,D.directionalLightShadows.needsUpdate=ie,D.pointLights.needsUpdate=ie,D.pointLightShadows.needsUpdate=ie,D.spotLights.needsUpdate=ie,D.spotLightShadows.needsUpdate=ie,D.rectAreaLights.needsUpdate=ie,D.hemisphereLights.needsUpdate=ie}function vo(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(D,ie,ce){Se.get(D.texture).__webglTexture=ie,Se.get(D.depthTexture).__webglTexture=ce;let de=Se.get(D);de.__hasExternalTextures=!0,de.__hasExternalTextures&&(de.__autoAllocateDepthBuffer=ce===void 0,de.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),de.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(D,ie){let ce=Se.get(D);ce.__webglFramebuffer=ie,ce.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(D,ie=0,ce=0){C=D,S=ie,w=ce;let de=!0,le=null,ze=!1,Ve=!1;if(D){let Qe=Se.get(D);Qe.__useDefaultFramebuffer!==void 0?(se.bindFramebuffer(re.FRAMEBUFFER,null),de=!1):Qe.__webglFramebuffer===void 0?R.setupRenderTarget(D):Qe.__hasExternalTextures&&R.rebindTextures(D,Se.get(D.texture).__webglTexture,Se.get(D.depthTexture).__webglTexture);let ct=D.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Ve=!0);let it=Se.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(it[ie])?le=it[ie][ce]:le=it[ie],ze=!0):Q.isWebGL2&&D.samples>0&&R.useMultisampledRTT(D)===!1?le=Se.get(D).__webglMultisampledFramebuffer:Array.isArray(it)?le=it[ce]:le=it,M.copy(D.viewport),L.copy(D.scissor),F=D.scissorTest}else M.copy(G).multiplyScalar(P).floor(),L.copy(k).multiplyScalar(P).floor(),F=K;if(se.bindFramebuffer(re.FRAMEBUFFER,le)&&Q.drawBuffers&&de&&se.drawBuffers(D,le),se.viewport(M),se.scissor(L),se.setScissorTest(F),ze){let Qe=Se.get(D.texture);re.framebufferTexture2D(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Qe.__webglTexture,ce)}else if(Ve){let Qe=Se.get(D.texture),ct=ie||0;re.framebufferTextureLayer(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,Qe.__webglTexture,ce||0,ct)}T=-1},this.readRenderTargetPixels=function(D,ie,ce,de,le,ze,Ve){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=Se.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ve!==void 0&&(Je=Je[Ve]),Je){se.bindFramebuffer(re.FRAMEBUFFER,Je);try{let Qe=D.texture,ct=Qe.format,it=Qe.type;if(ct!==Sn&&Oe.convert(ct)!==re.getParameter(re.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let rt=it===Bo&&(ue.has("EXT_color_buffer_half_float")||Q.isWebGL2&&ue.has("EXT_color_buffer_float"));if(it!==ar&&Oe.convert(it)!==re.getParameter(re.IMPLEMENTATION_COLOR_READ_TYPE)&&!(it===Ui&&(Q.isWebGL2||ue.has("OES_texture_float")||ue.has("WEBGL_color_buffer_float")))&&!rt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=D.width-de&&ce>=0&&ce<=D.height-le&&re.readPixels(ie,ce,de,le,Oe.convert(ct),Oe.convert(it),ze)}finally{let Qe=C!==null?Se.get(C).__webglFramebuffer:null;se.bindFramebuffer(re.FRAMEBUFFER,Qe)}}},this.copyFramebufferToTexture=function(D,ie,ce=0){let de=Math.pow(2,-ce),le=Math.floor(ie.image.width*de),ze=Math.floor(ie.image.height*de);R.setTexture2D(ie,0),re.copyTexSubImage2D(re.TEXTURE_2D,ce,0,0,D.x,D.y,le,ze),se.unbindTexture()},this.copyTextureToTexture=function(D,ie,ce,de=0){let le=ie.image.width,ze=ie.image.height,Ve=Oe.convert(ce.format),Je=Oe.convert(ce.type);R.setTexture2D(ce,0),re.pixelStorei(re.UNPACK_FLIP_Y_WEBGL,ce.flipY),re.pixelStorei(re.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),re.pixelStorei(re.UNPACK_ALIGNMENT,ce.unpackAlignment),ie.isDataTexture?re.texSubImage2D(re.TEXTURE_2D,de,D.x,D.y,le,ze,Ve,Je,ie.image.data):ie.isCompressedTexture?re.compressedTexSubImage2D(re.TEXTURE_2D,de,D.x,D.y,ie.mipmaps[0].width,ie.mipmaps[0].height,Ve,ie.mipmaps[0].data):re.texSubImage2D(re.TEXTURE_2D,de,D.x,D.y,Ve,Je,ie.image),de===0&&ce.generateMipmaps&&re.generateMipmap(re.TEXTURE_2D),se.unbindTexture()},this.copyTextureToTexture3D=function(D,ie,ce,de,le=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ze=D.max.x-D.min.x+1,Ve=D.max.y-D.min.y+1,Je=D.max.z-D.min.z+1,Qe=Oe.convert(de.format),ct=Oe.convert(de.type),it;if(de.isData3DTexture)R.setTexture3D(de,0),it=re.TEXTURE_3D;else if(de.isDataArrayTexture||de.isCompressedArrayTexture)R.setTexture2DArray(de,0),it=re.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}re.pixelStorei(re.UNPACK_FLIP_Y_WEBGL,de.flipY),re.pixelStorei(re.UNPACK_PREMULTIPLY_ALPHA_WEBGL,de.premultiplyAlpha),re.pixelStorei(re.UNPACK_ALIGNMENT,de.unpackAlignment);let rt=re.getParameter(re.UNPACK_ROW_LENGTH),Ht=re.getParameter(re.UNPACK_IMAGE_HEIGHT),In=re.getParameter(re.UNPACK_SKIP_PIXELS),nn=re.getParameter(re.UNPACK_SKIP_ROWS),Ei=re.getParameter(re.UNPACK_SKIP_IMAGES),Ot=ce.isCompressedTexture?ce.mipmaps[le]:ce.image;re.pixelStorei(re.UNPACK_ROW_LENGTH,Ot.width),re.pixelStorei(re.UNPACK_IMAGE_HEIGHT,Ot.height),re.pixelStorei(re.UNPACK_SKIP_PIXELS,D.min.x),re.pixelStorei(re.UNPACK_SKIP_ROWS,D.min.y),re.pixelStorei(re.UNPACK_SKIP_IMAGES,D.min.z),ce.isDataTexture||ce.isData3DTexture?re.texSubImage3D(it,le,ie.x,ie.y,ie.z,ze,Ve,Je,Qe,ct,Ot.data):ce.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),re.compressedTexSubImage3D(it,le,ie.x,ie.y,ie.z,ze,Ve,Je,Qe,Ot.data)):re.texSubImage3D(it,le,ie.x,ie.y,ie.z,ze,Ve,Je,Qe,ct,Ot),re.pixelStorei(re.UNPACK_ROW_LENGTH,rt),re.pixelStorei(re.UNPACK_IMAGE_HEIGHT,Ht),re.pixelStorei(re.UNPACK_SKIP_PIXELS,In),re.pixelStorei(re.UNPACK_SKIP_ROWS,nn),re.pixelStorei(re.UNPACK_SKIP_IMAGES,Ei),le===0&&de.generateMipmaps&&re.generateMipmap(it),se.unbindTexture()},this.initTexture=function(D){D.isCubeTexture?R.setTextureCube(D,0):D.isData3DTexture?R.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?R.setTexture2DArray(D,0):R.setTexture2D(D,0),se.unbindTexture()},this.resetState=function(){S=0,w=0,C=null,se.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ph?"display-p3":"srgb",t.unpackColorSpace=gt.workingColorSpace===ql?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===xt?zr:Dp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===zr?xt:$t}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Hu=class extends Go{};Hu.prototype.isWebGL1Renderer=!0;var xl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _l=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Hs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Au,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new V,Hr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wo=class extends Tn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts,Ao=new V,As=new V,ws=new V,Es=new Le,wo=new Le,qp=new Ze,Wa=new V,Eo=new V,Xa=new V,Qd=new Le,fu=new Le,ep=new Le,vl=class extends Nt{constructor(e=new Wo){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hs(t,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Hr(n,3,0,!1)),Ts.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new Le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),qp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-ws.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;qa(Wa.set(-.5,-.5,0),ws,o,As,r,s),qa(Eo.set(.5,-.5,0),ws,o,As,r,s),qa(Xa.set(.5,.5,0),ws,o,As,r,s),Qd.set(0,0),fu.set(1,0),ep.set(1,1);let a=e.ray.intersectTriangle(Wa,Eo,Xa,!1,Ao);if(a===null&&(qa(Eo.set(-.5,.5,0),ws,o,As,r,s),fu.set(0,1),a=e.ray.intersectTriangle(Wa,Xa,Eo,!1,Ao),a===null))return;let l=e.ray.origin.distanceTo(Ao);l<e.near||l>e.far||t.push({distance:l,point:Ao.clone(),uv:Ur.getInterpolation(Ao,Wa,Eo,Xa,Qd,fu,ep,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function qa(i,e,t,n,r,s){Es.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(wo.x=s*Es.x-r*Es.y,wo.y=r*Es.x+s*Es.y):wo.copy(Es),i.copy(e),i.x+=wo.x,i.y+=wo.y,i.applyMatrix4(qp)}var tp=new V,np=new wt,ip=new wt,My=new V,rp=new Ze,Ya=new V,du=new Un,sp=new Ze,pu=new Vr,yl=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vf,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ya),this.boundingBox.expandByPoint(Ya)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ya),this.boundingSphere.expandByPoint(Ya)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),du.copy(this.boundingSphere),du.applyMatrix4(r),e.ray.intersectsSphere(du)!==!1&&(sp.copy(r).invert(),pu.copy(e.ray).applyMatrix4(sp),!(this.boundingBox!==null&&pu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===q0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;np.fromBufferAttribute(r.attributes.skinIndex,e),ip.fromBufferAttribute(r.attributes.skinWeight,e),tp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=ip.getComponent(s);if(o!==0){let a=np.getComponent(s);rp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(My.copy(tp).applyMatrix4(rp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Xo=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},qo=class extends an{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Jt,u=Jt,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},op=new Ze,by=new Ze,Ml=class i{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:by;op.multiplyMatrices(a,t[s]),op.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qo(t,e,e,Sn,Ui);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Xo),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Gr=class extends Bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new Ze,ap=new Ze,ja=[],lp=new Wn,Sy=new Ze,Ro=new st,Co=new Un,Gs=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Sy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),lp.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),Co.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),e.ray.intersectsSphere(Co)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Rs),ap.multiplyMatrices(n,Rs),Ro.matrixWorld=ap,Ro.raycast(e,ja);for(let o=0,a=ja.length;o<a;o++){let l=ja[o];l.instanceId=s,l.object=this,t.push(l)}ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Yo=class extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cp=new V,up=new V,hp=new Ze,mu=new Vr,Za=new Un,Ws=class extends Nt{constructor(e=new Mt,t=new Yo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)cp.fromBufferAttribute(t,r-1),up.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=cp.distanceTo(up);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Za.radius+=s,e.ray.intersectsSphere(Za)===!1)return;hp.copy(r).invert(),mu.copy(e.ray).applyMatrix4(hp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new V,u=new V,h=new V,f=new V,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let _=m,b=y-1;_<b;_+=d){let S=g.getX(_),w=g.getX(_+1);if(c.fromBufferAttribute(p,S),u.fromBufferAttribute(p,w),mu.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(f);T<e.near||T>e.far||t.push({distance:T,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let _=m,b=y-1;_<b;_+=d){if(c.fromBufferAttribute(p,_),u.fromBufferAttribute(p,_+1),mu.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},fp=new V,dp=new V,bl=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)fp.fromBufferAttribute(t,r),dp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+fp.distanceTo(dp);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sl=class extends Ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},jo=class extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pp=new Ze,Gu=new Vr,Ja=new Un,Ka=new V,Tl=class extends Nt{constructor(e=new Mt,t=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),Ja.radius+=s,e.ray.intersectsSphere(Ja)===!1)return;pp.copy(r).invert(),Gu.copy(e.ray).applyMatrix4(pp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);Ka.fromBufferAttribute(h,p),mp(Ka,p,l,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ka.fromBufferAttribute(h,g),mp(Ka,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function mp(i,e,t,n,r,s,o){let a=Gu.distanceSqToPoint(i);if(a<t){let l=new V;Gu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var ur=class extends an{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Le:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new V,r=[],s=[],o=[],a=new V,l=new Ze;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Kt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Kt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zo=class extends Xn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new Le,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wu=class extends Zo{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var $a=new V,gu=new xh,xu=new xh,_u=new xh,Wr=class extends Xn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:($a.subVectors(r[0],r[1]).add(r[0]),c=$a);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:($a.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=$a),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),gu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,p),xu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,p),_u.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),xu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),_u.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(gu.calc(l),xu.calc(l),_u.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gp(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Ty(i,e){let t=1-i;return t*t*e}function Ay(i,e){return 2*(1-i)*i*e}function wy(i,e){return i*i*e}function Oo(i,e,t,n){return Ty(i,e)+Ay(i,t)+wy(i,n)}function Ey(i,e){let t=1-i;return t*t*t*e}function Ry(i,e){let t=1-i;return 3*t*t*i*e}function Cy(i,e){return 3*(1-i)*i*i*e}function Py(i,e){return i*i*i*e}function Fo(i,e,t,n,r){return Ey(i,e)+Ry(i,t)+Cy(i,n)+Py(i,r)}var Al=class extends Xn{constructor(e=new Le,t=new Le,n=new Le,r=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Fo(e,r.x,s.x,o.x,a.x),Fo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xu=class extends Xn{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Fo(e,r.x,s.x,o.x,a.x),Fo(e,r.y,s.y,o.y,a.y),Fo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wl=class extends Xn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qu=class extends Xn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Xn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Oo(e,r.x,s.x,o.x),Oo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends Xn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Oo(e,r.x,s.x,o.x),Oo(e,r.y,s.y,o.y),Oo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(gp(a,l.x,c.x,u.x,h.x),gp(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Le().fromArray(r))}return this}},Yu=Object.freeze({__proto__:null,ArcCurve:Wu,CatmullRomCurve3:Wr,CubicBezierCurve:Al,CubicBezierCurve3:Xu,EllipseCurve:Zo,LineCurve:wl,LineCurve3:qu,QuadraticBezierCurve:El,QuadraticBezierCurve3:Rl,SplineCurve:Cl}),ju=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Yu[r.type]().fromJSON(r))}return this}},Zu=class extends ju{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wl(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new El(this.currentPoint.clone(),new Le(e,t),new Le(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Al(this.currentPoint.clone(),new Le(e,t),new Le(n,r),new Le(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Cl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Zo(e,t,n,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ju=class i extends Mt{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Kt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new V,f=new Le,d=new V,g=new V,x=new V,p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=t;y++){let _=n+y*u*r,b=Math.sin(_),S=Math.cos(_);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*b,h.y=e[w].y,h.z=e[w].x*S,o.push(h.x,h.y,h.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);let C=l[3*w+0]*b,T=l[3*w+1],v=l[3*w+0]*S;c.push(C,T,v)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let b=_+y*e.length,S=b,w=b+e.length,C=b+e.length+1,T=b+1;s.push(S,w,T),s.push(C,T,w)}this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Pl=class i extends Ju{constructor(e=1,t=1,n=4,r=8){let s=new Zu;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ll=class i extends Mt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new V,u=new Le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mn=class i extends Mt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,x=[],p=n/2,m=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function y(){let b=new V,S=new V,w=0,C=(t-e)/n;for(let T=0;T<=s;T++){let v=[],M=T/s,L=M*(t-e)+e;for(let F=0;F<=r;F++){let z=F/r,N=z*l+a,O=Math.sin(N),U=Math.cos(N);S.x=L*O,S.y=-M*n+p,S.z=L*U,h.push(S.x,S.y,S.z),b.set(O,C,U).normalize(),f.push(b.x,b.y,b.z),d.push(z,1-M),v.push(g++)}x.push(v)}for(let T=0;T<r;T++)for(let v=0;v<s;v++){let M=x[v][T],L=x[v+1][T],F=x[v+1][T+1],z=x[v][T+1];u.push(M,L,z),u.push(L,F,z),w+=6}c.addGroup(m,w,0),m+=w}function _(b){let S=g,w=new Le,C=new V,T=0,v=b===!0?e:t,M=b===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;let L=g;for(let F=0;F<=r;F++){let N=F/r*l+a,O=Math.cos(N),U=Math.sin(N);C.x=v*U,C.y=p*M,C.z=v*O,h.push(C.x,C.y,C.z),f.push(0,M,0),w.x=O*.5+.5,w.y=U*.5*M+.5,d.push(w.x,w.y),g++}for(let F=0;F<r;F++){let z=S+F,N=L+F;b===!0?u.push(N,N+1,z):u.push(N+1,N,z),T+=3}c.addGroup(m,T,b===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Il=class i extends Mn{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dl=class i extends Mt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(s.slice(),3)),this.setAttribute("uv",new Ke(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new V,b=new V,S=new V;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],b),d(t[w+2],S),l(_,b,S,y)}function l(y,_,b,S){let w=S+1,C=[];for(let T=0;T<=w;T++){C[T]=[];let v=y.clone().lerp(b,T/w),M=_.clone().lerp(b,T/w),L=w-T;for(let F=0;F<=L;F++)F===0&&T===w?C[T][F]=v:C[T][F]=v.clone().lerp(M,F/L)}for(let T=0;T<w;T++)for(let v=0;v<2*(w-T)-1;v++){let M=Math.floor(v/2);v%2===0?(f(C[T][M+1]),f(C[T+1][M]),f(C[T][M])):(f(C[T][M+1]),f(C[T+1][M+1]),f(C[T+1][M]))}}function c(y){let _=new V;for(let b=0;b<s.length;b+=3)_.x=s[b+0],_.y=s[b+1],_.z=s[b+2],_.normalize().multiplyScalar(y),s[b+0]=_.x,s[b+1]=_.y,s[b+2]=_.z}function u(){let y=new V;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];let b=p(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(b,1-S)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let _=o[y+0],b=o[y+2],S=o[y+4],w=Math.max(_,b,S),C=Math.min(_,b,S);w>.9&&C<.1&&(_<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,_){let b=y*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function g(){let y=new V,_=new V,b=new V,S=new V,w=new Le,C=new Le,T=new Le;for(let v=0,M=0;v<s.length;v+=9,M+=6){y.set(s[v+0],s[v+1],s[v+2]),_.set(s[v+3],s[v+4],s[v+5]),b.set(s[v+6],s[v+7],s[v+8]),w.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),S.copy(y).add(_).add(b).divideScalar(3);let L=p(S);x(w,M+0,y,L),x(C,M+2,_,L),x(T,M+4,b,L)}}function x(y,_,b,S){S<0&&y.x===1&&(o[_]=y.x-1),b.x===0&&b.z===0&&(o[_]=S/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Xs=class i extends Dl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Nl=class i extends Dl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qs=class i extends Mt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/r,d=new V,g=new Le;for(let x=0;x<=r;x++){for(let p=0;p<=n;p++){let m=s+p/n*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<r;x++){let p=x*(n+1);for(let m=0;m<n;m++){let y=m+p,_=y,b=y+n+1,S=y+n+2,w=y+1;a.push(_,b,w),a.push(b,S,w)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ys=class i extends Mt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new V,f=new V,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let y=[],_=m/n,b=0;m===0&&o===0?b=.5/t:m===n&&l===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let w=S/t;h.x=-e*Math.cos(r+w*s)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(r+w*s)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(w+b,1-_),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=u[m][y+1],b=u[m][y],S=u[m+1][y],w=u[m+1][y+1];(m!==0||o>0)&&d.push(_,b,w),(m!==n-1||l<Math.PI)&&d.push(b,S,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xr=class i extends Mt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new V,h=new V,f=new V;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,p=d/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,p=(r+1)*(d-1)+g-1,m=(r+1)*(d-1)+g,y=(r+1)*d+g;o.push(x,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ul=class i extends Mt{constructor(e=new Rl(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Le,u=new V,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function x(){for(let _=0;_<t;_++)p(_);p(s===!1?t:0),y(),m()}function p(_){u=e.getPointAt(_/t,u);let b=o.normals[_],S=o.binormals[_];for(let w=0;w<=r;w++){let C=w/r*Math.PI*2,T=Math.sin(C),v=-Math.cos(C);l.x=v*b.x+T*S.x,l.y=v*b.y+T*S.y,l.z=v*b.z+T*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let b=1;b<=r;b++){let S=(r+1)*(_-1)+(b-1),w=(r+1)*_+(b-1),C=(r+1)*_+b,T=(r+1)*(_-1)+b;g.push(S,w,T),g.push(w,C,T)}}function y(){for(let _=0;_<=t;_++)for(let b=0;b<=r;b++)c.x=_/t,c.y=b/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Et=class extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Np,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Qa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ly(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Iy(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function xp(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function Yp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var hr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ku=class extends hr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cs,endingEnd:Cs}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ps:s=e,a=2*t-n;break;case nl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ps:o=e,l=2*n-t;break;case nl:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*x+.5*g,b=d*p-d*x;for(let S=0;S!==a;++S)s[S]=m*o[u+S]+y*o[c+S]+_*o[l+S]+b*o[h+S];return s}},Ol=class extends hr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},$u=class extends hr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qa(t,this.TimeBufferType),this.values=Qa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qa(e.times,Array),values:Qa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ku(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bs:t=this.InterpolantFactoryMethodDiscrete;break;case kr:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return kr;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Ly(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Gc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=kr;var fr=class extends Yn{};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Bs;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Yn{};Fl.prototype.ValueTypeName="color";var zi=class extends Yn{};zi.prototype.ValueTypeName="number";var Qu=class extends hr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Zt.slerpFlat(s,0,o,c-a,o,c,l);return s}},xi=class extends Yn{InterpolantFactoryMethodLinear(e){return new Qu(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.DefaultInterpolation=kr;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Yn{};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Bs;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Yn{};Bi.prototype.ValueTypeName="vector";var js=class{constructor(e,t=-1,n,r=dh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ri(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ny(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Yn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=Iy(l);l=xp(l,1,u),c=xp(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new zi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,x){if(d.length!==0){let p=[],m=[];Yp(d,p,m,g),p.length!==0&&x.push(new h(f,p,m))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let p=[],m=[];for(let y=0;y!==f[g].morphTargets.length;++y){let _=f[g];p.push(_.time),m.push(_.morphTarget===x?1:0)}r.push(new zi(".morphTargetInfluence["+x+"]",p,m))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(Bi,d+".position",f,"pos",r),n(xi,d+".quaternion",f,"rot",r),n(Bi,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Dy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zi;case"vector":case"vector2":case"vector3":case"vector4":return Bi;case"color":return Fl;case"quaternion":return xi;case"bool":case"boolean":return fr;case"string":return dr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ny(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Dy(i.type);if(i.times===void 0){let t=[],n=[];Yp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var rr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},eh=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},Uy=new eh,ki=class{constructor(e){this.manager=e!==void 0?e:Uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={},th=class extends Error{constructor(e,t){super(e),this.response=t}},Jo=class extends ki{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=rr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:n,onError:r});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Di[e],h=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){y();function y(){h.read().then(({done:_,value:b})=>{if(_)m.close();else{x+=b.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,C=u.length;w<C;w++){let T=u[w];T.onProgress&&T.onProgress(S)}m.enqueue(b),y()}})}}});return new Response(p)}else throw new th(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{rr.add(e,c);let u=Di[e];delete Di[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Di[e];if(u===void 0)throw this.manager.itemError(e),c;delete Di[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var nh=class extends ki{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=rr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=ko("img");function l(){u(),rr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Zs=class extends ki{constructor(e){super(e)}load(e,t,n,r){let s=new an,o=new nh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Js=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},zl=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vu=new Ze,_p=new V,vp=new V,Ko=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ho,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_p.setFromMatrixPosition(e.matrixWorld),t.position.copy(_p),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),vu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ih=class extends Ko{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ks*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Bl=class extends Js{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},yp=new Ze,Po=new V,yu=new V,rh=class extends Ko{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),n.position.copy(Po),yu.copy(n.position),yu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yu),n.updateMatrixWorld(),r.makeTranslation(-Po.x,-Po.y,-Po.z),yp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yp)}},kl=class extends Js{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},sh=class extends Ko{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pr=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Vl=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=rr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return rr.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),rr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});rr.add(e,l),s.manager.itemStart(e)}};var oh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){Zt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let o=this._workIndex*s;Zt.multiplyQuaternionsFlat(e,o,e,t,e,n),Zt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){let o=1-r;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*r}}},_h="\\[\\]\\.:\\/",Oy=new RegExp("["+_h+"]","g"),vh="[^"+_h+"]",Fy="[^"+_h.replace("\\.","")+"]",zy=/((?:WC+[\/:])*)/.source.replace("WC",vh),By=/(WCOD+)?/.source.replace("WCOD",Fy),ky=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),Vy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),Hy=new RegExp("^"+zy+By+ky+Vy+"$"),Gy=["material","materials","bones","map"],ah=class{constructor(e,t,n){let r=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Oy,"")}static parseTrackName(e){let t=Hy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Gy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=ah;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lh=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:Cs,endingEnd:Cs};for(let c=0;c!==o;++c){let u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ng,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case rg:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case dh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,o=n===ig;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===tg){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){let a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Ps,r.endingEnd=Ps):(e?r.endingStart=this.zeroSlopeAtStart?Ps:Cs:r.endingStart=nl,t?r.endingEnd=this.zeroSlopeAtEnd?Ps:Cs:r.endingEnd=nl)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},Wy=new Float32Array(1),Hl=class extends Fi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let f=r[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;g=new oh(At.create(n,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ol(new Float32Array(2),new Float32Array(2),1,Wy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,o=typeof e=="string"?js.findByName(r,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=dh),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new lh(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?js.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Gl=class{constructor(e,t,n=0,r=1/0){this.ray=new Vr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return ch(e,this,n,t),n.sort(Mp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)ch(e[r],this,n,t);return n.sort(Mp),n}};function Mp(i,e){return i.distance-e.distance}function ch(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)ch(r[s],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Qs={motel:"Prendre la chambre",vinyl:"Parler \xE0 In\xE9s",diner:"Lire le menu"},qr={x:0,z:-.85},jl=(i,e)=>Math.abs(i)<=4.94&&e>=-1.08&&e<=3.16&&(Math.abs(i)<2.57||Math.abs(e-.63)<.69);function jp(i){let e=new dt,t={},n=new Map,r=new kt,s=new Mn(.5,.5,1,20),o=16770745,a=13211480,l=6699058,c=2171955;for(let[u,h,f,d]of[["motel","PALMERA",1210228,15830372],["vinyl","MAR\xC9A",4795478,15834162],["diner","BLUEBIRD",2713472,14239555]]){let x=function(y,_,b,S,w,C,T,v=r){n.has(T)||n.set(T,new Et({color:T,roughness:.65}));let M=new st(v,n.get(T));return M.position.set(y,_,b),M.scale.set(S,w,C),M.receiveShadow=!0,M.castShadow=w>.09,g.add(M),M},p=function(y,_,b,S,w,C,T,v){let M=i(768,144),L=M.getContext("2d");L.fillStyle=T,L.fillRect(0,0,768,144),L.fillStyle=v,L.textAlign="center",L.font="bold 104px sans-serif",L.fillText(C,384,110,740);let F=new ur(M);F.colorSpace=xt;let z=new st(new Xt(S,w),new _t({map:F}));return z.position.set(y,_,b),g.add(z),z},g=t[u]=new dt;e.add(g),x(0,-.12,0,11.4,.22,7.4,l);for(let y=0;y<16;y++)for(let _=0;_<10;_++)x((y-7.5)*.7,-.02,(_-4.5)*.72,.694,.04,.714,u==="diner"?(y+_)%2?o:c:(y+_)%2?12089170:13076320);x(0,1.66,-3.62,11.4,3.32,.19,f);for(let y of[-1,1]){x(y*5.61,1.16,0,.18,2.32,7.22,f);for(let _ of[.15,1.7,2.24])x(y*5.49,_,0,.09,.09,7.2,a);x(y*3.71,.19,3.55,3.75,.38,.16,f);for(let _ of[-1,2.24])if(x(y*4.18,.39,_,2.65,.78,1.37,l),x(y*4.18,.79,_,2.69,.09,1.42,o),u==="diner")x(y*4.17,1.08,_+Math.sign(_)*.54,2.6,.58,.27,d),x(y*4.17,.89,_,2.6,.18,.92,d);else if(u==="vinyl")for(let b=0;b<5;b++)for(let S=0;S<6;S++)x(y*(3.22+b*.48),1.01,_+S*.17-.45,.43,.48,.055,[d,o,c,f,4232336][(S+b)%5]).rotation.x=-.26;else{x(y*4.17,1.04,_,2.55,.37,1.24,f);for(let b=0;b<3;b++)x(y*(3.39+b*.78),1.3,_,.72,.16,.68,b===1?d:o).rotation.y=.15}for(let _=0;_<4;_++){let b=y*(2.45+_*.79);if(x(b,2.17,-3.5,.74,1.69,.1,a),x(b,2.17,-3.425,.65,1.59,.07,u==="motel"?16426867:o),u==="vinyl")for(let S of[1.8,2.52])x(b,S,-3.36,.59,.056,.59,c,s).rotation.x=Math.PI/2,x(b,S,-3.32,.22,.055,.22,_%2?f:d,s).rotation.x=Math.PI/2;else if(u==="motel")x(b,1.78,-3.36,.65,.76,.07,3704977),x(b,2.48,-3.36,.42,.05,.42,o,s).rotation.x=Math.PI/2;else for(let S=0;S<6;S++)x(b,1.64+S*.2,-3.35,.49,.055,.06,S%3?f:d)}}x(0,.54,-1.92,5.48,1.08,1.04,f);for(let y=-13;y<=13;y++)x(y*.2,.51,-1.39,.05,.94,.045,l);x(0,1.09,-1.92,5.62,.12,1.19,o),x(0,1,-1.36,5.53,.06,.09,a),x(1.63,1.33,-1.92,.76,.36,.6,c),x(1.63,1.56,-2.09,.73,.19,.24,a);for(let y=0;y<6;y++)x(1.38+y*.1,1.52,-1.78,.07,.05,.16,o);if(u==="motel"){for(let y=0;y<8;y++)x(-2+y*.18,1.3,-1.81,.12,.32,.44,y%2?d:f);x(-.63,1.23,-1.7,.24,.16,.24,a,s)}else if(u==="vinyl")x(-1.5,1.22,-1.89,1.28,.14,.95,l),x(-1.58,1.31,-1.89,.84,.05,.84,c,s),x(-1.58,1.35,-1.89,.26,.04,.26,d,s),x(-1.19,1.39,-1.94,.04,.04,.68,o).rotation.y=-.3;else for(let y=0;y<5;y++)x(-1.94+y*.29,1.32,-1.91,.22,.34,.22,y%2?d:a,s);p(0,2.49,-3.48,3.85,.85,h,"#241f35","#ffdb92"),x(0,1.96,-3.46,3.82,.06,.06,d);let m=new Map;for(let y of g.children){if(y.material.map)continue;let _=y.geometry.id+"-"+y.material.id;m.has(_)||m.set(_,[]),m.get(_).push(y)}for(let y of m.values()){if(y.length<2)continue;let _=new Gs(y[0].geometry,y[0].material,y.length);y.forEach((b,S)=>{b.updateMatrix(),_.setMatrixAt(S,b.matrix),g.remove(b)}),_.castShadow=y.some(b=>b.castShadow),_.receiveShadow=!0,g.add(_)}p(0,.015,2.98,2.2,.51,"SORTIE","#222639","#ffe5bb").rotation.x=-Math.PI/2}return{root:e,show(u){for(let h in t)t[h].visible=u===h}}}var eo=Object.fromEntries([["port","Port Calderhook","P",-260,-170,0,16,12],["farm","Copperhay","C",-324,-425,-16,0,21],["lake","Lake Aldercrest","A",-305,-728,-16,0,34],["beach","Doraluna Beach","L",412,-284,16,0,16]].map(([i,e,t,n,r,s,o,a],l)=>[i,{id:i,name:e,short:e,icon:t,cx:n,cz:r,dx:s,dz:o,time:a,x:n+s,z:r+o,face:Math.atan2(s,o),bit:1<<l,task:"Explorer "+e,act:"Voir la halte"}])),An=Object.values(eo),to=An.map(i=>[i.cx+i.dx*1.45,i.cz+i.dz*1.45,i.dx?9:18,i.dx?18:9,8,"station"]),_i=[[[0,-46],[0,-83],[-12,-123],[-63,-148],[-130,-165],[-205,-170],[-260,-170],[-299,-173],[-332,-201],[-345,-266],[-319,-330],[-324,-381],[-324,-425],[-324,-469],[-288,-548],[-332,-617],[-305,-681],[-305,-728]],[[142,-46],[142,-87],[161,-125],[217,-149],[308,-158],[374,-186],[410,-218],[412,-251],[412,-284]]].map((i,e)=>{let t=new Wr(i.map(([n,r])=>new V(n,0,r)));return t.arcLengthDivisions=1200,t.getSpacedPoints(Math.ceil(t.getLength()/5)).map(({x:n,z:r},s)=>({x:n,z:r,i:s,j:e}))}),Zl=new Map,Zp=(i,e)=>Math.floor(i/32)*1024+Math.floor(e/32);for(let i of _i)for(let e of i)for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++){let r=Zp(e.x+32*t,e.z+32*n);Zl.has(r)||Zl.set(r,[]),Zl.get(r).push(e)}function yh(i,e){let t=1/0,n;for(let r of Zl.get(Zp(i,e))||[]){let s=(i-r.x)**2+(e-r.z)**2;s<t&&(n=r,t=s)}return n}function mr(i,e,t=!1){let n=yh(i,e);if(!n)return 1/0;let r=1/0;for(let s of[n.i-1,n.i+1]){let o=_i[n.j][s];if(!o)continue;let a=o.x-n.x,l=o.z-n.z,c=i-n.x,u=e-n.z,h=Math.min(1,Math.max(0,(a*c+l*u)/(a*a+l*l)));r=Math.min(r,Math.hypot(c-h*a,u-h*l)-(t?8.1:n.j?5:6))}for(let s of An)r=Math.min(r,Math.hypot(i-s.cx,e-s.cz)-(t?31.5:13.5));return r}function Jp(i,e){return An.find(t=>Math.hypot(i-t.cx,e-t.cz)<40)?.name||(i>85?"Viaduc de Doraluna":e<-506?"Route des cimes":e<-246?"Vall\xE9e de Copperhay":"Route du port")}function Jl(i,e,t,n){if(!e)return[];if(i.z>=-48&&e.z>=-48)return t(i,e);let r=i.z<-48?yh(i.x,i.z):null,s=e.z<-48?yh(e.x,e.z):null,o=[];r&&s&&r.j===s.j?(o=_i[r.j].slice(Math.min(r.i,s.i),Math.max(r.i,s.i)+1),r.i>s.i&&o.reverse()):(r&&o.push(..._i[r.j].slice(0,r.i+1).reverse()),s&&o.push(..._i[s.j].slice(0,s.i+1)));let a=[],l=i;for(let c of[...o,e]){if(c!==e&&n&&!n(c.x,c.z))continue;let u=n||l.z>=-46&&c.z>=-46?t(l,c):[c];if(!u.length)return[];a.push(...u),l=c}return a}var Mh=i=>An.filter(e=>i.stamps&e.bit).length;function Kp(i,e,t,n){return!i.ticket||i.home||e.seat||e.door||Math.hypot(t.x-i.x,t.z-i.z)>1.8||!!t.bit==!!n.bit?!1:(Object.assign(i,{x:n.x,z:n.z,angle:n.face??-Math.PI/2,mins:i.mins+(t.time||n.time)}),i.yaw=Math.PI-i.angle,!0)}function bh(i,e,t,n,r){i.beginPath();for(let s of t)i.lineTo(...e(s.x,s.z));i.lineWidth=n,i.strokeStyle=r,i.stroke()}function no(i,e,t,n,r){i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()}function Sh(i,e,t,n=!1){i.save(),i.lineCap=i.lineJoin="round",n&&bh(i,e,_i[0],85*t,"#7eb7a2");for(let r of An)no(i,...e(r.cx,r.cz),32*t,"#e1c49b");for(let[r,s]of[[17,"#e1c49b"],[11,"#58616a"],[.45,"#ffe4a8"]]){for(let o of _i)bh(i,e,o,r*t,s);if(r===11)for(let o of An)no(i,...e(o.cx,o.cz),13.55*t,s)}i.fillStyle="#884838";for(let[r,s,o,a]of to)i.fillRect(...e(r-o/2,s-a/2),o*t,a*t);i.restore()}function $p(i,e,t,n,r,s){let o=i.getContext("2d"),a=.94,l=(u,h)=>[484+(u-28)*a,434+(h+355)*a];o.fillStyle="#145663",o.fillRect(0,0,968,868),Sh(o,l,a,!0),o.fillStyle="#dfbf94",o.fillRect(...l(-33,-50),192*a,99*a),n?.length&&bh(o,l,[e,...n],5,"#ffcc57");let c=[...An,{name:"Miraluz",x:63,z:0,icon:"M"}];o.font="bold 30px sans-serif",o.textBaseline="middle";for(let u of c){let[h,f]=l(u.x,u.z),d=u.x<0?1:-1;no(o,h,f,27,"#102b36"),no(o,h,f,23,u.id===t?"#ffcd56":"#fff1cc"),o.textAlign="center",o.fillStyle="#102b36",o.fillText(e.stamps&u.bit?"\u2713":u.icon,h,f+2),o.textAlign=d===1?"left":"right",o.lineWidth=9,o.strokeStyle="#123642",o.fillStyle="#fff1cc",o.strokeText(u.name,h+d*36,f),o.fillText(u.name,h+d*36,f)}no(o,...l(e.x,e.z),11,"#122c36"),no(o,...l(e.x,e.z),8,"#69ffe7"),i.onclick=u=>{let h=i.getBoundingClientRect();for(let f of c){let[d,g]=l(f.x,f.z),x=((u.clientX-h.left)*968/h.width-d)*(f.x<0?1:-1);if(Math.abs((u.clientY-h.top)*868/h.height-g)<39&&x>=-36&&x<44+o.measureText(f.name).width)return f.id?r(f.id):s()}}}function Yr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Mt,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Qp(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=Qp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Qp(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.array.length}let o=new e(s),a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;let l=new Bt(o,t,n);return r!==void 0&&(l.gpuType=r),l}function Th(i,e){if(e===Ip)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===$o||e===Xl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===$o)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Kl=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=pr.extractUrlBase(e);o=pr.resolveURL(c,this.path)}else o=pr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Jo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===rm){try{o[ft.KHR_BINARY_GLTF]=new Xh(e)}catch(h){r&&r(h);return}s=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new $h(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case ft.KHR_MATERIALS_UNLIT:o[h]=new Ch;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[h]=new qh(s,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[h]=new Yh;break;case ft.KHR_MESH_QUANTIZATION:o[h]=new jh;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Xy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rh=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new He(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],$t);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ks(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new kl(u),c.distance=h;break;case"spot":c=new Bl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,xr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ch=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(e,t,n){let r=[];e.color=new He(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],$t),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,xt))}return Promise.all(r)}},Ph=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Lh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(a,a)}return Promise.all(s)}},Ih=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],$t)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,xt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],$t),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Fh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],$t),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,xt)),Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Bh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},kh=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Vh=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hh=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gh=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},Wh=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let x=new Ze,p=new V,m=new Zt,y=new V(1,1,1),_=new Gs(g.geometry,g.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&y.fromBufferAttribute(l.SCALE,b),_.setMatrixAt(b,x.compose(p,m,y));for(let b in l)if(b==="_COLOR_0"){let S=l[b];_.instanceColor=new Gr(S.array,S.itemSize,S.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);Nt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},rm="glTF",Qo=12,em={JSON:1313821514,BIN:5130562},Xh=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Qo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Qo,s=new DataView(e,Qo),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===em.JSON){let c=new Uint8Array(e,Qo+o,a);this.content=n.decode(c)}else if(l===em.BIN){let c=Qo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Jh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Jh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=io[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}h(d)},a,c,$t,f)})})}},Yh=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},jh=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},$l=class extends hr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,x=g-c,p=-2*d+3*f,m=d-f,y=1-p,_=m-f+h;for(let b=0;b!==a;b++){let S=o[x+b+a],w=o[x+b+l]*u,C=o[g+b+a],T=o[g+b]*u;s[b]=y*S+_*w+p*C+m*T}return s}},qy=new Zt,Zh=class extends $l{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return qy.fromArray(s).normalize().toArray(s),s}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tm={9728:Jt,9729:on,9984:tl,9985:hh,9986:Lo,9987:gi},nm={33071:yn,33648:zo,10497:si},Ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Yy={CUBICSPLINE:void 0,LINEAR:kr,STEP:Bs},wh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),i.DefaultMaterial}function jr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zy(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Jy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ky(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Eh(t.attributes):e=i.indices+":"+Eh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Eh(i.targets[n]);return e}function Eh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Kh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $y(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Qy=new Ze,$h=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,s=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||r&&s<98?this.textureLoader=new Zs(this.options.manager):this.textureLoader=new Vl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return jr(s,a,r),xr(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(pr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Ah[r.type],a=io[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Bt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Ah[r.type],c=io[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,p;if(d&&d!==h){let m=Math.floor(f/d),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,_=t.cache.get(y);_||(x=new c(a,m*d,r.count*d/u),_=new Hs(x,d/u),t.cache.add(y,_)),p=new Hr(_,l,f%d/u,g)}else a===null?x=new c(r.count*l):x=new c(a,f,r.count*l),p=new Bt(x,l,g);if(r.sparse!==void 0){let m=Ah.SCALAR,y=io[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,S=new y(o[1],_,r.sparse.count*m),w=new c(o[2],b,r.sparse.count*l);a!==null&&(p=new Bt(p.array.slice(),p.itemSize,p.normalized));for(let C=0,T=S.length;C<T;C++){let v=S[C];if(p.setX(v,w[C*l]),l>=2&&p.setY(v,w[C*l+1]),l>=3&&p.setZ(v,w[C*l+2]),l>=4&&p.setW(v,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=tm[f.magFilter]||on,u.minFilter=tm[f.minFilter]||gi,u.wrapS=nm[f.wrapS]||si,u.wrapT=nm[f.wrapT]||si,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let p=new an(x);p.needsUpdate=!0,f(p)}),t.load(pr.resolveURL(h,s.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),h.userData.mimeType=o.mimeType||$y(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new jo,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Yo,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Et}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let h=r[ft.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],$t),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,xt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Wt);let u=s.alphaMode||wh.OPAQUE;if(u===wh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===wh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Le(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==_t){let h=s.emissiveFactor;a.emissive=new He().setRGB(h[0],h[1],h[2],$t)}return s.emissiveTexture!==void 0&&o!==_t&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,xt)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),xr(h,s),t.associations.set(h,{materials:e}),s.extensions&&jr(r,h,s),h})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return im(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Ky(c),h=r[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=im(new Mt,c,t),r[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?jy(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],p=o[d],m,y=c[d];if(p.mode===jn.TRIANGLES||p.mode===jn.TRIANGLE_STRIP||p.mode===jn.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new yl(x,y):new st(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===jn.TRIANGLE_STRIP?m.geometry=Th(m.geometry,Xl):p.mode===jn.TRIANGLE_FAN&&(m.geometry=Th(m.geometry,$o));else if(p.mode===jn.LINES)m=new bl(x,y);else if(p.mode===jn.LINE_STRIP)m=new Ws(x,y);else if(p.mode===jn.LINE_LOOP)m=new Sl(x,y);else if(p.mode===jn.POINTS)m=new Tl(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Jy(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),xr(m,s),p.extensions&&jr(r,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&jr(r,h[0],s),h[0];let f=new dt;s.extensions&&jr(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Gt(Op.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new cr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Ze;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ml(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],g=r.samplers[d.sampler],x=d.target,p=x.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],p=h[4],m=[];for(let y=0,_=f.length;y<_;y++){let b=f[y],S=d[y],w=g[y],C=x[y],T=p[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let v=n._createAnimationTracks(b,S,w,C,T);if(v)for(let M=0;M<v.length;M++)m.push(v[M])}return new js(s,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Qy)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new Xo:c.length>1?u=new dt:c.length===1?u=c[0]:u=new Nt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),xr(u,s),s.extensions&&jr(n,u,s),s.matrix!==void 0){let h=new Ze;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new dt;n.name&&(s.name=r.createUniqueName(n.name)),xr(s,n),n.extensions&&jr(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof Tn||f instanceof an)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];gr[s.path]===gr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(gr[s.path]){case gr.weights:c=zi;break;case gr.rotation:c=xi;break;case gr.position:case gr.scale:c=Bi;break;default:n.itemSize===1?c=zi:c=Bi;break}let u=r.interpolation!==void 0?Yy[r.interpolation]:kr,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+gr[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Kh(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof xi?Zh:$l;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function eM(i,e,t){let n=e.attributes,r=new Wn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){let u=Kh(io[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new V,l=new V;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Kh(io[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new Un;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function im(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Jh[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return gt.workingColorSpace!==$t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),xr(i,e),eM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Zy(i,e.targets,t):i})}var ea=158,vi=[52,96,142],Vi=[[-41,4],[-19.75,4.25],[17,4.5],[39.5,4]],_r=[[38,-35,11,18,14,"hotel"],[39,-2,10,19,9,"salon"],[38,34,11,19,10,"cafe"],[66,-30.5,13,9,10,"florist"],[82,-30.5,14,9,17,"suites"],[73,7,23,7,5.5,"market"],[73,-6,5.4,5.4,2.4,"fountain"],[66,28.5,12,10,8,"bakery"],[82,28.5,13,10,13,"post"],[119,-30.5,27,9.5,7,"gym"],[111,-1.5,13,19,22,"bank"],[128,-1.5,12,19,10,"auto"],[119,29,28,10,12,"radio"],[153,-30,7,22,15,"east"],[153,-1,7,17,19,"east"],[153,30,7,24,11,"east"]],ec=[...vi.flatMap(i=>[-25.6,23.1].map(e=>[i-6.2,e,.17,.17,6,"lamp"])),...[-1,1].flatMap(i=>[[73+i*5.87,3.01,9.32,1.08,1.25,"fruit"],[119+i*5.7,-25.1,.56,.56,2.1,"bag"]])],Hi=[36,44,60,86,104,135,148].flatMap(i=>[-13.65,10.96].map(e=>[i,e])),tf=(i,e)=>e<-48?Jp(i,e):i<32?"Front de mer":i<96?"Las Flores":"Santa Luz",nf={market:{x:73,z:1.55,name:"March\xE9 Las Flores",short:"March\xE9",icon:"F",task:"Retrouver Rosa au march\xE9",act:"Parler \xE0 Rosa",face:0},gym:{x:119,z:-24.5,name:"Boxe Santa Luz",short:"Boxe",icon:"G",task:"R\xE9cup\xE9rer la cassette",act:"Voir le coach",face:Math.PI},radio:{x:119,z:22.8,name:"Radio Sol 97.7",short:"Radio",icon:"S",task:"Livrer la cassette \xE0 Radio Sol",act:"Sonner au studio",face:0}};function om(i,e){if(e<-48)return mr(i,e);let t=Math.min(Math.abs(i)-6,Math.abs(e-17)-4.5,Math.abs(e+19.75)-4.25,Math.max(Math.abs(Math.abs(i)-27.18)-2.11,-19.75-e,e-17));return i<44?t:Math.min(t,Math.abs(i-52)-5,Math.abs(i-96)-5,Math.abs(i-142)-5,Math.max(52-i,i-142,Math.min(Math.abs(e+41),Math.abs(e-39.5))-4))}var rf=[];function Qh(i,e,t,n){rf.push([{x:i,z:e},{x:t,z:n}])}var Ql=[-27.18,0,27.18,...vi];for(let[i]of Vi){let e=i===-41||i===39.5;for(let t=e?3:0;t<Ql.length-1;t++)Qh(Ql[t],i,Ql[t+1],i);e||Qh(142,i,148,i)}for(let i of Ql){let e=i===0?[-46,-19.75,17,46]:i<32?[-19.75,17]:[-41,-19.75,17,39.5];for(let t=1;t<e.length;t++)Qh(i,e[t-1],i,e[t])}var ef=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function sm(i){let e,t=1/0;for(let n of rf){let[r,s]=n,o={x:Math.min(s.x,Math.max(r.x,i.x)),z:Math.min(s.z,Math.max(r.z,i.z))},a=ef(o,i);a<t&&(t=a,e={pair:n,q:o})}return e}function ta(i,e){return Jl(i,e,tM)}function tM(i,e){if(!e)return[];let t=sm(i),n=sm(e===nf.market?{x:i.x<75?52:96,z:1.55}:e);if(t.pair===n.pair)return[t.q,n.q,e];let r=a=>a.x+":"+a.z,s=new Set,o=[{p:t.q,c:0,path:[]}];for(;o.length;){o.sort((u,h)=>h.c-u.c);let{p:a,c:l,path:c}=o.pop();if(!s.has(r(a))){if(s.add(r(a)),c=[...c,a],a===n.q||ef(a,n.q)<.001)return[...c,e];for(let u of rf)if(!(!(a===t.q&&u===t.pair)&&!u.some(h=>r(h)===r(a))))for(let h of u===n.pair?[n.q]:u)s.has(r(h))||o.push({p:h,c:l+ef(a,h),path:c})}}return[]}var Rt={motel:{x:-11.65,z:-1.6,name:"Motel Palmera",short:"Motel",icon:"M",task:"Trouver une chambre",act:"Entrer au motel",price:24},phone:{x:10,z:-10.5,name:"Cabine t\xE9l\xE9phonique",short:"Cabine",icon:"T",task:"Appeler la maison",act:"D\xE9crocher"},vinyl:{x:11.55,z:-34,name:"Disques Mar\xE9a",short:"Disquaire",icon:"D",task:"Chercher du travail",act:"Parler \xE0 In\xE9s"},diner:{x:11.6,z:4.7,name:"Diner Bluebird",short:"Diner",icon:"R",task:"Manger au Bluebird",act:"Lire le menu",price:6},station:{x:-11.6,z:33,name:"Gare routi\xE8re",short:"Gare",icon:"B",task:"Acheter le pass",act:"Au guichet",price:10},pier:{x:-30,z:17,name:"Quai des P\xE9licans",short:"Quai",icon:"Q",task:"Regarder la baie",act:"Sur le quai"},...nf,...eo},vr=[[-18.8,34,11.6,23,5.1,"depot"],[-19,-1.7,12,25,9.3,"motel"],[-19,-35.7,12,19,12,"club"],[19,34.1,12,22,10,"cinema"],[18.4,5.1,10.8,12.4,4.7,"diner"],[19,-8.7,12,11,8.4,"bar"],[19,-35.7,12,19,7.4,"shop"]],wn=[[-4.7,38,2.1,10.4,"bus"],[-4.74,24,1.96,4.85,0],[-4.74,7.6,1.96,4.85,2],[-4.74,-11,1.96,4.85,3],[4.74,-2.5,1.96,4.85,1],[4.74,-37.4,1.96,4.85,4],[4.74,31,1.96,4.85,0],[-4.74,-30,1.96,4.85,5],[4.74,42,1.96,4.85,2]],Fn=wn.map(i=>[...i]),Zn=[],yr=[];for(let i of[-1,1]){for(let e of[-44,-32,-14,0,10,26,43])Zn.push([i*6.92,e+.38*i]);for(let e of[-38,-7,7,31])yr.push([i*6.42,e]);for(let e of[-45,-39,-28,-12,-4,6,25,35,44])Zn.push([i*(Math.abs(e)<14?30.9:28.7),e+.5*i])}var Zr=[[-8.3,29],[-8.3,-10.9],[8.3,37],[8.3,-30],[-29.7,5],[-29.7,-8]],ro=[...to,...vr,..._r,...ec,...Hi.map(([i,e])=>[i,e,.56,.56]),...wn,...Zn.map(([i,e])=>[i,e,.56,.56]),...yr.map(([i,e])=>[i,e,.29,.29]),...Zr.map(([i,e])=>[i,e,.68,2.05]),[11.15,-10.52,1,1.1],[12.35,1,1.25,1.55],[12.35,8.5,1.25,1.55],[-11.65,5.6,.4,.4],[-11.65,-.9,.4,.4],[-11.65,-10.9,.4,.4],...Array.from({length:6},(i,e)=>[11.3,-49+e*17,.22,.22])],tc=[[-1,-1.98,.16,3.05],[-1,2.6,.16,1.96],[-4.75,-1.45,1.95,3.03],[-2.78,-2.42,1.6,1],[-5,1.6,1.25,.76],[2.46,-2.6,6.1,1.25],[2,-.5,2.25,1.25],[5.3,-1.36,1.2,1.2],[-1.72,-1.7,.42,.42]],sf=[[-2.75,-1.05,"Ouvrir le carnet bleu","Lire"],[-3.88,1.45,"Fermer le sac de sport","Fermer le sac"],[2,.82,"Prendre le caf\xE9 avec maman","S\u2019asseoir"],[4.28,-.48,"D\xE9crocher le t\xE9l\xE9phone rouge","D\xE9crocher"],[5,1.75,"Dire au revoir et partir","Ouvrir la porte"]].map(([i,e,t,n])=>({x:i,z:e,task:t,act:n,icon:"\u2726",name:t})),ot=(i,e,t)=>Math.max(e,Math.min(t,i)),pt=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),St=(i,e,t)=>i+(e-i)*t,zn=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t;function pn(i,e,t=!1,n=t?.25:.31){if(t==="shop")return jl(i,e);if(!t&&e<-48){if(mr(i,e,!0)>0)return!1}else if(i<(t?-5.55:-31.1)||i>(t?5.55:ea)||Math.abs(e)>(t?3.04:48))return!1;for(let r of t?tc:ro)if(Math.abs(i-r[0])<r[2]*.5+n&&Math.abs(e-r[1])<r[3]*.5+n)return!1;return!0}function na(i,e,t){let n=t?.25:.31,r=e.x-i.x,s=e.z-i.z;if(!t&&Math.min(i.z,e.z)<-48){let o=Math.ceil(Math.hypot(r,s)/.4);for(let a=1;a<o;a++)if(i.z+s*a/o<-48&&mr(i.x+r*a/o,i.z+s*a/o,!0)>0)return!1}for(let o of t?tc:ro){let a=o[0]-i.x,l=o[1]-i.z,c=o[2]*.5+n,u=o[3]*.5+n;if(!r&&Math.abs(a)>=c||!s&&Math.abs(l)>=u)continue;let h=0,f=1;if(r){let d=a/r,g=c/Math.abs(r);h=Math.max(h,d-g),f=Math.min(f,d+g)}if(s){let d=l/s,g=u/Math.abs(s);h=Math.max(h,d-g),f=Math.min(f,d+g)}if(h<f-1e-10)return!1}return!0}function Jr(i,e,t=!1){return t?am(i,e,!0):pn(e.x,e.z)?pt(i,e)<35&&na(i,e,!1)?[e]:Jl(i,e,am,pn):[]}function am(i,e,t=!1){if(!pn(e.x,e.z,t))return[];if(na(i,e,t))return[e];let n=t?.19:.66,r=[{x:i.x,z:i.z,u:0,v:0,c:0,f:0}],s=new Set,o=new Map;for(let a=0;a<5e4&&r.length;a++){let l=0;for(let h=1;h<r.length;h++)r[h].f<r[l].f&&(l=h);let c=r[l];r[l]=r[r.length-1],r.pop();let u=c.u*4096+c.v;if(!s.has(u)){if(s.add(u),pt(c,e)<n*5&&na(c,e,t)){let h=[e];for(;c.prev;)h.push({x:c.x,z:c.z}),c=c.prev;let f=[],d=i;for(;h.length;){let g=0;for(;g<h.length-1&&!na(d,h[g],t);)g++;d=h[g],f.push(d),h.length=g}return f}for(let[h,f]of[[1,0],[-1,0],[0,1],[0,-1],[-1,1],[1,1],[-1,-1],[1,-1]]){let d=c.u+h,g=c.v+f,x=i.x+d*n,p=i.z+g*n,m=d*4096+g;if(s.has(m)||!pn(x,p,t)||!na(c,{x,z:p},t))continue;let y=c.c+Math.hypot(h,f)*n;y>=(o.get(m)??1/0)||(o.set(m,y),r.push({x,z:p,u:d,v:g,c:y,f:y+Math.hypot(x-e.x,p-e.z)*1.23,prev:c}))}}}return[]}function so(i=!1,e=-1){return{version:2,home:i,choice:e,x:i?-3:-9.45,z:i?.5:36.4,angle:i?2.9:Math.PI,yaw:0,mins:i?346:1112,money:40,step:0,room:!1,call:!1,job:"none",meal:!1,ticket:!1,view:!1}}function oo(i){return i.home?"home":i.room?i.call?i.job==="none"?"vinyl":i.job==="carry"?"motel":i.runTape===1?"gym":i.runTape===2?"radio":null:"phone":"motel"}var bn=(i,e)=>e==="home"?sf[i.step]:Rt[e],Kr=(i,e)=>e==="station"&&i.ticket?"Prendre le car":e==="motel"&&i.job==="carry"?"Livrer les disques au motel":bn(i,e)?.task||(i.z<-48?"Explorer Santa Velora":"Explorer Miraluz");function li(i,e){let t=n=>{i.money-=n};if(i.home)return!1;if(e==="motel"&&!i.room&&i.money>=24)t(24),i.room=!0;else if(e==="phone"&&i.room&&!i.call)i.call=!0;else if((e==="carry"||e==="auto")&&i.call&&i.job==="none")i.job=e,e==="auto"&&(t(-8),i.mins+=18);else if(e==="deliver"&&i.job==="carry")i.job="done",t(-12);else if(e==="diner"&&!i.meal&&i.money>=6)i.meal=!0,t(6),i.mins+=6;else if(e==="station"&&!i.ticket&&i.money>=10)i.ticket=!0,t(10);else if(e==="takeRun"&&!i.runTape&&["done","auto"].includes(i.job))i.runTape=1;else if(e==="getTape"&&i.runTape===1)i.runTape=2;else if(e==="airTape"&&i.runTape===2)i.runTape=3,t(-15);else if(e==="pier"&&!i.view)i.view=!0;else return!1;return!0}var of=["Maman n\u2019a pas cru ton histoire de cl\xE9s.","Ta s\u0153ur a compris que tu cachais quelque chose.","Maman a promis de rentrer avec Ruth."],lm=[[["Maman","Attends. Ta s\u0153ur reste avec moi. Tu peux r\xE9p\xE9ter ce que le type de la station voulait ce matin ?"],["Jayley","\u2026 C\u2019\xE9tait pas la station."],["Ta s\u0153ur","On sait, Jay. On voulait juste que tu nous le dises."]],[["Ta s\u0153ur","Maman croit que je vais chercher un crayon. Alors t\u2019as trente secondes. C\u2019\xE9tait qui, le type au t\xE9l\xE9phone ?"],["Jayley","Quelqu\u2019un qui voulait me faire peur."],["Ta s\u0153ur","\xC7a a march\xE9 sur moi. La prochaine fois, fais-moi rire apr\xE8s."]],[["Maman","Je suis rentr\xE9e avec Ruth. Elle a pris deux rues de plus pour v\xE9rifier que personne ne nous suivait."],["Jayley","Tu lui diras merci."],["Maman","Je lui dirai quand elle aura fini de piquer dans ton g\xE2teau. Tu as un toit, au moins ?"],["Jayley","Chambre douze. Et la mer, si je me penche beaucoup."]]];function ia(i){return i?.version===2&&(i.stamps===void 0||Number.isInteger(i.stamps)&&i.stamps>=0&&i.stamps<=15)&&Number.isInteger(i.step)&&i.step>=0&&i.step<5&&Number.isInteger(i.choice)&&i.choice>=(i.home&&i.step>=4||i.call?0:-1)&&i.choice<3&&[i.x,i.z,i.mins,i.yaw,i.angle,i.money].every(Number.isFinite)&&pn(i.x,i.z,i.home)&&["auto","carry","none","done"].includes(i.job)&&(!i.call||i.room)&&(!i.home||!i.room)&&(i.job==="none"||i.call)&&[void 0,0,1,2,3].includes(i.runTape)&&(!i.runTape||["done","auto"].includes(i.job))&&i.money===(i.runTape===3?15:0)+40-24*i.room-6*i.meal-10*i.ticket+(i.job==="auto"?8:i.job==="done"?12:0)}function cm(){let i=new dt,e=new kt,t={};function n(d,g,x,p,m,y,_,b=i){let S=new st(e,t[_]??=new Et({color:_}));return S.scale.set(p,m,y),S.position.set(d,g,x),b.add(S),S.castShadow=S.receiveShadow=!0,S}let r=10180152,s=5254697,o=16770477,a=2389111,l=13121832;n(0,-.24,0,12.3,.46,7.3,s);for(let d=0;d<24;d++)for(let g=0;g<14;g++)n(d/2-5.75,-.035,g/2-3.25,.497,.07,.497,d<10?[13142357,12090442][d%2]:[15320215,5470324][(d+g)%2]);for(let d=0;d<48;d++)n(d/4-5.875,1.35,-3.56,.248,2.7,.18,d%2?r:11233350);for(let d of[-3.6,2.4]){n(d,1.65,-3.41,2.6,1.7,.14,s),n(d,1.65,-3.3,2.42,1.55,.1,10082012);for(let g=-1;g<2;g++)n(d+g*.72,1.25,-3.23,.86,.81,.04,4351096).rotation.z=.76;n(d,1.1,-3.17,2.45,.42,.04,a),n(d,1.68,-3.12,.07,1.55,.07,o),n(d,1.7,-3.12,2.43,.07,.07,o)}n(-1,1,-2,.15,2,3,s),n(-1,.52,2.55,.15,1.04,1.9,s),n(-4.75,.28,-1.45,1.85,.56,3,o),n(-4.75,.63,-2.46,1.34,.2,.6,16774106),n(-4.75,.58,-1.12,1.91,.16,2.05,a);for(let d=0;d<5;d++)n(-4.75,.67,-1.85+d*.35,1.91,.02,.055,15706188);n(-2.78,.41,-2.42,1.6,.82,1,r),n(-2.75,.88,-2.3,.65,.1,.76,1200485).rotation.y=-.2,n(-4.6,.02,1.75,2.6,.03,2,10763818);for(let d of[1,2.5])n(-4.6,.042,d,2.55,.02,.08,o);n(-5,.32,1.6,1.25,.57,.76,3752245);for(let d of[-5.35,-4.65])n(d,.33,1.6,.09,.59,.79,s);n(.12,1,-2.56,1.3,2,1.25,o),n(.6,1.22,-1.9,.09,.5,.1,s);for(let d=0;d<5;d++)n(1.34+d*.74,.5,-2.65,.71,1,1,r),n(1.34+d*.74,.75,-2.12,.24,.055,.05,s);n(2.82,1.04,-2.65,3.8,.12,1.12,o),n(2,.78,-.5,2.25,.15,1.25,r);for(let d of[1.1,2.9])for(let g of[-1,0])n(d,.39,g,.11,.78,.11,s);for(let d of[1.56,2.3])n(d,.98,-.38,.22,.26,.22,o),n(d,1.12,-.38,.16,.01,.16,s);n(5.3,.55,-1.36,1.2,1.1,1.2,r),n(5.25,1.2,-1.36,.63,.22,.58,l),n(5.25,1.39,-1.51,.85,.17,.22,l),n(5.88,1.15,1.7,.18,2.3,1.65,a),n(5.73,1,2.2,.17,.15,.15,o);function c(d,g,x,p,m){let y=new dt;i.add(y),y.position.set(d,0,g);let _=14256990,b=(...S)=>n(...S,y);y.feet=[];for(let S of[-1,1])y.feet.push(b(S*.135,.36,0,.24,.72,.28,2507101)),b(S*.135,.095,.04,.255,.18,.4,o),b(S*.33,.97,0,.16,.61,.23,_),m&&b(S*.33,1.1,0,.18,.4,.27,x);b(0,1,0,.54,.67,.34,x),b(0,1.55,0,.43,.45,.4,_),b(0,1.8,0,.52,.2,.47,p),b(0,1.57,-.18,.52,m?.67:.51,.19,p);for(let S of[-1,1])b(.11*S,1.6,.21,.05,.05,.02,s);return m||b(0,1.47,.22,.23,.06,.03,p),y.scale.setScalar(m?.91:1),y}let u=c(-1.72,-1.7,15375657,6895902,1),h=c(2,-1.68,a,s,1);h.visible=!1;let f=new Map;for(let d of i.children.slice())if(d.isMesh){d.updateMatrix();let g=d.geometry.clone().applyMatrix4(d.matrix),x=f.get(d.material)||[];f.set(d.material,x),x.push(g),i.remove(d)}for(let[d,g]of f){let x=new st(Yr(g),d);x.receiveShadow=!0,x.castShadow=!0,i.add(x)}return{root:i,mom:h,sis:u}}var nM="Une photo de vous trois au lac, gliss\xE9e devant un dessin de la maison. Au dos, ta s\u0153ur a \xE9crit \xAB Pour que tu te rappelles qui a pris la photo. \xBB",um=["La station. Ils retrouvent plus les cl\xE9s.","Un type qui voulait savoir d\u2019o\xF9 je tiens mon charme. J\u2019ai prot\xE9g\xE9 ta vie priv\xE9e.","Il conna\xEEt tes horaires. Il veut que je sache que vous \xEAtes encore l\xE0 quand je serai parti."],hm=["Tu viens de leur dire de me laisser en dehors de \xE7a.","T\u2019as deux minutes pour en trouver une meilleure.","Je rentrerai avec Ruth. Appelle ce soir, m\xEAme si c\u2019est pour me dire que t\u2019as peur."],iM=["Ta m\xE8re range sa tasse encore pleine. Elle te laisse ouvrir la porte.","Ta s\u0153ur rit, puis te serre le bras quand maman se retourne.","Ta m\xE8re note un deuxi\xE8me num\xE9ro au dos du billet te prend contre elle."];function fm(i,e){return[[["Ta s\u0153ur","Si maman demande, t\u2019\xE9tais d\xE9j\xE0 r\xE9veill\xE9. Ouvre le carnet. Doucement."],["Le cadeau",nM],["Jayley","T\u2019as encore mis ton doigt devant l\u2019objectif."],["Ta s\u0153ur","T\u2019auras qu\u2019\xE0 revenir en faire une autre."]],[["Le sac","Un jean, deux t-shirts, ton carnet. Dans la poche int\xE9rieure, un aller simple pour Miraluz et 40 dollars. Tu entends les cl\xE9s de maman."]],[["Maman","Il te reste combien, une fois le car pay\xE9 ?"],["Jayley","Quarante."],["Maman","Et pour revenir ?"],["Jayley","Tu pourrais au moins attendre que je parte avant de me faire revenir."],["Maman","Elle te tend ses pourboires. Tu lui refermes les doigts dessus."],["Jayley","Garde \xE7a pour son dossier d\u2019inscription."],["Maman","Alors appelle ce soir. M\xEAme si t\u2019as rien \xE0 raconter."]],[["Une voix famili\xE8re","T\u2019as oubli\xE9 un truc, Parker."],["Jayley","J\u2019ai rendu les cl\xE9s hier."],["La voix","Ta m\xE8re finit \xE0 cinq heures le jeudi. C\u2019est long, le chemin du retour \xE0 pied."],["Jayley","Tu la laisses en dehors de \xE7a."]],[["Sur le seuil",iM[e]],["Ta s\u0153ur","H\xE9, Jay ! La prochaine photo, c\u2019est toi qui la prends."]]][i]}var{abs:ci,min:ao,max:lo,sin:ic,cos:rM,hypot:nc,sqrt:sM,PI:$r,exp:yi}=Math,n2=2*$r,oM=1.69,dm=4.48,af=9.81;function mt(i,e,t){let n=ot((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Mr(i,e){return om(i,e)}function Gi(i,e,t=!1){if(t)return 0;let n=Mr(i,e);return n<-.085?-.115:n<.118?.027:0}function cf(i){if(i.home)return 0;let e=Mr(i.x,i.z);return-.115+.115*mt(-.23,.23,e)}function Mi(i){return{vx:0,vz:0,speed:0,facing:i.angle,base:cf(i),y:cf(i),vy:0,turn:0,phase:.22,duty:.6,stride:1.45,effort:0,pace:0,tilt:0,bank:0,brake:0,airborne:!1,load:0,landing:0,cooldown:0,travel:0,windup:0,flight:0,airTime:0,vault:null,events:[],takeoff:0,leg:1,jumpSpeed:0,walked:0,braced:0}}function rc(i){!i.airborne&&!i.vault&&(i.vx=i.vz=i.speed=0,i.windup=0,i.load=0)}function uf(i,e=ic(i.angle),t=rM(i.angle)){if(i.home||ci(e)<.73||ci(t)>.58)return null;let n=Math.sign(e);for(let r of Zr){let s=n*(r[0]-i.x);if(s<.644||s>1.67||ci(r[1]-i.z)>.952)continue;let o=r[0]+1.2*n;if(!pn(o,i.z))continue;let a=!0;for(let c=1;c<=28&&a;c++){let u=St(i.x,o,c/28);for(let h of ro)if((h[0]!==r[0]||h[1]!==r[1])&&ci(h[0]-u)<h[2]*.5+.32&&ci(h[1]-i.z)<h[3]*.5+.32){a=!1;break}}let l=lo(0,.866-s);if(a&&pn(i.x-n*l,i.z))return{from:i.x,to:o,d:n,bench:r[0],z:i.z,back:l}}return null}function pm(i,e){return e.home||i.airborne||i.windup>0||i.cooldown>0||i.vault?!1:(i.vault=uf(e),i.windup=i.vault?.116:i.speed>2?.084:.143,i.prep=i.windup,i.leg=i.phase>.5?-1:1,i.jumpSpeed=i.speed,i.load=0,i.vault&&(i.vx=i.vz=0,i.facing=i.vault.d*$r/2),!0)}function lf(i,e,t,n){if(!pn(i,e,t.home))return!1;if(!t.home&&n){for(let r of n)if(ci(i-r.x)<1.238&&ci(e-r.z)<2.732&&(ci(t.x-r.x)>=1.238||ci(t.z-r.z)>=2.732))return!1}return!0}function aM(i,e,t,n){let r=e.x,s=e.z,o=e.angle,a=i.speed,l=n.point,c=l?l.x-e.x:n.x||0,u=l?l.z-e.z:n.z||0,h=nc(c,u),f=l?1:ot((h-.11)/.89,0,1),d=e.home?1.98:n.run||l?dm:oM,g=d*f,x=h>1e-4?Math.atan2(c,u):e.angle;if(l&&(g=ao(g,sM(2*(n.final?14:23)*h))),i.vault){if(e.angle=zn(e.angle,i.vault.d*$r/2,1-yi(-27*t)),i.airborne){let S=ao(1,(i.airTime+t)/i.flight),{from:w,to:C,bench:T,z:v}=i.vault,M=w-i.vault.back*i.vault.d;e.x=St(M,C,mt(0,1,S))+(T-(M+C)*.5)*ic($r*S)**2,e.z=v}}else{let S=l?h>1e-10:h>1e-4&&f>.001,w=S?c/h:0,C=S?u/h:0;if(l){let L=a+ot(g-a,-22*t,12*t),F=ao(h,L*t);i.vx=w*F/t,i.vz=C*F/t}else{let L=w*i.vx+C*i.vz,z=(!S||L<0||g<a?16.8:a<1.6?12.4:8.7)*t;i.airborne&&(z=t*(S?3.6:.55));let N=w*g-i.vx,O=C*g-i.vz,U=ao(1,z/lo(1e-8,nc(N,O)));i.vx+=N*U,i.vz+=O*U}let T=e.x+t*i.vx,v=e.z+t*i.vz,M=l?null:n.cars;if(lf(T,v,e,M)?(e.x=T,e.z=v):(lf(T,e.z,e,M)?e.x=T:i.vx=0,lf(e.x,v,e,M)?e.z=v:i.vz=0),S){let L=nc(i.vx,i.vz)>.46?Math.atan2(i.vx,i.vz):x,F=i.airborne?3.8:l?15:a>2.6?9.8:13.6;ci(zn(L,x,1)-L)>2.35&&!i.airborne&&(L=x);let z=zn(e.angle,L,1-yi(-(l?19:16)*t));e.angle+=ot(z-e.angle,-F*t,F*t)}i.facing=x}let p=nc(e.x-r,e.z-s);i.walked+=p,i.speed=p/t,i.base=cf(e);let m=(i.speed-a)/t,y=(e.angle-o)/t;if(i.turn+=(y-i.turn)*(1-yi(-13*t)),i.bank+=(ot(-i.turn*i.speed*.021,-.245,.245)-i.bank)*(1-yi(-11*t)),i.tilt+=(ot(m*.011,-.14,.135)-i.tilt)*(1-yi(-12*t)),i.brake+=(ot(-m*.063,0,1)-i.brake)*(1-yi(-17*t)),i.braced+=(ot(f-i.speed/d,0,1)-i.braced)*(1-yi(-11*t)),i.landing=lo(0,i.landing-t),i.cooldown=lo(0,i.cooldown-t),i.windup>0){i.windup=lo(0,i.windup-t);let S=1-i.windup/i.prep;if(i.load=ic(S*$r)*.76+ic($r*.5*S)*.24,i.vault&&(e.x=i.vault.from-i.vault.d*i.vault.back*mt(0,1,S)),!i.windup){i.airborne=!0,i.airTime=0,i.takeoff=i.base,i.y=i.base,i.jumpSpeed=lo(i.jumpSpeed,i.speed);let w=e.x<-11.2&&e.x>-13.1&&[41.88,32.66,27.35].some(C=>ci(C-e.z)<2.1);i.launch=i.vault?3.67:w?2.45:3.02+.235*ao(1,i.jumpSpeed/dm),i.vy=i.launch,i.flight=2*i.launch/af,i.events.push({kind:"push",x:e.x,z:e.z,energy:.62})}}if(i.airborne){if(i.airTime+=t,i.vy=i.launch-af*i.airTime,i.y=i.takeoff+(i.launch-.5*af*i.airTime)*i.airTime,i.travel=ot(i.airTime/i.flight,0,1),i.load*=yi(-t*39),i.vy<0&&i.y<=i.base+1e-5){let S=ot(-i.vy/3.3,.52,1.22);i.vault&&(e.x=i.vault.to,e.z=i.vault.z,i.vx=i.vault.d*ao(2.5,i.jumpSpeed),i.vz=0),i.y=i.base,i.vy=0,i.airborne=!1,i.vault=null,i.travel=0,i.landing=.285,i.cooldown=.225,i.phase=i.leg===1?.018:.518,i.events.push({kind:"land",x:e.x,z:e.z,energy:S})}}else i.y=i.base;let _=mt(1.82,3.8,i.speed),b=mt(.025,.75,i.speed);if(i.pace+=(_-i.pace)*(1-yi(-t*12)),i.effort+=(b-i.effort)*(1-yi(-t*(b>i.effort?16:14))),i.stride=St(1.47,2.89,i.pace)*St(.66,1,mt(.32,1.55,i.speed)),i.duty=St(.59,.325,i.pace),!i.airborne&&i.windup===0){let S=i.phase;i.phase+=p/i.stride,Math.floor(i.phase*2)!==Math.floor(S*2)&&i.speed>.34&&i.landing<.13&&i.events.push({kind:"step",x:e.x,z:e.z,energy:.45+.5*i.pace,foot:i.phase>=1?1:-1}),i.phase%=1}}function hf(i,e,t,n={}){let r=Math.max(1,Math.ceil(t*120)),s=t/r;if(s<=0)return 0;let o=i.walked;for(let a=0;a<r;a++)aM(i,e,s,n);return(i.walked-o)/t}var co=i=>i.landing>0?Math.sin($r*((.285-i.landing)/.285)**.61):0;function lM(i,e,t){let{kind:n,x:r,z:s,energy:o,foot:a}=i,l=n==="land",c=Gi(r,s,e)<0,u=Math.floor(t*(l?.32:.19)),h=new Float32Array(u),f=0,d=0,g=a===1?73:175,x=(e?135:c?85:98)+(a===1?5:-4);for(let p=0;p<u;p++){g=Math.imul(g,1664525)+1013904223>>>0;let m=g/2147483648-1,y=p/t;f+=(m-f)*.11,d+=(f-d)*.15;let _=Math.sin(6.283*(y*x*.68+1.6*(1-Math.exp(-41*y))))*.32+d,b=(.45*m+f)*Math.exp(-81*y),S=_*Math.exp(-(l?24:36)*y)+b*.49,w=y-(l?.047:.033);w>0&&(S+=Math.min(w*470,1)*(d*.65+(m*.13+f*.68)*(c?1.32:.78))*Math.exp(-w*(l?24:49))),h[p]=S*Math.min(1,y*900)*o*(l?.91:n==="push"?.51:.59)}return h}function mm(){let i,e,t,n=0,r=!1,s=[130.81,164.81,196,246.94,110,130.81,164.81,196,87.31,110,130.81,164.81,98,123.47,146.83,196];function o(S,w=.14,C=.06,T="sine",v=0){if(!i||!r)return;let M=i.createOscillator(),L=i.createGain(),F=i.currentTime+v;M.type=T,M.frequency.value=S,M.connect(L).connect(e),L.gain.setValueAtTime(1e-4,F),L.gain.exponentialRampToValueAtTime(C,F+.017),L.gain.exponentialRampToValueAtTime(1e-4,F+w),M.start(F),M.stop(F+w+.01)}let a=new Map;function l(S,w){if(!r||!i)return;let C=i.createBufferSource(),T=i.createGain(),v=[S.kind,w?"wood":Gi(S.x,S.z)<0?"road":"slab",S.foot].join("/");if(!a.has(v)){let M=lM({...S,energy:1},w,i.sampleRate),L=i.createBuffer(1,M.length,i.sampleRate);L.getChannelData(0).set(M),a.set(v,L)}C.buffer=a.get(v),C.playbackRate.value=.965+Math.random()*.07,T.gain.value=S.energy*.91,C.connect(T).connect(e),C.start()}let c,u,h,f,d=!1;async function g(){if(!i||d)return;d=!0;async function S(w){let C=await fetch(w);return i.decodeAudioData(await C.arrayBuffer())}try{c=await S(window.nsgrEngine||"art/moteur.wav"),u=await S(window.nsgrDoor||"art/portiere.wav")}catch{d=!1}}function x(){if(!r||!u)return;let S=i.createBufferSource();S.buffer=u,S.connect(e),S.start()}function p(S){if(!r||!S||document.hidden){h&&(f.gain.setTargetAtTime(1e-4,i.currentTime,.028),h.stop(i.currentTime+.17),h=null);return}c&&(h||(h=i.createBufferSource(),h.buffer=c,h.loop=!0,f=i.createGain(),f.gain.value=0,h.connect(f).connect(e),h.playbackRate.value=.58,h.start()),h.playbackRate.setTargetAtTime(.23+S.rev/2210,i.currentTime,.038),f.gain.setTargetAtTime(.6+S.rev/5555,i.currentTime,.06))}function m(){if(!r||document.hidden||h)return;let S=n%16,w=Math.floor(n/16)%4*4;if([0,3,6,9,10,14].includes(S)&&o(s[w]*.5*(S===6||S===14?2:1),.29,.135,"triangle"),[2,8,13].includes(S))for(let C of[1,2,3])o(s[w+C]*2,S===8?.55:.24,.038,"sine",.007*C);S%4===0&&o(56,.17,.19),(S===4||S===12)&&(o(190,.101,.038,"triangle"),o(323,.105,.026,"triangle")),(n%32===22||n%32===25||n%32===29)&&o(s[w+n%4]*4,.44,.03,"sine"),n++}function y(){try{i||(i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.connect(i.destination),t=setInterval(m,164)),i.resume(),r=!r,e.gain.value=r?.57:0,r?(o(620),g()):p(null)}catch{r=!1}return r}function _(){for(let S=0;S<3;S++)o(489,.12,.064,"sine",S*.151),o(623,.12,.046,"sine",S*.151)}function b(){o(560,.12,.072,"sine"),o(810,.19,.05,"sine",.072)}return{toggle:y,ring:_,blip:b,tone:o,impact:l,door:x,motor:p,on:()=>r}}var{cos:Xi,sin:bi,abs:et,sign:gm,PI:Jn,max:ra,min:sc,exp:ac,hypot:xm,tan:cM}=Math,lc=2*Jn,uM=["Vela GT","Marino","Altair","Belmont","Vela S","Marino LX"],cc=["#d24732","#78c8bb","#527e9f","#edb15c","#dc5939","#569985"],ff=i=>uM[i.type]||"Santa Velora",_m=i=>Math.round(et(i.speed)*3.6),vm=ro.filter(i=>!wn.includes(i)||i===wn[0]).map(([i,e,t,n])=>({x:i,z:e,w:t*.5,l:n*.5})),Qr=(i,e,t,n)=>St(i,e,1-ac(-n*t)),oc=(i,e,t)=>i+ot(e-i,-t,t);function uo(i,e,t){let n=Xi(i.angle),r=bi(i.angle);return{x:i.x+n*e+r*t,z:i.z-r*e+n*t}}function Wi(i,e,t=.99,n=2.46,r=0){let s=i.x-e.x,o=i.z-e.z;if(et(s)>t+n+3+r||et(o)>t+n+3+r)return!1;let a=i.angle,l=e.angle||0,c=Xi(a),u=bi(a),h=Xi(l),f=bi(l),d=et(c*h+u*f),g=et(u*h-c*f),x=1+r,p=2.48+r;return et(s*c-o*u)<x+t*d+n*g&&et(s*u+o*c)<p+t*g+n*d&&et(s*h-o*f)<t+x*d+p*g&&et(s*f+o*h)<n+x*g+p*d}function sa(i,e,t=!0){let n=et(Xi(i.angle)),r=et(bi(i.angle));if(i.z<-46?mr(i.x,i.z,!0)>-1.6:i.x-n-r*2.48<-31.5||i.x+n+r*2.48>ea||et(i.z)+r+n*2.48>49.13)return"limite";for(let s of vm)if(Wi(i,s,s.w,s.l))return"fixe";for(let s of e.fleet)if(s&&i.id!==s.id&&Wi(i,s))return"stationnement";if(t){for(let s of e.traffic)if(Wi(i,s))return"circulation"}for(let s of[-.79,.79])for(let o of[-1.47,1.47]){let a=uo(i,s,o);if(Mr(a.x,a.z)>1.12)return"trottoir"}return""}function df(i){for(let e of i.fleet)if(e){let t=wn[e.id],n=et(Xi(e.angle)),r=et(bi(e.angle));t[0]=e.x,t[1]=e.z,t[2]=1.98*n+4.91*r,t[3]=4.91*n+1.98*r}}function hM(){for(let[i,e]of Fn.entries())Object.assign(wn[i],e)}function ym(i){let[e,t,,,n]=Fn[i];return{x:e,z:t,type:n,id:i,angle:e<0?Jn:0,speed:0,steer:0,spin:0,slip:0,omega:0,roll:0,pitch:0,y:-.114,brake:!1,hand:!1,rev:850,gear:1,reverseTimer:0,cool:0,impact:0,launch:0,assist:0,slide:0}}function uc(i){hM();let e={fleet:[null,...Fn.slice(1).map((t,n)=>ym(n+1))],traffic:[],seat:0,door:null,approach:null,events:[],clock:0,view:0,look:0,hold:0,orbit:0,trip:0,leaving:!1};if(!i.home&&Array.isArray(i.cars)&&i.cars.length===Fn.length-1){let t=e.fleet.map((n,r)=>{let s=i.cars[r-1];return!n||!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite)||et(s[2])>lc+.001?n:{...n,x:s[0],z:s[1],angle:s[2]}});if(t.some(n=>n&&sa(n,{fleet:t},!1))||(e.fleet=t),df(e),Number.isInteger(i.seat)&&e.fleet[i.seat]){e.seat=i.seat,e.view=i.viewCar===1?1:0,e.trip=ot(Number(i.trip)||0,0,1e6);let n=e.fleet[e.seat];n.z>-48&&et(n.x)>3.72&&et(n.x)<5.25&&et(bi(n.angle))<.035&&Xi(n.angle)*n.x>0&&(n.assist=1),hc(i,n),i.yaw=Jn-i.angle}}if(!i.home&&!e.seat&&!pn(i.x,i.z)){let t=null;for(let n=.22;n<6&&!t;n+=.23)for(let r=0;r<6.28;r+=.42){let s=i.x+Xi(r)*n,o=i.z+bi(r)*n;if(pn(s,o)){t={x:s,z:o};break}}Object.assign(i,t||{x:-9.45,z:36.4})}for(let t=0;t<8;t++){let n=t%2?-1:1,r={x:n*1.85+(t<4?0:t<6?52:96),z:-42+t%4*26,dir:n,v:0,angle:n===1?0:Jn,cruise:5.72+t*.55};for(let s=0;s<90&&(e.fleet.some(o=>o&&Wi(o,r,1,2.48,.5))||e.traffic.some(o=>Wi(r,o,1,2.48,1))||pt(i,r)<4);s++)r.z=(r.z+49)%94-47;e.traffic.push(r)}return e}function pf(i){return!!i&&(i.home?ia(i):ia({...i,x:-9.45,z:36.4})&&Number.isFinite(i.x)&&Number.isFinite(i.z)&&(i.z<-48?mr(i.x,i.z,!0)<=0:i.x>=-31.5&&i.x<=ea&&i.z<=49))}function Mm(i,e){return e.door?null:i.home?ia(i)?{...i}:null:!e.seat&&!ia(i)||!pf(i)?null:{...i,seat:e.seat,trip:e.trip,viewCar:e.view,cars:e.fleet.slice(1).map(t=>[t.x,t.z,t.angle%lc])}}function hc(i,e){i.x=e.x,i.z=e.z,i.angle=e.angle}function bm(i,e){return e.traffic.some(t=>et(i.x-t.x)<1.36&&et(i.z-t.z)<3.15)}function Sm(i,e,t){let n=[];for(let r of[1,-1])for(let s of[1.64,1.94,2.41,2.92,3.44])for(let o of[.21,-.57,.79]){let a=uo(i,s*r,o);if(!pn(a.x,a.z,!1,.338)||bm(a,e))continue;let l=!0;for(let c=1.03;c<s;c+=.16){let u=uo(i,c*r,o);if(vm.some(h=>et(h.x-u.x)<h.w+.2&&et(h.z-u.z)<h.l+.2)||e.fleet.some(h=>h&&h!==i&&Wi(h,u,.22,.22))){l=!1;break}}l&&n.push({...a,id:i.id,side:r,rank:s-1.6+et(o-.21)*.7+(r===1?0:.18)+(t&&Mr(a.x,a.z)<0?1.32:0)})}return n}function Tm(i,e,t=0){let n=[];for(let r of e.fleet)if(r&&(!t||t===r.id))for(let s of Sm(r,e,!1))s.cost=pt(i,s)+s.rank,n.push(s);n.sort((r,s)=>r.cost-s.cost);for(let r of n){let s=Jr(i,r);if(s.length)return{point:r,path:s,car:e.fleet[r.id]}}return null}function Am(i,e,t){if(i.home||e.door||e.seat||!t||pt(i,t)>.54||bm(t,e))return!1;let n=e.fleet[t.id];return!n||pt(n,i)>4.12?!1:(e.approach=null,e.door={in:!0,point:t,id:t.id,side:t.side,elapsed:0,f:0},e.events.push("door"),!0)}function mf(i,e){let t=e.fleet[e.seat];if(!t||e.door)return!1;if(et(t.speed)>.32)return e.leaving=!0,!0;t.speed=t.omega=t.slip=t.steer=0,e.leaving=!1,df(e);let n=Sm(t,e,!0).sort((r,s)=>r.rank-s.rank)[0];return n?(e.door={in:!1,point:n,id:t.id,side:n.side,elapsed:0,f:0},e.events.push("door"),!0):(e.events.push("blocked"),!1)}function fM(i,e,t){let n=e.door,r=e.fleet[n.id];n.elapsed+=t,n.f=sc(1,n.elapsed/.87);let s=n.in?n.f:1-n.f;n.in&&s>=.55&&!e.seat?(e.seat=r.id,e.trip=0,e.orbit=e.hold=0,e.look=0,r.assist=r.z>-48&&et(r.x)>3.72&&et(r.x)<5.25&&et(bi(r.angle))<.035&&Xi(r.angle)*r.x>0?1:0,r.launch=0,r.steer=r.speed=r.slip=r.omega=0,hc(i,r),i.yaw=Jn-r.angle,e.events.push("start")):!n.in&&s<=.55&&e.seat&&(e.seat=0,e.view=0,e.look=0,e.orbit=0,i.x=n.point.x,i.z=n.point.z,i.angle=r.angle+n.side*Jn/2,i.yaw=Jn-i.angle,e.events.push("out")),!e.seat&&n.in&&(i.angle=zn(i.angle,r.angle-n.side*Jn/2,1-ac(-t*17))),n.f>=1&&(e.door=null,e.events.push("shut"))}function dM(i,e,t){for(let n of i.traffic){let r=(e.z-n.z)*n.dir,s=!i.seat&&et(e.x-n.x)<1.77&&r>-.35&&r<7;if(i.door){let c=i.door.point;et(c.x-n.x)<1.6&&(c.z-n.z)*n.dir>0&&(c.z-n.z)*n.dir<8&&(s=!0)}for(let c of i.traffic)c!==n&&et(n.x-c.x)<3&&n.dir===c.dir&&(c.z-n.z)*n.dir>0&&(c.z-n.z)*n.dir<8.5&&(s=!0);for(let c of i.fleet)c&&et(c.x-n.x)<4.4&&(c.z-n.z)*n.dir>0&&Wi(c,{x:n.x,z:n.z+n.dir*3.35},1.23,5.55,.18)&&(s=!0);n.v=oc(n.v,s?0:n.cruise,t*(s?16:4.7));let o=n.z+n.dir*n.v*t,a=o*n.dir>48,l={x:n.x,z:a?-47*n.dir:o};if(i.fleet.some(c=>c&&Wi(c,l,1,2.49,.045))||a&&(pt(e,l)<5||i.traffic.some(c=>c!==n&&Wi(c,l,1,3)))){n.v=0;continue}if(!i.seat&&et(e.x-n.x)<1.42&&r>0&&r<2.8){n.v=0;continue}n.z=l.z}}function pM(i,e,t,n){let r=e.fleet[e.seat],s=r.speed,o=et(s),a=e.leaving?0:ot(n.gas||0,0,1),l=e.leaving?1:ot(n.brake||0,0,1),c=r.hand=!!n.hand&&!e.leaving,u=ot(n.steer||0,-1,1);if((et(u)>.06||l||c)&&(r.assist=0),r.assist&&a){let L=gm(r.x),F=L*1.93,N=(L<0?Jn:0)+ot((F-r.x)*L*.192,-.45,.45);u=ot((zn(r.angle,N,1)-r.angle)*2.72,-1,1),(r.launch>23||et(F-r.x)<.06&&et(bi(r.angle))<.014)&&(r.assist=0)}let h=.683/(1+.0055*o*o);r.steer=oc(r.steer,u*h,t*(et(u)>.05?2.36:3.58));let f=[5.62,4.52,5.03,4.39,5.93,4.81][r.type];r.brake=!!(c||l&&s>=-.07||a&&s<-.07||e.leaving),l&&et(s)<.09&&!a&&!c&&!e.leaving?r.reverseTimer+=t:(!l||a||c||s>.09)&&(r.reverseTimer=0),c||e.leaving||l&&a?r.speed=oc(s,0,t*(e.leaving?10.3:c?6.6:8.8)):l&&s>0?r.speed=ra(0,s-10.4*t*l):a&&s<0?r.speed=sc(0,s+9.84*t*a):l&&r.reverseTimer>.31?r.speed=ra(-5.65,s-(3.78+.48*s)*t*l):a?r.speed=sc(17.5,s+ra(.18,f-.016*s*s-.059*s)*a*t):r.speed=oc(s,0,(1.02+.012*s*s)*t);let d=(r.speed-s)/t,g=r.speed*cM(r.steer)/2.69*(c?1.45:1);r.omega=Qr(r.omega,ot(g,-2.36,2.36),t,c?5.4:10.1),et(r.speed)<.04&&(r.omega=0),r.slip=Qr(r.slip,ot(-r.omega*o*(c?.079:.014),-.72,.72),t,c?4.7:8.4),r.slide=ot((et(r.slip)-.078)*2.6+(c?o*.085:0),0,1);let x=r.x,p=r.z,m=r.angle,y=r.angle+r.omega*t,_=r.speed*t,b=(y+r.angle)*.5+r.slip,S=bi(b)*_,w=Xi(b)*_;r.angle=y%lc,r.x+=S,r.z+=w;let C=sa(r,e);if(r.cool=ra(0,r.cool-t),r.impact*=ac(-t*9),C){r.angle=m;let L=!sa(r,e);if(!L){r.x=x,r.z=p;for(let F of et(S)>et(w)?["x","z"]:["z","x"]){let z=r[F];r[F]+=F==="x"?S:w,sa(r,e)&&(r[F]=z)}L=xm(r.x-x,r.z-p)>et(_)*.75}r.omega=0,r.slip*=.68,(!L||o>3.9)&&(o>1.3&&!r.cool&&(e.events.push(C==="limite"?"edge":"bump"),r.cool=.72,r.impact=sc(1,o*.12)),r.speed=L?r.speed*.87:0,r.assist=0)}let T=xm(r.x-x,r.z-p);r.launch+=T,e.trip+=T,r.spin=(r.spin+T*gm(s||r.speed)/.338)%lc;let v=0;for(let L of[-.81,.81])for(let F of[-1.39,1.39]){let z=uo(r,L,F);v+=mt(-.2,.15,Mr(z.x,z.z))*.02875}r.y=Qr(r.y,-.115+v,t,16),r.pitch=Qr(r.pitch,ot(-d*.0055+r.impact*.07,-.048,.074),t,9.3),r.roll=Qr(r.roll,ot(r.omega*r.speed*.0065,-.102,.102),t,7.85);let M=et(r.speed);r.gear=r.speed<-.07?-1:M<6.25?1:M<11.38?2:3,r.rev=Qr(r.rev,840+(r.gear===1?M*635:r.gear===2?1200+(M-6.25)*489:r.gear===3?1530+(M-11.38)*388:M*531)+a*431,t,10.38),hc(i,r),e.hold=ra(0,e.hold-t),e.hold||(e.orbit=Qr(e.orbit,0,t,4)),i.yaw=zn(i.yaw,Jn-r.angle+e.orbit,1-ac(-t*7.8)),e.leaving&&et(r.speed)<.32&&mf(i,e)}function gf(i,e,t,n={}){if(e.home||t<=0)return;let r=Math.ceil(t*120),s=t/r;for(let o=0;o<r;o++)i.door?fM(e,i,s):i.seat&&pM(e,i,s,n),dM(i,e,s),i.clock+=s}function wm(i,e){if(!i.seat||i.door)return!1;let t=i.fleet[i.seat];for(let[n,r]of[[Fn[t.id][0],Fn[t.id][1]],[-2,27],[2,-29],[0,17],[0,-19.75],[-27.15,0],[27.15,0]]){let s={...ym(t.id),x:n,z:r,angle:n<0?Jn:0};if(!sa(s,i))return Object.assign(t,s),hc(e,t),e.yaw=Jn-t.angle,i.leaving=!1,i.hold=i.orbit=i.look=0,df(i),!0}return!1}var{cos:ho,sin:fc,atan2:xf,hypot:dc,PI:Em}=Math,En=16770747,oa=1602162,mn=2636098,aa=12994101,pc=16763475,es=10247738,la=new Il(.5,1,7),mc=new Xs(.5,0),_f=(i,e,t=0)=>{let n=t?new qs(t,i,64):new Ll(i,64),r=n.attributes.uv;for(let s=0;s<r.count;s++)r.setXY(s,r.getX(s)*i/3,r.getY(s)*i/3);return n.rotateX(-Em/2).translate(0,e,0)};function Rm({root:i,group:e,add:t,box:n,rod:r,bar:s,oval:o,bake:a,sign:l,pane:c,paint:u,lit:h,roadMat:f,paving:d,ocean:g,floor:x,surf:p}){let m=73,y=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,_=[],b=[];function S(M,L,F){let z=e(i,M,0,L);return _.push({x:M,z:L,r:F,g:z}),z}function w(M){a(M);for(let L of M.children)[d,f,g].includes(L.material)&&(L.castShadow=!1,b.push(L))}let C=e(i);x(C,40,-464,1460,986,-2.36,g,19),w(C);function T(M,L,F,z){r(M,L,z*.26,F,.43,z*.64,.43,6833718);for(let N=0;N<3;N++)t(M,la,L,z*(.42+.18*N),F,z*(.56-.104*N),z*.55,z*(.56-.104*N),[1986883,3630147,5800007][N])}function v(M,L,F,z){let N=(y()-.5)*1.8;s(M,[L,-.44,F],[L+N,z,F],.41,es);for(let O=0;O<11;O++){let U=e(M,L+N,z,F,O*2.4);U.rotation.order="YXZ",U.rotation.x=-.74+O*.14;for(let P=0;P<2;P++)t(U,mc,0,-.26*P,.81+P*1.35,.96-P*.24,.26,2.25,[5800247,9149253,3371848][O%3]).rotation.x=.37*P}}for(let M of _i){let L=M[0].j===1,F=L?5:6,z=M.map((N,O)=>{let U=M[Math.max(0,O-1)],P=M[Math.min(M.length-1,O+1)],B=xf(P.x-U.x,P.z-U.z);return{...N,dx:ho(B),dz:-fc(B)}});for(let N=0;N<z.length-1;N+=20){let H=function(G,k,K,W,$=16777215){let q=[],te=[];for(let he=N;he<O;he++){W===d&&(K=An.some(fe=>dc(fe.cx-z[he].x,fe.cz-z[he].z)<12)?-.128:-.012);for(let[fe,Ee]of[[he,G],[he+1,G],[he,k],[he,k],[he+1,G],[he+1,k]])q.push(...B(fe,Ee,K)),te.push(Ee/6,fe*.833)}let oe=new Mt;oe.setAttribute("position",new Ke(q,3)),oe.setAttribute("uv",new Ke(te,2)),oe.computeVertexNormals(),t(P,oe,0,0,0,1,1,1,$,W)},O=Math.min(z.length-1,N+20),U=z[N+O>>1],P=S(U.x,U.z,116),B=(G,k,K)=>{let W=z[G];return[W.x-U.x+k*W.dx,K,W.z-U.z+k*W.dz]};H(-F,F,-.109,f),H(-.087,.087,-.092,h,pc);for(let G of[-1,1])H(G<0?-8.6:F,G<0?-F:8.6,-.012,d),H(G*F-.38*G-.067,G*F-.38*G+.067,-.094,h,En);for(let G=N;G<O;G++){let k=z[G],K=z[G+1],W=dc(k.x-K.x,k.z-K.z),$=Math.min(...An.map(te=>dc(k.x-te.cx,k.z-te.cz))),q=e(P,(k.x+K.x)/2-U.x,0,(k.z+K.z)/2-U.z,xf(K.x-k.x,K.z-k.z));n(q,0,-.61,0,17.33,.96,W+1.25,11179391),G%2===1&&n(q,.24,-.091,0,.082,.01,2.88,16767603);for(let te of[-1,1])if($>31&&(s(P,B(G,te*8.46,.73),B(G+1,te*8.46,.73),.16,L?En:10398373,u),n(q,te*8.37,.44,0,.21,1.14,.18,mn),n(q,te*8.37,1,0,.24,.13,.22,pc,h),L&&n(q,te*8.28,.19,0,.36,.48,W+.8,15125936)),G%5===3&&$>37&&(r(q,te*7.9,3.55,0,.13,7.2,.13,mn),s(q,[te*7.9,6.91,0],[te*5.7,7.55,0],.115,mn),n(q,5.51*te,7.54,0,1.34,.14,.58,mn),n(q,5.47*te,7.44,0,1.03,.095,.46,16764021,h)),!L&&G>7&&$>33&&(k.z<-246||te===1)&&(t(q,mc,22*te,-3.9,0,32,7.3,36,k.z<-246?8357693:6915154),G%2===0&&T(q,te*(12+y()*6),0,5+y()*8),G%4===0&&$>65&&t(q,mc,te*55,-6,0,45,34+y()*42,50,5269580),G%2))for(let oe=0;oe<4;oe++)t(q,mc,te*(9.6+y()*2),-.4,oe-1.6,2.4,1+y()*2.2,2.65,9010538);if(L&&G%4===0&&n(q,0,-2.51,0,12,3,.99,12162930),L&&[20,42].includes(G)){for(let te of[-1,1]){n(q,9.21*te,8.48,0,1.37,22.4,2.32,12868672),n(q,9.21*te,17.97,0,1.49,.47,2.55,En),n(q,9.21*te,19.84,0,.34,.45,.34,aa,h);for(let oe of[-7,-5,-3,3,5,7])s(q,[te*9.21,17.84-Math.abs(oe)*.52,0],[te*9,.29,oe*4],.133,En)}for(let te of[10.47,16.9])n(q,0,te,0,18.16,1.06,1.73,11290934)}}w(P)}}for(let M of An){let L=S(M.cx,M.cz,120),F=M.id==="port",z=M.id==="farm",N=M.id==="lake",O=M.id==="beach",U=O?16373401:z?12035160:N?9016405:12102040;t(L,_f(N?32.8:39,-.023,13.4),0,0,0,1,1,1,U,d),r(L,0,-1.82,0,N?65:77,3.16,N?65:77,U),t(L,_f(13.55,-.102),0,0,0,1,1,1,16777215,f);let P=e(L,M.dx*1.45,0,M.dz*1.45,xf(-M.dx,-M.dz)),B=O?oa:N?3756355:z?11744809:1528946,H=O?16757915:N?es:z?10240301:14593634,G={port:"CALDERHOOK   \u2022   03",farm:"COPPERHAY",lake:"ALDERCREST",beach:"DORALUNA"}[M.id];n(P,0,2.78,0,18,5.56,9,H,p.plaster);for(let k of[-1,1]){z||N?n(P,0,6.23,k*2.46,19,.3,5.7,B,u).rotation.x=.373*k:n(P,0,5.54+k*.23,0,18.73,.27,9.87,k>0?B:En);for(let K=1;K<=3;K++)c(P,K*2.38*k,2.05,4.59,2.35,2.35,En);n(P,k*8.68,2.76,4.57,.42,5.67,.43,En),n(P,k*8.68,2.08,6.22,.21,4.16,.2,B),n(P,k*.54,1.56,4.61,.97,3.12,.16,B),n(P,k*.54,2.02,4.71,.78,1.75,.07,mn,u),s(P,[k*.23,1.08,4.82],[k*.23,1.61,4.82],.07,En)}if(n(P,0,3.96,5.44,18.51,.21,2.25,B),n(P,0,4.73,5.08,11.44,1.66,.35,mn),l(P,0,4.73,5.3,11.23,1.51,G,O?"#bb4052":z?"#83291f":"#163b42","#ffdf9a",O?"script":"neon"),F){for(let k of[-21,18]){let K=e(L,k,0,-22,.1);for(let W of[-1,1])s(K,[W*3,0,0],[W*.7,15,0],.81,pc),s(K,[0,16,0],[W*10,13,0],.15,mn),s(K,[8+W*.24,13,0],[8+W*.15,6,0],.055,mn);n(K,0,13,0,24,1,1.53,pc),n(K,0,12,0,3.56,2.17,2.6,mn,u),n(K,8,6,0,1.35,.61,.7,aa);for(let W=0;W<4;W++){let $=e(K,0,1.25+2.55*(W%2),-4-Math.floor(W/2)*3);n($,0,0,0,10.6,2.51,2.84,[oa,aa,mn,oa][W]);for(let q=-5;q<=5;q+=.5)n($,q,0,1.46,.08,2.47,.1,mn)}}for(let k of[-10,1,12]){r(L,k,11,53,4.1,29,4.1,9719612);for(let K=0;K<4;K++)r(L,k,14+K*3,53,4.17,1.31,4.17,En)}n(L,0,2,53,37,11,13,6575185)}else if(O){for(let k=0;k<13;k++)Math.abs(ho(k*.44))>.32&&v(L,30*ho(k*.44),30*fc(k*.44),6+y()*6);for(let k of[-1,1]){let K=e(L,47,0,k*16);n(K,13,12,0,17,29,16,15504245);for(let W=0;W<9;W++)n(K,13,2.9*W,0,19,.46,17,En),n(K,4.43,2.9*W+1.28,0,.28,1.66,15,oa,u);n(K,6,16,0,2.56,27,3,16301451),n(K,6,29,0,1.62,4,1.77,En)}for(let k=-2;k<=2;k++){let K=e(L,-24,0,k*5.3);r(K,0,1.24,0,.075,2.48,.075,es),t(K,la,0,2.57,0,3.84,.93,3.84,k%2?aa:oa);for(let W of[-1,1])n(K,.71,.24,W*.88,2.18,.26,.81,En)}}else if(z){for(let k=0;k<2;k++){r(L,-24,7,14+k*6,5.61,14,5.61,11646388,u),t(L,la,-24,15,14+k*6,6.06,2.37,6.06,mn);for(let K=1;K<14;K+=2)r(L,-24,K,14+k*6,5.73,.136,5.73,mn)}for(let k=-6;k<=6;k++){r(L,18,.73,k*4,.23,1.68,.23,es),n(L,32,.48,k*4,24,1.05,3.61,k%2?10718516:12429899);for(let K of[-1,1])T(L,K*46,k*6,7+y()*7)}for(let k of[.81,1.32])n(L,18,k,0,.115,.173,48,En)}else{t(L,_f(128,-.74),0,0,0,1,1,1,9689334,g);for(let k=0;k<=70;k++){let K=2.03+k*5.49/70,W=105+18*y(),$=20+17*y()+11*ho(K*7),q=W*ho(K),te=W*fc(K);t(L,la,q,$*.45,te,51,$*1.25,51,5596258),$>28&&t(L,la,q,$*.948,te,11,$*.27,11,16378589),T(L,81*ho(K),81*fc(K),6+6*y())}for(let k=0;k<19;k++)n(L,28+k*.88,-.012,-3,.853,.15,4,es);for(let k of[-1,1])for(let K=0;K<6;K++)r(L,28+K*3,-.74,-3+k*2,.24,3.67,.24,es);for(let k=0;k<4;k++){let K=e(L,47+k*4,-.54,-8+k*5.5,k*1.43);r(K,0,0,0,1.81,.51,4.35,k%2?aa:En),r(K,0,.26,0,1.55,.09,3.86,es),r(K,0,.32,0,1.3,.09,3.45,mn)}}w(L)}for(let[M,L,F]of[[0,-72,"PORT  CALDERHOOK"],[142,-72,"DORALUNA  BEACH"]]){let z=S(M,L,20);for(let N of[-1,1])r(z,N*9,3.61,0,.27,7.22,.27,mn);n(z,0,7.18,0,18.8,.4,.52,mn),l(z,0,6.91,.37,11.4,1.75,F,"#135345","#fff9da"),l(e(z,0,0,0,Em),0,6.91,.37,11.4,1.75,"MIRALUZ","#135345","#fff9da"),w(z)}return{hidden:b,step(M){for(let L of _)L.g.visible=dc(M.x-L.x,M.z-L.z)<L.r+146}}}var mM=new Xt,{PI:gc,sin:Cm,cos:Pm}=Math,ln=16770751,Si=2110790,vf=1342329,ts=13123638,xc=16765049,gM={hotel:["HOTEL ROSA",15240823,2712149],salon:["Lola",16762743,10302786],cafe:["CAF\xC9 NORTE",6928556,2049381],florist:["FLORISTA",14191734,2192977],suites:["LOS ARCOS",15720378,11558211],market:["MERCADO  LAS  FLORES",15972180,ts],bakery:["PANADER\xCDA",16239492,2250337],post:["CORREOS",9749439,1198960],gym:["SANTA LUZ   \u2022   BOXING CLUB",11753023,Si],bank:["BANCO VELORA",14669245,2713964],auto:["CALLE  8   MOTOR",7705500,10825012],radio:["RADIO SOL   97.7 FM",15907477,vf],east:["",8431015,Si]};function Lm({city:i,group:e,add:t,box:n,bar:r,rod:s,oval:o,sign:a,pane:l,paint:c,lit:u,glass:h,surf:f,floor:d,roadMat:g,paving:x,palm:p,windows:m,random:y,bake:_}){let b=e(i.parent),S=[e(i.parent),e(i.parent)];function w(T,v,M,L){let F=(T+v)/2,z=(M+L)/2,N=v-T,O=L-M;d(b,F,z,N,O,0,x);for(let U of[-1,1]){n(b,F+U*N/2,-.051,z,.15,.15,O,ln),n(b,F,-.051,z+U*O/2,N,.15,.15,ln);for(let P of[-1,1])n(b,F+U*N/2,-.038,z+P*(O/2-1.24),.17,.142,2.4,ts),n(b,F+U*(N/2-1.24),-.038,z+P*O/2,2.4,.142,.17,ts)}}d(b,98,0,122,114,-.115,g,6);for(let[T,v]of[[32,47],[57,91],[101,137],[147,159]])w(T,v,-15.5,12.5),T===32||T===147?(w(T,v,-49,-24),w(T,v,21.5,49)):(w(T,v,-37,-24),w(T,v,21.5,35.5),w(T,v,-49,-45),w(T,v,43.5,49));for(let T of vi){for(let v=-49;v<49;v+=3.5)if(Vi.every(([M])=>Math.abs(M-v)>5.4)){n(b,T,-.104,v,.125,.012,2,xc);for(let M of[-1,1])n(b,T+4.57*M,-.106,v,.08,.012,2.9,ln)}for(let[v]of Vi)for(let M=-4;M<=4;M++)for(let L of[-1,1])T===142&&L===1&&Math.abs(v)>30||T===52&&L===-1&&Math.abs(v)>30||n(b,T+L*6.43,-.105,v+M*.87,1.96,.012,.46,ln)}for(let[T]of Vi)for(let v=Math.abs(T)>30?57.5:31;v<143;v+=3.8)vi.every(M=>Math.abs(v-M)>8)&&n(b,v,-.105,T,2.38,.011,.094,xc);for(let T=32;T<159;T+=3.76)for(let v of[-49.5,49.5])v<0&&Math.abs(T-142)<10||(n(b,T,.3,v,3.8,.89,.54,12627353),n(b,T,.72,v,3.8,.09,.55,ln),n(b,T,.47,v,1.5,.18,.56,ts));n(b,158.7,1,0,.7,2.4,100,10191472);for(let[T,v]of Hi)p(i,T,v,6+y()*3.6);for(let T of vi)for(let v of[-25.6,23.1]){let M=e(b,T-6.2,0,v);s(M,0,3,0,.14,6,.14,Si),r(M,[0,5.65,0],[2.43,6.27,0],.085,Si),n(M,2.64,6.26,0,1.13,.14,.42,Si),n(M,2.67,6.16,0,1.02,.08,.33,xc,u),a(e(M,0,3.84,0,gc),0,0,.1,2.83,.56,T===52?"LAS FLORES":T===96?"SANTA LUZ":"AV. DEL SOL","#135755","#fff4d3")}let C=e(b,73,0,-6);for(let[T,v,M,L]of[[.14,5.38,.26,ln],[.39,4.92,.36,vf],[.59,5.06,.12,ln],[.68,4.77,.062,4041143],[1,.68,1.22,ln],[1.68,2.43,.2,vf],[1.79,2.28,.05,5951180],[2,.31,.4,ln]])s(C,0,T,0,v,M,v,L,c);for(let T=0;T<12;T++){let v=T*gc/6;r(C,[1.13*Pm(v),1.81,1.13*Cm(v)],[1.42*Pm(v),.69,1.42*Cm(v)],.048,10153196,u)}for(let[T,v,M,L,F,z]of _r){if(z==="fountain")continue;let N=e(S[+(T>96)],T,0,v),[O,U,P]=gM[z],B=z==="market",H=z==="gym";n(N,0,F/2,0,M,F,L,U,f.plaster),n(N,0,F-.23,0,M+.55,.39,L+.55,P),n(N,0,F+.075,0,M+.75,.22,L+.75,ln),n(N,0,F+.53,0,M*.71,1,L*.56,U);for(let k=0;k<3;k++){let K=M*(k-1)*.18;n(N,K,F+1.24,0,1.4,.72,1.21,8882054);for(let W=0;W<3;W++)n(N,K,F+1.09+W*.14,.616,1.19,.06,.02,Si)}let G=T>147||T===39?3:v>0?2:0;for(let k=0;k<4;k++){let K=k%2?L:M,W=e(N,0,0,0,k*gc/2);W.translateZ((k%2?M:L)/2);let $=Math.max(2,Math.floor(K/2.87)),q=(K-.82)/$;n(W,0,.31,.018,K,.61,.09,P),n(W,0,3.76,.18,K+.17,.24,.63,P);for(let oe=0;oe<$;oe++){let he=(oe-($-1)/2)*q;if(k===G)if(H||z==="radio"){l(W,he,1.73,.12,q-.27,2.51,P);for(let fe=0;fe<6;fe++)n(W,he,2.88-fe*.118,.28,q-.21,.073,.12,P);if(oe===1||oe===$-2)if(H){n(W,he,1.44,.29,1.27,1.63,.045,16768934),a(W,he,1.95,.32,1.22,.42,"VIERNES","#a8312c","#fff0cf"),a(W,he,1.02,.32,1.22,.61,"BOXEO","#242c38","#fff0cf");for(let fe of[-1,1])o(W,he+.21*fe,1.55,.338,.41,.38,.07,ts)}else a(W,he,1.65,.32,1.74,.56,"ON AIR","#96212a","#ffdfb4","neon")}else l(W,he,1.73,.12,q-.27,2.51,P,B?0:(oe+Math.floor(T))%4,oe%4);else n(W,he,1.88,.046,q-.31,2.13,.08,Si),n(W,he,1.85,.115,q-.45,1.84,.085,8890796,h),n(W,he,1.85,.18,.062,1.9,.05,ln);for(let fe=5.52;fe<F-1;fe+=3){let Ee=z==="bank"?q-.13:q*.65;n(W,he,fe,.064,Ee+.2,1.97,.14,P),t(W,mM,he,fe,.14,Ee,1.83,1,16777215,m),n(W,he,fe-.98,.2,Ee+.43,.11,.44,ln),k===G&&(n(W,he,fe,.16,.072,1.89,.09,ln),(z==="hotel"||z==="suites"||z==="salon")&&(n(W,he,fe-1.04,.55,q-.08,.15,1.32,ln),n(W,he,fe-.59,1.12,q-.15,.83,.09,P),n(W,he,fe-.15,1.12,q-.11,.07,.17,ln)))}}if(k!==G||!O)continue;let te=Math.min(K-.61,Math.max(4,O.length*.63));if(B||H||z==="cafe"||z==="florist"||z==="bakery"){let oe=Math.round(K/.6);for(let he=0;he<oe;he++){let fe=(he-(oe-1)/2)*K/oe,Ee=he%2?ln:P;n(W,fe,3.19,.94,K/oe+.006,.085,1.96,Ee).rotation.x=.31,n(W,fe,2.77,1.85,K/oe,.3,.085,Ee)}}else n(W,0,3.21,.66,K+.07,.25,1.55,P),n(W,0,3.04,1.36,K-.24,.08,.11,xc,u);if(n(W,0,4.21,.38,te+.28,1.38,.32,Si),a(W,0,4.21,.55,te,1.2,O,H?"#80232b":B?"#176253":"#193a49","#ffe6ab",z==="salon"?"script":"neon"),B){for(let oe=-4;oe<=4;oe++)if(oe){let he=oe*2.35;n(W,he,.5,.5,2.12,.96,.93,10379318);for(let fe=0;fe<4;fe++)n(W,he,.21+fe*.19,1,2.19,.135,.04,13206601);for(let fe=0;fe<12;fe++)o(W,he+(fe%6-2.5)*.301,1.055+y()*.07,.3+Math.floor(fe/6)*.41,.295,.286,.32,[14369828,15768358,6986821][Math.abs(oe)%3])}}if(H)for(let oe of[-1,1])s(W,oe*5.7,2.31,.65,.045,1.49,.045,Si),s(W,oe*5.7,1.37,.65,.54,1.4,.54,ts),s(W,oe*5.7,1.93,.65,.565,.22,.565,Si)}if(z==="radio"){let k=e(N,0,F+1,0);for(let K=0;K<8;K++){let W=1.63-K*.18,$=W-.18,q=K%2?ts:ln,te=K*3;for(let oe of[-1,1])for(let he of[-1,1])r(k,[oe*W,te,he*W],[oe*$,te+3,he*$],.133,q),r(k,[oe*W,te,he*W],[-oe*$,te+3,he*$],.06,q),r(k,[oe*W,te,he*W],[oe*$,te+3,-he*$],.06,q)}o(k,0,24,0,.54,.67,.54,16725287,u);for(let K of[0,gc])a(e(N,0,F+2.42,0,K),0,0,4.67,11.52,2.42,"SOL  97.7","#922934","#ffedac","neon")}}for(let T of[b,...S])_(T);return S}function xM(){let e=new Uint8Array(1048576),t=8146,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(f){let d=Float32Array.from({length:f*f},n),g=f-1,x=(p,m)=>d[(p&g)+f*(m&g)];return(p,m)=>{let y=p*f/512,_=m*f/512,b=y|0,S=_|0,w=y-b,C=_-S;return w*=w*(3-2*w),C*=C*(3-2*C),(1-C)*((1-w)*x(b,S)+w*x(b+1,S))+C*((1-w)*x(b,S+1)+w*x(b+1,S+1))}}let[s,o,a,l,c,u]=[4,8,16,32,64,128].map(r);for(let f=0;f<512;f++)for(let d=0;d<512;d++){let g=4*(d+f*512);e[g]=255*(.78*n()+.22*u(d,f)),e[g+1]=255*(.44*s(d,f)+.26*o(d,f)+.14*a(d,f)+.09*l(d,f)+.05*c(d,f)+.02*u(d,f)),e[g+2]=255*(.49*l(d,f)+.27*c(d,f)+.16*u(d,f)+.08*n()),e[g+3]=255}let h=new qo(e,512,512,Sn);return h.magFilter=on,h.minFilter=gi,h.generateMipmaps=!0,h.wrapS=h.wrapT=si,h.needsUpdate=!0,h}var yf=`
#include <project_vertex>
place=(modelMatrix*vec4(transformed,1.)).xyz;
`;function _M(i,e,t){return i.customProgramCacheKey=()=>e,i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=`varying vec3 place;
`+n.vertexShader.replace("#include <project_vertex>",yf),n.fragmentShader=`varying vec3 place;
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
#include <opaque_fragment>`)},i}function Im(i){let e=new oi(384,216,{depthBuffer:!0,stencilBuffer:!1}),t=xM(),n=new Gt,r=new V,s=new V,o={speck:{value:t},mirrorMap:{value:e.texture},mirrorVP:{value:new Ze}},a=(x,p)=>_M(x,p,o),l=a(new Et({roughness:.93,vertexColors:!0}),"plaster"),c=0,u=!0,h=new V,f=new Zt;function d(x,p){let m=Math.min(i?.34:.46,(i?432:768)/Math.max(x,p));e.setSize(Math.max(32,Math.round(x*m)),Math.max(32,Math.round(p*m))),u=!0}function g(x,p,m,y){if(i&&!u&&c++%2===1&&h.distanceToSquared(m.position)<.4&&f.angleTo(m.quaternion)<.085)return;u=!1,h.copy(m.position),f.copy(m.quaternion),r.copy(m.position),r.y=-r.y-.23,m.getWorldDirection(s),s.y*=-1,n.position.copy(r),n.up.set(0,-1,0),n.lookAt(s.add(r)),n.projectionMatrix.copy(m.projectionMatrix),n.updateMatrixWorld(),o.mirrorVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let _=y.map(w=>w.visible),b=x.getRenderTarget(),S=x.shadowMap.autoUpdate;y.forEach(w=>w.visible=!1),x.shadowMap.autoUpdate=!1;try{x.setRenderTarget(e),x.render(p,n)}finally{x.setRenderTarget(b),x.shadowMap.autoUpdate=S,y.forEach((w,C)=>w.visible=_[C])}}return{map:t,bind:a,plaster:l,reflect:g,resize:d}}function Dm(i){let e=new On({side:dn,depthWrite:!1,uniforms:{textureN:{value:i}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
 }`}),t=new st(new Ys(201,32,20),e);return t.frustumCulled=!1,t.renderOrder=-2,t}function ca(i,e=!1){return i.customProgramCacheKey=()=>e?"storefront":"glazing",i.onBeforeCompile=t=>{t.vertexShader=`varying vec3 place;varying vec3 outside;
`+t.vertexShader.replace("#include <project_vertex>",yf+"outside=normalize(mat3(modelMatrix)*normal);"),t.fragmentShader=`varying vec3 place;varying vec3 outside;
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
  `)},i}function _c(i){i.customProgramCacheKey=()=>"polished",i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 place;varying vec3 outside;
`+e.vertexShader.replace("#include <project_vertex>",yf+"outside=normalize(mat3(modelMatrix)*normal);"),e.fragmentShader=`varying vec3 place; varying vec3 outside;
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
  `)}}var{cos:vc,sin:ua,PI:Ti}=Math;function Nm({root:i,group:e,add:t,box:n,bar:r,bake:s,texture:o,footprint:a,shell:l,paint:c,lit:u,mobile:h}){let f=new Et({roughness:.27,metalness:.29,vertexColors:!0,side:Wt});_c(f);let d=ca(new Et({color:7902366,metalness:.25,roughness:.17,transparent:!0,opacity:.48,depthWrite:!1,vertexColors:!0,side:Wt})),g=1315867,x=2303275,p=14144455,m=15764003,y=[11347994,3184518,2509159,12220984,12795945,2318683],_=[16757592,15656905,13084777,16770764,16772282,11980988],b=new Mn(1,1,1,h?20:32),S=new Xr(.207,.015,6,h?20:30),w=o(128,128,F=>{let z=F.createRadialGradient(64,64,0,64,64,64);for(let[N,O]of[[0,1],[.12,.57],[.36,.17],[.75,.033],[1,0]])z.addColorStop(N,"rgba(255,255,255,"+O+")");F.fillStyle=z,F.fillRect(0,0,128,128)});function C(F,z,N,O,U,P){let B=new vl(new Wo({map:w,color:P,transparent:!0,blending:Br,depthWrite:!1}));return B.position.set(z,N,O),B.scale.set(U,U*.68,1),F.add(B),B}function T(F,z,N,...O){let U=[],P=[];for(let H of[0,1,2,0,2,3])U.push(...O[H]),P.push(H===1||H===2?1:0,H>=2?1:0);let B=new Mt;B.setAttribute("position",new Ke(U,3)),B.setAttribute("uv",new Ke(P,2)),B.computeVertexNormals(),t(F,B,0,0,0,1,1,1,z,N)}function v(F,z,N){let O=new dt,U=e(O,0,0,0);O.position.set(F*.899,.338,z);let P=(B,H,G,k,K)=>{let W=t(U,b,F*B,0,0,H,G,H,k,K);return W.rotation.z=Ti/2,W};P(0,.336,.226,1184279),P(.107,.318,.041,2302503),P(.124,.297,.016,1316122),P(.133,.222,.019,p,c),P(.148,.197,.025,2631466),t(U,S,F*.146,0,0,1,1,1,p,c).rotation.y=Ti/2;for(let B=0;B<(N?14:7);B++){let H=Ti*2*B/(N?14:7),G=N?.138:.115;n(U,F*.164,ua(H)*G,vc(H)*G,.018,N?.024:.048,N?.119:.164,N?13943198:11315361,c).rotation.x=-H}P(.17,.067,.028,13485747,c),P(.188,.039,.013,4207665);for(let B=0;B<5;B++)n(U,F*.191,.051*ua(B*1.257),.051*vc(B*1.257),.014,.016,.016,p);return s(U),{pivot:O,roll:U,z}}function M(F){let[z,N,,,O]=Fn[F],U=y[O],P=_[O],B=O%2===1,H=new dt,G=e(i,z,-.115,N,z<0?Ti:0),k=e(G),K=[],W=[],$=[],q=B?1.434:1.381,te=B?-1.127:-.916,oe=B?.419:.262;a(k,0,0,3.54,6.52,.017);for(let ue of[-1,1])for(let Q of[-1,1])a(k,ue*.884,1.42*Q,.84,1.12,.021);s(k),n(H,0,.382,0,1.55,.411,4.59,g),n(H,0,.568,.021,1.721,.449,4.642,U,c),l(H,[[.68,.948,2.38,-2.36,.129],[.755,.967,2.37,-2.36,.136,.021],[.837,.923,2.22,-2.28,.116,.067],[.887,.851,1.13,-1.62,.145]],U,f),l(H,[[q-.04,.747,oe+.066,te-.04,.093],[q+.014,.721,oe,te,.1],[q+.034,.618,oe-.182,te+.14,.12]],O===3?16769200:U,f),T(H,2503493,d,[-.815,.885,1.095],[.815,.885,1.095],[.724,q,oe],[-.724,q,oe]),T(H,2503744,d,[.818,.897,-1.679],[-.818,.897,-1.679],[-.701,q,te],[.701,q,te]),n(H,0,.892,-1.691,1.626,.031,.042,g),n(H,0,.892,1.095,1.61,.024,.044,g);for(let ue of[-1,1]){let Q=ee=>ue*ee,se=(ee,_e,pe)=>[Q(ee),_e,pe];for(let ee of[-1,1]){let _e=ee*1.42,pe=v(ue,_e,B);W.push(pe),G.add(pe.pivot);for(let xe=0;xe<14;xe++){let Ne=xe/14*Ti,Ce=(xe+1)/14*Ti,Ue=se(.968,.319+.402*ua(Ne),_e+.419*vc(Ne)),Be=se(.968,.319+.402*ua(Ce),_e+.419*vc(Ce));T(H,U,f,Ue,Be,se(.961,.756,Be[2]),se(.961,.756,Ue[2])),r(H,Ue,Be,.029,B?p:3679013,c)}for(let xe of[-1,1])r(H,se(.968,.319,_e+xe*.419),se(.948,.223,_e+xe*.427),.026,x);n(H,Q(.903),.46,ee*2.091,.119,.496,.506,U,c),n(H,Q(.964),.568,ee*2.069,.023,.061,.421,x),n(H,Q(.965),.645,ee*2.174,.024,.078,.152,ee>0?m:11936798,u),n(H,Q(.91),.246,ee*2.055,.128,.064,.444,g)}n(H,Q(.88),.471,0,.136,.51,2.024,1907488),n(H,Q(.927),.234,0,.088,.096,2.048,U,c),n(H,Q(.975),.25,0,.011,.036,2.023,x),n(H,Q(.946),.493,-.916,.041,.421,.199,U,c);let be=B?-.292:-.796;B&&(n(H,Q(.951),.51,-.649,.027,.475,.673,U,c),n(H,Q(.974),.683,-.787,.03,.044,.21,p,c),n(H,Q(.971),.558,-.652,.017,.041,.704,g));let Se=new dt,R=e(Se,0,0,0),E=.999-be;if(Se.position.set(Q(.951),0,.999),n(R,0,.514,-E/2,.055,.475,E-.016,U,c),n(R,Q(.031),.549,-E/2,.023,.051,E-.02,x),n(R,Q(.041),.568,-E/2,.012,.014,E-.01,p,c),n(R,Q(.033),.699,-E+.186,.026,.059,.207,g),n(R,Q(.05),.716,-E+.186,.026,.021,.189,p,c),n(R,Q(.03),.742,-E/2,.013,.019,E-.028,P,c),T(R,U,f,se(.023,.749,-.015),se(.023,.749,-E),se(-.104,.894,-E),se(-.104,.894,0)),r(R,se(-.103,.894,-E),se(-.104,.894,-.002),.042,B?p:g,c),T(R,2241355,d,se(-.095,.886,-E),se(-.104,.889,.004),se(-.227,q-.041,oe-.977),se(-.219,q-.041,-E+.023)),r(R,se(-.104,.895,-E),se(-.216,q-.023,-E+.014),.049,g),r(R,se(-.1,.877,-.061),se(.092,1.008,-.15),.041,x),n(R,Q(.12),1.014,-.154,.181,.113,.111,U,c),n(R,Q(.122),1.014,-.214,.157,.088,.021,p,d),s(R),$.push({k:ue,hinge:Se}),T(H,2504260,d,se(.838,.898,-1.513),se(.846,.891,be),se(.738,q-.036,be+.028),se(.719,q-.036,te+.058)),T(H,U,f,se(.82,.887,-1.71),se(.856,.887,-1.39),se(.734,q,te+.095),se(.701,q+.01,te-.043)),r(H,se(.835,.894,1.061),se(.721,q,.36+(B?.093:-.072)),.074,U,c),r(H,se(.751,q-.018,te),se(.751,q-.018,oe+.06),.039,B?p:x,c),r(H,se(.791,.907,-1.692),se(.674,q-.013,te+.022),.041,x),r(H,se(.84,.898,-1.62),se(.84,.898,be),.042,B?p:g,c),n(H,Q(.916),.779,-1.587,.025,.02,1.271,P,c),!B)for(let ee=0;ee<4;ee++)r(H,se(.849,.923+ee*.056,-1.36+ee*.091),se(.854,.923+ee*.056,-1.214+ee*.091),.03,x);r(H,se(.53,.87,1.17),se(.579,.823,2.149),.015,4271400),n(H,Q(.425),.673,-.545,.486,.548,.185,3286564).rotation.x=-.19,n(H,Q(.425),1.01,-.61,.335,.207,.142,4600878),n(H,Q(.425),.447,-.21,.527,.133,.672,4994096),n(H,Q(.392),.765,-1.126,.648,.205,.28,2697003)}n(H,0,.889,-.32,1.636,.017,2.638,2301473),n(H,0,.722,.721,1.64,.282,.404,x),n(H,0,.844,.487,1.577,.099,.151,3286817),t(H,S,.406,.834,.271,.871,.871,.861,g).rotation.x=.268;for(let ue of[-1,1]){let Q=new dt;if(Q.position.z=ue*2.38,Q.rotation.y=ue<0?Ti:0,n(Q,0,.325,0,1.813,.136,.074,x),n(Q,0,.429,.016,1.938,.127,.146,B?p:U,c),n(Q,0,.446,.09,1.94,.054,.03,g),n(Q,0,.502,.087,1.853,.019,.02,p,c),n(Q,0,.634,.012,1.847,.232,.033,g),ue===1){for(let se=0;se<6;se++)n(Q,0,.563+.027*se,.039,.76,.011,.012,11512742,c);n(Q,0,.64,.041,.073,.12,.02,12884820,c)}for(let se of[-1,1])if(ue<0){n(Q,se*.585,.637,.032,.615,.169,.04,5707032);for(let be=0;be<4;be++){let Se=.352+be*.149;n(Q,se*Se,.64,.055,.128,.13,.017,be===3?15295e3:9704976,u);for(let R=0;R<3;R++)n(Q,se*Se,.599+.04*R,.07,.124,.014,.013,be===3?16750113:15148818,u)}}else{for(let be=0;be<2;be++)n(Q,se*(.512+.191*be),.645,.035,.178,.135,.039,16113578,u),n(Q,se*(.512+.191*be),.65,.057,.14,.088,.009,16773326,u);n(Q,se*.838,.645,.041,.062,.143,.026,m,u)}if(ue<0){let se=o(256,96,(be,Se,R)=>{be.fillStyle="#ffedcd",be.fillRect(0,0,Se,R),be.fillStyle="#a4412d",be.font="bold 17px sans-serif",be.textAlign="center",be.fillText("SANTA  VELORA",128,20),be.fillStyle="#192e49",be.font="bold 60px sans-serif",be.fillText("MLZ  "+(180+F),128,77,226),be.strokeStyle="#514c50",be.lineWidth=7,be.strokeRect(0,0,Se,R)});t(Q,new Xt,0,.632,.075,.459,.171,1,16777215,new _t({map:se,vertexColors:!0}));for(let be of[-1,1]){let Se=t(Q,b,be*.656,.206,.023,.07,.169,.07,p,c);Se.rotation.x=Ti/2,t(Q,b,be*.656,.206,.112,.053,.013,.053,g).rotation.x=Ti/2}if(!B){for(let be of[-1,1])n(Q,be*.58,.859,-.22,.065,.132,.113,g);n(Q,0,.926,-.22,1.807,.051,.172,U,c).rotation.x=.14}}H.add(Q)}s(H);for(let ue of $)H.add(ue.hinge);G.add(H),G.updateWorldMatrix(!0,!0);let he=new dt,fe=new Map,Ee=G.matrixWorld.clone().invert();G.traverse(ue=>{if(!ue.isMesh)return;fe.has(ue.material)||fe.set(ue.material,[]);let Q=ue.geometry.clone();Q.applyMatrix4(new Ze().multiplyMatrices(Ee,ue.matrixWorld)),fe.get(ue.material).push(Q)});for(let[ue,Q]of fe){let se=new st(Yr(Q),ue);se.castShadow=!ue.isMeshBasicMaterial&&ue!==d,se.receiveShadow=!0,he.add(se),Q.forEach(be=>be.dispose())}i.add(he);let Fe=new _t({color:16726307}),re=new _t({color:16775640});for(let ue of[-1,1]){let Q=new st(new kt(.413,.081,.017),Fe);Q.position.set(ue*.503,.642,-2.463),H.add(Q);let se=new st(new kt(.157,.071,.02),re);se.position.set(ue*.331,.344,-2.428),H.add(se);let be=C(H,ue*.52,.639,-2.491,1.31,16723730),Se=C(H,ue*.62,.626,2.456,1.36,16768426),R=new st(new Xt(.835,2.56),new _t({color:16722704,transparent:!0,depthWrite:!1,map:w,blending:Br}));R.rotation.x=-Ti/2,R.position.set(ue*.55,.014,-2.95),G.add(R),K.push({light:Q,reverse:se,red:be,warm:Se,trail:R})}function ve(ue,Q){let se=Q.seat===F,be=Q.door?.id===F?Q.door:null;if(G.position.set(ue.x,ue.y,ue.z),G.rotation.y=ue.angle,G.visible=!!(se||be),he.visible=!G.visible,he.visible){he.position.copy(G.position),he.rotation.y=ue.angle;return}H.rotation.x=ue.pitch,H.rotation.z=ue.roll,H.position.y=se?.0025*ua(Q.clock*31)+ue.impact*.013:0;for(let Se of $)Se.hinge.rotation.y=be&&Se.k===be.side?-Se.k*1.04*mt(0,.29,be.f)*(1-mt(.61,1,be.f)):0;for(let Se of W)Se.pivot.rotation.y=Se.z>0?ue.steer:0,Se.roll.rotation.x=ue.spin;for(let Se of K)Se.light.visible=se&&ue.brake,Se.reverse.visible=se&&ue.gear===-1,Se.red.visible=Se.warm.visible=Se.trail.visible=se,Se.red.material.opacity=ue.brake?.98:.32,Se.warm.material.opacity=.57,Se.trail.material.opacity=ue.brake?.825:.276}return{base:G,body:H,update:ve}}let L=Fn.map((F,z)=>z?M(z):null);return{list:L,step(F){for(let z=1;z<L.length;z++)L[z].update(F.fleet[z],F)}}}var{cos:Um,sin:vM,PI:ui}=Math;function Om({city:i,group:e,add:t,box:n,bar:r,rod:s,oval:o,sign:a,texture:l,paint:c,lit:u,leaf:h}){let f=1788,d=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,g=M=>M[Math.floor(d()*M.length)],x=11372640,p=1913656,m=16770758,y=5534777,_=new _t({transparent:!0,opacity:.66,depthWrite:!1,vertexColors:!0,map:l(128,128,M=>{let L=M.createRadialGradient(64,64,3,64,64,64);L.addColorStop(0,"rgba(24,16,16,1)"),L.addColorStop(.64,"rgba(24,12,16,.47)"),L.addColorStop(1,"rgba(24,12,16,0)"),M.fillStyle=L,M.fillRect(0,0,128,128)})}),b=new Xt;function S(M,L,F,z){t(i,b,M,.008,L,F,z,1,16777215,_).rotation.x=-ui/2}for(let[M,L]of Zn)S(M,L,2.1,2.55);for(let[M,L]of Zr)S(M,L,1.58,3.55);for(let[M,L]of yr){S(M,L,1.22,1.22);let F=Math.sign(M);for(let N of[.14,.27,.68,.85,5.91,6.37])s(i,M,N,L,N<1?.318:.157,.052,N<1?.318:.157,x,c);let z=e(i,M,0,L,-F*ui/2);n(z,0,2.1,.089,.455,.657,.047,p),L===31||L===-38?a(z,0,2.1,.121,.426,.618,"BUS","#175162","#fff1c6"):a(z,0,2.1,.121,.426,.618,"P","#1e6963","#f5eace")}for(let M of[-1,1]){for(let L of[22.42,11.44,-14.53,-25.1,34.81,-35]){let F=M*5.639;n(i,F,-.107,L,.451,.018,.884,1710882);for(let z=0;z<12;z++)n(i,F,-.09,L-.395+.071*z,.429,.016,.026,6838605,c);for(let z of[-1,1])n(i,F+z*.207,-.093,L,.026,.014,.865,9797994)}for(let L of[-20,17]){let F=e(i,M*5.05,0,L);s(F,0,-.106,0,.678,.025,.678,2499881),s(F,0,-.091,0,.554,.01,.554,6380114);for(let z=-3;z<=3;z++)n(F,0,-.084,z*.058,.46-.054*Math.abs(z),.012,.025,3352626)}for(let L=0;L<264;L++){let F=M*(5.34+d()**1.9*4.4),z=d()*92-46,N=Math.abs(F)<6.13||Math.abs(z-17)<4.5||Math.abs(z+19.75)<4.24?-.099:.009,O=t(i,b,F,N,z,.014+d()*.034,.04+d()*.089,1,g([10380342,12814667,6902316,6436644,8218946,13152123]));O.rotation.order="YXZ",O.rotation.x=-ui/2,O.rotation.y=d()*ui}}for(let[M,L,F,z]of[[-13,11.09,0,"OCEAN  DR"],[13,11.41,0,"PALM  AVE"],[-13,-14.48,ui,"PALM  AVE"],[13,-25.99,0,"MAR\xC9A  ST"]]){let N=-Math.sign(M),O=e(i,M,3.05,L,F),U=N*Um(F);r(O,[0,.33,0],[U*1.72,.33,0],.053,p),n(O,U*.89,.024,0,1.57,.395,.092,p),a(O,U*.89,.024,.052,1.54,.37,z,"#17493f","#fffddb")}function w(M,L,F,z){n(M,L,.315,F,z,.51,.42,13085573),n(M,L,.56,F,z+.09,.118,.485,m),n(M,L,.617,F,z-.07,.043,.388,4468511);for(let N=0;N<z*18;N++){let O=L+(d()-.5)*(z-.12),U=F+(d()-.5)*.37,P=.22+d()*.487,B=o(M,O,.56+P*.41,U,.181,P,.122,g([2638381,2774327,y,6782258,9741379]));if(B.rotation.z=d()*1.34-.67,B.rotation.x=(U-F)*3.2,N%2===0){let H=g([13643084,16744833,15483703,14703436]);for(let G=0;G<3;G++)o(M,O+Um(G*2)*.049,.51+P,U+vM(G*2)*.056,.099,.085,.075,H)}}}let C=new _t({transparent:!0,opacity:.56,blending:Br,depthWrite:!1,vertexColors:!0,side:Wt,map:l(128,128,M=>{let L=M.createRadialGradient(64,64,0,64,64,63);for(let[F,z]of[[0,1],[.12,.64],[.36,.27],[.71,.075],[1,0]])L.addColorStop(F,"rgba(255,244,221,"+z+")");M.fillStyle=L,M.fillRect(0,0,128,128)})});function T(M,L,F,z,N,O,U){t(M,b,L,F,z,N,O,1,U,C)}function v([M,L,F,z,N,O],U,P,B,H,G){let k=O==="depot",K=O==="motel",W=O==="diner";for(let $ of[-1,1]){let q=$*(z/2-.63);if((k||K||O==="cinema")&&w(U,$*(z/2-2.27),.249,3.01),$===1)for(let oe of[.36,.42,.48])n(U,0,oe,.031,z,.035,.092,P);let te=e(U,$*z/2,0,-F/2,$*ui/2);for(let oe of[.38,.46,.54,2.75,2.88])n(te,0,oe,.071,F,.063,.071,P);n(te,-F*.31,1.591,.108,1.39,2.413,.119,5654340),n(te,-F*.31,1.535,.18,1.229,2.354,.063,P),n(te,-F*.31+.42,1.39,.249,.09,.19,.09,x,c);for(let oe=0;oe<7;oe++)n(te,-F*.31,.619+oe*.044,.228,.678,.029,.036,p);for(let oe of[-1,1])s(te,oe*(F*.5-.51),N*.5,.108,.107,N,.107,x,c);if(k||K||W||O==="cinema"){let oe=K?"PALMERA":k?"SANTA VELORA":W?"Bluebird":"CINE  MIRAMAR",he=K?"MOTOR LODGE    \u2022    POOL    \u2022    A/C":k?"INTERCITY    \u2022    TICKETS    \u2022    PARCELS":W?"BURGERS    \u2022    PIE    \u2022    COFFEE":"TWO SHOWS NIGHTLY",fe=K?"#923544":k?"#224861":W?"#b03437":"#7b2c37";n(te,1,1.665,.134,6.32,1.845,.156,7950404),a(te,1,1.88,.221,6.17,1.206,oe,fe,"#fff0c8",W||K?"script":"neon"),a(te,1,1.031,.221,6.17,.412,he,"#f9d59d",fe)}if(k||K){let oe=H+$*1.28;n(U,oe,2.16,.192,.15,.78,.27,p),s(U,oe,2.16,.38,.149,.56,.149,16769697,u);for(let he of[-1,1])s(U,oe,2.16+he*.3,.38,.211,.098,.211,x,c);T(U,oe,2.16,.51,1.1,1.42,16751185)}O!=="bar"&&(n(U,q,2.11,.425,.158,1.06,.105,p),r(U,[q,2.12,.42],[q,2.89,G-.149],.055,x,c))}for(let $=-z/2+.63;$<z/2;$+=1.02)n(U,$,2.83,G/2,.043,.063,G-.024,7557445),(K||W||O==="cinema")&&(o(U,$,2.89,G+.099,.089,.089,.092,16770743,u),T(U,$,2.89,G+.156,.664,.664,16750650));for(let $=-z/2+1.3;$<z/2;$+=2.1){n(U,$,2.845,.8,.82,.055,.254,8742230,c);let q=t(U,b,$,2.792,.8,1.44,.78,1,16751445,C);q.rotation.x=ui/2}if(k)for(let $ of[-7.88,1.34,6.65]){let q=e(U,$,2.474,1.21,-ui/2),te=$<0?"BAY   3":$<3?"TICKETS":"BAY   2";n(q,0,0,0,1.554,.412,.092,p);for(let oe of[-1,1])s(q,.52*oe,.315,0,.031,.41,.031,x);a(q,0,0,.049,1.51,.376,te,"#193d4a","#ffde8d"),a(e(q,0,0,0,ui),0,0,.049,1.51,.376,te,"#193d4a","#ffde8d")}if(K){for(let $ of[-7.3,-.8,9.2])for(let q of[.09,.52,.62,2.53,2.66,2.776])s(U,$,q,1.35,q<.56?.44:.288,.052,q<.56?.44:.288,x,c);for(let $ of[-1,1]){let q=e(U,-5.2+.327*$,6.63,1.54,$*ui/2);for(let te=-2;te<3;te++)T(q,0,te*1.2,.09,2.42,2.7,16463400);for(let te=0;te<23;te++)for(let oe of[-1,1])o(q,oe*.727,3.07-te*.277,.112,.063,.063,.063,16771216,u)}}}return{wall:v,alphaShadow:_,glow:C}}function Fm({root:i,horizon:e,group:t,add:n,box:r,bar:s,rod:o,paint:a,lit:l,sign:c}){let u=[];r(e,-100,.06,0,66,.69,211,8416605);for(let d=-68;d<80;d+=7){for(let g of[-1,1])s(e,[-61,2.4,d],[-61,4.71,d+g*1.93],.449,10191472);r(e,-58.1,5.48,d,.179,.743,7.04,10651763),r(e,-58,5.86,d,.142,.159,7.04,5391174),r(e,-61,4.752,d,5.78,.372,7.013,5720395),r(e,-67,.58,d,1.53,.81,7,10783601),r(e,-67.12,1.096,d,.234,.266,7,15845279),d%2&&(s(e,[-58,5.67,d],[-58,9.3,d],.085,4078914),r(e,-58.56,9.31,d,1.16,.124,.165,4078914),r(e,-58.99,9.245,d,.41,.13,.166,16763764,l))}for(let d=-49;d<50;d+=6.5){let g=t(e,-38.5,0,d);r(g,0,-.116,0,1.592,.31,6.51,9198135);for(let x of[-1,1])o(g,.772,.012,x*2.9,.263,2.184,.263,5587511),o(g,.772,1.124,x*2.9,.351,.182,.351,14930875),r(g,-4,-.115,x*2.7,7.08,.32,.527,10776134)}for(let d of[-35,-24,-10,2,11,26,38]){let g=t(i,-44.5,0,d,.28*Math.sin(d));u.push(g);let x=new Mn(1,.67,.95,10);n(g,x,0,-.124,0,1.258,1,3.636,16248532,a),o(g,0,.29,0,2.572,.165,7.322,2113614),o(g,0,.417,0,2.441,.122,7.06,16773067),r(g,0,.69,-.38,1.57,.607,2.94,15655114);for(let p of[-1,1])for(let m of[-1,1])r(g,p*.793,.76,m*.51-.48,.031,.241,.91,2503492);o(g,0,4,.34,.074,7.4,.074,12627350),s(g,[0,1.91,.37],[0,1.91,-2.14],.09,11972263);for(let p of[-1,1])s(g,[0,.421,p*3.1],[0,7.34,.34],.023,3682095);r(g,0,7.24,.033,.033,.35,.64,d>0?13189429:2714235)}let h=t(e,-31.74,1.13,17,ui/2);r(h,0,0,0,2.42,.482,.108,7753005),c(h,0,0,.061,2.385,.44,"PELICAN  PIER","#13483f","#fff2c4");for(let d of[-1,1])o(h,.78*d,-.256,0,.067,.91,.067,6046516);let f=function(d){for(let[g,x]of u.entries())x.position.y=.045*Math.sin(d*.72+g*3.1),x.rotation.z=Math.sin(d*.631+g)*.027};return f.boats=u,f}var sn=Math.PI,Kn=Math.sin,hi=Math.cos,yc=(...i)=>new V(...i),zm=i=>new He(i),Rn=16772557,ns=2109504,Mc=1995124,fo=13191992;var yM=8972763;function Bm(i,e,t,n){let r=Im(t),s=8357,o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=I=>I[Math.floor(o()*I.length)];function l(I,J,Z,j=1){let A=e(I,J);Z(A.getContext("2d"),I,J);let Y=new ur(A);return Y.colorSpace=xt,Y.wrapS=Y.wrapT=si,Y.repeat.setScalar(j),Y.anisotropy=4,Y}let c=new dt;i.add(c);let u=(I,J=0,Z=0,j=0,A=0)=>{let Y=new dt;return I.add(Y),Y.position.set(J,Z,j),Y.rotation.y=A,Y},h=new Et({vertexColors:!0,roughness:.89}),f=new Et({vertexColors:!0,roughness:.32,metalness:.18}),d=new Et({vertexColors:!0,roughness:.18,metalness:.38}),g=new _t({vertexColors:!0}),x=new Et({vertexColors:!0,side:Wt,roughness:.82});ca(d),_c(f),n&&(n.colorSpace=xt,n.anisotropy=4);let p=n?ca(new _t({map:n,vertexColors:!0}),!0):null,m=new Xs(.5,0),y=new kt,_=new Ys(.5,8,6),b=new Mn(.5,.5,1,9),S=new Mn(.5,.5,1,16),w=new Map;function C(I,J,Z,j,A,Y,ne,ye,ae,Te=h){let me=new st(J,Te);return me.position.set(Z,j,A),me.scale.set(Y,ne,ye),I.add(me),me.tint=ae,me}let T=(I,...J)=>C(I,y,...J),v=(I,...J)=>C(I,J[3]<.199?m:_,...J),M=(I,...J)=>C(I,b,...J),L=yc(0,1,0);function F(I,J,Z,j,A,Y=h){let ne=yc(...J),ye=yc(...Z),ae=ne.clone().lerp(ye,.5),Te=M(I,ae.x,ae.y,ae.z,j,ne.distanceTo(ye),j,A,Y);return Te.quaternion.setFromUnitVectors(L,ye.sub(ne).normalize()),Te}function z(I){I.updateWorldMatrix(!0,!0);let J=I.matrixWorld.clone().invert(),Z=new Map,j=new Ze;I.traverse(A=>{if(!A.isMesh||A.tint===void 0)return;let Y=A.geometry,ne=A.material;Y.index&&(w.has(Y)||w.set(Y,Y.toNonIndexed()),Y=w.get(Y));let ye=Y.clone();ye.applyMatrix4(j.multiplyMatrices(J,A.matrixWorld));let ae=zm(A.tint),Te=ye.attributes.position.count,me=new Float32Array(Te*3);for(let ge=0;ge<Te;ge++){let Ie=ye.attributes.position.getY(ge),Re=ne.isMeshBasicMaterial?1:.67+.33*ot((Ie+.05)/1.64,0,1);(ne===U||ne===O)&&(Re=1),me[ge*3]=ae.r*Re,me[ge*3+1]=ae.g*Re,me[ge*3+2]=ae.b*Re}ye.setAttribute("color",new Bt(me,3)),Z.has(ne)||Z.set(ne,[]),Z.get(ne).push(ye)}),I.clear();for(let[A,Y]of Z){let ne=Yr(Y,!1),ye=new st(ne,A);ye.castShadow=!A.isMeshBasicMaterial&&A!==d,ye.receiveShadow=!0,I.add(ye),Y.forEach(ae=>ae.dispose())}return I}function N(I,J,Z,j){for(let A=0;A<j;A++)I.fillStyle=o()>.5?"rgba(246,215,197,.16)":"rgba(34,24,30,.18)",I.fillRect(o()*J,o()*Z,o()*2+.4,o()*1.75+.3)}let O=new Et({map:l(512,512,(I,J,Z)=>{I.fillStyle="#48474c",I.fillRect(0,0,J,Z),N(I,J,Z,41500);for(let j=0;j<55;j++)I.fillStyle="rgba(6,23,30,.034)",I.fillRect(o()*J,0,o()*21+2,Z);I.strokeStyle="#312f3466",I.lineWidth=1.5;for(let j=0;j<9;j++){I.beginPath();let A=o()*510,Y=o()*500;I.moveTo(A,Y);for(let ne=0;ne<20;ne++)I.lineTo(A+=o()*10-4,Y+=o()*9-2);I.stroke()}}),roughness:.68,vertexColors:!0}),U=new Et({map:l(512,512,(I,J,Z)=>{I.fillStyle="#756965",I.fillRect(0,0,J,Z);for(let j=0;j<512;j+=128)for(let A=0;A<512;A+=128)I.fillStyle=a(["#b9a698","#bea99b","#c7b2a1","#c4b5aa","#c1ad9f"]),I.fillRect(j+1,A+1,126.5,126.5),I.fillStyle="#36282925",I.fillRect(j+1,A+1,126,2),I.fillRect(j+1,A+1,2,126),I.fillStyle="#ffedde77",I.fillRect(j+1,A+126,126,1),I.fillRect(j+126,A+1,1,126);N(I,J,Z,24500)}),vertexColors:!0});function P(I,J,Z,j,A,Y,ne,ye=5.8){let ae=new Xt(j,A),Te=ae.attributes.uv;for(let ge=0;ge<4;ge++)Te.setXY(ge,Te.getX(ge)*j/ye,Te.getY(ge)*A/ye);let me=C(I,ae,J,Y,Z,1,1,1,16777215,ne);return me.rotation.x=-sn/2,me}function B(I,J,Z,j,A,Y,ne,ye,ae,Te="block"){let me=128,ge=Math.max(96,Math.round(me*A/Y)),Ie=l(ge,me,(De,Ye,We)=>{De.fillStyle=ye,De.fillRect(0,0,Ye,We),De.strokeStyle=ae,De.lineWidth=We*.02,De.strokeRect(4,4,Ye-8,We-8),De.fillStyle=ae,De.textAlign="center",De.textBaseline="middle",De.font=Te==="script"?"bold italic 84px Georgia, serif":"900 84px Arial, sans-serif",De.shadowColor=ae,De.shadowBlur=Te==="neon"?13:0,De.fillText(ne,Ye*.5,We*.55,Ye*.88)}),Re=new _t({map:Ie,vertexColors:!0});return C(I,new Xt,J,Z,j,A,Y,1,16777215,Re)}let H=new Et({vertexColors:!0,roughness:.36,metalness:.12,map:l(128,192,(I,J,Z)=>{let j=I.createLinearGradient(0,0,0,Z);j.addColorStop(0,"#527789"),j.addColorStop(.55,"#304655"),j.addColorStop(.61,"#efb483"),j.addColorStop(.71,"#977465"),j.addColorStop(1,"#243944"),I.fillStyle=j,I.fillRect(0,0,J,Z),I.fillStyle="#182930ac";for(let A=0;A<J;A+=11)I.fillRect(A,108+o()*30,12,Z);for(let A=0;A<J;A+=14)I.fillStyle="#fff6d51f",I.fillRect(A,0,3,Z);I.fillStyle="#20262e92",I.fillRect(0,0,J,22);for(let A=0;A<52;A+=6)I.fillRect(0,A,J,2);I.fillStyle="#fff0c51f",I.beginPath(),I.moveTo(122,0),I.lineTo(119,111),I.lineTo(28,192),I.lineTo(0,192),I.fill()})});function G(I,J,Z,j,A,Y,ne=Rn,ye=-1,ae=0){let Te=ye>=0&&p;if(Te){let me=new Xt,ge=me.attributes.uv,Ie=ye%2*.5,Re=ye<2?.5:0;for(let De=0;De<4;De++){let Ye=ge.getX(De),We=ae<0?.103:.233,vt=ae<0?.039+(-ae-1)*.103:ae%2*.247;ae>=2&&ae%4>1&&(Ye=1-Ye),ge.setXY(De,Ie+.005+vt+We*Ye,Re+.038+ge.getY(De)*.438)}C(I,me,J,Z,j+.101,A,Y,1,16777215,p);for(let De of[-1,1])T(I,J+De*(A/2-.022),Z,j+.135,.05,Y+.08,.087,11770999,f),T(I,J,Z+De*(Y/2-.011),j+.135,A,.043,.09,11905684,f);for(let De=0;De<ae%4+1;De++)T(I,J,Z+Y*.455-De*.046,j+.144,A,.026,.072,6835521)}T(I,J,Z,j,A+.14,Y+.16,.17,ne),Te||C(I,new Xt,J,Z,j+.101,A,Y,1,16777215,H),T(I,J,Z,j+.12,.045,Y,.045,3491656),T(I,J,Z+Y*.32,j+.118,A,.04,.05,ns),T(I,J,Z-Y/2-.084,j+.12,A+.27,.14,.29,ne)}r.bind(O,"tarmac"),r.bind(U,"paving");let k=u(c);P(k,0,0,74,114,-.115,O,6);for(let I of[-1,1]){for(let[J,Z]of[[-36,24],[-1.5,28],[35,27]]){let j=J===-1.5;if(j){P(k,I*15.535,J,19.07,Z,0,U),P(k,I*30.645,J,2.71,Z,0,U);for(let A of[25.07,29.29])for(let Y=0;Y<28;Y++)T(k,I*A,-.051,J-13.5+Y,.157,.165,.989,Y<3||Y>24?fo:15391934);for(let A of[25.48,28.88])T(k,I*A,-.107,J,.065,.01,26.8,15655103);for(let A of[-14.81,11.81])for(let Y of[-1,1])T(k,I*27.18+Y*.88,-.108,A,1.52,.012,.16,15127721);for(let A of[-19.75,17])for(let Y=8;Y<24;Y+=4)T(k,Y*I,-.106,A,2.5,.012,.086,16172642)}else P(k,I*19,J,26,Z,0,U);for(let A=-Z/2+.5;A<Z/2;A+=1)T(k,I*6.03,-.049,J+A,.23,.17,.993,Math.abs(A)>Z*.5-3?fo:15061164);for(let A of[-1,1])T(k,I*(j?15.535:19),-.05,J+A*Z/2,j?19.07:26,.14,.17,14993062),j&&T(k,I*30.645,-.05,J+A*Z/2,2.71,.14,.17,14993062)}T(k,I*.11,-.109,0,.074,.009,109,14920274),I<0&&T(k,I*31.95,.26,0,.35,.68,100,Rn);for(let J=-49;J<49;J+=4)I<0&&T(k,I*31.9,.55,J,.51,1.3,.51,13877411),I<0&&T(k,I*31.9,1.23,J,.61,.09,.61,Rn),Math.abs(J-17)>4&&Math.abs(J+20)>4&&T(k,I*3.71,-.107,J,.095,.01,2.4,14470067);for(let J of[17,-19.75]){for(let Z=0;Z<10;Z++)T(k,-5.45+Z*1.21,-.104,J+I*2.9,.66,.01,1.88,15326409);T(k,I*2,-.102,J+I*4.65,3.8,.01,.28,Rn)}}let K=l(512,256,(I,J,Z)=>{I.clearRect(0,0,J,Z);for(let j of[-1,1])for(let A=46;A>=0;A--){let Y=(A+.21*o())/48,ne=Y*J,ye=(.28+.72*Kn(sn*(Y*.96+.04))**.61)*(1-Y**6),ae=ye*(95+o()*30),Te=Math.min(511,ne+ye*(44+105*Y)),me=128+j*ae;I.fillStyle=a(["#dbd481","#89a361","#cada93","#b8ba6e","#eff0bc"]),I.beginPath(),I.moveTo(ne,128-j*1),I.quadraticCurveTo(ne+(Te-ne)*.24,128+j*ae*.79,Te,me),I.quadraticCurveTo(ne+16,128+j*ae*.46,ne+14,128-j*1),I.closePath(),I.fill(),I.strokeStyle="#fff3c780",I.lineWidth=1.16,I.beginPath(),I.moveTo(ne+6,128),I.quadraticCurveTo(ne+15,128+j*ae*.55,Te,me),I.stroke()}I.fillStyle="#efe484",I.beginPath(),I.moveTo(0,122),I.lineTo(J,128),I.lineTo(0,134),I.fill()});K.wrapS=K.wrapT=yn,x.map=K,x.alphaTest=.34,x.roughness=.69,x.shadowSide=Wt;let W=new Et({roughness:.89,vertexColors:!0,map:l(256,256,(I,J,Z)=>{I.fillStyle="#a28469",I.fillRect(0,0,J,Z);for(let j=0;j<34;j++)I.strokeStyle=a(["#54342654","#6c493a6a","#d2aa87ab","#31212160"]),I.lineWidth=1+o()*4,I.beginPath(),I.moveTo(0,j*8-2),I.bezierCurveTo(56,j*8+9,173,j*8-11,J,j*8-2),I.stroke();N(I,J,Z,15280)})});function $(I,J,Z,j){let A=o()*sn*2,Y=J,ne=Z;for(let Re=0;Re<12;Re++){let De=J+(Re+1)**2*.006*hi(A),Ye=Z+(Re+1)**2*.006*Kn(A),We=.421-Re*.014+.141*Math.exp(-Re*1.1);F(I,[Y,Re*j/12-.025,ne],[De,(Re+1)*j/12+.024,Ye],We,a([14532771,15653065,12627352]),W),M(I,Y,Re*j/12,ne,We+.01,.048,We+.01,4468776),Y=De,ne=Ye}let ye=[],ae=[],Te=[],me=[];for(let Re=0;Re<16;Re++){let De=Re*2.403+A,Ye=hi(De),We=Kn(De),vt=(2.18+o()*1.69)*(j/7.6)**.5,It=3.33-Re*.192,Xe=1.93+o()*1.01,yt=zm(Re>13?a([9793595,7951921,5329447]):a([5013332,7510089,6847790,8759128,3627316,6524215,10399312])),Ft=(Pt,wi=0)=>[Y+vt*Pt*Ye-wi*We,j+It*Pt-Xe*Pt*Pt-.47*Math.abs(wi)+.045*Kn(Pt*12+De),ne+vt*Pt*We+wi*Ye],Dt=.54+o()*.29;for(let Pt=0;Pt<7;Pt++){let wi=Pt/7,vo=(Pt+1)/7;for(let D of[-1,1])for(let[ie,ce]of[[wi,0],[vo,0],[vo,D],[wi,0],[vo,D],[wi,D]]){ye.push(...Ft(ie,Dt*ce)),Te.push(ie,ce*.5+.5);let de=yc((2*ie*Xe-It)/vt*Ye-.33*We*D,1,(2*ie*Xe-It)/vt*We+.33*Ye*D).normalize();ae.push(...de.toArray());let le=.71+ie*.45;me.push(yt.r*le,yt.g*le,yt.b*le)}}}let ge=new Mt;for(let[Re,De,Ye]of[["position",ye,3],["normal",ae,3],["uv",Te,2],["color",me,3]])ge.setAttribute(Re,new Ke(De,Ye));let Ie=new st(ge,x);I.add(Ie),Ie.keep=!0;for(let Re=0;Re<6;Re++)v(I,Y+.23*Kn(Re),j-.29,ne+.23*hi(Re),.34,.57,.35,6571820);T(I,J,.008,Z,1.08,.015,1.22,7625285);for(let Re of[-1,1])T(I,J+Re*.54,.015,Z,.055,.034,1.24,10256480),T(I,J,.015,Z+Re*.61,1.11,.034,.042,9927002);for(let Re=0;Re<13;Re++){let De=sn*2*o(),Ye=.24+o()*.19,We=v(I,J+Ye*Kn(De),.067,Z+Ye*hi(De),.116,.19+o()*.15,.085,a([4807969,6713651,4477988,3560229]));We.rotation.z=-Kn(De)*.96,We.rotation.x=hi(De)*.96}}for(let[I,J]of Zn)$(k,I,J,5.9+o()*4.1);for(let[I,J]of yr){let Z=Math.sign(I);M(k,I,3.3,J,.13,6.6,.13,4801354),M(k,I,.42,J,.28,.84,.28,ns),F(k,[I,6.5,J],[I-Z*2.1,7.2,J],.085,4406849),T(k,I-Z*2.25,7.17,J,.92,.19,.38,ns),T(k,I-Z*2.25,7.06,J,.83,.08,.32,16767892,g)}for(let I=-49;I<53;I+=17){M(k,11.3,4.76,I,.21,9.52,.21,5652018),T(k,11.3,8.94,I,2.29,.17,.14,3813425);for(let J of[10.5,11.56,12.05])for(let Z=0;Z<9;Z++){let j=A=>[J,9.08-.65*Kn(A*sn/9),I+A*17/9];F(k,j(Z),j(Z+1),.023,2695466)}}for(let[I,J]of Zr){let Z=u(k,I,0,J,Math.sign(I)*sn/2);for(let j=0;j<4;j++)T(Z,0,.49,.15*j-.22,2.1,.07,.13,11497803),j<3&&T(Z,0,.65+j*.15,-.28,2.1,.121,.055,11365705);for(let j of[-.78,.78])T(Z,j,.25,0,.09,.49,.55,Mc),T(Z,j,.71,-.32,.08,.7,.07,Mc)}function q(I,J,Z){T(I,J,.32,Z,.97,.64,1.13,14270888),T(I,J,.65,Z,1.09,.12,1.25,Rn);for(let j=0;j<21;j++){let A=(o()-.5)*.81,Y=o()-.5,ne=v(I,J+A,.95,Z+Y,.28,.43+o()*.46,.242,a([6780485,2971968,5341278]));ne.rotation.z=-A*1.9,ne.rotation.x=Y*1.3,j%3===0&&v(I,J+A,1.26,Z+Y,.165,.19,.166,16141143)}}let te={motel:[16167061,2853005,"PALMERA","#125b61","#ffffbd"],depot:[15256994,2383213,"SANTA VELORA  \u2022  BUS","#153851","#ffde89"],bar:[7386800,15033425,"LA PERLA","#b3392c","#fbe2ae"],club:[14792040,3362936,"CASA DEL SOL","#25425b","#ffd283"],cinema:[14277561,12800841,"CIN\xC9 MIRAMAR","#892c39","#ffeba3"],diner:[6926269,9776957,"Bluebird","#ac3739","#ffdc90"],shop:[15571834,3687513,"MAR\xC9A   \u2022   RECORDS","#282438","#ffc89a"]},oe=Om({city:k,group:u,add:C,box:T,bar:F,rod:M,oval:v,sign:B,texture:l,paint:f,lit:g,leaf:x});function he(I){let[J,Z,j,A,Y,ne]=I,ye=Math.sign(J),ae=u(k,J-ye*j/2,0,Z,-ye*sn/2),[Te,me,ge,Ie,Re]=te[ne];T(ae,0,Y/2,-j/2,A,Y,j,Te,r.plaster),T(ae,0,Y-.2,-j/2,A+.41,.29,j+.49,me);for(let Xe of[.16,3.15,Y-.57,Y+.1])T(ae,0,Xe,-j/2,A+.28,.17,j+.25,Rn);for(let Xe=0;Xe<4;Xe++){let yt=o()*(A-3)-A/2+1.5;T(ae,yt,Y+.36,-3-o()*6,1.5,.84,1.94,10262160)}for(let Xe=4.83;Xe<Y-1;Xe+=2.74){let yt=Math.floor(A/2.9);for(let Ft=0;Ft<yt;Ft++){let Dt=A*((Ft+.5)/yt-.5);if(G(ae,Dt,Xe,0,1.7,1.59),ne==="motel"||ne==="club"){T(ae,Dt,Xe-.31,.76,2.83,.07,.09,me);for(let Pt=-1.38;Pt<1.46;Pt+=.3)T(ae,Dt+Pt,Xe-.69,.76,.048,.78,.05,me);T(ae,Dt,Xe-1.11,.42,3.14,.21,1.01,Rn)}else if(Ft%2===1){T(ae,Dt,Xe-.66,.25,.82,.39,.45,10656913);for(let Pt=0;Pt<5;Pt++)T(ae,Dt,Xe-.78+.056*Pt,.49,.66,.032,.01,5525068)}}for(let Ft of[-1,1])for(let Dt=0;Dt<4;Dt++){let Pt=u(ae,Ft*A/2,0,-1.7-Dt*2.94,Ft*sn/2);G(Pt,0,Xe,0,1.65,1.69)}}let De=Rt[ne],Ye=De?(De.z-Z)*ye:0,We={shop:1,diner:0,bar:0,motel:2,depot:3}[ne]??-1,vt=Math.floor(A/2.31);for(let Xe=0;Xe<vt;Xe++){let yt=A*((Xe+.5)/vt-.5);Math.abs(yt-Ye)>2.02&&G(ae,yt,1.65,0,A/vt-.27,2.13,Rn,ne==="motel"&&Math.abs(yt-Ye)>5?-1:We,ne==="motel"?yt<Ye?-1:-4:Xe)}T(ae,Ye,1.38,.13,2.29,2.73,.26,me);for(let Xe of[-1,1])G(ae,Ye+Xe*.49,1.6,.25,.77,1.87,ns,We,Xe<0?-2:-3),F(ae,[Ye+Xe*.17,.89,.41],[Ye+Xe*.17,1.42,.41],.052,Rn);let It=ne==="depot"?2.78:1.75;oe.wall(I,ae,me,Te,Ye,It),T(ae,0,2.96,It/2,A+.13,.22,It,me);for(let Xe of[0,.14])T(ae,0,2.9+Xe,It+.03,A+.19,.047,.09,Xe?yM:16756330,g);for(let Xe=-A/2+1.3;Xe<A/2;Xe+=2.1)T(ae,Xe,2.811,.8,.69,.037,.19,16768407,g);T(ae,Ye,3.59,.36,Math.min(A-.6,9.7)+.21,1.23,.57,me),B(ae,Ye,3.59,.664,Math.min(A-.6,9.7),1.08,ge,Ie,Re,ne==="diner"?"script":"neon");for(let Xe of[-1,1]){let yt=Xe*(A/2-.46);T(ae,yt,1.53,.1,.63,3.06,.53,me);for(let Ft=0;Ft<4;Ft++)T(ae,yt,2.17+Ft*.192,.4,.65,.045,.045,Rn)}if(ne==="diner"&&(q(ae,4.1,.68),q(ae,-3.4,.68)),ne==="motel"){for(let yt of[-7.3,-.8,9.2])M(ae,yt,1.5,1.35,.24,3,.24,me),M(ae,yt,.27,1.35,.42,.55,.42,Rn);let Xe=u(ae,-5.2,0,1.54);T(Xe,0,6.63,0,.43,6.62,1.73,fo);for(let yt of[-1,1]){let Ft=u(Xe,.23*yt,6.63,0,yt*sn/2);T(Ft,0,0,0,1.7,6.43,.101,10366776);for(let Dt of[-1,1])T(Ft,.79*Dt,0,.07,.055,6.35,.055,16767880,g);for(let Dt=0;Dt<5;Dt++)B(Ft,0,2.4-1.2*Dt,.085,1.13,1.13,"MOTEL"[Dt],"#9c2735","#ffe1a3","neon")}B(ae,2.12,1.82,.33,1.51,.67,"VACANCY","#582c3b","#ff9772","neon")}}vr.forEach(he);let fe=u(k,11.15,0,-10.52,-sn/2);T(fe,0,1.25,-.43,1,2.5,.18,Mc),T(fe,0,2.32,0,1.06,.4,1.02,Rn),B(fe,0,2.31,.53,.98,.31,"PHONE","#265785","#ffffff");for(let I of[-.465,.465])T(fe,I,1.09,0,.055,2.18,.97,4228758,d),T(fe,I,1.1,.46,.085,2.2,.09,Rn);T(fe,0,1.32,-.24,.49,.81,.3,ns),T(fe,0,1.29,-.079,.25,.26,.06,9870756),F(fe,[-.21,1.15,.06],[-.21,1.56,.06],.104,fo);let Ee=Lm({city:k,group:u,add:C,box:T,bar:F,rod:M,oval:v,sign:B,pane:G,paint:f,lit:g,glass:d,surf:r,floor:P,roadMat:O,paving:U,palm:$,windows:H,random:o,bake:z}),Fe=[];k.traverse(I=>{I.keep&&(I.updateWorldMatrix(!0,!1),Fe.push(I.geometry.clone().applyMatrix4(I.matrixWorld)))}),z(k);let re=new st(Yr(Fe),x);re.castShadow=!0,k.add(re);let ve=u(c),ue=[0,1,2].map(I=>{let J=l(768,768,(Z,j,A)=>{Z.fillStyle=["#e9d8bd","#76868e","#edc1a8"][I],Z.fillRect(0,0,j,A);for(let Y=0;Y<8;Y++){let ne=96*Y;for(let ye=0;ye<12;ye++){let ae=64*ye,Te=[7,2,12][I],me=[60,87,53][I],ge=64-Te*2;Z.fillStyle="#192327",Z.fillRect(ae+Te-2,ne+4,ge+4,me+6);let Ie=o()<(I===1?.097:.17),Re=Z.createLinearGradient(ae,ne,ae+12,ne+me);if(Re.addColorStop(0,Ie?"#f9d99e":a(["#314553","#1c3246","#39546d","#425162"])),Re.addColorStop(1,Ie?"#f2945d":a(["#c28f68","#678698","#79909d","#485666"])),Z.fillStyle=Re,Z.fillRect(ae+Te,ne+7,ge,me-1),Z.fillStyle=Ie?"#783e32aa":"#eee5d043",o()<.66&&Z.fillRect(ae+Te,ne+6,ge,o()*me*.91),Z.fillStyle="#162837ad",Z.fillRect(ae+32,ne+4,2,me+4),I!==1){if(Z.fillStyle="#584d47ab",Z.fillRect(ae,ne+76,64,5),Z.fillStyle="#fff4c997",Z.fillRect(ae,ne+81,64,3),I===2){Z.fillStyle="#4b5553",Z.fillRect(ae,ne+51,64,3);for(let De=0;De<64;De+=8)Z.fillRect(ae+De,ne+53,2,23)}}else Z.fillStyle="#fff6d8a4",Z.fillRect(ae,ne,2,96)}}});return new _t({map:J,vertexColors:!0})});function Q(I,J,Z,j,A,Y){let ne=ue[Y%3],ye=a([15061956,11190229,15518651,11909059,15254441]),ae=new kt(Z,A,j),Te=ae.attributes.uv;for(let me=0;me<24;me++){let ge=me<8?j:Z;Te.setXY(me,(Te.getX(me)*Math.round(ge/1.49)+Y%5)/12,Te.getY(me)*Math.max(3,Math.floor(A/2.87))/8)}if(C(ve,ae,I,A*.5,J,1,1,1,ye,ne),T(ve,I,A+.19,J,Z+.33,.42,j+.33,14796729),T(ve,I,A+.79,J,Z*.67,1.4,j*.54,10191483),Y%4===0&&(M(ve,I,A+2.69,J,.13,4.52,.13,ns),T(ve,I,A+5,J,.2,.26,.2,16727332,g)),Y%3!==1)for(let me of[-1,1])for(let ge of[-1,1])T(ve,I+Z*.483*me,A/2,J+j*.478*ge,Z*.055,A,j*.091,13287858);else Y%2===1&&T(ve,I+Z*.14,A*.44,J+j*.52,Z*.55,A*.88,j*.13,8557207)}for(let I of[-1,1]){for(let J=0;J<36;J++){let Z=I*(172+o()*54),j=o()*165-82;I<0&&(Z=-76-o()*38);let A=6+o()**2*37,Y=5+o()*9,ne=6+o()*9;Q(Z,j,Y,ne,A,J)}for(let J=0;J<20;J++){let Z=(J%10-4.5)*10+o()*4-2,j=I*(62+Math.floor(J/10)*16+o()*6),A=(J<10?7:13)+o()**1.8*25,Y=5+o()*6;I<0&&Z>8&&Z<33&&(A*=.44),J===4&&(A=34),(I>0||Math.abs(Z)>16)&&Q(Z,j,Y,8,A,J+1)}for(let J=0;J<10;J++)se(I<0?-36:164,J*11-53)}function se(I,J){M(ve,I,4,J,.3,8,.29,6046264);for(let Z=0;Z<7;Z++)v(ve,I+Kn(Z),8,J+hi(Z),3.7,.74,1.3,4613451).rotation.y=Z}for(let I of[-1,1])for(let J=0;J<14;J++)(I>0||Math.abs(59+J*9-142)>15)&&Q(59+J*9,I*(61+o()*6),8.65,11,8+o()*31,J);T(ve,101,-.12,56,122,.27,13,11835523),T(ve,0,-.12,56,97,.27,12,11835523);for(let I of[-49.5,49.5])for(let J=-30;J<32;J+=3.8)if(!(I<0&&Math.abs(J)<10)){T(ve,J,.57,I,3.5,.3,.2,16773071);for(let Z of[-1,1])T(ve,J+Z,.4,I,.21,.9,.2,ns),T(ve,J+Z*.53,.57,I,.78,.31,.22,13912883)}for(let I=-67;I<80;I+=7)T(ve,-61,1.6,I,1.45,7,1.34,10589321),T(ve,-61,5,I,6,.71,7.05,12099737);let be=Fm({root:c,horizon:ve,group:u,add:C,box:T,bar:F,rod:M,paint:f,lit:g,sign:B});for(let I of be.boats)z(I);let Se=new Et({map:l(512,512,(I,J,Z)=>{I.fillStyle="#367b88",I.fillRect(0,0,J,Z);for(let j=0;j<6900;j++)I.fillStyle=o()>.36?"#12274326":"#fcd69956",I.fillRect(o()*512,o()*512,o()*25+1,o()*1.9+.3)}),vertexColors:!0,roughness:.36});P(ve,-73,0,86,200,-.55,Se,13),z(ve),ve.children.forEach(I=>I.castShadow=!1);let R=Rm({root:c,group:u,add:C,box:T,rod:M,bar:F,oval:v,bake:z,sign:B,pane:G,paint:f,lit:g,roadMat:O,paving:U,ocean:Se,floor:P,surf:r}),E=Dm(r.map);c.add(E);let ee=k.children.filter(I=>I.material===U||I.material===O||I.material===oe.alphaShadow);ee.push(...R.hidden),ee.forEach(I=>I.castShadow=!1);let _e=[],pe=new _t({transparent:!0,opacity:.83,depthWrite:!1,vertexColors:!0,map:l(128,128,(I,J,Z)=>{let j=I.createRadialGradient(64,64,5,64,64,64);j.addColorStop(0,"rgba(8,6,12,1)"),j.addColorStop(.55,"rgba(13,9,16,.91)"),j.addColorStop(1,"rgba(13,9,16,0)"),I.fillStyle=j,I.fillRect(0,0,J,Z)})}),xe=12174022,Ne=1513501,Ce=1446935,Ue=new Mn(.5,.5,1,t?16:24);function Be(I,J,Z,j,A,Y,ne=1){let ye=C(I,new Xt,J,Y,Z,j,A,1,16777215,pe);ye.rotation.x=-sn/2}function Ge(I,J,Z,j){let A=[],Y=[],ne=([Te,me,ge,Ie,Re,De=0])=>[[-me+Re,Te-De,ge],[me-Re,Te-De,ge],[me,Te,ge-Re],[me,Te,Ie+Re],[me-Re,Te,Ie],[-me+Re,Te,Ie],[-me,Te,Ie+Re],[-me,Te,ge-Re]],ye=ne(J[0]);for(let Te=1;Te<J.length;Te++){let me=ne(J[Te]);for(let ge=0;ge<8;ge++){let Ie=(ge+1)%8;A.push(...ye[ge],...ye[Ie],...me[Ie],...ye[ge],...me[Ie],...me[ge]),Y.push(0,0,1,0,1,1,0,0,1,1,0,1)}ye=me}for(let Te=1;Te<7;Te++)A.push(...ye[0],...ye[Te],...ye[Te+1]),Y.push(0,0,1,0,1,1);let ae=new Mt;ae.setAttribute("position",new Ke(A,3)),ae.setAttribute("uv",new Ke(Y,2)),ae.computeVertexNormals(),C(I,ae,0,0,0,1,1,1,Z,j)}function Me(I,J,Z,j,A){let Y=u(c,I,-.105,J,j===1?0:sn),ne=Z==="bus",ye=[9516076,8829866,2179416,15381098,12869188,4092775][Z]??13878960,ae=ne?2.36:1.93,Te=ne?10.46:4.85;if(Be(Y,0,0,ae*1.67,Te*1.39,.006),T(Y,0,.389,0,ae-.27,.29,Te-.19,Ne),ne){Ge(Y,[[.42,1.1,5.08,-5.08,.22],[.55,1.19,5.23,-5.23,.16],[1.68,1.19,5.23,-5.23,.16],[2.98,1.136,5.11,-5.11,.16],[3.17,1.02,5,-5,.26]],ye,f),Ge(Y,[[1.81,1.202,5.24,-5.24,.17],[2.73,1.164,5.16,-5.16,.18]],1654875,d);for(let me=-5;me<=5;me++)T(Y,0,2.25,me*.985,2.394,1.01,.087,13745043,f);for(let[me,ge]of[[1.12,fo],[1.365,Mc],[2.91,fo]])T(Y,0,me,0,ae+.061,.19,Te-.14,ge,f);for(let me of[-1,1]){let ge=u(Y,me*1.2,0,0,me*sn/2);for(let Ie=0;Ie<5;Ie++){T(ge,0,.62+Ie*.07,.021,5.816,.027,.02,xe,f);for(let Re of[-1,1])T(ge,Re*4.49,.62+Ie*.07,.021,1.07,.027,.02,xe,f)}for(let Ie=-4;Ie<5;Ie++)T(ge,Ie,1.71,.017,.025,.085,.033,Ne);for(let Ie of[-3,0,3])T(ge,Ie,1.28,.032,.016,.79,.017,Ne);for(let Ie of[-4.75,-1.75,1.75,4.75])T(ge,Ie,3.012,.003,.138,.068,.075,16750644,g);B(ge,.19,1.57,.026,2.86,.22,"S A N T A   V E L O R A","#d3c6ae","#32445d");for(let Ie of[-4.54,4.54])B(ge,Ie,1.58,.024,.52,.21,"4108","#d3c6ae","#30455c");for(let Ie of[-1,1])F(Y,[me*1.25,1.76,Ie*4.74],[me*1.28,1.96,Ie*4.91],.042,xe,f)}T(Y,0,3.23,-1,1.6,.24,2.2,7106672),B(Y,0,2.94,Te/2+.043,1.78,.41,"MIRALUZ","#202435","#ffb54d")}else{let me=Z%2?.02:-.053;Ge(Y,[[.34,.863,2.29,-2.31,.17],[.53,.951,2.418,-2.413,.098],[.83,.973,2.41,-2.41,.096],[.94,.935,2.37,-2.36,.135,.067],[1.005,.838,1.1,-1.76,.141]],ye,f),Ge(Y,[[.964,.873,1.07,-1.74,.083],[1.472+me,.756,.399,-1.202,.08]],2110278,d),Ge(Y,[[1.449+me,.786,.447,-1.25,.126],[1.505+me,.75,.386,-1.169,.18],[1.532+me,.671,.26,-1.064,.19]],Z===3?16772557:ye,f);for(let ge of[-1,1]){F(Y,[ge*.816,.974,1.08],[ge*.713,1.49+me,.384],.059,xe,f),F(Y,[ge*.821,.976,-1.7],[ge*.733,1.47+me,-1.195],.136,ye,f),F(Y,[ge*.881,.98,-.28],[ge*.756,1.47+me,-.28],.059,Ne);for(let Ie of[-1.46,-.28,.96])T(Y,ge*.968,.686,Ie,.014,.543,.02,3156524);for(let Ie of[-1.12,-.128])T(Y,ge*.982,.869,Ie,.043,.039,.18,xe,f);T(Y,ge*.958,.429,0,.028,.04,4.42,xe,f),T(Y,ge*.969,.71,0,.018,.032,4.61,xe,f),T(Y,ge*.885,1.005,-.35,.037,.036,2.66,xe,f),T(Y,ge*1.008,1.09,.814,.176,.117,.118,ye,f),T(Y,ge*1.012,1.098,.752,.154,.095,.032,xe,d),F(Y,[ge*.825,.978,.82],[ge*.972,1.089,.83],.04,Ne)}}for(let me of[-1,1]){let ge=me*Te*.5;T(Y,0,.491,ge,ae-.06,.161,.14,xe,f),T(Y,0,.491,ge+me*.077,ae-.09,.038,.025,Ne),T(Y,0,.737,ge,ae-.164,.283,.072,Ne);for(let Ie=0;Ie<5;Ie++)T(Y,0,.653+Ie*.046,ge+me*.044,.83,.016,.028,xe,f);T(Y,0,.485,ge+me*.091,.423,.157,.021,Rn);for(let Ie=-2;Ie<=2;Ie++)T(Y,.058*Ie,.481,ge+me*.107,.033,.081,.013,2507862);for(let Ie of[-1,1]){for(let vt=0;vt<2;vt++)T(Y,Ie*(.546+vt*.187),.756,ge+me*.055,.159,.128,.04,me===1?16772548:13908517,g);T(Y,Ie*.737,.637,ge+me*.057,.21,.046,.026,16755522,g);let Re=me*(ne?3.43:1.557),De=ae*.49,Ye=(vt,It,Xe,yt,Ft,Dt)=>{let Pt=C(Y,Ue,Ie*vt,It,Re,Xe,yt,Xe,Ft,Dt);Pt.rotation.z=sn/2},We=ne?.452:.338;Ye(De-.061,We,We*2,.24,Ce),Ye(De+.052,We,We*1.34,.046,xe,f),Ye(De+.08,We,We*1.14,.026,4539216),Ye(De+.105,We,We*.72,.033,12303791,f);for(let vt=0;vt<6;vt++)T(Y,Ie*(De+.099),We+We*.424*Kn(vt*sn/3),Re+We*.424*hi(vt*sn/3),.042,.035,.038,xe,f);Be(Y,Ie*(De-.054),Re,.72,1.16,.01)}}z(Y),A&&_e.push({x:I,z:J,g:Y,dir:j,speed:5.7+o()*2.2,v:0})}Me(Fn[0][0],Fn[0][1],"bus",-1,!1);let $e=Nm({root:c,group:u,add:C,box:T,bar:F,oval:v,bake:z,texture:l,footprint:Be,shell:Ge,paint:f,lit:g,sign:B,mobile:t});for(let I=0;I<8;I++)Me((I%2?-1.85:1.85)+(I<4?0:I<6?52:96),-42+I%4*26,I%6,I%2?-1:1,!0);let je=[],qe=new Mn(.49,.39,1,8),ke=new Mn(.48,.408,1,8);function Oe(I,J,Z,j){let A=u(c,I,0,J,Z===1?0:sn),Y=[],ne=a([11102791,13867121,7946028,12418135]),ye=a([13066566,4292231,15522994,7219517,14929086,2965330]),ae=a([2376033,4207672,10648144,3358799]),Te=a([2104346,4404010,8935226,2498591]),me=a([11838871,3615785,1778994]),ge=u(A),Ie=.94+.112*o(),Re=.9+o()*.22;A.scale.set(Re,Ie,Re),v(ge,0,1.207,0,.427,.647,.263,ye),v(ge,0,1.347,0,.484,.237,.267,ye),C(ge,qe,0,1.146,0,.423,.419,.27,ye),v(ge,0,.925,0,.365,.249,.28,ae),M(ge,0,.981,0,.365,.046,.265,3615006),T(ge,0,.978,.139,.065,.042,.016,11964242),M(ge,0,1.447,0,.142,.25,.143,ne),M(ge,0,1.437,0,.215,.044,.204,ye),v(ge,0,1.611,.013,.213,.282,.235,ne),v(ge,0,1.559,.033,.179,.185,.187,ne);for(let We of[-1,1])v(ge,We*.043,1.615,.118,.026,.014,.017,3153695),v(ge,We*.044,1.633,.113,.046,.01,.025,Te),v(ge,We*.104,1.595,.012,.034,.057,.044,ne),F(ge,[We*.084,1.424,.076],[We*.025,1.33,.142],.031,16177320);if(v(ge,0,1.586,.129,.036,.059,.044,ne),v(ge,0,1.532,.116,.047,.012,.014,8405044),v(ge,0,1.702,-.007,.242,.158,.253,Te),v(ge,0,1.645,-.075,.222,.21,.128,Te),j%3===0)v(ge,0,1.531,-.106,.252,.363,.19,Te),v(ge,.101,1.524,-.046,.058,.279,.115,Te);else if(j%3===1)v(ge,0,1.714,.01,.254,.14,.261,1386809),v(ge,0,1.68,.125,.23,.033,.221,1386809);else for(let We=0;We<7;We++)v(ge,.091*Kn(We),1.726+.021*hi(We),.073*hi(We),.116,.122,.105,Te);j%2===0&&(F(ge,[.151,1.414,-.046],[-.182,.933,-.102],.033,4665382),F(ge,[.151,1.414,.032],[-.168,.933,.142],.033,4665382),v(ge,-.185,.854,.036,.106,.219,.311,7289385)),z(ge);for(let We of[-1,1]){let vt=u(A,We*.091,.923,0),It=u(A,We*.232,1.367,0);C(vt,qe,0,-.214,0,.181,.423,.202,ae),v(vt,0,-.411,.004,.144,.139,.148,ae),z(vt);let Xe=u(vt,0,-.415,0);C(Xe,ke,0,-.209,0,.141,.403,.163,ae),v(Xe,0,-.437,.039,.127,.118,.279,me),v(Xe,0,-.478,.039,.134,.043,.288,2301473),z(Xe),C(It,qe,0,-.099,0,.164,.183,.16,ye),v(It,0,-.04,0,.167,.195,.18,ye),M(It,0,-.246,0,.092,.133,.103,ne),v(It,0,-.312,0,.094,.108,.102,ne),C(It,qe,0,-.432,.045,.099,.272,.096,ne).rotation.x=-.304,v(It,0,-.596,.102,.069,.154,.087,ne),z(It),Y.push({k:We,leg:vt,arm:It,shin:Xe})}let De=.78+o()*.57,Ye=u(A);Be(Ye,0,0,.744,.812,.014),z(Ye),je.push({x:I,z:J,g:A,dir:Z,speed:De,limbs:Y,body:ge}),t&&ee.push(A)}for(let I=0;I<10;I++)Oe((I%2===0?-1:1)*(7.9+o()*1.8),-43+I*9,I%3?-1:1,I);for(let[I,J]of[45.4,58.4,89.3,102.6,148.4].entries())Oe(J,-28+I*13,I%2?1:-1,I+10);function nt(I,J,Z,j){R.step(Z),Ee[0].visible=Z.x<154,Ee[1].visible=Z.x>(t?0:-20),E.position.set(Z.x,0,Z.z),be(J),Se.map.offset.set(J*.008,J*.003),$e.step(j);for(let A=0;A<_e.length;A++){let Y=j.traffic[A];_e[A].g.position.z=_e[A].z=Y.z}for(let A of je){Math.abs(A.z)>46&&(A.dir=A.z>0?-1:1),A.z+=I*A.dir*A.speed;let Y=J*4.86*A.speed+A.x,ne=Kn(Y),ye=Math.abs(Z.z-A.z),ae=A.x-Z.x,Te=Math.sign(ae||1)*Math.max(0,1-Math.max(0,ye-(j.seat?3.5:1.6))/1.8)*Math.max(0,(j.seat?2.16:1.26)-Math.abs(ae));A.g.position.set(A.x+Te,Mr(A.x,A.z)<0?-.105:0,A.z),A.body.rotation.y=.097*ne,A.body.position.y=-.018+.016*hi(Y*2),A.g.visible=(!t||ye<33)&&(ye>3.9||Math.abs(A.g.position.x-Z.x)>.84),A.g.rotation.y=A.dir>0?0:sn;for(let me of A.limbs){let ge=.045+.56*Math.max(0,hi(Y)*me.k)**1.68;me.arm.rotation.x=ne*me.k*.33-.074,me.leg.rotation.x=-ne*me.k*.384-.48*ge,me.shin.rotation.x=ge}}}return{root:c,tick:nt,pool:$e,traffic:_e,excluded:ee,reflect:r.reflect,resize:r.resize}}var{abs:Gm,min:Wm,max:mo,sin:Cn,cos:br,sqrt:Xm,hypot:MM,PI:po}=Math,qm=2*po,Ai=(...i)=>new V(...i),Sr=()=>new Zt,bM=i=>Math.atan2(Cn(i),br(i)),SM=[[-.044,.097],[-.031,.102],[-.007,.107],[.104,.111],[.13,.112],[.165,.11],[.184,.107],[.206,.102],[.224,.09]];function ha(i){let e=-1;for(let[t,n]of SM)e=mo(e,n*br(i)+t*Cn(i));return e+.002}function km(i,e,t){let n=i["Cuisse"+e],r=i["Jambe"+e],s=i["Pied"+e],o=i["Orteils"+e],a=f=>f.getWorldPosition(Ai()),l=a(r).sub(a(n)),c=a(s).sub(a(r)),u=l.length(),h=c.length();return{a:n,b:r,c:s,d:o,side:t,l:u,r:h,upper:l.normalize(),lower:c.normalize(),start:a(n).sub(a(i.Bassin)),q1:n.getWorldQuaternion(Sr()),q2:r.getWorldQuaternion(Sr()),q3:s.getWorldQuaternion(Sr()),lock:!1,plant:Ai(),target:Ai(),hip:Ai(),knee:Ai(),ground:0,foot:Ai(),yaw:0,roll:0,phase:0}}var is=Ai(),bc=Ai(),Vm=Ai(),Mf=Sr(),bf=Sr(),Hm=Sr(),Sf=Sr(),Ym=new lr;function TM(i,e){let{a:t,b:n,c:r,upper:s,lower:o,l:a,r:l,target:c,hip:u,knee:h,side:f}=i;is.subVectors(c,u);let d=ot(is.length(),Gm(a-l)+1e-4,a+l-2e-4);is.normalize(),bc.set(.087*f,0,1),bc.addScaledVector(is,-bc.dot(is)).normalize();let g=(a*a-l*l+d*d)/(2*d);h.copy(u).addScaledVector(is,g).addScaledVector(bc,Xm(mo(a*a-g*g,0))),c.copy(u).addScaledVector(is,d),Mf.setFromUnitVectors(s,Vm.subVectors(h,u).normalize()).multiply(i.q1),bf.setFromUnitVectors(o,Vm.subVectors(c,h).normalize()).multiply(i.q2),Hm.setFromEuler(Ym.set(i.roll,i.yaw,0,"YXZ")).multiply(i.q3),t.quaternion.copy(Sf.copy(e).invert()).multiply(Mf),n.quaternion.copy(Sf.copy(Mf).invert()).multiply(bf),r.quaternion.copy(Sf.copy(bf).invert()).multiply(Hm)}function AM(i,e,t){let n=i.side,r=t.pace,s=t.effort,o=e.angle,a=(t.phase+(n===1?0:.5))%1,l=t.duty,c=t.stride*l,u=c*St(.421,.342,r),h=u-c,f=a/l,d=mt(.56,1,f),x=-.207*(1-mt(0,.255,f))*(1-r*.66)+(.946+.164*r)*d,p=u-t.stride*a,m=0,y=a<l;if(!y){let z=(a-l)/(1-l),N=mt(.025,.878,z);p=St(h,u,N)-.033*Cn(qm*z),x=(.946+.164*r)*(1-mt(.09,.74,z))-.207*(1-r*.66)*mt(.62,.95,z),m=(.092+.197*r)*Cn(po*z)**1.17*(1+.47*br(po*z)),p-=.137*r*Cn(po*z)**1.52}let _=n*St(.143,.086-.021*r,s);p=St(.006,p,s),m*=s,x*=s;let b=br(o),S=Cn(o),w=n*.035*s,C=e.x+_*b+p*S,T=e.z-_*S+p*b;if((!y||t.airborne||s<.36||a<i.phase-.2)&&(i.lock=!1),y&&s>=.36&&!t.airborne){i.lock||(i.plant.set(C,0,T),i.lock=!0,i.heading=o);let z=bM(i.heading-o),N=MM(C-i.plant.x,T-i.plant.z),O=mt(.36,.9,s)*(1-mt(.12,.54,Gm(z)))*(1-mt(.061,.21,N));C=St(C,i.plant.x,O),T=St(T,i.plant.z,O),_=ot((C-e.x)*b-(T-e.z)*S,n===1?.036:-.23,n===1?.23:-.036),p=(C-e.x)*S+(T-e.z)*b,w+=z*O}i.phase=a;let v=.109*Cn(x)+(x>0?.184:-.024)*(1-br(x));p+=v;let M=n*t.leg,L=Gi(e.x+_*b+p*S,e.z-_*S+p*b,e.home);if(!e.home)for(let z of[-.045,.115,.194]){let N=p+z;L=mo(L,Gi(e.x+_*b+N*S,e.z-_*S+N*b))}y||(m+=s*.038*Cn(po*(a-l)/(1-l)));let F=L-t.y+ha(x)+m;if(t.airborne){let z=t.travel,N=mt(0,.29,z),O=mt(.62,1,z),U=N-O,P=mt(.35,3.8,t.jumpSpeed),B=!!t.vault,H=B?mt(.015,.274,z)*(1-mt(.69,.967,z)):U,G=M===1,k=B?G?.285:-.053:G?.078+P*.232:-.132-P*.252,K=n===t.leg?.244:-.121,W=B?G?.192:.73:G?.035:.89;if(x=St(St(x,0,O),W,N-O),p=St(St(p,K*(.5+.45*P),O),k,N-O),_=St(_,n*(B?.154:.125),U),B){let $=mt(0,.14,z)*(1-mt(.238,.438,z)),q=t.vault.d*(t.vault.bench-e.x);p=St(p,-.159,$),x=St(x,.968,$),z<.255&&(p=Wm(p,q-.595+.138*Cn(x)))}F=ha(x)+m*(1-N)+H*(B?.52:G?.145+.095*P:.103+.034*P),F=mo(F,L-t.y+ha(x)),w*=1-N}else if(t.landing>0){let z=mt(0,.19,.285-t.landing);p=St((n===t.leg?.244:-.121)*(.5+.45*mt(.35,3.8,t.jumpSpeed)),p,z),F=L-t.y+St(.114,ha(x)+m,z),x*=z}i.yaw=w,i.roll=x,i.ground=L,i.target.set(_,F,p)}function jm(i,e){let t=[km(i,"L",1),km(i,"R",-1)],n=i.Bassin,r=Sr(),s=n.getWorldPosition(Ai());function o(a,l){let c=l.effort,u=l.phase*qm,h=l.pace,f=br(u*2),d=l.bank,g=l.airborne?Cn(po*l.travel):0,x=co(l),p=c*(1-g),m=p*(.032-.019*h)*Cn(u-.17),y=St(-.035-.031*f,-.071-.053*Cn(2*u-.31),h)*p;e.position.set(m+d*.081,y-.115*l.load-.152*x-.026*l.brake+.02*g,.032*l.tilt),r.setFromEuler(Ym.set(.017*p,-.122*br(u)*p,-.048*Cn(u)*p+d*.21,"YXZ")),n.quaternion.copy(r);let _=0;for(let w of t){AM(w,a,l),w.hip.copy(w.start).applyQuaternion(r).add(s).add(e.position);let{hip:C,target:T}=w,v=(w.l+w.r-.0015)**2-(C.x-T.x)**2-(C.z-T.z)**2;_=mo(_,C.y-T.y-Xm(mo(.05,v)))}_=Wm(.16,_),e.position.y-=_;let b=br(a.angle),S=Cn(a.angle);for(let w of t){w.hip.y-=_,TM(w,r);let{x:C,y:T,z:v}=w.target;w.foot.set(a.x+C*b+v*S,l.y+T-ha(w.roll),a.z-C*S+v*b)}return t}return{place:o,legs:t}}var gn=(...i)=>new V(...i),Tf=Zt,Zm=2*Math.PI;function Jm(i,e=!0){let t=new dt,n=i.scene,r=new dt;t.add(r),r.add(n);let s={},o={},a=[];n.updateMatrixWorld(!0),n.traverse(ve=>{ve.isBone&&(s[ve.name]=ve,o[ve.name]={rot:ve.quaternion.clone(),parent:ve.parent.getWorldQuaternion(new Tf).invert()}),ve.isMesh&&(ve.frustumCulled=!1,ve.castShadow=e,ve.receiveShadow=!0,ve.material?.alphaTest>0&&(ve.material.alphaToCoverage=!0,ve.material.map.anisotropy=4),ve.morphTargetInfluences&&a.push(ve))});let l=n.getObjectByName("Jayley");if(l?.isSkinnedMesh){let{position:ve,skinWeight:ue,skinIndex:Q}=l.geometry.attributes,se=["MainR","MainL"].map(be=>l.skeleton.bones.indexOf(s[be]));for(let be=0;be<ve.count;be++)ve.getY(be)<.904&&Math.abs(ve.getX(be))>.165&&(Q.setXYZW(be,se[+(ve.getX(be)>0)],0,0,0),ue.setXYZW(be,1,0,0,0));ue.needsUpdate=Q.needsUpdate=!0}let c=new Hl(n);c.clipAction(i.animations[0]).play();let h=new dt,f=new dt;r.add(h),h.add(f);function d(ve,ue,Q,se,be,Se){let R=new st(ue,new Et({color:Q,roughness:.82}));return R.position.set(se,be,Se),ve.add(R),R.castShadow=e,R}let g=6117442;f.position.set(-.347,.895,-.172),f.rotation.x=.22;let x=d(f,new Pl(.155,.304,5,12),g,0,0,0);x.rotation.x=Math.PI/2,x.scale.x=.8;for(let ve of[-1,1]){let ue=d(f,new Xr(.154,.014,5,20),4404002,0,0,ve*.14);ue.scale.x=.83;let Q=d(f,new Xr(.142,.006,5,20),12161383,0,0,ve*.218);Q.scale.x=.83}d(f,new kt(.012,.062,.105),11901544,-.128,0,.002);let p=jm(s,r),m=[gn(),gn(-.197,1.158,-.169),gn(.08,1.428,-.147),gn(.14,1.536,-.052),gn(.146,1.55,.034),gn(.113,1.485,.147),gn(.032,1.368,.197),gn(-.133,1.195,.172),gn()],y=m.map(ve=>ve.clone()),_=new Wr(y),b=28,S=6,w=new Ul(_,b,.022,S,!1),C=d(h,w,5588532,0,0,0);C.frustumCulled=!1;let T=d(h,new kt(.061,.053,.04),12819556,.041,1.344,.188),v=s.Thorax.matrixWorld.clone().invert(),M=new Ze,L=gn(),F=gn(),z=gn(),N=gn(),O=gn();function U(){s.Thorax.updateWorldMatrix(!0,!1),M.copy(r.matrixWorld).invert().multiply(s.Thorax.matrixWorld).multiply(v),f.updateMatrix(),y[0].set(0,.106,-.153).applyMatrix4(f.matrix),y.at(-1).set(0,.11,.155).applyMatrix4(f.matrix);for(let Q=1;Q<y.length-1;Q++)y[Q].copy(m[Q]).applyMatrix4(M);y[1].lerp(y[0],.14),y[7].lerp(y[8],.12),T.position.copy(y[6]),T.quaternion.setFromRotationMatrix(M),T.rotateZ(-.66);let{position:ve,normal:ue}=w.attributes;z.set(.85,-.54,0);for(let Q=0;Q<=b;Q++){_.getPoint(Q/b,L),_.getTangent(Q/b,F),N.crossVectors(F,z).normalize(),z.crossVectors(N,F);for(let se=0;se<=S;se++){let be=Zm*se/S,Se=Q*(S+1)+se;O.copy(z).multiplyScalar(-Math.cos(be)).addScaledVector(N,Math.sin(be)),ue.setXYZ(Se,O.x,O.y,O.z),O.multiplyScalar(.018).add(L),ve.setXYZ(Se,O.x,O.y,O.z)}}ve.needsUpdate=ue.needsUpdate=!0}let P=new dt;r.add(P),d(P,new kt(.082,.211,.218),12160342,0,0,0),d(P,new kt(.087,.012,.22),16501901,0,.044,0),d(P,new kt(.085,.213,.012),7624247,0,0,.027),d(P,new kt(.004,.061,.118),16770749,-.043,-.043,.026);let B=gn(),H=new Ze,G=new lr,k=new Tf,K=new Tf,W=Object.values(s).map(ve=>[ve,ve.quaternion.clone()]),$=0,q=0,te=0,oe=0,he=0;function fe(ve,ue,Q=0,se=0,be=1){let Se=s[ve],R=o[ve];k.setFromEuler(G.set(ue,Q,se,"YXZ")).premultiply(R.parent).multiply(K.copy(R.parent).invert()).multiply(R.rot),Se.quaternion.slerp(k,be)}function Ee(ve,ue,Q,se){for(let[Me,$e]of W)Me.quaternion.copy($e);c.update(ve);for(let[Me,$e]of W)$e.copy(Me.quaternion);t.position.set(ue.x,Q.y,ue.z),t.rotation.y=ue.angle;let be=Zm*Q.phase,Se=Q.pace,R=Q.airborne?Math.sin(Math.PI*Q.travel):0,E=Q.airborne?mt(0,.27,Q.travel)*(1-mt(.62,1,Q.travel)):0,ee=Q.load,_e=co(Q),pe=Q.effort*(1-E),xe=Math.cos(be-.11),Ne=Math.sin(be),Ce=ee*.198+.276*_e+R*(Q.vault?.318:.128),Ue=xe*pe*.136,Be=Q.tilt+Q.bank*.025,Ge=ot(Q.turn*.038,-.32,.32);h.visible=ue.home?ue.step>=2:!ue.room,P.visible=!ue.home&&ue.job==="carry",p.place(ue,Q),he=ot(pe+ee+_e+R*2+Math.abs(Ge)*2+Math.abs(Be)*3,0,1),fe("Colonne",(.044+.122*Se)*pe+Ce*.67+Be*.67,Ue+.26*Ge,Q.bank*.49-.041*Ne*pe,he),fe("Thorax",.035*Se*pe+.44*Ce+Be*.24,Ue*.84+.32*Ge,.039*Ne*pe+.27*Q.bank,he),fe("Cou",-.114*Se*pe-.54*Ce-.39*Be,-Ue*.45+.29*Ge,-Q.bank*.39,he),fe("Tete",-.019*pe-.045*Se*pe-.26*Ce-.24*Be-.034*_e,-Ue*.43+Ge*.35,-.28*Q.bank,he);for(let[Me,$e]of[[1,"L"],[-1,"R"]]){let je=xe*Me,qe=Me*Q.leg===1,ke=Me<0,Oe=h.visible&&ke,nt=(.381+.283*Se)*(Oe?.75:1),I=pe*(nt*je+.073+.354*Se),J=(-.069-.733*Se-.121*Math.max(0,-je))*pe,Z=(.012+.033*Se)*pe+(Oe?.179:0);I+=.74*ee+.19*_e,I=St(I,qe?.82:-.708,E),J=St(J,qe?-.42:-.783,E),Z+=.186*_e+R*(Q.vault?.568:.356),P.visible&&ke&&(I=.265+.082*je*pe,J=-1.42,Z=-.011),fe("Clavicule"+$e,0,.024*je*pe,.034*Me*(R-.41*_e),he),fe("Bras"+$e,I,-Me*.071*pe,Me*Z,Oe||P.visible&&ke?1:he),fe("AvantBras"+$e,J,-Me*.092*Se*pe,0,P.visible&&ke?1:he),fe("Main"+$e,.086*je*Se*pe,Me*.079*pe,0,he)}if(P.visible&&(r.updateWorldMatrix(!0,!1),H.copy(r.matrixWorld).invert(),s.MainR.getWorldPosition(B).applyMatrix4(H),P.position.copy(B).add(re.set(.048,.05,-.049)),P.rotation.set(.071+.055*Ne*pe,.045,.093)),h.visible){let Me=Math.max(1,Math.ceil(ve*120)),$e=ve/Me;for(let je=0;je<Me;je++)q+=(112*(.119*Ne*pe+.41*Be+.24*R-.227*_e-$)-13*q)*$e,$+=q*$e,oe+=(125*(.128*xe*pe+.73*Q.bank-te)-15*oe)*$e,te+=oe*$e;f.position.set(-.348-Math.abs(te)*.085,.891+.03*Ne*pe+.047*R-.033*_e,-.198-.31*$),f.rotation.set(.191+.086*xe*pe+.46*$,te,.039*Ne*pe+.19*te),U()}}function Fe(ve,ue){h.visible=P.visible=!1;for(let[be,Se]of W)be.quaternion.copy(Se);c.update(ue);for(let[be,Se]of W)Se.copy(be.quaternion);let Q=Math.cos(ve.angle),se=Math.sin(ve.angle);t.position.set(ve.x+.417*Q-.26*se,ve.y-.52,ve.z-.417*se-.26*Q),t.rotation.y=ve.angle,r.position.set(0,0,0),r.rotation.x=0,s.Bassin.quaternion.identity(),fe("Colonne",-.12+ve.pitch),fe("Thorax",.052,-ve.steer*.19,ve.roll*.36),fe("Cou",.05,-ve.steer*.23),fe("Tete",.031,ve.steer*.53);for(let be of[-1,1]){let Se=be===1?"L":"R";fe("Cuisse"+Se,-1.62,0,.03*be),fe("Jambe"+Se,1.18),fe("Pied"+Se,.3),fe("Bras"+Se,-.58+ve.steer*be*.34,0,be*.041),fe("AvantBras"+Se,-.91,ve.steer*.42)}}let re=gn();return{anchor:t,update:Ee,sit:Fe,model:n,feet:p.legs,duff:h,parcel:P,body:r}}var Sc=(...i)=>new V(...i);function Km(i,e,t,n=!1,r=null){let s=new _l,o=new Gt(54,1,.065,255),a=new cr,l=new Ks(16764565,2.44),c=new zl(14740479,13867139,1.66);s.add(l,c,l.target),i.outputColorSpace=xt,i.shadowMap.enabled=!0,i.shadowMap.type=uh,l.castShadow=!0,l.shadow.mapSize.setScalar(n?1024:2048),Object.assign(l.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.12,far:115}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=.037,l.shadow.bias=-32e-5;let u=new xl(15971989,.0091);s.fog=u;let h=Bm(s,e,n,r),f=cm(),d=Jm(t),g=jp(e);s.add(g.root,f.root,d.anchor);let x=e(128,128),p=x.getContext("2d"),m=p.createRadialGradient(64,64,2,64,64,62);m.addColorStop(0,"rgba(24,16,24,.82)"),m.addColorStop(.52,"rgba(20,12,20,.43)"),m.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=m,p.fillRect(0,0,128,128);let y=new st(new Xt(2,2),new _t({map:new ur(x),transparent:!0,opacity:.85,color:3152932,depthWrite:!1}));y.scale.set(.55,.41,1),y.rotation.x=-Math.PI/2,s.add(y);let _=d.feet.map(()=>{let q=new st(y.geometry,y.material.clone());return q.rotation.order="YXZ",q.rotation.x=-Math.PI/2,q.scale.set(.146,.239,1),s.add(q),q}),b=0,S=null,w=4.25,C=null;function T(q,te,oe){let he=Math.max(0,te.y-te.base),fe=te.base+.46*he-.052*co(te)-.027*te.load;(q.home!==S||C!==te)&&(b=fe,S=q.home,C=te,w=U),b+=(fe-b)*(1-Math.exp(-oe*12)),y.material.opacity=.35*Math.exp(-he*1.9),y.scale.set(.53+.21*he,.42+.32*he,1),y.position.set(q.x,.018+Gi(q.x,q.z,q.home),q.z);for(let Ee=0;Ee<_.length;Ee++){let Fe=_[Ee],re=d.feet[Ee],ve=re.foot,ue=q.angle+re.yaw,Q=ve.x+.068*Math.sin(ue),se=ve.z+.068*Math.cos(ue),be=Gi(Q,se,q.home);Fe.visible=ve.y-be<.235,Fe.rotation.y=ue,Fe.position.set(Q,be+.007,se),Fe.material.opacity=.87*Math.exp(-Math.max(0,ve.y-be)*12.8)}}let v=new dt,M=new st(new qs(.69,.75,48),new _t({color:16764502,side:Wt,transparent:!0,opacity:.82}));M.rotation.x=-Math.PI/2,v.add(M);let L=new st(new Nl(.198),new _t({color:16767604}));L.scale.y=1.48,v.add(L),s.add(v);let F=Sc(),z=Sc(),N=[...to,...vr,..._r,...ec,...wn,...[...Zn,...Hi].map(([q,te])=>[q,te,.44,.44,10,1]),...yr.map(([q,te])=>[q,te,.21,.21,7,1]),[11.15,-10.52,1,1.1,2.7,1]],O=.136,U=4.25;function P(q,te){i.setSize(q,te,!1),h.resize(q,te);let oe=q/te;o.aspect=oe,o.fov=oe<.83?61:54,o.updateProjectionMatrix();let he=Math.max(14.58,12.4*oe);Object.assign(a,{left:-he/2,right:he/2,bottom:-he/(2*oe),top:he/(2*oe),near:.04,far:80}),a.position.set(.5,16,14),a.lookAt(0,0,0),a.updateProjectionMatrix()}function B(q,te,oe){if(q.home)return a;let he=q.yaw;F.set(q.x,1.34+b+.36*(O-.136),q.z),z.set(-Math.sin(he)*Math.cos(O),Math.sin(O),Math.cos(he)*Math.cos(O));let fe=U+.165*oe.pace*oe.effort;for(let Ee=.4;Ee<=fe;Ee+=.16){let Fe=q.x+Ee*z.x,re=q.z+Ee*z.z;if(wn.some(ve=>ve[4]!=="bus"&&Math.abs(Fe-ve[0])<ve[2]*.5+.23&&Math.abs(re-ve[1])<ve[3]*.5+.23)){z.y=Math.max(z.y,Math.min(.78,(1.83-F.y)/Ee));break}}for(let Ee=.4;Ee<=fe;Ee+=.135){let Fe=q.x+Ee*z.x,re=q.z+Ee*z.z,ve=F.y+Ee*z.y;if(N.some(ue=>Math.abs(Fe-ue[0])<ue[2]*.5+.23&&Math.abs(re-ue[1])<ue[3]*.5+.23&&ve<(ue[5]?ue[4]+.2:ue[4]==="bus"?3.55:1.72))){fe=Math.max(.36,Ee-.21);break}}return w=fe<=w||!te?fe:w+(fe-w)*(1-Math.exp(-te*7.7)),fe=w,o.position.copy(F).addScaledVector(z,fe),o.position.y=Math.max(.44,o.position.y),o.lookAt(F),d.anchor.visible=fe>1.08,o}let H=new st(new Xt(2,2),new On({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 coord;void main(){coord=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 coord;void main(){float v=smoothstep(.22,1.98,dot(coord,coord));gl_FragColor=vec4(.051,.031,.053,.224*v);}"}));H.frustumCulled=!1,H.renderOrder=5e3,h.root.add(H),h.excluded.push(H);let G=null,k=null,K=3;function W(q,te,oe){let he=te.fleet[te.seat],fe=Math.abs(he.speed),Ee=te.look||he.gear<0&&fe>.35,Fe=te.view===1&&!Ee,re=Fe?Math.PI-he.angle:q.yaw+(Ee?Math.PI:0),ve=Math.sin(re),ue=-Math.cos(re),Q=he.y,se=ot(U+2.55+fe*.083,5.55,10),be=(O+.178)*se+.76,Se=(o.aspect<.82?65:55)+Math.min(7,fe*.55);if(Fe){let R=uo(he,.15,1.08);o.position.set(R.x,Q+1.37-he.pitch*.8,R.z),F.set(R.x+ve*12,Q-.34-he.pitch*4,R.z+ue*12),Se=o.aspect<.82?81:76}else{F.set(he.x+ve*(1.15+fe*.096),Q+1.11,he.z+ue*(1.15+fe*.096));let R=ot(be,2.1,7.3);for(let E=.75;E<se;E+=.33){let ee=he.x-ve*E,_e=he.z-ue*E;for(let pe of N){if(pe===wn[he.id]||Math.abs(ee-pe[0])>pe[2]*.5+.25||Math.abs(_e-pe[1])>pe[3]*.5+.25)continue;let xe=pe[5]?pe[4]+.36:pe[4]==="bus"?3.74:1.69;if(xe>5.5){if(pe[2]>3){se=Math.max(2.84,E-.38),R=Math.max(R,4.2);break}}else R=Math.max(R,Math.min(6.7,1.33+(xe-1.04)*se/E))}}K=R>=K?R:K+(R-K)*(1-Math.exp(-oe*7)),o.position.set(he.x-se*ve,Q+K+he.impact*.043*Math.sin(te.clock*83),he.z-se*ue)}return o.fov=Se,o.updateProjectionMatrix(),o.lookAt(F),o}function $(q,te,oe,he,fe,Ee=Mi(q),Fe=null){Fe||(k??=uc(q),Fe=k);let re=!!Fe.seat;G!==q.home&&(G=q.home,f.root.visible=G,h.root.visible=!G,s.fog=G?null:u,s.background=new He(G?1256504:16429956),c.intensity=G?1.95:1.75,l.intensity=G?1.81:3.72,c.color.set(G?16772834:14740479),c.groundColor.set(G?12358295:13867139),l.color.set(G?16767662:16764565));let ve=q.home?0:Math.round(q.x/2)*2,ue=q.home?0:Math.round((q.z-6)/2)*2;if(l.position.set(ve+(q.home?23:10.8),q.home?31:15,ue-(q.home?40:50)),l.target.position.set(ve,0,ue),g.show(q.store),f.root.visible=q.home===!0,f.mom.visible=q.step>=2,q.home||h.tick(te,oe,q,Fe),y.visible=!re,_.forEach(be=>be.visible=!re),d.anchor.visible=!0,re)d.sit(Fe.fleet[Fe.seat],te),d.anchor.visible=Fe.view!==1||!!Fe.look||Fe.fleet[Fe.seat].gear<0;else if(d.update(te,q,Ee,oe),T(q,Ee,te),Fe.door){let be=Fe.door,Se=Fe.fleet[be.id],R=be.in?be.f:1-be.f,E=ot((R-.165)/.404,0,1);d.anchor.position.lerp(Sc(Se.x,Se.y-.417,Se.z),E*.642),d.body.rotation.x=.39*E}else d.body.rotation.x=0;v.visible=!!fe,fe&&(v.position.set(fe.x,.055,fe.z),L.position.y=2.19+Math.sin(oe*3)*.088,L.rotation.y=oe*1.72),!re&&o.fov!==(o.aspect<.83?61:54)&&(o.fov=o.aspect<.83?61:54,o.updateProjectionMatrix());let Q=re?W(q,Fe,te):B(q,te,Ee);if(q.home||h.reflect(i,s,Q,[v,d.anchor,y,..._,...h.excluded]),i.render(s,Q),!fe)return null;let se=Sc(fe.x,2.47,fe.z).project(Q);return[se.x,se.y,se.z]}return{draw:$,resize:P,jay:d,city:h,scene:s,cam:o,homeCam:a,look:q=>O=ot(O+q,-.15,.85),zoom:q=>U=ot(U+q,2.15,6.6)}}var Tc=2*Math.PI;function Ac(i,e,t,n,r="map",s=0,o=null,a=null){let l=i.getContext("2d"),c=i.width,u=i.height,h=r==="radar",f=r==="map",d=c<650,g=e.home,x="#fff1cc",p="#132d39",m="#ffd46f",y="#84e7cf",_="#e14a33",b="#218184",S=g?Math.min(c/14,u/11):h?c/(a?.seat?64:47):f?Math.min(c/202,u/115):a?.seat?Math.min(c/44,u/52):Math.min(c/37,u/40),w=f?63:g?0:e.x,C=f||g?0:e.z,T=(O,U)=>[c/2+(O-w)*S,u/2+(U-C)*S];function v(O,U,P,B,H){l.fillStyle=H;let[G,k]=T(O-P/2,U-B/2);l.fillRect(G,k,P*S+.25,B*S+.25)}function M(O,U,P,B){l.beginPath(),l.arc(...T(O,U),P,0,Tc),l.fillStyle=B,l.fill()}function L(O,U,P,B,H=p){l.font="bold "+B+"px Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle=H,l.fillText(O,...T(U,P))}function F(O,U,P,B,H,G=p){M(O,U,P+2,p),M(O,U,P,H),L(B,O,U+.04,P*1.14,G)}if(l.fillStyle=h?"#174b54":"#186174",l.fillRect(0,0,c,u),g){v(0,0,12.15,7.26,"#ead2a4"),v(-3.52,0,4.96,7.06,"#cf8654");for(let[O,U,P,B]of tc)v(O,U,P,B,"#7c503e");v(-4.75,-1.23,1.81,2.13,b),v(-2.78,-2.36,.74,.68,p),v(5.3,-1.36,.59,.56,_),e.step>=2&&M(2,-1.58,S*.23,b)}else{let U=function(P,B,H=!1){let G=h?Math.max(S,2):S;l.save(),l.translate(...T(P.x,P.z)),l.rotate(-P.angle),l.fillStyle="#06152155",l.fillRect(-.85*G,-2.14*G,2.1*G,4.96*G),l.fillStyle=B,l.fillRect(-G,-2.43*G,G*2,4.86*G),l.strokeStyle=H?"#fff5b4":p,l.lineWidth=H?2.75:1,l.strokeRect(-G,-2.43*G,2*G,4.86*G),l.fillStyle="#203242",l.fillRect(-.85*G,-1.54*G,G*1.7,2.65*G),l.fillStyle=B,l.fillRect(-.75*G,-.89*G,G*1.5,1.15*G);for(let k of[-1,1])l.fillStyle="#fff4c4",l.fillRect((k*.59-.28)*G,2.16*G,.56*G,.24*G),l.fillStyle=H&&P.brake?"#ff3e14":"#ac3929",l.fillRect((k*.59-.31)*G,-2.48*G,.62*G,.24*G);H&&(l.fillStyle="#ffdc75",l.beginPath(),l.moveTo(-G,2.9*G),l.lineTo(G,2.9*G),l.lineTo(0,3.92*G),l.fill()),l.restore()};!f&&e.z<0&&Sh(l,T,S),v(63,0,192,99,"#e1c49b"),v(0,0,12,105,"#58616a");for(let P of[17,-19.75])v(63,P,191,8.7,"#58616a");for(let P of[-1,1])v(P*29.4,0,4.75,97,"#6da180");for(let P of[-1,1])v(27.18*P,-1.5,4.22,29,"#58616a");for(let P=-49;P<52;P+=4)v(0,P,.19,2,m);for(let P=0;P<10;P++)for(let B of[-22.65,14,-16.84,20])v(-5.41+P*1.18,B,.54,1.79,"#cbc4ab");for(let P of vi)v(P,0,10,99,"#58616a");for(let[P,B]of Vi)Math.abs(P)>30&&v(97,P,90,B*2,"#58616a");for(let P of vi)for(let B=-47;B<48;B+=4)Vi.every(([H])=>Math.abs(H-B)>5)&&v(P,B,.22,1.97,m);for(let[P]of Vi)for(let B=Math.abs(P)>30?58:32;B<142;B+=4)vi.every(H=>Math.abs(B-H)>5)&&v(B,P,2,.22,m);for(let[P,B,H,G,k,K]of _r){if(K==="fountain"){M(P,B,S*2.7,x),M(P,B,S*2.17,"#3299af"),M(P,B,S*.83,x);continue}if(v(P+.56,B+.7,H,G,"#875849"),v(P,B,H,G,x),v(P,B,H-.95,G-.95,["gym","radio","market"].includes(K)?"#c3493b":P>96?"#476582":"#338465"),!f&&!h)for(let W=-1;W<=1;W++)v(P+W*H*.25,B,1.44,1.61,"#18394388")}let O=!h&&!f;if(O){for(let P of[-1,1]){v(P*6.01,0,.24,98,"#fdf1cc");for(let B=-49;B<50;B+=4)Math.abs(B-17)>4&&Math.abs(B+20)>4&&v(P*3.71,B,.085,2.38,"#d7c6a9");for(let B=-49;B<49;B+=1.46)Math.abs(B-17)>4.4&&Math.abs(B+20)>4.4&&v(P*9.58,B,6.9,.024,"#6a504934");for(let B=6.5;B<13;B+=1.46)v(P*B,0,.02,97,"#43252c0e")}for(let P=-49;P<50;P+=6.5)v(-38.6,P,1.52,6.51,"#a47958"),v(-42,P,.42,4.26,"#eee8c9"),v(-42,P,.71,2.18,"#88bdc2"),v(-42,P+.82,.71,.24,"#1c4259");for(let[P,B,H,G,k]of vr)v(P-k*.12,B+k*.22,H,G,"#46222237")}for(let[P,B,H,G,k,K]of vr){if(v(P+.65,B+1,H,G,"#997459"),v(P,B,H,G,x),v(P,B,H-1.09,G-1,K==="motel"?"#d26553":K==="shop"?p:b),O){let W=P-Math.sign(P)*H*.5;v(W,B,2.3,G,"#273842"),v(W-Math.sign(P),B,.19,G,"#ffb550");for(let $=-G/2+.63;$<G/2;$+=1.62)v(W-Math.sign(P)*.39,B+$,.84,.16,"#ffe7a7");for(let $=1.6;$<H-1;$+=1.23)v(P-H/2+$,B,.059,G-1.42,"#1228322e");for(let $ of[-1,0,1])v(P+1.67,B+$*G*.25,1.45,1.52,"#172a34aa")}if(!h)for(let W=-1;W<=1;W++)v(P+2,B+W*G*.25,1.4,1.46,"#ffffff3b")}for(let[P,B]of[...Zn,...Hi])M(P+.33,B+.3,S*.94,"#263f3655"),M(P,B,S*.83,"#316948"),M(P-.12,B-.19,S*.51,"#699050");for(let[P,B,H,G,k]of wn.slice(0,1))v(P,B,H,G,k==="bus"?"#eee0bc":p),v(P,B,H*.74,G*.47,"#9bafaa");if(O){for(let[P,B]of[...Zn,...Hi]){l.save(),l.translate(...T(P,B));for(let H=0;H<10;H++)l.rotate(2.4),l.fillStyle=["#306447","#89a440","#49894c"][H%3],l.beginPath(),l.ellipse(S*.53,0,S*(.61+.28*Math.sin(H)),S*.159,.12,0,Tc),l.fill();l.restore()}for(let[P,B,H,G,k]of wn.slice(0,1)){v(P-H*.39,B,.092,G*.91,"#b37759"),v(P,B-.12,H*.72,G*.27,k==="bus"?"#ced4c0":"#b09f89");for(let K of[-1,1])v(P+K*H*.34,B+G*.46,H*.185,.128,"#ff8551")}}if(a){for(let P of a.fleet)P&&P.id!==a.seat&&U(P,cc[P.type]);if(!f)for(let P of a.traffic)U(P,P.dir===1?"#e1c593":"#d9b4a1")}if(f)for(let[P,B]of[[0,"FRONT DE MER"],[65,"LAS FLORES"],[126,"SANTA LUZ"]])L(B,P,-53.4,S*3.48,x)}let z=g?sf[e.step]:Rt[t];if((z||n.length)&&(!a?.seat||n.length)){l.beginPath(),l.moveTo(...T(e.x,e.z));for(let O of n.length?n:[z])l.lineTo(...T(O.x,O.z));l.lineJoin="round",l.lineCap="round",l.strokeStyle="#282335ae",l.lineWidth=h?8:6,l.stroke(),l.strokeStyle=m,l.lineWidth=h?5:3.9,l.stroke()}let N=h?11:f?17:Math.max(14,S*.67);if(!g)for(let[O,U]of Object.entries(Rt))t!==O&&(!f||!U.bit)&&F(U.x,U.z,N,U.icon,p,x);if(z){let O=z.x,U=z.z;if(h&&!g&&pt(e,z)>(a?.seat?26:19.8)){let P=(a?.seat?26:19.8)/pt(e,z);O=e.x+(O-e.x)*P,U=e.z+(U-e.z)*P}F(O,U,N*1.24,z.icon,m)}if(!g&&a?.seat){let O=a.fleet[a.seat],U=Math.max(S,h?2.34:f?3.5:2);l.save(),l.translate(...T(O.x,O.z)),l.rotate(-O.angle),l.fillStyle="#0a1525",l.fillRect(-1.16*U,-2.6*U,2.32*U,5.2*U),l.fillStyle=cc[O.type],l.fillRect(-U,-2.43*U,2*U,4.86*U),l.strokeStyle=m,l.lineWidth=2,l.strokeRect(-U,-2.43*U,2*U,4.86*U),l.fillStyle=p,l.fillRect(-.85*U,-1.56*U,1.7*U,2.62*U),l.fillStyle=cc[O.type],l.fillRect(-.7*U,-.93*U,1.4*U,1.18*U);for(let P of[-1,1])l.fillStyle="#fff9ce",l.fillRect((P*.62-.26)*U,U*2.15,U*.52,.31*U),l.fillStyle=O.brake?"#ff4424":"#993334",l.fillRect((P*.62-.26)*U,-U*2.45,U*.52,.33*U);l.fillStyle=m,l.beginPath(),l.moveTo(-U,2.95*U),l.lineTo(U,2.95*U),l.lineTo(0,3.76*U),l.fill(),l.restore()}else{let[O,U]=T(e.x,e.z),P=h?15:f?10:Math.max(12,Math.min(28,S*.5)),B=o?Math.max(0,o.y-o.base):0;B>.01&&(l.fillStyle="rgba(10,26,38,.44)",l.beginPath(),l.ellipse(O,U,P,P*.55,0,0,Tc),l.fill()),l.save(),l.translate(O,U-B*P*1.65),l.rotate(e.angle+Math.PI),P*=1+B*.27,l.beginPath(),l.moveTo(0,-P*1.35),l.lineTo(P,P),l.lineTo(0,.64*P),l.lineTo(-P,P),l.closePath(),l.fillStyle=h?"white":y,l.lineWidth=h?4:3,l.strokeStyle=p,l.fill(),l.stroke(),l.restore()}return h&&(l.fillStyle=p,l.beginPath(),l.arc(c/2,17,14,0,Tc),l.fill(),l.font="bold 17px sans-serif",l.fillStyle=x,l.fillText("N",c/2,18)),{screen:(O,U)=>({x:(O*c-c/2)/S+w,z:(U*u-u/2)/S+C}),scale:S}}var Ae=i=>document.getElementById(i),_a=i=>'<svg aria-hidden="true"><use href="#'+i+'"/></svg>',$n=mm(),we,ma={},X,tt,fi=null,cn=!1,Ec=!1,Ar,tn="loading",xn=0,Ct={},Cc=[0,0],qt=[],Yt=!1,ji,Ji=[],pa=0,Pc=null,xo=!1,i0="nsgr-forty-bucks-02",ss=matchMedia("(pointer:coarse)").matches,Bn,Lc=!0;try{let i=JSON.parse(localStorage.getItem(i0));pf(i)&&(Bn=i)}catch{Lc=!1}function Vt(){if(!X||!we||tt?.airborne||tt?.vault||tt?.windup)return;let i=Mm(X,we);if(i){i.pin=ji||null,Bn=i;try{localStorage.setItem(i0,JSON.stringify(Bn))}catch{Lc=!1}}}var Tt=(i,e)=>{Ae(i).textContent!==e&&(Ae(i).textContent=e)};function r0(){$n.motor(null),cn=!1,lt(),Ae("title").hidden=!1,Ae("hud").hidden=!0,Ae("start").innerHTML=(Bn?"Continuer":"Jouer \xE0 Miraluz")+_a("go"),Tt("intro",Bn?"Nouvelle partie":"Depuis le prologue"),Tt("subtitle",Bn?(Bn.home?"Lake Aldercrest":"Miraluz")+"   \xB7   "+as(Bn.money)+"   \xB7   "+(oo(Bn)?Kr(Bn,oo(Bn)):"Balade libre"):"Un aller simple. Quarante dollars en poche.")}var $m,Qm;function kn(i){clearTimeout($m),Tt("toast",i),Ae("toast").hidden=!1,$m=setTimeout(()=>Ae("toast").hidden=!0,3300)}function os(i,e=6100){clearTimeout(Qm),Tt("tip",i),Ae("tip").hidden=!1,Qm=setTimeout(()=>Ae("tip").hidden=!0,e)}var as=i=>i+" $",va=i=>[Math.floor(i/60)%24,Math.floor(i)%60].map(e=>("0"+e).slice(-2)).join(" h "),wM=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},wf=1,wc=0;function Ic(){let i=Math.min(ss?1.45:1.75,devicePixelRatio||1,Math.sqrt((ss?108e4:211e4)/(innerWidth*innerHeight)))*wf,e=Math.round(i*innerWidth),t=Math.round(i*innerHeight);tn==="3D"?Ar.resize(e,t):(Ae("alt").width=e,Ae("alt").height=t),cn&&X&&Df(0,0)}var Ef;function ga(){X?.inside&&(delete X.inside,tt=Mi(X),Ki(),Qn()),tn="plan",Ae("scene").hidden=!0,Ae("alt").hidden=!1,Ic(),cn&&os("Mode plan \xB7 La 3D demande WebGL. Tu peux continuer \xE0 jouer ici.",6500)}async function EM(){if(tn!=="loading")return;let i=Ae("scene"),e;try{if(e=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"})||i.getContext("webgl",{antialias:!0}),!e)return ga();let t=new Go({canvas:i,context:e,antialias:!0,powerPreference:"high-performance"}),n=new Zs().loadAsync(window.miraluzRooms||"art/interieurs.jpg").catch(()=>null),r=await new Kl().loadAsync("Jayley-V8.glb",s=>{s.total&&Tt("loadtext","Jayley Parker \xB7 "+Math.min(99,Math.round(100*s.loaded/s.total))+" %")});Tt("loadtext","Ouverture du quartier\u2026"),Ar=Km(t,wM,r,ss,await n),tn="3D",Ic(),i.addEventListener("webglcontextlost",s=>{s.preventDefault(),ga()})}catch(t){console.warn("Affichage de secours",t),ga()}}window.addEventListener("resize",Ic);function ya(){ma={};for(let i of document.querySelectorAll("[data-pad]"))i.classList.remove("down");Ct={},Pn=null,go=null,Cc=[0,0],Ae("joy").firstElementChild.style.transform=""}function Ki(){we&&(we.approach=null),Yt=!1,qt=[],fi=null,tt&&rc(tt),ya()}function lt(){if(!Ae("modal").hidden){let i=Ae("paper").querySelector("video");i&&(i.pause(),i.removeAttribute("src"),i.load())}Ae("modal").hidden=!0,Ae("paper").replaceChildren(),Pc=null}function Ut(i,e,t=[],n="",r=null,s=""){$n.motor(null),lt(),Ki(),Ae("tip").hidden=!0;let o=Ae("modal"),a=Ae("paper");if(o.className=n,o.hidden=!1,Pc=r,a.innerHTML=(s?"<small>"+s+"</small>":"")+'<h2 id="heading">'+i+"</h2>"+e,r){let l=document.createElement("button");l.className="cross",l.setAttribute("aria-label","Fermer"),l.innerHTML=_a("close"),l.onclick=r,a.append(l)}for(let[l,c]of t){let u=document.createElement("button");u.className="choice "+(a.querySelector(".choice")?"outline":"primary")+(t.length===1?" only":""),u.innerHTML=l+_a("go"),u.onclick=c,a.append(u)}a.scrollTop=0}function s0(){let i=$n.toggle();for(let e of document.querySelectorAll(".audio"))e.innerHTML=_a(i?"sound":"quiet"),e.setAttribute("aria-label",i?"Couper le son":"Activer le son")}document.querySelector(".audio").onclick=s0;function Ma(){Vt(),Ut("Pause","<p>"+(X.home?"Lake Aldercrest":"Miraluz")+" \xB7 "+va(X.mins)+" \xB7 "+as(X.money)+'</p><p class="muted">'+(Lc?"Partie enregistr\xE9e dans ce navigateur.":"Sauvegarde temporaire, garde cet onglet ouvert.")+" "+(tn==="3D"?"Vue 3D":"Vue en plan")+"</p>",[["Reprendre",lt],...we?.seat&&!we.door?[["Replacer la voiture",PM]]:[],["Carnet et plan",Tr],[$n.on()?"Couper le son":"Activer le son",()=>{s0(),Ma()}],["Commandes",o0],["Retour au titre",r0]],"",lt,"Forty Bucks")}Ae("menu").onclick=Ma;function o0(){let i=cn?Ma:lt;Ut("Commandes",'<p><b>Au volant</b><br>Choisis Conduire ou appuie sur F pour rejoindre une voiture gar\xE9e. Utilise les fl\xE8ches ou ZQSD. Maintiens Frein ou S pour reculer apr\xE8s l\u2019arr\xEAt. Espace actionne le frein \xE0 main. V change de vue. Sortir ou F arr\xEAte la voiture et fait descendre Jayley.</p><p><b>\xC9cran tactile</b><br>D\xE9place le stick \xE0 gauche. Glisse sur la rue pour tourner la cam\xE9ra et touche le coureur pour changer d\u2019allure. Dehors, touche <b>Sauter</b> pour bondir. Face \xE0 un banc, attends que <b>Franchir</b> apparaisse.</p><p><b>Clavier et souris</b><br>ZQSD, WASD ou fl\xE8ches pour marcher. Maj pour courir. Espace pour sauter ou franchir un banc de face. Glisse avec la souris pour regarder autour de toi. Molette pour zoomer.</p><p><b>Y aller</b> te guide jusqu\u2019au rep\xE8re. Une fois sur place, utilise le m\xEAme bouton ou E pour agir. Le carnet permet de choisir une autre adresse. Les deux rues transversales m\xE8nent \xE0 Las Flores et Santa Luz, \xE0 l\u2019est. Apr\xE8s ton premier salaire, retrouve Rosa au march\xE9.</p><p class="muted">M ouvre le plan. \xC9chap met en pause. Sans WebGL, le quartier se joue en vue de dessus, avec le nord en haut.</p>',[["Retour",i]],"",i,"No Saints Get Rich I")}Ae("guide").onclick=o0;Ae("credits").onclick=()=>Ut("Cr\xE9dits",'<p>Prototype 0.8 \xB7 Une cr\xE9ation de Lucas Pouzin.<br>Santa Velora, \xE9t\xE9 1984.</p><p>Mod\xE8le de Jayley r\xE9alis\xE9 avec Blender et des \xE9l\xE9ments de MakeHuman Community. V\xEAtements adapt\xE9s de Mindfront et punkduck. Visuels de r\xE9f\xE9rence et fonds des vitrines cr\xE9\xE9s avec OpenAI. Rendu 3D par Three.js.</p><p>Polices Bebas Neue, DM Sans et Caveat. Musique synth\xE9tis\xE9e en temps r\xE9el.</p><p class="muted">Cet extrait couvre la maison des Parker et le front de mer, Las Flores et Santa Luz. Deux routes relient Miraluz aux quatre haltes de Santa Velora.</p><a href="Credits.txt" target="_blank" rel="noopener">Sources et licences</a>',[["Retour",lt]],"",lt,"Forty Bucks");Ae("trailer").onclick=()=>{Ut("Au volant \xE0 Miraluz",'<video autoplay muted loop playsinline controls src="art/arrivee.mp4" aria-label="Parcours en trois dimensions \xE0 Miraluz"></video><p class="muted">V0.5 \xB7 Du trottoir de la gare au quai, avec les deux cam\xE9ras du jeu. Active le son pour entendre le moteur.</p>',[],"cinema",lt,"Miraluz  \u2022  1984")};async function xa(i){if(Ec)return;Ec=!0,lt(),Ae("loading").hidden=!1,Ki(),X={...i},we=uc(X),tt=Mi(X),ji=!X.home&&Object.hasOwn(Rt,X.pin)?X.pin:null,xo=!1,Pf=rs=-10,Ae("sprint").setAttribute("aria-pressed","false"),await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t))),await EM();let e=X.inside;e&&(tn==="3D"&&!we.seat&&!X.home&&Object.hasOwn(Qs,e.store)&&pt(X,Rt[e.store])<1.8&&jl(e.x,e.z)&&Number.isFinite(e.angle)?tt=Mi(e):delete X.inside),Ae("title").hidden=!0,Ae("loading").hidden=!0,cn=!0,Ae("hud").hidden=!1,Ae("toast").hidden=!0,Ec=!1,pa=performance.now(),Zi(),Vt();try{Df(0,0)}catch{ga()}we.seat?l0():tn==="plan"?os("Mode plan \xB7 WebGL indisponible. \xAB Conduire \xBB reste disponible.",6e3):os(X.home?"Rejoins le rep\xE8re avec \xAB Y aller \xBB.":ss?"Touche Conduire pour rejoindre une voiture.":"F pour conduire \xB7 ZQSD ou fl\xE8ches \xB7 E pour agir \xB7 Espace pour sauter",5400),Lc||kn("Sauvegarde limit\xE9e \xE0 cet onglet")}Ae("start").onclick=()=>xa(Bn||so());Ae("intro").onclick=()=>Bn?Ut("Recommencer ?","<p>La nouvelle partie remplacera ta progression dans ce navigateur.</p>",[["Garder ma partie",lt],["Commencer \xE0 Lake Aldercrest",()=>xa(so(!0))],["Arriver \xE0 Miraluz",()=>xa(so())]],"",lt):xa(so(!0));function _o(i,e){let t=0;function n(){if(t>=i.length)return e();let[r,s]=i[t++],o=r==="Maman"?1:r==="Ta s\u0153ur"?2:r==="Jayley"?0:-1,a=o<0?"":'<div class="photo" style="background-position:'+o*50+'% top"></div>';Ut(r,a+"<p>"+s+"</p>",[[t===i.length?"Continuer":"Suite",n]],"speech")}n()}function a0(i){let e=["Mentir sur les cl\xE9s","Faire une blague","Dire la v\xE9rit\xE9"],t=X.home?"C\u2019\xE9tait qui ?":"Ce matin, quelqu\u2019un t\u2019a menac\xE9 en citant les horaires de ta m\xE8re. Qu\u2019est-ce que tu lui as r\xE9pondu quand elle t\u2019a demand\xE9 qui c\u2019\xE9tait ?";Ut(X.home?"Maman":"Le matin du d\xE9part","<p>"+t+"</p>",e.map((n,r)=>[n,()=>{X.choice=r,_o([["Jayley",um[r]],["Maman",hm[r]]],()=>{i(),Vt()})}]),"speech")}function RM(){function i(){X.step++,X.mins=[346,349,354,361,366][X.step],qi()}X.step===3&&$n.ring(),_o(fm(X.step,X.choice),()=>{if(X.step===3)return a0(i);if(X.step===4)return Ut("Un aller simple",'<img class="route" src="art/ile.webp" alt="Carte de Santa Velora"><p>Le car traverse Copperhay. Au-dessus de Port Calderhook, les tours de Miraluz se d\xE9coupent enfin sur la mer.</p><p><b>'+of[X.choice]+"</b></p>",[["Descendre \xE0 la gare",()=>xa(so(!1,X.choice))]],"",null,"Le voyage \xB7 40 $");i()})}function CM(i){Ki(),X.inside={home:"shop",store:i,x:0,z:2.55,angle:Math.PI,yaw:0},tt=Mi(X.inside),Qn(),Vt(),os("Rejoins le comptoir ou touche \xAB Y aller \xBB. F pour sortir.",3500)}function Lf(){X.inside&&(Ki(),delete X.inside,tt=Mi(X),Zi(),Vt())}Ae("outside").onclick=Lf;function Rf(i){if(!X.inside&&tn==="3D"&&Object.hasOwn(Qs,i))return CM(i);if(X.home)return RM();let e='<p class="muted">Dans ta poche \xB7 '+as(X.money)+"</p>",t=["Repartir",()=>{lt(),ji=null,Zi()}];function n(r,s,o,a,l,c){let u=o>X.money?[t]:[[l+"  \xB7  "+o+" $",()=>{li(X,a)?qi(c):lt()}],t];Ut(r,"<p>"+s+"</p>"+e,u,"",lt,Rt[i].name)}if(i==="motel")return X.room?X.job==="carry"?_o([["R\xE9ception","Les 45 tours d\u2019In\xE9s ! La derni\xE8re fois elle a mis deux jours. Toi, je retiens ton nom."],["Jayley","Retiens aussi que le ventilateur fait un bruit d\u2019h\xE9lice."]],()=>{li(X,"deliver")?e0():lt()}):Ut("Chambre 12","<p>Ta cl\xE9 porte un petit palmier orange. Ton sac est \xE0 l\u2019abri pour cette nuit.</p>",[["Retour",lt]],"",lt,"Motel Palmera"):n("La chambre 12","\xAB Au bout de la coursive, c\xF4t\xE9 baie. Le ventilateur fait un bruit d\u2019h\xE9lice. S\u2019il s\u2019arr\xEAte, l\xE0, il faut t\u2019inqui\xE9ter. \xBB",24,"motel","Prendre la chambre","Cl\xE9 n\xB0 12 re\xE7ue \xB7 Sac d\xE9pos\xE9");if(i==="phone"){let r=function(){$n.ring(),_o([["Le standard","Appel en PCV pour la famille Parker. Ne quittez pas\u2026"],...lm[X.choice],["Jayley","Demain je te raconte la suite. Faut que je me trouve un boulot."]],()=>{li(X,"phone"),qi("Appel en PCV \xB7 0 $")})};return X.room?X.call?Ut("Appel pass\xE9","<p>"+["Tu as fini par parler de la menace devant ta m\xE8re et ta s\u0153ur.","Ta s\u0153ur a d\xE9croch\xE9 en cachette. Elle attend que tu lui dises tout.","Ta m\xE8re est rentr\xE9e avec Ruth."][X.choice]+"</p>",[["Raccrocher",lt]],"",lt,"Lake Aldercrest"):X.choice===-1?a0(r):r():Ut("Cabine publique","<p>Elle voudra savoir o\xF9 tu dors. Trouve une adresse avant d\u2019appeler maman.</p>",[["Rep\xE9rer le motel",()=>Yi("motel")],t],"",lt)}if(i==="diner")return X.meal?Ut("Bluebird","<p>Il reste une tache de moutarde sur le ticket. Le caf\xE9 \xE9tait offert.</p>",[t],"",lt):n("Le sp\xE9cial du jour","Pain grill\xE9, jambon, cornichons et un caf\xE9 serr\xE9. Le comptoir donne sur le boulevard.",6,"diner","Commander","Repas termin\xE9 \xB7 \u22126 $");if(i==="station"||eo[i]){let l=function(h){if(!pn(Rt[h].x,Rt[h].z)||!Kp(X,we,s,Rt[h]))return kn("Arr\xEAt inaccessible.");tt=Mi(X),ji=h,lt(),Zi(),Vt(),kn(Rt[h].name+" \xB7 "+va(X.mins))},c=function(){let h=r?An.map(f=>[f.name+" \xB7 "+f.time+" min",()=>l(f.id)]):[["Miraluz \xB7 "+s.time+" min",()=>l("station")]];Ut("Velora Transit","<p>Trajet en acc\xE9l\xE9r\xE9. Ta voiture reste ici.</p>",[...h,["Retour",()=>Rf(i)]],"",a,s.name)},r=i==="station",s=Rt[i],o={port:"Un docker a \xE9crit son num\xE9ro sur le guichet. \xAB Pour le boulot, appeler avant cinq heures. \xBB",farm:"Le chauffeur me reconna\xEEt. Il me demande si ma m\xE8re a fini par vendre le vieux pick-up.",lake:"Je connais ce virage par c\u0153ur. Ma s\u0153ur et moi, on faisait la course du panneau jusqu\u2019au lac.",beach:"Du sable dans mes baskets. J\u2019ai m\xEAme pas quitt\xE9 la route."};r||(X.stamps=(X.stamps||0)|s.bit,Vt());let a=()=>{ji=null,lt(),Zi(),Vt()},u=[];return X.ticket?u.push([r?"Choisir une ligne":"Retour en car",c]):X.money>=10&&u.push(["Acheter le pass \xB7 10 $",()=>{li(X,"station")&&(Vt(),c())}]),r||u.push(["Carte de l\u2019\xEEle",()=>Tr(!0)]),u.push(["Repartir \xE0 pied",a]),Ut(s.name,"<p>"+(o[i]||"Quatre lignes au d\xE9part de Miraluz.")+"</p><p><b>"+Mh(X)+"/4 haltes tamponn\xE9es</b> \xB7 "+(X.ticket?"Pass Velora actif":"Pass illimit\xE9 \xE0 10 $")+"</p>"+e,u,"",a,"Carnet de Jayley")}if(["market","gym","radio"].includes(i)){let r=Rt[i].name,s=(a,l,c)=>Ut(a,"<p>"+l+"</p>",c,"",lt,r);if(X.runTape===3)return s("Apr\xE8s le direct",{market:"Rosa a remis sa radio sous le comptoir. Sur la vitre, elle a scotch\xE9 la photo du petit avec ses gants.",gym:"Derri\xE8re la porte, un gamin r\xE9p\xE8te sa d\xE9dicace. Les autres lui r\xE9clament des autographes.",radio:"Une cassette \xE9tiquet\xE9e \xAB Santa Luz, premier combat \xBB s\xE8che sur le rebord de la fen\xEAtre."}[i],[t]);if(i==="market"&&!X.runTape)return["auto","done"].includes(X.job)?s("Avant le direct","\xAB Mon fils gagne son premier combat et moi je suis coinc\xE9e ici \xE0 vendre des mangues. Le coach a enregistr\xE9 son interview. R\xE9cup\xE8re la cassette \xE0 Santa Luz et porte-la \xE0 Radio Sol. Je veux entendre la voix de mon petit sur ce fichu poste. \xBB",[["Accepter la course  \xB7  +15 $",()=>{li(X,"takeRun")&&qi("Avant le direct \xB7 Direction Santa Luz")}],t]):s("Le poste de Rosa","Rosa tape sur une petite radio \xE0 piles. \xAB Tu cherches du boulot ? Termine d\xE9j\xE0 ton service chez In\xE9s. Apr\xE8s, passe me voir. \xBB",[["Reprendre l\u2019objectif",()=>Yi(null)],t]);if(i==="gym"&&X.runTape===1)return s("Face B","Le coach te tend une cassette rembobin\xE9e au crayon. \xAB La face A, c\u2019est ma femme au karaok\xE9. Si la radio passe \xE7a, je suis un homme mort. \xBB",[["Prendre la cassette",()=>{li(X,"getTape")&&qi("Cassette en poche \xB7 Radio Sol 97.7")}],t]);if(i==="radio"&&X.runTape===2)return s("En r\xE9gie","Le voyant rouge s\u2019allume derri\xE8re la vitre. Une main passe par le guichet. \xAB T\u2019as trente secondes. C\u2019est quel c\xF4t\xE9 ? \xBB",[["Donner la cassette, face B",()=>_o([["Radio Sol","On finit la soir\xE9e avec le vainqueur de Santa Luz. Tu veux remercier qui ?"],["Le gamin","Ma m\xE8re. M\u2019man, si tu m\u2019\xE9coutes, mets les mangues au frais. J\u2019ai la l\xE8vre en vrac."]],()=>{li(X,"airTape")&&qi("Avant le direct termin\xE9 \xB7 +15 $")})],t]);let o=oo(X)||"market";return s(r,i==="gym"?"Les cordes du ring grincent. Au mur, une affiche pour le combat de ce soir porte le nom de Rosa, du march\xE9 Las Flores.":i==="radio"?"\xAB Les interviews, c\u2019est au guichet. T\u2019as quelque chose \xE0 nous faire \xE9couter ? \xBB":"\xAB D\xE9p\xEAche-toi, ils ont d\xE9j\xE0 pass\xE9 la m\xE9t\xE9o ! \xBB",[[Rt[o].name,()=>Yi(o)],t])}if(i==="pier")return li(X,"pier"),Vt(),_o([["Jayley","L\xE0-bas, derri\xE8re le viaduc, c\u2019est Doraluna Beach. Para\xEEt qu\u2019ils te servent le champagne au petit d\xE9j."],["Jayley","D\xE9j\xE0, je vais voir combien \xE7a co\xFBte, un caf\xE9."]],()=>qi("Quai des P\xE9licans d\xE9couvert"));if(i==="vinyl")return X.call?X.job==="carry"?Ut("La livraison","<p>D\xE9pose les 45 tours \xE0 la r\xE9ception du Palmera. On te remettra 12 $ sur place.</p>",[["Rep\xE9rer le motel",()=>Yi("motel")],t],"",lt):X.job!=="none"?Ut("Merci, Parker","<p>\xAB Je t\u2019ai not\xE9 sur le carnet des extras. Repasse un de ces quatre. \xBB</p>",[t],"",lt,"In\xE9s"):Ut("Un service pour In\xE9s","<p>\xAB J\u2019ai une pile de disques pour le juke-box du Palmera. Douze dollars si tu les portes maintenant. Sinon, aide-moi \xE0 ranger le stock, je te donne huit. \xBB</p>",[["Livrer \xE0 pied  \xB7  +12 $",()=>{li(X,"carry"),qi("Colis re\xE7u \xB7 Direction le Palmera")}],["Simuler le rangement  \xB7  18 min, +8 $",()=>{li(X,"auto")&&e0()}],t],"",lt,"Mar\xE9a Records"):Ut("Mar\xE9a Records","<p>Une annonce sur la porte cherche un coursier ce soir. Tu as promis d\u2019appeler \xE0 la maison avant de chercher du travail.</p>",[["Suivre l\u2019objectif",()=>Yi(oo(X))],t],"",lt)}function e0(){qi(),Ut("Premi\xE8re paie","<p>Ta cl\xE9 est dans ta poche. Tu as donn\xE9 des nouvelles \xE0 la maison et gagn\xE9 <b>"+(X.job==="done"?12:8)+" $</b>. Pour une premi\xE8re journ\xE9e, tu t\u2019en sors.</p><p>Il te reste <b>"+as(X.money)+"</b>. Rosa, au march\xE9 Las Flores, cherche un coursier pour Radio Sol.</p>",[["Rep\xE9rer le march\xE9",()=>Yi("market")],["Explorer librement",lt]],"",lt,"Miraluz \xB7 Fin de la mission")}function qi(i){lt(),$n.blip(),ji=null,Zi(),Vt(),i&&kn(i)}function Ln(){return ji||oo(X)}function Zi(){Ki();let i=bn(X,Ln());Ji=i?we.seat?ta(X,i):Jr(X,i,X.home):[],X.home&&X.step===3&&$n.ring(),Qn()}function Yi(i){lt(),ji=i,Zi(),Vt(),i!==null&&!Dc()&&os(we.seat?"Rep\xE8re plac\xE9 \xB7 Garde un \u0153il sur le plan.":"Rep\xE8re plac\xE9 \xB7 Utilise \xAB Y aller \xBB pour suivre le chemin.",3900)}function Tr(i){if(X.inside)return Ut(Rt[X.inside.store].name,"<p>"+Kr(X,Ln())+"</p>",[["Retour",lt],["Sortir",()=>{lt(),Lf()}]],"",lt);if(X.home)return Ut("Le carnet bleu","<p>"+(X.step>0?"Au dos de la photo, ta s\u0153ur a not\xE9 \xAB Pour que tu te rappelles qui a pris la photo. \xBB":"Le carnet bleu t\u2019attend sur la table pr\xE8s du lit.")+"</p><p><b>"+Kr(X,"home")+"</b></p>",[["Reprendre",lt]],"",lt,"Lake Aldercrest");let e=[X.runTape===2?"Cassette du combat":X.runTape===3?"Re\xE7u de Radio Sol":null,X.room?"Cl\xE9 n\xB0 12":"Sac de sport",X.ticket?"Pass Velora":null,X.meal?"Re\xE7u du Bluebird":null,X.job==="carry"?"Colis de 45 tours":null].filter(Boolean).join(" \xB7 "),t=Ln(),n=typeof i=="boolean"?i:X.z<-48||!!eo[t],r='<div class="regions"><button id="town" aria-pressed="'+!n+'">Miraluz</button><button id="isle" aria-pressed="'+n+'">\xCEle \xB7 '+Mh(X)+"/4</button></div>",s=n?'<canvas id="island" width="968" height="868" aria-label="Santa Velora"></canvas>':'<canvas id="atlas" width="940" height="534" aria-label="Plan de Miraluz"></canvas>';Ut(n?"Santa Velora":"Miraluz",r+'<div class="spread">'+s+"<div><small>"+(t?"Prochaine \xE9tape":"Balade libre")+"</small><p><b>"+Kr(X,t)+'</b></p><div id="places"></div><p class="muted">Choisis une adresse pour d\xE9placer le rep\xE8re.</p></div></div><p>'+e+"<br>"+as(X.money)+" \xB7 "+va(X.mins)+"</p>"+(X.choice!==-1?'<p class="muted">'+(X.call?"Tu as appel\xE9 la maison. ":of[X.choice])+"</p>":""),[["Reprendre",lt]],"plan",lt,"Carnet de Jayley"),Ae("town").onclick=()=>Tr(!1),Ae("isle").onclick=()=>Tr(!0);for(let[a,l]of Object.entries(Rt).filter(([c,u])=>n?u.bit||c==="station":!u.bit).sort(([c],[u])=>+(u===t)-+(c===t))){let c=document.createElement("button");c.className="line"+(t===a?" current":""),c.innerHTML="<b>"+l.icon+"</b>"+l.name+"<span>"+Math.round(pt(X,l))+" m</span>",c.onclick=()=>Yi(a),Ae("places").append(c)}if(n)return $p(Ae("island"),X,t,we.seat?ta(X,bn(X,t)):Ji,Yi,()=>Tr(!1));let o=Ac(Ae("atlas"),X,Ln(),we.seat?ta(X,bn(X,Ln())):Ji,"map",xn,tt,we);Ae("atlas").onclick=a=>{let l=Ae("atlas").getBoundingClientRect(),c=o.screen((a.clientX-l.left)/l.width,(a.clientY-l.top)/l.height),u=Object.keys(Rt).sort((h,f)=>pt(Rt[h],c)-pt(Rt[f],c))[0];pt(Rt[u],c)<7&&Yi(u)}}Ae("map").onclick=Ae("journal").onclick=Tr;var Rc=()=>X.home?.66:1.75;function Dc(){if(we.seat||we.door||we.approach)return null;let i=Ln(),e=bn(X,i);if(e&&pt(X,e)<Rc())return i;if(X.runTape===1||X.runTape===2)return null;if(tn==="3D"&&!X.home){for(let t of Object.keys(Qs))if(pt(X,Rt[t])<Rc())return t}if(!X.home&&!ji){for(let[t,n]of Object.entries(Rt))if(!(pt(X,n)>=Rc()||X.runTape===3&&["market","gym","radio"].includes(t))&&!(t==="motel"&&X.room||t==="phone"&&(!X.room||X.call)||t==="vinyl"&&(!X.call||X.job!=="none")||t==="diner"&&X.meal||t==="pier"&&X.view))return t}return null}function l0(){os(ss?"Gaz pour avancer \xB7 Maintiens Frein pour reculer":"ZQSD ou fl\xE8ches \xB7 Espace pour d\xE9raper \xB7 V pour la vue \xB7 F pour sortir",4600)}function PM(){wm(we,X)?(lt(),Ki(),Vt(),Qn(),os("Voiture replac\xE9e \xE0 l\u2019arr\xEAt.")):kn("Aucun emplacement libre.")}function Cf(){if(X.inside)return Lf();if(!cn||!Ae("modal").hidden||X.home||we.door||tt.airborne||tt.windup||tt.vault)return;if(we.seat){ya(),mf(X,we),Qn();return}if(we.approach){Zi();return}Ki();let i=Tm(X,we);if(!i)return kn("Rapproche-toi d\u2019une voiture gar\xE9e.");we.approach=i.point,qt=i.path,Yt=!0,Ae("tip").hidden=!0,Qn()}function c0(){we.seat&&tn==="3D"&&(we.view=1-we.view,we.hold=we.orbit=0,Vt(),kn(we.view?"Vue capot":"Vue ext\xE9rieure"))}Ae("car").onclick=Ae("outCar").onclick=Cf;Ae("viewCar").onclick=c0;for(let i of document.querySelectorAll("[data-pad]")){let e=i.dataset.pad;i.oncontextmenu=n=>n.preventDefault(),i.onpointerdown=n=>{!cn||!we.seat||!Ae("modal").hidden||we.door||we.leaving||(n.preventDefault(),i.setPointerCapture(n.pointerId),ma[e]=n.pointerId,i.classList.add("down"))};let t=n=>{ma[e]===n.pointerId&&(delete ma[e],i.classList.remove("down"))};i.onpointerup=i.onpointercancel=i.onlostpointercapture=t}function LM(){if(we.events.length){for(let i of we.events.splice(0))i==="start"&&(rs=-10,Ji=[],l0()),i==="out"&&(Ji=[],tt=Mi(X),Ae("tip").hidden=!0,ya()),i==="shut"&&($n.door(),Vt(),rs=-10),i==="blocked"&&kn("Porti\xE8res bloqu\xE9es. Avance un peu."),i==="edge"&&kn("Fin de la route \xB7 Maintiens le frein pour reculer.");Qn()}}function Qn(){let i=Ln(),e=bn(X,i),t=Dc(),n=we.fleet[we.seat];if(Ae("hud").classList.toggle("riding",!!n),Ae("wheelHUD").hidden=!n,Ae("car").hidden=X.home,Ae("car").disabled=!!(tt.airborne||tt.windup||we.door),Tt("carText",we.approach?"Annuler":"Conduire"),n){Tt("where",tf(X.x,X.z)),Tt("clock",va(X.mins)),Tt("cash",as(X.money));let a=e&&pt(X,e)<(i==="market"?26:e.bit?18:11.2);Tt("objective",a?"Descends de voiture":e?Kr(X,i):"Balade libre"),Tt("distance",e?e.name+" \xB7 "+Math.round(pt(X,e))+" m":Math.round(we.trip)+" m parcourus"),Tt("kmh",String(_m(n))),Tt("model",ff(n)),Tt("gear",n.gear<0?"R":String(n.gear)),Ae("rpm").style.setProperty("--rest",Math.round(100-ot(n.rev/55,0,100))+"%"),Ae("outCar").disabled=!!(we.door||we.leaving),Tt("outCar",we.leaving?"Arr\xEAt\u2026":"Sortir"),Ae("viewCar").hidden=tn!=="3D",Ae("map").hidden=!1;return}Tt("where",X.home?"Lake Aldercrest":tf(X.x,X.z)),Tt("clock",va(X.mins)),Tt("cash",as(X.money)),Tt("objective",Kr(X,i)),Tt("distance",e?(X.home?"":e.name+" \xB7 ")+Math.round(pt(X,e))+" m":"Miraluz");let r=X.inside;Ae("outside").hidden=!r;let s=Yt?"Arr\xEAter":t?t==="motel"&&X.job==="carry"?"Livrer le colis":bn(X,t).act:e?"Y aller":"Choisir un lieu";r?(Tt("where",Rt[r.store].name),Tt("objective",r.store==="motel"&&X.room?X.job==="carry"?"Livrer le colis":"R\xE9ception":Qs[r.store]),Tt("distance","Comptoir \xB7 "+Math.round(pt(r,qr))+" m"),s=Yt?"Arr\xEAter":pt(r,qr)<.9?"Au comptoir":"Y aller"):tn==="3D"&&t&&Object.hasOwn(Qs,t)&&!Yt&&(s="Entrer"),Ae("act").dataset.label!==s&&(Ae("act").dataset.label=s,Ae("act").innerHTML=(!t&&!Yt?_a("flag"):"")+s),Ae("map").hidden=X.home,Ae("sprint").hidden=X.home,Ae("leap").hidden=X.home;let o=!!(tt.airborne||tt.windup||tt.vault||we.door);if(r)for(let a of["car","map","sprint","leap"])Ae(a).hidden=!0;if(we.approach&&(Tt("objective","Rejoins la voiture"),Tt("distance",ff(we.fleet[we.approach.id])+" \xB7 "+Math.round(pt(X,we.approach))+" m")),Ae("act").disabled=o,!X.home){let a=!!(tt.vault||!o&&uf(X)),l=a?"Franchir":"Sauter";Tt("leapText",l),Ae("leap").classList.toggle("ready",a),Ae("leap").title=l+" (Espace)",Ae("leap").disabled=o||tt.cooldown>0}}function u0(){X.inside||we?.seat||we?.door||!cn||!Ae("modal").hidden||X.home||tt.airborne||tt.windup||tt.cooldown>0||(Vt(),pm(tt,X)&&(we.approach=null,Yt=!1,qt=[],fi=null,Qn()))}Ae("leap").onclick=u0;function If(){if(we?.seat||we?.door||!cn||!Ae("modal").hidden||tt.airborne||tt.windup||tt.vault)return;if(Yt){Zi();return}if(X.inside){let t=X.inside;if(pt(t,qr)<.9)return Rf(t.store);qt=Math.abs(t.x)>=2.57?[{x:0,z:t.z},qr]:[qr],Yt=!0;return}let i=Dc(),e=bn(X,Ln());if(i)return Rf(i);if(!e)return Tr();qt=Jr(X,e,X.home),Yt=qt.length>0,Yt||kn("Rapproche-toi de la rue pour relancer le guidage."),Qn()}Ae("act").onclick=If;Ae("sprint").onclick=()=>{xo=!xo,Ae("sprint").setAttribute("aria-pressed",xo),kn(xo?"Course activ\xE9e":"Marche")};var Pn=null,go=null,fa=[0,0];function Af(i,e){let t=Math.max(1,Math.hypot(i,e)/40);Cc=[i/t/40,e/t/40],Ae("joy").firstElementChild.style.transform="translate("+i/t+"px,"+e/t+"px)"}function IM(i){if(!cn||!Ae("modal").hidden)return;let e=i.currentTarget===Ae("joy");if(i.type==="pointerdown"){if(i.button!==0)return;if(i.currentTarget.setPointerCapture(i.pointerId),we.seat){Pn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0};return}if(e||i.pointerType==="touch"&&i.clientX<innerWidth*.42&&!X.home&&go===null){let t=Ae("joy").getBoundingClientRect();fa=e?[t.left+t.width/2,t.top+t.height/2]:[i.clientX,i.clientY],go=i.pointerId,e&&Af(i.clientX-fa[0],i.clientY-fa[1])}else Pn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0}}else if(i.type==="pointermove"){if(i.pointerId===go){Af(i.clientX-fa[0],i.clientY-fa[1]);return}if(!Pn||Pn.id!==i.pointerId)return;let t=i.clientX-Pn.x,n=i.clientY-Pn.y;if(Pn.x=i.clientX,Pn.y=i.clientY,Pn.d+=Math.abs(t)+Math.abs(n),X.inside||X.home||tn==="plan")return;if(we.seat){we.orbit=ot(we.orbit-t*.0061,-Math.PI,Math.PI),we.hold=1.5;return}fi=null,X.yaw-=t*.0061,Ar.look(n*.004)}else{if(i.pointerId===go&&(go=null,Af(0,0)),!X.inside&&!we.seat&&!we.door&&Pn?.id===i.pointerId&&i.type==="pointerup"&&Pn.d<8){let t,n=i.clientX/innerWidth,r=i.clientY/innerHeight;if(tn==="plan"&&Ef)t=Ef.screen(n,r);else if(X.home){let s=new Gl;s.setFromCamera({x:n*2-1,y:1-r*2},Ar.homeCam),t=s.ray.intersectPlane(new ii(new V(0,1,0),0),new V)}if(t&&!tt.airborne&&!tt.windup&&!tt.vault){let s=bn(X,Ln());if(s&&pt(t,s)<Rc()*1.42)return If();pn(t.x,t.z,X.home)&&(we.approach=null,qt=Jr(X,{x:t.x,z:t.z},X.home),Yt=!!qt.length)}}Pn?.id===i.pointerId&&(Pn=null)}}for(let i of["scene","alt","joy"])for(let e of["pointerdown","pointermove","pointerup","pointercancel","lostpointercapture"])Ae(i).addEventListener(e,IM);Ae("scene").onwheel=i=>{cn&&Ar&&Ae("modal").hidden&&Ar.zoom(Math.sign(i.deltaY)*.42)};function DM(i){let e=i.key.toLowerCase();if(i.repeat||Ec){cn&&(e===" "||e.startsWith("arrow"))&&i.preventDefault();return}if(!Ae("modal").hidden){if(e==="escape"&&Pc){Pc();return}if(["e"," "].includes(e)){let t=Ae("paper").querySelectorAll("button.choice");t.length===1&&(i.preventDefault(),t[0].click())}return}if(cn){if(e==="escape"||e==="p")return i.preventDefault(),Ma();if(e==="m"||e==="c")return i.preventDefault(),Tr();if(e==="f"&&!X.home)return i.preventDefault(),Cf();if(we.seat){if(e==="v")return i.preventDefault(),c0();if(e==="e")return i.preventDefault(),Cf();(e===" "||e.startsWith("arrow"))&&i.preventDefault(),Ct[e]=1;return}if(e===" "&&!X.home)return i.preventDefault(),u0();if(e==="e"||e===" ")return i.preventDefault(),If();e.startsWith("arrow")&&i.preventDefault(),Ct[e]=1}}window.addEventListener("keydown",DM);window.addEventListener("keyup",i=>delete Ct[i.key.toLowerCase()]);window.addEventListener("blur",()=>{ya(),cn&&Vt()});window.addEventListener("pagehide",()=>{cn&&Vt()});document.addEventListener("visibilitychange",()=>{document.hidden&&cn&&(Vt(),ya(),Ae("modal").hidden&&Ma())});var t0=0,Pf=0,n0=0,rs=0,da=0;function NM(i){let e=c=>ma[c]!==void 0;if(we.seat||we.door){let c=+!!(Ct.a||Ct.q||Ct.arrowleft||e("left"))-+!!(Ct.d||Ct.arrowright||e("right")),u=+!!(Ct.w||Ct.z||Ct.arrowup||e("gas")),h=+!!(Ct.s||Ct.arrowdown||e("brake"));return gf(we,X,i,{steer:c,gas:u,brake:h,hand:!!Ct[" "]||e("hand")}),LM(),Math.abs(we.fleet[we.seat]?.speed||0)}gf(we,X,i);let t=(Ct.d||Ct.arrowright||0)-(Ct.a||Ct.q||Ct.arrowleft||0)+Cc[0],n=(Ct.w||Ct.z||Ct.arrowup||0)-(Ct.s||Ct.arrowdown||0)-Cc[1];if(X.inside){let c=X.inside;Math.hypot(t,n)>.14&&(Yt=!1,qt=[]);let u=Yt?qt[0]:null,h=hf(tt,c,i,{x:t,z:-n,point:u,final:qt.length===1});return u&&pt(c,u)<.015&&(qt.shift(),qt.length||(Yt=!1,rc(tt),c.angle=Math.PI,Vt())),h}let r=tn==="3D"&&!X.home?X.yaw:0,s=t*Math.cos(r)+n*Math.sin(r),o=-n*Math.cos(r)+t*Math.sin(r);Math.hypot(s,o)>.13?(we.approach=null,Yt=!1,qt=[],fi=null):s=o=0;let a=Yt&&qt.length?qt[0]:null;a?(fi=null,!X.home&&tn==="3D"&&(X.yaw=zn(X.yaw,Math.atan2(a.x-X.x,X.z-a.z),1-Math.exp(-i*3.1)))):fi!==null&&(X.angle=zn(X.angle,fi,1-Math.exp(-i*10)),X.yaw=zn(X.yaw,fi,1-Math.exp(-i*5.5)),Math.abs(zn(X.yaw,fi,1)-X.yaw)<.007&&(fi=null));let l=hf(tt,X,i,{x:s,z:o,run:xo||!!Ct.shift,point:a,final:qt.length===1,cars:we.traffic});if(a&&pt(X,a)<1e-5){if(qt.shift(),da=0,!qt.length){if(Yt=!1,rc(tt),we.approach){let u=we.approach;return we.approach=null,Am(X,we,u)||kn("Passage occup\xE9 \xB7 R\xE9essaie dans un instant."),Qn(),l}let c=Dc();c&&($n.tone(785,.14,.08),X.home||(fi=bn(X,c).face??(bn(X,c).x<0?-Math.PI/2:Math.PI/2))),Vt(),Qn()}}else a&&l<.001&&i>0?(da+=i,da>.23&&(Ki(),da=0,kn("Chemin bloqu\xE9. Relance le guidage."))):da=0;return l}function Df(i,e){if(X.inside){Ae("label").hidden=!0,Ar.draw({...X.inside,step:X.room?0:2},i,xn,e,qr,tt,we);return}let t=we.approach||bn(X,Ln()),n;tn==="3D"?n=Ar.draw(X,i,xn,e,t,tt,we):Ef=Ac(Ae("alt"),X,we.approach?null:Ln(),Yt?qt:Ji,"play",xn,tt,we);let r=t&&n&&n[2]<1&&n[2]>-1&&Math.abs(n[0])<.81&&Math.abs(n[1])<.57&&!X.home&&pt(X,t)>3.7&&pt(X,t)<32;Ae("label").hidden=!r,r&&(Ae("label").style.left=(1+n[0])*50+"%",Ae("label").style.top=(1-n[1])*50+"%",Tt("label",(t.short||"Voiture")+" \xB7 "+Math.round(pt(X,t))+" m")),!X.home&&(!i||xn-Pf>.075)&&(Pf=xn,Ac(Ae("radar"),X,we.approach?null:Ln(),Yt?qt:Ji,"radar",xn,tt,we))}function h0(i){if(requestAnimationFrame(h0),!cn||!Ae("modal").hidden||document.hidden){pa=i;return}if(ss&&i-pa<28)return;let e=Math.min(we.seat?.25:1.3,Math.max(0,(i-pa)/1e3));pa=i,xn+=e,X.home||(X.mins+=e*.2),ss&&tn==="3D"&&!X.home&&wf>.69&&(wc=Math.max(0,wc+(e>.049&&e<.5?e:-e*.74)),wc>2.65&&(wf*=.82,wc=0,Ic()));let t=0,n=Math.max(1,Math.ceil(e/.034));for(let r=0;r<n;r++)t+=NM(e/n)/n;if(tt.events.length)for(let r of tt.events.splice(0))$n.impact(r,X.home);if($n.motor(we.fleet[we.seat]),we.seat&&xn-rs>.28&&(Ji=ta(X,bn(X,Ln())),rs=xn),!X.inside&&xn-rs>.65&&!we.seat&&!we.door&&!Yt&&!tt.airborne&&!tt.vault){let r=bn(X,Ln());Ji=r?Jr(X,r,X.home):[],rs=xn}xn-t0>(we.seat?.046:.095)&&(Qn(),t0=xn),xn-n0>2&&(Vt(),n0=xn);try{Df(Math.min(.12,e),t)}catch(r){if(tn==="3D")console.warn("3D interrompue",r),ga();else throw r}}r0();requestAnimationFrame(h0);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
