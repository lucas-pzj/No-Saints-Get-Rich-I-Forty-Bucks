(()=>{var l0=0,Pf=1,c0=2;var gp=1,sh=2,Di=3,di=0,un=1,Ht=2;var nr=0,Es=1,Ur=2,Lf=3,If=4,u0=5,Cr=100,h0=101,f0=102,Df=103,Nf=104,d0=200,p0=201,m0=202,g0=203,gu=204,xu=205,x0=206,_0=207,v0=208,y0=209,M0=210,b0=211,S0=212,T0=213,A0=214,w0=0,E0=1,R0=2,Ka=3,C0=4,P0=5,L0=6,I0=7,xp=0,D0=1,N0=2,ir=0,U0=1,O0=2,F0=3,z0=4,B0=5,k0=6,Uf="attached",V0="detached",_p=300,Ps=301,Ls=302,_u=303,vu=304,Hl=306,ri=1e3,gn=1001,Uo=1002,qt=1003,$a=1004;var Ro=1005;var nn=1006,oh=1007;var pi=1008;var rr=1009,H0=1010,G0=1011,ah=1012,vp=1013,er=1014,Ni=1015,Oo=1016,yp=1017,Mp=1018,Ir=1020,W0=1021,bn=1023,X0=1024,q0=1025,Dr=1026,Is=1027,Y0=1028,bp=1029,j0=1030,Sp=1031,Tp=1033,Dc=33776,Nc=33777,Uc=33778,Oc=33779,Of=35840,Ff=35841,zf=35842,Bf=35843,Ap=36196,kf=37492,Vf=37496,Hf=37808,Gf=37809,Wf=37810,Xf=37811,qf=37812,Yf=37813,jf=37814,Zf=37815,Jf=37816,Kf=37817,$f=37818,Qf=37819,ed=37820,td=37821,Fc=36492,nd=36494,id=36495,Z0=36283,rd=36284,sd=36285,od=36286,J0=2200,K0=2201,$0=2202,Ds=2300,Or=2301,zc=2302,Ss=2400,Ts=2401,Qa=2402,lh=2500,Q0=2501,wp=0,Gl=1,Zo=2,Ep=3e3,Nr=3001,eg=3200,tg=3201,Rp=0,ng=1,Gn="",yt="srgb",jt="srgb-linear",ch="display-p3",Wl="display-p3-linear",el="linear",Rt="srgb",tl="rec709",nl="p3";var ns=7680;var ad=519,ig=512,rg=513,sg=514,Cp=515,og=516,ag=517,lg=518,cg=519,yu=35044;var ld="300 es",Mu=1035,Ui=2e3,il=2001,Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,Co=Math.PI/180,Ns=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Yt(i,e,t){return Math.max(e,Math.min(t,i))}function uh(i,e){return(i%e+e)%e}function ug(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function hg(i,e,t){return i!==e?(t-i)/(e-i):0}function Po(i,e,t){return(1-t)*i+t*e}function fg(i,e,t,n){return Po(i,e,1-Math.exp(-t*n))}function dg(i,e=1){return e-Math.abs(uh(i,e*2)-e)}function pg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xg(i,e){return i+Math.random()*(e-i)}function _g(i){return i*(.5-Math.random())}function vg(i){i!==void 0&&(cd=i);let e=cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yg(i){return i*Co}function Mg(i){return i*Ns}function bu(i){return(i&i-1)===0&&i!==0}function bg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sg(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pp={DEG2RAD:Co,RAD2DEG:Ns,generateUUID:ii,clamp:Yt,euclideanModulo:uh,mapLinear:ug,inverseLerp:hg,lerp:Po,damp:fg,pingpong:dg,smoothstep:pg,smootherstep:mg,randInt:gg,randFloat:xg,randFloatSpread:_g,seededRandom:vg,degToRad:yg,radToDeg:Mg,isPowerOfTwo:bu,ceilPowerOfTwo:bg,floorPowerOfTwo:rl,setQuaternionFromProperEuler:Sg,normalize:vt,denormalize:fi},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=r[0],m=r[3],p=r[6],M=r[1],v=r[4],b=r[7],A=r[2],w=r[5],C=r[8];return s[0]=o*x+a*M+l*A,s[3]=o*m+a*v+l*w,s[6]=o*p+a*b+l*C,s[1]=c*x+u*M+h*A,s[4]=c*m+u*v+h*w,s[7]=c*p+u*b+h*C,s[2]=f*x+d*M+g*A,s[5]=f*m+d*v+g*w,s[8]=f*p+d*b+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new lt;function Lp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tg(){let i=Fo("canvas");return i.style.display="block",i}var ud={};function Lo(i){i in ud||(ud[i]=!0,console.warn(i))}var hd=new lt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),fd=new lt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),va={[jt]:{transfer:el,primaries:tl,toReference:i=>i,fromReference:i=>i},[yt]:{transfer:Rt,primaries:tl,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Wl]:{transfer:el,primaries:nl,toReference:i=>i.applyMatrix3(fd),fromReference:i=>i.applyMatrix3(hd)},[ch]:{transfer:Rt,primaries:nl,toReference:i=>i.convertSRGBToLinear().applyMatrix3(fd),fromReference:i=>i.applyMatrix3(hd).convertLinearToSRGB()}},Ag=new Set([jt,Wl]),pt={enabled:!0,_workingColorSpace:jt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Ag.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=va[e].toReference,r=va[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return va[i].primaries},getTransfer:function(i){return i===Gn?el:va[i].transfer}};function Rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,sl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{is===void 0&&(is=Fo("canvas")),is.width=e.width,is.height=e.height;let n=is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Rs(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rs(t[n]/255)*255):t[n]=Rs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wg=0,ol=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=ii(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Vc(r[o].image)):s.push(Vc(r[o]))}else s=Vc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Eg=0,rn=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gn,r=gn,s=nn,o=pi,a=bn,l=rr,c=i.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=ii(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Nr?yt:Gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_p)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===yt?Nr:Ep}set encoding(e){Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Nr?yt:Gn}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=_p;rn.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(d+1)/2,A=(p+1)/2,w=(u+f)/4,C=(h+x)/4,S=(g+m)/4;return v>b&&v>A?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=w/n,s=C/n):b>A?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=w/r,s=S/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=C/s,r=S/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((c+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Su=class extends Oi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Lo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Nr?yt:Gn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new rn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ol(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Su{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},al=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tu=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),w=Math.atan2(A,p*M);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let b=a*M;if(l=l*m+f*b,c=c*m+d*b,u=u*m+g*b,h=h*m+x*b,m===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new H,dd=new Wt,Wn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(s,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),Ma.subVectors(this.max,_o),rs.subVectors(e.a,_o),ss.subVectors(e.b,_o),os.subVectors(e.c,_o),Zi.subVectors(ss,rs),Ji.subVectors(os,ss),Tr.subVectors(rs,os);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-Tr.z,Tr.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,Tr.z,0,-Tr.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-Tr.y,Tr.x,0];return!Gc(t,rs,ss,os,Ma)||(t=[1,0,0,0,1,0,0,0,1],!Gc(t,rs,ss,os,Ma))?!1:(ba.crossVectors(Zi,Ji),t=[ba.x,ba.y,ba.z],Gc(t,rs,ss,os,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ei=[new H,new H,new H,new H,new H,new H,new H,new H],Qn=new H,ya=new Wn,rs=new H,ss=new H,os=new H,Zi=new H,Ji=new H,Tr=new H,_o=new H,Ma=new H,ba=new H,Ar=new H;function Gc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ar.fromArray(i,s);let a=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),l=e.dot(Ar),c=t.dot(Ar),u=n.dot(Ar);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Rg=new Wn,vo=new H,Wc=new H,Dn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(Wc)),this.expandByPoint(vo.copy(e.center).sub(Wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new H,Xc=new H,Sa=new H,Ki=new H,qc=new H,Ta=new H,Yc=new H,Fr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Xc.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(Xc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Sa),a=Ki.dot(this.direction),l=-Ki.dot(Sa),c=Ki.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Xc).addScaledVector(Sa,f),d}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),r=Ri.dot(Ri)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,r,s){qc.subVectors(t,e),Ta.subVectors(n,e),Yc.crossVectors(qc,Ta);let o=this.direction.dot(Yc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,e);let l=a*this.direction.dot(Ta.crossVectors(Ki,Ta));if(l<0)return null;let c=a*this.direction.dot(qc.cross(Ki));if(c<0||l+c>o)return null;let u=-a*Ki.dot(Yc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,m)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/as.setFromMatrixColumn(e,0).length(),s=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Pg)}lookAt(e,t,n){let r=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),$i.crossVectors(n,Ln),$i.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),$i.crossVectors(n,Ln)),$i.normalize(),Aa.crossVectors(Ln,$i),r[0]=$i.x,r[4]=Aa.x,r[8]=Ln.x,r[1]=$i.y,r[5]=Aa.y,r[9]=Ln.y,r[2]=$i.z,r[6]=Aa.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],v=n[7],b=n[11],A=n[15],w=r[0],C=r[4],S=r[8],_=r[12],y=r[1],I=r[5],F=r[9],B=r[13],D=r[2],O=r[6],U=r[10],P=r[14],z=r[3],V=r[7],W=r[11],k=r[15];return s[0]=o*w+a*y+l*D+c*z,s[4]=o*C+a*I+l*O+c*V,s[8]=o*S+a*F+l*U+c*W,s[12]=o*_+a*B+l*P+c*k,s[1]=u*w+h*y+f*D+d*z,s[5]=u*C+h*I+f*O+d*V,s[9]=u*S+h*F+f*U+d*W,s[13]=u*_+h*B+f*P+d*k,s[2]=g*w+x*y+m*D+p*z,s[6]=g*C+x*I+m*O+p*V,s[10]=g*S+x*F+m*U+p*W,s[14]=g*_+x*B+m*P+p*k,s[3]=M*w+v*y+b*D+A*z,s[7]=M*C+v*I+b*O+A*V,s[11]=M*S+v*F+b*U+A*W,s[15]=M*_+v*B+b*P+A*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*d-n*l*d)+x*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+m*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+p*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,v=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,b=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,A=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,w=t*M+n*v+r*b+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=M*C,e[1]=(x*f*s-h*m*s-x*r*d+n*m*d+h*r*p-n*f*p)*C,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*p+n*l*p)*C,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*d-n*l*d)*C,e[4]=v*C,e[5]=(u*m*s-g*f*s+g*r*d-t*m*d-u*r*p+t*f*p)*C,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*C,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*C,e[8]=b*C,e[9]=(g*h*s-u*x*s-g*n*d+t*x*d+u*n*p-t*h*p)*C,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*p+t*a*p)*C,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*C,e[12]=A*C,e[13]=(u*x*r-g*h*r+g*n*f-t*x*f-u*n*m+t*h*m)*C,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*C,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,x=o*u,m=o*h,p=a*h,M=l*c,v=l*u,b=l*h,A=n.x,w=n.y,C=n.z;return r[0]=(1-(x+p))*A,r[1]=(d+b)*A,r[2]=(g-v)*A,r[3]=0,r[4]=(d-b)*w,r[5]=(1-(f+p))*w,r[6]=(m+M)*w,r[7]=0,r[8]=(g+v)*C,r[9]=(m-M)*C,r[10]=(1-(f+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=as.set(r[0],r[1],r[2]).length(),o=as.set(r[4],r[5],r[6]).length(),a=as.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ei.copy(this);let c=1/s,u=1/o,h=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ui){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,g;if(a===Ui)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===il)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ui){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*c,d=(n+r)*u,g,x;if(a===Ui)g=(o+s)*h,x=-2*h;else if(a===il)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new H,ei=new Ze,Cg=new H(0,0,0),Pg=new H(1,1,1),$i=new H,Aa=new H,Ln=new H,pd=new Ze,md=new Wt,sr=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return md.setFromEuler(this),this.setFromQuaternion(md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sr.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lg=0,gd=new H,ls=new Wt,Ci=new Ze,wa=new H,yo=new H,Ig=new H,Dg=new Wt,xd=new H(1,0,0),_d=new H(0,1,0),vd=new H(0,0,1),Ng={type:"added"},Ug={type:"removed"},Dt=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new sr,n=new Wt,r=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ze},normalMatrix:{value:new lt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(xd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(vd,e)}translateOnAxis(e,t){return gd.copy(e).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(yo,wa,this.up):Ci.lookAt(wa,yo,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),ls.setFromRotationMatrix(Ci),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Ng)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ug)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,Ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,Dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Dt.DEFAULT_UP=new H(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new H,Pi=new H,jc=new H,Li=new H,cs=new H,us=new H,yd=new H,Zc=new H,Jc=new H,Kc=new H,Ea=!1,Lr=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ti.subVectors(e,t),r.cross(ti);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ti.subVectors(r,t),Pi.subVectors(n,t),jc.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Pi),l=ti.dot(jc),c=Pi.dot(Pi),u=Pi.dot(jc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getUV(e,t,n,r,s,o,a,l){return Ea===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ea=!0),this.getInterpolation(e,t,n,r,s,o,a,l)}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static isFrontFacing(e,t,n,r){return ti.subVectors(n,t),Pi.subVectors(e,t),ti.cross(Pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ti.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return Ea===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ea=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;cs.subVectors(r,n),us.subVectors(s,n),Zc.subVectors(e,n);let l=cs.dot(Zc),c=us.dot(Zc);if(l<=0&&c<=0)return t.copy(n);Jc.subVectors(e,r);let u=cs.dot(Jc),h=us.dot(Jc);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(cs,o);Kc.subVectors(e,s);let d=cs.dot(Kc),g=us.dot(Kc);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(us,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return yd.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(yd,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(cs,o).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function $c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=uh(e,1),t=Yt(t,0,1),n=Yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=$c(o,s,e+1/3),this.g=$c(o,s,e),this.b=$c(o,s,e-1/3)}return pt.toWorkingColorSpace(this,r),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=kc(e.r),this.g=kc(e.g),this.b=kc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return pt.fromWorkingColorSpace(cn.copy(this),e),Math.round(Yt(cn.r*255,0,255))*65536+Math.round(Yt(cn.g*255,0,255))*256+Math.round(Yt(cn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(cn.copy(this),t);let n=cn.r,r=cn.g,s=cn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=yt){pt.fromWorkingColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,r=cn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Ra);let n=Po(Qi.h,Ra.h,t),r=Po(Qi.s,Ra.s,t),s=Po(Qi.l,Ra.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new He;He.NAMES=Ip;var Og=0,Sn=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Es,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=xu,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gu&&(n.blendSrc=this.blendSrc),this.blendDst!==xu&&(n.blendDst=this.blendDst),this.blendEquation!==Cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ka&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ad&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mt=class extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new H,Ca=new Le,zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yu&&(e.usage=this.usage),e}};var ll=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var cl=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Fg=0,Hn=new Ze,Qc=new Dt,hs=new H,In=new Wn,Mo=new Wn,en=new H,_t=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lp(e)?cl:ll)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new lt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ke(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];In.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(In.min,Mo.min),In.expandByPoint(en),en.addVectors(In.max,Mo.max),In.expandByPoint(en)):(In.expandByPoint(Mo.min),In.expandByPoint(Mo.max))}In.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)en.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(en));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)en.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(e,c),en.add(hs)),r=Math.max(r,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let y=0;y<a;y++)c[y]=new H,u[y]=new H;let h=new H,f=new H,d=new H,g=new Le,x=new Le,m=new Le,p=new H,M=new H;function v(y,I,F){h.fromArray(r,y*3),f.fromArray(r,I*3),d.fromArray(r,F*3),g.fromArray(o,y*2),x.fromArray(o,I*2),m.fromArray(o,F*2),f.sub(h),d.sub(h),x.sub(g),m.sub(g);let B=1/(x.x*m.y-m.x*x.y);isFinite(B)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-x.y).multiplyScalar(B),M.copy(d).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(B),c[y].add(p),c[I].add(p),c[F].add(p),u[y].add(M),u[I].add(M),u[F].add(M))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let y=0,I=b.length;y<I;++y){let F=b[y],B=F.start,D=F.count;for(let O=B,U=B+D;O<U;O+=3)v(n[O+0],n[O+1],n[O+2])}let A=new H,w=new H,C=new H,S=new H;function _(y){C.fromArray(s,y*3),S.copy(C);let I=c[y];A.copy(I),A.sub(C.multiplyScalar(C.dot(I))).normalize(),w.crossVectors(S,I);let B=w.dot(u[y])<0?-1:1;l[y*4]=A.x,l[y*4+1]=A.y,l[y*4+2]=A.z,l[y*4+3]=B}for(let y=0,I=b.length;y<I;++y){let F=b[y],B=F.start,D=F.count;for(let O=B,U=B+D;O<U;O+=3)_(n[O+0]),_(n[O+1]),_(n[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new zt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Md=new Ze,wr=new Fr,Pa=new Dn,bd=new H,fs=new H,ds=new H,ps=new H,eu=new H,La=new H,Ia=new Le,Da=new Le,Na=new Le,Sd=new H,Td=new H,Ad=new H,Ua=new H,Oa=new H,ct=class extends Dt{constructor(e=new _t,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){La.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(eu.fromBufferAttribute(h,e),o?La.addScaledVector(eu,u):La.addScaledVector(eu.sub(t),u))}t.add(La)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),wr.copy(e.ray).recast(e.near),!(Pa.containsPoint(wr.origin)===!1&&(wr.intersectSphere(Pa,bd)===null||wr.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(Md.copy(s).invert(),wr.copy(e.ray).applyMatrix4(Md),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,A=v;b<A;b+=3){let w=a.getX(b),C=a.getX(b+1),S=a.getX(b+2);r=Fa(this,p,e,n,c,u,h,w,C,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);r=Fa(this,o,e,n,c,u,h,M,v,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,A=v;b<A;b+=3){let w=b,C=b+1,S=b+2;r=Fa(this,p,e,n,c,u,h,w,C,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,v=m+1,b=m+2;r=Fa(this,o,e,n,c,u,h,M,v,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function zg(i,e,t,n,r,s,o,a){let l;if(e.side===un?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===di,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oa);return c<t.near||c>t.far?null:{distance:c,point:Oa.clone(),object:i}}function Fa(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,fs),i.getVertexPosition(l,ds),i.getVertexPosition(c,ps);let u=zg(i,e,t,n,fs,ds,ps,Ua);if(u){r&&(Ia.fromBufferAttribute(r,a),Da.fromBufferAttribute(r,l),Na.fromBufferAttribute(r,c),u.uv=Lr.getInterpolation(Ua,fs,ds,ps,Ia,Da,Na,new Le)),s&&(Ia.fromBufferAttribute(s,a),Da.fromBufferAttribute(s,l),Na.fromBufferAttribute(s,c),u.uv1=Lr.getInterpolation(Ua,fs,ds,ps,Ia,Da,Na,new Le),u.uv2=u.uv1),o&&(Sd.fromBufferAttribute(o,a),Td.fromBufferAttribute(o,l),Ad.fromBufferAttribute(o,c),u.normal=Lr.getInterpolation(Ua,fs,ds,ps,Sd,Td,Ad,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new H,materialIndex:0};Lr.getNormal(fs,ds,ps,h.normal),u.face=h}return u}var Xt=class i extends _t{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function g(x,m,p,M,v,b,A,w,C,S,_){let y=b/C,I=A/S,F=b/2,B=A/2,D=w/2,O=C+1,U=S+1,P=0,z=0,V=new H;for(let W=0;W<U;W++){let k=W*I-B;for(let $=0;$<O;$++){let G=$*y-F;V[x]=G*M,V[m]=k*v,V[p]=D,c.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[p]=w>0?1:-1,u.push(V.x,V.y,V.z),h.push($/C),h.push(1-W/S),P+=1}}for(let W=0;W<S;W++)for(let k=0;k<C;k++){let $=f+k+O*W,G=f+k+O*(W+1),X=f+(k+1)+O*(W+1),K=f+(k+1)+O*W;l.push($,G,K),l.push(G,X,K),z+=6}a.addGroup(d,z,_),d+=z,f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Us(i[t]);for(let r in n)e[r]=n[r]}return e}function Bg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dp(i){return i.getRenderTarget()===null?i.outputColorSpace:pt.workingColorSpace}var kg={clone:Us,merge:mn},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=Bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ul=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vt=class extends ul{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ms=-90,gs=1,Au=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt(ms,gs,e,t);r.layers=this.layers,this.add(r);let s=new Vt(ms,gs,e,t);s.layers=this.layers,this.add(s);let o=new Vt(ms,gs,e,t);o.layers=this.layers,this.add(o);let a=new Vt(ms,gs,e,t);a.layers=this.layers,this.add(a);let l=new Vt(ms,gs,e,t);l.layers=this.layers,this.add(l);let c=new Vt(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===il)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hl=class extends rn{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ps,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wu=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Lo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Nr?yt:Gn),this.texture=new hl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xt(5,5,5),s=new Nn({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:nr});s.uniforms.tEquirect.value=t;let o=new ct(r,s),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=nn),new Au(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},tu=new H,Gg=new H,Wg=new lt,ni=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=tu.subVectors(n,t).cross(Gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wg.getNormalMatrix(e),r=this.coplanarPoint(tu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Er=new Dn,za=new H,Bo=class{constructor(e=new ni,t=new ni,n=new ni,r=new ni,s=new ni,o=new ni){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ui){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],x=r[10],m=r[11],p=r[12],M=r[13],v=r[14],b=r[15];if(n[0].setComponents(l-s,f-c,m-d,b-p).normalize(),n[1].setComponents(l+s,f+c,m+d,b+p).normalize(),n[2].setComponents(l+o,f+u,m+g,b+M).normalize(),n[3].setComponents(l-o,f-u,m-g,b-M).normalize(),n[4].setComponents(l-a,f-h,m-x,b-v).normalize(),t===Ui)n[5].setComponents(l+a,f+h,m+x,b+v).normalize();else if(t===il)n[5].setComponents(a,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){return Er.center.set(0,0,0),Er.radius=.7071067811865476,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(za.x=r.normal.x>0?e.max.x:e.min.x,za.y=r.normal.y>0?e.max.y:e.min.y,za.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Np(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Xg(i,e){let t=e.isWebGL2,n=new WeakMap;function r(c,u){let h=c.array,f=c.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,h,f),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function s(c,u,h){let f=u.array,d=u._updateRange,g=u.updateRanges;if(i.bindBuffer(h,c),d.count===-1&&g.length===0&&i.bufferSubData(h,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);if(h===void 0)n.set(c,r(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}var Zt=class i extends _t{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let M=p*f-o;for(let v=0;v<c;v++){let b=v*h-s;g.push(b,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let v=M+c*p,b=M+c*(p+1),A=M+1+c*(p+1),w=M+1+c*p;d.push(v,b,w),d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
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
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,m1=`#define PI 3.141592653589793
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
} // validated`,g1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b1="gl_FragColor = linearToOutputTexel( gl_FragColor );",S1=`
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
}`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D1=`#ifdef USE_GRADIENTMAP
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
}`,N1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,U1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z1=`uniform bool receiveShadow;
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
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,k1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W1=`PhysicalMaterial material;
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
#endif`,X1=`struct PhysicalMaterial {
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
}`,q1=`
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ox=`#ifdef USE_MORPHNORMALS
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
#endif`,ax=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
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
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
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
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Px=`float getShadowMask() {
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
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ix=`#ifdef USE_SKINNING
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
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,$x=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,e_=`#define DISTANCE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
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
}`,r_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#define LAMBERT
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define MATCAP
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
}`,u_=`#define MATCAP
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
}`,h_=`#define NORMAL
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
}`,f_=`#define NORMAL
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
}`,d_=`#define PHONG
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
}`,p_=`#define PHONG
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
}`,m_=`#define STANDARD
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
}`,g_=`#define STANDARD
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
}`,x_=`#define TOON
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
}`,__=`#define TOON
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
}`,v_=`uniform float size;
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,b_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,T_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:qg,alphahash_pars_fragment:Yg,alphamap_fragment:jg,alphamap_pars_fragment:Zg,alphatest_fragment:Jg,alphatest_pars_fragment:Kg,aomap_fragment:$g,aomap_pars_fragment:Qg,batching_pars_vertex:e1,batching_vertex:t1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:r1,iridescence_fragment:s1,bumpmap_pars_fragment:o1,clipping_planes_fragment:a1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:u1,color_fragment:h1,color_pars_fragment:f1,color_pars_vertex:d1,color_vertex:p1,common:m1,cube_uv_reflection_fragment:g1,defaultnormal_vertex:x1,displacementmap_pars_vertex:_1,displacementmap_vertex:v1,emissivemap_fragment:y1,emissivemap_pars_fragment:M1,colorspace_fragment:b1,colorspace_pars_fragment:S1,envmap_fragment:T1,envmap_common_pars_fragment:A1,envmap_pars_fragment:w1,envmap_pars_vertex:E1,envmap_physical_pars_fragment:B1,envmap_vertex:R1,fog_vertex:C1,fog_pars_vertex:P1,fog_fragment:L1,fog_pars_fragment:I1,gradientmap_pars_fragment:D1,lightmap_fragment:N1,lightmap_pars_fragment:U1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:F1,lights_pars_begin:z1,lights_toon_fragment:k1,lights_toon_pars_fragment:V1,lights_phong_fragment:H1,lights_phong_pars_fragment:G1,lights_physical_fragment:W1,lights_physical_pars_fragment:X1,lights_fragment_begin:q1,lights_fragment_maps:Y1,lights_fragment_end:j1,logdepthbuf_fragment:Z1,logdepthbuf_pars_fragment:J1,logdepthbuf_pars_vertex:K1,logdepthbuf_vertex:$1,map_fragment:Q1,map_pars_fragment:ex,map_particle_fragment:tx,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:rx,morphcolor_vertex:sx,morphnormal_vertex:ox,morphtarget_pars_vertex:ax,morphtarget_vertex:lx,normal_fragment_begin:cx,normal_fragment_maps:ux,normal_pars_fragment:hx,normal_pars_vertex:fx,normal_vertex:dx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:_x,opaque_fragment:vx,packing:yx,premultiplied_alpha_fragment:Mx,project_vertex:bx,dithering_fragment:Sx,dithering_pars_fragment:Tx,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:wx,shadowmap_pars_fragment:Ex,shadowmap_pars_vertex:Rx,shadowmap_vertex:Cx,shadowmask_pars_fragment:Px,skinbase_vertex:Lx,skinning_pars_vertex:Ix,skinning_vertex:Dx,skinnormal_vertex:Nx,specularmap_fragment:Ux,specularmap_pars_fragment:Ox,tonemapping_fragment:Fx,tonemapping_pars_fragment:zx,transmission_fragment:Bx,transmission_pars_fragment:kx,uv_pars_fragment:Vx,uv_pars_vertex:Hx,uv_vertex:Gx,worldpos_vertex:Wx,background_vert:Xx,background_frag:qx,backgroundCube_vert:Yx,backgroundCube_frag:jx,cube_vert:Zx,cube_frag:Jx,depth_vert:Kx,depth_frag:$x,distanceRGBA_vert:Qx,distanceRGBA_frag:e_,equirect_vert:t_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:r_,meshbasic_vert:s_,meshbasic_frag:o_,meshlambert_vert:a_,meshlambert_frag:l_,meshmatcap_vert:c_,meshmatcap_frag:u_,meshnormal_vert:h_,meshnormal_frag:f_,meshphong_vert:d_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:g_,meshtoon_vert:x_,meshtoon_frag:__,points_vert:v_,points_frag:y_,shadow_vert:M_,shadow_frag:b_,sprite_vert:S_,sprite_frag:T_},Pe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},hi={basic:{uniforms:mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:mn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:mn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:mn([Pe.points,Pe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:mn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:mn([Pe.common,Pe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:mn([Pe.sprite,Pe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:mn([Pe.common,Pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:mn([Pe.lights,Pe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};hi.physical={uniforms:mn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Ba={r:0,b:0,g:0};function A_(i,e,t,n,r,s,o){let a=new He(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(m,p){let M=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Hl)?(u===void 0&&(u=new ct(new Xt(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Us(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=pt.getTransfer(v.colorSpace)!==Rt,(h!==v||f!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ct(new Zt(2,2),new Nn({name:"BackgroundMaterial",uniforms:Us(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=pt.getTransfer(v.colorSpace)!==Rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(Ba,Dp(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function w_(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=m(null),c=l,u=!1;function h(D,O,U,P,z){let V=!1;if(o){let W=x(P,U,O);c!==W&&(c=W,d(c.object)),V=p(D,P,U,z),V&&M(D,P,U,z)}else{let W=O.wireframe===!0;(c.geometry!==P.id||c.program!==U.id||c.wireframe!==W)&&(c.geometry=P.id,c.program=U.id,c.wireframe=W,V=!0)}z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||u)&&(u=!1,S(D,O,U,P),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function f(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function d(D){return n.isWebGL2?i.bindVertexArray(D):s.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?i.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function x(D,O,U){let P=U.wireframe===!0,z=a[D.id];z===void 0&&(z={},a[D.id]=z);let V=z[O.id];V===void 0&&(V={},z[O.id]=V);let W=V[P];return W===void 0&&(W=m(f()),V[P]=W),W}function m(D){let O=[],U=[],P=[];for(let z=0;z<r;z++)O[z]=0,U[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:P,object:D,attributes:{},index:null}}function p(D,O,U,P){let z=c.attributes,V=O.attributes,W=0,k=U.getAttributes();for(let $ in k)if(k[$].location>=0){let X=z[$],K=V[$];if(K===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),X===void 0||X.attribute!==K||K&&X.data!==K.data)return!0;W++}return c.attributesNum!==W||c.index!==P}function M(D,O,U,P){let z={},V=O.attributes,W=0,k=U.getAttributes();for(let $ in k)if(k[$].location>=0){let X=V[$];X===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(X=D.instanceColor));let K={};K.attribute=X,X&&X.data&&(K.data=X.data),z[$]=K,W++}c.attributes=z,c.attributesNum=W,c.index=P}function v(){let D=c.newAttributes;for(let O=0,U=D.length;O<U;O++)D[O]=0}function b(D){A(D,0)}function A(D,O){let U=c.newAttributes,P=c.enabledAttributes,z=c.attributeDivisors;U[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),z[D]!==O&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,O),z[D]=O)}function w(){let D=c.newAttributes,O=c.enabledAttributes;for(let U=0,P=O.length;U<P;U++)O[U]!==D[U]&&(i.disableVertexAttribArray(U),O[U]=0)}function C(D,O,U,P,z,V,W){W===!0?i.vertexAttribIPointer(D,O,U,z,V):i.vertexAttribPointer(D,O,U,P,z,V)}function S(D,O,U,P){if(n.isWebGL2===!1&&(D.isInstancedMesh||P.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let z=P.attributes,V=U.getAttributes(),W=O.defaultAttributeValues;for(let k in V){let $=V[k];if($.location>=0){let G=z[k];if(G===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(G=D.instanceColor)),G!==void 0){let X=G.normalized,K=G.itemSize,se=t.get(G);if(se===void 0)continue;let re=se.buffer,ue=se.type,fe=se.bytesPerElement,Ae=n.isWebGL2===!0&&(ue===i.INT||ue===i.UNSIGNED_INT||G.gpuType===vp);if(G.isInterleavedBufferAttribute){let ke=G.data,ee=ke.stride,Me=G.offset;if(ke.isInstancedInterleavedBuffer){for(let de=0;de<$.locationSize;de++)A($.location+de,ke.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let de=0;de<$.locationSize;de++)b($.location+de);i.bindBuffer(i.ARRAY_BUFFER,re);for(let de=0;de<$.locationSize;de++)C($.location+de,K/$.locationSize,ue,X,ee*fe,(Me+K/$.locationSize*de)*fe,Ae)}else{if(G.isInstancedBufferAttribute){for(let ke=0;ke<$.locationSize;ke++)A($.location+ke,G.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ke=0;ke<$.locationSize;ke++)b($.location+ke);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ke=0;ke<$.locationSize;ke++)C($.location+ke,K/$.locationSize,ue,X,K*fe,K/$.locationSize*ke*fe,Ae)}}else if(W!==void 0){let X=W[k];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv($.location,X);break;case 3:i.vertexAttrib3fv($.location,X);break;case 4:i.vertexAttrib4fv($.location,X);break;default:i.vertexAttrib1fv($.location,X)}}}}w()}function _(){F();for(let D in a){let O=a[D];for(let U in O){let P=O[U];for(let z in P)g(P[z].object),delete P[z];delete O[U]}delete a[D]}}function y(D){if(a[D.id]===void 0)return;let O=a[D.id];for(let U in O){let P=O[U];for(let z in P)g(P[z].object),delete P[z];delete O[U]}delete a[D.id]}function I(D){for(let O in a){let U=a[O];if(U[D.id]===void 0)continue;let P=U[D.id];for(let z in P)g(P[z].object),delete P[z];delete U[D.id]}}function F(){B(),u=!0,c!==l&&(c=l,d(c.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:F,resetDefaultState:B,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:b,disableUnusedAttributes:w}}function E_(i,e,t,n){let r=n.isWebGL2,s;function o(u){s=u}function a(u,h){i.drawArrays(s,u,h),t.update(h,s,1)}function l(u,h,f){if(f===0)return;let d,g;if(r)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](s,u,h,f),t.update(h,s,f)}function c(u,h,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(u[g],h[g]);else{d.multiDrawArraysWEBGL(s,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x];t.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function R_(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,b=o||e.has("OES_texture_float"),A=v&&b,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:M,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:A,maxSamples:w}}function C_(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ni,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let M=s?0:n,v=M*4,b=p.clippingState||null;l.value=b,b=u(g,f,v,d);for(let A=0;A!==v;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,b=d;v!==x;++v,b+=4)o.copy(h[v]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function P_(i){let e=new WeakMap;function t(o,a){return a===_u?o.mapping=Ps:a===vu&&(o.mapping=Ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_u||a===vu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wu(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var or=class extends ul{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},As=4,wd=[.125,.215,.35,.446,.526,.582],Pr=20,nu=new or,Ed=new He,iu=null,ru=0,su=0,Rr=(1+Math.sqrt(5))/2,xs=1/Rr,Rd=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,Rr,xs),new H(0,Rr,-xs),new H(xs,0,Rr),new H(-xs,0,Rr),new H(Rr,xs,0),new H(-Rr,xs,0)],fl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){iu=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(iu,ru,su),e.scissorTest=!1,ka(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),iu=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Oo,format:bn,colorSpace:jt,depthBuffer:!1},r=Cd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L_(s)),this._blurMaterial=I_(s,e,t)}return r}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,nu)}_sceneToCubeUV(e,t,n,r){let a=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Ed),u.toneMapping=ir,u.autoClear=!1;let d=new Mt({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new ct(new Xt,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(Ed),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;ka(r,M*v,p>2?v:0,v,v),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ps||e.mapping===Ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ka(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,nu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Rd[(r-1)%Rd.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ct(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Pr-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):Pr;m>Pr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pr}`);let p=[],M=0;for(let C=0;C<Pr;++C){let S=C/x,_=Math.exp(-S*S/2);p.push(_),C===0?M+=_:C<m&&(M+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let b=this._sizeLods[r],A=3*b*(r>v-As?r-v+As:0),w=4*(this._cubeSize-b);ka(t,A,w,3*b,2*b),l.setRenderTarget(t),l.render(h,nu)}};function L_(i){let e=[],t=[],n=[],r=i,s=i-As+1+wd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-As?l=wd[o-i+As-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),v=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,S=w>2?0:-1,_=[C,S,0,C+2/3,S,0,C+2/3,S+1,0,C,S,0,C+2/3,S+1,0,C,S+1,0];M.set(_,x*g*w),v.set(f,m*g*w);let y=[w,w,w,w,w,w];b.set(y,p*g*w)}let A=new _t;A.setAttribute("position",new zt(M,x)),A.setAttribute("uv",new zt(v,m)),A.setAttribute("faceIndex",new zt(b,p)),e.push(A),r>As&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cd(i,e,t){let n=new si(i,e,t);return n.texture.mapping=Hl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ka(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function I_(i,e,t){let n=new Float32Array(Pr),r=new H(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:hh(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Pd(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Ld(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function D_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_u||l===vu,u=l===Ps||l===Ls;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new fl(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&r(h)){t===null&&(t=new fl(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",s),f.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function N_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function U_(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let v=0,b=M.length;v<b;v+=3){let A=M[v+0],w=M[v+1],C=M[v+2];f.push(A,w,w,C,C,A)}}else if(g!==void 0){let M=g.array;x=g.version;for(let v=0,b=M.length/3-1;v<b;v+=3){let A=v+0,w=v+1,C=v+2;f.push(A,w,w,C,C,A)}}else return;let m=new(Lp(f)?cl:ll)(f,1);m.version=x;let p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function O_(i,e,t,n){let r=n.isWebGL2,s;function o(d){s=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function u(d,g){i.drawElements(s,g,a,d*l),t.update(g,s,1)}function h(d,g,x){if(x===0)return;let m,p;if(r)m=i,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](s,g,a,d*l,x),t.update(g,s,x)}function f(d,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(d[p]/l,g[p]);else{m.multiDrawElementsWEBGL(s,g,0,a,d,0,x);let p=0;for(let M=0;M<x;M++)p+=g[M];t.update(p,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function F_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function z_(i,e){return i[0]-e[0]}function B_(i,e){return Math.abs(e[1])-Math.abs(i[1])}function k_(i,e,t){let n={},r=new Float32Array(8),s=new WeakMap,o=new Tt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=d!==void 0?d.length:0,x=s.get(u);if(x===void 0||x.count!==g){let D=function(){F.dispose(),s.delete(u),u.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let M=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,A=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],C=u.morphAttributes.color||[],S=0;M===!0&&(S=1),v===!0&&(S=2),b===!0&&(S=3);let _=u.attributes.position.count*S,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let I=new Float32Array(_*y*4*g),F=new al(I,_,y,g);F.type=Ni,F.needsUpdate=!0;let B=S*4;for(let O=0;O<g;O++){let U=A[O],P=w[O],z=C[O],V=_*y*4*O;for(let W=0;W<U.count;W++){let k=W*B;M===!0&&(o.fromBufferAttribute(U,W),I[V+k+0]=o.x,I[V+k+1]=o.y,I[V+k+2]=o.z,I[V+k+3]=0),v===!0&&(o.fromBufferAttribute(P,W),I[V+k+4]=o.x,I[V+k+5]=o.y,I[V+k+6]=o.z,I[V+k+7]=0),b===!0&&(o.fromBufferAttribute(z,W),I[V+k+8]=o.x,I[V+k+9]=o.y,I[V+k+10]=o.z,I[V+k+11]=z.itemSize===4?o.w:1)}}x={count:g,texture:F,size:new Le(_,y)},s.set(u,x),u.addEventListener("dispose",D)}let m=0;for(let M=0;M<f.length;M++)m+=f[M];let p=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",f),h.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[u.id];if(g===void 0||g.length!==d){g=[];for(let v=0;v<d;v++)g[v]=[v,0];n[u.id]=g}for(let v=0;v<d;v++){let b=g[v];b[0]=v,b[1]=f[v]}g.sort(B_);for(let v=0;v<8;v++)v<d&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(z_);let x=u.morphAttributes.position,m=u.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let b=a[v],A=b[0],w=b[1];A!==Number.MAX_SAFE_INTEGER&&w?(x&&u.getAttribute("morphTarget"+v)!==x[A]&&u.setAttribute("morphTarget"+v,x[A]),m&&u.getAttribute("morphNormal"+v)!==m[A]&&u.setAttribute("morphNormal"+v,m[A]),r[v]=w,p+=w):(x&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),m&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),r[v]=0)}let M=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",M),h.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function V_(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var dl=class extends rn{constructor(e,t,n,r,s,o,a,l,c,u){if(u=u!==void 0?u:Dr,u!==Dr&&u!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Dr&&(n=er),n===void 0&&u===Is&&(n=Ir),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:qt,this.minFilter=l!==void 0?l:qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Up=new rn,Op=new dl(1,1);Op.compareFunction=Cp;var Fp=new al,zp=new Tu,Bp=new hl,Id=[],Dd=[],Nd=new Float32Array(16),Ud=new Float32Array(9),Od=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Id[r];if(s===void 0&&(s=new Float32Array(r),Id[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xl(i,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function H_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;Od.set(n),i.uniformMatrix2fv(this.addr,!1,Od),Kt(t,n)}}function Y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),Kt(t,n)}}function j_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),Kt(t,n)}}function Z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function iv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?Op:Up;t.setTexture2D(e||s,r)}function rv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||zp,r)}function sv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Bp,r)}function ov(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Fp,r)}function av(i){switch(i){case 5126:return H_;case 35664:return G_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return Y_;case 35676:return j_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return K_;case 35669:case 35673:return $_;case 5125:return Q_;case 36294:return ev;case 36295:return tv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return ov}}function lv(i,e){i.uniform1fv(this.addr,e)}function cv(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function uv(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function hv(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function fv(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dv(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pv(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mv(i,e){i.uniform1iv(this.addr,e)}function gv(i,e){i.uniform2iv(this.addr,e)}function xv(i,e){i.uniform3iv(this.addr,e)}function _v(i,e){i.uniform4iv(this.addr,e)}function vv(i,e){i.uniform1uiv(this.addr,e)}function yv(i,e){i.uniform2uiv(this.addr,e)}function Mv(i,e){i.uniform3uiv(this.addr,e)}function bv(i,e){i.uniform4uiv(this.addr,e)}function Sv(i,e,t){let n=this.cache,r=e.length,s=Xl(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Up,s[o])}function Tv(i,e,t){let n=this.cache,r=e.length,s=Xl(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||zp,s[o])}function Av(i,e,t){let n=this.cache,r=e.length,s=Xl(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Bp,s[o])}function wv(i,e,t){let n=this.cache,r=e.length,s=Xl(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Fp,s[o])}function Ev(i){switch(i){case 5126:return lv;case 35664:return cv;case 35665:return uv;case 35666:return hv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return _v;case 5125:return vv;case 36294:return yv;case 36295:return Mv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return wv}}var Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=av(t.type)}},Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ev(t.type)}},Cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Fd(i,e){i.seq.push(e),i.map[e.id]=e}function Rv(i,e,t){let n=i.name,r=n.length;for(ou.lastIndex=0;;){let s=ou.exec(n),o=ou.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Fd(t,c===void 0?new Eu(a,i,e):new Ru(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Cu(a),Fd(t,h)),t=h}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Rv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function zd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cv=37297,Pv=0;function Lv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Iv(i){let e=pt.getPrimaries(pt.workingColorSpace),t=pt.getPrimaries(i),n;switch(e===t?n="":e===nl&&t===tl?n="LinearDisplayP3ToLinearSRGB":e===tl&&t===nl&&(n="LinearSRGBToLinearDisplayP3"),i){case jt:case Wl:return[n,"LinearTransferOETF"];case yt:case ch:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Bd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Lv(i.getShaderSource(e),o)}else return r}function Dv(i,e){let t=Iv(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Nv(i,e){let t;switch(e){case U0:t="Linear";break;case O0:t="Reinhard";break;case F0:t="OptimizedCineon";break;case z0:t="ACESFilmic";break;case k0:t="AgX";break;case B0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Uv(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ws).join(`
`)}function Ov(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ws).join(`
`)}function Fv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ws(i){return i!==""}function kd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(i){return i.replace(Bv,Vv)}var kv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Vv(i,e){let t=st[e];if(t===void 0){let n=kv.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pu(t)}var Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(Hv,Gv)}function Gv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gd(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===sh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function Xv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Ls:e="ENVMAP_TYPE_CUBE";break;case Hl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ls&&(e="ENVMAP_MODE_REFRACTION"),e}function Yv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xp:e="ENVMAP_BLENDING_MULTIPLY";break;case D0:e="ENVMAP_BLENDING_MIX";break;case N0:e="ENVMAP_BLENDING_ADD";break}return e}function jv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Zv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Wv(t),c=Xv(t),u=qv(t),h=Yv(t),f=jv(t),d=t.isWebGL2?"":Uv(t),g=Ov(t),x=Fv(s),m=r.createProgram(),p,M,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ws).join(`
`),p.length>0&&(p+=`
`),M=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ws).join(`
`),M.length>0&&(M+=`
`)):(p=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),M=[d,Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?st.tonemapping_pars_fragment:"",t.toneMapping!==ir?Nv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Dv("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),o=Pu(o),o=kd(o,t),o=Vd(o,t),a=Pu(a),a=kd(a,t),a=Vd(a,t),o=Hd(o),a=Hd(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let b=v+p+o,A=v+M+a,w=zd(r,r.VERTEX_SHADER,b),C=zd(r,r.FRAGMENT_SHADER,A);r.attachShader(m,w),r.attachShader(m,C),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function S(F){if(i.debug.checkShaderErrors){let B=r.getProgramInfoLog(m).trim(),D=r.getShaderInfoLog(w).trim(),O=r.getShaderInfoLog(C).trim(),U=!0,P=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,w,C);else{let z=Bd(r,w,"vertex"),V=Bd(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+z+`
`+V)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(D===""||O==="")&&(P=!1);P&&(F.diagnostics={runnable:U,programLog:B,vertexShader:{log:D,prefix:p},fragmentShader:{log:O,prefix:M}})}r.deleteShader(w),r.deleteShader(C),_=new Cs(r,m),y=zv(r,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(m,Cv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=C,this}var Jv=0,Lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Iu(e),t.set(e,n)),n}},Iu=class{constructor(e){this.id=Jv++,this.code=e,this.usedTimes=0}};function Kv(i,e,t,n,r,s,o){let a=new zo,l=new Lu,c=[],u=r.isWebGL2,h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function m(_,y,I,F,B){let D=F.fog,O=B.geometry,U=_.isMeshStandardMaterial?F.environment:null,P=(_.isMeshStandardMaterial?t:e).get(_.envMap||U),z=P&&P.mapping===Hl?P.image.height:null,V=g[_.type];_.precision!==null&&(d=r.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let W=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,k=W!==void 0?W.length:0,$=0;O.morphAttributes.position!==void 0&&($=1),O.morphAttributes.normal!==void 0&&($=2),O.morphAttributes.color!==void 0&&($=3);let G,X,K,se;if(V){let Ie=hi[V];G=Ie.vertexShader,X=Ie.fragmentShader}else G=_.vertexShader,X=_.fragmentShader,l.update(_),K=l.getVertexShaderID(_),se=l.getFragmentShaderID(_);let re=i.getRenderTarget(),ue=B.isInstancedMesh===!0,fe=B.isBatchedMesh===!0,Ae=!!_.map,ke=!!_.matcap,ee=!!P,Me=!!_.aoMap,de=!!_.lightMap,Q=!!_.bumpMap,oe=!!_.normalMap,Se=!!_.displacementMap,_e=!!_.emissiveMap,R=!!_.metalnessMap,E=!!_.roughnessMap,te=_.anisotropy>0,xe=_.clearcoat>0,ge=_.iridescence>0,ve=_.sheen>0,Ne=_.transmission>0,Ce=te&&!!_.anisotropyMap,Ue=xe&&!!_.clearcoatMap,ze=xe&&!!_.clearcoatNormalMap,Ge=xe&&!!_.clearcoatRoughnessMap,be=ge&&!!_.iridescenceMap,$e=ge&&!!_.iridescenceThicknessMap,je=ve&&!!_.sheenColorMap,qe=ve&&!!_.sheenRoughnessMap,Be=!!_.specularMap,Oe=!!_.specularColorMap,tt=!!_.specularIntensityMap,L=Ne&&!!_.transmissionMap,J=Ne&&!!_.thicknessMap,j=!!_.gradientMap,Y=!!_.alphaMap,T=_.alphaTest>0,q=!!_.alphaHash,ne=!!_.extensions,ye=!!O.attributes.uv1,ae=!!O.attributes.uv2,Te=!!O.attributes.uv3,pe=ir;return _.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(pe=i.toneMapping),{isWebGL2:u,shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:G,fragmentShader:X,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:fe,instancing:ue,instancingColor:ue&&B.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:jt,map:Ae,matcap:ke,envMap:ee,envMapMode:ee&&P.mapping,envMapCubeUVHeight:z,aoMap:Me,lightMap:de,bumpMap:Q,normalMap:oe,displacementMap:f&&Se,emissiveMap:_e,normalMapObjectSpace:oe&&_.normalMapType===ng,normalMapTangentSpace:oe&&_.normalMapType===Rp,metalnessMap:R,roughnessMap:E,anisotropy:te,anisotropyMap:Ce,clearcoat:xe,clearcoatMap:Ue,clearcoatNormalMap:ze,clearcoatRoughnessMap:Ge,iridescence:ge,iridescenceMap:be,iridescenceThicknessMap:$e,sheen:ve,sheenColorMap:je,sheenRoughnessMap:qe,specularMap:Be,specularColorMap:Oe,specularIntensityMap:tt,transmission:Ne,transmissionMap:L,thicknessMap:J,gradientMap:j,opaque:_.transparent===!1&&_.blending===Es,alphaMap:Y,alphaTest:T,alphaHash:q,combine:_.combine,mapUv:Ae&&x(_.map.channel),aoMapUv:Me&&x(_.aoMap.channel),lightMapUv:de&&x(_.lightMap.channel),bumpMapUv:Q&&x(_.bumpMap.channel),normalMapUv:oe&&x(_.normalMap.channel),displacementMapUv:Se&&x(_.displacementMap.channel),emissiveMapUv:_e&&x(_.emissiveMap.channel),metalnessMapUv:R&&x(_.metalnessMap.channel),roughnessMapUv:E&&x(_.roughnessMap.channel),anisotropyMapUv:Ce&&x(_.anisotropyMap.channel),clearcoatMapUv:Ue&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ze&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:je&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(_.sheenRoughnessMap.channel),specularMapUv:Be&&x(_.specularMap.channel),specularColorMapUv:Oe&&x(_.specularColorMap.channel),specularIntensityMapUv:tt&&x(_.specularIntensityMap.channel),transmissionMapUv:L&&x(_.transmissionMap.channel),thicknessMapUv:J&&x(_.thicknessMap.channel),alphaMapUv:Y&&x(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(oe||te),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:ye,vertexUv2s:ae,vertexUv3s:Te,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(Ae||Y),fog:!!D,useFog:_.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:$,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===Rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ht,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:ne&&_.extensions.derivatives===!0,extensionFragDepth:ne&&_.extensions.fragDepth===!0,extensionDrawBuffers:ne&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:ne&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ne&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)y.push(I),y.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(M(y,_),v(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function M(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function v(_,y){a.disableAll(),y.isWebGL2&&a.enable(0),y.supportsVertexTextures&&a.enable(1),y.instancing&&a.enable(2),y.instancingColor&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.skinning&&a.enable(4),y.morphTargets&&a.enable(5),y.morphNormals&&a.enable(6),y.morphColors&&a.enable(7),y.premultipliedAlpha&&a.enable(8),y.shadowMapEnabled&&a.enable(9),y.useLegacyLights&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),_.push(a.mask)}function b(_){let y=g[_.type],I;if(y){let F=hi[y];I=kg.clone(F.uniforms)}else I=_.uniforms;return I}function A(_,y){let I;for(let F=0,B=c.length;F<B;F++){let D=c[F];if(D.cacheKey===y){I=D,++I.usedTimes;break}}return I===void 0&&(I=new Zv(i,y,_,s),c.push(I)),I}function w(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),_.destroy()}}function C(_){l.remove(_)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:S}}function $v(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function Qv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||Qv),n.length>1&&n.sort(f||Wd),r.length>1&&r.sort(f||Wd)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function ey(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Xd,i.set(n,[o])):r>=s.length?(o=new Xd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ty(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new He};break;case"SpotLight":t={position:new H,direction:new H,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function ny(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iy=0;function ry(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sy(i,e){let t=new ty,n=ny(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new H);let s=new H,o=new Ze,a=new Ze;function l(u,h){let f=0,d=0,g=0;for(let F=0;F<9;F++)r.probe[F].set(0,0,0);let x=0,m=0,p=0,M=0,v=0,b=0,A=0,w=0,C=0,S=0,_=0;u.sort(ry);let y=h===!0?Math.PI:1;for(let F=0,B=u.length;F<B;F++){let D=u[F],O=D.color,U=D.intensity,P=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=O.r*U*y,d+=O.g*U*y,g+=O.b*U*y;else if(D.isLightProbe){for(let V=0;V<9;V++)r.probe[V].addScaledVector(D.sh.coefficients[V],U);_++}else if(D.isDirectionalLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity*y),D.castShadow){let W=D.shadow,k=n.get(D);k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,r.directionalShadow[x]=k,r.directionalShadowMap[x]=z,r.directionalShadowMatrix[x]=D.shadow.matrix,b++}r.directional[x]=V,x++}else if(D.isSpotLight){let V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(O).multiplyScalar(U*y),V.distance=P,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,r.spot[p]=V;let W=D.shadow;if(D.map&&(r.spotLightMap[C]=D.map,C++,W.updateMatrices(D),D.castShadow&&S++),r.spotLightMatrix[p]=W.matrix,D.castShadow){let k=n.get(D);k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,r.spotShadow[p]=k,r.spotShadowMap[p]=z,w++}p++}else if(D.isRectAreaLight){let V=t.get(D);V.color.copy(O).multiplyScalar(U),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),r.rectArea[M]=V,M++}else if(D.isPointLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity*y),V.distance=D.distance,V.decay=D.decay,D.castShadow){let W=D.shadow,k=n.get(D);k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,r.pointShadow[m]=k,r.pointShadowMap[m]=z,r.pointShadowMatrix[m]=D.shadow.matrix,A++}r.point[m]=V,m++}else if(D.isHemisphereLight){let V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(U*y),V.groundColor.copy(D.groundColor).multiplyScalar(U*y),r.hemi[v]=V,v++}}M>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=d,r.ambient[2]=g;let I=r.hash;(I.directionalLength!==x||I.pointLength!==m||I.spotLength!==p||I.rectAreaLength!==M||I.hemiLength!==v||I.numDirectionalShadows!==b||I.numPointShadows!==A||I.numSpotShadows!==w||I.numSpotMaps!==C||I.numLightProbes!==_)&&(r.directional.length=x,r.spot.length=p,r.rectArea.length=M,r.point.length=m,r.hemi.length=v,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=A,r.pointShadowMap.length=A,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=A,r.spotLightMatrix.length=w+C-S,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=S,r.numLightProbes=_,I.directionalLength=x,I.pointLength=m,I.spotLength=p,I.rectAreaLength=M,I.hemiLength=v,I.numDirectionalShadows=b,I.numPointShadows=A,I.numSpotShadows=w,I.numSpotMaps=C,I.numLightProbes=_,r.version=iy++)}function c(u,h){let f=0,d=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let M=0,v=u.length;M<v;M++){let b=u[M];if(b.isDirectionalLight){let A=r.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),f++}else if(b.isSpotLight){let A=r.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let A=r.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=r.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let A=r.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:r}}function qd(i,e){let t=new sy(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(h){n.push(h)}function a(h){r.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function oy(i,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),l;return a===void 0?(l=new qd(i,e),t.set(s,[l])):o>=a.length?(l=new qd(i,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:n,dispose:r}}var Du=class extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nu=class extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`;function cy(i,e,t){let n=new Bo,r=new Le,s=new Le,o=new Tt,a=new Du({depthPacking:tg}),l=new Nu,c={},u=t.maxTextureSize,h={[di]:un,[un]:di,[Ht]:Ht},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:ay,fragmentShader:ly}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gp;let p=this.type;this.render=function(w,C,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(nr),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=p!==Di&&this.type===Di,D=p===Di&&this.type!==Di;for(let O=0,U=w.length;O<U;O++){let P=w[O],z=P.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let V=z.getFrameExtents();if(r.multiply(V),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,z.mapSize.y=s.y)),z.map===null||B===!0||D===!0){let k=this.type!==Di?{minFilter:qt,magFilter:qt}:{};z.map!==null&&z.map.dispose(),z.map=new si(r.x,r.y,k),z.map.texture.name=P.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let W=z.getViewportCount();for(let k=0;k<W;k++){let $=z.getViewport(k);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),F.viewport(o),z.updateMatrices(P,k),n=z.getFrustum(),b(C,S,z.camera,P,this.type)}z.isPointLightShadow!==!0&&this.type===Di&&M(z,S),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,y,I)};function M(w,C){let S=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new si(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,S,d,x,null)}function v(w,C,S,_){let y=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=S.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let F=y.uuid,B=C.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let O=D[B];O===void 0&&(O=y.clone(),D[B]=O,C.addEventListener("dispose",A)),y=O}if(y.visible=C.visible,y.wireframe=C.wireframe,_===Di?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:h[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=i.properties.get(y);F.light=S}return y}function b(w,C,S,_,y){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Di)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let B=e.update(w),D=w.material;if(Array.isArray(D)){let O=B.groups;for(let U=0,P=O.length;U<P;U++){let z=O[U],V=D[z.materialIndex];if(V&&V.visible){let W=v(w,V,_,y);w.onBeforeShadow(i,w,C,S,B,W,z),i.renderBufferDirect(S,null,B,W,w,z),w.onAfterShadow(i,w,C,S,B,W,z)}}}else if(D.visible){let O=v(w,D,_,y);w.onBeforeShadow(i,w,C,S,B,O,null),i.renderBufferDirect(S,null,B,O,w,null),w.onAfterShadow(i,w,C,S,B,O,null)}}let F=w.children;for(let B=0,D=F.length;B<D;B++)b(F[B],C,S,_,y)}function A(w){w.target.removeEventListener("dispose",A);for(let S in c){let _=c[S],y=w.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}function uy(i,e,t){let n=t.isWebGL2;function r(){let T=!1,q=new Tt,ne=null,ye=new Tt(0,0,0,0);return{setMask:function(ae){ne!==ae&&!T&&(i.colorMask(ae,ae,ae,ae),ne=ae)},setLocked:function(ae){T=ae},setClear:function(ae,Te,pe,me,Ie){Ie===!0&&(ae*=me,Te*=me,pe*=me),q.set(ae,Te,pe,me),ye.equals(q)===!1&&(i.clearColor(ae,Te,pe,me),ye.copy(q))},reset:function(){T=!1,ne=null,ye.set(-1,0,0,0)}}}function s(){let T=!1,q=null,ne=null,ye=null;return{setTest:function(ae){ae?fe(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(ae){q!==ae&&!T&&(i.depthMask(ae),q=ae)},setFunc:function(ae){if(ne!==ae){switch(ae){case w0:i.depthFunc(i.NEVER);break;case E0:i.depthFunc(i.ALWAYS);break;case R0:i.depthFunc(i.LESS);break;case Ka:i.depthFunc(i.LEQUAL);break;case C0:i.depthFunc(i.EQUAL);break;case P0:i.depthFunc(i.GEQUAL);break;case L0:i.depthFunc(i.GREATER);break;case I0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ae}},setLocked:function(ae){T=ae},setClear:function(ae){ye!==ae&&(i.clearDepth(ae),ye=ae)},reset:function(){T=!1,q=null,ne=null,ye=null}}}function o(){let T=!1,q=null,ne=null,ye=null,ae=null,Te=null,pe=null,me=null,Ie=null;return{setTest:function(Ee){T||(Ee?fe(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(Ee){q!==Ee&&!T&&(i.stencilMask(Ee),q=Ee)},setFunc:function(Ee,De,Ye){(ne!==Ee||ye!==De||ae!==Ye)&&(i.stencilFunc(Ee,De,Ye),ne=Ee,ye=De,ae=Ye)},setOp:function(Ee,De,Ye){(Te!==Ee||pe!==De||me!==Ye)&&(i.stencilOp(Ee,De,Ye),Te=Ee,pe=De,me=Ye)},setLocked:function(Ee){T=Ee},setClear:function(Ee){Ie!==Ee&&(i.clearStencil(Ee),Ie=Ee)},reset:function(){T=!1,q=null,ne=null,ye=null,ae=null,Te=null,pe=null,me=null,Ie=null}}}let a=new r,l=new s,c=new o,u=new WeakMap,h=new WeakMap,f={},d={},g=new WeakMap,x=[],m=null,p=!1,M=null,v=null,b=null,A=null,w=null,C=null,S=null,_=new He(0,0,0),y=0,I=!1,F=null,B=null,D=null,O=null,U=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=V>=2);let k=null,$={},G=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),K=new Tt().fromArray(G),se=new Tt().fromArray(X);function re(T,q,ne,ye){let ae=new Uint8Array(4),Te=i.createTexture();i.bindTexture(T,Te),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<ne;pe++)n&&(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)?i.texImage3D(q,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(q+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return Te}let ue={};ue[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ue[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),fe(i.DEPTH_TEST),l.setFunc(Ka),_e(!1),R(Pf),fe(i.CULL_FACE),oe(nr);function fe(T){f[T]!==!0&&(i.enable(T),f[T]=!0)}function Ae(T){f[T]!==!1&&(i.disable(T),f[T]=!1)}function ke(T,q){return d[T]!==q?(i.bindFramebuffer(T,q),d[T]=q,n&&(T===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=q),T===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=q)),!0):!1}function ee(T,q){let ne=x,ye=!1;if(T)if(ne=g.get(q),ne===void 0&&(ne=[],g.set(q,ne)),T.isWebGLMultipleRenderTargets){let ae=T.texture;if(ne.length!==ae.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,pe=ae.length;Te<pe;Te++)ne[Te]=i.COLOR_ATTACHMENT0+Te;ne.length=ae.length,ye=!0}}else ne[0]!==i.COLOR_ATTACHMENT0&&(ne[0]=i.COLOR_ATTACHMENT0,ye=!0);else ne[0]!==i.BACK&&(ne[0]=i.BACK,ye=!0);ye&&(t.isWebGL2?i.drawBuffers(ne):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ne))}function Me(T){return m!==T?(i.useProgram(T),m=T,!0):!1}let de={[Cr]:i.FUNC_ADD,[h0]:i.FUNC_SUBTRACT,[f0]:i.FUNC_REVERSE_SUBTRACT};if(n)de[Df]=i.MIN,de[Nf]=i.MAX;else{let T=e.get("EXT_blend_minmax");T!==null&&(de[Df]=T.MIN_EXT,de[Nf]=T.MAX_EXT)}let Q={[d0]:i.ZERO,[p0]:i.ONE,[m0]:i.SRC_COLOR,[gu]:i.SRC_ALPHA,[M0]:i.SRC_ALPHA_SATURATE,[v0]:i.DST_COLOR,[x0]:i.DST_ALPHA,[g0]:i.ONE_MINUS_SRC_COLOR,[xu]:i.ONE_MINUS_SRC_ALPHA,[y0]:i.ONE_MINUS_DST_COLOR,[_0]:i.ONE_MINUS_DST_ALPHA,[b0]:i.CONSTANT_COLOR,[S0]:i.ONE_MINUS_CONSTANT_COLOR,[T0]:i.CONSTANT_ALPHA,[A0]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(T,q,ne,ye,ae,Te,pe,me,Ie,Ee){if(T===nr){p===!0&&(Ae(i.BLEND),p=!1);return}if(p===!1&&(fe(i.BLEND),p=!0),T!==u0){if(T!==M||Ee!==I){if((v!==Cr||w!==Cr)&&(i.blendEquation(i.FUNC_ADD),v=Cr,w=Cr),Ee)switch(T){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ur:i.blendFunc(i.ONE,i.ONE);break;case Lf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case If:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ur:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case If:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}b=null,A=null,C=null,S=null,_.set(0,0,0),y=0,M=T,I=Ee}return}ae=ae||q,Te=Te||ne,pe=pe||ye,(q!==v||ae!==w)&&(i.blendEquationSeparate(de[q],de[ae]),v=q,w=ae),(ne!==b||ye!==A||Te!==C||pe!==S)&&(i.blendFuncSeparate(Q[ne],Q[ye],Q[Te],Q[pe]),b=ne,A=ye,C=Te,S=pe),(me.equals(_)===!1||Ie!==y)&&(i.blendColor(me.r,me.g,me.b,Ie),_.copy(me),y=Ie),M=T,I=!1}function Se(T,q){T.side===Ht?Ae(i.CULL_FACE):fe(i.CULL_FACE);let ne=T.side===un;q&&(ne=!ne),_e(ne),T.blending===Es&&T.transparent===!1?oe(nr):oe(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),l.setFunc(T.depthFunc),l.setTest(T.depthTest),l.setMask(T.depthWrite),a.setMask(T.colorWrite);let ye=T.stencilWrite;c.setTest(ye),ye&&(c.setMask(T.stencilWriteMask),c.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),c.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),te(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(T){F!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),F=T)}function R(T){T!==l0?(fe(i.CULL_FACE),T!==B&&(T===Pf?i.cullFace(i.BACK):T===c0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),B=T}function E(T){T!==D&&(z&&i.lineWidth(T),D=T)}function te(T,q,ne){T?(fe(i.POLYGON_OFFSET_FILL),(O!==q||U!==ne)&&(i.polygonOffset(q,ne),O=q,U=ne)):Ae(i.POLYGON_OFFSET_FILL)}function xe(T){T?fe(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function ge(T){T===void 0&&(T=i.TEXTURE0+P-1),k!==T&&(i.activeTexture(T),k=T)}function ve(T,q,ne){ne===void 0&&(k===null?ne=i.TEXTURE0+P-1:ne=k);let ye=$[ne];ye===void 0&&(ye={type:void 0,texture:void 0},$[ne]=ye),(ye.type!==T||ye.texture!==q)&&(k!==ne&&(i.activeTexture(ne),k=ne),i.bindTexture(T,q||ue[T]),ye.type=T,ye.texture=q)}function Ne(){let T=$[k];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ze(){try{i.texSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ge(){try{i.texSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function $e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function qe(){try{i.texStorage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Be(){try{i.texImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function tt(T){K.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),K.copy(T))}function L(T){se.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),se.copy(T))}function J(T,q){let ne=h.get(q);ne===void 0&&(ne=new WeakMap,h.set(q,ne));let ye=ne.get(T);ye===void 0&&(ye=i.getUniformBlockIndex(q,T.name),ne.set(T,ye))}function j(T,q){let ye=h.get(q).get(T);u.get(q)!==ye&&(i.uniformBlockBinding(q,ye,T.__bindingPointIndex),u.set(q,ye))}function Y(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},k=null,$={},d={},g=new WeakMap,x=[],m=null,p=!1,M=null,v=null,b=null,A=null,w=null,C=null,S=null,_=new He(0,0,0),y=0,I=!1,F=null,B=null,D=null,O=null,U=null,K.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:fe,disable:Ae,bindFramebuffer:ke,drawBuffers:ee,useProgram:Me,setBlending:oe,setMaterial:Se,setFlipSided:_e,setCullFace:R,setLineWidth:E,setPolygonOffset:te,setScissorTest:xe,activeTexture:ge,bindTexture:ve,unbindTexture:Ne,compressedTexImage2D:Ce,compressedTexImage3D:Ue,texImage2D:Be,texImage3D:Oe,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:je,texStorage3D:qe,texSubImage2D:ze,texSubImage3D:Ge,compressedTexSubImage2D:be,compressedTexSubImage3D:$e,scissor:tt,viewport:L,reset:Y}}function hy(i,e,t,n,r,s,o){let a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return d?new OffscreenCanvas(R,E):Fo("canvas")}function x(R,E,te,xe){let ge=1;if((R.width>xe||R.height>xe)&&(ge=xe/Math.max(R.width,R.height)),ge<1||E===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let ve=E?rl:Math.floor,Ne=ve(ge*R.width),Ce=ve(ge*R.height);h===void 0&&(h=g(Ne,Ce));let Ue=te?g(Ne,Ce):h;return Ue.width=Ne,Ue.height=Ce,Ue.getContext("2d").drawImage(R,0,0,Ne,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Ne+"x"+Ce+")."),Ue}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function m(R){return bu(R.width)&&bu(R.height)}function p(R){return a?!1:R.wrapS!==gn||R.wrapT!==gn||R.minFilter!==qt&&R.minFilter!==nn}function M(R,E){return R.generateMipmaps&&E&&R.minFilter!==qt&&R.minFilter!==nn}function v(R){i.generateMipmap(R)}function b(R,E,te,xe,ge=!1){if(a===!1)return E;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve=E;if(E===i.RED&&(te===i.FLOAT&&(ve=i.R32F),te===i.HALF_FLOAT&&(ve=i.R16F),te===i.UNSIGNED_BYTE&&(ve=i.R8)),E===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(ve=i.R8UI),te===i.UNSIGNED_SHORT&&(ve=i.R16UI),te===i.UNSIGNED_INT&&(ve=i.R32UI),te===i.BYTE&&(ve=i.R8I),te===i.SHORT&&(ve=i.R16I),te===i.INT&&(ve=i.R32I)),E===i.RG&&(te===i.FLOAT&&(ve=i.RG32F),te===i.HALF_FLOAT&&(ve=i.RG16F),te===i.UNSIGNED_BYTE&&(ve=i.RG8)),E===i.RGBA){let Ne=ge?el:pt.getTransfer(xe);te===i.FLOAT&&(ve=i.RGBA32F),te===i.HALF_FLOAT&&(ve=i.RGBA16F),te===i.UNSIGNED_BYTE&&(ve=Ne===Rt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function A(R,E,te){return M(R,te)===!0||R.isFramebufferTexture&&R.minFilter!==qt&&R.minFilter!==nn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function w(R){return R===qt||R===$a||R===Ro?i.NEAREST:i.LINEAR}function C(R){let E=R.target;E.removeEventListener("dispose",C),_(E),E.isVideoTexture&&u.delete(E)}function S(R){let E=R.target;E.removeEventListener("dispose",S),I(E)}function _(R){let E=n.get(R);if(E.__webglInit===void 0)return;let te=R.source,xe=f.get(te);if(xe){let ge=xe[E.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&y(R),Object.keys(xe).length===0&&f.delete(te)}n.remove(R)}function y(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let te=R.source,xe=f.get(te);delete xe[E.__cacheKey],o.memory.textures--}function I(R){let E=R.texture,te=n.get(R),xe=n.get(E);if(xe.__webglTexture!==void 0&&(i.deleteTexture(xe.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(te.__webglFramebuffer[ge]))for(let ve=0;ve<te.__webglFramebuffer[ge].length;ve++)i.deleteFramebuffer(te.__webglFramebuffer[ge][ve]);else i.deleteFramebuffer(te.__webglFramebuffer[ge]);te.__webglDepthbuffer&&i.deleteRenderbuffer(te.__webglDepthbuffer[ge])}else{if(Array.isArray(te.__webglFramebuffer))for(let ge=0;ge<te.__webglFramebuffer.length;ge++)i.deleteFramebuffer(te.__webglFramebuffer[ge]);else i.deleteFramebuffer(te.__webglFramebuffer);if(te.__webglDepthbuffer&&i.deleteRenderbuffer(te.__webglDepthbuffer),te.__webglMultisampledFramebuffer&&i.deleteFramebuffer(te.__webglMultisampledFramebuffer),te.__webglColorRenderbuffer)for(let ge=0;ge<te.__webglColorRenderbuffer.length;ge++)te.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(te.__webglColorRenderbuffer[ge]);te.__webglDepthRenderbuffer&&i.deleteRenderbuffer(te.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let ge=0,ve=E.length;ge<ve;ge++){let Ne=n.get(E[ge]);Ne.__webglTexture&&(i.deleteTexture(Ne.__webglTexture),o.memory.textures--),n.remove(E[ge])}n.remove(E),n.remove(R)}let F=0;function B(){F=0}function D(){let R=F;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),F+=1,R}function O(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function U(R,E){let te=n.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.version>0&&te.__version!==R.version){let xe=R.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(te,R,E);return}}t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+E)}function P(R,E){let te=n.get(R);if(R.version>0&&te.__version!==R.version){K(te,R,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+E)}function z(R,E){let te=n.get(R);if(R.version>0&&te.__version!==R.version){K(te,R,E);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+E)}function V(R,E){let te=n.get(R);if(R.version>0&&te.__version!==R.version){se(te,R,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+E)}let W={[ri]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},k={[qt]:i.NEAREST,[$a]:i.NEAREST_MIPMAP_NEAREST,[Ro]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[oh]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},$={[ig]:i.NEVER,[cg]:i.ALWAYS,[rg]:i.LESS,[Cp]:i.LEQUAL,[sg]:i.EQUAL,[lg]:i.GEQUAL,[og]:i.GREATER,[ag]:i.NOTEQUAL};function G(R,E,te){if(te?(i.texParameteri(R,i.TEXTURE_WRAP_S,W[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,W[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,W[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,k[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,k[E.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(E.wrapS!==gn||E.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,w(E.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,w(E.minFilter)),E.minFilter!==qt&&E.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,$[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let xe=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===qt||E.minFilter!==Ro&&E.minFilter!==pi||E.type===Ni&&e.has("OES_texture_float_linear")===!1||a===!1&&E.type===Oo&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(i.texParameterf(R,xe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function X(R,E){let te=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",C));let xe=E.source,ge=f.get(xe);ge===void 0&&(ge={},f.set(xe,ge));let ve=O(E);if(ve!==R.__cacheKey){ge[ve]===void 0&&(ge[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),ge[ve].usedTimes++;let Ne=ge[R.__cacheKey];Ne!==void 0&&(ge[R.__cacheKey].usedTimes--,Ne.usedTimes===0&&y(E)),R.__cacheKey=ve,R.__webglTexture=ge[ve].texture}return te}function K(R,E,te){let xe=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xe=i.TEXTURE_3D);let ge=X(R,E),ve=E.source;t.bindTexture(xe,R.__webglTexture,i.TEXTURE0+te);let Ne=n.get(ve);if(ve.version!==Ne.__version||ge===!0){t.activeTexture(i.TEXTURE0+te);let Ce=pt.getPrimaries(pt.workingColorSpace),Ue=E.colorSpace===Gn?null:pt.getPrimaries(E.colorSpace),ze=E.colorSpace===Gn||Ce===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Ge=p(E)&&m(E.image)===!1,be=x(E.image,Ge,!1,r.maxTextureSize);be=_e(E,be);let $e=m(be)||a,je=s.convert(E.format,E.colorSpace),qe=s.convert(E.type),Be=b(E.internalFormat,je,qe,E.colorSpace,E.isVideoTexture);G(xe,E,$e);let Oe,tt=E.mipmaps,L=a&&E.isVideoTexture!==!0&&Be!==Ap,J=Ne.__version===void 0||ge===!0,j=A(E,be,$e);if(E.isDepthTexture)Be=i.DEPTH_COMPONENT,a?E.type===Ni?Be=i.DEPTH_COMPONENT32F:E.type===er?Be=i.DEPTH_COMPONENT24:E.type===Ir?Be=i.DEPTH24_STENCIL8:Be=i.DEPTH_COMPONENT16:E.type===Ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Dr&&Be===i.DEPTH_COMPONENT&&E.type!==ah&&E.type!==er&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=er,qe=s.convert(E.type)),E.format===Is&&Be===i.DEPTH_COMPONENT&&(Be=i.DEPTH_STENCIL,E.type!==Ir&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Ir,qe=s.convert(E.type))),J&&(L?t.texStorage2D(i.TEXTURE_2D,1,Be,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,Be,be.width,be.height,0,je,qe,null));else if(E.isDataTexture)if(tt.length>0&&$e){L&&J&&t.texStorage2D(i.TEXTURE_2D,j,Be,tt[0].width,tt[0].height);for(let Y=0,T=tt.length;Y<T;Y++)Oe=tt[Y],L?t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Oe.width,Oe.height,je,qe,Oe.data):t.texImage2D(i.TEXTURE_2D,Y,Be,Oe.width,Oe.height,0,je,qe,Oe.data);E.generateMipmaps=!1}else L?(J&&t.texStorage2D(i.TEXTURE_2D,j,Be,be.width,be.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,be.width,be.height,je,qe,be.data)):t.texImage2D(i.TEXTURE_2D,0,Be,be.width,be.height,0,je,qe,be.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){L&&J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,Be,tt[0].width,tt[0].height,be.depth);for(let Y=0,T=tt.length;Y<T;Y++)Oe=tt[Y],E.format!==bn?je!==null?L?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Oe.width,Oe.height,be.depth,je,Oe.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Be,Oe.width,Oe.height,be.depth,0,Oe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Oe.width,Oe.height,be.depth,je,qe,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Be,Oe.width,Oe.height,be.depth,0,je,qe,Oe.data)}else{L&&J&&t.texStorage2D(i.TEXTURE_2D,j,Be,tt[0].width,tt[0].height);for(let Y=0,T=tt.length;Y<T;Y++)Oe=tt[Y],E.format!==bn?je!==null?L?t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Oe.width,Oe.height,je,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Be,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Oe.width,Oe.height,je,qe,Oe.data):t.texImage2D(i.TEXTURE_2D,Y,Be,Oe.width,Oe.height,0,je,qe,Oe.data)}else if(E.isDataArrayTexture)L?(J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,Be,be.width,be.height,be.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,je,qe,be.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,be.width,be.height,be.depth,0,je,qe,be.data);else if(E.isData3DTexture)L?(J&&t.texStorage3D(i.TEXTURE_3D,j,Be,be.width,be.height,be.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,je,qe,be.data)):t.texImage3D(i.TEXTURE_3D,0,Be,be.width,be.height,be.depth,0,je,qe,be.data);else if(E.isFramebufferTexture){if(J)if(L)t.texStorage2D(i.TEXTURE_2D,j,Be,be.width,be.height);else{let Y=be.width,T=be.height;for(let q=0;q<j;q++)t.texImage2D(i.TEXTURE_2D,q,Be,Y,T,0,je,qe,null),Y>>=1,T>>=1}}else if(tt.length>0&&$e){L&&J&&t.texStorage2D(i.TEXTURE_2D,j,Be,tt[0].width,tt[0].height);for(let Y=0,T=tt.length;Y<T;Y++)Oe=tt[Y],L?t.texSubImage2D(i.TEXTURE_2D,Y,0,0,je,qe,Oe):t.texImage2D(i.TEXTURE_2D,Y,Be,je,qe,Oe);E.generateMipmaps=!1}else L?(J&&t.texStorage2D(i.TEXTURE_2D,j,Be,be.width,be.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,je,qe,be)):t.texImage2D(i.TEXTURE_2D,0,Be,je,qe,be);M(E,$e)&&v(xe),Ne.__version=ve.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function se(R,E,te){if(E.image.length!==6)return;let xe=X(R,E),ge=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+te);let ve=n.get(ge);if(ge.version!==ve.__version||xe===!0){t.activeTexture(i.TEXTURE0+te);let Ne=pt.getPrimaries(pt.workingColorSpace),Ce=E.colorSpace===Gn?null:pt.getPrimaries(E.colorSpace),Ue=E.colorSpace===Gn||Ne===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ze=E.isCompressedTexture||E.image[0].isCompressedTexture,Ge=E.image[0]&&E.image[0].isDataTexture,be=[];for(let Y=0;Y<6;Y++)!ze&&!Ge?be[Y]=x(E.image[Y],!1,!0,r.maxCubemapSize):be[Y]=Ge?E.image[Y].image:E.image[Y],be[Y]=_e(E,be[Y]);let $e=be[0],je=m($e)||a,qe=s.convert(E.format,E.colorSpace),Be=s.convert(E.type),Oe=b(E.internalFormat,qe,Be,E.colorSpace),tt=a&&E.isVideoTexture!==!0,L=ve.__version===void 0||xe===!0,J=A(E,$e,je);G(i.TEXTURE_CUBE_MAP,E,je);let j;if(ze){tt&&L&&t.texStorage2D(i.TEXTURE_CUBE_MAP,J,Oe,$e.width,$e.height);for(let Y=0;Y<6;Y++){j=be[Y].mipmaps;for(let T=0;T<j.length;T++){let q=j[T];E.format!==bn?qe!==null?tt?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,T,0,0,q.width,q.height,qe,q.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,T,Oe,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,T,0,0,q.width,q.height,qe,Be,q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,T,Oe,q.width,q.height,0,qe,Be,q.data)}}}else{j=E.mipmaps,tt&&L&&(j.length>0&&J++,t.texStorage2D(i.TEXTURE_CUBE_MAP,J,Oe,be[0].width,be[0].height));for(let Y=0;Y<6;Y++)if(Ge){tt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,be[Y].width,be[Y].height,qe,Be,be[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Oe,be[Y].width,be[Y].height,0,qe,Be,be[Y].data);for(let T=0;T<j.length;T++){let ne=j[T].image[Y].image;tt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,T+1,0,0,ne.width,ne.height,qe,Be,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,T+1,Oe,ne.width,ne.height,0,qe,Be,ne.data)}}else{tt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,qe,Be,be[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Oe,qe,Be,be[Y]);for(let T=0;T<j.length;T++){let q=j[T];tt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,T+1,0,0,qe,Be,q.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,T+1,Oe,qe,Be,q.image[Y])}}}M(E,je)&&v(i.TEXTURE_CUBE_MAP),ve.__version=ge.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function re(R,E,te,xe,ge,ve){let Ne=s.convert(te.format,te.colorSpace),Ce=s.convert(te.type),Ue=b(te.internalFormat,Ne,Ce,te.colorSpace);if(!n.get(E).__hasExternalTextures){let Ge=Math.max(1,E.width>>ve),be=Math.max(1,E.height>>ve);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,ve,Ue,Ge,be,E.depth,0,Ne,Ce,null):t.texImage2D(ge,ve,Ue,Ge,be,0,Ne,Ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),oe(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ge,n.get(te).__webglTexture,0,Q(E)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,ge,n.get(te).__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(R,E,te){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer&&!E.stencilBuffer){let xe=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(te||oe(E)){let ge=E.depthTexture;ge&&ge.isDepthTexture&&(ge.type===Ni?xe=i.DEPTH_COMPONENT32F:ge.type===er&&(xe=i.DEPTH_COMPONENT24));let ve=Q(E);oe(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,xe,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,xe,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,xe,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(E.depthBuffer&&E.stencilBuffer){let xe=Q(E);te&&oe(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,i.DEPTH24_STENCIL8,E.width,E.height):oe(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let xe=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ge=0;ge<xe.length;ge++){let ve=xe[ge],Ne=s.convert(ve.format,ve.colorSpace),Ce=s.convert(ve.type),Ue=b(ve.internalFormat,Ne,Ce,ve.colorSpace),ze=Q(E);te&&oe(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Ue,E.width,E.height):oe(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,Ue,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);let xe=n.get(E.depthTexture).__webglTexture,ge=Q(E);if(E.depthTexture.format===Dr)oe(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0);else if(E.depthTexture.format===Is)oe(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Ae(R){let E=n.get(R),te=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");fe(E.__webglFramebuffer,R)}else if(te){E.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[xe]),E.__webglDepthbuffer[xe]=i.createRenderbuffer(),ue(E.__webglDepthbuffer[xe],R,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),ue(E.__webglDepthbuffer,R,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(R,E,te){let xe=n.get(R);E!==void 0&&re(xe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Ae(R)}function ee(R){let E=R.texture,te=n.get(R),xe=n.get(E);R.addEventListener("dispose",S),R.isWebGLMultipleRenderTargets!==!0&&(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=E.version,o.memory.textures++);let ge=R.isWebGLCubeRenderTarget===!0,ve=R.isWebGLMultipleRenderTargets===!0,Ne=m(R)||a;if(ge){te.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(a&&E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer[Ce]=[];for(let Ue=0;Ue<E.mipmaps.length;Ue++)te.__webglFramebuffer[Ce][Ue]=i.createFramebuffer()}else te.__webglFramebuffer[Ce]=i.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)te.__webglFramebuffer[Ce]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(ve)if(r.drawBuffers){let Ce=R.texture;for(let Ue=0,ze=Ce.length;Ue<ze;Ue++){let Ge=n.get(Ce[Ue]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&oe(R)===!1){let Ce=ve?E:[E];te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Ce.length;Ue++){let ze=Ce[Ue];te.__webglColorRenderbuffer[Ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[Ue]);let Ge=s.convert(ze.format,ze.colorSpace),be=s.convert(ze.type),$e=b(ze.internalFormat,Ge,be,ze.colorSpace,R.isXRRenderTarget===!0),je=Q(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,$e,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,te.__webglColorRenderbuffer[Ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(te.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),G(i.TEXTURE_CUBE_MAP,E,Ne);for(let Ce=0;Ce<6;Ce++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)re(te.__webglFramebuffer[Ce][Ue],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ue);else re(te.__webglFramebuffer[Ce],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);M(E,Ne)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){let Ce=R.texture;for(let Ue=0,ze=Ce.length;Ue<ze;Ue++){let Ge=Ce[Ue],be=n.get(Ge);t.bindTexture(i.TEXTURE_2D,be.__webglTexture),G(i.TEXTURE_2D,Ge,Ne),re(te.__webglFramebuffer,R,Ge,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,0),M(Ge,Ne)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let Ce=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?Ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ce,xe.__webglTexture),G(Ce,E,Ne),a&&E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)re(te.__webglFramebuffer[Ue],R,E,i.COLOR_ATTACHMENT0,Ce,Ue);else re(te.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,Ce,0);M(E,Ne)&&v(Ce),t.unbindTexture()}R.depthBuffer&&Ae(R)}function Me(R){let E=m(R)||a,te=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let xe=0,ge=te.length;xe<ge;xe++){let ve=te[xe];if(M(ve,E)){let Ne=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ce=n.get(ve).__webglTexture;t.bindTexture(Ne,Ce),v(Ne),t.unbindTexture()}}}function de(R){if(a&&R.samples>0&&oe(R)===!1){let E=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],te=R.width,xe=R.height,ge=i.COLOR_BUFFER_BIT,ve=[],Ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),Ue=R.isWebGLMultipleRenderTargets===!0;if(Ue)for(let ze=0;ze<E.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ze=0;ze<E.length;ze++){ve.push(i.COLOR_ATTACHMENT0+ze),R.depthBuffer&&ve.push(Ne);let Ge=Ce.__ignoreDepthValues!==void 0?Ce.__ignoreDepthValues:!1;if(Ge===!1&&(R.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),Ue&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[ze]),Ge===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ne]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ne])),Ue){let be=n.get(E[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,te,xe,0,0,te,xe,ge,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ue)for(let ze=0;ze<E.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[ze]);let Ge=n.get(E[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}}function Q(R){return Math.min(r.maxSamples,R.samples)}function oe(R){let E=n.get(R);return a&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Se(R){let E=o.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function _e(R,E){let te=R.colorSpace,xe=R.format,ge=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Mu||te!==jt&&te!==Gn&&(pt.getTransfer(te)===Rt?a===!1?e.has("EXT_sRGB")===!0&&xe===bn?(R.format=Mu,R.minFilter=nn,R.generateMipmaps=!1):E=sl.sRGBToLinear(E):(xe!==bn||ge!==rr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),E}this.allocateTextureUnit=D,this.resetTextureUnits=B,this.setTexture2D=U,this.setTexture2DArray=P,this.setTexture3D=z,this.setTextureCube=V,this.rebindTextures=ke,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=re,this.useMultisampledRTT=oe}function fy(i,e,t){let n=t.isWebGL2;function r(s,o=Gn){let a,l=pt.getTransfer(o);if(s===rr)return i.UNSIGNED_BYTE;if(s===yp)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Mp)return i.UNSIGNED_SHORT_5_5_5_1;if(s===H0)return i.BYTE;if(s===G0)return i.SHORT;if(s===ah)return i.UNSIGNED_SHORT;if(s===vp)return i.INT;if(s===er)return i.UNSIGNED_INT;if(s===Ni)return i.FLOAT;if(s===Oo)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===W0)return i.ALPHA;if(s===bn)return i.RGBA;if(s===X0)return i.LUMINANCE;if(s===q0)return i.LUMINANCE_ALPHA;if(s===Dr)return i.DEPTH_COMPONENT;if(s===Is)return i.DEPTH_STENCIL;if(s===Mu)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Y0)return i.RED;if(s===bp)return i.RED_INTEGER;if(s===j0)return i.RG;if(s===Sp)return i.RG_INTEGER;if(s===Tp)return i.RGBA_INTEGER;if(s===Dc||s===Nc||s===Uc||s===Oc)if(l===Rt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Dc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Uc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Oc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Dc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Nc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Uc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Oc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Of||s===Ff||s===zf||s===Bf)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Of)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ff)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===zf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Bf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ap)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===kf||s===Vf)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===kf)return l===Rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Vf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Hf||s===Gf||s===Wf||s===Xf||s===qf||s===Yf||s===jf||s===Zf||s===Jf||s===Kf||s===$f||s===Qf||s===ed||s===td)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Hf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Gf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Wf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Xf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===qf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Yf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===jf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Zf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Jf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Kf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===$f)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Qf)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ed)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===td)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Fc||s===nd||s===id)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Fc)return l===Rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===nd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===id)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Z0||s===rd||s===sd||s===od)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Fc)return a.COMPRESSED_RED_RGTC1_EXT;if(s===rd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===sd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===od)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ir?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}var Uu=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},mt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dy={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dy)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ou=class extends Oi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=t.getContextAttributes(),m=null,p=null,M=[],v=[],b=new Le,A=null,w=new Vt;w.layers.enable(1),w.viewport=new Tt;let C=new Vt;C.layers.enable(2),C.viewport=new Tt;let S=[w,C],_=new Uu;_.layers.enable(1),_.layers.enable(2);let y=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let X=M[G];return X===void 0&&(X=new Io,M[G]=X),X.getTargetRaySpace()},this.getControllerGrip=function(G){let X=M[G];return X===void 0&&(X=new Io,M[G]=X),X.getGripSpace()},this.getHand=function(G){let X=M[G];return X===void 0&&(X=new Io,M[G]=X),X.getHandSpace()};function F(G){let X=v.indexOf(G.inputSource);if(X===-1)return;let K=M[X];K!==void 0&&(K.update(G.inputSource,G.frame,c||o),K.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",D);for(let G=0;G<M.length;G++){let X=v[G];X!==null&&(v[G]=null,M[G].disconnect(X))}y=null,I=null,e.setRenderTarget(m),d=null,f=null,h=null,r=null,p=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",B),r.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let X={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,X),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new si(d.framebufferWidth,d.framebufferHeight,{format:bn,type:rr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let X=null,K=null,se=null;x.depth&&(se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=x.stencil?Is:Dr,K=x.stencil?Ir:er);let re={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(re),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new si(f.textureWidth,f.textureHeight,{format:bn,type:rr,depthTexture:new dl(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let ue=e.properties.get(p);ue.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),$.setContext(r),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function D(G){for(let X=0;X<G.removed.length;X++){let K=G.removed[X],se=v.indexOf(K);se>=0&&(v[se]=null,M[se].disconnect(K))}for(let X=0;X<G.added.length;X++){let K=G.added[X],se=v.indexOf(K);if(se===-1){for(let ue=0;ue<M.length;ue++)if(ue>=v.length){v.push(K),se=ue;break}else if(v[ue]===null){v[ue]=K,se=ue;break}if(se===-1)break}let re=M[se];re&&re.connect(K)}}let O=new H,U=new H;function P(G,X,K){O.setFromMatrixPosition(X.matrixWorld),U.setFromMatrixPosition(K.matrixWorld);let se=O.distanceTo(U),re=X.projectionMatrix.elements,ue=K.projectionMatrix.elements,fe=re[14]/(re[10]-1),Ae=re[14]/(re[10]+1),ke=(re[9]+1)/re[5],ee=(re[9]-1)/re[5],Me=(re[8]-1)/re[0],de=(ue[8]+1)/ue[0],Q=fe*Me,oe=fe*de,Se=se/(-Me+de),_e=Se*-Me;X.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(_e),G.translateZ(Se),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let R=fe+Se,E=Ae+Se,te=Q-_e,xe=oe+(se-_e),ge=ke*Ae/E*R,ve=ee*Ae/E*R;G.projectionMatrix.makePerspective(te,xe,ge,ve,R,E),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function z(G,X){X===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(X.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;_.near=C.near=w.near=G.near,_.far=C.far=w.far=G.far,(y!==_.near||I!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),y=_.near,I=_.far);let X=G.parent,K=_.cameras;z(_,X);for(let se=0;se<K.length;se++)z(K[se],X);K.length===2?P(_,w,C):_.projectionMatrix.copy(w.projectionMatrix),V(G,_,X)};function V(G,X,K){K===null?G.matrix.copy(X.matrixWorld):(G.matrix.copy(K.matrixWorld),G.matrix.invert(),G.matrix.multiply(X.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(X.projectionMatrix),G.projectionMatrixInverse.copy(X.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ns*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)};let W=null;function k(G,X){if(u=X.getViewerPose(c||o),g=X,u!==null){let K=u.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let se=!1;K.length!==_.cameras.length&&(_.cameras.length=0,se=!0);for(let re=0;re<K.length;re++){let ue=K[re],fe=null;if(d!==null)fe=d.getViewport(ue);else{let ke=h.getViewSubImage(f,ue);fe=ke.viewport,re===0&&(e.setRenderTargetTextures(p,ke.colorTexture,f.ignoreDepthValues?void 0:ke.depthStencilTexture),e.setRenderTarget(p))}let Ae=S[re];Ae===void 0&&(Ae=new Vt,Ae.layers.enable(re),Ae.viewport=new Tt,S[re]=Ae),Ae.matrix.fromArray(ue.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(ue.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(fe.x,fe.y,fe.width,fe.height),re===0&&(_.matrix.copy(Ae.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),se===!0&&_.cameras.push(Ae)}}for(let K=0;K<M.length;K++){let se=v[K],re=M[K];se!==null&&re!==void 0&&re.update(se,X,c||o)}W&&W(G,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}let $=new Np;$.setAnimationLoop(k),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}};function py(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Dp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p).envMap;if(M&&(m.envMap.value=M,m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function my(i,e,t,n){let r={},s={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,v){let b=v.program;n.uniformBlockBinding(M,b)}function c(M,v){let b=r[M.id];b===void 0&&(g(M),b=u(M),r[M.id]=b,M.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(M,A);let w=e.render.frame;s[M.id]!==w&&(f(M),s[M.id]=w)}function u(M){let v=h();M.__bindingPointIndex=v;let b=i.createBuffer(),A=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=r[M.id],b=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,C=b.length;w<C;w++){let S=Array.isArray(b[w])?b[w]:[b[w]];for(let _=0,y=S.length;_<y;_++){let I=S[_];if(d(I,w,_,A)===!0){let F=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],D=0;for(let O=0;O<B.length;O++){let U=B[O],P=x(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,F+D,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,D),D+=P.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,v,b,A){let w=M.value,C=v+"_"+b;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{let S=A[C];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return A[C]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function g(M){let v=M.uniforms,b=0,A=16;for(let C=0,S=v.length;C<S;C++){let _=Array.isArray(v[C])?v[C]:[v[C]];for(let y=0,I=_.length;y<I;y++){let F=_[y],B=Array.isArray(F.value)?F.value:[F.value];for(let D=0,O=B.length;D<O;D++){let U=B[D],P=x(U),z=b%A;z!==0&&A-z<P.boundary&&(b+=A-z),F.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=P.storage}}}let w=b%A;return w>0&&(b+=A-w),M.__size=b,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var ko=class{constructor(e={}){let{canvas:t=Tg(),context:n=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this._useLegacyLights=!1,this.toneMapping=ir,this.toneMappingExposure=1;let v=this,b=!1,A=0,w=0,C=null,S=-1,_=null,y=new Tt,I=new Tt,F=null,B=new He(0),D=0,O=t.width,U=t.height,P=1,z=null,V=null,W=new Tt(0,0,O,U),k=new Tt(0,0,O,U),$=!1,G=new Bo,X=!1,K=!1,se=null,re=new Ze,ue=new Le,fe=new H,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ke(){return C===null?P:1}let ee=n;function Me(N,ie){for(let ce=0;ce<N.length;ce++){let he=N[ce],le=t.getContext(he,ie);if(le!==null)return le}return null}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",T,!1),t.addEventListener("webglcontextcreationerror",q,!1),ee===null){let ie=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&ie.shift(),ee=Me(ie,N),ee===null)throw Me(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ee instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ee.getShaderPrecisionFormat===void 0&&(ee.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let de,Q,oe,Se,_e,R,E,te,xe,ge,ve,Ne,Ce,Ue,ze,Ge,be,$e,je,qe,Be,Oe,tt,L;function J(){de=new N_(ee),Q=new R_(ee,de,e),de.init(Q),Oe=new fy(ee,de,Q),oe=new uy(ee,de,Q),Se=new F_(ee),_e=new $v,R=new hy(ee,de,oe,_e,Q,Oe,Se),E=new P_(v),te=new D_(v),xe=new Xg(ee,Q),tt=new w_(ee,de,xe,Q),ge=new U_(ee,xe,Se,tt),ve=new V_(ee,ge,xe,Se),je=new k_(ee,Q,R),Ge=new C_(_e),Ne=new Kv(v,E,te,de,Q,tt,Ge),Ce=new py(v,_e),Ue=new ey,ze=new oy(de,Q),$e=new A_(v,E,te,oe,ve,f,l),be=new cy(v,ve,Q),L=new my(ee,Se,Q,oe),qe=new E_(ee,de,Se,Q),Be=new O_(ee,de,Se,Q),Se.programs=Ne.programs,v.capabilities=Q,v.extensions=de,v.properties=_e,v.renderLists=Ue,v.shadowMap=be,v.state=oe,v.info=Se}J();let j=new Ou(v,ee);this.xr=j,this.getContext=function(){return ee},this.getContextAttributes=function(){return ee.getContextAttributes()},this.forceContextLoss=function(){let N=de.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=de.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(N){N!==void 0&&(P=N,this.setSize(O,U,!1))},this.getSize=function(N){return N.set(O,U)},this.setSize=function(N,ie,ce=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=N,U=ie,t.width=Math.floor(N*P),t.height=Math.floor(ie*P),ce===!0&&(t.style.width=N+"px",t.style.height=ie+"px"),this.setViewport(0,0,N,ie)},this.getDrawingBufferSize=function(N){return N.set(O*P,U*P).floor()},this.setDrawingBufferSize=function(N,ie,ce){O=N,U=ie,P=ce,t.width=Math.floor(N*ce),t.height=Math.floor(ie*ce),this.setViewport(0,0,N,ie)},this.getCurrentViewport=function(N){return N.copy(y)},this.getViewport=function(N){return N.copy(W)},this.setViewport=function(N,ie,ce,he){N.isVector4?W.set(N.x,N.y,N.z,N.w):W.set(N,ie,ce,he),oe.viewport(y.copy(W).multiplyScalar(P).floor())},this.getScissor=function(N){return N.copy(k)},this.setScissor=function(N,ie,ce,he){N.isVector4?k.set(N.x,N.y,N.z,N.w):k.set(N,ie,ce,he),oe.scissor(I.copy(k).multiplyScalar(P).floor())},this.getScissorTest=function(){return $},this.setScissorTest=function(N){oe.setScissorTest($=N)},this.setOpaqueSort=function(N){z=N},this.setTransparentSort=function(N){V=N},this.getClearColor=function(N){return N.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(N=!0,ie=!0,ce=!0){let he=0;if(N){let le=!1;if(C!==null){let Fe=C.texture.format;le=Fe===Tp||Fe===Sp||Fe===bp}if(le){let Fe=C.texture.type,Ve=Fe===rr||Fe===er||Fe===ah||Fe===Ir||Fe===yp||Fe===Mp,Je=$e.getClearColor(),Qe=$e.getClearAlpha(),ot=Je.r,nt=Je.g,it=Je.b;Ve?(d[0]=ot,d[1]=nt,d[2]=it,d[3]=Qe,ee.clearBufferuiv(ee.COLOR,0,d)):(g[0]=ot,g[1]=nt,g[2]=it,g[3]=Qe,ee.clearBufferiv(ee.COLOR,0,g))}else he|=ee.COLOR_BUFFER_BIT}ie&&(he|=ee.DEPTH_BUFFER_BIT),ce&&(he|=ee.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",T,!1),t.removeEventListener("webglcontextcreationerror",q,!1),Ue.dispose(),ze.dispose(),_e.dispose(),E.dispose(),te.dispose(),ve.dispose(),tt.dispose(),L.dispose(),Ne.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ie),j.removeEventListener("sessionend",Ee),se&&(se.dispose(),se=null),De.stop()};function Y(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function T(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let N=Se.autoReset,ie=be.enabled,ce=be.autoUpdate,he=be.needsUpdate,le=be.type;J(),Se.autoReset=N,be.enabled=ie,be.autoUpdate=ce,be.needsUpdate=he,be.type=le}function q(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ne(N){let ie=N.target;ie.removeEventListener("dispose",ne),ye(ie)}function ye(N){ae(N),_e.remove(N)}function ae(N){let ie=_e.get(N).programs;ie!==void 0&&(ie.forEach(function(ce){Ne.releaseProgram(ce)}),N.isShaderMaterial&&Ne.releaseShaderCache(N))}this.renderBufferDirect=function(N,ie,ce,he,le,Fe){ie===null&&(ie=Ae);let Ve=le.isMesh&&le.matrixWorld.determinant()<0,Je=Et(N,ie,ce,he,le);oe.setMaterial(he,Ve);let Qe=ce.index,ot=1;if(he.wireframe===!0){if(Qe=ge.getWireframeAttribute(ce),Qe===void 0)return;ot=2}let nt=ce.drawRange,it=ce.attributes.position,kt=nt.start*ot,Pn=(nt.start+nt.count)*ot;Fe!==null&&(kt=Math.max(kt,Fe.start*ot),Pn=Math.min(Pn,(Fe.start+Fe.count)*ot)),Qe!==null?(kt=Math.max(kt,0),Pn=Math.min(Pn,Qe.count)):it!=null&&(kt=Math.max(kt,0),Pn=Math.min(Pn,it.count));let Qt=Pn-kt;if(Qt<0||Qt===1/0)return;tt.setup(le,he,Je,ce,Qe);let wi,Nt=qe;if(Qe!==null&&(wi=xe.get(Qe),Nt=Be,Nt.setIndex(wi)),le.isMesh)he.wireframe===!0?(oe.setLineWidth(he.wireframeLinewidth*ke()),Nt.setMode(ee.LINES)):Nt.setMode(ee.TRIANGLES);else if(le.isLine){let at=he.linewidth;at===void 0&&(at=1),oe.setLineWidth(at*ke()),le.isLineSegments?Nt.setMode(ee.LINES):le.isLineLoop?Nt.setMode(ee.LINE_LOOP):Nt.setMode(ee.LINE_STRIP)}else le.isPoints?Nt.setMode(ee.POINTS):le.isSprite&&Nt.setMode(ee.TRIANGLES);if(le.isBatchedMesh)Nt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else if(le.isInstancedMesh)Nt.renderInstances(kt,Qt,le.count);else if(ce.isInstancedBufferGeometry){let at=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Cc=Math.min(ce.instanceCount,at);Nt.renderInstances(kt,Qt,Cc)}else Nt.render(kt,Qt)};function Te(N,ie,ce){N.transparent===!0&&N.side===Ht&&N.forceSinglePass===!1?(N.side=un,N.needsUpdate=!0,xt(N,ie,ce),N.side=di,N.needsUpdate=!0,xt(N,ie,ce),N.side=Ht):xt(N,ie,ce)}this.compile=function(N,ie,ce=null){ce===null&&(ce=N),m=ze.get(ce),m.init(),M.push(m),ce.traverseVisible(function(le){le.isLight&&le.layers.test(ie.layers)&&(m.pushLight(le),le.castShadow&&m.pushShadow(le))}),N!==ce&&N.traverseVisible(function(le){le.isLight&&le.layers.test(ie.layers)&&(m.pushLight(le),le.castShadow&&m.pushShadow(le))}),m.setupLights(v._useLegacyLights);let he=new Set;return N.traverse(function(le){let Fe=le.material;if(Fe)if(Array.isArray(Fe))for(let Ve=0;Ve<Fe.length;Ve++){let Je=Fe[Ve];Te(Je,ce,le),he.add(Je)}else Te(Fe,ce,le),he.add(Fe)}),M.pop(),m=null,he},this.compileAsync=function(N,ie,ce=null){let he=this.compile(N,ie,ce);return new Promise(le=>{function Fe(){if(he.forEach(function(Ve){_e.get(Ve).currentProgram.isReady()&&he.delete(Ve)}),he.size===0){le(N);return}setTimeout(Fe,10)}de.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let pe=null;function me(N){pe&&pe(N)}function Ie(){De.stop()}function Ee(){De.start()}let De=new Np;De.setAnimationLoop(me),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(N){pe=N,j.setAnimationLoop(N),N===null?De.stop():De.start()},j.addEventListener("sessionstart",Ie),j.addEventListener("sessionend",Ee),this.render=function(N,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(ie),ie=j.getCamera()),N.isScene===!0&&N.onBeforeRender(v,N,ie,C),m=ze.get(N,M.length),m.init(),M.push(m),re.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),G.setFromProjectionMatrix(re),K=this.localClippingEnabled,X=Ge.init(this.clippingPlanes,K),x=Ue.get(N,p.length),x.init(),p.push(x),Ye(N,ie,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(z,V),this.info.render.frame++,X===!0&&Ge.beginShadows();let ce=m.state.shadowsArray;if(be.render(ce,N,ie),X===!0&&Ge.endShadows(),this.info.autoReset===!0&&this.info.reset(),$e.render(x,N),m.setupLights(v._useLegacyLights),ie.isArrayCamera){let he=ie.cameras;for(let le=0,Fe=he.length;le<Fe;le++){let Ve=he[le];We(x,N,Ve,Ve.viewport)}}else We(x,N,ie);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),N.isScene===!0&&N.onAfterRender(v,N,ie),tt.resetDefaultState(),S=-1,_=null,M.pop(),M.length>0?m=M[M.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Ye(N,ie,ce,he){if(N.visible===!1)return;if(N.layers.test(ie.layers)){if(N.isGroup)ce=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ie);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||G.intersectsSprite(N)){he&&fe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(re);let Ve=ve.update(N),Je=N.material;Je.visible&&x.push(N,Ve,Je,ce,fe.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||G.intersectsObject(N))){let Ve=ve.update(N),Je=N.material;if(he&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),fe.copy(N.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),fe.copy(Ve.boundingSphere.center)),fe.applyMatrix4(N.matrixWorld).applyMatrix4(re)),Array.isArray(Je)){let Qe=Ve.groups;for(let ot=0,nt=Qe.length;ot<nt;ot++){let it=Qe[ot],kt=Je[it.materialIndex];kt&&kt.visible&&x.push(N,Ve,kt,ce,fe.z,it)}}else Je.visible&&x.push(N,Ve,Je,ce,fe.z,null)}}let Fe=N.children;for(let Ve=0,Je=Fe.length;Ve<Je;Ve++)Ye(Fe[Ve],ie,ce,he)}function We(N,ie,ce,he){let le=N.opaque,Fe=N.transmissive,Ve=N.transparent;m.setupLightsView(ce),X===!0&&Ge.setGlobalState(v.clippingPlanes,ce),Fe.length>0&&gt(le,Fe,ie,ce),he&&oe.viewport(y.copy(he)),le.length>0&&Lt(le,ie,ce),Fe.length>0&&Lt(Fe,ie,ce),Ve.length>0&&Lt(Ve,ie,ce),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function gt(N,ie,ce,he){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;let Fe=Q.isWebGL2;se===null&&(se=new si(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")?Oo:rr,minFilter:pi,samples:Fe?4:0})),v.getDrawingBufferSize(ue),Fe?se.setSize(ue.x,ue.y):se.setSize(rl(ue.x),rl(ue.y));let Ve=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor(B),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();let Je=v.toneMapping;v.toneMapping=ir,Lt(N,ce,he),R.updateMultisampleRenderTarget(se),R.updateRenderTargetMipmap(se);let Qe=!1;for(let ot=0,nt=ie.length;ot<nt;ot++){let it=ie[ot],kt=it.object,Pn=it.geometry,Qt=it.material,wi=it.group;if(Qt.side===Ht&&kt.layers.test(he.layers)){let Nt=Qt.side;Qt.side=un,Qt.needsUpdate=!0,Xe(kt,ce,he,Pn,Qt,wi),Qt.side=Nt,Qt.needsUpdate=!0,Qe=!0}}Qe===!0&&(R.updateMultisampleRenderTarget(se),R.updateRenderTargetMipmap(se)),v.setRenderTarget(Ve),v.setClearColor(B,D),v.toneMapping=Je}function Lt(N,ie,ce){let he=ie.isScene===!0?ie.overrideMaterial:null;for(let le=0,Fe=N.length;le<Fe;le++){let Ve=N[le],Je=Ve.object,Qe=Ve.geometry,ot=he===null?Ve.material:he,nt=Ve.group;Je.layers.test(ce.layers)&&Xe(Je,ie,ce,Qe,ot,nt)}}function Xe(N,ie,ce,he,le,Fe){N.onBeforeRender(v,ie,ce,he,le,Fe),N.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),le.onBeforeRender(v,ie,ce,he,N,Fe),le.transparent===!0&&le.side===Ht&&le.forceSinglePass===!1?(le.side=un,le.needsUpdate=!0,v.renderBufferDirect(ce,ie,he,le,N,Fe),le.side=di,le.needsUpdate=!0,v.renderBufferDirect(ce,ie,he,le,N,Fe),le.side=Ht):v.renderBufferDirect(ce,ie,he,le,N,Fe),N.onAfterRender(v,ie,ce,he,le,Fe)}function xt(N,ie,ce){ie.isScene!==!0&&(ie=Ae);let he=_e.get(N),le=m.state.lights,Fe=m.state.shadowsArray,Ve=le.state.version,Je=Ne.getParameters(N,le.state,Fe,ie,ce),Qe=Ne.getProgramCacheKey(Je),ot=he.programs;he.environment=N.isMeshStandardMaterial?ie.environment:null,he.fog=ie.fog,he.envMap=(N.isMeshStandardMaterial?te:E).get(N.envMap||he.environment),ot===void 0&&(N.addEventListener("dispose",ne),ot=new Map,he.programs=ot);let nt=ot.get(Qe);if(nt!==void 0){if(he.currentProgram===nt&&he.lightsStateVersion===Ve)return It(N,Je),nt}else Je.uniforms=Ne.getUniforms(N),N.onBuild(ce,Je,v),N.onBeforeCompile(Je,v),nt=Ne.acquireProgram(Je,Qe),ot.set(Qe,nt),he.uniforms=Je.uniforms;let it=he.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(it.clippingPlanes=Ge.uniform),It(N,Je),he.needsLights=go(N),he.lightsStateVersion=Ve,he.needsLights&&(it.ambientLightColor.value=le.state.ambient,it.lightProbe.value=le.state.probe,it.directionalLights.value=le.state.directional,it.directionalLightShadows.value=le.state.directionalShadow,it.spotLights.value=le.state.spot,it.spotLightShadows.value=le.state.spotShadow,it.rectAreaLights.value=le.state.rectArea,it.ltc_1.value=le.state.rectAreaLTC1,it.ltc_2.value=le.state.rectAreaLTC2,it.pointLights.value=le.state.point,it.pointLightShadows.value=le.state.pointShadow,it.hemisphereLights.value=le.state.hemi,it.directionalShadowMap.value=le.state.directionalShadowMap,it.directionalShadowMatrix.value=le.state.directionalShadowMatrix,it.spotShadowMap.value=le.state.spotShadowMap,it.spotLightMatrix.value=le.state.spotLightMatrix,it.spotLightMap.value=le.state.spotLightMap,it.pointShadowMap.value=le.state.pointShadowMap,it.pointShadowMatrix.value=le.state.pointShadowMatrix),he.currentProgram=nt,he.uniformsList=null,nt}function Ot(N){if(N.uniformsList===null){let ie=N.currentProgram.getUniforms();N.uniformsList=Cs.seqWithValue(ie.seq,N.uniforms)}return N.uniformsList}function It(N,ie){let ce=_e.get(N);ce.outputColorSpace=ie.outputColorSpace,ce.batching=ie.batching,ce.instancing=ie.instancing,ce.instancingColor=ie.instancingColor,ce.skinning=ie.skinning,ce.morphTargets=ie.morphTargets,ce.morphNormals=ie.morphNormals,ce.morphColors=ie.morphColors,ce.morphTargetsCount=ie.morphTargetsCount,ce.numClippingPlanes=ie.numClippingPlanes,ce.numIntersection=ie.numClipIntersection,ce.vertexAlphas=ie.vertexAlphas,ce.vertexTangents=ie.vertexTangents,ce.toneMapping=ie.toneMapping}function Et(N,ie,ce,he,le){ie.isScene!==!0&&(ie=Ae),R.resetTextureUnits();let Fe=ie.fog,Ve=he.isMeshStandardMaterial?ie.environment:null,Je=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:jt,Qe=(he.isMeshStandardMaterial?te:E).get(he.envMap||Ve),ot=he.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,nt=!!ce.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),it=!!ce.morphAttributes.position,kt=!!ce.morphAttributes.normal,Pn=!!ce.morphAttributes.color,Qt=ir;he.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Qt=v.toneMapping);let wi=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Nt=wi!==void 0?wi.length:0,at=_e.get(he),Cc=m.state.lights;if(X===!0&&(K===!0||N!==_)){let Vn=N===_&&he.id===S;Ge.setState(he,N,Vn)}let Ft=!1;he.version===at.__version?(at.needsLights&&at.lightsStateVersion!==Cc.state.version||at.outputColorSpace!==Je||le.isBatchedMesh&&at.batching===!1||!le.isBatchedMesh&&at.batching===!0||le.isInstancedMesh&&at.instancing===!1||!le.isInstancedMesh&&at.instancing===!0||le.isSkinnedMesh&&at.skinning===!1||!le.isSkinnedMesh&&at.skinning===!0||le.isInstancedMesh&&at.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&at.instancingColor===!1&&le.instanceColor!==null||at.envMap!==Qe||he.fog===!0&&at.fog!==Fe||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Ge.numPlanes||at.numIntersection!==Ge.numIntersection)||at.vertexAlphas!==ot||at.vertexTangents!==nt||at.morphTargets!==it||at.morphNormals!==kt||at.morphColors!==Pn||at.toneMapping!==Qt||Q.isWebGL2===!0&&at.morphTargetsCount!==Nt)&&(Ft=!0):(Ft=!0,at.__version=he.version);let br=at.currentProgram;Ft===!0&&(br=xt(he,ie,le));let Rf=!1,xo=!1,Pc=!1,an=br.getUniforms(),Sr=at.uniforms;if(oe.useProgram(br.program)&&(Rf=!0,xo=!0,Pc=!0),he.id!==S&&(S=he.id,xo=!0),Rf||_!==N){an.setValue(ee,"projectionMatrix",N.projectionMatrix),an.setValue(ee,"viewMatrix",N.matrixWorldInverse);let Vn=an.map.cameraPosition;Vn!==void 0&&Vn.setValue(ee,fe.setFromMatrixPosition(N.matrixWorld)),Q.logarithmicDepthBuffer&&an.setValue(ee,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&an.setValue(ee,"isOrthographic",N.isOrthographicCamera===!0),_!==N&&(_=N,xo=!0,Pc=!0)}if(le.isSkinnedMesh){an.setOptional(ee,le,"bindMatrix"),an.setOptional(ee,le,"bindMatrixInverse");let Vn=le.skeleton;Vn&&(Q.floatVertexTextures?(Vn.boneTexture===null&&Vn.computeBoneTexture(),an.setValue(ee,"boneTexture",Vn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}le.isBatchedMesh&&(an.setOptional(ee,le,"batchingTexture"),an.setValue(ee,"batchingTexture",le._matricesTexture,R));let Lc=ce.morphAttributes;if((Lc.position!==void 0||Lc.normal!==void 0||Lc.color!==void 0&&Q.isWebGL2===!0)&&je.update(le,ce,br),(xo||at.receiveShadow!==le.receiveShadow)&&(at.receiveShadow=le.receiveShadow,an.setValue(ee,"receiveShadow",le.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(Sr.envMap.value=Qe,Sr.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),xo&&(an.setValue(ee,"toneMappingExposure",v.toneMappingExposure),at.needsLights&&Ai(Sr,Pc),Fe&&he.fog===!0&&Ce.refreshFogUniforms(Sr,Fe),Ce.refreshMaterialUniforms(Sr,he,P,U,se),Cs.upload(ee,Ot(at),Sr,R)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Cs.upload(ee,Ot(at),Sr,R),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&an.setValue(ee,"center",le.center),an.setValue(ee,"modelViewMatrix",le.modelViewMatrix),an.setValue(ee,"normalMatrix",le.normalMatrix),an.setValue(ee,"modelMatrix",le.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let Vn=he.uniformsGroups;for(let Ic=0,a0=Vn.length;Ic<a0;Ic++)if(Q.isWebGL2){let Cf=Vn[Ic];L.update(Cf,br),L.bind(Cf,br)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return br}function Ai(N,ie){N.ambientLightColor.needsUpdate=ie,N.lightProbe.needsUpdate=ie,N.directionalLights.needsUpdate=ie,N.directionalLightShadows.needsUpdate=ie,N.pointLights.needsUpdate=ie,N.pointLightShadows.needsUpdate=ie,N.spotLights.needsUpdate=ie,N.spotLightShadows.needsUpdate=ie,N.rectAreaLights.needsUpdate=ie,N.hemisphereLights.needsUpdate=ie}function go(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(N,ie,ce){_e.get(N.texture).__webglTexture=ie,_e.get(N.depthTexture).__webglTexture=ce;let he=_e.get(N);he.__hasExternalTextures=!0,he.__hasExternalTextures&&(he.__autoAllocateDepthBuffer=ce===void 0,he.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(N,ie){let ce=_e.get(N);ce.__webglFramebuffer=ie,ce.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(N,ie=0,ce=0){C=N,A=ie,w=ce;let he=!0,le=null,Fe=!1,Ve=!1;if(N){let Qe=_e.get(N);Qe.__useDefaultFramebuffer!==void 0?(oe.bindFramebuffer(ee.FRAMEBUFFER,null),he=!1):Qe.__webglFramebuffer===void 0?R.setupRenderTarget(N):Qe.__hasExternalTextures&&R.rebindTextures(N,_e.get(N.texture).__webglTexture,_e.get(N.depthTexture).__webglTexture);let ot=N.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Ve=!0);let nt=_e.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(nt[ie])?le=nt[ie][ce]:le=nt[ie],Fe=!0):Q.isWebGL2&&N.samples>0&&R.useMultisampledRTT(N)===!1?le=_e.get(N).__webglMultisampledFramebuffer:Array.isArray(nt)?le=nt[ce]:le=nt,y.copy(N.viewport),I.copy(N.scissor),F=N.scissorTest}else y.copy(W).multiplyScalar(P).floor(),I.copy(k).multiplyScalar(P).floor(),F=$;if(oe.bindFramebuffer(ee.FRAMEBUFFER,le)&&Q.drawBuffers&&he&&oe.drawBuffers(N,le),oe.viewport(y),oe.scissor(I),oe.setScissorTest(F),Fe){let Qe=_e.get(N.texture);ee.framebufferTexture2D(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Qe.__webglTexture,ce)}else if(Ve){let Qe=_e.get(N.texture),ot=ie||0;ee.framebufferTextureLayer(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,Qe.__webglTexture,ce||0,ot)}S=-1},this.readRenderTargetPixels=function(N,ie,ce,he,le,Fe,Ve){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=_e.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ve!==void 0&&(Je=Je[Ve]),Je){oe.bindFramebuffer(ee.FRAMEBUFFER,Je);try{let Qe=N.texture,ot=Qe.format,nt=Qe.type;if(ot!==bn&&Oe.convert(ot)!==ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let it=nt===Oo&&(de.has("EXT_color_buffer_half_float")||Q.isWebGL2&&de.has("EXT_color_buffer_float"));if(nt!==rr&&Oe.convert(nt)!==ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_TYPE)&&!(nt===Ni&&(Q.isWebGL2||de.has("OES_texture_float")||de.has("WEBGL_color_buffer_float")))&&!it){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=N.width-he&&ce>=0&&ce<=N.height-le&&ee.readPixels(ie,ce,he,le,Oe.convert(ot),Oe.convert(nt),Fe)}finally{let Qe=C!==null?_e.get(C).__webglFramebuffer:null;oe.bindFramebuffer(ee.FRAMEBUFFER,Qe)}}},this.copyFramebufferToTexture=function(N,ie,ce=0){let he=Math.pow(2,-ce),le=Math.floor(ie.image.width*he),Fe=Math.floor(ie.image.height*he);R.setTexture2D(ie,0),ee.copyTexSubImage2D(ee.TEXTURE_2D,ce,0,0,N.x,N.y,le,Fe),oe.unbindTexture()},this.copyTextureToTexture=function(N,ie,ce,he=0){let le=ie.image.width,Fe=ie.image.height,Ve=Oe.convert(ce.format),Je=Oe.convert(ce.type);R.setTexture2D(ce,0),ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,ce.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,ce.unpackAlignment),ie.isDataTexture?ee.texSubImage2D(ee.TEXTURE_2D,he,N.x,N.y,le,Fe,Ve,Je,ie.image.data):ie.isCompressedTexture?ee.compressedTexSubImage2D(ee.TEXTURE_2D,he,N.x,N.y,ie.mipmaps[0].width,ie.mipmaps[0].height,Ve,ie.mipmaps[0].data):ee.texSubImage2D(ee.TEXTURE_2D,he,N.x,N.y,Ve,Je,ie.image),he===0&&ce.generateMipmaps&&ee.generateMipmap(ee.TEXTURE_2D),oe.unbindTexture()},this.copyTextureToTexture3D=function(N,ie,ce,he,le=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Fe=N.max.x-N.min.x+1,Ve=N.max.y-N.min.y+1,Je=N.max.z-N.min.z+1,Qe=Oe.convert(he.format),ot=Oe.convert(he.type),nt;if(he.isData3DTexture)R.setTexture3D(he,0),nt=ee.TEXTURE_3D;else if(he.isDataArrayTexture||he.isCompressedArrayTexture)R.setTexture2DArray(he,0),nt=ee.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,he.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,he.unpackAlignment);let it=ee.getParameter(ee.UNPACK_ROW_LENGTH),kt=ee.getParameter(ee.UNPACK_IMAGE_HEIGHT),Pn=ee.getParameter(ee.UNPACK_SKIP_PIXELS),Qt=ee.getParameter(ee.UNPACK_SKIP_ROWS),wi=ee.getParameter(ee.UNPACK_SKIP_IMAGES),Nt=ce.isCompressedTexture?ce.mipmaps[le]:ce.image;ee.pixelStorei(ee.UNPACK_ROW_LENGTH,Nt.width),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,Nt.height),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,N.min.x),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,N.min.y),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,N.min.z),ce.isDataTexture||ce.isData3DTexture?ee.texSubImage3D(nt,le,ie.x,ie.y,ie.z,Fe,Ve,Je,Qe,ot,Nt.data):ce.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ee.compressedTexSubImage3D(nt,le,ie.x,ie.y,ie.z,Fe,Ve,Je,Qe,Nt.data)):ee.texSubImage3D(nt,le,ie.x,ie.y,ie.z,Fe,Ve,Je,Qe,ot,Nt),ee.pixelStorei(ee.UNPACK_ROW_LENGTH,it),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,kt),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,Pn),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,Qt),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,wi),le===0&&he.generateMipmaps&&ee.generateMipmap(nt),oe.unbindTexture()},this.initTexture=function(N){N.isCubeTexture?R.setTextureCube(N,0):N.isData3DTexture?R.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?R.setTexture2DArray(N,0):R.setTexture2D(N,0),oe.unbindTexture()},this.resetState=function(){A=0,w=0,C=null,oe.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ch?"display-p3":"srgb",t.unpackColorSpace=pt.workingColorSpace===Wl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===yt?Nr:Ep}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Nr?yt:jt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Fu=class extends ko{};Fu.prototype.isWebGL1Renderer=!0;var pl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ml=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new H,zr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vo=class extends Sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_s,bo=new H,vs=new H,ys=new H,Ms=new Le,So=new Le,kp=new Ze,Va=new H,To=new H,Ha=new H,Yd=new Le,au=new Le,jd=new Le,gl=class extends Dt{constructor(e=new Vo){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Os(t,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new zr(n,3,0,!1)),_s.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=_s,this.material=e,this.center=new Le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),kp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-ys.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Ga(Va.set(-.5,-.5,0),ys,o,vs,r,s),Ga(To.set(.5,-.5,0),ys,o,vs,r,s),Ga(Ha.set(.5,.5,0),ys,o,vs,r,s),Yd.set(0,0),au.set(1,0),jd.set(1,1);let a=e.ray.intersectTriangle(Va,To,Ha,!1,bo);if(a===null&&(Ga(To.set(-.5,.5,0),ys,o,vs,r,s),au.set(0,1),a=e.ray.intersectTriangle(Va,Ha,To,!1,bo),a===null))return;let l=e.ray.origin.distanceTo(bo);l<e.near||l>e.far||t.push({distance:l,point:bo.clone(),uv:Lr.getInterpolation(bo,Va,To,Ha,Yd,au,jd,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ga(i,e,t,n,r,s){Ms.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(So.x=s*Ms.x-r*Ms.y,So.y=r*Ms.x+s*Ms.y):So.copy(Ms),i.copy(e),i.x+=So.x,i.y+=So.y,i.applyMatrix4(kp)}var Zd=new H,Jd=new Tt,Kd=new Tt,gy=new H,$d=new Ze,Wa=new H,lu=new Dn,Qd=new Ze,cu=new Fr,xl=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uf,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lu.copy(this.boundingSphere),lu.applyMatrix4(r),e.ray.intersectsSphere(lu)!==!1&&(Qd.copy(r).invert(),cu.copy(e.ray).applyMatrix4(Qd),!(this.boundingBox!==null&&cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,cu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===V0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Jd.fromBufferAttribute(r.attributes.skinIndex,e),Kd.fromBufferAttribute(r.attributes.skinWeight,e),Zd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Kd.getComponent(s);if(o!==0){let a=Jd.getComponent(s);$d.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(gy.copy(Zd).applyMatrix4($d),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Ho=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Go=class extends rn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=qt,u=qt,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ep=new Ze,xy=new Ze,_l=class i{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:xy;ep.multiplyMatrices(a,t[s]),ep.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Go(t,e,e,bn,Ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ho),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Br=class extends zt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new Ze,tp=new Ze,Xa=[],np=new Wn,_y=new Ze,Ao=new ct,wo=new Dn,vl=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,_y)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),np.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(np)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),wo.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),e.ray.intersectsSphere(wo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bs),tp.multiplyMatrices(n,bs),Ao.matrixWorld=tp,Ao.raycast(e,Xa);for(let o=0,a=Xa.length;o<a;o++){let l=Xa[o];l.instanceId=s,l.object=this,t.push(l)}Xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Wo=class extends Sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ip=new H,rp=new H,sp=new Ze,uu=new Fr,qa=new Dn,Fs=class extends Dt{constructor(e=new _t,t=new Wo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ip.fromBufferAttribute(t,r-1),rp.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ip.distanceTo(rp);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),qa.radius+=s,e.ray.intersectsSphere(qa)===!1)return;sp.copy(r).invert(),uu.copy(e.ray).applyMatrix4(sp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new H,u=new H,h=new H,f=new H,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),M=Math.min(g.count,o.start+o.count);for(let v=p,b=M-1;v<b;v+=d){let A=g.getX(v),w=g.getX(v+1);if(c.fromBufferAttribute(m,A),u.fromBufferAttribute(m,w),uu.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(f);S<e.near||S>e.far||t.push({distance:S,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),M=Math.min(m.count,o.start+o.count);for(let v=p,b=M-1;v<b;v+=d){if(c.fromBufferAttribute(m,v),u.fromBufferAttribute(m,v+1),uu.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},op=new H,ap=new H,yl=class extends Fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)op.fromBufferAttribute(t,r),ap.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+op.distanceTo(ap);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ml=class extends Fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xo=class extends Sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lp=new Ze,zu=new Fr,Ya=new Dn,ja=new H,bl=class extends Dt{constructor(e=new _t,t=new Xo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),Ya.radius+=s,e.ray.intersectsSphere(Ya)===!1)return;lp.copy(r).invert(),zu.copy(e.ray).applyMatrix4(lp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);ja.fromBufferAttribute(h,m),cp(ja,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ja.fromBufferAttribute(h,g),cp(ja,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function cp(i,e,t,n,r,s,o){let a=zu.distanceSqToPoint(i);if(a<t){let l=new H;zu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var zs=class extends rn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Le:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new H,r=[],s=[],o=[],a=new H,l=new Ze;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Yt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Yt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qo=class extends Xn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new Le,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bu=class extends qo{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Za=new H,hu=new fh,fu=new fh,du=new fh,kr=class extends Xn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Za.subVectors(r[0],r[1]).add(r[0]),c=Za);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Za.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Za),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),hu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),fu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),du.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),fu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),du.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(hu.calc(l),fu.calc(l),du.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function up(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function vy(i,e){let t=1-i;return t*t*e}function yy(i,e){return 2*(1-i)*i*e}function My(i,e){return i*i*e}function Do(i,e,t,n){return vy(i,e)+yy(i,t)+My(i,n)}function by(i,e){let t=1-i;return t*t*t*e}function Sy(i,e){let t=1-i;return 3*t*t*i*e}function Ty(i,e){return 3*(1-i)*i*i*e}function Ay(i,e){return i*i*i*e}function No(i,e,t,n,r){return by(i,e)+Sy(i,t)+Ty(i,n)+Ay(i,r)}var Sl=class extends Xn{constructor(e=new Le,t=new Le,n=new Le,r=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(No(e,r.x,s.x,o.x,a.x),No(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ku=class extends Xn{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(No(e,r.x,s.x,o.x,a.x),No(e,r.y,s.y,o.y,a.y),No(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends Xn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vu=class extends Xn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Xn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Do(e,r.x,s.x,o.x),Do(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends Xn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Do(e,r.x,s.x,o.x),Do(e,r.y,s.y,o.y),Do(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(up(a,l.x,c.x,u.x,h.x),up(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Le().fromArray(r))}return this}},Hu=Object.freeze({__proto__:null,ArcCurve:Bu,CatmullRomCurve3:kr,CubicBezierCurve:Sl,CubicBezierCurve3:ku,EllipseCurve:qo,LineCurve:Tl,LineCurve3:Vu,QuadraticBezierCurve:Al,QuadraticBezierCurve3:wl,SplineCurve:El}),Gu=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Hu[r.type]().fromJSON(r))}return this}},Wu=class extends Gu{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tl(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Al(this.currentPoint.clone(),new Le(e,t),new Le(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Sl(this.currentPoint.clone(),new Le(e,t),new Le(n,r),new Le(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new El(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new qo(e,t,n,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xu=class i extends _t{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Yt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new H,f=new Le,d=new H,g=new H,x=new H,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=t;M++){let v=n+M*u*r,b=Math.sin(v),A=Math.cos(v);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*b,h.y=e[w].y,h.z=e[w].x*A,o.push(h.x,h.y,h.z),f.x=M/t,f.y=w/(e.length-1),a.push(f.x,f.y);let C=l[3*w+0]*b,S=l[3*w+1],_=l[3*w+0]*A;c.push(C,S,_)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let b=v+M*e.length,A=b,w=b+e.length,C=b+e.length+1,S=b+1;s.push(A,w,S),s.push(C,S,w)}this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Rl=class i extends Xu{constructor(e=1,t=1,n=4,r=8){let s=new Wu;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Cl=class i extends _t{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new H,u=new Le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Un=class i extends _t{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function M(){let b=new H,A=new H,w=0,C=(t-e)/n;for(let S=0;S<=s;S++){let _=[],y=S/s,I=y*(t-e)+e;for(let F=0;F<=r;F++){let B=F/r,D=B*l+a,O=Math.sin(D),U=Math.cos(D);A.x=I*O,A.y=-y*n+m,A.z=I*U,h.push(A.x,A.y,A.z),b.set(O,C,U).normalize(),f.push(b.x,b.y,b.z),d.push(B,1-y),_.push(g++)}x.push(_)}for(let S=0;S<r;S++)for(let _=0;_<s;_++){let y=x[_][S],I=x[_+1][S],F=x[_+1][S+1],B=x[_][S+1];u.push(y,I,B),u.push(I,F,B),w+=6}c.addGroup(p,w,0),p+=w}function v(b){let A=g,w=new Le,C=new H,S=0,_=b===!0?e:t,y=b===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let I=g;for(let F=0;F<=r;F++){let D=F/r*l+a,O=Math.cos(D),U=Math.sin(D);C.x=_*U,C.y=m*y,C.z=_*O,h.push(C.x,C.y,C.z),f.push(0,y,0),w.x=O*.5+.5,w.y=U*.5*y+.5,d.push(w.x,w.y),g++}for(let F=0;F<r;F++){let B=A+F,D=I+F;b===!0?u.push(D,D+1,B):u.push(D+1,D,B),S+=3}c.addGroup(p,S,b===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pl=class i extends Un{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ll=class i extends _t{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(s.slice(),3)),this.setAttribute("uv",new Ke(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new H,b=new H,A=new H;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],b),d(t[w+2],A),l(v,b,A,M)}function l(M,v,b,A){let w=A+1,C=[];for(let S=0;S<=w;S++){C[S]=[];let _=M.clone().lerp(b,S/w),y=v.clone().lerp(b,S/w),I=w-S;for(let F=0;F<=I;F++)F===0&&S===w?C[S][F]=_:C[S][F]=_.clone().lerp(y,F/I)}for(let S=0;S<w;S++)for(let _=0;_<2*(w-S)-1;_++){let y=Math.floor(_/2);_%2===0?(f(C[S][y+1]),f(C[S+1][y]),f(C[S][y])):(f(C[S][y+1]),f(C[S+1][y+1]),f(C[S+1][y]))}}function c(M){let v=new H;for(let b=0;b<s.length;b+=3)v.x=s[b+0],v.y=s[b+1],v.z=s[b+2],v.normalize().multiplyScalar(M),s[b+0]=v.x,s[b+1]=v.y,s[b+2]=v.z}function u(){let M=new H;for(let v=0;v<s.length;v+=3){M.x=s[v+0],M.y=s[v+1],M.z=s[v+2];let b=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(b,1-A)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){let v=o[M+0],b=o[M+2],A=o[M+4],w=Math.max(v,b,A),C=Math.min(v,b,A);w>.9&&C<.1&&(v<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function d(M,v){let b=M*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function g(){let M=new H,v=new H,b=new H,A=new H,w=new Le,C=new Le,S=new Le;for(let _=0,y=0;_<s.length;_+=9,y+=6){M.set(s[_+0],s[_+1],s[_+2]),v.set(s[_+3],s[_+4],s[_+5]),b.set(s[_+6],s[_+7],s[_+8]),w.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),S.set(o[y+4],o[y+5]),A.copy(M).add(v).add(b).divideScalar(3);let I=m(A);x(w,y+0,M,I),x(C,y+2,v,I),x(S,y+4,b,I)}}function x(M,v,b,A){A<0&&M.x===1&&(o[v]=M.x-1),b.x===0&&b.z===0&&(o[v]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Bs=class i extends Ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Il=class i extends Ll{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ks=class i extends _t{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/r,d=new H,g=new Le;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let p=s+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<r;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,v=M,b=M+n+1,A=M+n+2,w=M+1;a.push(v,b,w),a.push(b,A,w)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vs=class i extends _t{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new H,f=new H,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],v=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let w=A/t;h.x=-e*Math.cos(r+w*s)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(r+w*s)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(w+b,1-v),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let v=u[p][M+1],b=u[p][M],A=u[p+1][M],w=u[p+1][M+1];(p!==0||o>0)&&d.push(v,b,w),(p!==n-1||l<Math.PI)&&d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vr=class i extends _t{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new H,h=new H,f=new H;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,M=(r+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Dl=class i extends _t{constructor(e=new wl(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Le,u=new H,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),M(),p()}function m(v){u=e.getPointAt(v/t,u);let b=o.normals[v],A=o.binormals[v];for(let w=0;w<=r;w++){let C=w/r*Math.PI*2,S=Math.sin(C),_=-Math.cos(C);l.x=_*b.x+S*A.x,l.y=_*b.y+S*A.y,l.z=_*b.z+S*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let b=1;b<=r;b++){let A=(r+1)*(v-1)+(b-1),w=(r+1)*v+(b-1),C=(r+1)*v+b,S=(r+1)*(v-1)+b;g.push(A,w,S),g.push(w,C,S)}}function M(){for(let v=0;v<=t;v++)for(let b=0;b<=r;b++)c.x=v/t,c.y=b/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Hu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ct=class extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rp,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends Ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ja(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ey(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function hp(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function Vp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var ar=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qu=class extends ar{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ss,endingEnd:Ss}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ts:s=e,a=2*t-n;break;case Qa:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ts:o=e,l=2*n-t;break;case Qa:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,b=d*m-d*x;for(let A=0;A!==a;++A)s[A]=p*o[u+A]+M*o[c+A]+v*o[l+A]+b*o[h+A];return s}},Nl=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},Yu=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case Or:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&wy(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===zc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Or;var lr=class extends Yn{};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Ds;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Yn{};Ul.prototype.ValueTypeName="color";var Fi=class extends Yn{};Fi.prototype.ValueTypeName="number";var ju=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Wt.slerpFlat(s,0,o,c-a,o,c,l);return s}},mi=class extends Yn{InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}};mi.prototype.ValueTypeName="quaternion";mi.prototype.DefaultInterpolation=Or;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Yn{};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Ds;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Yn{};zi.prototype.ValueTypeName="vector";var Hs=class{constructor(e,t=-1,n,r=lh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ii(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Cy(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Yn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=Ey(l);l=hp(l,1,u),c=hp(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Fi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];Vp(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let M=0;M!==f[g].morphTargets.length;++M){let v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}r.push(new Fi(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(zi,d+".position",f,"pos",r),n(mi,d+".quaternion",f,"rot",r),n(zi,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Ry(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return Ul;case"quaternion":return mi;case"bool":case"boolean":return lr;case"string":return cr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Cy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ry(i.type);if(i.times===void 0){let t=[],n=[];Vp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var tr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Zu=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},Py=new Zu,Bi=class{constructor(e){this.manager=e!==void 0?e:Py,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},Ju=class extends Error{constructor(e,t){super(e),this.response=t}},Yo=class extends Bi{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=tr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:r});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ii[e],h=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){M();function M(){h.read().then(({done:v,value:b})=>{if(v)p.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,C=u.length;w<C;w++){let S=u[w];S.onProgress&&S.onProgress(A)}p.enqueue(b),M()}})}}});return new Response(m)}else throw new Ju(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{tr.add(e,c);let u=Ii[e];delete Ii[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Ii[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ku=class extends Bi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=tr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Fo("img");function l(){u(),tr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Gs=class extends Bi{constructor(e){super(e)}load(e,t,n,r){let s=new rn,o=new Ku(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ws=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ol=class extends Ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pu=new Ze,fp=new H,dp=new H,jo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;fp.setFromMatrixPosition(e.matrixWorld),t.position.copy(fp),dp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dp),t.updateMatrixWorld(),pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$u=class extends jo{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ns*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Fl=class extends Ws{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new $u}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pp=new Ze,Eo=new H,mu=new H,Qu=class extends jo{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Eo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Eo),mu.copy(n.position),mu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(mu),n.updateMatrixWorld(),r.makeTranslation(-Eo.x,-Eo.y,-Eo.z),pp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pp)}},zl=class extends Ws{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},eh=class extends jo{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new eh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ur=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Bl=class extends Bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=tr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return tr.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),tr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});tr.add(e,l),s.manager.itemStart(e)}};var th=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){Wt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let o=this._workIndex*s;Wt.multiplyQuaternionsFlat(e,o,e,t,e,n),Wt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){let o=1-r;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*r}}},dh="\\[\\]\\.:\\/",Ly=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Iy="[^"+dh.replace("\\.","")+"]",Dy=/((?:WC+[\/:])*)/.source.replace("WC",ph),Ny=/(WCOD+)?/.source.replace("WCOD",Iy),Uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Fy=new RegExp("^"+Dy+Ny+Uy+Oy+"$"),zy=["material","materials","bones","map"],nh=class{constructor(e,t,n){let r=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ly,"")}static parseTrackName(e){let t=Fy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);zy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=nh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ih=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:Ss,endingEnd:Ss};for(let c=0;c!==o;++c){let u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=K0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Q0:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case lh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,o=n===$0;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===J0){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){let a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Ts,r.endingEnd=Ts):(e?r.endingStart=this.zeroSlopeAtStart?Ts:Ss:r.endingStart=Qa,t?r.endingEnd=this.zeroSlopeAtEnd?Ts:Ss:r.endingEnd=Qa)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},By=new Float32Array(1),kl=class extends Oi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let f=r[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;g=new th(St.create(n,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Nl(new Float32Array(2),new Float32Array(2),1,By),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,o=typeof e=="string"?Hs.findByName(r,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=lh),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new ih(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?Hs.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Vl=class{constructor(e,t,n=0,r=1/0){this.ray=new Fr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return rh(e,this,n,t),n.sort(mp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)rh(e[r],this,n,t);return n.sort(mp),n}};function mp(i,e){return i.distance-e.distance}function rh(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)rh(r[s],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ys=Object.fromEntries([["port","Port Calderhook","P",-260,-170,0,16,12],["farm","Copperhay","C",-324,-425,-16,0,21],["lake","Lake Aldercrest","A",-305,-728,-16,0,34],["beach","Doraluna Beach","L",412,-284,16,0,16]].map(([i,e,t,n,r,s,o,a],l)=>[i,{id:i,name:e,short:e,icon:t,cx:n,cz:r,dx:s,dz:o,time:a,x:n+s,z:r+o,face:Math.atan2(s,o),bit:1<<l,task:"Explorer "+e,act:"Voir la halte"}])),Tn=Object.values(Ys),js=Tn.map(i=>[i.cx+i.dx*1.45,i.cz+i.dz*1.45,i.dx?9:18,i.dx?18:9,8,"station"]),xi=[[[0,-46],[0,-83],[-12,-123],[-63,-148],[-130,-165],[-205,-170],[-260,-170],[-299,-173],[-332,-201],[-345,-266],[-319,-330],[-324,-381],[-324,-425],[-324,-469],[-288,-548],[-332,-617],[-305,-681],[-305,-728]],[[142,-46],[142,-87],[161,-125],[217,-149],[308,-158],[374,-186],[410,-218],[412,-251],[412,-284]]].map((i,e)=>{let t=new kr(i.map(([n,r])=>new H(n,0,r)));return t.arcLengthDivisions=1200,t.getSpacedPoints(Math.ceil(t.getLength()/5)).map(({x:n,z:r},s)=>({x:n,z:r,i:s,j:e}))}),ql=new Map,Hp=(i,e)=>Math.floor(i/32)*1024+Math.floor(e/32);for(let i of xi)for(let e of i)for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++){let r=Hp(e.x+32*t,e.z+32*n);ql.has(r)||ql.set(r,[]),ql.get(r).push(e)}function mh(i,e){let t=1/0,n;for(let r of ql.get(Hp(i,e))||[]){let s=(i-r.x)**2+(e-r.z)**2;s<t&&(n=r,t=s)}return n}function hr(i,e,t=!1){let n=mh(i,e);if(!n)return 1/0;let r=1/0;for(let s of[n.i-1,n.i+1]){let o=xi[n.j][s];if(!o)continue;let a=o.x-n.x,l=o.z-n.z,c=i-n.x,u=e-n.z,h=Math.min(1,Math.max(0,(a*c+l*u)/(a*a+l*l)));r=Math.min(r,Math.hypot(c-h*a,u-h*l)-(t?8.1:n.j?5:6))}for(let s of Tn)r=Math.min(r,Math.hypot(i-s.cx,e-s.cz)-(t?31.5:13.5));return r}function Gp(i,e){return Tn.find(t=>Math.hypot(i-t.cx,e-t.cz)<40)?.name||(i>85?"Viaduc de Doraluna":e<-506?"Route des cimes":e<-246?"Vall\xE9e de Copperhay":"Route du port")}function Yl(i,e,t,n){if(!e)return[];if(i.z>=-48&&e.z>=-48)return t(i,e);let r=i.z<-48?mh(i.x,i.z):null,s=e.z<-48?mh(e.x,e.z):null,o=[];r&&s&&r.j===s.j?(o=xi[r.j].slice(Math.min(r.i,s.i),Math.max(r.i,s.i)+1),r.i>s.i&&o.reverse()):(r&&o.push(...xi[r.j].slice(0,r.i+1).reverse()),s&&o.push(...xi[s.j].slice(0,s.i+1)));let a=[],l=i;for(let c of[...o,e]){if(c!==e&&n&&!n(c.x,c.z))continue;let u=n||l.z>=-46&&c.z>=-46?t(l,c):[c];if(!u.length)return[];a.push(...u),l=c}return a}var gh=i=>Tn.filter(e=>i.stamps&e.bit).length;function Wp(i,e,t,n){return!i.ticket||i.home||e.seat||e.door||Math.hypot(t.x-i.x,t.z-i.z)>1.8||!!t.bit==!!n.bit?!1:(Object.assign(i,{x:n.x,z:n.z,angle:n.face??-Math.PI/2,mins:i.mins+(t.time||n.time)}),i.yaw=Math.PI-i.angle,!0)}function xh(i,e,t,n,r){i.beginPath();for(let s of t)i.lineTo(...e(s.x,s.z));i.lineWidth=n,i.strokeStyle=r,i.stroke()}function Zs(i,e,t,n,r){i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()}function _h(i,e,t,n=!1){i.save(),i.lineCap=i.lineJoin="round",n&&xh(i,e,xi[0],85*t,"#7eb7a2");for(let r of Tn)Zs(i,...e(r.cx,r.cz),32*t,"#e1c49b");for(let[r,s]of[[17,"#e1c49b"],[11,"#58616a"],[.45,"#ffe4a8"]]){for(let o of xi)xh(i,e,o,r*t,s);if(r===11)for(let o of Tn)Zs(i,...e(o.cx,o.cz),13.55*t,s)}i.fillStyle="#884838";for(let[r,s,o,a]of js)i.fillRect(...e(r-o/2,s-a/2),o*t,a*t);i.restore()}function Xp(i,e,t,n,r,s){let o=i.getContext("2d"),a=.94,l=(u,h)=>[484+(u-28)*a,434+(h+355)*a];o.fillStyle="#145663",o.fillRect(0,0,968,868),_h(o,l,a,!0),o.fillStyle="#dfbf94",o.fillRect(...l(-33,-50),192*a,99*a),n?.length&&xh(o,l,[e,...n],5,"#ffcc57");let c=[...Tn,{name:"Miraluz",x:63,z:0,icon:"M"}];o.font="bold 30px sans-serif",o.textBaseline="middle";for(let u of c){let[h,f]=l(u.x,u.z),d=u.x<0?1:-1;Zs(o,h,f,27,"#102b36"),Zs(o,h,f,23,u.id===t?"#ffcd56":"#fff1cc"),o.textAlign="center",o.fillStyle="#102b36",o.fillText(e.stamps&u.bit?"\u2713":u.icon,h,f+2),o.textAlign=d===1?"left":"right",o.lineWidth=9,o.strokeStyle="#123642",o.fillStyle="#fff1cc",o.strokeText(u.name,h+d*36,f),o.fillText(u.name,h+d*36,f)}Zs(o,...l(e.x,e.z),11,"#122c36"),Zs(o,...l(e.x,e.z),8,"#69ffe7"),i.onclick=u=>{let h=i.getBoundingClientRect();for(let f of c){let[d,g]=l(f.x,f.z),x=((u.clientX-h.left)*968/h.width-d)*(f.x<0?1:-1);if(Math.abs((u.clientY-h.top)*868/h.height-g)<39&&x>=-36&&x<44+o.measureText(f.name).width)return f.id?r(f.id):s()}}}function Hr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new _t,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=qp(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=qp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function qp(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.array.length}let o=new e(s),a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;let l=new zt(o,t,n);return r!==void 0&&(l.gpuType=r),l}function vh(i,e){if(e===wp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Zo||e===Gl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Zo)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var jl=class extends Bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Bh(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ur.extractUrlBase(e);o=ur.resolveURL(c,this.path)}else o=ur.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Yo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Kp){try{o[ft.KHR_BINARY_GLTF]=new kh(e)}catch(h){r&&r(h);return}s=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Yh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case ft.KHR_MATERIALS_UNLIT:o[h]=new Th;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[h]=new Vh(s,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[h]=new Hh;break;case ft.KHR_MESH_QUANTIZATION:o[h]=new Gh;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function ky(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Sh=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new He(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],jt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Xs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zl(u),c.distance=h;break;case"spot":c=new Fl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,dr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Th=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){let r=[];e.color=new He(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,yt))}return Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},wh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(a,a)}return Promise.all(s)}},Eh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Rh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,yt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Ch=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Ph=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],jt),Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Ih=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],jt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,yt)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Oh=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Fh=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},zh=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},Bh=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let x=new Ze,m=new H,p=new Wt,M=new H(1,1,1),v=new vl(g.geometry,g.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&M.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,x.compose(m,p,M));for(let b in l)if(b==="_COLOR_0"){let A=l[b];v.instanceColor=new Br(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);Dt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Kp="glTF",Jo=12,Yp={JSON:1313821514,BIN:5130562},kh=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Kp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Jo,s=new DataView(e,Jo),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Yp.JSON){let c=new Uint8Array(e,Jo+o,a);this.content=n.decode(c)}else if(l===Yp.BIN){let c=Jo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Xh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Xh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Js[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(d)},a,c,jt,f)})})}},Hh=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Gh=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},Zl=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,M=1-m,v=p-f+h;for(let b=0;b!==a;b++){let A=o[x+b+a],w=o[x+b+l]*u,C=o[g+b+a],S=o[g+b]*u;s[b]=M*A+v*w+m*C+p*S}return s}},Vy=new Wt,Wh=class extends Zl{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Vy.fromArray(s).normalize().toArray(s),s}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jp={9728:qt,9729:nn,9984:$a,9985:oh,9986:Ro,9987:pi},Zp={33071:gn,33648:Uo,10497:ri},yh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hy={CUBICSPLINE:void 0,LINEAR:Or,STEP:Ds},Mh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Gy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),i.DefaultMaterial}function Gr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function dr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Wy(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Xy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function qy(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bh(t.attributes):e=i.indices+":"+bh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+bh(i.targets[n]);return e}function bh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function qh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Yy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var jy=new Ze,Yh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ky,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,s=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||r&&s<98?this.textureLoader=new Gs(this.options.manager):this.textureLoader=new Bl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Gr(s,a,r),dr(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(ur.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=yh[r.type],a=Js[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new zt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=yh[r.type],c=Js[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(d&&d!==h){let p=Math.floor(f/d),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,v=t.cache.get(M);v||(x=new c(a,p*d,r.count*d/u),v=new Os(x,d/u),t.cache.add(M,v)),m=new zr(v,l,f%d/u,g)}else a===null?x=new c(r.count*l):x=new c(a,f,r.count*l),m=new zt(x,l,g);if(r.sparse!==void 0){let p=yh.SCALAR,M=Js[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,A=new M(o[1],v,r.sparse.count*p),w=new c(o[2],b,r.sparse.count*l);a!==null&&(m=new zt(m.array.slice(),m.itemSize,m.normalized));for(let C=0,S=A.length;C<S;C++){let _=A[C];if(m.setX(_,w[C*l]),l>=2&&m.setY(_,w[C*l+1]),l>=3&&m.setZ(_,w[C*l+2]),l>=4&&m.setW(_,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=jp[f.magFilter]||nn,u.minFilter=jp[f.minFilter]||pi,u.wrapS=Zp[f.wrapS]||ri,u.wrapT=Zp[f.wrapT]||ri,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new rn(x);m.needsUpdate=!0,f(m)}),t.load(ur.resolveURL(h,s.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),h.userData.mimeType=o.mimeType||Yy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Xo,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wo,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ct}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let h=r[ft.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],jt),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,yt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ht);let u=s.alphaMode||Mh.OPAQUE;if(u===Mh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Mh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Mt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Le(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Mt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Mt){let h=s.emissiveFactor;a.emissive=new He().setRGB(h[0],h[1],h[2],jt)}return s.emissiveTexture!==void 0&&o!==Mt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,yt)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),dr(h,s),t.associations.set(h,{materials:e}),s.extensions&&Gr(r,h,s),h})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Jp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=qy(c),h=r[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Jp(new _t,c,t),r[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Gy(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=o[d],p,M=c[d];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new xl(x,M):new ct(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===jn.TRIANGLE_STRIP?p.geometry=vh(p.geometry,Gl):m.mode===jn.TRIANGLE_FAN&&(p.geometry=vh(p.geometry,Zo));else if(m.mode===jn.LINES)p=new yl(x,M);else if(m.mode===jn.LINE_STRIP)p=new Fs(x,M);else if(m.mode===jn.LINE_LOOP)p=new Ml(x,M);else if(m.mode===jn.POINTS)p=new bl(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Xy(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),dr(p,s),m.extensions&&Gr(r,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Gr(r,h[0],s),h[0];let f=new mt;s.extensions&&Gr(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(Pp.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new or(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),dr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Ze;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _l(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],g=r.samplers[d.sampler],x=d.target,m=x.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,M=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let M=0,v=f.length;M<v;M++){let b=f[M],A=d[M],w=g[M],C=x[M],S=m[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let _=n._createAnimationTracks(b,A,w,C,S);if(_)for(let y=0;y<_.length;y++)p.push(_[y])}return new Hs(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,jy)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new Ho:c.length>1?u=new mt:c.length===1?u=c[0]:u=new Dt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),dr(u,s),s.extensions&&Gr(n,u,s),s.matrix!==void 0){let h=new Ze;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new mt;n.name&&(s.name=r.createUniqueName(n.name)),dr(s,n),n.extensions&&Gr(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof Sn||f instanceof rn)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];fr[s.path]===fr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(fr[s.path]){case fr.weights:c=Fi;break;case fr.rotation:c=mi;break;case fr.position:case fr.scale:c=zi;break;default:n.itemSize===1?c=Fi:c=zi;break}let u=r.interpolation!==void 0?Hy[r.interpolation]:Or,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+fr[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=qh(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof mi?Wh:Zl;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Zy(i,e,t){let n=e.attributes,r=new Wn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new H(l[0],l[1],l[2]),new H(c[0],c[1],c[2])),a.normalized){let u=qh(Js[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new H,l=new H;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=qh(Js[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new Dn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function Jp(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Xh[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return pt.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),dr(i,e),Zy(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Wy(i,e.targets,t):i})}var Ko=158,_i=[52,96,142],ki=[[-41,4],[-19.75,4.25],[17,4.5],[39.5,4]],pr=[[38,-35,11,18,14,"hotel"],[39,-2,10,19,9,"salon"],[38,34,11,19,10,"cafe"],[66,-30.5,13,9,10,"florist"],[82,-30.5,14,9,17,"suites"],[73,7,23,7,5.5,"market"],[73,-6,5.4,5.4,2.4,"fountain"],[66,28.5,12,10,8,"bakery"],[82,28.5,13,10,13,"post"],[119,-30.5,27,9.5,7,"gym"],[111,-1.5,13,19,22,"bank"],[128,-1.5,12,19,10,"auto"],[119,29,28,10,12,"radio"],[153,-30,7,22,15,"east"],[153,-1,7,17,19,"east"],[153,30,7,24,11,"east"]],Kl=[..._i.flatMap(i=>[-25.6,23.1].map(e=>[i-6.2,e,.17,.17,6,"lamp"])),...[-1,1].flatMap(i=>[[73+i*5.87,3.01,9.32,1.08,1.25,"fruit"],[119+i*5.7,-25.1,.56,.56,2.1,"bag"]])],Vi=[36,44,60,86,104,135,148].flatMap(i=>[-13.65,10.96].map(e=>[i,e])),Jh=(i,e)=>e<-48?Gp(i,e):i<32?"Front de mer":i<96?"Las Flores":"Santa Luz",Kh={market:{x:73,z:1.55,name:"March\xE9 Las Flores",short:"March\xE9",icon:"F",task:"Retrouver Rosa au march\xE9",act:"Parler \xE0 Rosa",face:0},gym:{x:119,z:-24.5,name:"Boxe Santa Luz",short:"Boxe",icon:"G",task:"R\xE9cup\xE9rer la cassette",act:"Voir le coach",face:Math.PI},radio:{x:119,z:22.8,name:"Radio Sol 97.7",short:"Radio",icon:"S",task:"Livrer la cassette \xE0 Radio Sol",act:"Sonner au studio",face:0}};function Qp(i,e){if(e<-48)return hr(i,e);let t=Math.min(Math.abs(i)-6,Math.abs(e-17)-4.5,Math.abs(e+19.75)-4.25,Math.max(Math.abs(Math.abs(i)-27.18)-2.11,-19.75-e,e-17));return i<44?t:Math.min(t,Math.abs(i-52)-5,Math.abs(i-96)-5,Math.abs(i-142)-5,Math.max(52-i,i-142,Math.min(Math.abs(e+41),Math.abs(e-39.5))-4))}var $h=[];function jh(i,e,t,n){$h.push([{x:i,z:e},{x:t,z:n}])}var Jl=[-27.18,0,27.18,..._i];for(let[i]of ki){let e=i===-41||i===39.5;for(let t=e?3:0;t<Jl.length-1;t++)jh(Jl[t],i,Jl[t+1],i);e||jh(142,i,148,i)}for(let i of Jl){let e=i===0?[-46,-19.75,17,46]:i<32?[-19.75,17]:[-41,-19.75,17,39.5];for(let t=1;t<e.length;t++)jh(i,e[t-1],i,e[t])}var Zh=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function $p(i){let e,t=1/0;for(let n of $h){let[r,s]=n,o={x:Math.min(s.x,Math.max(r.x,i.x)),z:Math.min(s.z,Math.max(r.z,i.z))},a=Zh(o,i);a<t&&(t=a,e={pair:n,q:o})}return e}function $o(i,e){return Yl(i,e,Jy)}function Jy(i,e){if(!e)return[];let t=$p(i),n=$p(e===Kh.market?{x:i.x<75?52:96,z:1.55}:e);if(t.pair===n.pair)return[t.q,n.q,e];let r=a=>a.x+":"+a.z,s=new Set,o=[{p:t.q,c:0,path:[]}];for(;o.length;){o.sort((u,h)=>h.c-u.c);let{p:a,c:l,path:c}=o.pop();if(!s.has(r(a))){if(s.add(r(a)),c=[...c,a],a===n.q||Zh(a,n.q)<.001)return[...c,e];for(let u of $h)if(!(!(a===t.q&&u===t.pair)&&!u.some(h=>r(h)===r(a))))for(let h of u===n.pair?[n.q]:u)s.has(r(h))||o.push({p:h,c:l+Zh(a,h),path:c})}}return[]}var Bt={motel:{x:-11.65,z:-1.6,name:"Motel Palmera",short:"Motel",icon:"M",task:"Trouver une chambre",act:"Entrer au motel",price:24},phone:{x:10,z:-10.5,name:"Cabine t\xE9l\xE9phonique",short:"Cabine",icon:"T",task:"Appeler la maison",act:"D\xE9crocher"},vinyl:{x:11.55,z:-34,name:"Disques Mar\xE9a",short:"Disquaire",icon:"D",task:"Chercher du travail",act:"Parler \xE0 In\xE9s"},diner:{x:11.6,z:4.7,name:"Diner Bluebird",short:"Diner",icon:"R",task:"Manger au Bluebird",act:"Lire le menu",price:6},station:{x:-11.6,z:33,name:"Gare routi\xE8re",short:"Gare",icon:"B",task:"Acheter le pass",act:"Au guichet",price:10},pier:{x:-30,z:17,name:"Quai des P\xE9licans",short:"Quai",icon:"Q",task:"Regarder la baie",act:"Sur le quai"},...Kh,...Ys},mr=[[-18.8,34,11.6,23,5.1,"depot"],[-19,-1.7,12,25,9.3,"motel"],[-19,-35.7,12,19,12,"club"],[19,34.1,12,22,10,"cinema"],[18.4,5.1,10.8,12.4,4.7,"diner"],[19,-8.7,12,11,8.4,"bar"],[19,-35.7,12,19,7.4,"shop"]],An=[[-4.7,38,2.1,10.4,"bus"],[-4.74,24,1.96,4.85,0],[-4.74,7.6,1.96,4.85,2],[-4.74,-11,1.96,4.85,3],[4.74,-2.5,1.96,4.85,1],[4.74,-37.4,1.96,4.85,4],[4.74,31,1.96,4.85,0],[-4.74,-30,1.96,4.85,5],[4.74,42,1.96,4.85,2]],On=An.map(i=>[...i]),Zn=[],gr=[];for(let i of[-1,1]){for(let e of[-44,-32,-14,0,10,26,43])Zn.push([i*6.92,e+.38*i]);for(let e of[-38,-7,7,31])gr.push([i*6.42,e]);for(let e of[-45,-39,-28,-12,-4,6,25,35,44])Zn.push([i*(Math.abs(e)<14?30.9:28.7),e+.5*i])}var Wr=[[-8.3,29],[-8.3,-10.9],[8.3,37],[8.3,-30],[-29.7,5],[-29.7,-8]],Ks=[...js,...mr,...pr,...Kl,...Vi.map(([i,e])=>[i,e,.56,.56]),...An,...Zn.map(([i,e])=>[i,e,.56,.56]),...gr.map(([i,e])=>[i,e,.29,.29]),...Wr.map(([i,e])=>[i,e,.68,2.05]),[11.15,-10.52,1,1.1],[12.35,1,1.25,1.55],[12.35,8.5,1.25,1.55],[-11.65,5.6,.4,.4],[-11.65,-.9,.4,.4],[-11.65,-10.9,.4,.4],...Array.from({length:6},(i,e)=>[11.3,-49+e*17,.22,.22])],$l=[[-1,-1.98,.16,3.05],[-1,2.6,.16,1.96],[-4.75,-1.45,1.95,3.03],[-2.78,-2.42,1.6,1],[-5,1.6,1.25,.76],[2.46,-2.6,6.1,1.25],[2,-.5,2.25,1.25],[5.3,-1.36,1.2,1.2],[-1.72,-1.7,.42,.42]],Qh=[[-2.75,-1.05,"Ouvrir le carnet bleu","Lire"],[-3.88,1.45,"Fermer le sac de sport","Fermer le sac"],[2,.82,"Prendre le caf\xE9 avec maman","S\u2019asseoir"],[4.28,-.48,"D\xE9crocher le t\xE9l\xE9phone rouge","D\xE9crocher"],[5,1.75,"Dire au revoir et partir","Ouvrir la porte"]].map(([i,e,t,n])=>({x:i,z:e,task:t,act:n,icon:"\u2726",name:t})),rt=(i,e,t)=>Math.max(e,Math.min(t,i)),At=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),bt=(i,e,t)=>i+(e-i)*t,Fn=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t;function hn(i,e,t=!1,n=t?.25:.31){if(!t&&e<-48){if(hr(i,e,!0)>0)return!1}else if(i<(t?-5.55:-31.1)||i>(t?5.55:Ko)||Math.abs(e)>(t?3.04:48))return!1;for(let r of t?$l:Ks)if(Math.abs(i-r[0])<r[2]*.5+n&&Math.abs(e-r[1])<r[3]*.5+n)return!1;return!0}function Qo(i,e,t){let n=t?.25:.31,r=e.x-i.x,s=e.z-i.z;if(!t&&Math.min(i.z,e.z)<-48){let o=Math.ceil(Math.hypot(r,s)/.4);for(let a=1;a<o;a++)if(i.z+s*a/o<-48&&hr(i.x+r*a/o,i.z+s*a/o,!0)>0)return!1}for(let o of t?$l:Ks){let a=o[0]-i.x,l=o[1]-i.z,c=o[2]*.5+n,u=o[3]*.5+n;if(!r&&Math.abs(a)>=c||!s&&Math.abs(l)>=u)continue;let h=0,f=1;if(r){let d=a/r,g=c/Math.abs(r);h=Math.max(h,d-g),f=Math.min(f,d+g)}if(s){let d=l/s,g=u/Math.abs(s);h=Math.max(h,d-g),f=Math.min(f,d+g)}if(h<f-1e-10)return!1}return!0}function Xr(i,e,t=!1){return t?em(i,e,!0):hn(e.x,e.z)?At(i,e)<35&&Qo(i,e,!1)?[e]:Yl(i,e,em,hn):[]}function em(i,e,t=!1){if(!hn(e.x,e.z,t))return[];if(Qo(i,e,t))return[e];let n=t?.19:.66,r=[{x:i.x,z:i.z,u:0,v:0,c:0,f:0}],s=new Set,o=new Map;for(let a=0;a<5e4&&r.length;a++){let l=0;for(let h=1;h<r.length;h++)r[h].f<r[l].f&&(l=h);let c=r[l];r[l]=r[r.length-1],r.pop();let u=c.u*4096+c.v;if(!s.has(u)){if(s.add(u),At(c,e)<n*5&&Qo(c,e,t)){let h=[e];for(;c.prev;)h.push({x:c.x,z:c.z}),c=c.prev;let f=[],d=i;for(;h.length;){let g=0;for(;g<h.length-1&&!Qo(d,h[g],t);)g++;d=h[g],f.push(d),h.length=g}return f}for(let[h,f]of[[1,0],[-1,0],[0,1],[0,-1],[-1,1],[1,1],[-1,-1],[1,-1]]){let d=c.u+h,g=c.v+f,x=i.x+d*n,m=i.z+g*n,p=d*4096+g;if(s.has(p)||!hn(x,m,t)||!Qo(c,{x,z:m},t))continue;let M=c.c+Math.hypot(h,f)*n;M>=(o.get(p)??1/0)||(o.set(p,M),r.push({x,z:m,u:d,v:g,c:M,f:M+Math.hypot(x-e.x,m-e.z)*1.23,prev:c}))}}}return[]}function $s(i=!1,e=-1){return{version:2,home:i,choice:e,x:i?-3:-9.45,z:i?.5:36.4,angle:i?2.9:Math.PI,yaw:0,mins:i?346:1112,money:40,step:0,room:!1,call:!1,job:"none",meal:!1,ticket:!1,view:!1}}function Qs(i){return i.home?"home":i.room?i.call?i.job==="none"?"vinyl":i.job==="carry"?"motel":i.runTape===1?"gym":i.runTape===2?"radio":null:"phone":"motel"}var xn=(i,e)=>e==="home"?Qh[i.step]:Bt[e],eo=(i,e)=>e==="station"&&i.ticket?"Prendre le car":e==="motel"&&i.job==="carry"?"Livrer les disques au motel":xn(i,e)?.task||(i.z<-48?"Explorer Santa Velora":"Explorer Miraluz");function oi(i,e){let t=n=>{i.money-=n};if(i.home)return!1;if(e==="motel"&&!i.room&&i.money>=24)t(24),i.room=!0;else if(e==="phone"&&i.room&&!i.call)i.call=!0;else if((e==="carry"||e==="auto")&&i.call&&i.job==="none")i.job=e,e==="auto"&&(t(-8),i.mins+=18);else if(e==="deliver"&&i.job==="carry")i.job="done",t(-12);else if(e==="diner"&&!i.meal&&i.money>=6)i.meal=!0,t(6),i.mins+=6;else if(e==="station"&&!i.ticket&&i.money>=10)i.ticket=!0,t(10);else if(e==="takeRun"&&!i.runTape&&["done","auto"].includes(i.job))i.runTape=1;else if(e==="getTape"&&i.runTape===1)i.runTape=2;else if(e==="airTape"&&i.runTape===2)i.runTape=3,t(-15);else if(e==="pier"&&!i.view)i.view=!0;else return!1;return!0}var ef=["Maman n\u2019a pas cru ton histoire de cl\xE9s.","Ta s\u0153ur a compris que tu cachais quelque chose.","Maman a promis de rentrer avec Ruth."],tm=[[["Maman","Attends. Ta s\u0153ur reste avec moi. Tu peux r\xE9p\xE9ter ce que le type de la station voulait ce matin ?"],["Jayley","\u2026 C\u2019\xE9tait pas la station."],["Ta s\u0153ur","On sait, Jay. On voulait juste que tu nous le dises."]],[["Ta s\u0153ur","Maman croit que je vais chercher un crayon. Alors t\u2019as trente secondes. C\u2019\xE9tait qui, le type au t\xE9l\xE9phone ?"],["Jayley","Quelqu\u2019un qui voulait me faire peur."],["Ta s\u0153ur","\xC7a a march\xE9 sur moi. La prochaine fois, fais-moi rire apr\xE8s."]],[["Maman","Je suis rentr\xE9e avec Ruth. Elle a pris deux rues de plus pour v\xE9rifier que personne ne nous suivait."],["Jayley","Tu lui diras merci."],["Maman","Je lui dirai quand elle aura fini de piquer dans ton g\xE2teau. Tu as un toit, au moins ?"],["Jayley","Chambre douze. Et la mer, si je me penche beaucoup."]]];function ea(i){return i?.version===2&&(i.stamps===void 0||Number.isInteger(i.stamps)&&i.stamps>=0&&i.stamps<=15)&&Number.isInteger(i.step)&&i.step>=0&&i.step<5&&Number.isInteger(i.choice)&&i.choice>=(i.home&&i.step>=4||i.call?0:-1)&&i.choice<3&&[i.x,i.z,i.mins,i.yaw,i.angle,i.money].every(Number.isFinite)&&hn(i.x,i.z,i.home)&&["auto","carry","none","done"].includes(i.job)&&(!i.call||i.room)&&(!i.home||!i.room)&&(i.job==="none"||i.call)&&[void 0,0,1,2,3].includes(i.runTape)&&(!i.runTape||["done","auto"].includes(i.job))&&i.money===(i.runTape===3?15:0)+40-24*i.room-6*i.meal-10*i.ticket+(i.job==="auto"?8:i.job==="done"?12:0)}function nm(){let i=new mt,e=new Xt,t={};function n(d,g,x,m,p,M,v,b=i){let A=new ct(e,t[v]??=new Ct({color:v}));return A.scale.set(m,p,M),A.position.set(d,g,x),b.add(A),A.castShadow=A.receiveShadow=!0,A}let r=10180152,s=5254697,o=16770477,a=2389111,l=13121832;n(0,-.24,0,12.3,.46,7.3,s);for(let d=0;d<24;d++)for(let g=0;g<14;g++)n(d/2-5.75,-.035,g/2-3.25,.497,.07,.497,d<10?[13142357,12090442][d%2]:[15320215,5470324][(d+g)%2]);for(let d=0;d<48;d++)n(d/4-5.875,1.35,-3.56,.248,2.7,.18,d%2?r:11233350);for(let d of[-3.6,2.4]){n(d,1.65,-3.41,2.6,1.7,.14,s),n(d,1.65,-3.3,2.42,1.55,.1,10082012);for(let g=-1;g<2;g++)n(d+g*.72,1.25,-3.23,.86,.81,.04,4351096).rotation.z=.76;n(d,1.1,-3.17,2.45,.42,.04,a),n(d,1.68,-3.12,.07,1.55,.07,o),n(d,1.7,-3.12,2.43,.07,.07,o)}n(-1,1,-2,.15,2,3,s),n(-1,.52,2.55,.15,1.04,1.9,s),n(-4.75,.28,-1.45,1.85,.56,3,o),n(-4.75,.63,-2.46,1.34,.2,.6,16774106),n(-4.75,.58,-1.12,1.91,.16,2.05,a);for(let d=0;d<5;d++)n(-4.75,.67,-1.85+d*.35,1.91,.02,.055,15706188);n(-2.78,.41,-2.42,1.6,.82,1,r),n(-2.75,.88,-2.3,.65,.1,.76,1200485).rotation.y=-.2,n(-4.6,.02,1.75,2.6,.03,2,10763818);for(let d of[1,2.5])n(-4.6,.042,d,2.55,.02,.08,o);n(-5,.32,1.6,1.25,.57,.76,3752245);for(let d of[-5.35,-4.65])n(d,.33,1.6,.09,.59,.79,s);n(.12,1,-2.56,1.3,2,1.25,o),n(.6,1.22,-1.9,.09,.5,.1,s);for(let d=0;d<5;d++)n(1.34+d*.74,.5,-2.65,.71,1,1,r),n(1.34+d*.74,.75,-2.12,.24,.055,.05,s);n(2.82,1.04,-2.65,3.8,.12,1.12,o),n(2,.78,-.5,2.25,.15,1.25,r);for(let d of[1.1,2.9])for(let g of[-1,0])n(d,.39,g,.11,.78,.11,s);for(let d of[1.56,2.3])n(d,.98,-.38,.22,.26,.22,o),n(d,1.12,-.38,.16,.01,.16,s);n(5.3,.55,-1.36,1.2,1.1,1.2,r),n(5.25,1.2,-1.36,.63,.22,.58,l),n(5.25,1.39,-1.51,.85,.17,.22,l),n(5.88,1.15,1.7,.18,2.3,1.65,a),n(5.73,1,2.2,.17,.15,.15,o);function c(d,g,x,m,p){let M=new mt;i.add(M),M.position.set(d,0,g);let v=14256990,b=(...A)=>n(...A,M);M.feet=[];for(let A of[-1,1])M.feet.push(b(A*.135,.36,0,.24,.72,.28,2507101)),b(A*.135,.095,.04,.255,.18,.4,o),b(A*.33,.97,0,.16,.61,.23,v),p&&b(A*.33,1.1,0,.18,.4,.27,x);b(0,1,0,.54,.67,.34,x),b(0,1.55,0,.43,.45,.4,v),b(0,1.8,0,.52,.2,.47,m),b(0,1.57,-.18,.52,p?.67:.51,.19,m);for(let A of[-1,1])b(.11*A,1.6,.21,.05,.05,.02,s);return p||b(0,1.47,.22,.23,.06,.03,m),M.scale.setScalar(p?.91:1),M}let u=c(-1.72,-1.7,15375657,6895902,1),h=c(2,-1.68,a,s,1);h.visible=!1;let f=new Map;for(let d of i.children.slice())if(d.isMesh){d.updateMatrix();let g=d.geometry.clone().applyMatrix4(d.matrix),x=f.get(d.material)||[];f.set(d.material,x),x.push(g),i.remove(d)}for(let[d,g]of f){let x=new ct(Hr(g),d);x.receiveShadow=!0,x.castShadow=!0,i.add(x)}return{root:i,mom:h,sis:u}}var Ky="Une photo de vous trois au lac, gliss\xE9e devant un dessin de la maison. Au dos, ta s\u0153ur a \xE9crit \xAB Pour que tu te rappelles qui a pris la photo. \xBB",im=["La station. Ils retrouvent plus les cl\xE9s.","Un type qui voulait savoir d\u2019o\xF9 je tiens mon charme. J\u2019ai prot\xE9g\xE9 ta vie priv\xE9e.","Il conna\xEEt tes horaires. Il veut que je sache que vous \xEAtes encore l\xE0 quand je serai parti."],rm=["Tu viens de leur dire de me laisser en dehors de \xE7a.","T\u2019as deux minutes pour en trouver une meilleure.","Je rentrerai avec Ruth. Appelle ce soir, m\xEAme si c\u2019est pour me dire que t\u2019as peur."],$y=["Ta m\xE8re range sa tasse encore pleine. Elle te laisse ouvrir la porte.","Ta s\u0153ur rit, puis te serre le bras quand maman se retourne.","Ta m\xE8re note un deuxi\xE8me num\xE9ro au dos du billet te prend contre elle."];function sm(i,e){return[[["Ta s\u0153ur","Si maman demande, t\u2019\xE9tais d\xE9j\xE0 r\xE9veill\xE9. Ouvre le carnet. Doucement."],["Le cadeau",Ky],["Jayley","T\u2019as encore mis ton doigt devant l\u2019objectif."],["Ta s\u0153ur","T\u2019auras qu\u2019\xE0 revenir en faire une autre."]],[["Le sac","Un jean, deux t-shirts, ton carnet. Dans la poche int\xE9rieure, un aller simple pour Miraluz et 40 dollars. Tu entends les cl\xE9s de maman."]],[["Maman","Il te reste combien, une fois le car pay\xE9 ?"],["Jayley","Quarante."],["Maman","Et pour revenir ?"],["Jayley","Tu pourrais au moins attendre que je parte avant de me faire revenir."],["Maman","Elle te tend ses pourboires. Tu lui refermes les doigts dessus."],["Jayley","Garde \xE7a pour son dossier d\u2019inscription."],["Maman","Alors appelle ce soir. M\xEAme si t\u2019as rien \xE0 raconter."]],[["Une voix famili\xE8re","T\u2019as oubli\xE9 un truc, Parker."],["Jayley","J\u2019ai rendu les cl\xE9s hier."],["La voix","Ta m\xE8re finit \xE0 cinq heures le jeudi. C\u2019est long, le chemin du retour \xE0 pied."],["Jayley","Tu la laisses en dehors de \xE7a."]],[["Sur le seuil",$y[e]],["Ta s\u0153ur","H\xE9, Jay ! La prochaine photo, c\u2019est toi qui la prends."]]][i]}var{abs:ai,min:to,max:no,sin:ec,cos:Qy,hypot:Ql,sqrt:eM,PI:qr,exp:vi}=Math,jM=2*qr,tM=1.69,om=4.48,tf=9.81;function dt(i,e,t){let n=rt((t-i)/(e-i),0,1);return n*n*(3-2*n)}function xr(i,e){return Qp(i,e)}function Hi(i,e,t=!1){if(t)return 0;let n=xr(i,e);return n<-.085?-.115:n<.118?.027:0}function rf(i){if(i.home)return 0;let e=xr(i.x,i.z);return-.115+.115*dt(-.23,.23,e)}function io(i){return{vx:0,vz:0,speed:0,facing:i.angle,base:rf(i),y:rf(i),vy:0,turn:0,phase:.22,duty:.6,stride:1.45,effort:0,pace:0,tilt:0,bank:0,brake:0,airborne:!1,load:0,landing:0,cooldown:0,travel:0,windup:0,flight:0,airTime:0,vault:null,events:[],takeoff:0,leg:1,jumpSpeed:0,walked:0,braced:0}}function sf(i){!i.airborne&&!i.vault&&(i.vx=i.vz=i.speed=0,i.windup=0,i.load=0)}function of(i,e=ec(i.angle),t=Qy(i.angle)){if(i.home||ai(e)<.73||ai(t)>.58)return null;let n=Math.sign(e);for(let r of Wr){let s=n*(r[0]-i.x);if(s<.644||s>1.67||ai(r[1]-i.z)>.952)continue;let o=r[0]+1.2*n;if(!hn(o,i.z))continue;let a=!0;for(let c=1;c<=28&&a;c++){let u=bt(i.x,o,c/28);for(let h of Ks)if((h[0]!==r[0]||h[1]!==r[1])&&ai(h[0]-u)<h[2]*.5+.32&&ai(h[1]-i.z)<h[3]*.5+.32){a=!1;break}}let l=no(0,.866-s);if(a&&hn(i.x-n*l,i.z))return{from:i.x,to:o,d:n,bench:r[0],z:i.z,back:l}}return null}function am(i,e){return e.home||i.airborne||i.windup>0||i.cooldown>0||i.vault?!1:(i.vault=of(e),i.windup=i.vault?.116:i.speed>2?.084:.143,i.prep=i.windup,i.leg=i.phase>.5?-1:1,i.jumpSpeed=i.speed,i.load=0,i.vault&&(i.vx=i.vz=0,i.facing=i.vault.d*qr/2),!0)}function nf(i,e,t,n){if(!hn(i,e,t.home))return!1;if(!t.home&&n){for(let r of n)if(ai(i-r.x)<1.238&&ai(e-r.z)<2.732&&(ai(t.x-r.x)>=1.238||ai(t.z-r.z)>=2.732))return!1}return!0}function nM(i,e,t,n){let r=e.x,s=e.z,o=e.angle,a=i.speed,l=n.point,c=l?l.x-e.x:n.x||0,u=l?l.z-e.z:n.z||0,h=Ql(c,u),f=l?1:rt((h-.11)/.89,0,1),d=e.home?1.98:n.run||l?om:tM,g=d*f,x=h>1e-4?Math.atan2(c,u):e.angle;if(l&&(g=to(g,eM(2*(n.final?14:23)*h))),i.vault){if(e.angle=Fn(e.angle,i.vault.d*qr/2,1-vi(-27*t)),i.airborne){let A=to(1,(i.airTime+t)/i.flight),{from:w,to:C,bench:S,z:_}=i.vault,y=w-i.vault.back*i.vault.d;e.x=bt(y,C,dt(0,1,A))+(S-(y+C)*.5)*ec(qr*A)**2,e.z=_}}else{let A=l?h>1e-10:h>1e-4&&f>.001,w=A?c/h:0,C=A?u/h:0;if(l){let I=a+rt(g-a,-22*t,12*t),F=to(h,I*t);i.vx=w*F/t,i.vz=C*F/t}else{let I=w*i.vx+C*i.vz,B=(!A||I<0||g<a?16.8:a<1.6?12.4:8.7)*t;i.airborne&&(B=t*(A?3.6:.55));let D=w*g-i.vx,O=C*g-i.vz,U=to(1,B/no(1e-8,Ql(D,O)));i.vx+=D*U,i.vz+=O*U}let S=e.x+t*i.vx,_=e.z+t*i.vz,y=l?null:n.cars;if(nf(S,_,e,y)?(e.x=S,e.z=_):(nf(S,e.z,e,y)?e.x=S:i.vx=0,nf(e.x,_,e,y)?e.z=_:i.vz=0),A){let I=Ql(i.vx,i.vz)>.46?Math.atan2(i.vx,i.vz):x,F=i.airborne?3.8:l?15:a>2.6?9.8:13.6;ai(Fn(I,x,1)-I)>2.35&&!i.airborne&&(I=x);let B=Fn(e.angle,I,1-vi(-(l?19:16)*t));e.angle+=rt(B-e.angle,-F*t,F*t)}i.facing=x}let m=Ql(e.x-r,e.z-s);i.walked+=m,i.speed=m/t,i.base=rf(e);let p=(i.speed-a)/t,M=(e.angle-o)/t;if(i.turn+=(M-i.turn)*(1-vi(-13*t)),i.bank+=(rt(-i.turn*i.speed*.021,-.245,.245)-i.bank)*(1-vi(-11*t)),i.tilt+=(rt(p*.011,-.14,.135)-i.tilt)*(1-vi(-12*t)),i.brake+=(rt(-p*.063,0,1)-i.brake)*(1-vi(-17*t)),i.braced+=(rt(f-i.speed/d,0,1)-i.braced)*(1-vi(-11*t)),i.landing=no(0,i.landing-t),i.cooldown=no(0,i.cooldown-t),i.windup>0){i.windup=no(0,i.windup-t);let A=1-i.windup/i.prep;if(i.load=ec(A*qr)*.76+ec(qr*.5*A)*.24,i.vault&&(e.x=i.vault.from-i.vault.d*i.vault.back*dt(0,1,A)),!i.windup){i.airborne=!0,i.airTime=0,i.takeoff=i.base,i.y=i.base,i.jumpSpeed=no(i.jumpSpeed,i.speed);let w=e.x<-11.2&&e.x>-13.1&&[41.88,32.66,27.35].some(C=>ai(C-e.z)<2.1);i.launch=i.vault?3.67:w?2.45:3.02+.235*to(1,i.jumpSpeed/om),i.vy=i.launch,i.flight=2*i.launch/tf,i.events.push({kind:"push",x:e.x,z:e.z,energy:.62})}}if(i.airborne){if(i.airTime+=t,i.vy=i.launch-tf*i.airTime,i.y=i.takeoff+(i.launch-.5*tf*i.airTime)*i.airTime,i.travel=rt(i.airTime/i.flight,0,1),i.load*=vi(-t*39),i.vy<0&&i.y<=i.base+1e-5){let A=rt(-i.vy/3.3,.52,1.22);i.vault&&(e.x=i.vault.to,e.z=i.vault.z,i.vx=i.vault.d*to(2.5,i.jumpSpeed),i.vz=0),i.y=i.base,i.vy=0,i.airborne=!1,i.vault=null,i.travel=0,i.landing=.285,i.cooldown=.225,i.phase=i.leg===1?.018:.518,i.events.push({kind:"land",x:e.x,z:e.z,energy:A})}}else i.y=i.base;let v=dt(1.82,3.8,i.speed),b=dt(.025,.75,i.speed);if(i.pace+=(v-i.pace)*(1-vi(-t*12)),i.effort+=(b-i.effort)*(1-vi(-t*(b>i.effort?16:14))),i.stride=bt(1.47,2.89,i.pace)*bt(.66,1,dt(.32,1.55,i.speed)),i.duty=bt(.59,.325,i.pace),!i.airborne&&i.windup===0){let A=i.phase;i.phase+=m/i.stride,Math.floor(i.phase*2)!==Math.floor(A*2)&&i.speed>.34&&i.landing<.13&&i.events.push({kind:"step",x:e.x,z:e.z,energy:.45+.5*i.pace,foot:i.phase>=1?1:-1}),i.phase%=1}}function lm(i,e,t,n={}){let r=Math.max(1,Math.ceil(t*120)),s=t/r;if(s<=0)return 0;let o=i.walked;for(let a=0;a<r;a++)nM(i,e,s,n);return(i.walked-o)/t}var ro=i=>i.landing>0?Math.sin(qr*((.285-i.landing)/.285)**.61):0;function iM(i,e,t){let{kind:n,x:r,z:s,energy:o,foot:a}=i,l=n==="land",c=Hi(r,s,e)<0,u=Math.floor(t*(l?.32:.19)),h=new Float32Array(u),f=0,d=0,g=a===1?73:175,x=(e?135:c?85:98)+(a===1?5:-4);for(let m=0;m<u;m++){g=Math.imul(g,1664525)+1013904223>>>0;let p=g/2147483648-1,M=m/t;f+=(p-f)*.11,d+=(f-d)*.15;let v=Math.sin(6.283*(M*x*.68+1.6*(1-Math.exp(-41*M))))*.32+d,b=(.45*p+f)*Math.exp(-81*M),A=v*Math.exp(-(l?24:36)*M)+b*.49,w=M-(l?.047:.033);w>0&&(A+=Math.min(w*470,1)*(d*.65+(p*.13+f*.68)*(c?1.32:.78))*Math.exp(-w*(l?24:49))),h[m]=A*Math.min(1,M*900)*o*(l?.91:n==="push"?.51:.59)}return h}function cm(){let i,e,t,n=0,r=!1,s=[130.81,164.81,196,246.94,110,130.81,164.81,196,87.31,110,130.81,164.81,98,123.47,146.83,196];function o(A,w=.14,C=.06,S="sine",_=0){if(!i||!r)return;let y=i.createOscillator(),I=i.createGain(),F=i.currentTime+_;y.type=S,y.frequency.value=A,y.connect(I).connect(e),I.gain.setValueAtTime(1e-4,F),I.gain.exponentialRampToValueAtTime(C,F+.017),I.gain.exponentialRampToValueAtTime(1e-4,F+w),y.start(F),y.stop(F+w+.01)}let a=new Map;function l(A,w){if(!r||!i)return;let C=i.createBufferSource(),S=i.createGain(),_=[A.kind,w?"wood":Hi(A.x,A.z)<0?"road":"slab",A.foot].join("/");if(!a.has(_)){let y=iM({...A,energy:1},w,i.sampleRate),I=i.createBuffer(1,y.length,i.sampleRate);I.getChannelData(0).set(y),a.set(_,I)}C.buffer=a.get(_),C.playbackRate.value=.965+Math.random()*.07,S.gain.value=A.energy*.91,C.connect(S).connect(e),C.start()}let c,u,h,f,d=!1;async function g(){if(!i||d)return;d=!0;async function A(w){let C=await fetch(w);return i.decodeAudioData(await C.arrayBuffer())}try{c=await A(window.nsgrEngine||"art/moteur.wav"),u=await A(window.nsgrDoor||"art/portiere.wav")}catch{d=!1}}function x(){if(!r||!u)return;let A=i.createBufferSource();A.buffer=u,A.connect(e),A.start()}function m(A){if(!r||!A||document.hidden){h&&(f.gain.setTargetAtTime(1e-4,i.currentTime,.028),h.stop(i.currentTime+.17),h=null);return}c&&(h||(h=i.createBufferSource(),h.buffer=c,h.loop=!0,f=i.createGain(),f.gain.value=0,h.connect(f).connect(e),h.playbackRate.value=.58,h.start()),h.playbackRate.setTargetAtTime(.23+A.rev/2210,i.currentTime,.038),f.gain.setTargetAtTime(.6+A.rev/5555,i.currentTime,.06))}function p(){if(!r||document.hidden||h)return;let A=n%16,w=Math.floor(n/16)%4*4;if([0,3,6,9,10,14].includes(A)&&o(s[w]*.5*(A===6||A===14?2:1),.29,.135,"triangle"),[2,8,13].includes(A))for(let C of[1,2,3])o(s[w+C]*2,A===8?.55:.24,.038,"sine",.007*C);A%4===0&&o(56,.17,.19),(A===4||A===12)&&(o(190,.101,.038,"triangle"),o(323,.105,.026,"triangle")),(n%32===22||n%32===25||n%32===29)&&o(s[w+n%4]*4,.44,.03,"sine"),n++}function M(){try{i||(i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.connect(i.destination),t=setInterval(p,164)),i.resume(),r=!r,e.gain.value=r?.57:0,r?(o(620),g()):m(null)}catch{r=!1}return r}function v(){for(let A=0;A<3;A++)o(489,.12,.064,"sine",A*.151),o(623,.12,.046,"sine",A*.151)}function b(){o(560,.12,.072,"sine"),o(810,.19,.05,"sine",.072)}return{toggle:M,ring:v,blip:b,tone:o,impact:l,door:x,motor:m,on:()=>r}}var{cos:Wi,sin:yi,abs:et,sign:um,PI:Jn,max:ta,min:tc,exp:ic,hypot:hm,tan:rM}=Math,rc=2*Jn,sM=["Vela GT","Marino","Altair","Belmont","Vela S","Marino LX"],sc=["#d24732","#78c8bb","#527e9f","#edb15c","#dc5939","#569985"],af=i=>sM[i.type]||"Santa Velora",fm=i=>Math.round(et(i.speed)*3.6),dm=Ks.filter(i=>!An.includes(i)||i===An[0]).map(([i,e,t,n])=>({x:i,z:e,w:t*.5,l:n*.5})),Yr=(i,e,t,n)=>bt(i,e,1-ic(-n*t)),nc=(i,e,t)=>i+rt(e-i,-t,t);function so(i,e,t){let n=Wi(i.angle),r=yi(i.angle);return{x:i.x+n*e+r*t,z:i.z-r*e+n*t}}function Gi(i,e,t=.99,n=2.46,r=0){let s=i.x-e.x,o=i.z-e.z;if(et(s)>t+n+3+r||et(o)>t+n+3+r)return!1;let a=i.angle,l=e.angle||0,c=Wi(a),u=yi(a),h=Wi(l),f=yi(l),d=et(c*h+u*f),g=et(u*h-c*f),x=1+r,m=2.48+r;return et(s*c-o*u)<x+t*d+n*g&&et(s*u+o*c)<m+t*g+n*d&&et(s*h-o*f)<t+x*d+m*g&&et(s*f+o*h)<n+x*g+m*d}function na(i,e,t=!0){let n=et(Wi(i.angle)),r=et(yi(i.angle));if(i.z<-46?hr(i.x,i.z,!0)>-1.6:i.x-n-r*2.48<-31.5||i.x+n+r*2.48>Ko||et(i.z)+r+n*2.48>49.13)return"limite";for(let s of dm)if(Gi(i,s,s.w,s.l))return"fixe";for(let s of e.fleet)if(s&&i.id!==s.id&&Gi(i,s))return"stationnement";if(t){for(let s of e.traffic)if(Gi(i,s))return"circulation"}for(let s of[-.79,.79])for(let o of[-1.47,1.47]){let a=so(i,s,o);if(xr(a.x,a.z)>1.12)return"trottoir"}return""}function lf(i){for(let e of i.fleet)if(e){let t=An[e.id],n=et(Wi(e.angle)),r=et(yi(e.angle));t[0]=e.x,t[1]=e.z,t[2]=1.98*n+4.91*r,t[3]=4.91*n+1.98*r}}function oM(){for(let[i,e]of On.entries())Object.assign(An[i],e)}function pm(i){let[e,t,,,n]=On[i];return{x:e,z:t,type:n,id:i,angle:e<0?Jn:0,speed:0,steer:0,spin:0,slip:0,omega:0,roll:0,pitch:0,y:-.114,brake:!1,hand:!1,rev:850,gear:1,reverseTimer:0,cool:0,impact:0,launch:0,assist:0,slide:0}}function oc(i){oM();let e={fleet:[null,...On.slice(1).map((t,n)=>pm(n+1))],traffic:[],seat:0,door:null,approach:null,events:[],clock:0,view:0,look:0,hold:0,orbit:0,trip:0,leaving:!1};if(!i.home&&Array.isArray(i.cars)&&i.cars.length===On.length-1){let t=e.fleet.map((n,r)=>{let s=i.cars[r-1];return!n||!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite)||et(s[2])>rc+.001?n:{...n,x:s[0],z:s[1],angle:s[2]}});if(t.some(n=>n&&na(n,{fleet:t},!1))||(e.fleet=t),lf(e),Number.isInteger(i.seat)&&e.fleet[i.seat]){e.seat=i.seat,e.view=i.viewCar===1?1:0,e.trip=rt(Number(i.trip)||0,0,1e6);let n=e.fleet[e.seat];n.z>-48&&et(n.x)>3.72&&et(n.x)<5.25&&et(yi(n.angle))<.035&&Wi(n.angle)*n.x>0&&(n.assist=1),ac(i,n),i.yaw=Jn-i.angle}}if(!i.home&&!e.seat&&!hn(i.x,i.z)){let t=null;for(let n=.22;n<6&&!t;n+=.23)for(let r=0;r<6.28;r+=.42){let s=i.x+Wi(r)*n,o=i.z+yi(r)*n;if(hn(s,o)){t={x:s,z:o};break}}Object.assign(i,t||{x:-9.45,z:36.4})}for(let t=0;t<8;t++){let n=t%2?-1:1,r={x:n*1.85+(t<4?0:t<6?52:96),z:-42+t%4*26,dir:n,v:0,angle:n===1?0:Jn,cruise:5.72+t*.55};for(let s=0;s<90&&(e.fleet.some(o=>o&&Gi(o,r,1,2.48,.5))||e.traffic.some(o=>Gi(r,o,1,2.48,1))||At(i,r)<4);s++)r.z=(r.z+49)%94-47;e.traffic.push(r)}return e}function cf(i){return!!i&&(i.home?ea(i):ea({...i,x:-9.45,z:36.4})&&Number.isFinite(i.x)&&Number.isFinite(i.z)&&(i.z<-48?hr(i.x,i.z,!0)<=0:i.x>=-31.5&&i.x<=Ko&&i.z<=49))}function mm(i,e){return e.door?null:i.home?ea(i)?{...i}:null:!e.seat&&!ea(i)||!cf(i)?null:{...i,seat:e.seat,trip:e.trip,viewCar:e.view,cars:e.fleet.slice(1).map(t=>[t.x,t.z,t.angle%rc])}}function ac(i,e){i.x=e.x,i.z=e.z,i.angle=e.angle}function gm(i,e){return e.traffic.some(t=>et(i.x-t.x)<1.36&&et(i.z-t.z)<3.15)}function xm(i,e,t){let n=[];for(let r of[1,-1])for(let s of[1.64,1.94,2.41,2.92,3.44])for(let o of[.21,-.57,.79]){let a=so(i,s*r,o);if(!hn(a.x,a.z,!1,.338)||gm(a,e))continue;let l=!0;for(let c=1.03;c<s;c+=.16){let u=so(i,c*r,o);if(dm.some(h=>et(h.x-u.x)<h.w+.2&&et(h.z-u.z)<h.l+.2)||e.fleet.some(h=>h&&h!==i&&Gi(h,u,.22,.22))){l=!1;break}}l&&n.push({...a,id:i.id,side:r,rank:s-1.6+et(o-.21)*.7+(r===1?0:.18)+(t&&xr(a.x,a.z)<0?1.32:0)})}return n}function _m(i,e,t=0){let n=[];for(let r of e.fleet)if(r&&(!t||t===r.id))for(let s of xm(r,e,!1))s.cost=At(i,s)+s.rank,n.push(s);n.sort((r,s)=>r.cost-s.cost);for(let r of n){let s=Xr(i,r);if(s.length)return{point:r,path:s,car:e.fleet[r.id]}}return null}function vm(i,e,t){if(i.home||e.door||e.seat||!t||At(i,t)>.54||gm(t,e))return!1;let n=e.fleet[t.id];return!n||At(n,i)>4.12?!1:(e.approach=null,e.door={in:!0,point:t,id:t.id,side:t.side,elapsed:0,f:0},e.events.push("door"),!0)}function uf(i,e){let t=e.fleet[e.seat];if(!t||e.door)return!1;if(et(t.speed)>.32)return e.leaving=!0,!0;t.speed=t.omega=t.slip=t.steer=0,e.leaving=!1,lf(e);let n=xm(t,e,!0).sort((r,s)=>r.rank-s.rank)[0];return n?(e.door={in:!1,point:n,id:t.id,side:n.side,elapsed:0,f:0},e.events.push("door"),!0):(e.events.push("blocked"),!1)}function aM(i,e,t){let n=e.door,r=e.fleet[n.id];n.elapsed+=t,n.f=tc(1,n.elapsed/.87);let s=n.in?n.f:1-n.f;n.in&&s>=.55&&!e.seat?(e.seat=r.id,e.trip=0,e.orbit=e.hold=0,e.look=0,r.assist=r.z>-48&&et(r.x)>3.72&&et(r.x)<5.25&&et(yi(r.angle))<.035&&Wi(r.angle)*r.x>0?1:0,r.launch=0,r.steer=r.speed=r.slip=r.omega=0,ac(i,r),i.yaw=Jn-r.angle,e.events.push("start")):!n.in&&s<=.55&&e.seat&&(e.seat=0,e.view=0,e.look=0,e.orbit=0,i.x=n.point.x,i.z=n.point.z,i.angle=r.angle+n.side*Jn/2,i.yaw=Jn-i.angle,e.events.push("out")),!e.seat&&n.in&&(i.angle=Fn(i.angle,r.angle-n.side*Jn/2,1-ic(-t*17))),n.f>=1&&(e.door=null,e.events.push("shut"))}function lM(i,e,t){for(let n of i.traffic){let r=(e.z-n.z)*n.dir,s=!i.seat&&et(e.x-n.x)<1.77&&r>-.35&&r<7;if(i.door){let c=i.door.point;et(c.x-n.x)<1.6&&(c.z-n.z)*n.dir>0&&(c.z-n.z)*n.dir<8&&(s=!0)}for(let c of i.traffic)c!==n&&et(n.x-c.x)<3&&n.dir===c.dir&&(c.z-n.z)*n.dir>0&&(c.z-n.z)*n.dir<8.5&&(s=!0);for(let c of i.fleet)c&&et(c.x-n.x)<4.4&&(c.z-n.z)*n.dir>0&&Gi(c,{x:n.x,z:n.z+n.dir*3.35},1.23,5.55,.18)&&(s=!0);n.v=nc(n.v,s?0:n.cruise,t*(s?16:4.7));let o=n.z+n.dir*n.v*t,a=o*n.dir>48,l={x:n.x,z:a?-47*n.dir:o};if(i.fleet.some(c=>c&&Gi(c,l,1,2.49,.045))||a&&(At(e,l)<5||i.traffic.some(c=>c!==n&&Gi(c,l,1,3)))){n.v=0;continue}if(!i.seat&&et(e.x-n.x)<1.42&&r>0&&r<2.8){n.v=0;continue}n.z=l.z}}function cM(i,e,t,n){let r=e.fleet[e.seat],s=r.speed,o=et(s),a=e.leaving?0:rt(n.gas||0,0,1),l=e.leaving?1:rt(n.brake||0,0,1),c=r.hand=!!n.hand&&!e.leaving,u=rt(n.steer||0,-1,1);if((et(u)>.06||l||c)&&(r.assist=0),r.assist&&a){let I=um(r.x),F=I*1.93,D=(I<0?Jn:0)+rt((F-r.x)*I*.192,-.45,.45);u=rt((Fn(r.angle,D,1)-r.angle)*2.72,-1,1),(r.launch>23||et(F-r.x)<.06&&et(yi(r.angle))<.014)&&(r.assist=0)}let h=.683/(1+.0055*o*o);r.steer=nc(r.steer,u*h,t*(et(u)>.05?2.36:3.58));let f=[5.62,4.52,5.03,4.39,5.93,4.81][r.type];r.brake=!!(c||l&&s>=-.07||a&&s<-.07||e.leaving),l&&et(s)<.09&&!a&&!c&&!e.leaving?r.reverseTimer+=t:(!l||a||c||s>.09)&&(r.reverseTimer=0),c||e.leaving||l&&a?r.speed=nc(s,0,t*(e.leaving?10.3:c?6.6:8.8)):l&&s>0?r.speed=ta(0,s-10.4*t*l):a&&s<0?r.speed=tc(0,s+9.84*t*a):l&&r.reverseTimer>.31?r.speed=ta(-5.65,s-(3.78+.48*s)*t*l):a?r.speed=tc(17.5,s+ta(.18,f-.016*s*s-.059*s)*a*t):r.speed=nc(s,0,(1.02+.012*s*s)*t);let d=(r.speed-s)/t,g=r.speed*rM(r.steer)/2.69*(c?1.45:1);r.omega=Yr(r.omega,rt(g,-2.36,2.36),t,c?5.4:10.1),et(r.speed)<.04&&(r.omega=0),r.slip=Yr(r.slip,rt(-r.omega*o*(c?.079:.014),-.72,.72),t,c?4.7:8.4),r.slide=rt((et(r.slip)-.078)*2.6+(c?o*.085:0),0,1);let x=r.x,m=r.z,p=r.angle,M=r.angle+r.omega*t,v=r.speed*t,b=(M+r.angle)*.5+r.slip,A=yi(b)*v,w=Wi(b)*v;r.angle=M%rc,r.x+=A,r.z+=w;let C=na(r,e);if(r.cool=ta(0,r.cool-t),r.impact*=ic(-t*9),C){r.angle=p;let I=!na(r,e);if(!I){r.x=x,r.z=m;for(let F of et(A)>et(w)?["x","z"]:["z","x"]){let B=r[F];r[F]+=F==="x"?A:w,na(r,e)&&(r[F]=B)}I=hm(r.x-x,r.z-m)>et(v)*.75}r.omega=0,r.slip*=.68,(!I||o>3.9)&&(o>1.3&&!r.cool&&(e.events.push(C==="limite"?"edge":"bump"),r.cool=.72,r.impact=tc(1,o*.12)),r.speed=I?r.speed*.87:0,r.assist=0)}let S=hm(r.x-x,r.z-m);r.launch+=S,e.trip+=S,r.spin=(r.spin+S*um(s||r.speed)/.338)%rc;let _=0;for(let I of[-.81,.81])for(let F of[-1.39,1.39]){let B=so(r,I,F);_+=dt(-.2,.15,xr(B.x,B.z))*.02875}r.y=Yr(r.y,-.115+_,t,16),r.pitch=Yr(r.pitch,rt(-d*.0055+r.impact*.07,-.048,.074),t,9.3),r.roll=Yr(r.roll,rt(r.omega*r.speed*.0065,-.102,.102),t,7.85);let y=et(r.speed);r.gear=r.speed<-.07?-1:y<6.25?1:y<11.38?2:3,r.rev=Yr(r.rev,840+(r.gear===1?y*635:r.gear===2?1200+(y-6.25)*489:r.gear===3?1530+(y-11.38)*388:y*531)+a*431,t,10.38),ac(i,r),e.hold=ta(0,e.hold-t),e.hold||(e.orbit=Yr(e.orbit,0,t,4)),i.yaw=Fn(i.yaw,Jn-r.angle+e.orbit,1-ic(-t*7.8)),e.leaving&&et(r.speed)<.32&&uf(i,e)}function hf(i,e,t,n={}){if(e.home||t<=0)return;let r=Math.ceil(t*120),s=t/r;for(let o=0;o<r;o++)i.door?aM(e,i,s):i.seat&&cM(e,i,s,n),lM(i,e,s),i.clock+=s}function ym(i,e){if(!i.seat||i.door)return!1;let t=i.fleet[i.seat];for(let[n,r]of[[On[t.id][0],On[t.id][1]],[-2,27],[2,-29],[0,17],[0,-19.75],[-27.15,0],[27.15,0]]){let s={...pm(t.id),x:n,z:r,angle:n<0?Jn:0};if(!na(s,i))return Object.assign(t,s),ac(e,t),e.yaw=Jn-t.angle,i.leaving=!1,i.hold=i.orbit=i.look=0,lf(i),!0}return!1}var{cos:oo,sin:lc,atan2:ff,hypot:cc,PI:Mm}=Math,wn=16770747,ia=1602162,fn=2636098,ra=12994101,uc=16763475,jr=10247738,sa=new Pl(.5,1,7),hc=new Bs(.5,0),df=(i,e,t=0)=>{let n=t?new ks(t,i,64):new Cl(i,64),r=n.attributes.uv;for(let s=0;s<r.count;s++)r.setXY(s,r.getX(s)*i/3,r.getY(s)*i/3);return n.rotateX(-Mm/2).translate(0,e,0)};function bm({root:i,group:e,add:t,box:n,rod:r,bar:s,oval:o,bake:a,sign:l,pane:c,paint:u,lit:h,roadMat:f,paving:d,ocean:g,floor:x,surf:m}){let p=73,M=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,v=[],b=[];function A(y,I,F){let B=e(i,y,0,I);return v.push({x:y,z:I,r:F,g:B}),B}function w(y){a(y);for(let I of y.children)[d,f,g].includes(I.material)&&(I.castShadow=!1,b.push(I))}let C=e(i);x(C,40,-464,1460,986,-2.36,g,19),w(C);function S(y,I,F,B){r(y,I,B*.26,F,.43,B*.64,.43,6833718);for(let D=0;D<3;D++)t(y,sa,I,B*(.42+.18*D),F,B*(.56-.104*D),B*.55,B*(.56-.104*D),[1986883,3630147,5800007][D])}function _(y,I,F,B){let D=(M()-.5)*1.8;s(y,[I,-.44,F],[I+D,B,F],.41,jr);for(let O=0;O<11;O++){let U=e(y,I+D,B,F,O*2.4);U.rotation.order="YXZ",U.rotation.x=-.74+O*.14;for(let P=0;P<2;P++)t(U,hc,0,-.26*P,.81+P*1.35,.96-P*.24,.26,2.25,[5800247,9149253,3371848][O%3]).rotation.x=.37*P}}for(let y of xi){let I=y[0].j===1,F=I?5:6,B=y.map((D,O)=>{let U=y[Math.max(0,O-1)],P=y[Math.min(y.length-1,O+1)],z=ff(P.x-U.x,P.z-U.z);return{...D,dx:oo(z),dz:-lc(z)}});for(let D=0;D<B.length-1;D+=20){let V=function(W,k,$,G,X=16777215){let K=[],se=[];for(let ue=D;ue<O;ue++){G===d&&($=Tn.some(fe=>cc(fe.cx-B[ue].x,fe.cz-B[ue].z)<12)?-.128:-.012);for(let[fe,Ae]of[[ue,W],[ue+1,W],[ue,k],[ue,k],[ue+1,W],[ue+1,k]])K.push(...z(fe,Ae,$)),se.push(Ae/6,fe*.833)}let re=new _t;re.setAttribute("position",new Ke(K,3)),re.setAttribute("uv",new Ke(se,2)),re.computeVertexNormals(),t(P,re,0,0,0,1,1,1,X,G)},O=Math.min(B.length-1,D+20),U=B[D+O>>1],P=A(U.x,U.z,116),z=(W,k,$)=>{let G=B[W];return[G.x-U.x+k*G.dx,$,G.z-U.z+k*G.dz]};V(-F,F,-.109,f),V(-.087,.087,-.092,h,uc);for(let W of[-1,1])V(W<0?-8.6:F,W<0?-F:8.6,-.012,d),V(W*F-.38*W-.067,W*F-.38*W+.067,-.094,h,wn);for(let W=D;W<O;W++){let k=B[W],$=B[W+1],G=cc(k.x-$.x,k.z-$.z),X=Math.min(...Tn.map(se=>cc(k.x-se.cx,k.z-se.cz))),K=e(P,(k.x+$.x)/2-U.x,0,(k.z+$.z)/2-U.z,ff($.x-k.x,$.z-k.z));n(K,0,-.61,0,17.33,.96,G+1.25,11179391),W%2===1&&n(K,.24,-.091,0,.082,.01,2.88,16767603);for(let se of[-1,1])if(X>31&&(s(P,z(W,se*8.46,.73),z(W+1,se*8.46,.73),.16,I?wn:10398373,u),n(K,se*8.37,.44,0,.21,1.14,.18,fn),n(K,se*8.37,1,0,.24,.13,.22,uc,h),I&&n(K,se*8.28,.19,0,.36,.48,G+.8,15125936)),W%5===3&&X>37&&(r(K,se*7.9,3.55,0,.13,7.2,.13,fn),s(K,[se*7.9,6.91,0],[se*5.7,7.55,0],.115,fn),n(K,5.51*se,7.54,0,1.34,.14,.58,fn),n(K,5.47*se,7.44,0,1.03,.095,.46,16764021,h)),!I&&W>7&&X>33&&(k.z<-246||se===1)&&(t(K,hc,22*se,-3.9,0,32,7.3,36,k.z<-246?8357693:6915154),W%2===0&&S(K,se*(12+M()*6),0,5+M()*8),W%4===0&&X>65&&t(K,hc,se*55,-6,0,45,34+M()*42,50,5269580),W%2))for(let re=0;re<4;re++)t(K,hc,se*(9.6+M()*2),-.4,re-1.6,2.4,1+M()*2.2,2.65,9010538);if(I&&W%4===0&&n(K,0,-2.51,0,12,3,.99,12162930),I&&[20,42].includes(W)){for(let se of[-1,1]){n(K,9.21*se,8.48,0,1.37,22.4,2.32,12868672),n(K,9.21*se,17.97,0,1.49,.47,2.55,wn),n(K,9.21*se,19.84,0,.34,.45,.34,ra,h);for(let re of[-7,-5,-3,3,5,7])s(K,[se*9.21,17.84-Math.abs(re)*.52,0],[se*9,.29,re*4],.133,wn)}for(let se of[10.47,16.9])n(K,0,se,0,18.16,1.06,1.73,11290934)}}w(P)}}for(let y of Tn){let I=A(y.cx,y.cz,120),F=y.id==="port",B=y.id==="farm",D=y.id==="lake",O=y.id==="beach",U=O?16373401:B?12035160:D?9016405:12102040;t(I,df(D?32.8:39,-.023,13.4),0,0,0,1,1,1,U,d),r(I,0,-1.82,0,D?65:77,3.16,D?65:77,U),t(I,df(13.55,-.102),0,0,0,1,1,1,16777215,f);let P=e(I,y.dx*1.45,0,y.dz*1.45,ff(-y.dx,-y.dz)),z=O?ia:D?3756355:B?11744809:1528946,V=O?16757915:D?jr:B?10240301:14593634,W={port:"CALDERHOOK   \u2022   03",farm:"COPPERHAY",lake:"ALDERCREST",beach:"DORALUNA"}[y.id];n(P,0,2.78,0,18,5.56,9,V,m.plaster);for(let k of[-1,1]){B||D?n(P,0,6.23,k*2.46,19,.3,5.7,z,u).rotation.x=.373*k:n(P,0,5.54+k*.23,0,18.73,.27,9.87,k>0?z:wn);for(let $=1;$<=3;$++)c(P,$*2.38*k,2.05,4.59,2.35,2.35,wn);n(P,k*8.68,2.76,4.57,.42,5.67,.43,wn),n(P,k*8.68,2.08,6.22,.21,4.16,.2,z),n(P,k*.54,1.56,4.61,.97,3.12,.16,z),n(P,k*.54,2.02,4.71,.78,1.75,.07,fn,u),s(P,[k*.23,1.08,4.82],[k*.23,1.61,4.82],.07,wn)}if(n(P,0,3.96,5.44,18.51,.21,2.25,z),n(P,0,4.73,5.08,11.44,1.66,.35,fn),l(P,0,4.73,5.3,11.23,1.51,W,O?"#bb4052":B?"#83291f":"#163b42","#ffdf9a",O?"script":"neon"),F){for(let k of[-21,18]){let $=e(I,k,0,-22,.1);for(let G of[-1,1])s($,[G*3,0,0],[G*.7,15,0],.81,uc),s($,[0,16,0],[G*10,13,0],.15,fn),s($,[8+G*.24,13,0],[8+G*.15,6,0],.055,fn);n($,0,13,0,24,1,1.53,uc),n($,0,12,0,3.56,2.17,2.6,fn,u),n($,8,6,0,1.35,.61,.7,ra);for(let G=0;G<4;G++){let X=e($,0,1.25+2.55*(G%2),-4-Math.floor(G/2)*3);n(X,0,0,0,10.6,2.51,2.84,[ia,ra,fn,ia][G]);for(let K=-5;K<=5;K+=.5)n(X,K,0,1.46,.08,2.47,.1,fn)}}for(let k of[-10,1,12]){r(I,k,11,53,4.1,29,4.1,9719612);for(let $=0;$<4;$++)r(I,k,14+$*3,53,4.17,1.31,4.17,wn)}n(I,0,2,53,37,11,13,6575185)}else if(O){for(let k=0;k<13;k++)Math.abs(oo(k*.44))>.32&&_(I,30*oo(k*.44),30*lc(k*.44),6+M()*6);for(let k of[-1,1]){let $=e(I,47,0,k*16);n($,13,12,0,17,29,16,15504245);for(let G=0;G<9;G++)n($,13,2.9*G,0,19,.46,17,wn),n($,4.43,2.9*G+1.28,0,.28,1.66,15,ia,u);n($,6,16,0,2.56,27,3,16301451),n($,6,29,0,1.62,4,1.77,wn)}for(let k=-2;k<=2;k++){let $=e(I,-24,0,k*5.3);r($,0,1.24,0,.075,2.48,.075,jr),t($,sa,0,2.57,0,3.84,.93,3.84,k%2?ra:ia);for(let G of[-1,1])n($,.71,.24,G*.88,2.18,.26,.81,wn)}}else if(B){for(let k=0;k<2;k++){r(I,-24,7,14+k*6,5.61,14,5.61,11646388,u),t(I,sa,-24,15,14+k*6,6.06,2.37,6.06,fn);for(let $=1;$<14;$+=2)r(I,-24,$,14+k*6,5.73,.136,5.73,fn)}for(let k=-6;k<=6;k++){r(I,18,.73,k*4,.23,1.68,.23,jr),n(I,32,.48,k*4,24,1.05,3.61,k%2?10718516:12429899);for(let $ of[-1,1])S(I,$*46,k*6,7+M()*7)}for(let k of[.81,1.32])n(I,18,k,0,.115,.173,48,wn)}else{t(I,df(128,-.74),0,0,0,1,1,1,9689334,g);for(let k=0;k<=70;k++){let $=2.03+k*5.49/70,G=105+18*M(),X=20+17*M()+11*oo($*7),K=G*oo($),se=G*lc($);t(I,sa,K,X*.45,se,51,X*1.25,51,5596258),X>28&&t(I,sa,K,X*.948,se,11,X*.27,11,16378589),S(I,81*oo($),81*lc($),6+6*M())}for(let k=0;k<19;k++)n(I,28+k*.88,-.012,-3,.853,.15,4,jr);for(let k of[-1,1])for(let $=0;$<6;$++)r(I,28+$*3,-.74,-3+k*2,.24,3.67,.24,jr);for(let k=0;k<4;k++){let $=e(I,47+k*4,-.54,-8+k*5.5,k*1.43);r($,0,0,0,1.81,.51,4.35,k%2?ra:wn),r($,0,.26,0,1.55,.09,3.86,jr),r($,0,.32,0,1.3,.09,3.45,fn)}}w(I)}for(let[y,I,F]of[[0,-72,"PORT  CALDERHOOK"],[142,-72,"DORALUNA  BEACH"]]){let B=A(y,I,20);for(let D of[-1,1])r(B,D*9,3.61,0,.27,7.22,.27,fn);n(B,0,7.18,0,18.8,.4,.52,fn),l(B,0,6.91,.37,11.4,1.75,F,"#135345","#fff9da"),l(e(B,0,0,0,Mm),0,6.91,.37,11.4,1.75,"MIRALUZ","#135345","#fff9da"),w(B)}return{hidden:b,step(y){for(let I of v)I.g.visible=cc(y.x-I.x,y.z-I.z)<I.r+146}}}var uM=new Zt,{PI:fc,sin:Sm,cos:Tm}=Math,sn=16770751,Mi=2110790,pf=1342329,Zr=13123638,dc=16765049,hM={hotel:["HOTEL ROSA",15240823,2712149],salon:["Lola",16762743,10302786],cafe:["CAF\xC9 NORTE",6928556,2049381],florist:["FLORISTA",14191734,2192977],suites:["LOS ARCOS",15720378,11558211],market:["MERCADO  LAS  FLORES",15972180,Zr],bakery:["PANADER\xCDA",16239492,2250337],post:["CORREOS",9749439,1198960],gym:["SANTA LUZ   \u2022   BOXING CLUB",11753023,Mi],bank:["BANCO VELORA",14669245,2713964],auto:["CALLE  8   MOTOR",7705500,10825012],radio:["RADIO SOL   97.7 FM",15907477,pf],east:["",8431015,Mi]};function Am({city:i,group:e,add:t,box:n,bar:r,rod:s,oval:o,sign:a,pane:l,paint:c,lit:u,glass:h,surf:f,floor:d,roadMat:g,paving:x,palm:m,windows:p,random:M,bake:v}){let b=e(i.parent),A=[e(i.parent),e(i.parent)];function w(S,_,y,I){let F=(S+_)/2,B=(y+I)/2,D=_-S,O=I-y;d(b,F,B,D,O,0,x);for(let U of[-1,1]){n(b,F+U*D/2,-.051,B,.15,.15,O,sn),n(b,F,-.051,B+U*O/2,D,.15,.15,sn);for(let P of[-1,1])n(b,F+U*D/2,-.038,B+P*(O/2-1.24),.17,.142,2.4,Zr),n(b,F+U*(D/2-1.24),-.038,B+P*O/2,2.4,.142,.17,Zr)}}d(b,98,0,122,114,-.115,g,6);for(let[S,_]of[[32,47],[57,91],[101,137],[147,159]])w(S,_,-15.5,12.5),S===32||S===147?(w(S,_,-49,-24),w(S,_,21.5,49)):(w(S,_,-37,-24),w(S,_,21.5,35.5),w(S,_,-49,-45),w(S,_,43.5,49));for(let S of _i){for(let _=-49;_<49;_+=3.5)if(ki.every(([y])=>Math.abs(y-_)>5.4)){n(b,S,-.104,_,.125,.012,2,dc);for(let y of[-1,1])n(b,S+4.57*y,-.106,_,.08,.012,2.9,sn)}for(let[_]of ki)for(let y=-4;y<=4;y++)for(let I of[-1,1])S===142&&I===1&&Math.abs(_)>30||S===52&&I===-1&&Math.abs(_)>30||n(b,S+I*6.43,-.105,_+y*.87,1.96,.012,.46,sn)}for(let[S]of ki)for(let _=Math.abs(S)>30?57.5:31;_<143;_+=3.8)_i.every(y=>Math.abs(_-y)>8)&&n(b,_,-.105,S,2.38,.011,.094,dc);for(let S=32;S<159;S+=3.76)for(let _ of[-49.5,49.5])_<0&&Math.abs(S-142)<10||(n(b,S,.3,_,3.8,.89,.54,12627353),n(b,S,.72,_,3.8,.09,.55,sn),n(b,S,.47,_,1.5,.18,.56,Zr));n(b,158.7,1,0,.7,2.4,100,10191472);for(let[S,_]of Vi)m(i,S,_,6+M()*3.6);for(let S of _i)for(let _ of[-25.6,23.1]){let y=e(b,S-6.2,0,_);s(y,0,3,0,.14,6,.14,Mi),r(y,[0,5.65,0],[2.43,6.27,0],.085,Mi),n(y,2.64,6.26,0,1.13,.14,.42,Mi),n(y,2.67,6.16,0,1.02,.08,.33,dc,u),a(e(y,0,3.84,0,fc),0,0,.1,2.83,.56,S===52?"LAS FLORES":S===96?"SANTA LUZ":"AV. DEL SOL","#135755","#fff4d3")}let C=e(b,73,0,-6);for(let[S,_,y,I]of[[.14,5.38,.26,sn],[.39,4.92,.36,pf],[.59,5.06,.12,sn],[.68,4.77,.062,4041143],[1,.68,1.22,sn],[1.68,2.43,.2,pf],[1.79,2.28,.05,5951180],[2,.31,.4,sn]])s(C,0,S,0,_,y,_,I,c);for(let S=0;S<12;S++){let _=S*fc/6;r(C,[1.13*Tm(_),1.81,1.13*Sm(_)],[1.42*Tm(_),.69,1.42*Sm(_)],.048,10153196,u)}for(let[S,_,y,I,F,B]of pr){if(B==="fountain")continue;let D=e(A[+(S>96)],S,0,_),[O,U,P]=hM[B],z=B==="market",V=B==="gym";n(D,0,F/2,0,y,F,I,U,f.plaster),n(D,0,F-.23,0,y+.55,.39,I+.55,P),n(D,0,F+.075,0,y+.75,.22,I+.75,sn),n(D,0,F+.53,0,y*.71,1,I*.56,U);for(let k=0;k<3;k++){let $=y*(k-1)*.18;n(D,$,F+1.24,0,1.4,.72,1.21,8882054);for(let G=0;G<3;G++)n(D,$,F+1.09+G*.14,.616,1.19,.06,.02,Mi)}let W=S>147||S===39?3:_>0?2:0;for(let k=0;k<4;k++){let $=k%2?I:y,G=e(D,0,0,0,k*fc/2);G.translateZ((k%2?y:I)/2);let X=Math.max(2,Math.floor($/2.87)),K=($-.82)/X;n(G,0,.31,.018,$,.61,.09,P),n(G,0,3.76,.18,$+.17,.24,.63,P);for(let re=0;re<X;re++){let ue=(re-(X-1)/2)*K;if(k===W)if(V||B==="radio"){l(G,ue,1.73,.12,K-.27,2.51,P);for(let fe=0;fe<6;fe++)n(G,ue,2.88-fe*.118,.28,K-.21,.073,.12,P);if(re===1||re===X-2)if(V){n(G,ue,1.44,.29,1.27,1.63,.045,16768934),a(G,ue,1.95,.32,1.22,.42,"VIERNES","#a8312c","#fff0cf"),a(G,ue,1.02,.32,1.22,.61,"BOXEO","#242c38","#fff0cf");for(let fe of[-1,1])o(G,ue+.21*fe,1.55,.338,.41,.38,.07,Zr)}else a(G,ue,1.65,.32,1.74,.56,"ON AIR","#96212a","#ffdfb4","neon")}else l(G,ue,1.73,.12,K-.27,2.51,P,z?0:(re+Math.floor(S))%4,re%4);else n(G,ue,1.88,.046,K-.31,2.13,.08,Mi),n(G,ue,1.85,.115,K-.45,1.84,.085,8890796,h),n(G,ue,1.85,.18,.062,1.9,.05,sn);for(let fe=5.52;fe<F-1;fe+=3){let Ae=B==="bank"?K-.13:K*.65;n(G,ue,fe,.064,Ae+.2,1.97,.14,P),t(G,uM,ue,fe,.14,Ae,1.83,1,16777215,p),n(G,ue,fe-.98,.2,Ae+.43,.11,.44,sn),k===W&&(n(G,ue,fe,.16,.072,1.89,.09,sn),(B==="hotel"||B==="suites"||B==="salon")&&(n(G,ue,fe-1.04,.55,K-.08,.15,1.32,sn),n(G,ue,fe-.59,1.12,K-.15,.83,.09,P),n(G,ue,fe-.15,1.12,K-.11,.07,.17,sn)))}}if(k!==W||!O)continue;let se=Math.min($-.61,Math.max(4,O.length*.63));if(z||V||B==="cafe"||B==="florist"||B==="bakery"){let re=Math.round($/.6);for(let ue=0;ue<re;ue++){let fe=(ue-(re-1)/2)*$/re,Ae=ue%2?sn:P;n(G,fe,3.19,.94,$/re+.006,.085,1.96,Ae).rotation.x=.31,n(G,fe,2.77,1.85,$/re,.3,.085,Ae)}}else n(G,0,3.21,.66,$+.07,.25,1.55,P),n(G,0,3.04,1.36,$-.24,.08,.11,dc,u);if(n(G,0,4.21,.38,se+.28,1.38,.32,Mi),a(G,0,4.21,.55,se,1.2,O,V?"#80232b":z?"#176253":"#193a49","#ffe6ab",B==="salon"?"script":"neon"),z){for(let re=-4;re<=4;re++)if(re){let ue=re*2.35;n(G,ue,.5,.5,2.12,.96,.93,10379318);for(let fe=0;fe<4;fe++)n(G,ue,.21+fe*.19,1,2.19,.135,.04,13206601);for(let fe=0;fe<12;fe++)o(G,ue+(fe%6-2.5)*.301,1.055+M()*.07,.3+Math.floor(fe/6)*.41,.295,.286,.32,[14369828,15768358,6986821][Math.abs(re)%3])}}if(V)for(let re of[-1,1])s(G,re*5.7,2.31,.65,.045,1.49,.045,Mi),s(G,re*5.7,1.37,.65,.54,1.4,.54,Zr),s(G,re*5.7,1.93,.65,.565,.22,.565,Mi)}if(B==="radio"){let k=e(D,0,F+1,0);for(let $=0;$<8;$++){let G=1.63-$*.18,X=G-.18,K=$%2?Zr:sn,se=$*3;for(let re of[-1,1])for(let ue of[-1,1])r(k,[re*G,se,ue*G],[re*X,se+3,ue*X],.133,K),r(k,[re*G,se,ue*G],[-re*X,se+3,ue*X],.06,K),r(k,[re*G,se,ue*G],[re*X,se+3,-ue*X],.06,K)}o(k,0,24,0,.54,.67,.54,16725287,u);for(let $ of[0,fc])a(e(D,0,F+2.42,0,$),0,0,4.67,11.52,2.42,"SOL  97.7","#922934","#ffedac","neon")}}for(let S of[b,...A])v(S);return A}function fM(){let e=new Uint8Array(1048576),t=8146,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(f){let d=Float32Array.from({length:f*f},n),g=f-1,x=(m,p)=>d[(m&g)+f*(p&g)];return(m,p)=>{let M=m*f/512,v=p*f/512,b=M|0,A=v|0,w=M-b,C=v-A;return w*=w*(3-2*w),C*=C*(3-2*C),(1-C)*((1-w)*x(b,A)+w*x(b+1,A))+C*((1-w)*x(b,A+1)+w*x(b+1,A+1))}}let[s,o,a,l,c,u]=[4,8,16,32,64,128].map(r);for(let f=0;f<512;f++)for(let d=0;d<512;d++){let g=4*(d+f*512);e[g]=255*(.78*n()+.22*u(d,f)),e[g+1]=255*(.44*s(d,f)+.26*o(d,f)+.14*a(d,f)+.09*l(d,f)+.05*c(d,f)+.02*u(d,f)),e[g+2]=255*(.49*l(d,f)+.27*c(d,f)+.16*u(d,f)+.08*n()),e[g+3]=255}let h=new Go(e,512,512,bn);return h.magFilter=nn,h.minFilter=pi,h.generateMipmaps=!0,h.wrapS=h.wrapT=ri,h.needsUpdate=!0,h}var mf=`
#include <project_vertex>
place=(modelMatrix*vec4(transformed,1.)).xyz;
`;function dM(i,e,t){return i.customProgramCacheKey=()=>e,i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=`varying vec3 place;
`+n.vertexShader.replace("#include <project_vertex>",mf),n.fragmentShader=`varying vec3 place;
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
#include <opaque_fragment>`)},i}function wm(i){let e=new si(384,216,{depthBuffer:!0,stencilBuffer:!1}),t=fM(),n=new Vt,r=new H,s=new H,o={speck:{value:t},mirrorMap:{value:e.texture},mirrorVP:{value:new Ze}},a=(x,m)=>dM(x,m,o),l=a(new Ct({roughness:.93,vertexColors:!0}),"plaster"),c=0,u=!0,h=new H,f=new Wt;function d(x,m){let p=Math.min(i?.34:.46,(i?432:768)/Math.max(x,m));e.setSize(Math.max(32,Math.round(x*p)),Math.max(32,Math.round(m*p))),u=!0}function g(x,m,p,M){if(i&&!u&&c++%2===1&&h.distanceToSquared(p.position)<.4&&f.angleTo(p.quaternion)<.085)return;u=!1,h.copy(p.position),f.copy(p.quaternion),r.copy(p.position),r.y=-r.y-.23,p.getWorldDirection(s),s.y*=-1,n.position.copy(r),n.up.set(0,-1,0),n.lookAt(s.add(r)),n.projectionMatrix.copy(p.projectionMatrix),n.updateMatrixWorld(),o.mirrorVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let v=M.map(w=>w.visible),b=x.getRenderTarget(),A=x.shadowMap.autoUpdate;M.forEach(w=>w.visible=!1),x.shadowMap.autoUpdate=!1;try{x.setRenderTarget(e),x.render(m,n)}finally{x.setRenderTarget(b),x.shadowMap.autoUpdate=A,M.forEach((w,C)=>w.visible=v[C])}}return{map:t,bind:a,plaster:l,reflect:g,resize:d}}function Em(i){let e=new Nn({side:un,depthWrite:!1,uniforms:{textureN:{value:i}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
 }`}),t=new ct(new Vs(201,32,20),e);return t.frustumCulled=!1,t.renderOrder=-2,t}function oa(i,e=!1){return i.customProgramCacheKey=()=>e?"storefront":"glazing",i.onBeforeCompile=t=>{t.vertexShader=`varying vec3 place;varying vec3 outside;
`+t.vertexShader.replace("#include <project_vertex>",mf+"outside=normalize(mat3(modelMatrix)*normal);"),t.fragmentShader=`varying vec3 place;varying vec3 outside;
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
  `)},i}function pc(i){i.customProgramCacheKey=()=>"polished",i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 place;varying vec3 outside;
`+e.vertexShader.replace("#include <project_vertex>",mf+"outside=normalize(mat3(modelMatrix)*normal);"),e.fragmentShader=`varying vec3 place; varying vec3 outside;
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
  `)}}var{cos:mc,sin:aa,PI:bi}=Math;function Rm({root:i,group:e,add:t,box:n,bar:r,bake:s,texture:o,footprint:a,shell:l,paint:c,lit:u,mobile:h}){let f=new Ct({roughness:.27,metalness:.29,vertexColors:!0,side:Ht});pc(f);let d=oa(new Ct({color:7902366,metalness:.25,roughness:.17,transparent:!0,opacity:.48,depthWrite:!1,vertexColors:!0,side:Ht})),g=1315867,x=2303275,m=14144455,p=15764003,M=[11347994,3184518,2509159,12220984,12795945,2318683],v=[16757592,15656905,13084777,16770764,16772282,11980988],b=new Un(1,1,1,h?20:32),A=new Vr(.207,.015,6,h?20:30),w=o(128,128,F=>{let B=F.createRadialGradient(64,64,0,64,64,64);for(let[D,O]of[[0,1],[.12,.57],[.36,.17],[.75,.033],[1,0]])B.addColorStop(D,"rgba(255,255,255,"+O+")");F.fillStyle=B,F.fillRect(0,0,128,128)});function C(F,B,D,O,U,P){let z=new gl(new Vo({map:w,color:P,transparent:!0,blending:Ur,depthWrite:!1}));return z.position.set(B,D,O),z.scale.set(U,U*.68,1),F.add(z),z}function S(F,B,D,...O){let U=[],P=[];for(let V of[0,1,2,0,2,3])U.push(...O[V]),P.push(V===1||V===2?1:0,V>=2?1:0);let z=new _t;z.setAttribute("position",new Ke(U,3)),z.setAttribute("uv",new Ke(P,2)),z.computeVertexNormals(),t(F,z,0,0,0,1,1,1,B,D)}function _(F,B,D){let O=new mt,U=e(O,0,0,0);O.position.set(F*.899,.338,B);let P=(z,V,W,k,$)=>{let G=t(U,b,F*z,0,0,V,W,V,k,$);return G.rotation.z=bi/2,G};P(0,.336,.226,1184279),P(.107,.318,.041,2302503),P(.124,.297,.016,1316122),P(.133,.222,.019,m,c),P(.148,.197,.025,2631466),t(U,A,F*.146,0,0,1,1,1,m,c).rotation.y=bi/2;for(let z=0;z<(D?14:7);z++){let V=bi*2*z/(D?14:7),W=D?.138:.115;n(U,F*.164,aa(V)*W,mc(V)*W,.018,D?.024:.048,D?.119:.164,D?13943198:11315361,c).rotation.x=-V}P(.17,.067,.028,13485747,c),P(.188,.039,.013,4207665);for(let z=0;z<5;z++)n(U,F*.191,.051*aa(z*1.257),.051*mc(z*1.257),.014,.016,.016,m);return s(U),{pivot:O,roll:U,z:B}}function y(F){let[B,D,,,O]=On[F],U=M[O],P=v[O],z=O%2===1,V=new mt,W=e(i,B,-.115,D,B<0?bi:0),k=e(W),$=[],G=[],X=[],K=z?1.434:1.381,se=z?-1.127:-.916,re=z?.419:.262;a(k,0,0,3.54,6.52,.017);for(let de of[-1,1])for(let Q of[-1,1])a(k,de*.884,1.42*Q,.84,1.12,.021);s(k),n(V,0,.382,0,1.55,.411,4.59,g),n(V,0,.568,.021,1.721,.449,4.642,U,c),l(V,[[.68,.948,2.38,-2.36,.129],[.755,.967,2.37,-2.36,.136,.021],[.837,.923,2.22,-2.28,.116,.067],[.887,.851,1.13,-1.62,.145]],U,f),l(V,[[K-.04,.747,re+.066,se-.04,.093],[K+.014,.721,re,se,.1],[K+.034,.618,re-.182,se+.14,.12]],O===3?16769200:U,f),S(V,2503493,d,[-.815,.885,1.095],[.815,.885,1.095],[.724,K,re],[-.724,K,re]),S(V,2503744,d,[.818,.897,-1.679],[-.818,.897,-1.679],[-.701,K,se],[.701,K,se]),n(V,0,.892,-1.691,1.626,.031,.042,g),n(V,0,.892,1.095,1.61,.024,.044,g);for(let de of[-1,1]){let Q=te=>de*te,oe=(te,xe,ge)=>[Q(te),xe,ge];for(let te of[-1,1]){let xe=te*1.42,ge=_(de,xe,z);G.push(ge),W.add(ge.pivot);for(let ve=0;ve<14;ve++){let Ne=ve/14*bi,Ce=(ve+1)/14*bi,Ue=oe(.968,.319+.402*aa(Ne),xe+.419*mc(Ne)),ze=oe(.968,.319+.402*aa(Ce),xe+.419*mc(Ce));S(V,U,f,Ue,ze,oe(.961,.756,ze[2]),oe(.961,.756,Ue[2])),r(V,Ue,ze,.029,z?m:3679013,c)}for(let ve of[-1,1])r(V,oe(.968,.319,xe+ve*.419),oe(.948,.223,xe+ve*.427),.026,x);n(V,Q(.903),.46,te*2.091,.119,.496,.506,U,c),n(V,Q(.964),.568,te*2.069,.023,.061,.421,x),n(V,Q(.965),.645,te*2.174,.024,.078,.152,te>0?p:11936798,u),n(V,Q(.91),.246,te*2.055,.128,.064,.444,g)}n(V,Q(.88),.471,0,.136,.51,2.024,1907488),n(V,Q(.927),.234,0,.088,.096,2.048,U,c),n(V,Q(.975),.25,0,.011,.036,2.023,x),n(V,Q(.946),.493,-.916,.041,.421,.199,U,c);let Se=z?-.292:-.796;z&&(n(V,Q(.951),.51,-.649,.027,.475,.673,U,c),n(V,Q(.974),.683,-.787,.03,.044,.21,m,c),n(V,Q(.971),.558,-.652,.017,.041,.704,g));let _e=new mt,R=e(_e,0,0,0),E=.999-Se;if(_e.position.set(Q(.951),0,.999),n(R,0,.514,-E/2,.055,.475,E-.016,U,c),n(R,Q(.031),.549,-E/2,.023,.051,E-.02,x),n(R,Q(.041),.568,-E/2,.012,.014,E-.01,m,c),n(R,Q(.033),.699,-E+.186,.026,.059,.207,g),n(R,Q(.05),.716,-E+.186,.026,.021,.189,m,c),n(R,Q(.03),.742,-E/2,.013,.019,E-.028,P,c),S(R,U,f,oe(.023,.749,-.015),oe(.023,.749,-E),oe(-.104,.894,-E),oe(-.104,.894,0)),r(R,oe(-.103,.894,-E),oe(-.104,.894,-.002),.042,z?m:g,c),S(R,2241355,d,oe(-.095,.886,-E),oe(-.104,.889,.004),oe(-.227,K-.041,re-.977),oe(-.219,K-.041,-E+.023)),r(R,oe(-.104,.895,-E),oe(-.216,K-.023,-E+.014),.049,g),r(R,oe(-.1,.877,-.061),oe(.092,1.008,-.15),.041,x),n(R,Q(.12),1.014,-.154,.181,.113,.111,U,c),n(R,Q(.122),1.014,-.214,.157,.088,.021,m,d),s(R),X.push({k:de,hinge:_e}),S(V,2504260,d,oe(.838,.898,-1.513),oe(.846,.891,Se),oe(.738,K-.036,Se+.028),oe(.719,K-.036,se+.058)),S(V,U,f,oe(.82,.887,-1.71),oe(.856,.887,-1.39),oe(.734,K,se+.095),oe(.701,K+.01,se-.043)),r(V,oe(.835,.894,1.061),oe(.721,K,.36+(z?.093:-.072)),.074,U,c),r(V,oe(.751,K-.018,se),oe(.751,K-.018,re+.06),.039,z?m:x,c),r(V,oe(.791,.907,-1.692),oe(.674,K-.013,se+.022),.041,x),r(V,oe(.84,.898,-1.62),oe(.84,.898,Se),.042,z?m:g,c),n(V,Q(.916),.779,-1.587,.025,.02,1.271,P,c),!z)for(let te=0;te<4;te++)r(V,oe(.849,.923+te*.056,-1.36+te*.091),oe(.854,.923+te*.056,-1.214+te*.091),.03,x);r(V,oe(.53,.87,1.17),oe(.579,.823,2.149),.015,4271400),n(V,Q(.425),.673,-.545,.486,.548,.185,3286564).rotation.x=-.19,n(V,Q(.425),1.01,-.61,.335,.207,.142,4600878),n(V,Q(.425),.447,-.21,.527,.133,.672,4994096),n(V,Q(.392),.765,-1.126,.648,.205,.28,2697003)}n(V,0,.889,-.32,1.636,.017,2.638,2301473),n(V,0,.722,.721,1.64,.282,.404,x),n(V,0,.844,.487,1.577,.099,.151,3286817),t(V,A,.406,.834,.271,.871,.871,.861,g).rotation.x=.268;for(let de of[-1,1]){let Q=new mt;if(Q.position.z=de*2.38,Q.rotation.y=de<0?bi:0,n(Q,0,.325,0,1.813,.136,.074,x),n(Q,0,.429,.016,1.938,.127,.146,z?m:U,c),n(Q,0,.446,.09,1.94,.054,.03,g),n(Q,0,.502,.087,1.853,.019,.02,m,c),n(Q,0,.634,.012,1.847,.232,.033,g),de===1){for(let oe=0;oe<6;oe++)n(Q,0,.563+.027*oe,.039,.76,.011,.012,11512742,c);n(Q,0,.64,.041,.073,.12,.02,12884820,c)}for(let oe of[-1,1])if(de<0){n(Q,oe*.585,.637,.032,.615,.169,.04,5707032);for(let Se=0;Se<4;Se++){let _e=.352+Se*.149;n(Q,oe*_e,.64,.055,.128,.13,.017,Se===3?15295e3:9704976,u);for(let R=0;R<3;R++)n(Q,oe*_e,.599+.04*R,.07,.124,.014,.013,Se===3?16750113:15148818,u)}}else{for(let Se=0;Se<2;Se++)n(Q,oe*(.512+.191*Se),.645,.035,.178,.135,.039,16113578,u),n(Q,oe*(.512+.191*Se),.65,.057,.14,.088,.009,16773326,u);n(Q,oe*.838,.645,.041,.062,.143,.026,p,u)}if(de<0){let oe=o(256,96,(Se,_e,R)=>{Se.fillStyle="#ffedcd",Se.fillRect(0,0,_e,R),Se.fillStyle="#a4412d",Se.font="bold 17px sans-serif",Se.textAlign="center",Se.fillText("SANTA  VELORA",128,20),Se.fillStyle="#192e49",Se.font="bold 60px sans-serif",Se.fillText("MLZ  "+(180+F),128,77,226),Se.strokeStyle="#514c50",Se.lineWidth=7,Se.strokeRect(0,0,_e,R)});t(Q,new Zt,0,.632,.075,.459,.171,1,16777215,new Mt({map:oe,vertexColors:!0}));for(let Se of[-1,1]){let _e=t(Q,b,Se*.656,.206,.023,.07,.169,.07,m,c);_e.rotation.x=bi/2,t(Q,b,Se*.656,.206,.112,.053,.013,.053,g).rotation.x=bi/2}if(!z){for(let Se of[-1,1])n(Q,Se*.58,.859,-.22,.065,.132,.113,g);n(Q,0,.926,-.22,1.807,.051,.172,U,c).rotation.x=.14}}V.add(Q)}s(V);for(let de of X)V.add(de.hinge);W.add(V),W.updateWorldMatrix(!0,!0);let ue=new mt,fe=new Map,Ae=W.matrixWorld.clone().invert();W.traverse(de=>{if(!de.isMesh)return;fe.has(de.material)||fe.set(de.material,[]);let Q=de.geometry.clone();Q.applyMatrix4(new Ze().multiplyMatrices(Ae,de.matrixWorld)),fe.get(de.material).push(Q)});for(let[de,Q]of fe){let oe=new ct(Hr(Q),de);oe.castShadow=!de.isMeshBasicMaterial&&de!==d,oe.receiveShadow=!0,ue.add(oe),Q.forEach(Se=>Se.dispose())}i.add(ue);let ke=new Mt({color:16726307}),ee=new Mt({color:16775640});for(let de of[-1,1]){let Q=new ct(new Xt(.413,.081,.017),ke);Q.position.set(de*.503,.642,-2.463),V.add(Q);let oe=new ct(new Xt(.157,.071,.02),ee);oe.position.set(de*.331,.344,-2.428),V.add(oe);let Se=C(V,de*.52,.639,-2.491,1.31,16723730),_e=C(V,de*.62,.626,2.456,1.36,16768426),R=new ct(new Zt(.835,2.56),new Mt({color:16722704,transparent:!0,depthWrite:!1,map:w,blending:Ur}));R.rotation.x=-bi/2,R.position.set(de*.55,.014,-2.95),W.add(R),$.push({light:Q,reverse:oe,red:Se,warm:_e,trail:R})}function Me(de,Q){let oe=Q.seat===F,Se=Q.door?.id===F?Q.door:null;if(W.position.set(de.x,de.y,de.z),W.rotation.y=de.angle,W.visible=!!(oe||Se),ue.visible=!W.visible,ue.visible){ue.position.copy(W.position),ue.rotation.y=de.angle;return}V.rotation.x=de.pitch,V.rotation.z=de.roll,V.position.y=oe?.0025*aa(Q.clock*31)+de.impact*.013:0;for(let _e of X)_e.hinge.rotation.y=Se&&_e.k===Se.side?-_e.k*1.04*dt(0,.29,Se.f)*(1-dt(.61,1,Se.f)):0;for(let _e of G)_e.pivot.rotation.y=_e.z>0?de.steer:0,_e.roll.rotation.x=de.spin;for(let _e of $)_e.light.visible=oe&&de.brake,_e.reverse.visible=oe&&de.gear===-1,_e.red.visible=_e.warm.visible=_e.trail.visible=oe,_e.red.material.opacity=de.brake?.98:.32,_e.warm.material.opacity=.57,_e.trail.material.opacity=de.brake?.825:.276}return{base:W,body:V,update:Me}}let I=On.map((F,B)=>B?y(B):null);return{list:I,step(F){for(let B=1;B<I.length;B++)I[B].update(F.fleet[B],F)}}}var{cos:Cm,sin:pM,PI:li}=Math;function Pm({city:i,group:e,add:t,box:n,bar:r,rod:s,oval:o,sign:a,texture:l,paint:c,lit:u,leaf:h}){let f=1788,d=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,g=y=>y[Math.floor(d()*y.length)],x=11372640,m=1913656,p=16770758,M=5534777,v=new Mt({transparent:!0,opacity:.66,depthWrite:!1,vertexColors:!0,map:l(128,128,y=>{let I=y.createRadialGradient(64,64,3,64,64,64);I.addColorStop(0,"rgba(24,16,16,1)"),I.addColorStop(.64,"rgba(24,12,16,.47)"),I.addColorStop(1,"rgba(24,12,16,0)"),y.fillStyle=I,y.fillRect(0,0,128,128)})}),b=new Zt;function A(y,I,F,B){t(i,b,y,.008,I,F,B,1,16777215,v).rotation.x=-li/2}for(let[y,I]of Zn)A(y,I,2.1,2.55);for(let[y,I]of Wr)A(y,I,1.58,3.55);for(let[y,I]of gr){A(y,I,1.22,1.22);let F=Math.sign(y);for(let D of[.14,.27,.68,.85,5.91,6.37])s(i,y,D,I,D<1?.318:.157,.052,D<1?.318:.157,x,c);let B=e(i,y,0,I,-F*li/2);n(B,0,2.1,.089,.455,.657,.047,m),I===31||I===-38?a(B,0,2.1,.121,.426,.618,"BUS","#175162","#fff1c6"):a(B,0,2.1,.121,.426,.618,"P","#1e6963","#f5eace")}for(let y of[-1,1]){for(let I of[22.42,11.44,-14.53,-25.1,34.81,-35]){let F=y*5.639;n(i,F,-.107,I,.451,.018,.884,1710882);for(let B=0;B<12;B++)n(i,F,-.09,I-.395+.071*B,.429,.016,.026,6838605,c);for(let B of[-1,1])n(i,F+B*.207,-.093,I,.026,.014,.865,9797994)}for(let I of[-20,17]){let F=e(i,y*5.05,0,I);s(F,0,-.106,0,.678,.025,.678,2499881),s(F,0,-.091,0,.554,.01,.554,6380114);for(let B=-3;B<=3;B++)n(F,0,-.084,B*.058,.46-.054*Math.abs(B),.012,.025,3352626)}for(let I=0;I<264;I++){let F=y*(5.34+d()**1.9*4.4),B=d()*92-46,D=Math.abs(F)<6.13||Math.abs(B-17)<4.5||Math.abs(B+19.75)<4.24?-.099:.009,O=t(i,b,F,D,B,.014+d()*.034,.04+d()*.089,1,g([10380342,12814667,6902316,6436644,8218946,13152123]));O.rotation.order="YXZ",O.rotation.x=-li/2,O.rotation.y=d()*li}}for(let[y,I,F,B]of[[-13,11.09,0,"OCEAN  DR"],[13,11.41,0,"PALM  AVE"],[-13,-14.48,li,"PALM  AVE"],[13,-25.99,0,"MAR\xC9A  ST"]]){let D=-Math.sign(y),O=e(i,y,3.05,I,F),U=D*Cm(F);r(O,[0,.33,0],[U*1.72,.33,0],.053,m),n(O,U*.89,.024,0,1.57,.395,.092,m),a(O,U*.89,.024,.052,1.54,.37,B,"#17493f","#fffddb")}function w(y,I,F,B){n(y,I,.315,F,B,.51,.42,13085573),n(y,I,.56,F,B+.09,.118,.485,p),n(y,I,.617,F,B-.07,.043,.388,4468511);for(let D=0;D<B*18;D++){let O=I+(d()-.5)*(B-.12),U=F+(d()-.5)*.37,P=.22+d()*.487,z=o(y,O,.56+P*.41,U,.181,P,.122,g([2638381,2774327,M,6782258,9741379]));if(z.rotation.z=d()*1.34-.67,z.rotation.x=(U-F)*3.2,D%2===0){let V=g([13643084,16744833,15483703,14703436]);for(let W=0;W<3;W++)o(y,O+Cm(W*2)*.049,.51+P,U+pM(W*2)*.056,.099,.085,.075,V)}}}let C=new Mt({transparent:!0,opacity:.56,blending:Ur,depthWrite:!1,vertexColors:!0,side:Ht,map:l(128,128,y=>{let I=y.createRadialGradient(64,64,0,64,64,63);for(let[F,B]of[[0,1],[.12,.64],[.36,.27],[.71,.075],[1,0]])I.addColorStop(F,"rgba(255,244,221,"+B+")");y.fillStyle=I,y.fillRect(0,0,128,128)})});function S(y,I,F,B,D,O,U){t(y,b,I,F,B,D,O,1,U,C)}function _([y,I,F,B,D,O],U,P,z,V,W){let k=O==="depot",$=O==="motel",G=O==="diner";for(let X of[-1,1]){let K=X*(B/2-.63);if((k||$||O==="cinema")&&w(U,X*(B/2-2.27),.249,3.01),X===1)for(let re of[.36,.42,.48])n(U,0,re,.031,B,.035,.092,P);let se=e(U,X*B/2,0,-F/2,X*li/2);for(let re of[.38,.46,.54,2.75,2.88])n(se,0,re,.071,F,.063,.071,P);n(se,-F*.31,1.591,.108,1.39,2.413,.119,5654340),n(se,-F*.31,1.535,.18,1.229,2.354,.063,P),n(se,-F*.31+.42,1.39,.249,.09,.19,.09,x,c);for(let re=0;re<7;re++)n(se,-F*.31,.619+re*.044,.228,.678,.029,.036,m);for(let re of[-1,1])s(se,re*(F*.5-.51),D*.5,.108,.107,D,.107,x,c);if(k||$||G||O==="cinema"){let re=$?"PALMERA":k?"SANTA VELORA":G?"Bluebird":"CINE  MIRAMAR",ue=$?"MOTOR LODGE    \u2022    POOL    \u2022    A/C":k?"INTERCITY    \u2022    TICKETS    \u2022    PARCELS":G?"BURGERS    \u2022    PIE    \u2022    COFFEE":"TWO SHOWS NIGHTLY",fe=$?"#923544":k?"#224861":G?"#b03437":"#7b2c37";n(se,1,1.665,.134,6.32,1.845,.156,7950404),a(se,1,1.88,.221,6.17,1.206,re,fe,"#fff0c8",G||$?"script":"neon"),a(se,1,1.031,.221,6.17,.412,ue,"#f9d59d",fe)}if(k||$){let re=V+X*1.28;n(U,re,2.16,.192,.15,.78,.27,m),s(U,re,2.16,.38,.149,.56,.149,16769697,u);for(let ue of[-1,1])s(U,re,2.16+ue*.3,.38,.211,.098,.211,x,c);S(U,re,2.16,.51,1.1,1.42,16751185)}O!=="bar"&&(n(U,K,2.11,.425,.158,1.06,.105,m),r(U,[K,2.12,.42],[K,2.89,W-.149],.055,x,c))}for(let X=-B/2+.63;X<B/2;X+=1.02)n(U,X,2.83,W/2,.043,.063,W-.024,7557445),($||G||O==="cinema")&&(o(U,X,2.89,W+.099,.089,.089,.092,16770743,u),S(U,X,2.89,W+.156,.664,.664,16750650));for(let X=-B/2+1.3;X<B/2;X+=2.1){n(U,X,2.845,.8,.82,.055,.254,8742230,c);let K=t(U,b,X,2.792,.8,1.44,.78,1,16751445,C);K.rotation.x=li/2}if(k)for(let X of[-7.88,1.34,6.65]){let K=e(U,X,2.474,1.21,-li/2),se=X<0?"BAY   3":X<3?"TICKETS":"BAY   2";n(K,0,0,0,1.554,.412,.092,m);for(let re of[-1,1])s(K,.52*re,.315,0,.031,.41,.031,x);a(K,0,0,.049,1.51,.376,se,"#193d4a","#ffde8d"),a(e(K,0,0,0,li),0,0,.049,1.51,.376,se,"#193d4a","#ffde8d")}if($){for(let X of[-7.3,-.8,9.2])for(let K of[.09,.52,.62,2.53,2.66,2.776])s(U,X,K,1.35,K<.56?.44:.288,.052,K<.56?.44:.288,x,c);for(let X of[-1,1]){let K=e(U,-5.2+.327*X,6.63,1.54,X*li/2);for(let se=-2;se<3;se++)S(K,0,se*1.2,.09,2.42,2.7,16463400);for(let se=0;se<23;se++)for(let re of[-1,1])o(K,re*.727,3.07-se*.277,.112,.063,.063,.063,16771216,u)}}}return{wall:_,alphaShadow:v,glow:C}}function Lm({root:i,horizon:e,group:t,add:n,box:r,bar:s,rod:o,paint:a,lit:l,sign:c}){let u=[];r(e,-100,.06,0,66,.69,211,8416605);for(let d=-68;d<80;d+=7){for(let g of[-1,1])s(e,[-61,2.4,d],[-61,4.71,d+g*1.93],.449,10191472);r(e,-58.1,5.48,d,.179,.743,7.04,10651763),r(e,-58,5.86,d,.142,.159,7.04,5391174),r(e,-61,4.752,d,5.78,.372,7.013,5720395),r(e,-67,.58,d,1.53,.81,7,10783601),r(e,-67.12,1.096,d,.234,.266,7,15845279),d%2&&(s(e,[-58,5.67,d],[-58,9.3,d],.085,4078914),r(e,-58.56,9.31,d,1.16,.124,.165,4078914),r(e,-58.99,9.245,d,.41,.13,.166,16763764,l))}for(let d=-49;d<50;d+=6.5){let g=t(e,-38.5,0,d);r(g,0,-.116,0,1.592,.31,6.51,9198135);for(let x of[-1,1])o(g,.772,.012,x*2.9,.263,2.184,.263,5587511),o(g,.772,1.124,x*2.9,.351,.182,.351,14930875),r(g,-4,-.115,x*2.7,7.08,.32,.527,10776134)}for(let d of[-35,-24,-10,2,11,26,38]){let g=t(i,-44.5,0,d,.28*Math.sin(d));u.push(g);let x=new Un(1,.67,.95,10);n(g,x,0,-.124,0,1.258,1,3.636,16248532,a),o(g,0,.29,0,2.572,.165,7.322,2113614),o(g,0,.417,0,2.441,.122,7.06,16773067),r(g,0,.69,-.38,1.57,.607,2.94,15655114);for(let m of[-1,1])for(let p of[-1,1])r(g,m*.793,.76,p*.51-.48,.031,.241,.91,2503492);o(g,0,4,.34,.074,7.4,.074,12627350),s(g,[0,1.91,.37],[0,1.91,-2.14],.09,11972263);for(let m of[-1,1])s(g,[0,.421,m*3.1],[0,7.34,.34],.023,3682095);r(g,0,7.24,.033,.033,.35,.64,d>0?13189429:2714235)}let h=t(e,-31.74,1.13,17,li/2);r(h,0,0,0,2.42,.482,.108,7753005),c(h,0,0,.061,2.385,.44,"PELICAN  PIER","#13483f","#fff2c4");for(let d of[-1,1])o(h,.78*d,-.256,0,.067,.91,.067,6046516);let f=function(d){for(let[g,x]of u.entries())x.position.y=.045*Math.sin(d*.72+g*3.1),x.rotation.z=Math.sin(d*.631+g)*.027};return f.boats=u,f}var tn=Math.PI,Kn=Math.sin,ci=Math.cos,gc=(...i)=>new H(...i),Im=i=>new He(i),En=16772557,Jr=2109504,xc=1995124,ao=13191992;var mM=8972763;function Dm(i,e,t,n){let r=wm(t),s=8357,o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=L=>L[Math.floor(o()*L.length)];function l(L,J,j,Y=1){let T=e(L,J);j(T.getContext("2d"),L,J);let q=new zs(T);return q.colorSpace=yt,q.wrapS=q.wrapT=ri,q.repeat.setScalar(Y),q.anisotropy=4,q}let c=new mt;i.add(c);let u=(L,J=0,j=0,Y=0,T=0)=>{let q=new mt;return L.add(q),q.position.set(J,j,Y),q.rotation.y=T,q},h=new Ct({vertexColors:!0,roughness:.89}),f=new Ct({vertexColors:!0,roughness:.32,metalness:.18}),d=new Ct({vertexColors:!0,roughness:.18,metalness:.38}),g=new Mt({vertexColors:!0}),x=new Ct({vertexColors:!0,side:Ht,roughness:.82});oa(d),pc(f),n&&(n.colorSpace=yt,n.anisotropy=4);let m=n?oa(new Mt({map:n,vertexColors:!0}),!0):null,p=new Bs(.5,0),M=new Xt,v=new Vs(.5,8,6),b=new Un(.5,.5,1,9),A=new Un(.5,.5,1,16),w=new Map;function C(L,J,j,Y,T,q,ne,ye,ae,Te=h){let pe=new ct(J,Te);return pe.position.set(j,Y,T),pe.scale.set(q,ne,ye),L.add(pe),pe.tint=ae,pe}let S=(L,...J)=>C(L,M,...J),_=(L,...J)=>C(L,J[3]<.199?p:v,...J),y=(L,...J)=>C(L,b,...J),I=gc(0,1,0);function F(L,J,j,Y,T,q=h){let ne=gc(...J),ye=gc(...j),ae=ne.clone().lerp(ye,.5),Te=y(L,ae.x,ae.y,ae.z,Y,ne.distanceTo(ye),Y,T,q);return Te.quaternion.setFromUnitVectors(I,ye.sub(ne).normalize()),Te}function B(L){L.updateWorldMatrix(!0,!0);let J=L.matrixWorld.clone().invert(),j=new Map,Y=new Ze;L.traverse(T=>{if(!T.isMesh||T.tint===void 0)return;let q=T.geometry,ne=T.material;q.index&&(w.has(q)||w.set(q,q.toNonIndexed()),q=w.get(q));let ye=q.clone();ye.applyMatrix4(Y.multiplyMatrices(J,T.matrixWorld));let ae=Im(T.tint),Te=ye.attributes.position.count,pe=new Float32Array(Te*3);for(let me=0;me<Te;me++){let Ie=ye.attributes.position.getY(me),Ee=ne.isMeshBasicMaterial?1:.67+.33*rt((Ie+.05)/1.64,0,1);(ne===U||ne===O)&&(Ee=1),pe[me*3]=ae.r*Ee,pe[me*3+1]=ae.g*Ee,pe[me*3+2]=ae.b*Ee}ye.setAttribute("color",new zt(pe,3)),j.has(ne)||j.set(ne,[]),j.get(ne).push(ye)}),L.clear();for(let[T,q]of j){let ne=Hr(q,!1),ye=new ct(ne,T);ye.castShadow=!T.isMeshBasicMaterial&&T!==d,ye.receiveShadow=!0,L.add(ye),q.forEach(ae=>ae.dispose())}return L}function D(L,J,j,Y){for(let T=0;T<Y;T++)L.fillStyle=o()>.5?"rgba(246,215,197,.16)":"rgba(34,24,30,.18)",L.fillRect(o()*J,o()*j,o()*2+.4,o()*1.75+.3)}let O=new Ct({map:l(512,512,(L,J,j)=>{L.fillStyle="#48474c",L.fillRect(0,0,J,j),D(L,J,j,41500);for(let Y=0;Y<55;Y++)L.fillStyle="rgba(6,23,30,.034)",L.fillRect(o()*J,0,o()*21+2,j);L.strokeStyle="#312f3466",L.lineWidth=1.5;for(let Y=0;Y<9;Y++){L.beginPath();let T=o()*510,q=o()*500;L.moveTo(T,q);for(let ne=0;ne<20;ne++)L.lineTo(T+=o()*10-4,q+=o()*9-2);L.stroke()}}),roughness:.68,vertexColors:!0}),U=new Ct({map:l(512,512,(L,J,j)=>{L.fillStyle="#756965",L.fillRect(0,0,J,j);for(let Y=0;Y<512;Y+=128)for(let T=0;T<512;T+=128)L.fillStyle=a(["#b9a698","#bea99b","#c7b2a1","#c4b5aa","#c1ad9f"]),L.fillRect(Y+1,T+1,126.5,126.5),L.fillStyle="#36282925",L.fillRect(Y+1,T+1,126,2),L.fillRect(Y+1,T+1,2,126),L.fillStyle="#ffedde77",L.fillRect(Y+1,T+126,126,1),L.fillRect(Y+126,T+1,1,126);D(L,J,j,24500)}),vertexColors:!0});function P(L,J,j,Y,T,q,ne,ye=5.8){let ae=new Zt(Y,T),Te=ae.attributes.uv;for(let me=0;me<4;me++)Te.setXY(me,Te.getX(me)*Y/ye,Te.getY(me)*T/ye);let pe=C(L,ae,J,q,j,1,1,1,16777215,ne);return pe.rotation.x=-tn/2,pe}function z(L,J,j,Y,T,q,ne,ye,ae,Te="block"){let pe=128,me=Math.max(96,Math.round(pe*T/q)),Ie=l(me,pe,(De,Ye,We)=>{De.fillStyle=ye,De.fillRect(0,0,Ye,We),De.strokeStyle=ae,De.lineWidth=We*.02,De.strokeRect(4,4,Ye-8,We-8),De.fillStyle=ae,De.textAlign="center",De.textBaseline="middle",De.font=Te==="script"?"bold italic 84px Georgia, serif":"900 84px Arial, sans-serif",De.shadowColor=ae,De.shadowBlur=Te==="neon"?13:0,De.fillText(ne,Ye*.5,We*.55,Ye*.88)}),Ee=new Mt({map:Ie,vertexColors:!0});return C(L,new Zt,J,j,Y,T,q,1,16777215,Ee)}let V=new Ct({vertexColors:!0,roughness:.36,metalness:.12,map:l(128,192,(L,J,j)=>{let Y=L.createLinearGradient(0,0,0,j);Y.addColorStop(0,"#527789"),Y.addColorStop(.55,"#304655"),Y.addColorStop(.61,"#efb483"),Y.addColorStop(.71,"#977465"),Y.addColorStop(1,"#243944"),L.fillStyle=Y,L.fillRect(0,0,J,j),L.fillStyle="#182930ac";for(let T=0;T<J;T+=11)L.fillRect(T,108+o()*30,12,j);for(let T=0;T<J;T+=14)L.fillStyle="#fff6d51f",L.fillRect(T,0,3,j);L.fillStyle="#20262e92",L.fillRect(0,0,J,22);for(let T=0;T<52;T+=6)L.fillRect(0,T,J,2);L.fillStyle="#fff0c51f",L.beginPath(),L.moveTo(122,0),L.lineTo(119,111),L.lineTo(28,192),L.lineTo(0,192),L.fill()})});function W(L,J,j,Y,T,q,ne=En,ye=-1,ae=0){let Te=ye>=0&&m;if(Te){let pe=new Zt,me=pe.attributes.uv,Ie=ye%2*.5,Ee=ye<2?.5:0;for(let De=0;De<4;De++){let Ye=me.getX(De),We=ae<0?.103:.233,gt=ae<0?.039+(-ae-1)*.103:ae%2*.247;ae>=2&&ae%4>1&&(Ye=1-Ye),me.setXY(De,Ie+.005+gt+We*Ye,Ee+.038+me.getY(De)*.438)}C(L,pe,J,j,Y+.101,T,q,1,16777215,m);for(let De of[-1,1])S(L,J+De*(T/2-.022),j,Y+.135,.05,q+.08,.087,11770999,f),S(L,J,j+De*(q/2-.011),Y+.135,T,.043,.09,11905684,f);for(let De=0;De<ae%4+1;De++)S(L,J,j+q*.455-De*.046,Y+.144,T,.026,.072,6835521)}S(L,J,j,Y,T+.14,q+.16,.17,ne),Te||C(L,new Zt,J,j,Y+.101,T,q,1,16777215,V),S(L,J,j,Y+.12,.045,q,.045,3491656),S(L,J,j+q*.32,Y+.118,T,.04,.05,Jr),S(L,J,j-q/2-.084,Y+.12,T+.27,.14,.29,ne)}r.bind(O,"tarmac"),r.bind(U,"paving");let k=u(c);P(k,0,0,74,114,-.115,O,6);for(let L of[-1,1]){for(let[J,j]of[[-36,24],[-1.5,28],[35,27]]){let Y=J===-1.5;if(Y){P(k,L*15.535,J,19.07,j,0,U),P(k,L*30.645,J,2.71,j,0,U);for(let T of[25.07,29.29])for(let q=0;q<28;q++)S(k,L*T,-.051,J-13.5+q,.157,.165,.989,q<3||q>24?ao:15391934);for(let T of[25.48,28.88])S(k,L*T,-.107,J,.065,.01,26.8,15655103);for(let T of[-14.81,11.81])for(let q of[-1,1])S(k,L*27.18+q*.88,-.108,T,1.52,.012,.16,15127721);for(let T of[-19.75,17])for(let q=8;q<24;q+=4)S(k,q*L,-.106,T,2.5,.012,.086,16172642)}else P(k,L*19,J,26,j,0,U);for(let T=-j/2+.5;T<j/2;T+=1)S(k,L*6.03,-.049,J+T,.23,.17,.993,Math.abs(T)>j*.5-3?ao:15061164);for(let T of[-1,1])S(k,L*(Y?15.535:19),-.05,J+T*j/2,Y?19.07:26,.14,.17,14993062),Y&&S(k,L*30.645,-.05,J+T*j/2,2.71,.14,.17,14993062)}S(k,L*.11,-.109,0,.074,.009,109,14920274),L<0&&S(k,L*31.95,.26,0,.35,.68,100,En);for(let J=-49;J<49;J+=4)L<0&&S(k,L*31.9,.55,J,.51,1.3,.51,13877411),L<0&&S(k,L*31.9,1.23,J,.61,.09,.61,En),Math.abs(J-17)>4&&Math.abs(J+20)>4&&S(k,L*3.71,-.107,J,.095,.01,2.4,14470067);for(let J of[17,-19.75]){for(let j=0;j<10;j++)S(k,-5.45+j*1.21,-.104,J+L*2.9,.66,.01,1.88,15326409);S(k,L*2,-.102,J+L*4.65,3.8,.01,.28,En)}}let $=l(512,256,(L,J,j)=>{L.clearRect(0,0,J,j);for(let Y of[-1,1])for(let T=46;T>=0;T--){let q=(T+.21*o())/48,ne=q*J,ye=(.28+.72*Kn(tn*(q*.96+.04))**.61)*(1-q**6),ae=ye*(95+o()*30),Te=Math.min(511,ne+ye*(44+105*q)),pe=128+Y*ae;L.fillStyle=a(["#dbd481","#89a361","#cada93","#b8ba6e","#eff0bc"]),L.beginPath(),L.moveTo(ne,128-Y*1),L.quadraticCurveTo(ne+(Te-ne)*.24,128+Y*ae*.79,Te,pe),L.quadraticCurveTo(ne+16,128+Y*ae*.46,ne+14,128-Y*1),L.closePath(),L.fill(),L.strokeStyle="#fff3c780",L.lineWidth=1.16,L.beginPath(),L.moveTo(ne+6,128),L.quadraticCurveTo(ne+15,128+Y*ae*.55,Te,pe),L.stroke()}L.fillStyle="#efe484",L.beginPath(),L.moveTo(0,122),L.lineTo(J,128),L.lineTo(0,134),L.fill()});$.wrapS=$.wrapT=gn,x.map=$,x.alphaTest=.34,x.roughness=.69,x.shadowSide=Ht;let G=new Ct({roughness:.89,vertexColors:!0,map:l(256,256,(L,J,j)=>{L.fillStyle="#a28469",L.fillRect(0,0,J,j);for(let Y=0;Y<34;Y++)L.strokeStyle=a(["#54342654","#6c493a6a","#d2aa87ab","#31212160"]),L.lineWidth=1+o()*4,L.beginPath(),L.moveTo(0,Y*8-2),L.bezierCurveTo(56,Y*8+9,173,Y*8-11,J,Y*8-2),L.stroke();D(L,J,j,15280)})});function X(L,J,j,Y){let T=o()*tn*2,q=J,ne=j;for(let Ee=0;Ee<12;Ee++){let De=J+(Ee+1)**2*.006*ci(T),Ye=j+(Ee+1)**2*.006*Kn(T),We=.421-Ee*.014+.141*Math.exp(-Ee*1.1);F(L,[q,Ee*Y/12-.025,ne],[De,(Ee+1)*Y/12+.024,Ye],We,a([14532771,15653065,12627352]),G),y(L,q,Ee*Y/12,ne,We+.01,.048,We+.01,4468776),q=De,ne=Ye}let ye=[],ae=[],Te=[],pe=[];for(let Ee=0;Ee<16;Ee++){let De=Ee*2.403+T,Ye=ci(De),We=Kn(De),gt=(2.18+o()*1.69)*(Y/7.6)**.5,Lt=3.33-Ee*.192,Xe=1.93+o()*1.01,xt=Im(Ee>13?a([9793595,7951921,5329447]):a([5013332,7510089,6847790,8759128,3627316,6524215,10399312])),Ot=(Et,Ai=0)=>[q+gt*Et*Ye-Ai*We,Y+Lt*Et-Xe*Et*Et-.47*Math.abs(Ai)+.045*Kn(Et*12+De),ne+gt*Et*We+Ai*Ye],It=.54+o()*.29;for(let Et=0;Et<7;Et++){let Ai=Et/7,go=(Et+1)/7;for(let N of[-1,1])for(let[ie,ce]of[[Ai,0],[go,0],[go,N],[Ai,0],[go,N],[Ai,N]]){ye.push(...Ot(ie,It*ce)),Te.push(ie,ce*.5+.5);let he=gc((2*ie*Xe-Lt)/gt*Ye-.33*We*N,1,(2*ie*Xe-Lt)/gt*We+.33*Ye*N).normalize();ae.push(...he.toArray());let le=.71+ie*.45;pe.push(xt.r*le,xt.g*le,xt.b*le)}}}let me=new _t;for(let[Ee,De,Ye]of[["position",ye,3],["normal",ae,3],["uv",Te,2],["color",pe,3]])me.setAttribute(Ee,new Ke(De,Ye));let Ie=new ct(me,x);L.add(Ie),Ie.keep=!0;for(let Ee=0;Ee<6;Ee++)_(L,q+.23*Kn(Ee),Y-.29,ne+.23*ci(Ee),.34,.57,.35,6571820);S(L,J,.008,j,1.08,.015,1.22,7625285);for(let Ee of[-1,1])S(L,J+Ee*.54,.015,j,.055,.034,1.24,10256480),S(L,J,.015,j+Ee*.61,1.11,.034,.042,9927002);for(let Ee=0;Ee<13;Ee++){let De=tn*2*o(),Ye=.24+o()*.19,We=_(L,J+Ye*Kn(De),.067,j+Ye*ci(De),.116,.19+o()*.15,.085,a([4807969,6713651,4477988,3560229]));We.rotation.z=-Kn(De)*.96,We.rotation.x=ci(De)*.96}}for(let[L,J]of Zn)X(k,L,J,5.9+o()*4.1);for(let[L,J]of gr){let j=Math.sign(L);y(k,L,3.3,J,.13,6.6,.13,4801354),y(k,L,.42,J,.28,.84,.28,Jr),F(k,[L,6.5,J],[L-j*2.1,7.2,J],.085,4406849),S(k,L-j*2.25,7.17,J,.92,.19,.38,Jr),S(k,L-j*2.25,7.06,J,.83,.08,.32,16767892,g)}for(let L=-49;L<53;L+=17){y(k,11.3,4.76,L,.21,9.52,.21,5652018),S(k,11.3,8.94,L,2.29,.17,.14,3813425);for(let J of[10.5,11.56,12.05])for(let j=0;j<9;j++){let Y=T=>[J,9.08-.65*Kn(T*tn/9),L+T*17/9];F(k,Y(j),Y(j+1),.023,2695466)}}for(let[L,J]of Wr){let j=u(k,L,0,J,Math.sign(L)*tn/2);for(let Y=0;Y<4;Y++)S(j,0,.49,.15*Y-.22,2.1,.07,.13,11497803),Y<3&&S(j,0,.65+Y*.15,-.28,2.1,.121,.055,11365705);for(let Y of[-.78,.78])S(j,Y,.25,0,.09,.49,.55,xc),S(j,Y,.71,-.32,.08,.7,.07,xc)}function K(L,J,j){S(L,J,.32,j,.97,.64,1.13,14270888),S(L,J,.65,j,1.09,.12,1.25,En);for(let Y=0;Y<21;Y++){let T=(o()-.5)*.81,q=o()-.5,ne=_(L,J+T,.95,j+q,.28,.43+o()*.46,.242,a([6780485,2971968,5341278]));ne.rotation.z=-T*1.9,ne.rotation.x=q*1.3,Y%3===0&&_(L,J+T,1.26,j+q,.165,.19,.166,16141143)}}let se={motel:[16167061,2853005,"PALMERA","#125b61","#ffffbd"],depot:[15256994,2383213,"SANTA VELORA  \u2022  BUS","#153851","#ffde89"],bar:[7386800,15033425,"LA PERLA","#b3392c","#fbe2ae"],club:[14792040,3362936,"CASA DEL SOL","#25425b","#ffd283"],cinema:[14277561,12800841,"CIN\xC9 MIRAMAR","#892c39","#ffeba3"],diner:[6926269,9776957,"Bluebird","#ac3739","#ffdc90"],shop:[15571834,3687513,"MAR\xC9A   \u2022   RECORDS","#282438","#ffc89a"]},re=Pm({city:k,group:u,add:C,box:S,bar:F,rod:y,oval:_,sign:z,texture:l,paint:f,lit:g,leaf:x});function ue(L){let[J,j,Y,T,q,ne]=L,ye=Math.sign(J),ae=u(k,J-ye*Y/2,0,j,-ye*tn/2),[Te,pe,me,Ie,Ee]=se[ne];S(ae,0,q/2,-Y/2,T,q,Y,Te,r.plaster),S(ae,0,q-.2,-Y/2,T+.41,.29,Y+.49,pe);for(let Xe of[.16,3.15,q-.57,q+.1])S(ae,0,Xe,-Y/2,T+.28,.17,Y+.25,En);for(let Xe=0;Xe<4;Xe++){let xt=o()*(T-3)-T/2+1.5;S(ae,xt,q+.36,-3-o()*6,1.5,.84,1.94,10262160)}for(let Xe=4.83;Xe<q-1;Xe+=2.74){let xt=Math.floor(T/2.9);for(let Ot=0;Ot<xt;Ot++){let It=T*((Ot+.5)/xt-.5);if(W(ae,It,Xe,0,1.7,1.59),ne==="motel"||ne==="club"){S(ae,It,Xe-.31,.76,2.83,.07,.09,pe);for(let Et=-1.38;Et<1.46;Et+=.3)S(ae,It+Et,Xe-.69,.76,.048,.78,.05,pe);S(ae,It,Xe-1.11,.42,3.14,.21,1.01,En)}else if(Ot%2===1){S(ae,It,Xe-.66,.25,.82,.39,.45,10656913);for(let Et=0;Et<5;Et++)S(ae,It,Xe-.78+.056*Et,.49,.66,.032,.01,5525068)}}for(let Ot of[-1,1])for(let It=0;It<4;It++){let Et=u(ae,Ot*T/2,0,-1.7-It*2.94,Ot*tn/2);W(Et,0,Xe,0,1.65,1.69)}}let De=Bt[ne],Ye=De?(De.z-j)*ye:0,We={shop:1,diner:0,bar:0,motel:2,depot:3}[ne]??-1,gt=Math.floor(T/2.31);for(let Xe=0;Xe<gt;Xe++){let xt=T*((Xe+.5)/gt-.5);Math.abs(xt-Ye)>2.02&&W(ae,xt,1.65,0,T/gt-.27,2.13,En,ne==="motel"&&Math.abs(xt-Ye)>5?-1:We,ne==="motel"?xt<Ye?-1:-4:Xe)}S(ae,Ye,1.38,.13,2.29,2.73,.26,pe);for(let Xe of[-1,1])W(ae,Ye+Xe*.49,1.6,.25,.77,1.87,Jr,We,Xe<0?-2:-3),F(ae,[Ye+Xe*.17,.89,.41],[Ye+Xe*.17,1.42,.41],.052,En);let Lt=ne==="depot"?2.78:1.75;re.wall(L,ae,pe,Te,Ye,Lt),S(ae,0,2.96,Lt/2,T+.13,.22,Lt,pe);for(let Xe of[0,.14])S(ae,0,2.9+Xe,Lt+.03,T+.19,.047,.09,Xe?mM:16756330,g);for(let Xe=-T/2+1.3;Xe<T/2;Xe+=2.1)S(ae,Xe,2.811,.8,.69,.037,.19,16768407,g);S(ae,Ye,3.59,.36,Math.min(T-.6,9.7)+.21,1.23,.57,pe),z(ae,Ye,3.59,.664,Math.min(T-.6,9.7),1.08,me,Ie,Ee,ne==="diner"?"script":"neon");for(let Xe of[-1,1]){let xt=Xe*(T/2-.46);S(ae,xt,1.53,.1,.63,3.06,.53,pe);for(let Ot=0;Ot<4;Ot++)S(ae,xt,2.17+Ot*.192,.4,.65,.045,.045,En)}if(ne==="diner"&&(K(ae,4.1,.68),K(ae,-3.4,.68)),ne==="motel"){for(let xt of[-7.3,-.8,9.2])y(ae,xt,1.5,1.35,.24,3,.24,pe),y(ae,xt,.27,1.35,.42,.55,.42,En);let Xe=u(ae,-5.2,0,1.54);S(Xe,0,6.63,0,.43,6.62,1.73,ao);for(let xt of[-1,1]){let Ot=u(Xe,.23*xt,6.63,0,xt*tn/2);S(Ot,0,0,0,1.7,6.43,.101,10366776);for(let It of[-1,1])S(Ot,.79*It,0,.07,.055,6.35,.055,16767880,g);for(let It=0;It<5;It++)z(Ot,0,2.4-1.2*It,.085,1.13,1.13,"MOTEL"[It],"#9c2735","#ffe1a3","neon")}z(ae,2.12,1.82,.33,1.51,.67,"VACANCY","#582c3b","#ff9772","neon")}}mr.forEach(ue);let fe=u(k,11.15,0,-10.52,-tn/2);S(fe,0,1.25,-.43,1,2.5,.18,xc),S(fe,0,2.32,0,1.06,.4,1.02,En),z(fe,0,2.31,.53,.98,.31,"PHONE","#265785","#ffffff");for(let L of[-.465,.465])S(fe,L,1.09,0,.055,2.18,.97,4228758,d),S(fe,L,1.1,.46,.085,2.2,.09,En);S(fe,0,1.32,-.24,.49,.81,.3,Jr),S(fe,0,1.29,-.079,.25,.26,.06,9870756),F(fe,[-.21,1.15,.06],[-.21,1.56,.06],.104,ao);let Ae=Am({city:k,group:u,add:C,box:S,bar:F,rod:y,oval:_,sign:z,pane:W,paint:f,lit:g,glass:d,surf:r,floor:P,roadMat:O,paving:U,palm:X,windows:V,random:o,bake:B}),ke=[];k.traverse(L=>{L.keep&&(L.updateWorldMatrix(!0,!1),ke.push(L.geometry.clone().applyMatrix4(L.matrixWorld)))}),B(k);let ee=new ct(Hr(ke),x);ee.castShadow=!0,k.add(ee);let Me=u(c),de=[0,1,2].map(L=>{let J=l(768,768,(j,Y,T)=>{j.fillStyle=["#e9d8bd","#76868e","#edc1a8"][L],j.fillRect(0,0,Y,T);for(let q=0;q<8;q++){let ne=96*q;for(let ye=0;ye<12;ye++){let ae=64*ye,Te=[7,2,12][L],pe=[60,87,53][L],me=64-Te*2;j.fillStyle="#192327",j.fillRect(ae+Te-2,ne+4,me+4,pe+6);let Ie=o()<(L===1?.097:.17),Ee=j.createLinearGradient(ae,ne,ae+12,ne+pe);if(Ee.addColorStop(0,Ie?"#f9d99e":a(["#314553","#1c3246","#39546d","#425162"])),Ee.addColorStop(1,Ie?"#f2945d":a(["#c28f68","#678698","#79909d","#485666"])),j.fillStyle=Ee,j.fillRect(ae+Te,ne+7,me,pe-1),j.fillStyle=Ie?"#783e32aa":"#eee5d043",o()<.66&&j.fillRect(ae+Te,ne+6,me,o()*pe*.91),j.fillStyle="#162837ad",j.fillRect(ae+32,ne+4,2,pe+4),L!==1){if(j.fillStyle="#584d47ab",j.fillRect(ae,ne+76,64,5),j.fillStyle="#fff4c997",j.fillRect(ae,ne+81,64,3),L===2){j.fillStyle="#4b5553",j.fillRect(ae,ne+51,64,3);for(let De=0;De<64;De+=8)j.fillRect(ae+De,ne+53,2,23)}}else j.fillStyle="#fff6d8a4",j.fillRect(ae,ne,2,96)}}});return new Mt({map:J,vertexColors:!0})});function Q(L,J,j,Y,T,q){let ne=de[q%3],ye=a([15061956,11190229,15518651,11909059,15254441]),ae=new Xt(j,T,Y),Te=ae.attributes.uv;for(let pe=0;pe<24;pe++){let me=pe<8?Y:j;Te.setXY(pe,(Te.getX(pe)*Math.round(me/1.49)+q%5)/12,Te.getY(pe)*Math.max(3,Math.floor(T/2.87))/8)}if(C(Me,ae,L,T*.5,J,1,1,1,ye,ne),S(Me,L,T+.19,J,j+.33,.42,Y+.33,14796729),S(Me,L,T+.79,J,j*.67,1.4,Y*.54,10191483),q%4===0&&(y(Me,L,T+2.69,J,.13,4.52,.13,Jr),S(Me,L,T+5,J,.2,.26,.2,16727332,g)),q%3!==1)for(let pe of[-1,1])for(let me of[-1,1])S(Me,L+j*.483*pe,T/2,J+Y*.478*me,j*.055,T,Y*.091,13287858);else q%2===1&&S(Me,L+j*.14,T*.44,J+Y*.52,j*.55,T*.88,Y*.13,8557207)}for(let L of[-1,1]){for(let J=0;J<36;J++){let j=L*(172+o()*54),Y=o()*165-82;L<0&&(j=-76-o()*38);let T=6+o()**2*37,q=5+o()*9,ne=6+o()*9;Q(j,Y,q,ne,T,J)}for(let J=0;J<20;J++){let j=(J%10-4.5)*10+o()*4-2,Y=L*(62+Math.floor(J/10)*16+o()*6),T=(J<10?7:13)+o()**1.8*25,q=5+o()*6;L<0&&j>8&&j<33&&(T*=.44),J===4&&(T=34),(L>0||Math.abs(j)>16)&&Q(j,Y,q,8,T,J+1)}for(let J=0;J<10;J++)oe(L<0?-36:164,J*11-53)}function oe(L,J){y(Me,L,4,J,.3,8,.29,6046264);for(let j=0;j<7;j++)_(Me,L+Kn(j),8,J+ci(j),3.7,.74,1.3,4613451).rotation.y=j}for(let L of[-1,1])for(let J=0;J<14;J++)(L>0||Math.abs(59+J*9-142)>15)&&Q(59+J*9,L*(61+o()*6),8.65,11,8+o()*31,J);S(Me,101,-.12,56,122,.27,13,11835523),S(Me,0,-.12,56,97,.27,12,11835523);for(let L of[-49.5,49.5])for(let J=-30;J<32;J+=3.8)if(!(L<0&&Math.abs(J)<10)){S(Me,J,.57,L,3.5,.3,.2,16773071);for(let j of[-1,1])S(Me,J+j,.4,L,.21,.9,.2,Jr),S(Me,J+j*.53,.57,L,.78,.31,.22,13912883)}for(let L=-67;L<80;L+=7)S(Me,-61,1.6,L,1.45,7,1.34,10589321),S(Me,-61,5,L,6,.71,7.05,12099737);let Se=Lm({root:c,horizon:Me,group:u,add:C,box:S,bar:F,rod:y,paint:f,lit:g,sign:z});for(let L of Se.boats)B(L);let _e=new Ct({map:l(512,512,(L,J,j)=>{L.fillStyle="#367b88",L.fillRect(0,0,J,j);for(let Y=0;Y<6900;Y++)L.fillStyle=o()>.36?"#12274326":"#fcd69956",L.fillRect(o()*512,o()*512,o()*25+1,o()*1.9+.3)}),vertexColors:!0,roughness:.36});P(Me,-73,0,86,200,-.55,_e,13),B(Me),Me.children.forEach(L=>L.castShadow=!1);let R=bm({root:c,group:u,add:C,box:S,rod:y,bar:F,oval:_,bake:B,sign:z,pane:W,paint:f,lit:g,roadMat:O,paving:U,ocean:_e,floor:P,surf:r}),E=Em(r.map);c.add(E);let te=k.children.filter(L=>L.material===U||L.material===O||L.material===re.alphaShadow);te.push(...R.hidden),te.forEach(L=>L.castShadow=!1);let xe=[],ge=new Mt({transparent:!0,opacity:.83,depthWrite:!1,vertexColors:!0,map:l(128,128,(L,J,j)=>{let Y=L.createRadialGradient(64,64,5,64,64,64);Y.addColorStop(0,"rgba(8,6,12,1)"),Y.addColorStop(.55,"rgba(13,9,16,.91)"),Y.addColorStop(1,"rgba(13,9,16,0)"),L.fillStyle=Y,L.fillRect(0,0,J,j)})}),ve=12174022,Ne=1513501,Ce=1446935,Ue=new Un(.5,.5,1,t?16:24);function ze(L,J,j,Y,T,q,ne=1){let ye=C(L,new Zt,J,q,j,Y,T,1,16777215,ge);ye.rotation.x=-tn/2}function Ge(L,J,j,Y){let T=[],q=[],ne=([Te,pe,me,Ie,Ee,De=0])=>[[-pe+Ee,Te-De,me],[pe-Ee,Te-De,me],[pe,Te,me-Ee],[pe,Te,Ie+Ee],[pe-Ee,Te,Ie],[-pe+Ee,Te,Ie],[-pe,Te,Ie+Ee],[-pe,Te,me-Ee]],ye=ne(J[0]);for(let Te=1;Te<J.length;Te++){let pe=ne(J[Te]);for(let me=0;me<8;me++){let Ie=(me+1)%8;T.push(...ye[me],...ye[Ie],...pe[Ie],...ye[me],...pe[Ie],...pe[me]),q.push(0,0,1,0,1,1,0,0,1,1,0,1)}ye=pe}for(let Te=1;Te<7;Te++)T.push(...ye[0],...ye[Te],...ye[Te+1]),q.push(0,0,1,0,1,1);let ae=new _t;ae.setAttribute("position",new Ke(T,3)),ae.setAttribute("uv",new Ke(q,2)),ae.computeVertexNormals(),C(L,ae,0,0,0,1,1,1,j,Y)}function be(L,J,j,Y,T){let q=u(c,L,-.105,J,Y===1?0:tn),ne=j==="bus",ye=[9516076,8829866,2179416,15381098,12869188,4092775][j]??13878960,ae=ne?2.36:1.93,Te=ne?10.46:4.85;if(ze(q,0,0,ae*1.67,Te*1.39,.006),S(q,0,.389,0,ae-.27,.29,Te-.19,Ne),ne){Ge(q,[[.42,1.1,5.08,-5.08,.22],[.55,1.19,5.23,-5.23,.16],[1.68,1.19,5.23,-5.23,.16],[2.98,1.136,5.11,-5.11,.16],[3.17,1.02,5,-5,.26]],ye,f),Ge(q,[[1.81,1.202,5.24,-5.24,.17],[2.73,1.164,5.16,-5.16,.18]],1654875,d);for(let pe=-5;pe<=5;pe++)S(q,0,2.25,pe*.985,2.394,1.01,.087,13745043,f);for(let[pe,me]of[[1.12,ao],[1.365,xc],[2.91,ao]])S(q,0,pe,0,ae+.061,.19,Te-.14,me,f);for(let pe of[-1,1]){let me=u(q,pe*1.2,0,0,pe*tn/2);for(let Ie=0;Ie<5;Ie++){S(me,0,.62+Ie*.07,.021,5.816,.027,.02,ve,f);for(let Ee of[-1,1])S(me,Ee*4.49,.62+Ie*.07,.021,1.07,.027,.02,ve,f)}for(let Ie=-4;Ie<5;Ie++)S(me,Ie,1.71,.017,.025,.085,.033,Ne);for(let Ie of[-3,0,3])S(me,Ie,1.28,.032,.016,.79,.017,Ne);for(let Ie of[-4.75,-1.75,1.75,4.75])S(me,Ie,3.012,.003,.138,.068,.075,16750644,g);z(me,.19,1.57,.026,2.86,.22,"S A N T A   V E L O R A","#d3c6ae","#32445d");for(let Ie of[-4.54,4.54])z(me,Ie,1.58,.024,.52,.21,"4108","#d3c6ae","#30455c");for(let Ie of[-1,1])F(q,[pe*1.25,1.76,Ie*4.74],[pe*1.28,1.96,Ie*4.91],.042,ve,f)}S(q,0,3.23,-1,1.6,.24,2.2,7106672),z(q,0,2.94,Te/2+.043,1.78,.41,"MIRALUZ","#202435","#ffb54d")}else{let pe=j%2?.02:-.053;Ge(q,[[.34,.863,2.29,-2.31,.17],[.53,.951,2.418,-2.413,.098],[.83,.973,2.41,-2.41,.096],[.94,.935,2.37,-2.36,.135,.067],[1.005,.838,1.1,-1.76,.141]],ye,f),Ge(q,[[.964,.873,1.07,-1.74,.083],[1.472+pe,.756,.399,-1.202,.08]],2110278,d),Ge(q,[[1.449+pe,.786,.447,-1.25,.126],[1.505+pe,.75,.386,-1.169,.18],[1.532+pe,.671,.26,-1.064,.19]],j===3?16772557:ye,f);for(let me of[-1,1]){F(q,[me*.816,.974,1.08],[me*.713,1.49+pe,.384],.059,ve,f),F(q,[me*.821,.976,-1.7],[me*.733,1.47+pe,-1.195],.136,ye,f),F(q,[me*.881,.98,-.28],[me*.756,1.47+pe,-.28],.059,Ne);for(let Ie of[-1.46,-.28,.96])S(q,me*.968,.686,Ie,.014,.543,.02,3156524);for(let Ie of[-1.12,-.128])S(q,me*.982,.869,Ie,.043,.039,.18,ve,f);S(q,me*.958,.429,0,.028,.04,4.42,ve,f),S(q,me*.969,.71,0,.018,.032,4.61,ve,f),S(q,me*.885,1.005,-.35,.037,.036,2.66,ve,f),S(q,me*1.008,1.09,.814,.176,.117,.118,ye,f),S(q,me*1.012,1.098,.752,.154,.095,.032,ve,d),F(q,[me*.825,.978,.82],[me*.972,1.089,.83],.04,Ne)}}for(let pe of[-1,1]){let me=pe*Te*.5;S(q,0,.491,me,ae-.06,.161,.14,ve,f),S(q,0,.491,me+pe*.077,ae-.09,.038,.025,Ne),S(q,0,.737,me,ae-.164,.283,.072,Ne);for(let Ie=0;Ie<5;Ie++)S(q,0,.653+Ie*.046,me+pe*.044,.83,.016,.028,ve,f);S(q,0,.485,me+pe*.091,.423,.157,.021,En);for(let Ie=-2;Ie<=2;Ie++)S(q,.058*Ie,.481,me+pe*.107,.033,.081,.013,2507862);for(let Ie of[-1,1]){for(let gt=0;gt<2;gt++)S(q,Ie*(.546+gt*.187),.756,me+pe*.055,.159,.128,.04,pe===1?16772548:13908517,g);S(q,Ie*.737,.637,me+pe*.057,.21,.046,.026,16755522,g);let Ee=pe*(ne?3.43:1.557),De=ae*.49,Ye=(gt,Lt,Xe,xt,Ot,It)=>{let Et=C(q,Ue,Ie*gt,Lt,Ee,Xe,xt,Xe,Ot,It);Et.rotation.z=tn/2},We=ne?.452:.338;Ye(De-.061,We,We*2,.24,Ce),Ye(De+.052,We,We*1.34,.046,ve,f),Ye(De+.08,We,We*1.14,.026,4539216),Ye(De+.105,We,We*.72,.033,12303791,f);for(let gt=0;gt<6;gt++)S(q,Ie*(De+.099),We+We*.424*Kn(gt*tn/3),Ee+We*.424*ci(gt*tn/3),.042,.035,.038,ve,f);ze(q,Ie*(De-.054),Ee,.72,1.16,.01)}}B(q),T&&xe.push({x:L,z:J,g:q,dir:Y,speed:5.7+o()*2.2,v:0})}be(On[0][0],On[0][1],"bus",-1,!1);let $e=Rm({root:c,group:u,add:C,box:S,bar:F,oval:_,bake:B,texture:l,footprint:ze,shell:Ge,paint:f,lit:g,sign:z,mobile:t});for(let L=0;L<8;L++)be((L%2?-1.85:1.85)+(L<4?0:L<6?52:96),-42+L%4*26,L%6,L%2?-1:1,!0);let je=[],qe=new Un(.49,.39,1,8),Be=new Un(.48,.408,1,8);function Oe(L,J,j,Y){let T=u(c,L,0,J,j===1?0:tn),q=[],ne=a([11102791,13867121,7946028,12418135]),ye=a([13066566,4292231,15522994,7219517,14929086,2965330]),ae=a([2376033,4207672,10648144,3358799]),Te=a([2104346,4404010,8935226,2498591]),pe=a([11838871,3615785,1778994]),me=u(T),Ie=.94+.112*o(),Ee=.9+o()*.22;T.scale.set(Ee,Ie,Ee),_(me,0,1.207,0,.427,.647,.263,ye),_(me,0,1.347,0,.484,.237,.267,ye),C(me,qe,0,1.146,0,.423,.419,.27,ye),_(me,0,.925,0,.365,.249,.28,ae),y(me,0,.981,0,.365,.046,.265,3615006),S(me,0,.978,.139,.065,.042,.016,11964242),y(me,0,1.447,0,.142,.25,.143,ne),y(me,0,1.437,0,.215,.044,.204,ye),_(me,0,1.611,.013,.213,.282,.235,ne),_(me,0,1.559,.033,.179,.185,.187,ne);for(let We of[-1,1])_(me,We*.043,1.615,.118,.026,.014,.017,3153695),_(me,We*.044,1.633,.113,.046,.01,.025,Te),_(me,We*.104,1.595,.012,.034,.057,.044,ne),F(me,[We*.084,1.424,.076],[We*.025,1.33,.142],.031,16177320);if(_(me,0,1.586,.129,.036,.059,.044,ne),_(me,0,1.532,.116,.047,.012,.014,8405044),_(me,0,1.702,-.007,.242,.158,.253,Te),_(me,0,1.645,-.075,.222,.21,.128,Te),Y%3===0)_(me,0,1.531,-.106,.252,.363,.19,Te),_(me,.101,1.524,-.046,.058,.279,.115,Te);else if(Y%3===1)_(me,0,1.714,.01,.254,.14,.261,1386809),_(me,0,1.68,.125,.23,.033,.221,1386809);else for(let We=0;We<7;We++)_(me,.091*Kn(We),1.726+.021*ci(We),.073*ci(We),.116,.122,.105,Te);Y%2===0&&(F(me,[.151,1.414,-.046],[-.182,.933,-.102],.033,4665382),F(me,[.151,1.414,.032],[-.168,.933,.142],.033,4665382),_(me,-.185,.854,.036,.106,.219,.311,7289385)),B(me);for(let We of[-1,1]){let gt=u(T,We*.091,.923,0),Lt=u(T,We*.232,1.367,0);C(gt,qe,0,-.214,0,.181,.423,.202,ae),_(gt,0,-.411,.004,.144,.139,.148,ae),B(gt);let Xe=u(gt,0,-.415,0);C(Xe,Be,0,-.209,0,.141,.403,.163,ae),_(Xe,0,-.437,.039,.127,.118,.279,pe),_(Xe,0,-.478,.039,.134,.043,.288,2301473),B(Xe),C(Lt,qe,0,-.099,0,.164,.183,.16,ye),_(Lt,0,-.04,0,.167,.195,.18,ye),y(Lt,0,-.246,0,.092,.133,.103,ne),_(Lt,0,-.312,0,.094,.108,.102,ne),C(Lt,qe,0,-.432,.045,.099,.272,.096,ne).rotation.x=-.304,_(Lt,0,-.596,.102,.069,.154,.087,ne),B(Lt),q.push({k:We,leg:gt,arm:Lt,shin:Xe})}let De=.78+o()*.57,Ye=u(T);ze(Ye,0,0,.744,.812,.014),B(Ye),je.push({x:L,z:J,g:T,dir:j,speed:De,limbs:q,body:me}),t&&te.push(T)}for(let L=0;L<10;L++)Oe((L%2===0?-1:1)*(7.9+o()*1.8),-43+L*9,L%3?-1:1,L);for(let[L,J]of[45.4,58.4,89.3,102.6,148.4].entries())Oe(J,-28+L*13,L%2?1:-1,L+10);function tt(L,J,j,Y){R.step(j),Ae[0].visible=j.x<154,Ae[1].visible=j.x>(t?0:-20),E.position.set(j.x,0,j.z),Se(J),_e.map.offset.set(J*.008,J*.003),$e.step(Y);for(let T=0;T<xe.length;T++){let q=Y.traffic[T];xe[T].g.position.z=xe[T].z=q.z}for(let T of je){Math.abs(T.z)>46&&(T.dir=T.z>0?-1:1),T.z+=L*T.dir*T.speed;let q=J*4.86*T.speed+T.x,ne=Kn(q),ye=Math.abs(j.z-T.z),ae=T.x-j.x,Te=Math.sign(ae||1)*Math.max(0,1-Math.max(0,ye-(Y.seat?3.5:1.6))/1.8)*Math.max(0,(Y.seat?2.16:1.26)-Math.abs(ae));T.g.position.set(T.x+Te,xr(T.x,T.z)<0?-.105:0,T.z),T.body.rotation.y=.097*ne,T.body.position.y=-.018+.016*ci(q*2),T.g.visible=(!t||ye<33)&&(ye>3.9||Math.abs(T.g.position.x-j.x)>.84),T.g.rotation.y=T.dir>0?0:tn;for(let pe of T.limbs){let me=.045+.56*Math.max(0,ci(q)*pe.k)**1.68;pe.arm.rotation.x=ne*pe.k*.33-.074,pe.leg.rotation.x=-ne*pe.k*.384-.48*me,pe.shin.rotation.x=me}}}return{root:c,tick:tt,pool:$e,traffic:xe,excluded:te,reflect:r.reflect,resize:r.resize}}var{abs:Fm,min:zm,max:co,sin:Rn,cos:_r,sqrt:Bm,hypot:gM,PI:lo}=Math,km=2*lo,Si=(...i)=>new H(...i),vr=()=>new Wt,xM=i=>Math.atan2(Rn(i),_r(i)),_M=[[-.044,.097],[-.031,.102],[-.007,.107],[.104,.111],[.13,.112],[.165,.11],[.184,.107],[.206,.102],[.224,.09]];function la(i){let e=-1;for(let[t,n]of _M)e=co(e,n*_r(i)+t*Rn(i));return e+.002}function Nm(i,e,t){let n=i["Cuisse"+e],r=i["Jambe"+e],s=i["Pied"+e],o=i["Orteils"+e],a=f=>f.getWorldPosition(Si()),l=a(r).sub(a(n)),c=a(s).sub(a(r)),u=l.length(),h=c.length();return{a:n,b:r,c:s,d:o,side:t,l:u,r:h,upper:l.normalize(),lower:c.normalize(),start:a(n).sub(a(i.Bassin)),q1:n.getWorldQuaternion(vr()),q2:r.getWorldQuaternion(vr()),q3:s.getWorldQuaternion(vr()),lock:!1,plant:Si(),target:Si(),hip:Si(),knee:Si(),ground:0,foot:Si(),yaw:0,roll:0,phase:0}}var Kr=Si(),_c=Si(),Um=Si(),gf=vr(),xf=vr(),Om=vr(),_f=vr(),Vm=new sr;function vM(i,e){let{a:t,b:n,c:r,upper:s,lower:o,l:a,r:l,target:c,hip:u,knee:h,side:f}=i;Kr.subVectors(c,u);let d=rt(Kr.length(),Fm(a-l)+1e-4,a+l-2e-4);Kr.normalize(),_c.set(.087*f,0,1),_c.addScaledVector(Kr,-_c.dot(Kr)).normalize();let g=(a*a-l*l+d*d)/(2*d);h.copy(u).addScaledVector(Kr,g).addScaledVector(_c,Bm(co(a*a-g*g,0))),c.copy(u).addScaledVector(Kr,d),gf.setFromUnitVectors(s,Um.subVectors(h,u).normalize()).multiply(i.q1),xf.setFromUnitVectors(o,Um.subVectors(c,h).normalize()).multiply(i.q2),Om.setFromEuler(Vm.set(i.roll,i.yaw,0,"YXZ")).multiply(i.q3),t.quaternion.copy(_f.copy(e).invert()).multiply(gf),n.quaternion.copy(_f.copy(gf).invert()).multiply(xf),r.quaternion.copy(_f.copy(xf).invert()).multiply(Om)}function yM(i,e,t){let n=i.side,r=t.pace,s=t.effort,o=e.angle,a=(t.phase+(n===1?0:.5))%1,l=t.duty,c=t.stride*l,u=c*bt(.421,.342,r),h=u-c,f=a/l,d=dt(.56,1,f),x=-.207*(1-dt(0,.255,f))*(1-r*.66)+(.946+.164*r)*d,m=u-t.stride*a,p=0,M=a<l;if(!M){let B=(a-l)/(1-l),D=dt(.025,.878,B);m=bt(h,u,D)-.033*Rn(km*B),x=(.946+.164*r)*(1-dt(.09,.74,B))-.207*(1-r*.66)*dt(.62,.95,B),p=(.092+.197*r)*Rn(lo*B)**1.17*(1+.47*_r(lo*B)),m-=.137*r*Rn(lo*B)**1.52}let v=n*bt(.143,.086-.021*r,s);m=bt(.006,m,s),p*=s,x*=s;let b=_r(o),A=Rn(o),w=n*.035*s,C=e.x+v*b+m*A,S=e.z-v*A+m*b;if((!M||t.airborne||s<.36||a<i.phase-.2)&&(i.lock=!1),M&&s>=.36&&!t.airborne){i.lock||(i.plant.set(C,0,S),i.lock=!0,i.heading=o);let B=xM(i.heading-o),D=gM(C-i.plant.x,S-i.plant.z),O=dt(.36,.9,s)*(1-dt(.12,.54,Fm(B)))*(1-dt(.061,.21,D));C=bt(C,i.plant.x,O),S=bt(S,i.plant.z,O),v=rt((C-e.x)*b-(S-e.z)*A,n===1?.036:-.23,n===1?.23:-.036),m=(C-e.x)*A+(S-e.z)*b,w+=B*O}i.phase=a;let _=.109*Rn(x)+(x>0?.184:-.024)*(1-_r(x));m+=_;let y=n*t.leg,I=Hi(e.x+v*b+m*A,e.z-v*A+m*b,e.home);if(!e.home)for(let B of[-.045,.115,.194]){let D=m+B;I=co(I,Hi(e.x+v*b+D*A,e.z-v*A+D*b))}M||(p+=s*.038*Rn(lo*(a-l)/(1-l)));let F=I-t.y+la(x)+p;if(t.airborne){let B=t.travel,D=dt(0,.29,B),O=dt(.62,1,B),U=D-O,P=dt(.35,3.8,t.jumpSpeed),z=!!t.vault,V=z?dt(.015,.274,B)*(1-dt(.69,.967,B)):U,W=y===1,k=z?W?.285:-.053:W?.078+P*.232:-.132-P*.252,$=n===t.leg?.244:-.121,G=z?W?.192:.73:W?.035:.89;if(x=bt(bt(x,0,O),G,D-O),m=bt(bt(m,$*(.5+.45*P),O),k,D-O),v=bt(v,n*(z?.154:.125),U),z){let X=dt(0,.14,B)*(1-dt(.238,.438,B)),K=t.vault.d*(t.vault.bench-e.x);m=bt(m,-.159,X),x=bt(x,.968,X),B<.255&&(m=zm(m,K-.595+.138*Rn(x)))}F=la(x)+p*(1-D)+V*(z?.52:W?.145+.095*P:.103+.034*P),F=co(F,I-t.y+la(x)),w*=1-D}else if(t.landing>0){let B=dt(0,.19,.285-t.landing);m=bt((n===t.leg?.244:-.121)*(.5+.45*dt(.35,3.8,t.jumpSpeed)),m,B),F=I-t.y+bt(.114,la(x)+p,B),x*=B}i.yaw=w,i.roll=x,i.ground=I,i.target.set(v,F,m)}function Hm(i,e){let t=[Nm(i,"L",1),Nm(i,"R",-1)],n=i.Bassin,r=vr(),s=n.getWorldPosition(Si());function o(a,l){let c=l.effort,u=l.phase*km,h=l.pace,f=_r(u*2),d=l.bank,g=l.airborne?Rn(lo*l.travel):0,x=ro(l),m=c*(1-g),p=m*(.032-.019*h)*Rn(u-.17),M=bt(-.035-.031*f,-.071-.053*Rn(2*u-.31),h)*m;e.position.set(p+d*.081,M-.115*l.load-.152*x-.026*l.brake+.02*g,.032*l.tilt),r.setFromEuler(Vm.set(.017*m,-.122*_r(u)*m,-.048*Rn(u)*m+d*.21,"YXZ")),n.quaternion.copy(r);let v=0;for(let w of t){yM(w,a,l),w.hip.copy(w.start).applyQuaternion(r).add(s).add(e.position);let{hip:C,target:S}=w,_=(w.l+w.r-.0015)**2-(C.x-S.x)**2-(C.z-S.z)**2;v=co(v,C.y-S.y-Bm(co(.05,_)))}v=zm(.16,v),e.position.y-=v;let b=_r(a.angle),A=Rn(a.angle);for(let w of t){w.hip.y-=v,vM(w,r);let{x:C,y:S,z:_}=w.target;w.foot.set(a.x+C*b+_*A,l.y+S-la(w.roll),a.z-C*A+_*b)}return t}return{place:o,legs:t}}var dn=(...i)=>new H(...i),vf=Wt,Gm=2*Math.PI;function Wm(i,e=!0){let t=new mt,n=i.scene,r=new mt;t.add(r),r.add(n);let s={},o={},a=[];n.updateMatrixWorld(!0),n.traverse(Me=>{Me.isBone&&(s[Me.name]=Me,o[Me.name]={rot:Me.quaternion.clone(),parent:Me.parent.getWorldQuaternion(new vf).invert()}),Me.isMesh&&(Me.frustumCulled=!1,Me.castShadow=e,Me.receiveShadow=!0,Me.material?.alphaTest>0&&(Me.material.alphaToCoverage=!0,Me.material.map.anisotropy=4),Me.morphTargetInfluences&&a.push(Me))});let l=n.getObjectByName("Jayley");if(l?.isSkinnedMesh){let{position:Me,skinWeight:de,skinIndex:Q}=l.geometry.attributes,oe=["MainR","MainL"].map(Se=>l.skeleton.bones.indexOf(s[Se]));for(let Se=0;Se<Me.count;Se++)Me.getY(Se)<.904&&Math.abs(Me.getX(Se))>.165&&(Q.setXYZW(Se,oe[+(Me.getX(Se)>0)],0,0,0),de.setXYZW(Se,1,0,0,0));de.needsUpdate=Q.needsUpdate=!0}let c=new kl(n);c.clipAction(i.animations[0]).play();let h=new mt,f=new mt;r.add(h),h.add(f);function d(Me,de,Q,oe,Se,_e){let R=new ct(de,new Ct({color:Q,roughness:.82}));return R.position.set(oe,Se,_e),Me.add(R),R.castShadow=e,R}let g=6117442;f.position.set(-.347,.895,-.172),f.rotation.x=.22;let x=d(f,new Rl(.155,.304,5,12),g,0,0,0);x.rotation.x=Math.PI/2,x.scale.x=.8;for(let Me of[-1,1]){let de=d(f,new Vr(.154,.014,5,20),4404002,0,0,Me*.14);de.scale.x=.83;let Q=d(f,new Vr(.142,.006,5,20),12161383,0,0,Me*.218);Q.scale.x=.83}d(f,new Xt(.012,.062,.105),11901544,-.128,0,.002);let m=Hm(s,r),p=[dn(),dn(-.197,1.158,-.169),dn(.08,1.428,-.147),dn(.14,1.536,-.052),dn(.146,1.55,.034),dn(.113,1.485,.147),dn(.032,1.368,.197),dn(-.133,1.195,.172),dn()],M=p.map(Me=>Me.clone()),v=new kr(M),b=28,A=6,w=new Dl(v,b,.022,A,!1),C=d(h,w,5588532,0,0,0);C.frustumCulled=!1;let S=d(h,new Xt(.061,.053,.04),12819556,.041,1.344,.188),_=s.Thorax.matrixWorld.clone().invert(),y=new Ze,I=dn(),F=dn(),B=dn(),D=dn(),O=dn();function U(){s.Thorax.updateWorldMatrix(!0,!1),y.copy(r.matrixWorld).invert().multiply(s.Thorax.matrixWorld).multiply(_),f.updateMatrix(),M[0].set(0,.106,-.153).applyMatrix4(f.matrix),M.at(-1).set(0,.11,.155).applyMatrix4(f.matrix);for(let Q=1;Q<M.length-1;Q++)M[Q].copy(p[Q]).applyMatrix4(y);M[1].lerp(M[0],.14),M[7].lerp(M[8],.12),S.position.copy(M[6]),S.quaternion.setFromRotationMatrix(y),S.rotateZ(-.66);let{position:Me,normal:de}=w.attributes;B.set(.85,-.54,0);for(let Q=0;Q<=b;Q++){v.getPoint(Q/b,I),v.getTangent(Q/b,F),D.crossVectors(F,B).normalize(),B.crossVectors(D,F);for(let oe=0;oe<=A;oe++){let Se=Gm*oe/A,_e=Q*(A+1)+oe;O.copy(B).multiplyScalar(-Math.cos(Se)).addScaledVector(D,Math.sin(Se)),de.setXYZ(_e,O.x,O.y,O.z),O.multiplyScalar(.018).add(I),Me.setXYZ(_e,O.x,O.y,O.z)}}Me.needsUpdate=de.needsUpdate=!0}let P=new mt;r.add(P),d(P,new Xt(.082,.211,.218),12160342,0,0,0),d(P,new Xt(.087,.012,.22),16501901,0,.044,0),d(P,new Xt(.085,.213,.012),7624247,0,0,.027),d(P,new Xt(.004,.061,.118),16770749,-.043,-.043,.026);let z=dn(),V=new Ze,W=new sr,k=new vf,$=new vf,G=Object.values(s).map(Me=>[Me,Me.quaternion.clone()]),X=0,K=0,se=0,re=0,ue=0;function fe(Me,de,Q=0,oe=0,Se=1){let _e=s[Me],R=o[Me];k.setFromEuler(W.set(de,Q,oe,"YXZ")).premultiply(R.parent).multiply($.copy(R.parent).invert()).multiply(R.rot),_e.quaternion.slerp(k,Se)}function Ae(Me,de,Q,oe){for(let[be,$e]of G)be.quaternion.copy($e);c.update(Me);for(let[be,$e]of G)$e.copy(be.quaternion);t.position.set(de.x,Q.y,de.z),t.rotation.y=de.angle;let Se=Gm*Q.phase,_e=Q.pace,R=Q.airborne?Math.sin(Math.PI*Q.travel):0,E=Q.airborne?dt(0,.27,Q.travel)*(1-dt(.62,1,Q.travel)):0,te=Q.load,xe=ro(Q),ge=Q.effort*(1-E),ve=Math.cos(Se-.11),Ne=Math.sin(Se),Ce=te*.198+.276*xe+R*(Q.vault?.318:.128),Ue=ve*ge*.136,ze=Q.tilt+Q.bank*.025,Ge=rt(Q.turn*.038,-.32,.32);h.visible=de.home?de.step>=2:!de.room,P.visible=!de.home&&de.job==="carry",m.place(de,Q),ue=rt(ge+te+xe+R*2+Math.abs(Ge)*2+Math.abs(ze)*3,0,1),fe("Colonne",(.044+.122*_e)*ge+Ce*.67+ze*.67,Ue+.26*Ge,Q.bank*.49-.041*Ne*ge,ue),fe("Thorax",.035*_e*ge+.44*Ce+ze*.24,Ue*.84+.32*Ge,.039*Ne*ge+.27*Q.bank,ue),fe("Cou",-.114*_e*ge-.54*Ce-.39*ze,-Ue*.45+.29*Ge,-Q.bank*.39,ue),fe("Tete",-.019*ge-.045*_e*ge-.26*Ce-.24*ze-.034*xe,-Ue*.43+Ge*.35,-.28*Q.bank,ue);for(let[be,$e]of[[1,"L"],[-1,"R"]]){let je=ve*be,qe=be*Q.leg===1,Be=be<0,Oe=h.visible&&Be,tt=(.381+.283*_e)*(Oe?.75:1),L=ge*(tt*je+.073+.354*_e),J=(-.069-.733*_e-.121*Math.max(0,-je))*ge,j=(.012+.033*_e)*ge+(Oe?.179:0);L+=.74*te+.19*xe,L=bt(L,qe?.82:-.708,E),J=bt(J,qe?-.42:-.783,E),j+=.186*xe+R*(Q.vault?.568:.356),P.visible&&Be&&(L=.265+.082*je*ge,J=-1.42,j=-.011),fe("Clavicule"+$e,0,.024*je*ge,.034*be*(R-.41*xe),ue),fe("Bras"+$e,L,-be*.071*ge,be*j,Oe||P.visible&&Be?1:ue),fe("AvantBras"+$e,J,-be*.092*_e*ge,0,P.visible&&Be?1:ue),fe("Main"+$e,.086*je*_e*ge,be*.079*ge,0,ue)}if(P.visible&&(r.updateWorldMatrix(!0,!1),V.copy(r.matrixWorld).invert(),s.MainR.getWorldPosition(z).applyMatrix4(V),P.position.copy(z).add(ee.set(.048,.05,-.049)),P.rotation.set(.071+.055*Ne*ge,.045,.093)),h.visible){let be=Math.max(1,Math.ceil(Me*120)),$e=Me/be;for(let je=0;je<be;je++)K+=(112*(.119*Ne*ge+.41*ze+.24*R-.227*xe-X)-13*K)*$e,X+=K*$e,re+=(125*(.128*ve*ge+.73*Q.bank-se)-15*re)*$e,se+=re*$e;f.position.set(-.348-Math.abs(se)*.085,.891+.03*Ne*ge+.047*R-.033*xe,-.198-.31*X),f.rotation.set(.191+.086*ve*ge+.46*X,se,.039*Ne*ge+.19*se),U()}}function ke(Me,de){h.visible=P.visible=!1;for(let[Se,_e]of G)Se.quaternion.copy(_e);c.update(de);for(let[Se,_e]of G)_e.copy(Se.quaternion);let Q=Math.cos(Me.angle),oe=Math.sin(Me.angle);t.position.set(Me.x+.417*Q-.26*oe,Me.y-.52,Me.z-.417*oe-.26*Q),t.rotation.y=Me.angle,r.position.set(0,0,0),r.rotation.x=0,s.Bassin.quaternion.identity(),fe("Colonne",-.12+Me.pitch),fe("Thorax",.052,-Me.steer*.19,Me.roll*.36),fe("Cou",.05,-Me.steer*.23),fe("Tete",.031,Me.steer*.53);for(let Se of[-1,1]){let _e=Se===1?"L":"R";fe("Cuisse"+_e,-1.62,0,.03*Se),fe("Jambe"+_e,1.18),fe("Pied"+_e,.3),fe("Bras"+_e,-.58+Me.steer*Se*.34,0,Se*.041),fe("AvantBras"+_e,-.91,Me.steer*.42)}}let ee=dn();return{anchor:t,update:Ae,sit:ke,model:n,feet:m.legs,duff:h,parcel:P,body:r}}var vc=(...i)=>new H(...i);function Xm(i,e,t,n=!1,r=null){let s=new ml,o=new Vt(54,1,.065,255),a=new or,l=new Xs(16764565,2.44),c=new Ol(14740479,13867139,1.66);s.add(l,c,l.target),i.outputColorSpace=yt,i.shadowMap.enabled=!0,i.shadowMap.type=sh,l.castShadow=!0,l.shadow.mapSize.setScalar(n?1024:2048),Object.assign(l.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.12,far:115}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=.037,l.shadow.bias=-32e-5;let u=new pl(15971989,.0091);s.fog=u;let h=Dm(s,e,n,r),f=nm(),d=Wm(t);s.add(f.root,d.anchor);let g=e(128,128),x=g.getContext("2d"),m=x.createRadialGradient(64,64,2,64,64,62);m.addColorStop(0,"rgba(24,16,24,.82)"),m.addColorStop(.52,"rgba(20,12,20,.43)"),m.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=m,x.fillRect(0,0,128,128);let p=new ct(new Zt(2,2),new Mt({map:new zs(g),transparent:!0,opacity:.85,color:3152932,depthWrite:!1}));p.scale.set(.55,.41,1),p.rotation.x=-Math.PI/2,s.add(p);let M=d.feet.map(()=>{let X=new ct(p.geometry,p.material.clone());return X.rotation.order="YXZ",X.rotation.x=-Math.PI/2,X.scale.set(.146,.239,1),s.add(X),X}),v=0,b=null,A=4.25,w=null;function C(X,K,se){let re=Math.max(0,K.y-K.base),ue=K.base+.46*re-.052*ro(K)-.027*K.load;(X.home!==b||w!==K)&&(v=ue,b=X.home,w=K,A=O),v+=(ue-v)*(1-Math.exp(-se*12)),p.material.opacity=.35*Math.exp(-re*1.9),p.scale.set(.53+.21*re,.42+.32*re,1),p.position.set(X.x,.018+Hi(X.x,X.z,X.home),X.z);for(let fe=0;fe<M.length;fe++){let Ae=M[fe],ke=d.feet[fe],ee=ke.foot,Me=X.angle+ke.yaw,de=ee.x+.068*Math.sin(Me),Q=ee.z+.068*Math.cos(Me),oe=Hi(de,Q,X.home);Ae.visible=ee.y-oe<.235,Ae.rotation.y=Me,Ae.position.set(de,oe+.007,Q),Ae.material.opacity=.87*Math.exp(-Math.max(0,ee.y-oe)*12.8)}}let S=new mt,_=new ct(new ks(.69,.75,48),new Mt({color:16764502,side:Ht,transparent:!0,opacity:.82}));_.rotation.x=-Math.PI/2,S.add(_);let y=new ct(new Il(.198),new Mt({color:16767604}));y.scale.y=1.48,S.add(y),s.add(S);let I=vc(),F=vc(),B=[...js,...mr,...pr,...Kl,...An,...[...Zn,...Vi].map(([X,K])=>[X,K,.44,.44,10,1]),...gr.map(([X,K])=>[X,K,.21,.21,7,1]),[11.15,-10.52,1,1.1,2.7,1]],D=.136,O=4.25;function U(X,K){i.setSize(X,K,!1),h.resize(X,K);let se=X/K;o.aspect=se,o.fov=se<.83?61:54,o.updateProjectionMatrix();let re=Math.max(14.58,12.4*se);Object.assign(a,{left:-re/2,right:re/2,bottom:-re/(2*se),top:re/(2*se),near:.04,far:80}),a.position.set(.5,16,14),a.lookAt(0,0,0),a.updateProjectionMatrix()}function P(X,K,se){if(X.home)return a;let re=X.yaw;I.set(X.x,1.34+v+.36*(D-.136),X.z),F.set(-Math.sin(re)*Math.cos(D),Math.sin(D),Math.cos(re)*Math.cos(D));let ue=O+.165*se.pace*se.effort;for(let fe=.4;fe<=ue;fe+=.16){let Ae=X.x+fe*F.x,ke=X.z+fe*F.z;if(An.some(ee=>ee[4]!=="bus"&&Math.abs(Ae-ee[0])<ee[2]*.5+.23&&Math.abs(ke-ee[1])<ee[3]*.5+.23)){F.y=Math.max(F.y,Math.min(.78,(1.83-I.y)/fe));break}}for(let fe=.4;fe<=ue;fe+=.135){let Ae=X.x+fe*F.x,ke=X.z+fe*F.z,ee=I.y+fe*F.y;if(B.some(Me=>Math.abs(Ae-Me[0])<Me[2]*.5+.23&&Math.abs(ke-Me[1])<Me[3]*.5+.23&&ee<(Me[5]?Me[4]+.2:Me[4]==="bus"?3.55:1.72))){ue=Math.max(.36,fe-.21);break}}return A=ue<=A||!K?ue:A+(ue-A)*(1-Math.exp(-K*7.7)),ue=A,o.position.copy(I).addScaledVector(F,ue),o.position.y=Math.max(.44,o.position.y),o.lookAt(I),d.anchor.visible=ue>1.08,o}let z=new ct(new Zt(2,2),new Nn({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 coord;void main(){coord=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 coord;void main(){float v=smoothstep(.22,1.98,dot(coord,coord));gl_FragColor=vec4(.051,.031,.053,.224*v);}"}));z.frustumCulled=!1,z.renderOrder=5e3,h.root.add(z),h.excluded.push(z);let V=null,W=null,k=3;function $(X,K,se){let re=K.fleet[K.seat],ue=Math.abs(re.speed),fe=K.look||re.gear<0&&ue>.35,Ae=K.view===1&&!fe,ke=Ae?Math.PI-re.angle:X.yaw+(fe?Math.PI:0),ee=Math.sin(ke),Me=-Math.cos(ke),de=re.y,Q=rt(O+2.55+ue*.083,5.55,10),oe=(D+.178)*Q+.76,Se=(o.aspect<.82?65:55)+Math.min(7,ue*.55);if(Ae){let _e=so(re,.15,1.08);o.position.set(_e.x,de+1.37-re.pitch*.8,_e.z),I.set(_e.x+ee*12,de-.34-re.pitch*4,_e.z+Me*12),Se=o.aspect<.82?81:76}else{I.set(re.x+ee*(1.15+ue*.096),de+1.11,re.z+Me*(1.15+ue*.096));let _e=rt(oe,2.1,7.3);for(let R=.75;R<Q;R+=.33){let E=re.x-ee*R,te=re.z-Me*R;for(let xe of B){if(xe===An[re.id]||Math.abs(E-xe[0])>xe[2]*.5+.25||Math.abs(te-xe[1])>xe[3]*.5+.25)continue;let ge=xe[5]?xe[4]+.36:xe[4]==="bus"?3.74:1.69;if(ge>5.5){if(xe[2]>3){Q=Math.max(2.84,R-.38),_e=Math.max(_e,4.2);break}}else _e=Math.max(_e,Math.min(6.7,1.33+(ge-1.04)*Q/R))}}k=_e>=k?_e:k+(_e-k)*(1-Math.exp(-se*7)),o.position.set(re.x-Q*ee,de+k+re.impact*.043*Math.sin(K.clock*83),re.z-Q*Me)}return o.fov=Se,o.updateProjectionMatrix(),o.lookAt(I),o}function G(X,K,se,re,ue,fe=io(X),Ae=null){Ae||(W??=oc(X),Ae=W);let ke=!!Ae.seat;V!==X.home&&(V=X.home,f.root.visible=V,h.root.visible=!V,s.fog=V?null:u,s.background=new He(V?1256504:16429956),c.intensity=V?1.95:1.75,l.intensity=V?1.81:3.72,c.color.set(V?16772834:14740479),c.groundColor.set(V?12358295:13867139),l.color.set(V?16767662:16764565));let ee=X.home?0:Math.round(X.x/2)*2,Me=X.home?0:Math.round((X.z-6)/2)*2;if(l.position.set(ee+(X.home?23:10.8),X.home?31:15,Me-(X.home?40:50)),l.target.position.set(ee,0,Me),f.mom.visible=X.step>=2,X.home||h.tick(K,se,X,Ae),p.visible=!ke,M.forEach(oe=>oe.visible=!ke),d.anchor.visible=!0,ke)d.sit(Ae.fleet[Ae.seat],K),d.anchor.visible=Ae.view!==1||!!Ae.look||Ae.fleet[Ae.seat].gear<0;else if(d.update(K,X,fe,se),C(X,fe,K),Ae.door){let oe=Ae.door,Se=Ae.fleet[oe.id],_e=oe.in?oe.f:1-oe.f,R=rt((_e-.165)/.404,0,1);d.anchor.position.lerp(vc(Se.x,Se.y-.417,Se.z),R*.642),d.body.rotation.x=.39*R}else d.body.rotation.x=0;S.visible=!!ue,ue&&(S.position.set(ue.x,.055,ue.z),y.position.y=2.19+Math.sin(se*3)*.088,y.rotation.y=se*1.72),!ke&&o.fov!==(o.aspect<.83?61:54)&&(o.fov=o.aspect<.83?61:54,o.updateProjectionMatrix());let de=ke?$(X,Ae,K):P(X,K,fe);if(X.home||h.reflect(i,s,de,[S,d.anchor,p,...M,...h.excluded]),i.render(s,de),!ue)return null;let Q=vc(ue.x,2.47,ue.z).project(de);return[Q.x,Q.y,Q.z]}return{draw:G,resize:U,jay:d,city:h,scene:s,cam:o,homeCam:a,look:X=>D=rt(D+X,-.15,.85),zoom:X=>O=rt(O+X,2.15,6.6)}}var yc=2*Math.PI;function Mc(i,e,t,n,r="map",s=0,o=null,a=null){let l=i.getContext("2d"),c=i.width,u=i.height,h=r==="radar",f=r==="map",d=c<650,g=e.home,x="#fff1cc",m="#132d39",p="#ffd46f",M="#84e7cf",v="#e14a33",b="#218184",A=g?Math.min(c/14,u/11):h?c/(a?.seat?64:47):f?Math.min(c/202,u/115):a?.seat?Math.min(c/44,u/52):Math.min(c/37,u/40),w=f?63:g?0:e.x,C=f||g?0:e.z,S=(O,U)=>[c/2+(O-w)*A,u/2+(U-C)*A];function _(O,U,P,z,V){l.fillStyle=V;let[W,k]=S(O-P/2,U-z/2);l.fillRect(W,k,P*A+.25,z*A+.25)}function y(O,U,P,z){l.beginPath(),l.arc(...S(O,U),P,0,yc),l.fillStyle=z,l.fill()}function I(O,U,P,z,V=m){l.font="bold "+z+"px Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle=V,l.fillText(O,...S(U,P))}function F(O,U,P,z,V,W=m){y(O,U,P+2,m),y(O,U,P,V),I(z,O,U+.04,P*1.14,W)}if(l.fillStyle=h?"#174b54":"#186174",l.fillRect(0,0,c,u),g){_(0,0,12.15,7.26,"#ead2a4"),_(-3.52,0,4.96,7.06,"#cf8654");for(let[O,U,P,z]of $l)_(O,U,P,z,"#7c503e");_(-4.75,-1.23,1.81,2.13,b),_(-2.78,-2.36,.74,.68,m),_(5.3,-1.36,.59,.56,v),e.step>=2&&y(2,-1.58,A*.23,b)}else{let U=function(P,z,V=!1){let W=h?Math.max(A,2):A;l.save(),l.translate(...S(P.x,P.z)),l.rotate(-P.angle),l.fillStyle="#06152155",l.fillRect(-.85*W,-2.14*W,2.1*W,4.96*W),l.fillStyle=z,l.fillRect(-W,-2.43*W,W*2,4.86*W),l.strokeStyle=V?"#fff5b4":m,l.lineWidth=V?2.75:1,l.strokeRect(-W,-2.43*W,2*W,4.86*W),l.fillStyle="#203242",l.fillRect(-.85*W,-1.54*W,W*1.7,2.65*W),l.fillStyle=z,l.fillRect(-.75*W,-.89*W,W*1.5,1.15*W);for(let k of[-1,1])l.fillStyle="#fff4c4",l.fillRect((k*.59-.28)*W,2.16*W,.56*W,.24*W),l.fillStyle=V&&P.brake?"#ff3e14":"#ac3929",l.fillRect((k*.59-.31)*W,-2.48*W,.62*W,.24*W);V&&(l.fillStyle="#ffdc75",l.beginPath(),l.moveTo(-W,2.9*W),l.lineTo(W,2.9*W),l.lineTo(0,3.92*W),l.fill()),l.restore()};!f&&e.z<0&&_h(l,S,A),_(63,0,192,99,"#e1c49b"),_(0,0,12,105,"#58616a");for(let P of[17,-19.75])_(63,P,191,8.7,"#58616a");for(let P of[-1,1])_(P*29.4,0,4.75,97,"#6da180");for(let P of[-1,1])_(27.18*P,-1.5,4.22,29,"#58616a");for(let P=-49;P<52;P+=4)_(0,P,.19,2,p);for(let P=0;P<10;P++)for(let z of[-22.65,14,-16.84,20])_(-5.41+P*1.18,z,.54,1.79,"#cbc4ab");for(let P of _i)_(P,0,10,99,"#58616a");for(let[P,z]of ki)Math.abs(P)>30&&_(97,P,90,z*2,"#58616a");for(let P of _i)for(let z=-47;z<48;z+=4)ki.every(([V])=>Math.abs(V-z)>5)&&_(P,z,.22,1.97,p);for(let[P]of ki)for(let z=Math.abs(P)>30?58:32;z<142;z+=4)_i.every(V=>Math.abs(z-V)>5)&&_(z,P,2,.22,p);for(let[P,z,V,W,k,$]of pr){if($==="fountain"){y(P,z,A*2.7,x),y(P,z,A*2.17,"#3299af"),y(P,z,A*.83,x);continue}if(_(P+.56,z+.7,V,W,"#875849"),_(P,z,V,W,x),_(P,z,V-.95,W-.95,["gym","radio","market"].includes($)?"#c3493b":P>96?"#476582":"#338465"),!f&&!h)for(let G=-1;G<=1;G++)_(P+G*V*.25,z,1.44,1.61,"#18394388")}let O=!h&&!f;if(O){for(let P of[-1,1]){_(P*6.01,0,.24,98,"#fdf1cc");for(let z=-49;z<50;z+=4)Math.abs(z-17)>4&&Math.abs(z+20)>4&&_(P*3.71,z,.085,2.38,"#d7c6a9");for(let z=-49;z<49;z+=1.46)Math.abs(z-17)>4.4&&Math.abs(z+20)>4.4&&_(P*9.58,z,6.9,.024,"#6a504934");for(let z=6.5;z<13;z+=1.46)_(P*z,0,.02,97,"#43252c0e")}for(let P=-49;P<50;P+=6.5)_(-38.6,P,1.52,6.51,"#a47958"),_(-42,P,.42,4.26,"#eee8c9"),_(-42,P,.71,2.18,"#88bdc2"),_(-42,P+.82,.71,.24,"#1c4259");for(let[P,z,V,W,k]of mr)_(P-k*.12,z+k*.22,V,W,"#46222237")}for(let[P,z,V,W,k,$]of mr){if(_(P+.65,z+1,V,W,"#997459"),_(P,z,V,W,x),_(P,z,V-1.09,W-1,$==="motel"?"#d26553":$==="shop"?m:b),O){let G=P-Math.sign(P)*V*.5;_(G,z,2.3,W,"#273842"),_(G-Math.sign(P),z,.19,W,"#ffb550");for(let X=-W/2+.63;X<W/2;X+=1.62)_(G-Math.sign(P)*.39,z+X,.84,.16,"#ffe7a7");for(let X=1.6;X<V-1;X+=1.23)_(P-V/2+X,z,.059,W-1.42,"#1228322e");for(let X of[-1,0,1])_(P+1.67,z+X*W*.25,1.45,1.52,"#172a34aa")}if(!h)for(let G=-1;G<=1;G++)_(P+2,z+G*W*.25,1.4,1.46,"#ffffff3b")}for(let[P,z]of[...Zn,...Vi])y(P+.33,z+.3,A*.94,"#263f3655"),y(P,z,A*.83,"#316948"),y(P-.12,z-.19,A*.51,"#699050");for(let[P,z,V,W,k]of An.slice(0,1))_(P,z,V,W,k==="bus"?"#eee0bc":m),_(P,z,V*.74,W*.47,"#9bafaa");if(O){for(let[P,z]of[...Zn,...Vi]){l.save(),l.translate(...S(P,z));for(let V=0;V<10;V++)l.rotate(2.4),l.fillStyle=["#306447","#89a440","#49894c"][V%3],l.beginPath(),l.ellipse(A*.53,0,A*(.61+.28*Math.sin(V)),A*.159,.12,0,yc),l.fill();l.restore()}for(let[P,z,V,W,k]of An.slice(0,1)){_(P-V*.39,z,.092,W*.91,"#b37759"),_(P,z-.12,V*.72,W*.27,k==="bus"?"#ced4c0":"#b09f89");for(let $ of[-1,1])_(P+$*V*.34,z+W*.46,V*.185,.128,"#ff8551")}}if(a){for(let P of a.fleet)P&&P.id!==a.seat&&U(P,sc[P.type]);if(!f)for(let P of a.traffic)U(P,P.dir===1?"#e1c593":"#d9b4a1")}if(f)for(let[P,z]of[[0,"FRONT DE MER"],[65,"LAS FLORES"],[126,"SANTA LUZ"]])I(z,P,-53.4,A*3.48,x)}let B=g?Qh[e.step]:Bt[t];if((B||n.length)&&(!a?.seat||n.length)){l.beginPath(),l.moveTo(...S(e.x,e.z));for(let O of n.length?n:[B])l.lineTo(...S(O.x,O.z));l.lineJoin="round",l.lineCap="round",l.strokeStyle="#282335ae",l.lineWidth=h?8:6,l.stroke(),l.strokeStyle=p,l.lineWidth=h?5:3.9,l.stroke()}let D=h?11:f?17:Math.max(14,A*.67);if(!g)for(let[O,U]of Object.entries(Bt))t!==O&&(!f||!U.bit)&&F(U.x,U.z,D,U.icon,m,x);if(B){let O=B.x,U=B.z;if(h&&!g&&At(e,B)>(a?.seat?26:19.8)){let P=(a?.seat?26:19.8)/At(e,B);O=e.x+(O-e.x)*P,U=e.z+(U-e.z)*P}F(O,U,D*1.24,B.icon,p)}if(!g&&a?.seat){let O=a.fleet[a.seat],U=Math.max(A,h?2.34:f?3.5:2);l.save(),l.translate(...S(O.x,O.z)),l.rotate(-O.angle),l.fillStyle="#0a1525",l.fillRect(-1.16*U,-2.6*U,2.32*U,5.2*U),l.fillStyle=sc[O.type],l.fillRect(-U,-2.43*U,2*U,4.86*U),l.strokeStyle=p,l.lineWidth=2,l.strokeRect(-U,-2.43*U,2*U,4.86*U),l.fillStyle=m,l.fillRect(-.85*U,-1.56*U,1.7*U,2.62*U),l.fillStyle=sc[O.type],l.fillRect(-.7*U,-.93*U,1.4*U,1.18*U);for(let P of[-1,1])l.fillStyle="#fff9ce",l.fillRect((P*.62-.26)*U,U*2.15,U*.52,.31*U),l.fillStyle=O.brake?"#ff4424":"#993334",l.fillRect((P*.62-.26)*U,-U*2.45,U*.52,.33*U);l.fillStyle=p,l.beginPath(),l.moveTo(-U,2.95*U),l.lineTo(U,2.95*U),l.lineTo(0,3.76*U),l.fill(),l.restore()}else{let[O,U]=S(e.x,e.z),P=h?15:f?10:Math.max(12,Math.min(28,A*.5)),z=o?Math.max(0,o.y-o.base):0;z>.01&&(l.fillStyle="rgba(10,26,38,.44)",l.beginPath(),l.ellipse(O,U,P,P*.55,0,0,yc),l.fill()),l.save(),l.translate(O,U-z*P*1.65),l.rotate(e.angle+Math.PI),P*=1+z*.27,l.beginPath(),l.moveTo(0,-P*1.35),l.lineTo(P,P),l.lineTo(0,.64*P),l.lineTo(-P,P),l.closePath(),l.fillStyle=h?"white":M,l.lineWidth=h?4:3,l.strokeStyle=m,l.fill(),l.stroke(),l.restore()}return h&&(l.fillStyle=m,l.beginPath(),l.arc(c/2,17,14,0,yc),l.fill(),l.font="bold 17px sans-serif",l.fillStyle=x,l.fillText("N",c/2,18)),{screen:(O,U)=>({x:(O*c-c/2)/A+w,z:(U*u-u/2)/A+C}),scale:A}}var we=i=>document.getElementById(i),ma=i=>'<svg aria-hidden="true"><use href="#'+i+'"/></svg>',$n=cm(),Re,fa={},Z,ut,ui=null,on=!1,Sc=!1,Qr,Mn="loading",_n=0,wt={},Tc=[0,0],vn=[],yn=!1,Yi,ji=[],ha=0,Ac=null,ho=!1,Km="nsgr-forty-bucks-02",es=matchMedia("(pointer:coarse)").matches,zn,wc=!0;try{let i=JSON.parse(localStorage.getItem(Km));cf(i)&&(zn=i)}catch{wc=!1}function $t(){if(!Z||!Re||ut?.airborne||ut?.vault||ut?.windup)return;let i=mm(Z,Re);if(i){i.pin=Yi||null,zn=i;try{localStorage.setItem(Km,JSON.stringify(zn))}catch{wc=!1}}}var Pt=(i,e)=>{we(i).textContent!==e&&(we(i).textContent=e)};function $m(){$n.motor(null),on=!1,ht(),we("title").hidden=!1,we("hud").hidden=!0,we("start").innerHTML=(zn?"Continuer":"Jouer \xE0 Miraluz")+ma("go"),Pt("intro",zn?"Nouvelle partie":"Depuis le prologue"),Pt("subtitle",zn?(zn.home?"Lake Aldercrest":"Miraluz")+"   \xB7   "+ts(zn.money)+"   \xB7   "+(Qs(zn)?eo(zn,Qs(zn)):"Balade libre"):"Un aller simple. Quarante dollars en poche.")}var qm,Ym;function kn(i){clearTimeout(qm),Pt("toast",i),we("toast").hidden=!1,qm=setTimeout(()=>we("toast").hidden=!0,3300)}function po(i,e=6100){clearTimeout(Ym),Pt("tip",i),we("tip").hidden=!1,Ym=setTimeout(()=>we("tip").hidden=!0,e)}var ts=i=>i+" $",ga=i=>[Math.floor(i/60)%24,Math.floor(i)%60].map(e=>("0"+e).slice(-2)).join(" h "),MM=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},Mf=1,bc=0;function Ec(){let i=Math.min(es?1.45:1.75,devicePixelRatio||1,Math.sqrt((es?108e4:211e4)/(innerWidth*innerHeight)))*Mf,e=Math.round(i*innerWidth),t=Math.round(i*innerHeight);Mn==="3D"?Qr.resize(e,t):(we("alt").width=e,we("alt").height=t),on&&Z&&Ef(0,0)}var bf;function da(){Mn="plan",we("scene").hidden=!0,we("alt").hidden=!1,Ec(),on&&po("Mode plan \xB7 La 3D demande WebGL. Tu peux continuer \xE0 jouer ici.",6500)}async function bM(){if(Mn!=="loading")return;let i=we("scene"),e;try{if(e=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"})||i.getContext("webgl",{antialias:!0}),!e)return da();let t=new ko({canvas:i,context:e,antialias:!0,powerPreference:"high-performance"}),n=new Gs().loadAsync(window.miraluzRooms||"art/interieurs.jpg").catch(()=>null),r=await new jl().loadAsync("Jayley-V8.glb",s=>{s.total&&Pt("loadtext","Jayley Parker \xB7 "+Math.min(99,Math.round(100*s.loaded/s.total))+" %")});Pt("loadtext","Ouverture du quartier\u2026"),Qr=Xm(t,MM,r,es,await n),Mn="3D",Ec(),i.addEventListener("webglcontextlost",s=>{s.preventDefault(),da()})}catch(t){console.warn("Affichage de secours",t),da()}}window.addEventListener("resize",Ec);function xa(){fa={};for(let i of document.querySelectorAll("[data-pad]"))i.classList.remove("down");wt={},Cn=null,uo=null,Tc=[0,0],we("joy").firstElementChild.style.transform=""}function mo(){Re&&(Re.approach=null),yn=!1,vn=[],ui=null,ut&&sf(ut),xa()}function ht(){if(!we("modal").hidden){let i=we("paper").querySelector("video");i&&(i.pause(),i.removeAttribute("src"),i.load())}we("modal").hidden=!0,we("paper").replaceChildren(),Ac=null}function Ut(i,e,t=[],n="",r=null,s=""){$n.motor(null),ht(),mo(),we("tip").hidden=!0;let o=we("modal"),a=we("paper");if(o.className=n,o.hidden=!1,Ac=r,a.innerHTML=(s?"<small>"+s+"</small>":"")+'<h2 id="heading">'+i+"</h2>"+e,r){let l=document.createElement("button");l.className="cross",l.setAttribute("aria-label","Fermer"),l.innerHTML=ma("close"),l.onclick=r,a.append(l)}for(let[l,c]of t){let u=document.createElement("button");u.className="choice "+(a.querySelector(".choice")?"outline":"primary")+(t.length===1?" only":""),u.innerHTML=l+ma("go"),u.onclick=c,a.append(u)}a.scrollTop=0}function Qm(){let i=$n.toggle();for(let e of document.querySelectorAll(".audio"))e.innerHTML=ma(i?"sound":"quiet"),e.setAttribute("aria-label",i?"Couper le son":"Activer le son")}document.querySelector(".audio").onclick=Qm;function _a(){$t(),Ut("Pause","<p>"+(Z.home?"Lake Aldercrest":"Miraluz")+" \xB7 "+ga(Z.mins)+" \xB7 "+ts(Z.money)+'</p><p class="muted">'+(wc?"Partie enregistr\xE9e dans ce navigateur.":"Sauvegarde temporaire, garde cet onglet ouvert.")+" "+(Mn==="3D"?"Vue 3D":"Vue en plan")+"</p>",[["Reprendre",ht],...Re?.seat&&!Re.door?[["Replacer la voiture",TM]]:[],["Carnet et plan",Mr],[$n.on()?"Couper le son":"Activer le son",()=>{Qm(),_a()}],["Commandes",e0],["Retour au titre",$m]],"",ht,"Forty Bucks")}we("menu").onclick=_a;function e0(){let i=on?_a:ht;Ut("Commandes",'<p><b>Au volant</b><br>Choisis Conduire ou appuie sur F pour rejoindre une voiture gar\xE9e. Utilise les fl\xE8ches ou ZQSD. Maintiens Frein ou S pour reculer apr\xE8s l\u2019arr\xEAt. Espace actionne le frein \xE0 main. V change de vue. Sortir ou F arr\xEAte la voiture et fait descendre Jayley.</p><p><b>\xC9cran tactile</b><br>D\xE9place le stick \xE0 gauche. Glisse sur la rue pour tourner la cam\xE9ra et touche le coureur pour changer d\u2019allure. Dehors, touche <b>Sauter</b> pour bondir. Face \xE0 un banc, attends que <b>Franchir</b> apparaisse.</p><p><b>Clavier et souris</b><br>ZQSD, WASD ou fl\xE8ches pour marcher. Maj pour courir. Espace pour sauter ou franchir un banc de face. Glisse avec la souris pour regarder autour de toi. Molette pour zoomer.</p><p><b>Y aller</b> te guide jusqu\u2019au rep\xE8re. Une fois sur place, utilise le m\xEAme bouton ou E pour agir. Le carnet permet de choisir une autre adresse. Les deux rues transversales m\xE8nent \xE0 Las Flores et Santa Luz, \xE0 l\u2019est. Apr\xE8s ton premier salaire, retrouve Rosa au march\xE9.</p><p class="muted">M ouvre le plan. \xC9chap met en pause. Sans WebGL, le quartier se joue en vue de dessus, avec le nord en haut.</p>',[["Retour",i]],"",i,"No Saints Get Rich I")}we("guide").onclick=e0;we("credits").onclick=()=>Ut("Cr\xE9dits",'<p>Prototype 0.7 \xB7 Une cr\xE9ation de Lucas Pouzin.<br>Santa Velora, \xE9t\xE9 1984.</p><p>Mod\xE8le de Jayley r\xE9alis\xE9 avec Blender et des \xE9l\xE9ments de MakeHuman Community. V\xEAtements adapt\xE9s de Mindfront et punkduck. Visuels de r\xE9f\xE9rence et fonds des vitrines cr\xE9\xE9s avec OpenAI. Rendu 3D par Three.js.</p><p>Polices Bebas Neue, DM Sans et Caveat. Musique synth\xE9tis\xE9e en temps r\xE9el.</p><p class="muted">Cet extrait couvre la maison des Parker et le front de mer, Las Flores et Santa Luz. Deux routes relient Miraluz aux quatre haltes de Santa Velora.</p><a href="Credits.txt" target="_blank" rel="noopener">Sources et licences</a>',[["Retour",ht]],"",ht,"Forty Bucks");we("trailer").onclick=()=>{Ut("Au volant \xE0 Miraluz",'<video autoplay muted loop playsinline controls src="art/arrivee.mp4" aria-label="Parcours en trois dimensions \xE0 Miraluz"></video><p class="muted">V0.5 \xB7 Du trottoir de la gare au quai, avec les deux cam\xE9ras du jeu. Active le son pour entendre le moteur.</p>',[],"cinema",ht,"Miraluz  \u2022  1984")};async function pa(i){if(!Sc){Sc=!0,ht(),we("loading").hidden=!1,mo(),Z={...i},Re=oc(Z),ut=io(Z),Yi=!Z.home&&Object.hasOwn(Bt,Z.pin)?Z.pin:null,ho=!1,Af=$r=-10,we("sprint").setAttribute("aria-pressed","false"),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),await bM(),we("title").hidden=!0,we("loading").hidden=!0,on=!0,we("hud").hidden=!1,we("toast").hidden=!0,Sc=!1,ha=performance.now(),yr(),$t();try{Ef(0,0)}catch{da()}Re.seat?i0():Mn==="plan"?po("Mode plan \xB7 WebGL indisponible. \xAB Conduire \xBB reste disponible.",6e3):po(Z.home?"Rejoins le rep\xE8re avec \xAB Y aller \xBB.":es?"Touche Conduire pour rejoindre une voiture.":"F pour conduire \xB7 ZQSD ou fl\xE8ches \xB7 E pour agir \xB7 Espace pour sauter",5400),wc||kn("Sauvegarde limit\xE9e \xE0 cet onglet")}}we("start").onclick=()=>pa(zn||$s());we("intro").onclick=()=>zn?Ut("Recommencer ?","<p>La nouvelle partie remplacera ta progression dans ce navigateur.</p>",[["Garder ma partie",ht],["Commencer \xE0 Lake Aldercrest",()=>pa($s(!0))],["Arriver \xE0 Miraluz",()=>pa($s())]],"",ht):pa($s(!0));function fo(i,e){let t=0;function n(){if(t>=i.length)return e();let[r,s]=i[t++],o=r==="Maman"?1:r==="Ta s\u0153ur"?2:r==="Jayley"?0:-1,a=o<0?"":'<div class="photo" style="background-position:'+o*50+'% top"></div>';Ut(r,a+"<p>"+s+"</p>",[[t===i.length?"Continuer":"Suite",n]],"speech")}n()}function t0(i){let e=["Mentir sur les cl\xE9s","Faire une blague","Dire la v\xE9rit\xE9"],t=Z.home?"C\u2019\xE9tait qui ?":"Ce matin, quelqu\u2019un t\u2019a menac\xE9 en citant les horaires de ta m\xE8re. Qu\u2019est-ce que tu lui as r\xE9pondu quand elle t\u2019a demand\xE9 qui c\u2019\xE9tait ?";Ut(Z.home?"Maman":"Le matin du d\xE9part","<p>"+t+"</p>",e.map((n,r)=>[n,()=>{Z.choice=r,fo([["Jayley",im[r]],["Maman",rm[r]]],()=>{i(),$t()})}]),"speech")}function SM(){function i(){Z.step++,Z.mins=[346,349,354,361,366][Z.step],Xi()}Z.step===3&&$n.ring(),fo(sm(Z.step,Z.choice),()=>{if(Z.step===3)return t0(i);if(Z.step===4)return Ut("Un aller simple",'<img class="route" src="art/ile.webp" alt="Carte de Santa Velora"><p>Le car traverse Copperhay. Au-dessus de Port Calderhook, les tours de Miraluz se d\xE9coupent enfin sur la mer.</p><p><b>'+ef[Z.choice]+"</b></p>",[["Descendre \xE0 la gare",()=>pa($s(!1,Z.choice))]],"",null,"Le voyage \xB7 40 $");i()})}function n0(i){if(Z.home)return SM();let e='<p class="muted">Dans ta poche \xB7 '+ts(Z.money)+"</p>",t=["Repartir",()=>{ht(),Yi=null,yr()}];function n(r,s,o,a,l,c){let u=o>Z.money?[t]:[[l+"  \xB7  "+o+" $",()=>{oi(Z,a)?Xi(c):ht()}],t];Ut(r,"<p>"+s+"</p>"+e,u,"",ht,Bt[i].name)}if(i==="motel")return Z.room?Z.job==="carry"?fo([["R\xE9ception","Les 45 tours d\u2019In\xE9s ! La derni\xE8re fois elle a mis deux jours. Toi, je retiens ton nom."],["Jayley","Retiens aussi que le ventilateur fait un bruit d\u2019h\xE9lice."]],()=>{oi(Z,"deliver")?jm():ht()}):Ut("Chambre 12","<p>Ta cl\xE9 porte un petit palmier orange. Ton sac est \xE0 l\u2019abri pour cette nuit.</p>",[["Retour \xE0 la rue",ht]],"",ht,"Motel Palmera"):n("La chambre 12","\xAB Au bout de la coursive, c\xF4t\xE9 baie. Le ventilateur fait un bruit d\u2019h\xE9lice. S\u2019il s\u2019arr\xEAte, l\xE0, il faut t\u2019inqui\xE9ter. \xBB",24,"motel","Prendre la chambre","Cl\xE9 n\xB0 12 re\xE7ue \xB7 Sac d\xE9pos\xE9");if(i==="phone"){let r=function(){$n.ring(),fo([["Le standard","Appel en PCV pour la famille Parker. Ne quittez pas\u2026"],...tm[Z.choice],["Jayley","Demain je te raconte la suite. Faut que je me trouve un boulot."]],()=>{oi(Z,"phone"),Xi("Appel en PCV \xB7 0 $")})};return Z.room?Z.call?Ut("Appel pass\xE9","<p>"+["Tu as fini par parler de la menace devant ta m\xE8re et ta s\u0153ur.","Ta s\u0153ur a d\xE9croch\xE9 en cachette. Elle attend que tu lui dises tout.","Ta m\xE8re est rentr\xE9e avec Ruth."][Z.choice]+"</p>",[["Raccrocher",ht]],"",ht,"Lake Aldercrest"):Z.choice===-1?t0(r):r():Ut("Cabine publique","<p>Elle voudra savoir o\xF9 tu dors. Trouve une adresse avant d\u2019appeler maman.</p>",[["Rep\xE9rer le motel",()=>qi("motel")],t],"",ht)}if(i==="diner")return Z.meal?Ut("Bluebird","<p>Il reste une tache de moutarde sur le ticket. Le caf\xE9 \xE9tait offert.</p>",[t],"",ht):n("Le sp\xE9cial du jour","Pain grill\xE9, jambon, cornichons et un caf\xE9 serr\xE9. Le comptoir donne sur le boulevard.",6,"diner","Commander","Repas termin\xE9 \xB7 \u22126 $");if(i==="station"||Ys[i]){let l=function(h){if(!hn(Bt[h].x,Bt[h].z)||!Wp(Z,Re,s,Bt[h]))return kn("Arr\xEAt inaccessible.");ut=io(Z),Yi=h,ht(),yr(),$t(),kn(Bt[h].name+" \xB7 "+ga(Z.mins))},c=function(){let h=r?Tn.map(f=>[f.name+" \xB7 "+f.time+" min",()=>l(f.id)]):[["Miraluz \xB7 "+s.time+" min",()=>l("station")]];Ut("Velora Transit","<p>Trajet en acc\xE9l\xE9r\xE9. Ta voiture reste ici.</p>",[...h,["Retour",()=>n0(i)]],"",a,s.name)},r=i==="station",s=Bt[i],o={port:"Un docker a \xE9crit son num\xE9ro sur le guichet. \xAB Pour le boulot, appeler avant cinq heures. \xBB",farm:"Le chauffeur me reconna\xEEt. Il me demande si ma m\xE8re a fini par vendre le vieux pick-up.",lake:"Je connais ce virage par c\u0153ur. Ma s\u0153ur et moi, on faisait la course du panneau jusqu\u2019au lac.",beach:"Du sable dans mes baskets. J\u2019ai m\xEAme pas quitt\xE9 la route."};r||(Z.stamps=(Z.stamps||0)|s.bit,$t());let a=()=>{Yi=null,ht(),yr(),$t()},u=[];return Z.ticket?u.push([r?"Choisir une ligne":"Retour en car",c]):Z.money>=10&&u.push(["Acheter le pass \xB7 10 $",()=>{oi(Z,"station")&&($t(),c())}]),r||u.push(["Carte de l\u2019\xEEle",()=>Mr(!0)]),u.push(["Repartir \xE0 pied",a]),Ut(s.name,"<p>"+(o[i]||"Quatre lignes au d\xE9part de Miraluz.")+"</p><p><b>"+gh(Z)+"/4 haltes tamponn\xE9es</b> \xB7 "+(Z.ticket?"Pass Velora actif":"Pass illimit\xE9 \xE0 10 $")+"</p>"+e,u,"",a,"Carnet de Jayley")}if(["market","gym","radio"].includes(i)){let r=Bt[i].name,s=(a,l,c)=>Ut(a,"<p>"+l+"</p>",c,"",ht,r);if(Z.runTape===3)return s("Apr\xE8s le direct",{market:"Rosa a remis sa radio sous le comptoir. Sur la vitre, elle a scotch\xE9 la photo du petit avec ses gants.",gym:"Derri\xE8re la porte, un gamin r\xE9p\xE8te sa d\xE9dicace. Les autres lui r\xE9clament des autographes.",radio:"Une cassette \xE9tiquet\xE9e \xAB Santa Luz, premier combat \xBB s\xE8che sur le rebord de la fen\xEAtre."}[i],[t]);if(i==="market"&&!Z.runTape)return["auto","done"].includes(Z.job)?s("Avant le direct","\xAB Mon fils gagne son premier combat et moi je suis coinc\xE9e ici \xE0 vendre des mangues. Le coach a enregistr\xE9 son interview. R\xE9cup\xE8re la cassette \xE0 Santa Luz et porte-la \xE0 Radio Sol. Je veux entendre la voix de mon petit sur ce fichu poste. \xBB",[["Accepter la course  \xB7  +15 $",()=>{oi(Z,"takeRun")&&Xi("Avant le direct \xB7 Direction Santa Luz")}],t]):s("Le poste de Rosa","Rosa tape sur une petite radio \xE0 piles. \xAB Tu cherches du boulot ? Termine d\xE9j\xE0 ton service chez In\xE9s. Apr\xE8s, passe me voir. \xBB",[["Reprendre l\u2019objectif",()=>qi(null)],t]);if(i==="gym"&&Z.runTape===1)return s("Face B","Le coach te tend une cassette rembobin\xE9e au crayon. \xAB La face A, c\u2019est ma femme au karaok\xE9. Si la radio passe \xE7a, je suis un homme mort. \xBB",[["Prendre la cassette",()=>{oi(Z,"getTape")&&Xi("Cassette en poche \xB7 Radio Sol 97.7")}],t]);if(i==="radio"&&Z.runTape===2)return s("En r\xE9gie","Le voyant rouge s\u2019allume derri\xE8re la vitre. Une main passe par le guichet. \xAB T\u2019as trente secondes. C\u2019est quel c\xF4t\xE9 ? \xBB",[["Donner la cassette, face B",()=>fo([["Radio Sol","On finit la soir\xE9e avec le vainqueur de Santa Luz. Tu veux remercier qui ?"],["Le gamin","Ma m\xE8re. M\u2019man, si tu m\u2019\xE9coutes, mets les mangues au frais. J\u2019ai la l\xE8vre en vrac."]],()=>{oi(Z,"airTape")&&Xi("Avant le direct termin\xE9 \xB7 +15 $")})],t]);let o=Qs(Z)||"market";return s(r,i==="gym"?"Les cordes du ring grincent. Au mur, une affiche pour le combat de ce soir porte le nom de Rosa, du march\xE9 Las Flores.":i==="radio"?"\xAB Les interviews, c\u2019est au guichet. T\u2019as quelque chose \xE0 nous faire \xE9couter ? \xBB":"\xAB D\xE9p\xEAche-toi, ils ont d\xE9j\xE0 pass\xE9 la m\xE9t\xE9o ! \xBB",[[Bt[o].name,()=>qi(o)],t])}if(i==="pier")return oi(Z,"pier"),$t(),fo([["Jayley","L\xE0-bas, derri\xE8re le viaduc, c\u2019est Doraluna Beach. Para\xEEt qu\u2019ils te servent le champagne au petit d\xE9j."],["Jayley","D\xE9j\xE0, je vais voir combien \xE7a co\xFBte, un caf\xE9."]],()=>Xi("Quai des P\xE9licans d\xE9couvert"));if(i==="vinyl")return Z.call?Z.job==="carry"?Ut("La livraison","<p>D\xE9pose les 45 tours \xE0 la r\xE9ception du Palmera. On te remettra 12 $ sur place.</p>",[["Rep\xE9rer le motel",()=>qi("motel")],t],"",ht):Z.job!=="none"?Ut("Merci, Parker","<p>\xAB Je t\u2019ai not\xE9 sur le carnet des extras. Repasse un de ces quatre. \xBB</p>",[t],"",ht,"In\xE9s"):Ut("Un service pour In\xE9s","<p>\xAB J\u2019ai une pile de disques pour le juke-box du Palmera. Douze dollars si tu les portes maintenant. Sinon, aide-moi \xE0 ranger le stock, je te donne huit. \xBB</p>",[["Livrer \xE0 pied  \xB7  +12 $",()=>{oi(Z,"carry"),Xi("Colis re\xE7u \xB7 Direction le Palmera")}],["Simuler le rangement  \xB7  18 min, +8 $",()=>{oi(Z,"auto")&&jm()}],t],"",ht,"Mar\xE9a Records"):Ut("Mar\xE9a Records","<p>Une annonce sur la porte cherche un coursier ce soir. Tu as promis d\u2019appeler \xE0 la maison avant de chercher du travail.</p>",[["Suivre l\u2019objectif",()=>qi(Qs(Z))],t],"",ht)}function jm(){Xi(),Ut("Premi\xE8re paie","<p>Ta cl\xE9 est dans ta poche. Tu as donn\xE9 des nouvelles \xE0 la maison et gagn\xE9 <b>"+(Z.job==="done"?12:8)+" $</b>. Pour une premi\xE8re journ\xE9e, tu t\u2019en sors.</p><p>Il te reste <b>"+ts(Z.money)+"</b>. Rosa, au march\xE9 Las Flores, cherche un coursier pour Radio Sol.</p>",[["Rep\xE9rer le march\xE9",()=>qi("market")],["Explorer librement",ht]],"",ht,"Miraluz \xB7 Fin de la mission")}function Xi(i){ht(),$n.blip(),Yi=null,yr(),$t(),i&&kn(i)}function Bn(){return Yi||Qs(Z)}function yr(){mo();let i=xn(Z,Bn());ji=i?Re.seat?$o(Z,i):Xr(Z,i,Z.home):[],Z.home&&Z.step===3&&$n.ring(),Ti()}function qi(i){ht(),Yi=i,yr(),$t(),i!==null&&!Rc()&&po(Re.seat?"Rep\xE8re plac\xE9 \xB7 Garde un \u0153il sur le plan.":"Rep\xE8re plac\xE9 \xB7 Utilise \xAB Y aller \xBB pour suivre le chemin.",3900)}function Mr(i){if(Z.home)return Ut("Le carnet bleu","<p>"+(Z.step>0?"Au dos de la photo, ta s\u0153ur a not\xE9 \xAB Pour que tu te rappelles qui a pris la photo. \xBB":"Le carnet bleu t\u2019attend sur la table pr\xE8s du lit.")+"</p><p><b>"+eo(Z,"home")+"</b></p>",[["Reprendre",ht]],"",ht,"Lake Aldercrest");let e=[Z.runTape===2?"Cassette du combat":Z.runTape===3?"Re\xE7u de Radio Sol":null,Z.room?"Cl\xE9 n\xB0 12":"Sac de sport",Z.ticket?"Pass Velora":null,Z.meal?"Re\xE7u du Bluebird":null,Z.job==="carry"?"Colis de 45 tours":null].filter(Boolean).join(" \xB7 "),t=Bn(),n=typeof i=="boolean"?i:Z.z<-48||!!Ys[t],r='<div class="regions"><button id="town" aria-pressed="'+!n+'">Miraluz</button><button id="isle" aria-pressed="'+n+'">\xCEle \xB7 '+gh(Z)+"/4</button></div>",s=n?'<canvas id="island" width="968" height="868" aria-label="Santa Velora"></canvas>':'<canvas id="atlas" width="940" height="534" aria-label="Plan de Miraluz"></canvas>';Ut(n?"Santa Velora":"Miraluz",r+'<div class="spread">'+s+"<div><small>"+(t?"Prochaine \xE9tape":"Balade libre")+"</small><p><b>"+eo(Z,t)+'</b></p><div id="places"></div><p class="muted">Choisis une adresse pour d\xE9placer le rep\xE8re.</p></div></div><p>'+e+"<br>"+ts(Z.money)+" \xB7 "+ga(Z.mins)+"</p>"+(Z.choice!==-1?'<p class="muted">'+(Z.call?"Tu as appel\xE9 la maison. ":ef[Z.choice])+"</p>":""),[["Reprendre",ht]],"plan",ht,"Carnet de Jayley"),we("town").onclick=()=>Mr(!1),we("isle").onclick=()=>Mr(!0);for(let[a,l]of Object.entries(Bt).filter(([c,u])=>n?u.bit||c==="station":!u.bit).sort(([c],[u])=>+(u===t)-+(c===t))){let c=document.createElement("button");c.className="line"+(t===a?" current":""),c.innerHTML="<b>"+l.icon+"</b>"+l.name+"<span>"+Math.round(At(Z,l))+" m</span>",c.onclick=()=>qi(a),we("places").append(c)}if(n)return Xp(we("island"),Z,t,Re.seat?$o(Z,xn(Z,t)):ji,qi,()=>Mr(!1));let o=Mc(we("atlas"),Z,Bn(),Re.seat?$o(Z,xn(Z,Bn())):ji,"map",_n,ut,Re);we("atlas").onclick=a=>{let l=we("atlas").getBoundingClientRect(),c=o.screen((a.clientX-l.left)/l.width,(a.clientY-l.top)/l.height),u=Object.keys(Bt).sort((h,f)=>At(Bt[h],c)-At(Bt[f],c))[0];At(Bt[u],c)<7&&qi(u)}}we("map").onclick=we("journal").onclick=Mr;var Sf=()=>Z.home?.66:1.75;function Rc(){if(Re.seat||Re.door||Re.approach)return null;let i=Bn(),e=xn(Z,i);if(e&&At(Z,e)<Sf())return i;if(Z.runTape===1||Z.runTape===2)return null;if(!Z.home&&!Yi){for(let[t,n]of Object.entries(Bt))if(!(At(Z,n)>=Sf()||Z.runTape===3&&["market","gym","radio"].includes(t))&&!(t==="motel"&&Z.room||t==="phone"&&(!Z.room||Z.call)||t==="vinyl"&&(!Z.call||Z.job!=="none")||t==="diner"&&Z.meal||t==="pier"&&Z.view))return t}return null}function i0(){po(es?"Gaz pour avancer \xB7 Maintiens Frein pour reculer":"ZQSD ou fl\xE8ches \xB7 Espace pour d\xE9raper \xB7 V pour la vue \xB7 F pour sortir",4600)}function TM(){ym(Re,Z)?(ht(),mo(),$t(),Ti(),po("Voiture replac\xE9e \xE0 l\u2019arr\xEAt.")):kn("Aucun emplacement libre.")}function Tf(){if(!on||!we("modal").hidden||Z.home||Re.door||ut.airborne||ut.windup||ut.vault)return;if(Re.seat){xa(),uf(Z,Re),Ti();return}if(Re.approach){yr();return}mo();let i=_m(Z,Re);if(!i)return kn("Rapproche-toi d\u2019une voiture gar\xE9e.");Re.approach=i.point,vn=i.path,yn=!0,we("tip").hidden=!0,Ti()}function r0(){Re.seat&&Mn==="3D"&&(Re.view=1-Re.view,Re.hold=Re.orbit=0,$t(),kn(Re.view?"Vue capot":"Vue ext\xE9rieure"))}we("car").onclick=we("outCar").onclick=Tf;we("viewCar").onclick=r0;for(let i of document.querySelectorAll("[data-pad]")){let e=i.dataset.pad;i.oncontextmenu=n=>n.preventDefault(),i.onpointerdown=n=>{!on||!Re.seat||!we("modal").hidden||Re.door||Re.leaving||(n.preventDefault(),i.setPointerCapture(n.pointerId),fa[e]=n.pointerId,i.classList.add("down"))};let t=n=>{fa[e]===n.pointerId&&(delete fa[e],i.classList.remove("down"))};i.onpointerup=i.onpointercancel=i.onlostpointercapture=t}function AM(){if(Re.events.length){for(let i of Re.events.splice(0))i==="start"&&($r=-10,ji=[],i0()),i==="out"&&(ji=[],ut=io(Z),we("tip").hidden=!0,xa()),i==="shut"&&($n.door(),$t(),$r=-10),i==="blocked"&&kn("Porti\xE8res bloqu\xE9es. Avance un peu."),i==="edge"&&kn("Fin de la route \xB7 Maintiens le frein pour reculer.");Ti()}}function Ti(){let i=Bn(),e=xn(Z,i),t=Rc(),n=Re.fleet[Re.seat];if(we("hud").classList.toggle("riding",!!n),we("wheelHUD").hidden=!n,we("car").hidden=Z.home,we("car").disabled=!!(ut.airborne||ut.windup||Re.door),Pt("carText",Re.approach?"Annuler":"Conduire"),n){Pt("where",Jh(Z.x,Z.z)),Pt("clock",ga(Z.mins)),Pt("cash",ts(Z.money));let o=e&&At(Z,e)<(i==="market"?26:e.bit?18:11.2);Pt("objective",o?"Descends de voiture":e?eo(Z,i):"Balade libre"),Pt("distance",e?e.name+" \xB7 "+Math.round(At(Z,e))+" m":Math.round(Re.trip)+" m parcourus"),Pt("kmh",String(fm(n))),Pt("model",af(n)),Pt("gear",n.gear<0?"R":String(n.gear)),we("rpm").style.setProperty("--rest",Math.round(100-rt(n.rev/55,0,100))+"%"),we("outCar").disabled=!!(Re.door||Re.leaving),Pt("outCar",Re.leaving?"Arr\xEAt\u2026":"Sortir"),we("viewCar").hidden=Mn!=="3D",we("map").hidden=!1;return}Pt("where",Z.home?"Lake Aldercrest":Jh(Z.x,Z.z)),Pt("clock",ga(Z.mins)),Pt("cash",ts(Z.money)),Pt("objective",eo(Z,i)),Pt("distance",e?(Z.home?"":e.name+" \xB7 ")+Math.round(At(Z,e))+" m":"Miraluz");let r=yn?"Arr\xEAter":t?t==="motel"&&Z.job==="carry"?"Livrer le colis":xn(Z,t).act:e?"Y aller":"Choisir un lieu";we("act").dataset.label!==r&&(we("act").dataset.label=r,we("act").innerHTML=(!t&&!yn?ma("flag"):"")+r),we("map").hidden=Z.home,we("sprint").hidden=Z.home,we("leap").hidden=Z.home;let s=!!(ut.airborne||ut.windup||ut.vault||Re.door);if(Re.approach&&(Pt("objective","Rejoins la voiture"),Pt("distance",af(Re.fleet[Re.approach.id])+" \xB7 "+Math.round(At(Z,Re.approach))+" m")),we("act").disabled=s,!Z.home){let o=!!(ut.vault||!s&&of(Z)),a=o?"Franchir":"Sauter";Pt("leapText",a),we("leap").classList.toggle("ready",o),we("leap").title=a+" (Espace)",we("leap").disabled=s||ut.cooldown>0}}function s0(){Re?.seat||Re?.door||!on||!we("modal").hidden||Z.home||ut.airborne||ut.windup||ut.cooldown>0||($t(),am(ut,Z)&&(Re.approach=null,yn=!1,vn=[],ui=null,Ti()))}we("leap").onclick=s0;function wf(){if(Re?.seat||Re?.door||!on||!we("modal").hidden||ut.airborne||ut.windup||ut.vault)return;if(yn){yr();return}let i=Rc(),e=xn(Z,Bn());if(i)return n0(i);if(!e)return Mr();vn=Xr(Z,e,Z.home),yn=vn.length>0,yn||kn("Rapproche-toi de la rue pour relancer le guidage."),Ti()}we("act").onclick=wf;we("sprint").onclick=()=>{ho=!ho,we("sprint").setAttribute("aria-pressed",ho),kn(ho?"Course activ\xE9e":"Marche")};var Cn=null,uo=null,ca=[0,0];function yf(i,e){let t=Math.max(1,Math.hypot(i,e)/40);Tc=[i/t/40,e/t/40],we("joy").firstElementChild.style.transform="translate("+i/t+"px,"+e/t+"px)"}function wM(i){if(!on||!we("modal").hidden)return;let e=i.currentTarget===we("joy");if(i.type==="pointerdown"){if(i.button!==0)return;if(i.currentTarget.setPointerCapture(i.pointerId),Re.seat){Cn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0};return}if(e||i.pointerType==="touch"&&i.clientX<innerWidth*.42&&!Z.home&&uo===null){let t=we("joy").getBoundingClientRect();ca=e?[t.left+t.width/2,t.top+t.height/2]:[i.clientX,i.clientY],uo=i.pointerId,e&&yf(i.clientX-ca[0],i.clientY-ca[1])}else Cn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0}}else if(i.type==="pointermove"){if(i.pointerId===uo){yf(i.clientX-ca[0],i.clientY-ca[1]);return}if(!Cn||Cn.id!==i.pointerId)return;let t=i.clientX-Cn.x,n=i.clientY-Cn.y;if(Cn.x=i.clientX,Cn.y=i.clientY,Cn.d+=Math.abs(t)+Math.abs(n),Z.home||Mn==="plan")return;if(Re.seat){Re.orbit=rt(Re.orbit-t*.0061,-Math.PI,Math.PI),Re.hold=1.5;return}ui=null,Z.yaw-=t*.0061,Qr.look(n*.004)}else{if(i.pointerId===uo&&(uo=null,yf(0,0)),!Re.seat&&!Re.door&&Cn?.id===i.pointerId&&i.type==="pointerup"&&Cn.d<8){let t,n=i.clientX/innerWidth,r=i.clientY/innerHeight;if(Mn==="plan"&&bf)t=bf.screen(n,r);else if(Z.home){let s=new Vl;s.setFromCamera({x:n*2-1,y:1-r*2},Qr.homeCam),t=s.ray.intersectPlane(new ni(new H(0,1,0),0),new H)}if(t&&!ut.airborne&&!ut.windup&&!ut.vault){let s=xn(Z,Bn());if(s&&At(t,s)<Sf()*1.42)return wf();hn(t.x,t.z,Z.home)&&(Re.approach=null,vn=Xr(Z,{x:t.x,z:t.z},Z.home),yn=!!vn.length)}}Cn?.id===i.pointerId&&(Cn=null)}}for(let i of["scene","alt","joy"])for(let e of["pointerdown","pointermove","pointerup","pointercancel","lostpointercapture"])we(i).addEventListener(e,wM);we("scene").onwheel=i=>{on&&Qr&&we("modal").hidden&&Qr.zoom(Math.sign(i.deltaY)*.42)};function EM(i){let e=i.key.toLowerCase();if(i.repeat||Sc){on&&(e===" "||e.startsWith("arrow"))&&i.preventDefault();return}if(!we("modal").hidden){if(e==="escape"&&Ac){Ac();return}if(["e"," "].includes(e)){let t=we("paper").querySelectorAll("button.choice");t.length===1&&(i.preventDefault(),t[0].click())}return}if(on){if(e==="escape"||e==="p")return i.preventDefault(),_a();if(e==="m"||e==="c")return i.preventDefault(),Mr();if(e==="f"&&!Z.home)return i.preventDefault(),Tf();if(Re.seat){if(e==="v")return i.preventDefault(),r0();if(e==="e")return i.preventDefault(),Tf();(e===" "||e.startsWith("arrow"))&&i.preventDefault(),wt[e]=1;return}if(e===" "&&!Z.home)return i.preventDefault(),s0();if(e==="e"||e===" ")return i.preventDefault(),wf();e.startsWith("arrow")&&i.preventDefault(),wt[e]=1}}window.addEventListener("keydown",EM);window.addEventListener("keyup",i=>delete wt[i.key.toLowerCase()]);window.addEventListener("blur",()=>{xa(),on&&$t()});window.addEventListener("pagehide",()=>{on&&$t()});document.addEventListener("visibilitychange",()=>{document.hidden&&on&&($t(),xa(),we("modal").hidden&&_a())});var Zm=0,Af=0,Jm=0,$r=0,ua=0;function RM(i){let e=c=>fa[c]!==void 0;if(Re.seat||Re.door){let c=+!!(wt.a||wt.q||wt.arrowleft||e("left"))-+!!(wt.d||wt.arrowright||e("right")),u=+!!(wt.w||wt.z||wt.arrowup||e("gas")),h=+!!(wt.s||wt.arrowdown||e("brake"));return hf(Re,Z,i,{steer:c,gas:u,brake:h,hand:!!wt[" "]||e("hand")}),AM(),Math.abs(Re.fleet[Re.seat]?.speed||0)}hf(Re,Z,i);let t=(wt.d||wt.arrowright||0)-(wt.a||wt.q||wt.arrowleft||0)+Tc[0],n=(wt.w||wt.z||wt.arrowup||0)-(wt.s||wt.arrowdown||0)-Tc[1],r=Mn==="3D"&&!Z.home?Z.yaw:0,s=t*Math.cos(r)+n*Math.sin(r),o=-n*Math.cos(r)+t*Math.sin(r);Math.hypot(s,o)>.13?(Re.approach=null,yn=!1,vn=[],ui=null):s=o=0;let a=yn&&vn.length?vn[0]:null;a?(ui=null,!Z.home&&Mn==="3D"&&(Z.yaw=Fn(Z.yaw,Math.atan2(a.x-Z.x,Z.z-a.z),1-Math.exp(-i*3.1)))):ui!==null&&(Z.angle=Fn(Z.angle,ui,1-Math.exp(-i*10)),Z.yaw=Fn(Z.yaw,ui,1-Math.exp(-i*5.5)),Math.abs(Fn(Z.yaw,ui,1)-Z.yaw)<.007&&(ui=null));let l=lm(ut,Z,i,{x:s,z:o,run:ho||!!wt.shift,point:a,final:vn.length===1,cars:Re.traffic});if(a&&At(Z,a)<1e-5){if(vn.shift(),ua=0,!vn.length){if(yn=!1,sf(ut),Re.approach){let u=Re.approach;return Re.approach=null,vm(Z,Re,u)||kn("Passage occup\xE9 \xB7 R\xE9essaie dans un instant."),Ti(),l}let c=Rc();c&&($n.tone(785,.14,.08),Z.home||(ui=xn(Z,c).face??(xn(Z,c).x<0?-Math.PI/2:Math.PI/2))),$t(),Ti()}}else a&&l<.001&&i>0?(ua+=i,ua>.23&&(mo(),ua=0,kn("Chemin bloqu\xE9. Relance le guidage."))):ua=0;return l}function Ef(i,e){let t=Re.approach||xn(Z,Bn()),n;Mn==="3D"?n=Qr.draw(Z,i,_n,e,t,ut,Re):bf=Mc(we("alt"),Z,Re.approach?null:Bn(),yn?vn:ji,"play",_n,ut,Re);let r=t&&n&&n[2]<1&&n[2]>-1&&Math.abs(n[0])<.81&&Math.abs(n[1])<.57&&!Z.home&&At(Z,t)>3.7&&At(Z,t)<32;we("label").hidden=!r,r&&(we("label").style.left=(1+n[0])*50+"%",we("label").style.top=(1-n[1])*50+"%",Pt("label",(t.short||"Voiture")+" \xB7 "+Math.round(At(Z,t))+" m")),!Z.home&&(!i||_n-Af>.075)&&(Af=_n,Mc(we("radar"),Z,Re.approach?null:Bn(),yn?vn:ji,"radar",_n,ut,Re))}function o0(i){if(requestAnimationFrame(o0),!on||!we("modal").hidden||document.hidden){ha=i;return}if(es&&i-ha<28)return;let e=Math.min(Re.seat?.25:1.3,Math.max(0,(i-ha)/1e3));ha=i,_n+=e,Z.home||(Z.mins+=e*.2),es&&Mn==="3D"&&!Z.home&&Mf>.69&&(bc=Math.max(0,bc+(e>.049&&e<.5?e:-e*.74)),bc>2.65&&(Mf*=.82,bc=0,Ec()));let t=0,n=Math.max(1,Math.ceil(e/.034));for(let r=0;r<n;r++)t+=RM(e/n)/n;if(ut.events.length)for(let r of ut.events.splice(0))$n.impact(r,Z.home);if($n.motor(Re.fleet[Re.seat]),Re.seat&&_n-$r>.28&&(ji=$o(Z,xn(Z,Bn())),$r=_n),_n-$r>.65&&!Re.seat&&!Re.door&&!yn&&!ut.airborne&&!ut.vault){let r=xn(Z,Bn());ji=r?Xr(Z,r,Z.home):[],$r=_n}_n-Zm>(Re.seat?.046:.095)&&(Ti(),Zm=_n),_n-Jm>2&&($t(),Jm=_n);try{Ef(Math.min(.12,e),t)}catch(r){if(Mn==="3D")console.warn("3D interrompue",r),da();else throw r}}$m();requestAnimationFrame(o0);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
