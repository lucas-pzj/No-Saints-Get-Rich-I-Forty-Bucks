(()=>{var im=0,Fh=1,rm=2;var Td=1,Au=2,bi=3,oi=0,on=1,Bt=2;var ki=0,as=1,gr=2,Bh=3,zh=4,sm=5,ur=100,om=101,am=102,kh=103,Vh=104,lm=200,cm=201,um=202,hm=203,Oc=204,Fc=205,fm=206,dm=207,pm=208,mm=209,gm=210,xm=211,_m=212,vm=213,ym=214,Mm=0,bm=1,Sm=2,Ta=3,Tm=4,Am=5,wm=6,Em=7,Ad=0,Rm=1,Cm=2,Vi=0,Pm=1,Lm=2,Im=3,Dm=4,Nm=5,Um=6,Hh="attached",Om="detached",wd=300,us=301,hs=302,Bc=303,zc=304,ml=306,Jn=1e3,hn=1001,co=1002,Gt=1003,Aa=1004;var no=1005;var $t=1006,wu=1007;var ai=1008;var Hi=1009,Fm=1010,Bm=1011,Eu=1012,Ed=1013,Bi=1014,Si=1015,uo=1016,Rd=1017,Cd=1018,dr=1020,zm=1021,pn=1023,km=1024,Vm=1025,pr=1026,fs=1027,Hm=1028,Pd=1029,Gm=1030,Ld=1031,Id=1033,Ql=33776,ec=33777,tc=33778,nc=33779,Gh=35840,Wh=35841,Xh=35842,qh=35843,Dd=36196,Yh=37492,jh=37496,Zh=37808,Jh=37809,Kh=37810,$h=37811,Qh=37812,ef=37813,tf=37814,nf=37815,rf=37816,sf=37817,of=37818,af=37819,lf=37820,cf=37821,ic=36492,uf=36494,hf=36495,Wm=36283,ff=36284,df=36285,pf=36286,Xm=2200,qm=2201,Ym=2202,ds=2300,xr=2301,rc=2302,is=2400,rs=2401,wa=2402,Ru=2500,jm=2501,Nd=0,gl=1,Ao=2,Ud=3e3,mr=3001,Zm=3200,Jm=3201,Od=0,Km=1,Nn="",xt="srgb",Xt="srgb-linear",Cu="display-p3",xl="display-p3-linear",Ea="linear",Et="srgb",Ra="rec709",Ca="p3";var Or=7680;var mf=519,$m=512,Qm=513,e0=514,Fd=515,t0=516,n0=517,i0=518,r0=519,kc=35044;var gf="300 es",Vc=1035,Ti=2e3,Pa=2001,Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=1234567,io=Math.PI/180,ps=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Wt(i,e,t){return Math.max(e,Math.min(t,i))}function Pu(i,e){return(i%e+e)%e}function s0(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function o0(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function a0(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function l0(i,e=1){return e-Math.abs(Pu(i,e*2)-e)}function c0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function u0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function h0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function f0(i,e){return i+Math.random()*(e-i)}function d0(i){return i*(.5-Math.random())}function p0(i){i!==void 0&&(xf=i);let e=xf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m0(i){return i*io}function g0(i){return i*ps}function Hc(i){return(i&i-1)===0&&i!==0}function x0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function La(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _0(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bd={DEG2RAD:io,RAD2DEG:ps,generateUUID:Zn,clamp:Wt,euclideanModulo:Pu,mapLinear:s0,inverseLerp:o0,lerp:ro,damp:a0,pingpong:l0,smoothstep:c0,smootherstep:u0,randInt:h0,randFloat:f0,randFloatSpread:d0,seededRandom:p0,degToRad:m0,radToDeg:g0,isPowerOfTwo:Hc,ceilPowerOfTwo:x0,floorPowerOfTwo:La,setQuaternionFromProperEuler:_0,normalize:gt,denormalize:si},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=r[0],p=r[3],m=r[6],y=r[1],_=r[4],b=r[7],S=r[2],A=r[5],R=r[8];return s[0]=o*x+a*y+l*S,s[3]=o*p+a*_+l*A,s[6]=o*m+a*b+l*R,s[1]=c*x+u*y+h*S,s[4]=c*p+u*_+h*A,s[7]=c*m+u*b+h*R,s[2]=d*x+f*y+g*S,s[5]=d*p+f*_+g*A,s[8]=d*m+f*b+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,g=t*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sc.makeScale(e,t)),this}rotate(e){return this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sc=new at;function zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function v0(){let i=ho("canvas");return i.style.display="block",i}var _f={};function so(i){i in _f||(_f[i]=!0,console.warn(i))}var vf=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),yf=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qo={[Xt]:{transfer:Ea,primaries:Ra,toReference:i=>i,fromReference:i=>i},[xt]:{transfer:Et,primaries:Ra,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[xl]:{transfer:Ea,primaries:Ca,toReference:i=>i.applyMatrix3(yf),fromReference:i=>i.applyMatrix3(vf)},[Cu]:{transfer:Et,primaries:Ca,toReference:i=>i.convertSRGBToLinear().applyMatrix3(yf),fromReference:i=>i.applyMatrix3(vf).convertLinearToSRGB()}},y0=new Set([Xt,xl]),dt={enabled:!0,_workingColorSpace:Xt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!y0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=qo[e].toReference,r=qo[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return qo[i].primaries},getTransfer:function(i){return i===Nn?Ea:qo[i].transfer}};function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,Ia=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fr===void 0&&(Fr=ho("canvas")),Fr.width=e.width,Fr.height=e.height;let n=Fr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ls(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},M0=0,Da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Zn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ac(r[o].image)):s.push(ac(r[o]))}else s=ac(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b0=0,Qt=class i extends Ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hn,r=hn,s=$t,o=ai,a=pn,l=Hi,c=i.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Zn(),this.name="",this.source=new Da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(so("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===mr?xt:Nn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jn:e.x=e.x-Math.floor(e.x);break;case hn:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jn:e.y=e.y-Math.floor(e.y);break;case hn:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return so("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===xt?mr:Ud}set encoding(e){so("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===mr?xt:Nn}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=wd;Qt.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(f+1)/2,S=(m+1)/2,A=(u+d)/4,R=(h+x)/4,C=(g+p)/4;return _>b&&_>S?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=A/n,s=R/n):b>S?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=A/r,s=C/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=R/s,r=C/s),this.set(n,r,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends Ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(so("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===mr?xt:Nn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Qt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Da(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Gc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Na=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wc=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let p=1-a,m=l*d+c*f+u*g+h*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let S=Math.sqrt(_),A=Math.atan2(S,m*y);p=Math.sin(p*A)/S,a=Math.sin(a*A)/S}let b=a*y;if(l=l*p+d*b,c=c*p+f*b,u=u*p+g*b,h=h*p+x*b,p===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new O,Mf=new Vt,Un=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(s,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),jo.subVectors(this.max,qs),Br.subVectors(e.a,qs),zr.subVectors(e.b,qs),kr.subVectors(e.c,qs),Di.subVectors(zr,Br),Ni.subVectors(kr,zr),sr.subVectors(Br,kr);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-sr.z,sr.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,sr.z,0,-sr.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-sr.y,sr.x,0];return!cc(t,Br,zr,kr,jo)||(t=[1,0,0,0,1,0,0,0,1],!cc(t,Br,zr,kr,jo))?!1:(Zo.crossVectors(Di,Ni),t=[Zo.x,Zo.y,Zo.z],cc(t,Br,zr,kr,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new O,new O,new O,new O,new O,new O,new O,new O],Xn=new O,Yo=new Un,Br=new O,zr=new O,kr=new O,Di=new O,Ni=new O,sr=new O,qs=new O,jo=new O,Zo=new O,or=new O;function cc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){or.fromArray(i,s);let a=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),l=e.dot(or),c=t.dot(or),u=n.dot(or);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var S0=new Un,Ys=new O,uc=new O,An=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):S0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ys,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(uc)),this.expandByPoint(Ys.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new O,hc=new O,Jo=new O,Ui=new O,fc=new O,Ko=new O,dc=new O,_r=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hc.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(hc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Jo),a=Ui.dot(this.direction),l=-Ui.dot(Jo),c=Ui.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(hc).addScaledVector(Jo,d),f}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),r=xi.dot(xi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,r,s){fc.subVectors(t,e),Ko.subVectors(n,e),dc.crossVectors(fc,Ko);let o=this.direction.dot(dc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,e);let l=a*this.direction.dot(Ko.crossVectors(Ui,Ko));if(l<0)return null;let c=a*this.direction.dot(fc.cross(Ui));if(c<0||l+c>o)return null;let u=-a*Ui.dot(dc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,d,f,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,d,f,g,x,p)}set(e,t,n,r,s,o,a,l,c,u,h,d,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Vr.setFromMatrixColumn(e,0).length(),s=1/Vr.setFromMatrixColumn(e,1).length(),o=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T0,e,A0)}lookAt(e,t,n){let r=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Oi.crossVectors(n,Sn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Oi.crossVectors(n,Sn)),Oi.normalize(),$o.crossVectors(Sn,Oi),r[0]=Oi.x,r[4]=$o.x,r[8]=Sn.x,r[1]=Oi.y,r[5]=$o.y,r[9]=Sn.y,r[2]=Oi.z,r[6]=$o.z,r[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],_=n[7],b=n[11],S=n[15],A=r[0],R=r[4],C=r[8],v=r[12],M=r[1],B=r[5],F=r[9],G=r[13],D=r[2],N=r[6],I=r[10],U=r[14],z=r[3],k=r[7],q=r[11],ee=r[15];return s[0]=o*A+a*M+l*D+c*z,s[4]=o*R+a*B+l*N+c*k,s[8]=o*C+a*F+l*I+c*q,s[12]=o*v+a*G+l*U+c*ee,s[1]=u*A+h*M+d*D+f*z,s[5]=u*R+h*B+d*N+f*k,s[9]=u*C+h*F+d*I+f*q,s[13]=u*v+h*G+d*U+f*ee,s[2]=g*A+x*M+p*D+m*z,s[6]=g*R+x*B+p*N+m*k,s[10]=g*C+x*F+p*I+m*q,s[14]=g*v+x*G+p*U+m*ee,s[3]=y*A+_*M+b*D+S*z,s[7]=y*R+_*B+b*N+S*k,s[11]=y*C+_*F+b*I+S*q,s[15]=y*v+_*G+b*U+S*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*d+n*c*d+r*a*f-n*l*f)+x*(+t*l*f-t*c*d+s*o*d-r*o*f+r*c*u-s*l*u)+p*(+t*c*h-t*a*f-s*o*h+n*o*f+s*a*u-n*c*u)+m*(-r*a*u-t*l*h+t*a*d+r*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],y=h*p*c-x*d*c+x*l*f-a*p*f-h*l*m+a*d*m,_=g*d*c-u*p*c-g*l*f+o*p*f+u*l*m-o*d*m,b=u*x*c-g*h*c+g*a*f-o*x*f-u*a*m+o*h*m,S=g*h*l-u*x*l-g*a*d+o*x*d+u*a*p-o*h*p,A=t*y+n*_+r*b+s*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=y*R,e[1]=(x*d*s-h*p*s-x*r*f+n*p*f+h*r*m-n*d*m)*R,e[2]=(a*p*s-x*l*s+x*r*c-n*p*c-a*r*m+n*l*m)*R,e[3]=(h*l*s-a*d*s-h*r*c+n*d*c+a*r*f-n*l*f)*R,e[4]=_*R,e[5]=(u*p*s-g*d*s+g*r*f-t*p*f-u*r*m+t*d*m)*R,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*R,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*f+t*l*f)*R,e[8]=b*R,e[9]=(g*h*s-u*x*s-g*n*f+t*x*f+u*n*m-t*h*m)*R,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*m+t*a*m)*R,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*f-t*a*f)*R,e[12]=S*R,e[13]=(u*x*r-g*h*r+g*n*d-t*x*d-u*n*p+t*h*p)*R,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*p-t*a*p)*R,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,g=s*h,x=o*u,p=o*h,m=a*h,y=l*c,_=l*u,b=l*h,S=n.x,A=n.y,R=n.z;return r[0]=(1-(x+m))*S,r[1]=(f+b)*S,r[2]=(g-_)*S,r[3]=0,r[4]=(f-b)*A,r[5]=(1-(d+m))*A,r[6]=(p+y)*A,r[7]=0,r[8]=(g+_)*R,r[9]=(p-y)*R,r[10]=(1-(d+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Vr.set(r[0],r[1],r[2]).length(),o=Vr.set(r[4],r[5],r[6]).length(),a=Vr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],qn.copy(this);let c=1/s,u=1/o,h=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,t.setFromRotationMatrix(qn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ti){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),f,g;if(a===Ti)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Pa)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ti){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(o-s),d=(t+e)*c,f=(n+r)*u,g,x;if(a===Ti)g=(o+s)*h,x=-2*h;else if(a===Pa)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new O,qn=new Xe,T0=new O(0,0,0),A0=new O(1,1,1),Oi=new O,$o=new O,Sn=new O,bf=new Xe,Sf=new Vt,Gi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},w0=0,Tf=new O,Hr=new Vt,_i=new Xe,Qo=new O,js=new O,E0=new O,R0=new Vt,Af=new O(1,0,0),wf=new O(0,1,0),Ef=new O(0,0,1),C0={type:"added"},P0={type:"removed"},Pt=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Gi,n=new Vt,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xe},normalMatrix:{value:new at}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(Af,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Ef,e)}translateOnAxis(e,t){return Tf.copy(e).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Af,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qo.copy(e):Qo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(js,Qo,this.up):_i.lookAt(Qo,js,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),Hr.setFromRotationMatrix(_i),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(C0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,E0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,R0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Pt.DEFAULT_UP=new O(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new O,vi=new O,pc=new O,yi=new O,Gr=new O,Wr=new O,Rf=new O,mc=new O,gc=new O,xc=new O,ea=!1,fr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Yn.subVectors(e,t),r.cross(Yn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Yn.subVectors(r,t),vi.subVectors(n,t),pc.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(vi),l=Yn.dot(pc),c=vi.dot(vi),u=vi.dot(pc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getUV(e,t,n,r,s,o,a,l){return ea===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ea=!0),this.getInterpolation(e,t,n,r,s,o,a,l)}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static isFrontFacing(e,t,n,r){return Yn.subVectors(n,t),vi.subVectors(e,t),Yn.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Yn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return ea===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ea=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Gr.subVectors(r,n),Wr.subVectors(s,n),mc.subVectors(e,n);let l=Gr.dot(mc),c=Wr.dot(mc);if(l<=0&&c<=0)return t.copy(n);gc.subVectors(e,r);let u=Gr.dot(gc),h=Wr.dot(gc);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Gr,o);xc.subVectors(e,s);let f=Gr.dot(xc),g=Wr.dot(xc);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Wr,a);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Rf.subVectors(s,r),a=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(Rf,a);let m=1/(p+x+d);return o=x*m,a=d*m,t.copy(n).addScaledVector(Gr,o).addScaledVector(Wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ta={h:0,s:0,l:0};function _c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=Pu(e,1),t=Wt(t,0,1),n=Wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=_c(o,s,e+1/3),this.g=_c(o,s,e),this.b=_c(o,s,e-1/3)}return dt.toWorkingColorSpace(this,r),this}setStyle(e,t=xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=kd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=oc(e.r),this.g=oc(e.g),this.b=oc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return dt.fromWorkingColorSpace(sn.copy(this),e),Math.round(Wt(sn.r*255,0,255))*65536+Math.round(Wt(sn.g*255,0,255))*256+Math.round(Wt(sn.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(sn.copy(this),t);let n=sn.r,r=sn.g,s=sn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=xt){dt.fromWorkingColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,r=sn.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(ta);let n=ro(Fi.h,ta.h,t),r=ro(Fi.s,ta.s,t),s=ro(Fi.l,ta.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ge;Ge.NAMES=kd;var L0=0,mn=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=as,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Fc,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oc&&(n.blendSrc=this.blendSrc),this.blendDst!==Fc&&(n.blendDst=this.blendDst),this.blendEquation!==ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ta&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new O,na=new De,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kc&&(e.usage=this.usage),e}};var Ua=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oa=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}};var I0=0,Dn=new Xe,vc=new Pt,Xr=new O,Tn=new Un,Zs=new Un,Zt=new O,Tt=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?Oa:Ua)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new it(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Tn.min,Zs.min),Tn.expandByPoint(Zt),Zt.addVectors(Tn.max,Zs.max),Tn.expandByPoint(Zt)):(Tn.expandByPoint(Zs.min),Tn.expandByPoint(Zs.max))}Tn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Zt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Zt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Zt.fromBufferAttribute(a,c),l&&(Xr.fromBufferAttribute(e,c),Zt.add(Xr)),r=Math.max(r,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let M=0;M<a;M++)c[M]=new O,u[M]=new O;let h=new O,d=new O,f=new O,g=new De,x=new De,p=new De,m=new O,y=new O;function _(M,B,F){h.fromArray(r,M*3),d.fromArray(r,B*3),f.fromArray(r,F*3),g.fromArray(o,M*2),x.fromArray(o,B*2),p.fromArray(o,F*2),d.sub(h),f.sub(h),x.sub(g),p.sub(g);let G=1/(x.x*p.y-p.x*x.y);isFinite(G)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(f,-x.y).multiplyScalar(G),y.copy(f).multiplyScalar(x.x).addScaledVector(d,-p.x).multiplyScalar(G),c[M].add(m),c[B].add(m),c[F].add(m),u[M].add(y),u[B].add(y),u[F].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let M=0,B=b.length;M<B;++M){let F=b[M],G=F.start,D=F.count;for(let N=G,I=G+D;N<I;N+=3)_(n[N+0],n[N+1],n[N+2])}let S=new O,A=new O,R=new O,C=new O;function v(M){R.fromArray(s,M*3),C.copy(R);let B=c[M];S.copy(B),S.sub(R.multiplyScalar(R.dot(B))).normalize(),A.crossVectors(C,B);let G=A.dot(u[M])<0?-1:1;l[M*4]=S.x,l[M*4+1]=S.y,l[M*4+2]=S.z,l[M*4+3]=G}for(let M=0,B=b.length;M<B;++M){let F=b[M],G=F.start,D=F.count;for(let N=G,I=G+D;N<I;N+=3)v(n[N+0]),v(n[N+1]),v(n[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new Ut(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new Xe,ar=new _r,ia=new An,Pf=new O,qr=new O,Yr=new O,jr=new O,yc=new O,ra=new O,sa=new De,oa=new De,aa=new De,Lf=new O,If=new O,Df=new O,la=new O,ca=new O,lt=class extends Pt{constructor(e=new Tt,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ra.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(yc.fromBufferAttribute(h,e),o?ra.addScaledVector(yc,u):ra.addScaledVector(yc.sub(t),u))}t.add(ra)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ar.copy(e.ray).recast(e.near),!(ia.containsPoint(ar.origin)===!1&&(ar.intersectSphere(ia,Pf)===null||ar.origin.distanceToSquared(Pf)>(e.far-e.near)**2))&&(Cf.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Cf),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,S=_;b<S;b+=3){let A=a.getX(b),R=a.getX(b+1),C=a.getX(b+2);r=ua(this,m,e,n,c,u,h,A,R,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),_=a.getX(p+1),b=a.getX(p+2);r=ua(this,o,e,n,c,u,h,y,_,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,S=_;b<S;b+=3){let A=b,R=b+1,C=b+2;r=ua(this,m,e,n,c,u,h,A,R,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=p,_=p+1,b=p+2;r=ua(this,o,e,n,c,u,h,y,_,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function D0(i,e,t,n,r,s,o,a){let l;if(e.side===on?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===oi,a),l===null)return null;ca.copy(a),ca.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ca);return c<t.near||c>t.far?null:{distance:c,point:ca.clone(),object:i}}function ua(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,qr),i.getVertexPosition(l,Yr),i.getVertexPosition(c,jr);let u=D0(i,e,t,n,qr,Yr,jr,la);if(u){r&&(sa.fromBufferAttribute(r,a),oa.fromBufferAttribute(r,l),aa.fromBufferAttribute(r,c),u.uv=fr.getInterpolation(la,qr,Yr,jr,sa,oa,aa,new De)),s&&(sa.fromBufferAttribute(s,a),oa.fromBufferAttribute(s,l),aa.fromBufferAttribute(s,c),u.uv1=fr.getInterpolation(la,qr,Yr,jr,sa,oa,aa,new De),u.uv2=u.uv1),o&&(Lf.fromBufferAttribute(o,a),If.fromBufferAttribute(o,l),Df.fromBufferAttribute(o,c),u.normal=fr.getInterpolation(la,qr,Yr,jr,Lf,If,Df,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new O,materialIndex:0};fr.getNormal(qr,Yr,jr,h.normal),u.face=h}return u}var Ht=class i extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function g(x,p,m,y,_,b,S,A,R,C,v){let M=b/R,B=S/C,F=b/2,G=S/2,D=A/2,N=R+1,I=C+1,U=0,z=0,k=new O;for(let q=0;q<I;q++){let ee=q*B-G;for(let be=0;be<N;be++){let ne=be*M-F;k[x]=ne*y,k[p]=ee*_,k[m]=D,c.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[m]=A>0?1:-1,u.push(k.x,k.y,k.z),h.push(be/R),h.push(1-q/C),U+=1}}for(let q=0;q<C;q++)for(let ee=0;ee<R;ee++){let be=d+ee+N*q,ne=d+ee+N*(q+1),W=d+(ee+1)+N*(q+1),se=d+(ee+1)+N*q;l.push(be,ne,se),l.push(ne,W,se),z+=6}a.addGroup(f,z,v),f+=z,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=ms(i[t]);for(let r in n)e[r]=n[r]}return e}function N0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vd(i){return i.getRenderTarget()===null?i.outputColorSpace:dt.workingColorSpace}var U0={clone:ms,merge:un},O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=N0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fa=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ft=class extends Fa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zr=-90,Jr=1,Xc=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ft(Zr,Jr,e,t);r.layers=this.layers,this.add(r);let s=new Ft(Zr,Jr,e,t);s.layers=this.layers,this.add(s);let o=new Ft(Zr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new Ft(Zr,Jr,e,t);a.layers=this.layers,this.add(a);let l=new Ft(Zr,Jr,e,t);l.layers=this.layers,this.add(l);let c=new Ft(Zr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ba=class extends Qt{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:us,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qc=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(so("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===mr?xt:Nn),this.texture=new Ba(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ht(5,5,5),s=new wn({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ki});s.uniforms.tEquirect.value=t;let o=new lt(r,s),a=t.minFilter;return t.minFilter===ai&&(t.minFilter=$t),new Xc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Mc=new O,B0=new O,z0=new at,jn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Mc.subVectors(n,t).cross(B0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Mc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||z0.getNormalMatrix(e),r=this.coplanarPoint(Mc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},lr=new An,ha=new O,po=class{constructor(e=new jn,t=new jn,n=new jn,r=new jn,s=new jn,o=new jn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],f=r[8],g=r[9],x=r[10],p=r[11],m=r[12],y=r[13],_=r[14],b=r[15];if(n[0].setComponents(l-s,d-c,p-f,b-m).normalize(),n[1].setComponents(l+s,d+c,p+f,b+m).normalize(),n[2].setComponents(l+o,d+u,p+g,b+y).normalize(),n[3].setComponents(l-o,d-u,p-g,b-y).normalize(),n[4].setComponents(l-a,d-h,p-x,b-_).normalize(),t===Ti)n[5].setComponents(l+a,d+h,p+x,b+_).normalize();else if(t===Pa)n[5].setComponents(a,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){return lr.center.set(0,0,0),lr.radius=.7071067811865476,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ha.x=r.normal.x>0?e.max.x:e.min.x,ha.y=r.normal.y>0?e.max.y:e.min.y,ha.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function k0(i,e){let t=e.isWebGL2,n=new WeakMap;function r(c,u){let h=c.array,d=c.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,h,d),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function s(c,u,h){let d=u.array,f=u._updateRange,g=u.updateRanges;if(i.bindBuffer(h,c),f.count===-1&&g.length===0&&i.bufferSubData(h,0,d),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}f.count!==-1&&(t?i.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);if(h===void 0)n.set(c,r(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}var en=class i extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let y=m*d-o;for(let _=0;_<c;_++){let b=_*h-s;g.push(b,-y,0),x.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,b=y+c*(m+1),S=y+1+c*(m+1),A=y+1+c*m;f.push(_,b,A),f.push(b,S,A)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`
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
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zg=`PhysicalMaterial material;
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
#endif`,kg=`struct PhysicalMaterial {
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
}`,Vg=`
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Yg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ex=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tx=`#ifdef USE_MORPHNORMALS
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
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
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
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,jx=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define LAMBERT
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
}`,r1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,o1=`#define NORMAL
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
}`,a1=`#define NORMAL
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
}`,l1=`#define PHONG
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
}`,c1=`#define PHONG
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
}`,u1=`#define STANDARD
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
}`,h1=`#define STANDARD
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
}`,f1=`#define TOON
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
}`,d1=`#define TOON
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
}`,p1=`uniform float size;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,x1=`uniform vec3 color;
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
}`,_1=`uniform float rotation;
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
}`,v1=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:V0,alphahash_pars_fragment:H0,alphamap_fragment:G0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:j0,batching_pars_vertex:Z0,batching_vertex:J0,begin_vertex:K0,beginnormal_vertex:$0,bsdfs:Q0,iridescence_fragment:eg,bumpmap_pars_fragment:tg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:rg,clipping_planes_vertex:sg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:lg,color_vertex:cg,common:ug,cube_uv_reflection_fragment:hg,defaultnormal_vertex:fg,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:_g,envmap_fragment:vg,envmap_common_pars_fragment:yg,envmap_pars_fragment:Mg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Ng,envmap_vertex:Sg,fog_vertex:Tg,fog_pars_vertex:Ag,fog_fragment:wg,fog_pars_fragment:Eg,gradientmap_pars_fragment:Rg,lightmap_fragment:Cg,lightmap_pars_fragment:Pg,lights_lambert_fragment:Lg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Dg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Og,lights_phong_fragment:Fg,lights_phong_pars_fragment:Bg,lights_physical_fragment:zg,lights_physical_pars_fragment:kg,lights_fragment_begin:Vg,lights_fragment_maps:Hg,lights_fragment_end:Gg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Yg,map_fragment:jg,map_pars_fragment:Zg,map_particle_fragment:Jg,map_particle_pars_fragment:Kg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Qg,morphcolor_vertex:ex,morphnormal_vertex:tx,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:rx,normal_fragment_maps:sx,normal_pars_fragment:ox,normal_pars_vertex:ax,normal_vertex:lx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:hx,clearcoat_pars_fragment:fx,iridescence_pars_fragment:dx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:_x,dithering_pars_fragment:vx,roughnessmap_fragment:yx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:bx,shadowmap_pars_vertex:Sx,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ax,skinbase_vertex:wx,skinning_pars_vertex:Ex,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:Px,specularmap_pars_fragment:Lx,tonemapping_fragment:Ix,tonemapping_pars_fragment:Dx,transmission_fragment:Nx,transmission_pars_fragment:Ux,uv_pars_fragment:Ox,uv_pars_vertex:Fx,uv_vertex:Bx,worldpos_vertex:zx,background_vert:kx,background_frag:Vx,backgroundCube_vert:Hx,backgroundCube_frag:Gx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:Yx,distanceRGBA_vert:jx,distanceRGBA_frag:Zx,equirect_vert:Jx,equirect_frag:Kx,linedashed_vert:$x,linedashed_frag:Qx,meshbasic_vert:e1,meshbasic_frag:t1,meshlambert_vert:n1,meshlambert_frag:i1,meshmatcap_vert:r1,meshmatcap_frag:s1,meshnormal_vert:o1,meshnormal_frag:a1,meshphong_vert:l1,meshphong_frag:c1,meshphysical_vert:u1,meshphysical_frag:h1,meshtoon_vert:f1,meshtoon_frag:d1,points_vert:p1,points_frag:m1,shadow_vert:g1,shadow_frag:x1,sprite_vert:_1,sprite_frag:v1},Le={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ri={basic:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:un([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:un([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:un([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:un([Le.points,Le.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:un([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:un([Le.common,Le.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:un([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:un([Le.sprite,Le.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:un([Le.common,Le.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:un([Le.lights,Le.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ri.physical={uniforms:un([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var fa={r:0,b:0,g:0};function y1(i,e,t,n,r,s,o){let a=new Ge(0),l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(p,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ml)?(u===void 0&&(u=new lt(new Ht(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:ms(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=dt.getTransfer(_.colorSpace)!==Et,(h!==_||d!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new lt(new en(2,2),new wn({name:"BackgroundMaterial",uniforms:ms(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=dt.getTransfer(_.colorSpace)!==Et,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,m){p.getRGB(fa,Vd(i)),n.buffers.color.setClear(fa.r,fa.g,fa.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:g}}function M1(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=p(null),c=l,u=!1;function h(D,N,I,U,z){let k=!1;if(o){let q=x(U,I,N);c!==q&&(c=q,f(c.object)),k=m(D,U,I,z),k&&y(D,U,I,z)}else{let q=N.wireframe===!0;(c.geometry!==U.id||c.program!==I.id||c.wireframe!==q)&&(c.geometry=U.id,c.program=I.id,c.wireframe=q,k=!0)}z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||u)&&(u=!1,C(D,N,I,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function d(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function f(D){return n.isWebGL2?i.bindVertexArray(D):s.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?i.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function x(D,N,I){let U=I.wireframe===!0,z=a[D.id];z===void 0&&(z={},a[D.id]=z);let k=z[N.id];k===void 0&&(k={},z[N.id]=k);let q=k[U];return q===void 0&&(q=p(d()),k[U]=q),q}function p(D){let N=[],I=[],U=[];for(let z=0;z<r;z++)N[z]=0,I[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:U,object:D,attributes:{},index:null}}function m(D,N,I,U){let z=c.attributes,k=N.attributes,q=0,ee=I.getAttributes();for(let be in ee)if(ee[be].location>=0){let W=z[be],se=k[be];if(se===void 0&&(be==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),be==="instanceColor"&&D.instanceColor&&(se=D.instanceColor)),W===void 0||W.attribute!==se||se&&W.data!==se.data)return!0;q++}return c.attributesNum!==q||c.index!==U}function y(D,N,I,U){let z={},k=N.attributes,q=0,ee=I.getAttributes();for(let be in ee)if(ee[be].location>=0){let W=k[be];W===void 0&&(be==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),be==="instanceColor"&&D.instanceColor&&(W=D.instanceColor));let se={};se.attribute=W,W&&W.data&&(se.data=W.data),z[be]=se,q++}c.attributes=z,c.attributesNum=q,c.index=U}function _(){let D=c.newAttributes;for(let N=0,I=D.length;N<I;N++)D[N]=0}function b(D){S(D,0)}function S(D,N){let I=c.newAttributes,U=c.enabledAttributes,z=c.attributeDivisors;I[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),z[D]!==N&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,N),z[D]=N)}function A(){let D=c.newAttributes,N=c.enabledAttributes;for(let I=0,U=N.length;I<U;I++)N[I]!==D[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function R(D,N,I,U,z,k,q){q===!0?i.vertexAttribIPointer(D,N,I,z,k):i.vertexAttribPointer(D,N,I,U,z,k)}function C(D,N,I,U){if(n.isWebGL2===!1&&(D.isInstancedMesh||U.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let z=U.attributes,k=I.getAttributes(),q=N.defaultAttributeValues;for(let ee in k){let be=k[ee];if(be.location>=0){let ne=z[ee];if(ne===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),ne!==void 0){let W=ne.normalized,se=ne.itemSize,_e=t.get(ne);if(_e===void 0)continue;let pe=_e.buffer,Te=_e.type,Me=_e.bytesPerElement,Ce=n.isWebGL2===!0&&(Te===i.INT||Te===i.UNSIGNED_INT||ne.gpuType===Ed);if(ne.isInterleavedBufferAttribute){let Ve=ne.data,j=Ve.stride,Se=ne.offset;if(Ve.isInstancedInterleavedBuffer){for(let ue=0;ue<be.locationSize;ue++)S(be.location+ue,Ve.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let ue=0;ue<be.locationSize;ue++)b(be.location+ue);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ue=0;ue<be.locationSize;ue++)R(be.location+ue,se/be.locationSize,Te,W,j*Me,(Se+se/be.locationSize*ue)*Me,Ce)}else{if(ne.isInstancedBufferAttribute){for(let Ve=0;Ve<be.locationSize;Ve++)S(be.location+Ve,ne.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ve=0;Ve<be.locationSize;Ve++)b(be.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Ve=0;Ve<be.locationSize;Ve++)R(be.location+Ve,se/be.locationSize,Te,W,se*Me,se/be.locationSize*Ve*Me,Ce)}}else if(q!==void 0){let W=q[ee];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(be.location,W);break;case 3:i.vertexAttrib3fv(be.location,W);break;case 4:i.vertexAttrib4fv(be.location,W);break;default:i.vertexAttrib1fv(be.location,W)}}}}A()}function v(){F();for(let D in a){let N=a[D];for(let I in N){let U=N[I];for(let z in U)g(U[z].object),delete U[z];delete N[I]}delete a[D]}}function M(D){if(a[D.id]===void 0)return;let N=a[D.id];for(let I in N){let U=N[I];for(let z in U)g(U[z].object),delete U[z];delete N[I]}delete a[D.id]}function B(D){for(let N in a){let I=a[N];if(I[D.id]===void 0)continue;let U=I[D.id];for(let z in U)g(U[z].object),delete U[z];delete I[D.id]}}function F(){G(),u=!0,c!==l&&(c=l,f(c.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:F,resetDefaultState:G,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfProgram:B,initAttributes:_,enableAttribute:b,disableUnusedAttributes:A}}function b1(i,e,t,n){let r=n.isWebGL2,s;function o(u){s=u}function a(u,h){i.drawArrays(s,u,h),t.update(h,s,1)}function l(u,h,d){if(d===0)return;let f,g;if(r)f=i,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](s,u,h,d),t.update(h,s,d)}function c(u,h,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{f.multiDrawArraysWEBGL(s,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x];t.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function S1(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,b=o||e.has("OES_texture_float"),S=_&&b,A=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:S,maxSamples:A}}function T1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new jn,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let y=s?0:n,_=y*4,b=m.clippingState||null;l.value=b,b=u(g,d,_,f);for(let S=0;S!==_;++S)b[S]=t[S];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,b=f;_!==x;++_,b+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function A1(i){let e=new WeakMap;function t(o,a){return a===Bc?o.mapping=us:a===zc&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bc||a===zc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qc(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Wi=class extends Fa{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ss=4,Nf=[.125,.215,.35,.446,.526,.582],hr=20,bc=new Wi,Uf=new Ge,Sc=null,Tc=0,Ac=0,cr=(1+Math.sqrt(5))/2,Kr=1/cr,Of=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,cr,Kr),new O(0,cr,-Kr),new O(Kr,0,cr),new O(-Kr,0,cr),new O(cr,Kr,0),new O(-cr,Kr,0)],za=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Sc=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sc,Tc,Ac),e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sc=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:uo,format:pn,colorSpace:Xt,depthBuffer:!1},r=Ff(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ff(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w1(s)),this._blurMaterial=E1(s,e,t)}return r}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,bc)}_sceneToCubeUV(e,t,n,r){let a=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Uf),u.toneMapping=Vi,u.autoClear=!1;let f=new _t({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new lt(new Ht,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(Uf),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;da(r,y*_,m>2?_:0,_,_),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===us||e.mapping===hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;da(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,bc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Of[(r-1)%Of.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new lt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*hr-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):hr;p>hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hr}`);let m=[],y=0;for(let R=0;R<hr;++R){let C=R/x,v=Math.exp(-C*C/2);m.push(v),R===0?y+=v:R<p&&(y+=2*v)}for(let R=0;R<m.length;R++)m[R]=m[R]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let b=this._sizeLods[r],S=3*b*(r>_-ss?r-_+ss:0),A=4*(this._cubeSize-b);da(t,S,A,3*b,2*b),l.setRenderTarget(t),l.render(h,bc)}};function w1(i){let e=[],t=[],n=[],r=i,s=i-ss+1+Nf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-ss?l=Nf[o-i+ss-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*f),_=new Float32Array(p*g*f),b=new Float32Array(m*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,C=A>2?0:-1,v=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(v,x*g*A),_.set(d,p*g*A);let M=[A,A,A,A,A,A];b.set(M,m*g*A)}let S=new Tt;S.setAttribute("position",new Ut(y,x)),S.setAttribute("uv",new Ut(_,p)),S.setAttribute("faceIndex",new Ut(b,m)),e.push(S),r>ss&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ff(i,e,t){let n=new Kn(i,e,t);return n.texture.mapping=ml,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function E1(i,e,t){let n=new Float32Array(hr),r=new O(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Bf(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function zf(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function R1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Bc||l===zc,u=l===us||l===hs;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new za(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&r(h)){t===null&&(t=new za(i));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function C1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function P1(i,e,t,n){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,b=y.length;_<b;_+=3){let S=y[_+0],A=y[_+1],R=y[_+2];d.push(S,A,A,R,R,S)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,b=y.length/3-1;_<b;_+=3){let S=_+0,A=_+1,R=_+2;d.push(S,A,A,R,R,S)}}else return;let p=new(zd(d)?Oa:Ua)(d,1);p.version=x;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function L1(i,e,t,n){let r=n.isWebGL2,s;function o(f){s=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function u(f,g){i.drawElements(s,g,a,f*l),t.update(g,s,1)}function h(f,g,x){if(x===0)return;let p,m;if(r)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](s,g,a,f*l,x),t.update(g,s,x)}function d(f,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(f[m]/l,g[m]);else{p.multiDrawElementsWEBGL(s,g,0,a,f,0,x);let m=0;for(let y=0;y<x;y++)m+=g[y];t.update(m,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function I1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function D1(i,e){return i[0]-e[0]}function N1(i,e){return Math.abs(e[1])-Math.abs(i[1])}function U1(i,e,t){let n={},r=new Float32Array(8),s=new WeakMap,o=new Mt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0,x=s.get(u);if(x===void 0||x.count!==g){let D=function(){F.dispose(),s.delete(u),u.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],A=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],C=0;y===!0&&(C=1),_===!0&&(C=2),b===!0&&(C=3);let v=u.attributes.position.count*C,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let B=new Float32Array(v*M*4*g),F=new Na(B,v,M,g);F.type=Si,F.needsUpdate=!0;let G=C*4;for(let N=0;N<g;N++){let I=S[N],U=A[N],z=R[N],k=v*M*4*N;for(let q=0;q<I.count;q++){let ee=q*G;y===!0&&(o.fromBufferAttribute(I,q),B[k+ee+0]=o.x,B[k+ee+1]=o.y,B[k+ee+2]=o.z,B[k+ee+3]=0),_===!0&&(o.fromBufferAttribute(U,q),B[k+ee+4]=o.x,B[k+ee+5]=o.y,B[k+ee+6]=o.z,B[k+ee+7]=0),b===!0&&(o.fromBufferAttribute(z,q),B[k+ee+8]=o.x,B[k+ee+9]=o.y,B[k+ee+10]=o.z,B[k+ee+11]=z.itemSize===4?o.w:1)}}x={count:g,texture:F,size:new De(v,M)},s.set(u,x),u.addEventListener("dispose",D)}let p=0;for(let y=0;y<d.length;y++)p+=d[y];let m=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",d),h.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=n[u.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];n[u.id]=g}for(let _=0;_<f;_++){let b=g[_];b[0]=_,b[1]=d[_]}g.sort(N1);for(let _=0;_<8;_++)_<f&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(D1);let x=u.morphAttributes.position,p=u.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let b=a[_],S=b[0],A=b[1];S!==Number.MAX_SAFE_INTEGER&&A?(x&&u.getAttribute("morphTarget"+_)!==x[S]&&u.setAttribute("morphTarget"+_,x[S]),p&&u.getAttribute("morphNormal"+_)!==p[S]&&u.setAttribute("morphNormal"+_,p[S]),r[_]=A,m+=A):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),p&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),r[_]=0)}let y=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function O1(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var ka=class extends Qt{constructor(e,t,n,r,s,o,a,l,c,u){if(u=u!==void 0?u:pr,u!==pr&&u!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===pr&&(n=Bi),n===void 0&&u===fs&&(n=dr),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Gt,this.minFilter=l!==void 0?l:Gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gd=new Qt,Wd=new ka(1,1);Wd.compareFunction=Fd;var Xd=new Na,qd=new Wc,Yd=new Ba,kf=[],Vf=[],Hf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function Ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=kf[r];if(s===void 0&&(s=new Float32Array(r),kf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _l(i,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function F1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function V1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),Yt(t,n)}}function H1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),Yt(t,n)}}function G1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),Yt(t,n)}}function W1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function j1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function $1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?Wd:Gd;t.setTexture2D(e||s,r)}function Q1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||qd,r)}function e_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Yd,r)}function t_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Xd,r)}function n_(i){switch(i){case 5126:return F1;case 35664:return B1;case 35665:return z1;case 35666:return k1;case 35674:return V1;case 35675:return H1;case 35676:return G1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return j1;case 36294:return Z1;case 36295:return J1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(i,e){i.uniform1fv(this.addr,e)}function r_(i,e){let t=Ts(e,this.size,2);i.uniform2fv(this.addr,t)}function s_(i,e){let t=Ts(e,this.size,3);i.uniform3fv(this.addr,t)}function o_(i,e){let t=Ts(e,this.size,4);i.uniform4fv(this.addr,t)}function a_(i,e){let t=Ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l_(i,e){let t=Ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c_(i,e){let t=Ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function u_(i,e){i.uniform1iv(this.addr,e)}function h_(i,e){i.uniform2iv(this.addr,e)}function f_(i,e){i.uniform3iv(this.addr,e)}function d_(i,e){i.uniform4iv(this.addr,e)}function p_(i,e){i.uniform1uiv(this.addr,e)}function m_(i,e){i.uniform2uiv(this.addr,e)}function g_(i,e){i.uniform3uiv(this.addr,e)}function x_(i,e){i.uniform4uiv(this.addr,e)}function __(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Gd,s[o])}function v_(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||qd,s[o])}function y_(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Yd,s[o])}function M_(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Xd,s[o])}function b_(i){switch(i){case 5126:return i_;case 35664:return r_;case 35665:return s_;case 35666:return o_;case 35674:return a_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return u_;case 35667:case 35671:return h_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return M_}}var Yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n_(t.type)}},jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b_(t.type)}},Zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},wc=/(\w+)(\])?(\[|\.)?/g;function Xf(i,e){i.seq.push(e),i.map[e.id]=e}function S_(i,e,t){let n=i.name,r=n.length;for(wc.lastIndex=0;;){let s=wc.exec(n),o=wc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Xf(t,c===void 0?new Yc(a,i,e):new jc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Zc(a),Xf(t,h)),t=h}}}var cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);S_(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var T_=37297,A_=0;function w_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function E_(i){let e=dt.getPrimaries(dt.workingColorSpace),t=dt.getPrimaries(i),n;switch(e===t?n="":e===Ca&&t===Ra?n="LinearDisplayP3ToLinearSRGB":e===Ra&&t===Ca&&(n="LinearSRGBToLinearDisplayP3"),i){case Xt:case xl:return[n,"LinearTransferOETF"];case xt:case Cu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+w_(i.getShaderSource(e),o)}else return r}function R_(i,e){let t=E_(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function C_(i,e){let t;switch(e){case Pm:t="Linear";break;case Lm:t="Reinhard";break;case Im:t="OptimizedCineon";break;case Dm:t="ACESFilmic";break;case Um:t="AgX";break;case Nm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function P_(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(os).join(`
`)}function L_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(os).join(`
`)}function I_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function os(i){return i!==""}function jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(i){return i.replace(N_,O_)}var U_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function O_(i,e){let t=nt[e];if(t===void 0){let n=U_.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Jc(t)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(F_,B_)}function B_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Kf(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function z_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Td?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Au?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function k_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case hs:e="ENVMAP_TYPE_CUBE";break;case ml:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hs&&(e="ENVMAP_MODE_REFRACTION"),e}function H_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ad:e="ENVMAP_BLENDING_MULTIPLY";break;case Rm:e="ENVMAP_BLENDING_MIX";break;case Cm:e="ENVMAP_BLENDING_ADD";break}return e}function G_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function W_(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=z_(t),c=k_(t),u=V_(t),h=H_(t),d=G_(t),f=t.isWebGL2?"":P_(t),g=L_(t),x=I_(s),p=r.createProgram(),m,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(os).join(`
`),m.length>0&&(m+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(os).join(`
`),y.length>0&&(y+=`
`)):(m=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),y=[f,Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Vi?C_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,R_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),o=Jc(o),o=jf(o,t),o=Zf(o,t),a=Jc(a),a=jf(a,t),a=Zf(a,t),o=Jf(o),a=Jf(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=_+m+o,S=_+y+a,A=qf(r,r.VERTEX_SHADER,b),R=qf(r,r.FRAGMENT_SHADER,S);r.attachShader(p,A),r.attachShader(p,R),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function C(F){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(p).trim(),D=r.getShaderInfoLog(A).trim(),N=r.getShaderInfoLog(R).trim(),I=!0,U=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,A,R);else{let z=Yf(r,A,"vertex"),k=Yf(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Program Info Log: `+G+`
`+z+`
`+k)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(D===""||N==="")&&(U=!1);U&&(F.diagnostics={runnable:I,programLog:G,vertexShader:{log:D,prefix:m},fragmentShader:{log:N,prefix:y}})}r.deleteShader(A),r.deleteShader(R),v=new cs(r,p),M=D_(r,p)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(p,T_)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=R,this}var X_=0,Kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $c(e),t.set(e,n)),n}},$c=class{constructor(e){this.id=X_++,this.code=e,this.usedTimes=0}};function q_(i,e,t,n,r,s,o){let a=new fo,l=new Kc,c=[],u=r.isWebGL2,h=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function p(v,M,B,F,G){let D=F.fog,N=G.geometry,I=v.isMeshStandardMaterial?F.environment:null,U=(v.isMeshStandardMaterial?t:e).get(v.envMap||I),z=U&&U.mapping===ml?U.image.height:null,k=g[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ee=q!==void 0?q.length:0,be=0;N.morphAttributes.position!==void 0&&(be=1),N.morphAttributes.normal!==void 0&&(be=2),N.morphAttributes.color!==void 0&&(be=3);let ne,W,se,_e;if(k){let Ne=ri[k];ne=Ne.vertexShader,W=Ne.fragmentShader}else ne=v.vertexShader,W=v.fragmentShader,l.update(v),se=l.getVertexShaderID(v),_e=l.getFragmentShaderID(v);let pe=i.getRenderTarget(),Te=G.isInstancedMesh===!0,Me=G.isBatchedMesh===!0,Ce=!!v.map,Ve=!!v.matcap,j=!!U,Se=!!v.aoMap,ue=!!v.lightMap,J=!!v.bumpMap,ie=!!v.normalMap,ve=!!v.displacementMap,me=!!v.emissiveMap,w=!!v.metalnessMap,T=!!v.roughnessMap,K=v.anisotropy>0,de=v.clearcoat>0,he=v.iridescence>0,ye=v.sheen>0,Ue=v.transmission>0,Ee=K&&!!v.anisotropyMap,Ie=de&&!!v.clearcoatMap,ze=de&&!!v.clearcoatNormalMap,qe=de&&!!v.clearcoatRoughnessMap,xe=he&&!!v.iridescenceMap,Je=he&&!!v.iridescenceThicknessMap,Ye=ye&&!!v.sheenColorMap,je=ye&&!!v.sheenRoughnessMap,ke=!!v.specularMap,E=!!v.specularColorMap,X=!!v.specularIntensityMap,Y=Ue&&!!v.transmissionMap,$=Ue&&!!v.thicknessMap,H=!!v.gradientMap,V=!!v.alphaMap,L=v.alphaTest>0,ae=!!v.alphaHash,Z=!!v.extensions,ge=!!N.attributes.uv1,re=!!N.attributes.uv2,ce=!!N.attributes.uv3,Ae=Vi;return v.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Ae=i.toneMapping),{isWebGL2:u,shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:ne,fragmentShader:W,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:_e,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Me,instancing:Te,instancingColor:Te&&G.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Xt,map:Ce,matcap:Ve,envMap:j,envMapMode:j&&U.mapping,envMapCubeUVHeight:z,aoMap:Se,lightMap:ue,bumpMap:J,normalMap:ie,displacementMap:d&&ve,emissiveMap:me,normalMapObjectSpace:ie&&v.normalMapType===Km,normalMapTangentSpace:ie&&v.normalMapType===Od,metalnessMap:w,roughnessMap:T,anisotropy:K,anisotropyMap:Ee,clearcoat:de,clearcoatMap:Ie,clearcoatNormalMap:ze,clearcoatRoughnessMap:qe,iridescence:he,iridescenceMap:xe,iridescenceThicknessMap:Je,sheen:ye,sheenColorMap:Ye,sheenRoughnessMap:je,specularMap:ke,specularColorMap:E,specularIntensityMap:X,transmission:Ue,transmissionMap:Y,thicknessMap:$,gradientMap:H,opaque:v.transparent===!1&&v.blending===as,alphaMap:V,alphaTest:L,alphaHash:ae,combine:v.combine,mapUv:Ce&&x(v.map.channel),aoMapUv:Se&&x(v.aoMap.channel),lightMapUv:ue&&x(v.lightMap.channel),bumpMapUv:J&&x(v.bumpMap.channel),normalMapUv:ie&&x(v.normalMap.channel),displacementMapUv:ve&&x(v.displacementMap.channel),emissiveMapUv:me&&x(v.emissiveMap.channel),metalnessMapUv:w&&x(v.metalnessMap.channel),roughnessMapUv:T&&x(v.roughnessMap.channel),anisotropyMapUv:Ee&&x(v.anisotropyMap.channel),clearcoatMapUv:Ie&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ze&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(v.sheenRoughnessMap.channel),specularMapUv:ke&&x(v.specularMap.channel),specularColorMapUv:E&&x(v.specularColorMap.channel),specularIntensityMapUv:X&&x(v.specularIntensityMap.channel),transmissionMapUv:Y&&x(v.transmissionMap.channel),thicknessMapUv:$&&x(v.thicknessMap.channel),alphaMapUv:V&&x(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ie||K),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:ge,vertexUv2s:re,vertexUv3s:ce,pointsUvs:G.isPoints===!0&&!!N.attributes.uv&&(Ce||V),fog:!!D,useFog:v.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:G.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===Et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Bt,flipSided:v.side===on,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Z&&v.extensions.derivatives===!0,extensionFragDepth:Z&&v.extensions.fragDepth===!0,extensionDrawBuffers:Z&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Z&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Z&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)M.push(B),M.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(y(M,v),_(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function y(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function _(v,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function b(v){let M=g[v.type],B;if(M){let F=ri[M];B=U0.clone(F.uniforms)}else B=v.uniforms;return B}function S(v,M){let B;for(let F=0,G=c.length;F<G;F++){let D=c[F];if(D.cacheKey===M){B=D,++B.usedTimes;break}}return B===void 0&&(B=new W_(i,M,v,s),c.push(B)),B}function A(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),v.destroy()}}function R(v){l.remove(v)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:b,acquireProgram:S,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:C}}function Y_(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function j_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $f(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,d,f,g,x,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function a(h,d,f,g,x,p){let m=o(h,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?r.push(m):t.push(m)}function l(h,d,f,g,x,p){let m=o(h,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||j_),n.length>1&&n.sort(d||$f),r.length>1&&r.sort(d||$f)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Z_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Qf,i.set(n,[o])):r>=s.length?(o=new Qf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function J_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ge};break;case"SpotLight":t={position:new O,direction:new O,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function K_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $_=0;function Q_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ev(i,e){let t=new J_,n=K_(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new O);let s=new O,o=new Xe,a=new Xe;function l(u,h){let d=0,f=0,g=0;for(let F=0;F<9;F++)r.probe[F].set(0,0,0);let x=0,p=0,m=0,y=0,_=0,b=0,S=0,A=0,R=0,C=0,v=0;u.sort(Q_);let M=h===!0?Math.PI:1;for(let F=0,G=u.length;F<G;F++){let D=u[F],N=D.color,I=D.intensity,U=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=N.r*I*M,f+=N.g*I*M,g+=N.b*I*M;else if(D.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(D.sh.coefficients[k],I);v++}else if(D.isDirectionalLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity*M),D.castShadow){let q=D.shadow,ee=n.get(D);ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,r.directionalShadow[x]=ee,r.directionalShadowMap[x]=z,r.directionalShadowMatrix[x]=D.shadow.matrix,b++}r.directional[x]=k,x++}else if(D.isSpotLight){let k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(N).multiplyScalar(I*M),k.distance=U,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,r.spot[m]=k;let q=D.shadow;if(D.map&&(r.spotLightMap[R]=D.map,R++,q.updateMatrices(D),D.castShadow&&C++),r.spotLightMatrix[m]=q.matrix,D.castShadow){let ee=n.get(D);ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,r.spotShadow[m]=ee,r.spotShadowMap[m]=z,A++}m++}else if(D.isRectAreaLight){let k=t.get(D);k.color.copy(N).multiplyScalar(I),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),r.rectArea[y]=k,y++}else if(D.isPointLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity*M),k.distance=D.distance,k.decay=D.decay,D.castShadow){let q=D.shadow,ee=n.get(D);ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,r.pointShadow[p]=ee,r.pointShadowMap[p]=z,r.pointShadowMatrix[p]=D.shadow.matrix,S++}r.point[p]=k,p++}else if(D.isHemisphereLight){let k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(I*M),k.groundColor.copy(D.groundColor).multiplyScalar(I*M),r.hemi[_]=k,_++}}y>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=f,r.ambient[2]=g;let B=r.hash;(B.directionalLength!==x||B.pointLength!==p||B.spotLength!==m||B.rectAreaLength!==y||B.hemiLength!==_||B.numDirectionalShadows!==b||B.numPointShadows!==S||B.numSpotShadows!==A||B.numSpotMaps!==R||B.numLightProbes!==v)&&(r.directional.length=x,r.spot.length=m,r.rectArea.length=y,r.point.length=p,r.hemi.length=_,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=S,r.pointShadowMap.length=S,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=S,r.spotLightMatrix.length=A+R-C,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=C,r.numLightProbes=v,B.directionalLength=x,B.pointLength=p,B.spotLength=m,B.rectAreaLength=y,B.hemiLength=_,B.numDirectionalShadows=b,B.numPointShadows=S,B.numSpotShadows=A,B.numSpotMaps=R,B.numLightProbes=v,r.version=$_++)}function c(u,h){let d=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let y=0,_=u.length;y<_;y++){let b=u[y];if(b.isDirectionalLight){let S=r.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(b.isSpotLight){let S=r.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let S=r.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),o.copy(b.matrixWorld),o.premultiply(m),a.extractRotation(o),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let S=r.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let S=r.hemi[p];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:r}}function ed(i,e){let t=new ev(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(h){n.push(h)}function a(h){r.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function tv(i,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),l;return a===void 0?(l=new ed(i,e),t.set(s,[l])):o>=a.length?(l=new ed(i,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:n,dispose:r}}var Qc=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eu=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iv=`uniform sampler2D shadow_pass;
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
}`;function rv(i,e,t){let n=new po,r=new De,s=new De,o=new Mt,a=new Qc({depthPacking:Jm}),l=new eu,c={},u=t.maxTextureSize,h={[oi]:on,[on]:oi,[Bt]:Bt},d=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:nv,fragmentShader:iv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Td;let m=this.type;this.render=function(A,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let v=i.getRenderTarget(),M=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ki),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=m!==bi&&this.type===bi,D=m===bi&&this.type!==bi;for(let N=0,I=A.length;N<I;N++){let U=A[N],z=U.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let k=z.getFrameExtents();if(r.multiply(k),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,z.mapSize.y=s.y)),z.map===null||G===!0||D===!0){let ee=this.type!==bi?{minFilter:Gt,magFilter:Gt}:{};z.map!==null&&z.map.dispose(),z.map=new Kn(r.x,r.y,ee),z.map.texture.name=U.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let q=z.getViewportCount();for(let ee=0;ee<q;ee++){let be=z.getViewport(ee);o.set(s.x*be.x,s.y*be.y,s.x*be.z,s.y*be.w),F.viewport(o),z.updateMatrices(U,ee),n=z.getFrustum(),b(R,C,z.camera,U,this.type)}z.isPointLightShadow!==!0&&this.type===bi&&y(z,C),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(v,M,B)};function y(A,R){let C=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Kn(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,C,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,C,f,x,null)}function _(A,R,C,v){let M=null,B=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(B!==void 0)M=B;else if(M=C.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let F=M.uuid,G=R.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let N=D[G];N===void 0&&(N=M.clone(),D[G]=N,R.addEventListener("dispose",S)),M=N}if(M.visible=R.visible,M.wireframe=R.wireframe,v===bi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=C}return M}function b(A,R,C,v,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===bi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let G=e.update(A),D=A.material;if(Array.isArray(D)){let N=G.groups;for(let I=0,U=N.length;I<U;I++){let z=N[I],k=D[z.materialIndex];if(k&&k.visible){let q=_(A,k,v,M);A.onBeforeShadow(i,A,R,C,G,q,z),i.renderBufferDirect(C,null,G,q,A,z),A.onAfterShadow(i,A,R,C,G,q,z)}}}else if(D.visible){let N=_(A,D,v,M);A.onBeforeShadow(i,A,R,C,G,N,null),i.renderBufferDirect(C,null,G,N,A,null),A.onAfterShadow(i,A,R,C,G,N,null)}}let F=A.children;for(let G=0,D=F.length;G<D;G++)b(F[G],R,C,v,M)}function S(A){A.target.removeEventListener("dispose",S);for(let C in c){let v=c[C],M=A.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}function sv(i,e,t){let n=t.isWebGL2;function r(){let L=!1,ae=new Mt,Z=null,ge=new Mt(0,0,0,0);return{setMask:function(re){Z!==re&&!L&&(i.colorMask(re,re,re,re),Z=re)},setLocked:function(re){L=re},setClear:function(re,ce,Ae,Pe,Ne){Ne===!0&&(re*=Pe,ce*=Pe,Ae*=Pe),ae.set(re,ce,Ae,Pe),ge.equals(ae)===!1&&(i.clearColor(re,ce,Ae,Pe),ge.copy(ae))},reset:function(){L=!1,Z=null,ge.set(-1,0,0,0)}}}function s(){let L=!1,ae=null,Z=null,ge=null;return{setTest:function(re){re?Me(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(re){ae!==re&&!L&&(i.depthMask(re),ae=re)},setFunc:function(re){if(Z!==re){switch(re){case Mm:i.depthFunc(i.NEVER);break;case bm:i.depthFunc(i.ALWAYS);break;case Sm:i.depthFunc(i.LESS);break;case Ta:i.depthFunc(i.LEQUAL);break;case Tm:i.depthFunc(i.EQUAL);break;case Am:i.depthFunc(i.GEQUAL);break;case wm:i.depthFunc(i.GREATER);break;case Em:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=re}},setLocked:function(re){L=re},setClear:function(re){ge!==re&&(i.clearDepth(re),ge=re)},reset:function(){L=!1,ae=null,Z=null,ge=null}}}function o(){let L=!1,ae=null,Z=null,ge=null,re=null,ce=null,Ae=null,Pe=null,Ne=null;return{setTest:function(Oe){L||(Oe?Me(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Oe){ae!==Oe&&!L&&(i.stencilMask(Oe),ae=Oe)},setFunc:function(Oe,Be,st){(Z!==Oe||ge!==Be||re!==st)&&(i.stencilFunc(Oe,Be,st),Z=Oe,ge=Be,re=st)},setOp:function(Oe,Be,st){(ce!==Oe||Ae!==Be||Pe!==st)&&(i.stencilOp(Oe,Be,st),ce=Oe,Ae=Be,Pe=st)},setLocked:function(Oe){L=Oe},setClear:function(Oe){Ne!==Oe&&(i.clearStencil(Oe),Ne=Oe)},reset:function(){L=!1,ae=null,Z=null,ge=null,re=null,ce=null,Ae=null,Pe=null,Ne=null}}}let a=new r,l=new s,c=new o,u=new WeakMap,h=new WeakMap,d={},f={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,b=null,S=null,A=null,R=null,C=null,v=new Ge(0,0,0),M=0,B=!1,F=null,G=null,D=null,N=null,I=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,k=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=k>=1):q.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=k>=2);let ee=null,be={},ne=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),se=new Mt().fromArray(ne),_e=new Mt().fromArray(W);function pe(L,ae,Z,ge){let re=new Uint8Array(4),ce=i.createTexture();i.bindTexture(L,ce),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<Z;Ae++)n&&(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)?i.texImage3D(ae,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(ae+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return ce}let Te={};Te[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Te[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Me(i.DEPTH_TEST),l.setFunc(Ta),me(!1),w(Fh),Me(i.CULL_FACE),ie(ki);function Me(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function Ce(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function Ve(L,ae){return f[L]!==ae?(i.bindFramebuffer(L,ae),f[L]=ae,n&&(L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae)),!0):!1}function j(L,ae){let Z=x,ge=!1;if(L)if(Z=g.get(ae),Z===void 0&&(Z=[],g.set(ae,Z)),L.isWebGLMultipleRenderTargets){let re=L.texture;if(Z.length!==re.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ae=re.length;ce<Ae;ce++)Z[ce]=i.COLOR_ATTACHMENT0+ce;Z.length=re.length,ge=!0}}else Z[0]!==i.COLOR_ATTACHMENT0&&(Z[0]=i.COLOR_ATTACHMENT0,ge=!0);else Z[0]!==i.BACK&&(Z[0]=i.BACK,ge=!0);ge&&(t.isWebGL2?i.drawBuffers(Z):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Z))}function Se(L){return p!==L?(i.useProgram(L),p=L,!0):!1}let ue={[ur]:i.FUNC_ADD,[om]:i.FUNC_SUBTRACT,[am]:i.FUNC_REVERSE_SUBTRACT};if(n)ue[kh]=i.MIN,ue[Vh]=i.MAX;else{let L=e.get("EXT_blend_minmax");L!==null&&(ue[kh]=L.MIN_EXT,ue[Vh]=L.MAX_EXT)}let J={[lm]:i.ZERO,[cm]:i.ONE,[um]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[gm]:i.SRC_ALPHA_SATURATE,[pm]:i.DST_COLOR,[fm]:i.DST_ALPHA,[hm]:i.ONE_MINUS_SRC_COLOR,[Fc]:i.ONE_MINUS_SRC_ALPHA,[mm]:i.ONE_MINUS_DST_COLOR,[dm]:i.ONE_MINUS_DST_ALPHA,[xm]:i.CONSTANT_COLOR,[_m]:i.ONE_MINUS_CONSTANT_COLOR,[vm]:i.CONSTANT_ALPHA,[ym]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(L,ae,Z,ge,re,ce,Ae,Pe,Ne,Oe){if(L===ki){m===!0&&(Ce(i.BLEND),m=!1);return}if(m===!1&&(Me(i.BLEND),m=!0),L!==sm){if(L!==y||Oe!==B){if((_!==ur||A!==ur)&&(i.blendEquation(i.FUNC_ADD),_=ur,A=ur),Oe)switch(L){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,S=null,R=null,C=null,v.set(0,0,0),M=0,y=L,B=Oe}return}re=re||ae,ce=ce||Z,Ae=Ae||ge,(ae!==_||re!==A)&&(i.blendEquationSeparate(ue[ae],ue[re]),_=ae,A=re),(Z!==b||ge!==S||ce!==R||Ae!==C)&&(i.blendFuncSeparate(J[Z],J[ge],J[ce],J[Ae]),b=Z,S=ge,R=ce,C=Ae),(Pe.equals(v)===!1||Ne!==M)&&(i.blendColor(Pe.r,Pe.g,Pe.b,Ne),v.copy(Pe),M=Ne),y=L,B=!1}function ve(L,ae){L.side===Bt?Ce(i.CULL_FACE):Me(i.CULL_FACE);let Z=L.side===on;ae&&(Z=!Z),me(Z),L.blending===as&&L.transparent===!1?ie(ki):ie(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),a.setMask(L.colorWrite);let ge=L.stencilWrite;c.setTest(ge),ge&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),K(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function w(L){L!==im?(Me(i.CULL_FACE),L!==G&&(L===Fh?i.cullFace(i.BACK):L===rm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),G=L}function T(L){L!==D&&(z&&i.lineWidth(L),D=L)}function K(L,ae,Z){L?(Me(i.POLYGON_OFFSET_FILL),(N!==ae||I!==Z)&&(i.polygonOffset(ae,Z),N=ae,I=Z)):Ce(i.POLYGON_OFFSET_FILL)}function de(L){L?Me(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function he(L){L===void 0&&(L=i.TEXTURE0+U-1),ee!==L&&(i.activeTexture(L),ee=L)}function ye(L,ae,Z){Z===void 0&&(ee===null?Z=i.TEXTURE0+U-1:Z=ee);let ge=be[Z];ge===void 0&&(ge={type:void 0,texture:void 0},be[Z]=ge),(ge.type!==L||ge.texture!==ae)&&(ee!==Z&&(i.activeTexture(Z),ee=Z),i.bindTexture(L,ae||Te[L]),ge.type=L,ge.texture=ae)}function Ue(){let L=be[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ze(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qe(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Je(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ye(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function je(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ke(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function E(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(L){se.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),se.copy(L))}function Y(L){_e.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),_e.copy(L))}function $(L,ae){let Z=h.get(ae);Z===void 0&&(Z=new WeakMap,h.set(ae,Z));let ge=Z.get(L);ge===void 0&&(ge=i.getUniformBlockIndex(ae,L.name),Z.set(L,ge))}function H(L,ae){let ge=h.get(ae).get(L);u.get(ae)!==ge&&(i.uniformBlockBinding(ae,ge,L.__bindingPointIndex),u.set(ae,ge))}function V(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ee=null,be={},f={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,b=null,S=null,A=null,R=null,C=null,v=new Ge(0,0,0),M=0,B=!1,F=null,G=null,D=null,N=null,I=null,se.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Me,disable:Ce,bindFramebuffer:Ve,drawBuffers:j,useProgram:Se,setBlending:ie,setMaterial:ve,setFlipSided:me,setCullFace:w,setLineWidth:T,setPolygonOffset:K,setScissorTest:de,activeTexture:he,bindTexture:ye,unbindTexture:Ue,compressedTexImage2D:Ee,compressedTexImage3D:Ie,texImage2D:ke,texImage3D:E,updateUBOMapping:$,uniformBlockBinding:H,texStorage2D:Ye,texStorage3D:je,texSubImage2D:ze,texSubImage3D:qe,compressedTexSubImage2D:xe,compressedTexSubImage3D:Je,scissor:X,viewport:Y,reset:V}}function ov(i,e,t,n,r,s,o){let a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,T){return f?new OffscreenCanvas(w,T):ho("canvas")}function x(w,T,K,de){let he=1;if((w.width>de||w.height>de)&&(he=de/Math.max(w.width,w.height)),he<1||T===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let ye=T?La:Math.floor,Ue=ye(he*w.width),Ee=ye(he*w.height);h===void 0&&(h=g(Ue,Ee));let Ie=K?g(Ue,Ee):h;return Ie.width=Ue,Ie.height=Ee,Ie.getContext("2d").drawImage(w,0,0,Ue,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+Ue+"x"+Ee+")."),Ie}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function p(w){return Hc(w.width)&&Hc(w.height)}function m(w){return a?!1:w.wrapS!==hn||w.wrapT!==hn||w.minFilter!==Gt&&w.minFilter!==$t}function y(w,T){return w.generateMipmaps&&T&&w.minFilter!==Gt&&w.minFilter!==$t}function _(w){i.generateMipmap(w)}function b(w,T,K,de,he=!1){if(a===!1)return T;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ye=T;if(T===i.RED&&(K===i.FLOAT&&(ye=i.R32F),K===i.HALF_FLOAT&&(ye=i.R16F),K===i.UNSIGNED_BYTE&&(ye=i.R8)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ye=i.R8UI),K===i.UNSIGNED_SHORT&&(ye=i.R16UI),K===i.UNSIGNED_INT&&(ye=i.R32UI),K===i.BYTE&&(ye=i.R8I),K===i.SHORT&&(ye=i.R16I),K===i.INT&&(ye=i.R32I)),T===i.RG&&(K===i.FLOAT&&(ye=i.RG32F),K===i.HALF_FLOAT&&(ye=i.RG16F),K===i.UNSIGNED_BYTE&&(ye=i.RG8)),T===i.RGBA){let Ue=he?Ea:dt.getTransfer(de);K===i.FLOAT&&(ye=i.RGBA32F),K===i.HALF_FLOAT&&(ye=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ye=Ue===Et?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ye=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ye=i.RGB5_A1)}return(ye===i.R16F||ye===i.R32F||ye===i.RG16F||ye===i.RG32F||ye===i.RGBA16F||ye===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ye}function S(w,T,K){return y(w,K)===!0||w.isFramebufferTexture&&w.minFilter!==Gt&&w.minFilter!==$t?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.length:1}function A(w){return w===Gt||w===Aa||w===no?i.NEAREST:i.LINEAR}function R(w){let T=w.target;T.removeEventListener("dispose",R),v(T),T.isVideoTexture&&u.delete(T)}function C(w){let T=w.target;T.removeEventListener("dispose",C),B(T)}function v(w){let T=n.get(w);if(T.__webglInit===void 0)return;let K=w.source,de=d.get(K);if(de){let he=de[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&M(w),Object.keys(de).length===0&&d.delete(K)}n.remove(w)}function M(w){let T=n.get(w);i.deleteTexture(T.__webglTexture);let K=w.source,de=d.get(K);delete de[T.__cacheKey],o.memory.textures--}function B(w){let T=w.texture,K=n.get(w),de=n.get(T);if(de.__webglTexture!==void 0&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(K.__webglFramebuffer[he]))for(let ye=0;ye<K.__webglFramebuffer[he].length;ye++)i.deleteFramebuffer(K.__webglFramebuffer[he][ye]);else i.deleteFramebuffer(K.__webglFramebuffer[he]);K.__webglDepthbuffer&&i.deleteRenderbuffer(K.__webglDepthbuffer[he])}else{if(Array.isArray(K.__webglFramebuffer))for(let he=0;he<K.__webglFramebuffer.length;he++)i.deleteFramebuffer(K.__webglFramebuffer[he]);else i.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&i.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&i.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let he=0;he<K.__webglColorRenderbuffer.length;he++)K.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(K.__webglColorRenderbuffer[he]);K.__webglDepthRenderbuffer&&i.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let he=0,ye=T.length;he<ye;he++){let Ue=n.get(T[he]);Ue.__webglTexture&&(i.deleteTexture(Ue.__webglTexture),o.memory.textures--),n.remove(T[he])}n.remove(T),n.remove(w)}let F=0;function G(){F=0}function D(){let w=F;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),F+=1,w}function N(w){let T=[];return T.push(w.wrapS),T.push(w.wrapT),T.push(w.wrapR||0),T.push(w.magFilter),T.push(w.minFilter),T.push(w.anisotropy),T.push(w.internalFormat),T.push(w.format),T.push(w.type),T.push(w.generateMipmaps),T.push(w.premultiplyAlpha),T.push(w.flipY),T.push(w.unpackAlignment),T.push(w.colorSpace),T.join()}function I(w,T){let K=n.get(w);if(w.isVideoTexture&&ve(w),w.isRenderTargetTexture===!1&&w.version>0&&K.__version!==w.version){let de=w.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(K,w,T);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function U(w,T){let K=n.get(w);if(w.version>0&&K.__version!==w.version){se(K,w,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function z(w,T){let K=n.get(w);if(w.version>0&&K.__version!==w.version){se(K,w,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function k(w,T){let K=n.get(w);if(w.version>0&&K.__version!==w.version){_e(K,w,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let q={[Jn]:i.REPEAT,[hn]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},ee={[Gt]:i.NEAREST,[Aa]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[wu]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},be={[$m]:i.NEVER,[r0]:i.ALWAYS,[Qm]:i.LESS,[Fd]:i.LEQUAL,[e0]:i.EQUAL,[i0]:i.GEQUAL,[t0]:i.GREATER,[n0]:i.NOTEQUAL};function ne(w,T,K){if(K?(i.texParameteri(w,i.TEXTURE_WRAP_S,q[T.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,q[T.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,q[T.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ee[T.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ee[T.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(T.wrapS!==hn||T.wrapT!==hn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,A(T.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,A(T.minFilter)),T.minFilter!==Gt&&T.minFilter!==$t&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let de=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===Gt||T.minFilter!==no&&T.minFilter!==ai||T.type===Si&&e.has("OES_texture_float_linear")===!1||a===!1&&T.type===uo&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||n.get(T).__currentAnisotropy)&&(i.texParameterf(w,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy)}}function W(w,T){let K=!1;w.__webglInit===void 0&&(w.__webglInit=!0,T.addEventListener("dispose",R));let de=T.source,he=d.get(de);he===void 0&&(he={},d.set(de,he));let ye=N(T);if(ye!==w.__cacheKey){he[ye]===void 0&&(he[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),he[ye].usedTimes++;let Ue=he[w.__cacheKey];Ue!==void 0&&(he[w.__cacheKey].usedTimes--,Ue.usedTimes===0&&M(T)),w.__cacheKey=ye,w.__webglTexture=he[ye].texture}return K}function se(w,T,K){let de=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=i.TEXTURE_3D);let he=W(w,T),ye=T.source;t.bindTexture(de,w.__webglTexture,i.TEXTURE0+K);let Ue=n.get(ye);if(ye.version!==Ue.__version||he===!0){t.activeTexture(i.TEXTURE0+K);let Ee=dt.getPrimaries(dt.workingColorSpace),Ie=T.colorSpace===Nn?null:dt.getPrimaries(T.colorSpace),ze=T.colorSpace===Nn||Ee===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let qe=m(T)&&p(T.image)===!1,xe=x(T.image,qe,!1,r.maxTextureSize);xe=me(T,xe);let Je=p(xe)||a,Ye=s.convert(T.format,T.colorSpace),je=s.convert(T.type),ke=b(T.internalFormat,Ye,je,T.colorSpace,T.isVideoTexture);ne(de,T,Je);let E,X=T.mipmaps,Y=a&&T.isVideoTexture!==!0&&ke!==Dd,$=Ue.__version===void 0||he===!0,H=S(T,xe,Je);if(T.isDepthTexture)ke=i.DEPTH_COMPONENT,a?T.type===Si?ke=i.DEPTH_COMPONENT32F:T.type===Bi?ke=i.DEPTH_COMPONENT24:T.type===dr?ke=i.DEPTH24_STENCIL8:ke=i.DEPTH_COMPONENT16:T.type===Si&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===pr&&ke===i.DEPTH_COMPONENT&&T.type!==Eu&&T.type!==Bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Bi,je=s.convert(T.type)),T.format===fs&&ke===i.DEPTH_COMPONENT&&(ke=i.DEPTH_STENCIL,T.type!==dr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=dr,je=s.convert(T.type))),$&&(Y?t.texStorage2D(i.TEXTURE_2D,1,ke,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,ke,xe.width,xe.height,0,Ye,je,null));else if(T.isDataTexture)if(X.length>0&&Je){Y&&$&&t.texStorage2D(i.TEXTURE_2D,H,ke,X[0].width,X[0].height);for(let V=0,L=X.length;V<L;V++)E=X[V],Y?t.texSubImage2D(i.TEXTURE_2D,V,0,0,E.width,E.height,Ye,je,E.data):t.texImage2D(i.TEXTURE_2D,V,ke,E.width,E.height,0,Ye,je,E.data);T.generateMipmaps=!1}else Y?($&&t.texStorage2D(i.TEXTURE_2D,H,ke,xe.width,xe.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe.width,xe.height,Ye,je,xe.data)):t.texImage2D(i.TEXTURE_2D,0,ke,xe.width,xe.height,0,Ye,je,xe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Y&&$&&t.texStorage3D(i.TEXTURE_2D_ARRAY,H,ke,X[0].width,X[0].height,xe.depth);for(let V=0,L=X.length;V<L;V++)E=X[V],T.format!==pn?Ye!==null?Y?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,E.width,E.height,xe.depth,Ye,E.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,ke,E.width,E.height,xe.depth,0,E.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,E.width,E.height,xe.depth,Ye,je,E.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,ke,E.width,E.height,xe.depth,0,Ye,je,E.data)}else{Y&&$&&t.texStorage2D(i.TEXTURE_2D,H,ke,X[0].width,X[0].height);for(let V=0,L=X.length;V<L;V++)E=X[V],T.format!==pn?Ye!==null?Y?t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,E.width,E.height,Ye,E.data):t.compressedTexImage2D(i.TEXTURE_2D,V,ke,E.width,E.height,0,E.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?t.texSubImage2D(i.TEXTURE_2D,V,0,0,E.width,E.height,Ye,je,E.data):t.texImage2D(i.TEXTURE_2D,V,ke,E.width,E.height,0,Ye,je,E.data)}else if(T.isDataArrayTexture)Y?($&&t.texStorage3D(i.TEXTURE_2D_ARRAY,H,ke,xe.width,xe.height,xe.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ye,je,xe.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,xe.width,xe.height,xe.depth,0,Ye,je,xe.data);else if(T.isData3DTexture)Y?($&&t.texStorage3D(i.TEXTURE_3D,H,ke,xe.width,xe.height,xe.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ye,je,xe.data)):t.texImage3D(i.TEXTURE_3D,0,ke,xe.width,xe.height,xe.depth,0,Ye,je,xe.data);else if(T.isFramebufferTexture){if($)if(Y)t.texStorage2D(i.TEXTURE_2D,H,ke,xe.width,xe.height);else{let V=xe.width,L=xe.height;for(let ae=0;ae<H;ae++)t.texImage2D(i.TEXTURE_2D,ae,ke,V,L,0,Ye,je,null),V>>=1,L>>=1}}else if(X.length>0&&Je){Y&&$&&t.texStorage2D(i.TEXTURE_2D,H,ke,X[0].width,X[0].height);for(let V=0,L=X.length;V<L;V++)E=X[V],Y?t.texSubImage2D(i.TEXTURE_2D,V,0,0,Ye,je,E):t.texImage2D(i.TEXTURE_2D,V,ke,Ye,je,E);T.generateMipmaps=!1}else Y?($&&t.texStorage2D(i.TEXTURE_2D,H,ke,xe.width,xe.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ye,je,xe)):t.texImage2D(i.TEXTURE_2D,0,ke,Ye,je,xe);y(T,Je)&&_(de),Ue.__version=ye.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function _e(w,T,K){if(T.image.length!==6)return;let de=W(w,T),he=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+K);let ye=n.get(he);if(he.version!==ye.__version||de===!0){t.activeTexture(i.TEXTURE0+K);let Ue=dt.getPrimaries(dt.workingColorSpace),Ee=T.colorSpace===Nn?null:dt.getPrimaries(T.colorSpace),Ie=T.colorSpace===Nn||Ue===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ze=T.isCompressedTexture||T.image[0].isCompressedTexture,qe=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let V=0;V<6;V++)!ze&&!qe?xe[V]=x(T.image[V],!1,!0,r.maxCubemapSize):xe[V]=qe?T.image[V].image:T.image[V],xe[V]=me(T,xe[V]);let Je=xe[0],Ye=p(Je)||a,je=s.convert(T.format,T.colorSpace),ke=s.convert(T.type),E=b(T.internalFormat,je,ke,T.colorSpace),X=a&&T.isVideoTexture!==!0,Y=ye.__version===void 0||de===!0,$=S(T,Je,Ye);ne(i.TEXTURE_CUBE_MAP,T,Ye);let H;if(ze){X&&Y&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$,E,Je.width,Je.height);for(let V=0;V<6;V++){H=xe[V].mipmaps;for(let L=0;L<H.length;L++){let ae=H[L];T.format!==pn?je!==null?X?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,L,0,0,ae.width,ae.height,je,ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,L,E,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,L,0,0,ae.width,ae.height,je,ke,ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,L,E,ae.width,ae.height,0,je,ke,ae.data)}}}else{H=T.mipmaps,X&&Y&&(H.length>0&&$++,t.texStorage2D(i.TEXTURE_CUBE_MAP,$,E,xe[0].width,xe[0].height));for(let V=0;V<6;V++)if(qe){X?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,xe[V].width,xe[V].height,je,ke,xe[V].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,E,xe[V].width,xe[V].height,0,je,ke,xe[V].data);for(let L=0;L<H.length;L++){let Z=H[L].image[V].image;X?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,L+1,0,0,Z.width,Z.height,je,ke,Z.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,L+1,E,Z.width,Z.height,0,je,ke,Z.data)}}else{X?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,je,ke,xe[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,E,je,ke,xe[V]);for(let L=0;L<H.length;L++){let ae=H[L];X?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,L+1,0,0,je,ke,ae.image[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,L+1,E,je,ke,ae.image[V])}}}y(T,Ye)&&_(i.TEXTURE_CUBE_MAP),ye.__version=he.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function pe(w,T,K,de,he,ye){let Ue=s.convert(K.format,K.colorSpace),Ee=s.convert(K.type),Ie=b(K.internalFormat,Ue,Ee,K.colorSpace);if(!n.get(T).__hasExternalTextures){let qe=Math.max(1,T.width>>ye),xe=Math.max(1,T.height>>ye);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,ye,Ie,qe,xe,T.depth,0,Ue,Ee,null):t.texImage2D(he,ye,Ie,qe,xe,0,Ue,Ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ie(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,he,n.get(K).__webglTexture,0,J(T)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,he,n.get(K).__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(w,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,w),T.depthBuffer&&!T.stencilBuffer){let de=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(K||ie(T)){let he=T.depthTexture;he&&he.isDepthTexture&&(he.type===Si?de=i.DEPTH_COMPONENT32F:he.type===Bi&&(de=i.DEPTH_COMPONENT24));let ye=J(T);ie(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,de,T.width,T.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,de,T.width,T.height)}else i.renderbufferStorage(i.RENDERBUFFER,de,T.width,T.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(T.depthBuffer&&T.stencilBuffer){let de=J(T);K&&ie(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,i.DEPTH24_STENCIL8,T.width,T.height):ie(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,i.DEPTH24_STENCIL8,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{let de=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let he=0;he<de.length;he++){let ye=de[he],Ue=s.convert(ye.format,ye.colorSpace),Ee=s.convert(ye.type),Ie=b(ye.internalFormat,Ue,Ee,ye.colorSpace),ze=J(T);K&&ie(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Ie,T.width,T.height):ie(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,Ie,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(w,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),I(T.depthTexture,0);let de=n.get(T.depthTexture).__webglTexture,he=J(T);if(T.depthTexture.format===pr)ie(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(T.depthTexture.format===fs)ie(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Ce(w){let T=n.get(w),K=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Me(T.__webglFramebuffer,w)}else if(K){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]=i.createRenderbuffer(),Te(T.__webglDepthbuffer[de],w,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=i.createRenderbuffer(),Te(T.__webglDepthbuffer,w,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(w,T,K){let de=n.get(w);T!==void 0&&pe(de.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ce(w)}function j(w){let T=w.texture,K=n.get(w),de=n.get(T);w.addEventListener("dispose",C),w.isWebGLMultipleRenderTargets!==!0&&(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=T.version,o.memory.textures++);let he=w.isWebGLCubeRenderTarget===!0,ye=w.isWebGLMultipleRenderTargets===!0,Ue=p(w)||a;if(he){K.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(a&&T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[Ee]=[];for(let Ie=0;Ie<T.mipmaps.length;Ie++)K.__webglFramebuffer[Ee][Ie]=i.createFramebuffer()}else K.__webglFramebuffer[Ee]=i.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ee=0;Ee<T.mipmaps.length;Ee++)K.__webglFramebuffer[Ee]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ye)if(r.drawBuffers){let Ee=w.texture;for(let Ie=0,ze=Ee.length;Ie<ze;Ie++){let qe=n.get(Ee[Ie]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&w.samples>0&&ie(w)===!1){let Ee=ye?T:[T];K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ie=0;Ie<Ee.length;Ie++){let ze=Ee[Ie];K.__webglColorRenderbuffer[Ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Ie]);let qe=s.convert(ze.format,ze.colorSpace),xe=s.convert(ze.type),Je=b(ze.internalFormat,qe,xe,ze.colorSpace,w.isXRRenderTarget===!0),Ye=J(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Je,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,K.__webglColorRenderbuffer[Ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(K.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),ne(i.TEXTURE_CUBE_MAP,T,Ue);for(let Ee=0;Ee<6;Ee++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)pe(K.__webglFramebuffer[Ee][Ie],w,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie);else pe(K.__webglFramebuffer[Ee],w,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);y(T,Ue)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){let Ee=w.texture;for(let Ie=0,ze=Ee.length;Ie<ze;Ie++){let qe=Ee[Ie],xe=n.get(qe);t.bindTexture(i.TEXTURE_2D,xe.__webglTexture),ne(i.TEXTURE_2D,qe,Ue),pe(K.__webglFramebuffer,w,qe,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,0),y(qe,Ue)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let Ee=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(a?Ee=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ee,de.__webglTexture),ne(Ee,T,Ue),a&&T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)pe(K.__webglFramebuffer[Ie],w,T,i.COLOR_ATTACHMENT0,Ee,Ie);else pe(K.__webglFramebuffer,w,T,i.COLOR_ATTACHMENT0,Ee,0);y(T,Ue)&&_(Ee),t.unbindTexture()}w.depthBuffer&&Ce(w)}function Se(w){let T=p(w)||a,K=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let de=0,he=K.length;de<he;de++){let ye=K[de];if(y(ye,T)){let Ue=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ee=n.get(ye).__webglTexture;t.bindTexture(Ue,Ee),_(Ue),t.unbindTexture()}}}function ue(w){if(a&&w.samples>0&&ie(w)===!1){let T=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],K=w.width,de=w.height,he=i.COLOR_BUFFER_BIT,ye=[],Ue=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(w),Ie=w.isWebGLMultipleRenderTargets===!0;if(Ie)for(let ze=0;ze<T.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ze=0;ze<T.length;ze++){ye.push(i.COLOR_ATTACHMENT0+ze),w.depthBuffer&&ye.push(Ue);let qe=Ee.__ignoreDepthValues!==void 0?Ee.__ignoreDepthValues:!1;if(qe===!1&&(w.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),Ie&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ze]),qe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ue]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ue])),Ie){let xe=n.get(T[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,K,de,0,0,K,de,he,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ie)for(let ze=0;ze<T.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ze]);let qe=n.get(T[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}}function J(w){return Math.min(r.maxSamples,w.samples)}function ie(w){let T=n.get(w);return a&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ve(w){let T=o.render.frame;u.get(w)!==T&&(u.set(w,T),w.update())}function me(w,T){let K=w.colorSpace,de=w.format,he=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Vc||K!==Xt&&K!==Nn&&(dt.getTransfer(K)===Et?a===!1?e.has("EXT_sRGB")===!0&&de===pn?(w.format=Vc,w.minFilter=$t,w.generateMipmaps=!1):T=Ia.sRGBToLinear(T):(de!==pn||he!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}this.allocateTextureUnit=D,this.resetTextureUnits=G,this.setTexture2D=I,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=k,this.rebindTextures=Ve,this.setupRenderTarget=j,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ie}function av(i,e,t){let n=t.isWebGL2;function r(s,o=Nn){let a,l=dt.getTransfer(o);if(s===Hi)return i.UNSIGNED_BYTE;if(s===Rd)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Cd)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Fm)return i.BYTE;if(s===Bm)return i.SHORT;if(s===Eu)return i.UNSIGNED_SHORT;if(s===Ed)return i.INT;if(s===Bi)return i.UNSIGNED_INT;if(s===Si)return i.FLOAT;if(s===uo)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===zm)return i.ALPHA;if(s===pn)return i.RGBA;if(s===km)return i.LUMINANCE;if(s===Vm)return i.LUMINANCE_ALPHA;if(s===pr)return i.DEPTH_COMPONENT;if(s===fs)return i.DEPTH_STENCIL;if(s===Vc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Hm)return i.RED;if(s===Pd)return i.RED_INTEGER;if(s===Gm)return i.RG;if(s===Ld)return i.RG_INTEGER;if(s===Id)return i.RGBA_INTEGER;if(s===Ql||s===ec||s===tc||s===nc)if(l===Et)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Ql)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Ql)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ec)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===tc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===nc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Gh||s===Wh||s===Xh||s===qh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Gh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Wh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Xh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===qh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Dd)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Yh||s===jh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Yh)return l===Et?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===jh)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Zh||s===Jh||s===Kh||s===$h||s===Qh||s===ef||s===tf||s===nf||s===rf||s===sf||s===of||s===af||s===lf||s===cf)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Zh)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Jh)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Kh)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===$h)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Qh)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ef)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===tf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===nf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===rf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===sf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===of)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===af)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===lf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===cf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ic||s===uf||s===hf)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===ic)return l===Et?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===uf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===hf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Wm||s===ff||s===df||s===pf)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===ic)return a.COMPRESSED_RED_RGTC1_EXT;if(s===ff)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===df)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===pf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===dr?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}var tu=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},pt=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lv={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nu=class extends Ai{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=t.getContextAttributes(),p=null,m=null,y=[],_=[],b=new De,S=null,A=new Ft;A.layers.enable(1),A.viewport=new Mt;let R=new Ft;R.layers.enable(2),R.viewport=new Mt;let C=[A,R],v=new tu;v.layers.enable(1),v.layers.enable(2);let M=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let W=y[ne];return W===void 0&&(W=new oo,y[ne]=W),W.getTargetRaySpace()},this.getControllerGrip=function(ne){let W=y[ne];return W===void 0&&(W=new oo,y[ne]=W),W.getGripSpace()},this.getHand=function(ne){let W=y[ne];return W===void 0&&(W=new oo,y[ne]=W),W.getHandSpace()};function F(ne){let W=_.indexOf(ne.inputSource);if(W===-1)return;let se=y[W];se!==void 0&&(se.update(ne.inputSource,ne.frame,c||o),se.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",D);for(let ne=0;ne<y.length;ne++){let W=_[ne];W!==null&&(_[ne]=null,y[ne].disconnect(W))}M=null,B=null,e.setRenderTarget(p),f=null,d=null,h=null,r=null,m=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",G),r.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let W={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,W),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new Kn(f.framebufferWidth,f.framebufferHeight,{format:pn,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let W=null,se=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=x.stencil?fs:pr,se=x.stencil?dr:Bi);let pe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new Kn(d.textureWidth,d.textureHeight,{format:pn,type:Hi,depthTexture:new ka(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Te=e.properties.get(m);Te.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),be.setContext(r),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function D(ne){for(let W=0;W<ne.removed.length;W++){let se=ne.removed[W],_e=_.indexOf(se);_e>=0&&(_[_e]=null,y[_e].disconnect(se))}for(let W=0;W<ne.added.length;W++){let se=ne.added[W],_e=_.indexOf(se);if(_e===-1){for(let Te=0;Te<y.length;Te++)if(Te>=_.length){_.push(se),_e=Te;break}else if(_[Te]===null){_[Te]=se,_e=Te;break}if(_e===-1)break}let pe=y[_e];pe&&pe.connect(se)}}let N=new O,I=new O;function U(ne,W,se){N.setFromMatrixPosition(W.matrixWorld),I.setFromMatrixPosition(se.matrixWorld);let _e=N.distanceTo(I),pe=W.projectionMatrix.elements,Te=se.projectionMatrix.elements,Me=pe[14]/(pe[10]-1),Ce=pe[14]/(pe[10]+1),Ve=(pe[9]+1)/pe[5],j=(pe[9]-1)/pe[5],Se=(pe[8]-1)/pe[0],ue=(Te[8]+1)/Te[0],J=Me*Se,ie=Me*ue,ve=_e/(-Se+ue),me=ve*-Se;W.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(me),ne.translateZ(ve),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert();let w=Me+ve,T=Ce+ve,K=J-me,de=ie+(_e-me),he=Ve*Ce/T*w,ye=j*Ce/T*w;ne.projectionMatrix.makePerspective(K,de,he,ye,w,T),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}function z(ne,W){W===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(W.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;v.near=R.near=A.near=ne.near,v.far=R.far=A.far=ne.far,(M!==v.near||B!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),M=v.near,B=v.far);let W=ne.parent,se=v.cameras;z(v,W);for(let _e=0;_e<se.length;_e++)z(se[_e],W);se.length===2?U(v,A,R):v.projectionMatrix.copy(A.projectionMatrix),k(ne,v,W)};function k(ne,W,se){se===null?ne.matrix.copy(W.matrixWorld):(ne.matrix.copy(se.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(W.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(W.projectionMatrix),ne.projectionMatrixInverse.copy(W.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=ps*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)};let q=null;function ee(ne,W){if(u=W.getViewerPose(c||o),g=W,u!==null){let se=u.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let _e=!1;se.length!==v.cameras.length&&(v.cameras.length=0,_e=!0);for(let pe=0;pe<se.length;pe++){let Te=se[pe],Me=null;if(f!==null)Me=f.getViewport(Te);else{let Ve=h.getViewSubImage(d,Te);Me=Ve.viewport,pe===0&&(e.setRenderTargetTextures(m,Ve.colorTexture,d.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(m))}let Ce=C[pe];Ce===void 0&&(Ce=new Ft,Ce.layers.enable(pe),Ce.viewport=new Mt,C[pe]=Ce),Ce.matrix.fromArray(Te.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Te.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Me.x,Me.y,Me.width,Me.height),pe===0&&(v.matrix.copy(Ce.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),_e===!0&&v.cameras.push(Ce)}}for(let se=0;se<y.length;se++){let _e=_[se],pe=y[se];_e!==null&&pe!==void 0&&pe.update(_e,W,c||o)}q&&q(ne,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let be=new Hd;be.setAnimationLoop(ee),this.setAnimationLoop=function(ne){q=ne},this.dispose=function(){}}};function cv(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Vd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===on&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===on&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function uv(i,e,t,n){let r={},s={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){let b=_.program;n.uniformBlockBinding(y,b)}function c(y,_){let b=r[y.id];b===void 0&&(g(y),b=u(y),r[y.id]=b,y.addEventListener("dispose",p));let S=_.program;n.updateUBOMapping(y,S);let A=e.render.frame;s[y.id]!==A&&(d(y),s[y.id]=A)}function u(y){let _=h();y.__bindingPointIndex=_;let b=i.createBuffer(),S=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=r[y.id],b=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,R=b.length;A<R;A++){let C=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,M=C.length;v<M;v++){let B=C[v];if(f(B,A,v,S)===!0){let F=B.__offset,G=Array.isArray(B.value)?B.value:[B.value],D=0;for(let N=0;N<G.length;N++){let I=G[N],U=x(I);typeof I=="number"||typeof I=="boolean"?(B.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,F+D,B.__data)):I.isMatrix3?(B.__data[0]=I.elements[0],B.__data[1]=I.elements[1],B.__data[2]=I.elements[2],B.__data[3]=0,B.__data[4]=I.elements[3],B.__data[5]=I.elements[4],B.__data[6]=I.elements[5],B.__data[7]=0,B.__data[8]=I.elements[6],B.__data[9]=I.elements[7],B.__data[10]=I.elements[8],B.__data[11]=0):(I.toArray(B.__data,D),D+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,b,S){let A=y.value,R=_+"_"+b;if(S[R]===void 0)return typeof A=="number"||typeof A=="boolean"?S[R]=A:S[R]=A.clone(),!0;{let C=S[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return S[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(y){let _=y.uniforms,b=0,S=16;for(let R=0,C=_.length;R<C;R++){let v=Array.isArray(_[R])?_[R]:[_[R]];for(let M=0,B=v.length;M<B;M++){let F=v[M],G=Array.isArray(F.value)?F.value:[F.value];for(let D=0,N=G.length;D<N;D++){let I=G[D],U=x(I),z=b%S;z!==0&&S-z<U.boundary&&(b+=S-z),F.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=U.storage}}}let A=b%S;return A>0&&(b+=S-A),y.__size=b,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){let _=y.target;_.removeEventListener("dispose",p);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function m(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var mo=class{constructor(e={}){let{canvas:t=v0(),context:n=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this._useLegacyLights=!1,this.toneMapping=Vi,this.toneMappingExposure=1;let _=this,b=!1,S=0,A=0,R=null,C=-1,v=null,M=new Mt,B=new Mt,F=null,G=new Ge(0),D=0,N=t.width,I=t.height,U=1,z=null,k=null,q=new Mt(0,0,N,I),ee=new Mt(0,0,N,I),be=!1,ne=new po,W=!1,se=!1,_e=null,pe=new Xe,Te=new De,Me=new O,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ve(){return R===null?U:1}let j=n;function Se(P,Q){for(let oe=0;oe<P.length;oe++){let fe=P[oe],le=t.getContext(fe,Q);if(le!==null)return le}return null}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",V,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",ae,!1),j===null){let Q=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&Q.shift(),j=Se(Q,P),j===null)throw Se(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&j instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),j.getShaderPrecisionFormat===void 0&&(j.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ue,J,ie,ve,me,w,T,K,de,he,ye,Ue,Ee,Ie,ze,qe,xe,Je,Ye,je,ke,E,X,Y;function $(){ue=new C1(j),J=new S1(j,ue,e),ue.init(J),E=new av(j,ue,J),ie=new sv(j,ue,J),ve=new I1(j),me=new Y_,w=new ov(j,ue,ie,me,J,E,ve),T=new A1(_),K=new R1(_),de=new k0(j,J),X=new M1(j,ue,de,J),he=new P1(j,de,ve,X),ye=new O1(j,he,de,ve),Ye=new U1(j,J,w),qe=new T1(me),Ue=new q_(_,T,K,ue,J,X,qe),Ee=new cv(_,me),Ie=new Z_,ze=new tv(ue,J),Je=new y1(_,T,K,ie,ye,d,l),xe=new rv(_,ye,J),Y=new uv(j,ve,J,ie),je=new b1(j,ue,ve,J),ke=new L1(j,ue,ve,J),ve.programs=Ue.programs,_.capabilities=J,_.extensions=ue,_.properties=me,_.renderLists=Ie,_.shadowMap=xe,_.state=ie,_.info=ve}$();let H=new nu(_,j);this.xr=H,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let P=ue.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ue.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(P){P!==void 0&&(U=P,this.setSize(N,I,!1))},this.getSize=function(P){return P.set(N,I)},this.setSize=function(P,Q,oe=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,I=Q,t.width=Math.floor(P*U),t.height=Math.floor(Q*U),oe===!0&&(t.style.width=P+"px",t.style.height=Q+"px"),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(N*U,I*U).floor()},this.setDrawingBufferSize=function(P,Q,oe){N=P,I=Q,U=oe,t.width=Math.floor(P*oe),t.height=Math.floor(Q*oe),this.setViewport(0,0,P,Q)},this.getCurrentViewport=function(P){return P.copy(M)},this.getViewport=function(P){return P.copy(q)},this.setViewport=function(P,Q,oe,fe){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,Q,oe,fe),ie.viewport(M.copy(q).multiplyScalar(U).floor())},this.getScissor=function(P){return P.copy(ee)},this.setScissor=function(P,Q,oe,fe){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,Q,oe,fe),ie.scissor(B.copy(ee).multiplyScalar(U).floor())},this.getScissorTest=function(){return be},this.setScissorTest=function(P){ie.setScissorTest(be=P)},this.setOpaqueSort=function(P){z=P},this.setTransparentSort=function(P){k=P},this.getClearColor=function(P){return P.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(P=!0,Q=!0,oe=!0){let fe=0;if(P){let le=!1;if(R!==null){let Fe=R.texture.format;le=Fe===Id||Fe===Ld||Fe===Pd}if(le){let Fe=R.texture.type,He=Fe===Hi||Fe===Bi||Fe===Eu||Fe===dr||Fe===Rd||Fe===Cd,Ze=Je.getClearColor(),$e=Je.getClearAlpha(),rt=Ze.r,Qe=Ze.g,et=Ze.b;He?(f[0]=rt,f[1]=Qe,f[2]=et,f[3]=$e,j.clearBufferuiv(j.COLOR,0,f)):(g[0]=rt,g[1]=Qe,g[2]=et,g[3]=$e,j.clearBufferiv(j.COLOR,0,g))}else fe|=j.COLOR_BUFFER_BIT}Q&&(fe|=j.DEPTH_BUFFER_BIT),oe&&(fe|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",V,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ie.dispose(),ze.dispose(),me.dispose(),T.dispose(),K.dispose(),ye.dispose(),X.dispose(),Y.dispose(),Ue.dispose(),H.dispose(),H.removeEventListener("sessionstart",Ne),H.removeEventListener("sessionend",Oe),_e&&(_e.dispose(),_e=null),Be.stop()};function V(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let P=ve.autoReset,Q=xe.enabled,oe=xe.autoUpdate,fe=xe.needsUpdate,le=xe.type;$(),ve.autoReset=P,xe.enabled=Q,xe.autoUpdate=oe,xe.needsUpdate=fe,xe.type=le}function ae(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Z(P){let Q=P.target;Q.removeEventListener("dispose",Z),ge(Q)}function ge(P){re(P),me.remove(P)}function re(P){let Q=me.get(P).programs;Q!==void 0&&(Q.forEach(function(oe){Ue.releaseProgram(oe)}),P.isShaderMaterial&&Ue.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,oe,fe,le,Fe){Q===null&&(Q=Ce);let He=le.isMesh&&le.matrixWorld.determinant()<0,Ze=Ws(P,Q,oe,fe,le);ie.setMaterial(fe,He);let $e=oe.index,rt=1;if(fe.wireframe===!0){if($e=he.getWireframeAttribute(oe),$e===void 0)return;rt=2}let Qe=oe.drawRange,et=oe.attributes.position,Ot=Qe.start*rt,bn=(Qe.start+Qe.count)*rt;Fe!==null&&(Ot=Math.max(Ot,Fe.start*rt),bn=Math.min(bn,(Fe.start+Fe.count)*rt)),$e!==null?(Ot=Math.max(Ot,0),bn=Math.min(bn,$e.count)):et!=null&&(Ot=Math.max(Ot,0),bn=Math.min(bn,et.count));let jt=bn-Ot;if(jt<0||jt===1/0)return;X.setup(le,fe,Ze,oe,$e);let mi,Lt=je;if($e!==null&&(mi=de.get($e),Lt=ke,Lt.setIndex(mi)),le.isMesh)fe.wireframe===!0?(ie.setLineWidth(fe.wireframeLinewidth*Ve()),Lt.setMode(j.LINES)):Lt.setMode(j.TRIANGLES);else if(le.isLine){let ot=fe.linewidth;ot===void 0&&(ot=1),ie.setLineWidth(ot*Ve()),le.isLineSegments?Lt.setMode(j.LINES):le.isLineLoop?Lt.setMode(j.LINE_LOOP):Lt.setMode(j.LINE_STRIP)}else le.isPoints?Lt.setMode(j.POINTS):le.isSprite&&Lt.setMode(j.TRIANGLES);if(le.isBatchedMesh)Lt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else if(le.isInstancedMesh)Lt.renderInstances(Ot,jt,le.count);else if(oe.isInstancedBufferGeometry){let ot=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Zl=Math.min(oe.instanceCount,ot);Lt.renderInstances(Ot,jt,Zl)}else Lt.render(Ot,jt)};function ce(P,Q,oe){P.transparent===!0&&P.side===Bt&&P.forceSinglePass===!1?(P.side=on,P.needsUpdate=!0,bt(P,Q,oe),P.side=oi,P.needsUpdate=!0,bt(P,Q,oe),P.side=Bt):bt(P,Q,oe)}this.compile=function(P,Q,oe=null){oe===null&&(oe=P),p=ze.get(oe),p.init(),y.push(p),oe.traverseVisible(function(le){le.isLight&&le.layers.test(Q.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),P!==oe&&P.traverseVisible(function(le){le.isLight&&le.layers.test(Q.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),p.setupLights(_._useLegacyLights);let fe=new Set;return P.traverse(function(le){let Fe=le.material;if(Fe)if(Array.isArray(Fe))for(let He=0;He<Fe.length;He++){let Ze=Fe[He];ce(Ze,oe,le),fe.add(Ze)}else ce(Fe,oe,le),fe.add(Fe)}),y.pop(),p=null,fe},this.compileAsync=function(P,Q,oe=null){let fe=this.compile(P,Q,oe);return new Promise(le=>{function Fe(){if(fe.forEach(function(He){me.get(He).currentProgram.isReady()&&fe.delete(He)}),fe.size===0){le(P);return}setTimeout(Fe,10)}ue.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Ae=null;function Pe(P){Ae&&Ae(P)}function Ne(){Be.stop()}function Oe(){Be.start()}let Be=new Hd;Be.setAnimationLoop(Pe),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(P){Ae=P,H.setAnimationLoop(P),P===null?Be.stop():Be.start()},H.addEventListener("sessionstart",Ne),H.addEventListener("sessionend",Oe),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(Q),Q=H.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,Q,R),p=ze.get(P,y.length),p.init(),y.push(p),pe.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ne.setFromProjectionMatrix(pe),se=this.localClippingEnabled,W=qe.init(this.clippingPlanes,se),x=Ie.get(P,m.length),x.init(),m.push(x),st(P,Q,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(z,k),this.info.render.frame++,W===!0&&qe.beginShadows();let oe=p.state.shadowsArray;if(xe.render(oe,P,Q),W===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Je.render(x,P),p.setupLights(_._useLegacyLights),Q.isArrayCamera){let fe=Q.cameras;for(let le=0,Fe=fe.length;le<Fe;le++){let He=fe[le];It(x,P,He,He.viewport)}}else It(x,P,Q);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(_,P,Q),X.resetDefaultState(),C=-1,v=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function st(P,Q,oe,fe){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)oe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ne.intersectsSprite(P)){fe&&Me.setFromMatrixPosition(P.matrixWorld).applyMatrix4(pe);let He=ye.update(P),Ze=P.material;Ze.visible&&x.push(P,He,Ze,oe,Me.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ne.intersectsObject(P))){let He=ye.update(P),Ze=P.material;if(fe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Me.copy(P.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Me.copy(He.boundingSphere.center)),Me.applyMatrix4(P.matrixWorld).applyMatrix4(pe)),Array.isArray(Ze)){let $e=He.groups;for(let rt=0,Qe=$e.length;rt<Qe;rt++){let et=$e[rt],Ot=Ze[et.materialIndex];Ot&&Ot.visible&&x.push(P,He,Ot,oe,Me.z,et)}}else Ze.visible&&x.push(P,He,Ze,oe,Me.z,null)}}let Fe=P.children;for(let He=0,Ze=Fe.length;He<Ze;He++)st(Fe[He],Q,oe,fe)}function It(P,Q,oe,fe){let le=P.opaque,Fe=P.transmissive,He=P.transparent;p.setupLightsView(oe),W===!0&&qe.setGlobalState(_.clippingPlanes,oe),Fe.length>0&&We(le,Fe,Q,oe),fe&&ie.viewport(M.copy(fe)),le.length>0&&mt(le,Q,oe),Fe.length>0&&mt(Fe,Q,oe),He.length>0&&mt(He,Q,oe),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function We(P,Q,oe,fe){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;let Fe=J.isWebGL2;_e===null&&(_e=new Kn(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")?uo:Hi,minFilter:ai,samples:Fe?4:0})),_.getDrawingBufferSize(Te),Fe?_e.setSize(Te.x,Te.y):_e.setSize(La(Te.x),La(Te.y));let He=_.getRenderTarget();_.setRenderTarget(_e),_.getClearColor(G),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear();let Ze=_.toneMapping;_.toneMapping=Vi,mt(P,oe,fe),w.updateMultisampleRenderTarget(_e),w.updateRenderTargetMipmap(_e);let $e=!1;for(let rt=0,Qe=Q.length;rt<Qe;rt++){let et=Q[rt],Ot=et.object,bn=et.geometry,jt=et.material,mi=et.group;if(jt.side===Bt&&Ot.layers.test(fe.layers)){let Lt=jt.side;jt.side=on,jt.needsUpdate=!0,Dt(Ot,oe,fe,bn,jt,mi),jt.side=Lt,jt.needsUpdate=!0,$e=!0}}$e===!0&&(w.updateMultisampleRenderTarget(_e),w.updateRenderTargetMipmap(_e)),_.setRenderTarget(He),_.setClearColor(G,D),_.toneMapping=Ze}function mt(P,Q,oe){let fe=Q.isScene===!0?Q.overrideMaterial:null;for(let le=0,Fe=P.length;le<Fe;le++){let He=P[le],Ze=He.object,$e=He.geometry,rt=fe===null?He.material:fe,Qe=He.group;Ze.layers.test(oe.layers)&&Dt(Ze,Q,oe,$e,rt,Qe)}}function Dt(P,Q,oe,fe,le,Fe){P.onBeforeRender(_,Q,oe,fe,le,Fe),P.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),le.onBeforeRender(_,Q,oe,fe,P,Fe),le.transparent===!0&&le.side===Bt&&le.forceSinglePass===!1?(le.side=on,le.needsUpdate=!0,_.renderBufferDirect(oe,Q,fe,le,P,Fe),le.side=oi,le.needsUpdate=!0,_.renderBufferDirect(oe,Q,fe,le,P,Fe),le.side=Bt):_.renderBufferDirect(oe,Q,fe,le,P,Fe),P.onAfterRender(_,Q,oe,fe,le,Fe)}function bt(P,Q,oe){Q.isScene!==!0&&(Q=Ce);let fe=me.get(P),le=p.state.lights,Fe=p.state.shadowsArray,He=le.state.version,Ze=Ue.getParameters(P,le.state,Fe,Q,oe),$e=Ue.getProgramCacheKey(Ze),rt=fe.programs;fe.environment=P.isMeshStandardMaterial?Q.environment:null,fe.fog=Q.fog,fe.envMap=(P.isMeshStandardMaterial?K:T).get(P.envMap||fe.environment),rt===void 0&&(P.addEventListener("dispose",Z),rt=new Map,fe.programs=rt);let Qe=rt.get($e);if(Qe!==void 0){if(fe.currentProgram===Qe&&fe.lightsStateVersion===He)return ii(P,Ze),Qe}else Ze.uniforms=Ue.getUniforms(P),P.onBuild(oe,Ze,_),P.onBeforeCompile(Ze,_),Qe=Ue.acquireProgram(Ze,$e),rt.set($e,Qe),fe.uniforms=Ze.uniforms;let et=fe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(et.clippingPlanes=qe.uniform),ii(P,Ze),fe.needsLights=nr(P),fe.lightsStateVersion=He,fe.needsLights&&(et.ambientLightColor.value=le.state.ambient,et.lightProbe.value=le.state.probe,et.directionalLights.value=le.state.directional,et.directionalLightShadows.value=le.state.directionalShadow,et.spotLights.value=le.state.spot,et.spotLightShadows.value=le.state.spotShadow,et.rectAreaLights.value=le.state.rectArea,et.ltc_1.value=le.state.rectAreaLTC1,et.ltc_2.value=le.state.rectAreaLTC2,et.pointLights.value=le.state.point,et.pointLightShadows.value=le.state.pointShadow,et.hemisphereLights.value=le.state.hemi,et.directionalShadowMap.value=le.state.directionalShadowMap,et.directionalShadowMatrix.value=le.state.directionalShadowMatrix,et.spotShadowMap.value=le.state.spotShadowMap,et.spotLightMatrix.value=le.state.spotLightMatrix,et.spotLightMap.value=le.state.spotLightMap,et.pointShadowMap.value=le.state.pointShadowMap,et.pointShadowMatrix.value=le.state.pointShadowMatrix),fe.currentProgram=Qe,fe.uniformsList=null,Qe}function St(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=cs.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function ii(P,Q){let oe=me.get(P);oe.outputColorSpace=Q.outputColorSpace,oe.batching=Q.batching,oe.instancing=Q.instancing,oe.instancingColor=Q.instancingColor,oe.skinning=Q.skinning,oe.morphTargets=Q.morphTargets,oe.morphNormals=Q.morphNormals,oe.morphColors=Q.morphColors,oe.morphTargetsCount=Q.morphTargetsCount,oe.numClippingPlanes=Q.numClippingPlanes,oe.numIntersection=Q.numClipIntersection,oe.vertexAlphas=Q.vertexAlphas,oe.vertexTangents=Q.vertexTangents,oe.toneMapping=Q.toneMapping}function Ws(P,Q,oe,fe,le){Q.isScene!==!0&&(Q=Ce),w.resetTextureUnits();let Fe=Q.fog,He=fe.isMeshStandardMaterial?Q.environment:null,Ze=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xt,$e=(fe.isMeshStandardMaterial?K:T).get(fe.envMap||He),rt=fe.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Qe=!!oe.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),et=!!oe.morphAttributes.position,Ot=!!oe.morphAttributes.normal,bn=!!oe.morphAttributes.color,jt=Vi;fe.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(jt=_.toneMapping);let mi=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Lt=mi!==void 0?mi.length:0,ot=me.get(fe),Zl=p.state.lights;if(W===!0&&(se===!0||P!==v)){let In=P===v&&fe.id===C;qe.setState(fe,P,In)}let Nt=!1;fe.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==Zl.state.version||ot.outputColorSpace!==Ze||le.isBatchedMesh&&ot.batching===!1||!le.isBatchedMesh&&ot.batching===!0||le.isInstancedMesh&&ot.instancing===!1||!le.isInstancedMesh&&ot.instancing===!0||le.isSkinnedMesh&&ot.skinning===!1||!le.isSkinnedMesh&&ot.skinning===!0||le.isInstancedMesh&&ot.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&ot.instancingColor===!1&&le.instanceColor!==null||ot.envMap!==$e||fe.fog===!0&&ot.fog!==Fe||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==qe.numPlanes||ot.numIntersection!==qe.numIntersection)||ot.vertexAlphas!==rt||ot.vertexTangents!==Qe||ot.morphTargets!==et||ot.morphNormals!==Ot||ot.morphColors!==bn||ot.toneMapping!==jt||J.isWebGL2===!0&&ot.morphTargetsCount!==Lt)&&(Nt=!0):(Nt=!0,ot.__version=fe.version);let ir=ot.currentProgram;Nt===!0&&(ir=bt(fe,Q,le));let Uh=!1,Xs=!1,Jl=!1,nn=ir.getUniforms(),rr=ot.uniforms;if(ie.useProgram(ir.program)&&(Uh=!0,Xs=!0,Jl=!0),fe.id!==C&&(C=fe.id,Xs=!0),Uh||v!==P){nn.setValue(j,"projectionMatrix",P.projectionMatrix),nn.setValue(j,"viewMatrix",P.matrixWorldInverse);let In=nn.map.cameraPosition;In!==void 0&&In.setValue(j,Me.setFromMatrixPosition(P.matrixWorld)),J.logarithmicDepthBuffer&&nn.setValue(j,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&nn.setValue(j,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,Xs=!0,Jl=!0)}if(le.isSkinnedMesh){nn.setOptional(j,le,"bindMatrix"),nn.setOptional(j,le,"bindMatrixInverse");let In=le.skeleton;In&&(J.floatVertexTextures?(In.boneTexture===null&&In.computeBoneTexture(),nn.setValue(j,"boneTexture",In.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}le.isBatchedMesh&&(nn.setOptional(j,le,"batchingTexture"),nn.setValue(j,"batchingTexture",le._matricesTexture,w));let Kl=oe.morphAttributes;if((Kl.position!==void 0||Kl.normal!==void 0||Kl.color!==void 0&&J.isWebGL2===!0)&&Ye.update(le,oe,ir),(Xs||ot.receiveShadow!==le.receiveShadow)&&(ot.receiveShadow=le.receiveShadow,nn.setValue(j,"receiveShadow",le.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(rr.envMap.value=$e,rr.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),Xs&&(nn.setValue(j,"toneMappingExposure",_.toneMappingExposure),ot.needsLights&&tr(rr,Jl),Fe&&fe.fog===!0&&Ee.refreshFogUniforms(rr,Fe),Ee.refreshMaterialUniforms(rr,fe,U,I,_e),cs.upload(j,St(ot),rr,w)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(cs.upload(j,St(ot),rr,w),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&nn.setValue(j,"center",le.center),nn.setValue(j,"modelViewMatrix",le.modelViewMatrix),nn.setValue(j,"normalMatrix",le.normalMatrix),nn.setValue(j,"modelMatrix",le.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let In=fe.uniformsGroups;for(let $l=0,nm=In.length;$l<nm;$l++)if(J.isWebGL2){let Oh=In[$l];Y.update(Oh,ir),Y.bind(Oh,ir)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ir}function tr(P,Q){P.ambientLightColor.needsUpdate=Q,P.lightProbe.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function nr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,Q,oe){me.get(P.texture).__webglTexture=Q,me.get(P.depthTexture).__webglTexture=oe;let fe=me.get(P);fe.__hasExternalTextures=!0,fe.__hasExternalTextures&&(fe.__autoAllocateDepthBuffer=oe===void 0,fe.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),fe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,Q){let oe=me.get(P);oe.__webglFramebuffer=Q,oe.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(P,Q=0,oe=0){R=P,S=Q,A=oe;let fe=!0,le=null,Fe=!1,He=!1;if(P){let $e=me.get(P);$e.__useDefaultFramebuffer!==void 0?(ie.bindFramebuffer(j.FRAMEBUFFER,null),fe=!1):$e.__webglFramebuffer===void 0?w.setupRenderTarget(P):$e.__hasExternalTextures&&w.rebindTextures(P,me.get(P.texture).__webglTexture,me.get(P.depthTexture).__webglTexture);let rt=P.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(He=!0);let Qe=me.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Qe[Q])?le=Qe[Q][oe]:le=Qe[Q],Fe=!0):J.isWebGL2&&P.samples>0&&w.useMultisampledRTT(P)===!1?le=me.get(P).__webglMultisampledFramebuffer:Array.isArray(Qe)?le=Qe[oe]:le=Qe,M.copy(P.viewport),B.copy(P.scissor),F=P.scissorTest}else M.copy(q).multiplyScalar(U).floor(),B.copy(ee).multiplyScalar(U).floor(),F=be;if(ie.bindFramebuffer(j.FRAMEBUFFER,le)&&J.drawBuffers&&fe&&ie.drawBuffers(P,le),ie.viewport(M),ie.scissor(B),ie.setScissorTest(F),Fe){let $e=me.get(P.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$e.__webglTexture,oe)}else if(He){let $e=me.get(P.texture),rt=Q||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,$e.__webglTexture,oe||0,rt)}C=-1},this.readRenderTargetPixels=function(P,Q,oe,fe,le,Fe,He){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&(Ze=Ze[He]),Ze){ie.bindFramebuffer(j.FRAMEBUFFER,Ze);try{let $e=P.texture,rt=$e.format,Qe=$e.type;if(rt!==pn&&E.convert(rt)!==j.getParameter(j.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let et=Qe===uo&&(ue.has("EXT_color_buffer_half_float")||J.isWebGL2&&ue.has("EXT_color_buffer_float"));if(Qe!==Hi&&E.convert(Qe)!==j.getParameter(j.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Qe===Si&&(J.isWebGL2||ue.has("OES_texture_float")||ue.has("WEBGL_color_buffer_float")))&&!et){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-fe&&oe>=0&&oe<=P.height-le&&j.readPixels(Q,oe,fe,le,E.convert(rt),E.convert(Qe),Fe)}finally{let $e=R!==null?me.get(R).__webglFramebuffer:null;ie.bindFramebuffer(j.FRAMEBUFFER,$e)}}},this.copyFramebufferToTexture=function(P,Q,oe=0){let fe=Math.pow(2,-oe),le=Math.floor(Q.image.width*fe),Fe=Math.floor(Q.image.height*fe);w.setTexture2D(Q,0),j.copyTexSubImage2D(j.TEXTURE_2D,oe,0,0,P.x,P.y,le,Fe),ie.unbindTexture()},this.copyTextureToTexture=function(P,Q,oe,fe=0){let le=Q.image.width,Fe=Q.image.height,He=E.convert(oe.format),Ze=E.convert(oe.type);w.setTexture2D(oe,0),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,oe.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,oe.unpackAlignment),Q.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,fe,P.x,P.y,le,Fe,He,Ze,Q.image.data):Q.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,fe,P.x,P.y,Q.mipmaps[0].width,Q.mipmaps[0].height,He,Q.mipmaps[0].data):j.texSubImage2D(j.TEXTURE_2D,fe,P.x,P.y,He,Ze,Q.image),fe===0&&oe.generateMipmaps&&j.generateMipmap(j.TEXTURE_2D),ie.unbindTexture()},this.copyTextureToTexture3D=function(P,Q,oe,fe,le=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Fe=P.max.x-P.min.x+1,He=P.max.y-P.min.y+1,Ze=P.max.z-P.min.z+1,$e=E.convert(fe.format),rt=E.convert(fe.type),Qe;if(fe.isData3DTexture)w.setTexture3D(fe,0),Qe=j.TEXTURE_3D;else if(fe.isDataArrayTexture||fe.isCompressedArrayTexture)w.setTexture2DArray(fe,0),Qe=j.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,fe.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,fe.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,fe.unpackAlignment);let et=j.getParameter(j.UNPACK_ROW_LENGTH),Ot=j.getParameter(j.UNPACK_IMAGE_HEIGHT),bn=j.getParameter(j.UNPACK_SKIP_PIXELS),jt=j.getParameter(j.UNPACK_SKIP_ROWS),mi=j.getParameter(j.UNPACK_SKIP_IMAGES),Lt=oe.isCompressedTexture?oe.mipmaps[le]:oe.image;j.pixelStorei(j.UNPACK_ROW_LENGTH,Lt.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Lt.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,P.min.x),j.pixelStorei(j.UNPACK_SKIP_ROWS,P.min.y),j.pixelStorei(j.UNPACK_SKIP_IMAGES,P.min.z),oe.isDataTexture||oe.isData3DTexture?j.texSubImage3D(Qe,le,Q.x,Q.y,Q.z,Fe,He,Ze,$e,rt,Lt.data):oe.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),j.compressedTexSubImage3D(Qe,le,Q.x,Q.y,Q.z,Fe,He,Ze,$e,Lt.data)):j.texSubImage3D(Qe,le,Q.x,Q.y,Q.z,Fe,He,Ze,$e,rt,Lt),j.pixelStorei(j.UNPACK_ROW_LENGTH,et),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ot),j.pixelStorei(j.UNPACK_SKIP_PIXELS,bn),j.pixelStorei(j.UNPACK_SKIP_ROWS,jt),j.pixelStorei(j.UNPACK_SKIP_IMAGES,mi),le===0&&fe.generateMipmaps&&j.generateMipmap(Qe),ie.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?w.setTextureCube(P,0):P.isData3DTexture?w.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?w.setTexture2DArray(P,0):w.setTexture2D(P,0),ie.unbindTexture()},this.resetState=function(){S=0,A=0,R=null,ie.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Cu?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===xl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===xt?mr:Ud}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===mr?xt:Xt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},iu=class extends mo{};iu.prototype.isWebGL1Renderer=!0;var Va=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ha=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new O,vr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},go=class extends mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$r,Js=new O,Qr=new O,es=new O,ts=new De,Ks=new De,jd=new Xe,pa=new O,$s=new O,ma=new O,td=new De,Ec=new De,nd=new De,Ga=class extends Pt{constructor(e=new go){if(super(),this.isSprite=!0,this.type="Sprite",$r===void 0){$r=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gs(t,5);$r.setIndex([0,1,2,0,2,3]),$r.setAttribute("position",new vr(n,3,0,!1)),$r.setAttribute("uv",new vr(n,2,3,!1))}this.geometry=$r,this.material=e,this.center=new De(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),jd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-es.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;ga(pa.set(-.5,-.5,0),es,o,Qr,r,s),ga($s.set(.5,-.5,0),es,o,Qr,r,s),ga(ma.set(.5,.5,0),es,o,Qr,r,s),td.set(0,0),Ec.set(1,0),nd.set(1,1);let a=e.ray.intersectTriangle(pa,$s,ma,!1,Js);if(a===null&&(ga($s.set(-.5,.5,0),es,o,Qr,r,s),Ec.set(0,1),a=e.ray.intersectTriangle(pa,ma,$s,!1,Js),a===null))return;let l=e.ray.origin.distanceTo(Js);l<e.near||l>e.far||t.push({distance:l,point:Js.clone(),uv:fr.getInterpolation(Js,pa,$s,ma,td,Ec,nd,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ga(i,e,t,n,r,s){ts.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ks.x=s*ts.x-r*ts.y,Ks.y=r*ts.x+s*ts.y):Ks.copy(ts),i.copy(e),i.x+=Ks.x,i.y+=Ks.y,i.applyMatrix4(jd)}var id=new O,rd=new Mt,sd=new Mt,hv=new O,od=new Xe,xa=new O,Rc=new An,ad=new Xe,Cc=new _r,Wa=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hh,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xa),this.boundingBox.expandByPoint(xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xa),this.boundingSphere.expandByPoint(xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rc.copy(this.boundingSphere),Rc.applyMatrix4(r),e.ray.intersectsSphere(Rc)!==!1&&(ad.copy(r).invert(),Cc.copy(e.ray).applyMatrix4(ad),!(this.boundingBox!==null&&Cc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Om?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;rd.fromBufferAttribute(r.attributes.skinIndex,e),sd.fromBufferAttribute(r.attributes.skinWeight,e),id.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=sd.getComponent(s);if(o!==0){let a=rd.getComponent(s);od.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(hv.copy(id).applyMatrix4(od),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},xo=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_o=class extends Qt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Gt,u=Gt,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ld=new Xe,fv=new Xe,Xa=class i{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:fv;ld.multiplyMatrices(a,t[s]),ld.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _o(t,e,e,pn,Si);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new xo),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},yr=class extends Ut{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ns=new Xe,cd=new Xe,_a=[],ud=new Un,dv=new Xe,Qs=new lt,eo=new An,qa=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,dv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),ud.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),eo.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ns),cd.multiplyMatrices(n,ns),Qs.matrixWorld=cd,Qs.raycast(e,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=s,l.object=this,t.push(l)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var vo=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hd=new O,fd=new O,dd=new Xe,Pc=new _r,va=new An,xs=class extends Pt{constructor(e=new Tt,t=new vo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)hd.fromBufferAttribute(t,r-1),fd.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=hd.distanceTo(fd);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),va.radius+=s,e.ray.intersectsSphere(va)===!1)return;dd.copy(r).invert(),Pc.copy(e.ray).applyMatrix4(dd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new O,u=new O,h=new O,d=new O,f=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let _=m,b=y-1;_<b;_+=f){let S=g.getX(_),A=g.getX(_+1);if(c.fromBufferAttribute(p,S),u.fromBufferAttribute(p,A),Pc.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(d);C<e.near||C>e.far||t.push({distance:C,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let _=m,b=y-1;_<b;_+=f){if(c.fromBufferAttribute(p,_),u.fromBufferAttribute(p,_+1),Pc.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(d);A<e.near||A>e.far||t.push({distance:A,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},pd=new O,md=new O,Ya=class extends xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)pd.fromBufferAttribute(t,r),md.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+pd.distanceTo(md);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ja=class extends xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},yo=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gd=new Xe,ru=new _r,ya=new An,Ma=new O,Za=class extends Pt{constructor(e=new Tt,t=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),ya.radius+=s,e.ray.intersectsSphere(ya)===!1)return;gd.copy(r).invert(),ru.copy(e.ray).applyMatrix4(gd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let p=c.getX(g);Ma.fromBufferAttribute(h,p),xd(Ma,p,l,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Ma.fromBufferAttribute(h,g),xd(Ma,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function xd(i,e,t,n,r,s,o){let a=ru.distanceSqToPoint(i);if(a<t){let l=new O;ru.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var _s=class extends Qt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],d=n[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new De:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new O,r=[],s=[],o=[],a=new O,l=new Xe;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new O)}s[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Wt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Wt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mo=class extends On{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new De,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},su=class extends Mo{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Iu(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var ba=new O,Lc=new Iu,Ic=new Iu,Dc=new Iu,bo=class extends On{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new O){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(ba.subVectors(r[0],r[1]).add(r[0]),c=ba);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ba.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Lc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,p),Ic.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,p),Dc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ic.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Dc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Lc.calc(l),Ic.calc(l),Dc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _d(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function pv(i,e){let t=1-i;return t*t*e}function mv(i,e){return 2*(1-i)*i*e}function gv(i,e){return i*i*e}function ao(i,e,t,n){return pv(i,e)+mv(i,t)+gv(i,n)}function xv(i,e){let t=1-i;return t*t*t*e}function _v(i,e){let t=1-i;return 3*t*t*i*e}function vv(i,e){return 3*(1-i)*i*i*e}function yv(i,e){return i*i*i*e}function lo(i,e,t,n,r){return xv(i,e)+_v(i,t)+vv(i,n)+yv(i,r)}var Ja=class extends On{constructor(e=new De,t=new De,n=new De,r=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new De){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(lo(e,r.x,s.x,o.x,a.x),lo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ou=class extends On{constructor(e=new O,t=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(lo(e,r.x,s.x,o.x,a.x),lo(e,r.y,s.y,o.y,a.y),lo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends On{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends On{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends On{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ao(e,r.x,s.x,o.x),ao(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends On{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ao(e,r.x,s.x,o.x),ao(e,r.y,s.y,o.y),ao(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(_d(a,l.x,c.x,u.x,h.x),_d(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new De().fromArray(r))}return this}},lu=Object.freeze({__proto__:null,ArcCurve:su,CatmullRomCurve3:bo,CubicBezierCurve:Ja,CubicBezierCurve3:ou,EllipseCurve:Mo,LineCurve:Ka,LineCurve3:au,QuadraticBezierCurve:$a,QuadraticBezierCurve3:Qa,SplineCurve:el}),cu=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new lu[r.type]().fromJSON(r))}return this}},uu=class extends cu{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ka(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new $a(this.currentPoint.clone(),new De(e,t),new De(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Ja(this.currentPoint.clone(),new De(e,t),new De(n,r),new De(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new el(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Mo(e,t,n,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hu=class i extends Tt{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Wt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new O,d=new De,f=new O,g=new O,x=new O,p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){let _=n+y*u*r,b=Math.sin(_),S=Math.cos(_);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*b,h.y=e[A].y,h.z=e[A].x*S,o.push(h.x,h.y,h.z),d.x=y/t,d.y=A/(e.length-1),a.push(d.x,d.y);let R=l[3*A+0]*b,C=l[3*A+1],v=l[3*A+0]*S;c.push(R,C,v)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let b=_+y*e.length,S=b,A=b+e.length,R=b+e.length+1,C=b+1;s.push(S,A,C),s.push(R,C,A)}this.setIndex(s),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},tl=class i extends hu{constructor(e=1,t=1,n=4,r=8){let s=new uu;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}};var Fn=class i extends Tt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],g=0,x=[],p=n/2,m=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function y(){let b=new O,S=new O,A=0,R=(t-e)/n;for(let C=0;C<=s;C++){let v=[],M=C/s,B=M*(t-e)+e;for(let F=0;F<=r;F++){let G=F/r,D=G*l+a,N=Math.sin(D),I=Math.cos(D);S.x=B*N,S.y=-M*n+p,S.z=B*I,h.push(S.x,S.y,S.z),b.set(N,R,I).normalize(),d.push(b.x,b.y,b.z),f.push(G,1-M),v.push(g++)}x.push(v)}for(let C=0;C<r;C++)for(let v=0;v<s;v++){let M=x[v][C],B=x[v+1][C],F=x[v+1][C+1],G=x[v][C+1];u.push(M,B,G),u.push(B,F,G),A+=6}c.addGroup(m,A,0),m+=A}function _(b){let S=g,A=new De,R=new O,C=0,v=b===!0?e:t,M=b===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),g++;let B=g;for(let F=0;F<=r;F++){let D=F/r*l+a,N=Math.cos(D),I=Math.sin(D);R.x=v*I,R.y=p*M,R.z=v*N,h.push(R.x,R.y,R.z),d.push(0,M,0),A.x=N*.5+.5,A.y=I*.5*M+.5,f.push(A.x,A.y),g++}for(let F=0;F<r;F++){let G=S+F,D=B+F;b===!0?u.push(D,D+1,G):u.push(D+1,D,G),C+=3}c.addGroup(m,C,b===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nl=class i extends Tt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new O,b=new O,S=new O;for(let A=0;A<t.length;A+=3)f(t[A+0],_),f(t[A+1],b),f(t[A+2],S),l(_,b,S,y)}function l(y,_,b,S){let A=S+1,R=[];for(let C=0;C<=A;C++){R[C]=[];let v=y.clone().lerp(b,C/A),M=_.clone().lerp(b,C/A),B=A-C;for(let F=0;F<=B;F++)F===0&&C===A?R[C][F]=v:R[C][F]=v.clone().lerp(M,F/B)}for(let C=0;C<A;C++)for(let v=0;v<2*(A-C)-1;v++){let M=Math.floor(v/2);v%2===0?(d(R[C][M+1]),d(R[C+1][M]),d(R[C][M])):(d(R[C][M+1]),d(R[C+1][M+1]),d(R[C+1][M]))}}function c(y){let _=new O;for(let b=0;b<s.length;b+=3)_.x=s[b+0],_.y=s[b+1],_.z=s[b+2],_.normalize().multiplyScalar(y),s[b+0]=_.x,s[b+1]=_.y,s[b+2]=_.z}function u(){let y=new O;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];let b=p(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(b,1-S)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let _=o[y+0],b=o[y+2],S=o[y+4],A=Math.max(_,b,S),R=Math.min(_,b,S);A>.9&&R<.1&&(_<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,_){let b=y*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function g(){let y=new O,_=new O,b=new O,S=new O,A=new De,R=new De,C=new De;for(let v=0,M=0;v<s.length;v+=9,M+=6){y.set(s[v+0],s[v+1],s[v+2]),_.set(s[v+3],s[v+4],s[v+5]),b.set(s[v+6],s[v+7],s[v+8]),A.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),S.copy(y).add(_).add(b).divideScalar(3);let B=p(S);x(A,M+0,y,B),x(R,M+2,_,B),x(C,M+4,b,B)}}function x(y,_,b,S){S<0&&y.x===1&&(o[_]=y.x-1),b.x===0&&b.z===0&&(o[_]=S/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var il=class i extends nl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},rl=class i extends nl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},sl=class i extends Tt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/r,f=new O,g=new De;for(let x=0;x<=r;x++){for(let p=0;p<=n;p++){let m=s+p/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<r;x++){let p=x*(n+1);for(let m=0;m<n;m++){let y=m+p,_=y,b=y+n+1,S=y+n+2,A=y+1;a.push(_,b,A),a.push(b,S,A)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vs=class i extends Tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new O,d=new O,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let y=[],_=m/n,b=0;m===0&&o===0?b=.5/t:m===n&&l===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let A=S/t;h.x=-e*Math.cos(r+A*s)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(r+A*s)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(A+b,1-_),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=u[m][y+1],b=u[m][y],S=u[m+1][y],A=u[m+1][y+1];(m!==0||o>0)&&f.push(_,b,A),(m!==n-1||l<Math.PI)&&f.push(b,S,A)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mr=class i extends Tt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new O,h=new O,d=new O;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){let x=g/r*s,p=f/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,p=(r+1)*(f-1)+g-1,m=(r+1)*(f-1)+g,y=(r+1)*f+g;o.push(x,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ol=class i extends Tt{constructor(e=new Qa(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new De,u=new O,h=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function x(){for(let _=0;_<t;_++)p(_);p(s===!1?t:0),y(),m()}function p(_){u=e.getPointAt(_/t,u);let b=o.normals[_],S=o.binormals[_];for(let A=0;A<=r;A++){let R=A/r*Math.PI*2,C=Math.sin(R),v=-Math.cos(R);l.x=v*b.x+C*S.x,l.y=v*b.y+C*S.y,l.z=v*b.z+C*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let b=1;b<=r;b++){let S=(r+1)*(_-1)+(b-1),A=(r+1)*_+(b-1),R=(r+1)*_+b,C=(r+1)*(_-1)+b;g.push(S,A,C),g.push(A,R,C)}}function y(){for(let _=0;_<=t;_++)for(let b=0;b<=r;b++)c.x=_/t,c.y=b/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new lu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Rt=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Od,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Sa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bv(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function vd(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function Zd(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var Xi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fu=class extends Xi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:is,endingEnd:is}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case rs:s=e,a=2*t-n;break;case wa:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rs:o=e,l=2*n-t;break;case wa:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*p+(1.5+f)*x+.5*g,b=f*p-f*x;for(let S=0;S!==a;++S)s[S]=m*o[u+S]+y*o[c+S]+_*o[l+S]+b*o[h+S];return s}},al=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},du=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case xr:t=this.InterpolantFactoryMethodLinear;break;case rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Mv(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===rc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=xr;var qi=class extends zn{};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ds;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends zn{};ll.prototype.ValueTypeName="color";var wi=class extends zn{};wi.prototype.ValueTypeName="number";var pu=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Vt.slerpFlat(s,0,o,c-a,o,c,l);return s}},li=class extends zn{InterpolantFactoryMethodLinear(e){return new pu(this.times,this.values,this.getValueSize(),e)}};li.prototype.ValueTypeName="quaternion";li.prototype.DefaultInterpolation=xr;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends zn{};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=ds;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends zn{};Ei.prototype.ValueTypeName="vector";var ys=class{constructor(e,t=-1,n,r=Ru){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Zn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Tv(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(zn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=bv(l);l=vd(l,1,u),c=vd(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new wi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let p=[],m=[];Zd(f,p,m,g),p.length!==0&&x.push(new h(d,p,m))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let p=[],m=[];for(let y=0;y!==d[g].morphTargets.length;++y){let _=d[g];p.push(_.time),m.push(_.morphTarget===x?1:0)}r.push(new wi(".morphTargetInfluence["+x+"]",p,m))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(Ei,f+".position",d,"pos",r),n(li,f+".quaternion",d,"rot",r),n(Ei,f+".scale",d,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Sv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return Ei;case"color":return ll;case"quaternion":return li;case"bool":case"boolean":return qi;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Sv(i.type);if(i.times===void 0){let t=[],n=[];Zd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},mu=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},Av=new mu,Ri=class{constructor(e){this.manager=e!==void 0?e:Av,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},gu=class extends Error{constructor(e,t){super(e),this.response=t}},So=class extends Ri{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=zi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:r});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Mi[e],h=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,x=0,p=new ReadableStream({start(m){y();function y(){h.read().then(({done:_,value:b})=>{if(_)m.close();else{x+=b.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let A=0,R=u.length;A<R;A++){let C=u[A];C.onProgress&&C.onProgress(S)}m.enqueue(b),y()}})}}});return new Response(p)}else throw new gu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{zi.add(e,c);let u=Mi[e];delete Mi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Mi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Mi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var xu=class extends Ri{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=zi.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=ho("img");function l(){u(),zi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Ms=class extends Ri{constructor(e){super(e)}load(e,t,n,r){let s=new Qt,o=new xu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},bs=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},cl=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nc=new Xe,yd=new O,Md=new O,To=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),Md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Md),t.updateMatrixWorld(),Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_u=class extends To{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ps*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ul=class extends bs{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new _u}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bd=new Xe,to=new O,Uc=new O,vu=class extends To{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),to.setFromMatrixPosition(e.matrixWorld),n.position.copy(to),Uc.copy(n.position),Uc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uc),n.updateMatrixWorld(),r.makeTranslation(-to.x,-to.y,-to.z),bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd)}},hl=class extends bs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yu=class extends To{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new yu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ji=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fl=class extends Ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=zi.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return zi.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),zi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});zi.add(e,l),s.manager.itemStart(e)}};var Mu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){Vt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let o=this._workIndex*s;Vt.multiplyQuaternionsFlat(e,o,e,t,e,n),Vt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){let o=1-r;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*r}}},Du="\\[\\]\\.:\\/",wv=new RegExp("["+Du+"]","g"),Nu="[^"+Du+"]",Ev="[^"+Du.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",Nu),Cv=/(WCOD+)?/.source.replace("WCOD",Ev),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),Lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),Iv=new RegExp("^"+Rv+Cv+Pv+Lv+"$"),Dv=["material","materials","bones","map"],bu=class{constructor(e,t,n){let r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wv,"")}static parseTrackName(e){let t=Iv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Dv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=bu;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Su=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:is,endingEnd:is};for(let c=0;c!==o;++c){let u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=qm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case jm:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Ru:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,o=n===Ym;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===Xm){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){let a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=rs,r.endingEnd=rs):(e?r.endingStart=this.zeroSlopeAtStart?rs:is:r.endingStart=wa,t?r.endingEnd=this.zeroSlopeAtEnd?rs:is:r.endingEnd=wa)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},Nv=new Float32Array(1),dl=class extends Ai{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let d=r[h],f=d.name,g=u[f];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;g=new Mu(yt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new al(new Float32Array(2),new Float32Array(2),1,Nv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,o=typeof e=="string"?ys.findByName(r,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ru),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Su(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?ys.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var pl=class{constructor(e,t,n=0,r=1/0){this.ray=new _r(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Tu(e,this,n,t),n.sort(Sd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Tu(e[r],this,n,t);return n.sort(Sd),n}};function Sd(i,e){return i.distance-e.distance}function Tu(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)Tu(r[s],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function br(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Tt,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Jd(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let g=Jd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Jd(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.array.length}let o=new e(s),a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;let l=new Ut(o,t,n);return r!==void 0&&(l.gpuType=r),l}function Uu(i,e){if(e===Nd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ao||e===gl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Ao)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var vl=class extends Ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ji.extractUrlBase(e);o=ji.resolveURL(c,this.path)}else o=ji.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new So(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===tp){try{o[ut.KHR_BINARY_GLTF]=new nh(e)}catch(h){r&&r(h);return}s=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ch(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case ut.KHR_MATERIALS_UNLIT:o[h]=new ku;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[h]=new ih(s,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[h]=new rh;break;case ut.KHR_MESH_QUANTIZATION:o[h]=new sh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Uv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zu=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Ge(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Xt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ss(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new hl(u),c.distance=h;break;case"spot":c=new ul(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},ku=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(e,t,n){let r=[];e.color=new Ge(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,xt))}return Promise.all(r)}},Vu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(a,a)}return Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Xt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,xt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(a[0],a[1],a[2],Xt),Promise.all(s)}},Yu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},ju=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(a[0],a[1],a[2],Xt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,xt)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},$u=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Qu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},eh=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,r.mode,r.filter),f})})}else return null}},th=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==kn.TRIANGLES&&c.mode!==kn.TRIANGLE_STRIP&&c.mode!==kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let x=new Xe,p=new O,m=new Vt,y=new O(1,1,1),_=new qa(g.geometry,g.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&y.fromBufferAttribute(l.SCALE,b),_.setMatrixAt(b,x.compose(p,m,y));for(let b in l)if(b==="_COLOR_0"){let S=l[b];_.instanceColor=new yr(S.array,S.itemSize,S.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);Pt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},tp="glTF",wo=12,Kd={JSON:1313821514,BIN:5130562},nh=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-wo,s=new DataView(e,wo),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Kd.JSON){let c=new Uint8Array(e,wo+o,a);this.content=n.decode(c)}else if(l===Kd.BIN){let c=wo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ih=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=ah[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=ah[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=As[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}h(f)},a,c,Xt,d)})})}},rh=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},sh=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},yl=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,p=-2*f+3*d,m=f-d,y=1-p,_=m-d+h;for(let b=0;b!==a;b++){let S=o[x+b+a],A=o[x+b+l]*u,R=o[g+b+a],C=o[g+b]*u;s[b]=y*S+_*A+p*R+m*C}return s}},Ov=new Vt,oh=class extends yl{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Ov.fromArray(s).normalize().toArray(s),s}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},As={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$d={9728:Gt,9729:$t,9984:Aa,9985:wu,9986:no,9987:ai},Qd={33071:hn,33648:co,10497:Jn},Ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Fv={CUBICSPLINE:void 0,LINEAR:xr,STEP:ds},Fu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:oi})),i.DefaultMaterial}function Sr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zv(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function kv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vv(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bu(t.attributes):e=i.indices+":"+Bu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Bu(i.targets[n]);return e}function Bu(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function lh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Gv=new Xe,ch=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Uv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,s=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||r&&s<98?this.textureLoader=new Ms(this.options.manager):this.textureLoader=new fl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new So(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Sr(s,a,r),Ji(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(ji.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Ou[r.type],a=As[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Ut(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Ou[r.type],c=As[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,p;if(f&&f!==h){let m=Math.floor(d/f),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,_=t.cache.get(y);_||(x=new c(a,m*f,r.count*f/u),_=new gs(x,f/u),t.cache.add(y,_)),p=new vr(_,l,d%f/u,g)}else a===null?x=new c(r.count*l):x=new c(a,d,r.count*l),p=new Ut(x,l,g);if(r.sparse!==void 0){let m=Ou.SCALAR,y=As[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,S=new y(o[1],_,r.sparse.count*m),A=new c(o[2],b,r.sparse.count*l);a!==null&&(p=new Ut(p.array.slice(),p.itemSize,p.normalized));for(let R=0,C=S.length;R<C;R++){let v=S[R];if(p.setX(v,A[R*l]),l>=2&&p.setY(v,A[R*l+1]),l>=3&&p.setZ(v,A[R*l+2]),l>=4&&p.setW(v,A[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return u.magFilter=$d[d.magFilter]||$t,u.minFilter=$d[d.minFilter]||ai,u.wrapS=Qd[d.wrapS]||Jn,u.wrapT=Qd[d.wrapT]||Jn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let p=new Qt(x);p.needsUpdate=!0,d(p)}),t.load(ji.resolveURL(h,s.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),h.userData.mimeType=o.mimeType||Hv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new yo,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new vo,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let h=r[ut.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Xt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,xt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Bt);let u=s.alphaMode||Fu.OPAQUE;if(u===Fu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Fu.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new De(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==_t){let h=s.emissiveFactor;a.emissive=new Ge().setRGB(h[0],h[1],h[2],Xt)}return s.emissiveTexture!==void 0&&o!==_t&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,xt)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Ji(h,s),t.associations.set(h,{materials:e}),s.extensions&&Sr(r,h,s),h})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ep(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Vv(c),h=r[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=ep(new Tt,c,t),r[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Bv(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],p=o[f],m,y=c[f];if(p.mode===kn.TRIANGLES||p.mode===kn.TRIANGLE_STRIP||p.mode===kn.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new Wa(x,y):new lt(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===kn.TRIANGLE_STRIP?m.geometry=Uu(m.geometry,gl):p.mode===kn.TRIANGLE_FAN&&(m.geometry=Uu(m.geometry,Ao));else if(p.mode===kn.LINES)m=new Ya(x,y);else if(p.mode===kn.LINE_STRIP)m=new xs(x,y);else if(p.mode===kn.LINE_LOOP)m=new ja(x,y);else if(p.mode===kn.POINTS)m=new Za(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&kv(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Ji(m,s),p.extensions&&Sr(r,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&Sr(r,h[0],s),h[0];let d=new pt;s.extensions&&Sr(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(Bd.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Wi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Xe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Xa(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let f=r.channels[h],g=r.samplers[f.sampler],x=f.target,p=x.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],p=h[4],m=[];for(let y=0,_=d.length;y<_;y++){let b=d[y],S=f[y],A=g[y],R=x[y],C=p[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let v=n._createAnimationTracks(b,S,A,R,C);if(v)for(let M=0;M<v.length;M++)m.push(v[M])}return new ys(s,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Gv)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new xo:c.length>1?u=new pt:c.length===1?u=c[0]:u=new Pt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Ji(u,s),s.extensions&&Sr(n,u,s),s.matrix!==void 0){let h=new Xe;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new pt;n.name&&(s.name=r.createUniqueName(n.name)),Ji(s,n),n.extensions&&Sr(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of r.associations)(d instanceof mn||d instanceof Qt)&&h.set(d,f);return u.traverse(d=>{let f=r.associations.get(d);f!=null&&h.set(d,f)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];Zi[s.path]===Zi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Zi[s.path]){case Zi.weights:c=wi;break;case Zi.rotation:c=li;break;case Zi.position:case Zi.scale:c=Ei;break;default:n.itemSize===1?c=wi:c=Ei;break}let u=r.interpolation!==void 0?Fv[r.interpolation]:xr,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Zi[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lh(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof li?oh:yl;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Wv(i,e,t){let n=e.attributes,r=new Un;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let u=lh(As[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new O,l=new O;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=lh(As[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new An;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function ep(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=ah[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return dt.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Ji(i,e),Wv(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?zv(i,e.targets,t):i})}var gn={motel:{x:-11.65,z:-1.6,name:"Motel Palmera",short:"Motel",icon:"M",task:"Trouver une chambre",act:"Entrer au motel",price:24},phone:{x:10,z:-10.5,name:"Cabine t\xE9l\xE9phonique",short:"Cabine",icon:"T",task:"Appeler la maison",act:"D\xE9crocher"},vinyl:{x:11.55,z:-34,name:"Disques Mar\xE9a",short:"Disquaire",icon:"D",task:"Chercher du travail",act:"Parler \xE0 In\xE9s"},diner:{x:11.6,z:4.7,name:"Diner Bluebird",short:"Diner",icon:"R",task:"Manger au Bluebird",act:"Lire le menu",price:6},station:{x:-11.6,z:33,name:"Gare routi\xE8re",short:"Gare",icon:"B",task:"Acheter un ticket",act:"Au guichet",price:10},pier:{x:-30,z:17,name:"Quai des P\xE9licans",short:"Quai",icon:"Q",task:"Regarder la baie",act:"Sur le quai"}},Ki=[[-18.8,34,11.6,23,5.1,"depot"],[-19,-1.7,12,25,9.3,"motel"],[-19,-35.7,12,19,12,"club"],[19,34.1,12,22,10,"cinema"],[18.4,5.1,10.8,12.4,4.7,"diner"],[19,-8.7,12,11,8.4,"bar"],[19,-35.7,12,19,7.4,"shop"]],xn=[[-4.7,38,2.1,10.4,"bus"],[-4.74,24,1.96,4.85,0],[-4.74,7.6,1.96,4.85,2],[-4.74,-11,1.96,4.85,3],[4.74,-2.5,1.96,4.85,1],[4.74,-37.4,1.96,4.85,4],[4.74,31,1.96,4.85,0],[-4.74,-30,1.96,4.85,5],[4.74,42,1.96,4.85,2]],Rn=xn.map(i=>[...i]),Vn=[],$i=[];for(let i of[-1,1]){for(let e of[-44,-32,-14,0,10,26,43])Vn.push([i*6.92,e+.38*i]);for(let e of[-38,-7,7,31])$i.push([i*6.42,e]);for(let e of[-45,-39,-28,-12,-4,6,25,35,44])Vn.push([i*(Math.abs(e)<14?30.9:28.7),e+.5*i])}var Tr=[[-8.3,29],[-8.3,-10.9],[8.3,37],[8.3,-30],[-29.7,5],[-29.7,-8]],ws=[...Ki,...xn,...Vn.map(([i,e])=>[i,e,.56,.56]),...$i.map(([i,e])=>[i,e,.29,.29]),...Tr.map(([i,e])=>[i,e,.68,2.05]),[11.15,-10.52,1,1.1],[12.35,1,1.25,1.55],[12.35,8.5,1.25,1.55],[-11.65,5.6,.4,.4],[-11.65,-.9,.4,.4],[-11.65,-10.9,.4,.4],...Array.from({length:6},(i,e)=>[11.3,-49+e*17,.22,.22])],bl=[[-1,-1.98,.16,3.05],[-1,2.6,.16,1.96],[-4.75,-1.45,1.95,3.03],[-2.78,-2.42,1.6,1],[-5,1.6,1.25,.76],[2.46,-2.6,6.1,1.25],[2,-.5,2.25,1.25],[5.3,-1.36,1.2,1.2],[-1.72,-1.7,.42,.42]],uh=[[-2.75,-1.05,"Ouvrir le carnet bleu","Lire"],[-3.88,1.45,"Fermer le sac de sport","Fermer le sac"],[2,.82,"Prendre le caf\xE9 avec maman","S\u2019asseoir"],[4.28,-.48,"D\xE9crocher le t\xE9l\xE9phone rouge","D\xE9crocher"],[5,1.75,"Dire au revoir et partir","Ouvrir la porte"]].map(([i,e,t,n])=>({x:i,z:e,task:t,act:n,icon:"\u2726",name:t})),tt=(i,e,t)=>Math.max(e,Math.min(t,i)),At=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),vt=(i,e,t)=>i+(e-i)*t,Cn=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t;function En(i,e,t=!1,n=t?.25:.31){if(Math.abs(i)>(t?5.55:31.1)||Math.abs(e)>(t?3.04:48))return!1;for(let r of t?bl:ws)if(Math.abs(i-r[0])<r[2]*.5+n&&Math.abs(e-r[1])<r[3]*.5+n)return!1;return!0}function Ml(i,e,t){let n=t?.25:.31,r=e.x-i.x,s=e.z-i.z;for(let o of t?bl:ws){let a=o[0]-i.x,l=o[1]-i.z,c=o[2]*.5+n,u=o[3]*.5+n;if(!r&&Math.abs(a)>=c||!s&&Math.abs(l)>=u)continue;let h=0,d=1;if(r){let f=a/r,g=c/Math.abs(r);h=Math.max(h,f-g),d=Math.min(d,f+g)}if(s){let f=l/s,g=u/Math.abs(s);h=Math.max(h,f-g),d=Math.min(d,f+g)}if(h<d-1e-10)return!1}return!0}function Ar(i,e,t=!1){if(!En(e.x,e.z,t))return[];if(Ml(i,e,t))return[e];let n=t?.19:.66,r=[{x:i.x,z:i.z,u:0,v:0,c:0,f:0}],s=new Set,o=new Map;for(let a=0;a<11500&&r.length;a++){let l=0;for(let h=1;h<r.length;h++)r[h].f<r[l].f&&(l=h);let c=r[l];r[l]=r[r.length-1],r.pop();let u=c.u*500+c.v;if(!s.has(u)){if(s.add(u),At(c,e)<n*1.6&&Ml(c,e,t)){let h=[e];for(;c.prev;)h.push({x:c.x,z:c.z}),c=c.prev;let d=[],f=i;for(;h.length;){let g=0;for(;g<h.length-1&&!Ml(f,h[g],t);)g++;f=h[g],d.push(f),h.length=g}return d}for(let[h,d]of[[1,0],[-1,0],[0,1],[0,-1],[-1,1],[1,1],[-1,-1],[1,-1]]){let f=c.u+h,g=c.v+d,x=i.x+f*n,p=i.z+g*n,m=f*500+g;if(s.has(m)||!En(x,p,t)||!Ml(c,{x,z:p},t))continue;let y=c.c+Math.hypot(h,d)*n;y>=(o.get(m)??1/0)||(o.set(m,y),r.push({x,z:p,u:f,v:g,c:y,f:y+Math.hypot(x-e.x,p-e.z)*1.034,prev:c}))}}}return[]}function Es(i=!1,e=-1){return{version:2,home:i,choice:e,x:i?-3:-9.45,z:i?.5:36.4,angle:i?2.9:Math.PI,yaw:0,mins:i?346:1112,money:40,step:0,room:!1,call:!1,job:"none",meal:!1,ticket:!1,view:!1}}function Rs(i){return i.home?"home":i.room?i.call?i.job==="none"?"vinyl":i.job==="carry"?"motel":null:"phone":"motel"}var $n=(i,e)=>e==="home"?uh[i.step]:gn[e],Cs=(i,e)=>e==="motel"&&i.job==="carry"?"Livrer les disques au motel":$n(i,e)?.task||"Explorer Miraluz";function wr(i,e){let t=n=>{i.money-=n};if(i.home)return!1;if(e==="motel"&&!i.room&&i.money>=24)t(24),i.room=!0;else if(e==="phone"&&i.room&&!i.call)i.call=!0;else if((e==="carry"||e==="auto")&&i.call&&i.job==="none")i.job=e,e==="auto"&&(t(-8),i.mins+=18);else if(e==="deliver"&&i.job==="carry")i.job="done",t(-12);else if(e==="diner"&&!i.meal&&i.money>=6)i.meal=!0,t(6),i.mins+=6;else if(e==="station"&&!i.ticket&&i.money>=10)i.ticket=!0,t(10);else if(e==="pier"&&!i.view)i.view=!0;else return!1;return!0}var hh=["Maman n\u2019a pas cru ton histoire de cl\xE9s.","Ta s\u0153ur a compris que tu cachais quelque chose.","Maman a promis de rentrer avec Ruth."],np=[[["Maman","Attends. Ta s\u0153ur reste avec moi. Tu peux r\xE9p\xE9ter ce que le type de la station voulait ce matin ?"],["Jayley","\u2026 C\u2019\xE9tait pas la station."],["Ta s\u0153ur","On sait, Jay. On voulait juste que tu nous le dises."]],[["Ta s\u0153ur","Maman croit que je vais chercher un crayon. Alors t\u2019as trente secondes. C\u2019\xE9tait qui, le type au t\xE9l\xE9phone ?"],["Jayley","Quelqu\u2019un qui voulait me faire peur."],["Ta s\u0153ur","\xC7a a march\xE9 sur moi. La prochaine fois, fais-moi rire apr\xE8s."]],[["Maman","Je suis rentr\xE9e avec Ruth. Elle a pris deux rues de plus pour v\xE9rifier que personne ne nous suivait."],["Jayley","Tu lui diras merci."],["Maman","Je lui dirai quand elle aura fini de piquer dans ton g\xE2teau. Tu as un toit, au moins ?"],["Jayley","Chambre douze. Et la mer, si je me penche beaucoup."]]];function Eo(i){return i?.version===2&&Number.isInteger(i.step)&&i.step>=0&&i.step<5&&Number.isInteger(i.choice)&&i.choice>=(i.home&&i.step>=4||i.call?0:-1)&&i.choice<3&&[i.x,i.z,i.mins,i.yaw,i.angle,i.money].every(Number.isFinite)&&En(i.x,i.z,i.home)&&["auto","carry","none","done"].includes(i.job)&&(!i.call||i.room)&&(!i.home||!i.room)&&(i.job==="none"||i.call)&&i.money===40-24*i.room-6*i.meal-10*i.ticket+(i.job==="auto"?8:i.job==="done"?12:0)}function ip(){let i=new pt,e=new Ht,t={};function n(f,g,x,p,m,y,_,b=i){let S=new lt(e,t[_]??=new Rt({color:_}));return S.scale.set(p,m,y),S.position.set(f,g,x),b.add(S),S.castShadow=S.receiveShadow=!0,S}let r=10180152,s=5254697,o=16770477,a=2389111,l=13121832;n(0,-.24,0,12.3,.46,7.3,s);for(let f=0;f<24;f++)for(let g=0;g<14;g++)n(f/2-5.75,-.035,g/2-3.25,.497,.07,.497,f<10?[13142357,12090442][f%2]:[15320215,5470324][(f+g)%2]);for(let f=0;f<48;f++)n(f/4-5.875,1.35,-3.56,.248,2.7,.18,f%2?r:11233350);for(let f of[-3.6,2.4]){n(f,1.65,-3.41,2.6,1.7,.14,s),n(f,1.65,-3.3,2.42,1.55,.1,10082012);for(let g=-1;g<2;g++)n(f+g*.72,1.25,-3.23,.86,.81,.04,4351096).rotation.z=.76;n(f,1.1,-3.17,2.45,.42,.04,a),n(f,1.68,-3.12,.07,1.55,.07,o),n(f,1.7,-3.12,2.43,.07,.07,o)}n(-1,1,-2,.15,2,3,s),n(-1,.52,2.55,.15,1.04,1.9,s),n(-4.75,.28,-1.45,1.85,.56,3,o),n(-4.75,.63,-2.46,1.34,.2,.6,16774106),n(-4.75,.58,-1.12,1.91,.16,2.05,a);for(let f=0;f<5;f++)n(-4.75,.67,-1.85+f*.35,1.91,.02,.055,15706188);n(-2.78,.41,-2.42,1.6,.82,1,r),n(-2.75,.88,-2.3,.65,.1,.76,1200485).rotation.y=-.2,n(-4.6,.02,1.75,2.6,.03,2,10763818);for(let f of[1,2.5])n(-4.6,.042,f,2.55,.02,.08,o);n(-5,.32,1.6,1.25,.57,.76,3752245);for(let f of[-5.35,-4.65])n(f,.33,1.6,.09,.59,.79,s);n(.12,1,-2.56,1.3,2,1.25,o),n(.6,1.22,-1.9,.09,.5,.1,s);for(let f=0;f<5;f++)n(1.34+f*.74,.5,-2.65,.71,1,1,r),n(1.34+f*.74,.75,-2.12,.24,.055,.05,s);n(2.82,1.04,-2.65,3.8,.12,1.12,o),n(2,.78,-.5,2.25,.15,1.25,r);for(let f of[1.1,2.9])for(let g of[-1,0])n(f,.39,g,.11,.78,.11,s);for(let f of[1.56,2.3])n(f,.98,-.38,.22,.26,.22,o),n(f,1.12,-.38,.16,.01,.16,s);n(5.3,.55,-1.36,1.2,1.1,1.2,r),n(5.25,1.2,-1.36,.63,.22,.58,l),n(5.25,1.39,-1.51,.85,.17,.22,l),n(5.88,1.15,1.7,.18,2.3,1.65,a),n(5.73,1,2.2,.17,.15,.15,o);function c(f,g,x,p,m){let y=new pt;i.add(y),y.position.set(f,0,g);let _=14256990,b=(...S)=>n(...S,y);y.feet=[];for(let S of[-1,1])y.feet.push(b(S*.135,.36,0,.24,.72,.28,2507101)),b(S*.135,.095,.04,.255,.18,.4,o),b(S*.33,.97,0,.16,.61,.23,_),m&&b(S*.33,1.1,0,.18,.4,.27,x);b(0,1,0,.54,.67,.34,x),b(0,1.55,0,.43,.45,.4,_),b(0,1.8,0,.52,.2,.47,p),b(0,1.57,-.18,.52,m?.67:.51,.19,p);for(let S of[-1,1])b(.11*S,1.6,.21,.05,.05,.02,s);return m||b(0,1.47,.22,.23,.06,.03,p),y.scale.setScalar(m?.91:1),y}let u=c(-1.72,-1.7,15375657,6895902,1),h=c(2,-1.68,a,s,1);h.visible=!1;let d=new Map;for(let f of i.children.slice())if(f.isMesh){f.updateMatrix();let g=f.geometry.clone().applyMatrix4(f.matrix),x=d.get(f.material)||[];d.set(f.material,x),x.push(g),i.remove(f)}for(let[f,g]of d){let x=new lt(br(g),f);x.receiveShadow=!0,x.castShadow=!0,i.add(x)}return{root:i,mom:h,sis:u}}var Xv="Une photo de vous trois au lac, gliss\xE9e devant un dessin de la maison. Au dos, ta s\u0153ur a \xE9crit \xAB Pour que tu te rappelles qui a pris la photo. \xBB",rp=["La station. Ils retrouvent plus les cl\xE9s.","Un type qui voulait savoir d\u2019o\xF9 je tiens mon charme. J\u2019ai prot\xE9g\xE9 ta vie priv\xE9e.","Il conna\xEEt tes horaires. Il veut que je sache que vous \xEAtes encore l\xE0 quand je serai parti."],sp=["Tu viens de leur dire de me laisser en dehors de \xE7a.","T\u2019as deux minutes pour en trouver une meilleure.","Je rentrerai avec Ruth. Appelle ce soir, m\xEAme si c\u2019est pour me dire que t\u2019as peur."],qv=["Ta m\xE8re range sa tasse encore pleine. Elle te laisse ouvrir la porte.","Ta s\u0153ur rit, puis te serre le bras quand maman se retourne.","Ta m\xE8re note un deuxi\xE8me num\xE9ro au dos du billet te prend contre elle."];function op(i,e){return[[["Ta s\u0153ur","Si maman demande, t\u2019\xE9tais d\xE9j\xE0 r\xE9veill\xE9. Ouvre le carnet. Doucement."],["Le cadeau",Xv],["Jayley","T\u2019as encore mis ton doigt devant l\u2019objectif."],["Ta s\u0153ur","T\u2019auras qu\u2019\xE0 revenir en faire une autre."]],[["Le sac","Un jean, deux t-shirts, ton carnet. Dans la poche int\xE9rieure, un aller simple pour Miraluz et 40 dollars. Tu entends les cl\xE9s de maman."]],[["Maman","Il te reste combien, une fois le car pay\xE9 ?"],["Jayley","Quarante."],["Maman","Et pour revenir ?"],["Jayley","Tu pourrais au moins attendre que je parte avant de me faire revenir."],["Maman","Elle te tend ses pourboires. Tu lui refermes les doigts dessus."],["Jayley","Garde \xE7a pour son dossier d\u2019inscription."],["Maman","Alors appelle ce soir. M\xEAme si t\u2019as rien \xE0 raconter."]],[["Une voix famili\xE8re","T\u2019as oubli\xE9 un truc, Parker."],["Jayley","J\u2019ai rendu les cl\xE9s hier."],["La voix","Ta m\xE8re finit \xE0 cinq heures le jeudi. C\u2019est long, le chemin du retour \xE0 pied."],["Jayley","Tu la laisses en dehors de \xE7a."]],[["Sur le seuil",qv[e]],["Ta s\u0153ur","H\xE9, Jay ! La prochaine photo, c\u2019est toi qui la prends."]]][i]}var{abs:an,min:Er,max:Rr,sin:Tl,cos:Yv,hypot:Sl,sqrt:jv,PI:Cr,exp:ci}=Math,Iy=2*Cr,Zv=1.69,ap=4.48,fh=9.81;function ft(i,e,t){let n=tt((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Ps(i,e){return Er(an(i)-6,an(e-17)-4.5,an(e+19.75)-4.25,Rr(an(an(i)-27.18)-2.11,-19.75-e,e-17))}function Pi(i,e,t=!1){if(t)return 0;let n=Ps(i,e);return n<-.085?-.115:n<.118?.027:0}function ph(i){if(i.home)return 0;let e=Ps(i.x,i.z);return-.115+.115*ft(-.23,.23,e)}function Ro(i){return{vx:0,vz:0,speed:0,facing:i.angle,base:ph(i),y:ph(i),vy:0,turn:0,phase:.22,duty:.6,stride:1.45,effort:0,pace:0,tilt:0,bank:0,brake:0,airborne:!1,load:0,landing:0,cooldown:0,travel:0,windup:0,flight:0,airTime:0,vault:null,events:[],takeoff:0,leg:1,jumpSpeed:0,walked:0,braced:0}}function mh(i){!i.airborne&&!i.vault&&(i.vx=i.vz=i.speed=0,i.windup=0,i.load=0)}function gh(i,e=Tl(i.angle),t=Yv(i.angle)){if(i.home||an(e)<.73||an(t)>.58)return null;let n=Math.sign(e);for(let r of Tr){let s=n*(r[0]-i.x);if(s<.644||s>1.67||an(r[1]-i.z)>.952)continue;let o=r[0]+1.2*n;if(!En(o,i.z))continue;let a=!0;for(let c=1;c<=28&&a;c++){let u=vt(i.x,o,c/28);for(let h of ws)if((h[0]!==r[0]||h[1]!==r[1])&&an(h[0]-u)<h[2]*.5+.32&&an(h[1]-i.z)<h[3]*.5+.32){a=!1;break}}let l=Rr(0,.866-s);if(a&&En(i.x-n*l,i.z))return{from:i.x,to:o,d:n,bench:r[0],z:i.z,back:l}}return null}function lp(i,e){return e.home||i.airborne||i.windup>0||i.cooldown>0||i.vault?!1:(i.vault=gh(e),i.windup=i.vault?.116:i.speed>2?.084:.143,i.prep=i.windup,i.leg=i.phase>.5?-1:1,i.jumpSpeed=i.speed,i.load=0,i.vault&&(i.vx=i.vz=0,i.facing=i.vault.d*Cr/2),!0)}function dh(i,e,t,n){if(!En(i,e,t.home))return!1;if(!t.home&&n){for(let r of n)if(an(i-r.x)<1.238&&an(e-r.z)<2.732&&(an(t.x-r.x)>=1.238||an(t.z-r.z)>=2.732))return!1}return!0}function Jv(i,e,t,n){let r=e.x,s=e.z,o=e.angle,a=i.speed,l=n.point,c=l?l.x-e.x:n.x||0,u=l?l.z-e.z:n.z||0,h=Sl(c,u),d=l?1:tt((h-.11)/.89,0,1),f=e.home?1.98:n.run||l?ap:Zv,g=f*d,x=h>1e-4?Math.atan2(c,u):e.angle;if(l&&(g=Er(g,jv(2*(n.final?14:23)*h))),i.vault){if(e.angle=Cn(e.angle,i.vault.d*Cr/2,1-ci(-27*t)),i.airborne){let S=Er(1,(i.airTime+t)/i.flight),{from:A,to:R,bench:C,z:v}=i.vault,M=A-i.vault.back*i.vault.d;e.x=vt(M,R,ft(0,1,S))+(C-(M+R)*.5)*Tl(Cr*S)**2,e.z=v}}else{let S=l?h>1e-10:h>1e-4&&d>.001,A=S?c/h:0,R=S?u/h:0;if(l){let B=a+tt(g-a,-22*t,12*t),F=Er(h,B*t);i.vx=A*F/t,i.vz=R*F/t}else{let B=A*i.vx+R*i.vz,G=(!S||B<0||g<a?16.8:a<1.6?12.4:8.7)*t;i.airborne&&(G=t*(S?3.6:.55));let D=A*g-i.vx,N=R*g-i.vz,I=Er(1,G/Rr(1e-8,Sl(D,N)));i.vx+=D*I,i.vz+=N*I}let C=e.x+t*i.vx,v=e.z+t*i.vz,M=l?null:n.cars;if(dh(C,v,e,M)?(e.x=C,e.z=v):(dh(C,e.z,e,M)?e.x=C:i.vx=0,dh(e.x,v,e,M)?e.z=v:i.vz=0),S){let B=Sl(i.vx,i.vz)>.46?Math.atan2(i.vx,i.vz):x,F=i.airborne?3.8:l?15:a>2.6?9.8:13.6;an(Cn(B,x,1)-B)>2.35&&!i.airborne&&(B=x);let G=Cn(e.angle,B,1-ci(-(l?19:16)*t));e.angle+=tt(G-e.angle,-F*t,F*t)}i.facing=x}let p=Sl(e.x-r,e.z-s);i.walked+=p,i.speed=p/t,i.base=ph(e);let m=(i.speed-a)/t,y=(e.angle-o)/t;if(i.turn+=(y-i.turn)*(1-ci(-13*t)),i.bank+=(tt(-i.turn*i.speed*.021,-.245,.245)-i.bank)*(1-ci(-11*t)),i.tilt+=(tt(m*.011,-.14,.135)-i.tilt)*(1-ci(-12*t)),i.brake+=(tt(-m*.063,0,1)-i.brake)*(1-ci(-17*t)),i.braced+=(tt(d-i.speed/f,0,1)-i.braced)*(1-ci(-11*t)),i.landing=Rr(0,i.landing-t),i.cooldown=Rr(0,i.cooldown-t),i.windup>0){i.windup=Rr(0,i.windup-t);let S=1-i.windup/i.prep;if(i.load=Tl(S*Cr)*.76+Tl(Cr*.5*S)*.24,i.vault&&(e.x=i.vault.from-i.vault.d*i.vault.back*ft(0,1,S)),!i.windup){i.airborne=!0,i.airTime=0,i.takeoff=i.base,i.y=i.base,i.jumpSpeed=Rr(i.jumpSpeed,i.speed);let A=e.x<-11.2&&e.x>-13.1&&[41.88,32.66,27.35].some(R=>an(R-e.z)<2.1);i.launch=i.vault?3.67:A?2.45:3.02+.235*Er(1,i.jumpSpeed/ap),i.vy=i.launch,i.flight=2*i.launch/fh,i.events.push({kind:"push",x:e.x,z:e.z,energy:.62})}}if(i.airborne){if(i.airTime+=t,i.vy=i.launch-fh*i.airTime,i.y=i.takeoff+(i.launch-.5*fh*i.airTime)*i.airTime,i.travel=tt(i.airTime/i.flight,0,1),i.load*=ci(-t*39),i.vy<0&&i.y<=i.base+1e-5){let S=tt(-i.vy/3.3,.52,1.22);i.vault&&(e.x=i.vault.to,e.z=i.vault.z,i.vx=i.vault.d*Er(2.5,i.jumpSpeed),i.vz=0),i.y=i.base,i.vy=0,i.airborne=!1,i.vault=null,i.travel=0,i.landing=.285,i.cooldown=.225,i.phase=i.leg===1?.018:.518,i.events.push({kind:"land",x:e.x,z:e.z,energy:S})}}else i.y=i.base;let _=ft(1.82,3.8,i.speed),b=ft(.025,.75,i.speed);if(i.pace+=(_-i.pace)*(1-ci(-t*12)),i.effort+=(b-i.effort)*(1-ci(-t*(b>i.effort?16:14))),i.stride=vt(1.47,2.89,i.pace)*vt(.66,1,ft(.32,1.55,i.speed)),i.duty=vt(.59,.325,i.pace),!i.airborne&&i.windup===0){let S=i.phase;i.phase+=p/i.stride,Math.floor(i.phase*2)!==Math.floor(S*2)&&i.speed>.34&&i.landing<.13&&i.events.push({kind:"step",x:e.x,z:e.z,energy:.45+.5*i.pace,foot:i.phase>=1?1:-1}),i.phase%=1}}function cp(i,e,t,n={}){let r=Math.max(1,Math.ceil(t*120)),s=t/r;if(s<=0)return 0;let o=i.walked;for(let a=0;a<r;a++)Jv(i,e,s,n);return(i.walked-o)/t}var Ls=i=>i.landing>0?Math.sin(Cr*((.285-i.landing)/.285)**.61):0;function Kv(i,e,t){let{kind:n,x:r,z:s,energy:o,foot:a}=i,l=n==="land",c=Pi(r,s,e)<0,u=Math.floor(t*(l?.32:.19)),h=new Float32Array(u),d=0,f=0,g=a===1?73:175,x=(e?135:c?85:98)+(a===1?5:-4);for(let p=0;p<u;p++){g=Math.imul(g,1664525)+1013904223>>>0;let m=g/2147483648-1,y=p/t;d+=(m-d)*.11,f+=(d-f)*.15;let _=Math.sin(6.283*(y*x*.68+1.6*(1-Math.exp(-41*y))))*.32+f,b=(.45*m+d)*Math.exp(-81*y),S=_*Math.exp(-(l?24:36)*y)+b*.49,A=y-(l?.047:.033);A>0&&(S+=Math.min(A*470,1)*(f*.65+(m*.13+d*.68)*(c?1.32:.78))*Math.exp(-A*(l?24:49))),h[p]=S*Math.min(1,y*900)*o*(l?.91:n==="push"?.51:.59)}return h}function up(){let i,e,t,n=0,r=!1,s=[130.81,164.81,196,246.94,110,130.81,164.81,196,87.31,110,130.81,164.81,98,123.47,146.83,196];function o(S,A=.14,R=.06,C="sine",v=0){if(!i||!r)return;let M=i.createOscillator(),B=i.createGain(),F=i.currentTime+v;M.type=C,M.frequency.value=S,M.connect(B).connect(e),B.gain.setValueAtTime(1e-4,F),B.gain.exponentialRampToValueAtTime(R,F+.017),B.gain.exponentialRampToValueAtTime(1e-4,F+A),M.start(F),M.stop(F+A+.01)}let a=new Map;function l(S,A){if(!r||!i)return;let R=i.createBufferSource(),C=i.createGain(),v=[S.kind,A?"wood":Pi(S.x,S.z)<0?"road":"slab",S.foot].join("/");if(!a.has(v)){let M=Kv({...S,energy:1},A,i.sampleRate),B=i.createBuffer(1,M.length,i.sampleRate);B.getChannelData(0).set(M),a.set(v,B)}R.buffer=a.get(v),R.playbackRate.value=.965+Math.random()*.07,C.gain.value=S.energy*.91,R.connect(C).connect(e),R.start()}let c,u,h,d,f=!1;async function g(){if(!i||f)return;f=!0;async function S(A){let R=await fetch(A);return i.decodeAudioData(await R.arrayBuffer())}try{c=await S(window.nsgrEngine||"art/moteur.wav"),u=await S(window.nsgrDoor||"art/portiere.wav")}catch{f=!1}}function x(){if(!r||!u)return;let S=i.createBufferSource();S.buffer=u,S.connect(e),S.start()}function p(S){if(!r||!S||document.hidden){h&&(d.gain.setTargetAtTime(1e-4,i.currentTime,.028),h.stop(i.currentTime+.17),h=null);return}c&&(h||(h=i.createBufferSource(),h.buffer=c,h.loop=!0,d=i.createGain(),d.gain.value=0,h.connect(d).connect(e),h.playbackRate.value=.58,h.start()),h.playbackRate.setTargetAtTime(.23+S.rev/2210,i.currentTime,.038),d.gain.setTargetAtTime(.6+S.rev/5555,i.currentTime,.06))}function m(){if(!r||document.hidden||h)return;let S=n%16,A=Math.floor(n/16)%4*4;if([0,3,6,9,10,14].includes(S)&&o(s[A]*.5*(S===6||S===14?2:1),.29,.135,"triangle"),[2,8,13].includes(S))for(let R of[1,2,3])o(s[A+R]*2,S===8?.55:.24,.038,"sine",.007*R);S%4===0&&o(56,.17,.19),(S===4||S===12)&&(o(190,.101,.038,"triangle"),o(323,.105,.026,"triangle")),(n%32===22||n%32===25||n%32===29)&&o(s[A+n%4]*4,.44,.03,"sine"),n++}function y(){try{i||(i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.connect(i.destination),t=setInterval(m,164)),i.resume(),r=!r,e.gain.value=r?.57:0,r?(o(620),g()):p(null)}catch{r=!1}return r}function _(){for(let S=0;S<3;S++)o(489,.12,.064,"sine",S*.151),o(623,.12,.046,"sine",S*.151)}function b(){o(560,.12,.072,"sine"),o(810,.19,.05,"sine",.072)}return{toggle:y,ring:_,blip:b,tone:o,impact:l,door:x,motor:p,on:()=>r}}var{cos:Ii,sin:ui,abs:Ke,sign:hp,PI:Hn,max:Co,min:Al,exp:El,hypot:fp,tan:$v}=Math,Rl=2*Hn,Qv=["Vela GT","Marino","Altair","Belmont","Vela S","Marino LX"],Cl=["#d24732","#78c8bb","#527e9f","#edb15c","#dc5939","#569985"],xh=i=>Qv[i.type]||"Santa Velora",dp=i=>Math.round(Ke(i.speed)*3.6),pp=ws.filter(i=>!xn.includes(i)||i===xn[0]).map(([i,e,t,n])=>({x:i,z:e,w:t*.5,l:n*.5})),Pr=(i,e,t,n)=>vt(i,e,1-El(-n*t)),wl=(i,e,t)=>i+tt(e-i,-t,t);function Is(i,e,t){let n=Ii(i.angle),r=ui(i.angle);return{x:i.x+n*e+r*t,z:i.z-r*e+n*t}}function Li(i,e,t=.99,n=2.46,r=0){let s=i.x-e.x,o=i.z-e.z;if(Ke(s)>t+n+3+r||Ke(o)>t+n+3+r)return!1;let a=i.angle,l=e.angle||0,c=Ii(a),u=ui(a),h=Ii(l),d=ui(l),f=Ke(c*h+u*d),g=Ke(u*h-c*d),x=1+r,p=2.48+r;return Ke(s*c-o*u)<x+t*f+n*g&&Ke(s*u+o*c)<p+t*g+n*f&&Ke(s*h-o*d)<t+x*f+p*g&&Ke(s*d+o*h)<n+x*g+p*f}function Po(i,e,t=!0){let n=Ke(Ii(i.angle)),r=Ke(ui(i.angle));if(Ke(i.x)+n+r*2.48>31.5||Ke(i.z)+r+n*2.48>49.13)return"limite";for(let s of pp)if(Li(i,s,s.w,s.l))return"fixe";for(let s of e.fleet)if(s&&i.id!==s.id&&Li(i,s))return"stationnement";if(t){for(let s of e.traffic)if(Li(i,s))return"circulation"}for(let s of[-.79,.79])for(let o of[-1.47,1.47]){let a=Is(i,s,o);if(Ps(a.x,a.z)>1.12)return"trottoir"}return""}function _h(i){for(let e of i.fleet)if(e){let t=xn[e.id],n=Ke(Ii(e.angle)),r=Ke(ui(e.angle));t[0]=e.x,t[1]=e.z,t[2]=1.98*n+4.91*r,t[3]=4.91*n+1.98*r}}function ey(){for(let[i,e]of Rn.entries())Object.assign(xn[i],e)}function mp(i){let[e,t,,,n]=Rn[i];return{x:e,z:t,type:n,id:i,angle:e<0?Hn:0,speed:0,steer:0,spin:0,slip:0,omega:0,roll:0,pitch:0,y:-.114,brake:!1,hand:!1,rev:850,gear:1,reverseTimer:0,cool:0,impact:0,launch:0,assist:0,slide:0}}function Pl(i){ey();let e={fleet:[null,...Rn.slice(1).map((t,n)=>mp(n+1))],traffic:[],seat:0,door:null,approach:null,events:[],clock:0,view:0,look:0,hold:0,orbit:0,trip:0,leaving:!1};if(!i.home&&Array.isArray(i.cars)&&i.cars.length===Rn.length-1){let t=e.fleet.map((n,r)=>{let s=i.cars[r-1];return!n||!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite)||Ke(s[2])>Rl+.001?n:{...n,x:s[0],z:s[1],angle:s[2]}});if(t.some(n=>n&&Po(n,{fleet:t},!1))||(e.fleet=t),_h(e),Number.isInteger(i.seat)&&e.fleet[i.seat]){e.seat=i.seat,e.view=i.viewCar===1?1:0,e.trip=tt(Number(i.trip)||0,0,1e6);let n=e.fleet[e.seat];Ke(n.x)>3.72&&Ke(n.x)<5.25&&Ke(ui(n.angle))<.035&&Ii(n.angle)*n.x>0&&(n.assist=1),Ll(i,n),i.yaw=Hn-i.angle}}if(!i.home&&!e.seat&&!En(i.x,i.z)){let t=null;for(let n=.22;n<6&&!t;n+=.23)for(let r=0;r<6.28;r+=.42){let s=i.x+Ii(r)*n,o=i.z+ui(r)*n;if(En(s,o)){t={x:s,z:o};break}}Object.assign(i,t||{x:-9.45,z:36.4})}for(let t=0;t<4;t++){let n=t%2?-1:1,r={x:n*1.85,z:-42+t*26,dir:n,v:0,angle:n===1?0:Hn,cruise:5.72+t*.55};for(let s=0;s<90&&(e.fleet.some(o=>o&&Li(o,r,1,2.48,.5))||e.traffic.some(o=>Li(r,o,1,2.48,1))||At(i,r)<4);s++)r.z=(r.z+49)%94-47;e.traffic.push(r)}return e}function vh(i){return!!i&&(i.home?Eo(i):Eo({...i,x:-9.45,z:36.4})&&Number.isFinite(i.x)&&Number.isFinite(i.z)&&Ke(i.x)<=31.5&&Ke(i.z)<=49)}function gp(i,e){return e.door?null:i.home?Eo(i)?{...i}:null:!e.seat&&!Eo(i)||!vh(i)?null:{...i,seat:e.seat,trip:e.trip,viewCar:e.view,cars:e.fleet.slice(1).map(t=>[t.x,t.z,t.angle%Rl])}}function Ll(i,e){i.x=e.x,i.z=e.z,i.angle=e.angle}function xp(i,e){return e.traffic.some(t=>Ke(i.x-t.x)<1.36&&Ke(i.z-t.z)<3.15)}function _p(i,e,t){let n=[];for(let r of[1,-1])for(let s of[1.64,1.94,2.41,2.92,3.44])for(let o of[.21,-.57,.79]){let a=Is(i,s*r,o);if(!En(a.x,a.z,!1,.338)||xp(a,e))continue;let l=!0;for(let c=1.03;c<s;c+=.16){let u=Is(i,c*r,o);if(pp.some(h=>Ke(h.x-u.x)<h.w+.2&&Ke(h.z-u.z)<h.l+.2)||e.fleet.some(h=>h&&h!==i&&Li(h,u,.22,.22))){l=!1;break}}l&&n.push({...a,id:i.id,side:r,rank:s-1.6+Ke(o-.21)*.7+(r===1?0:.18)+(t&&Ps(a.x,a.z)<0?1.32:0)})}return n}function vp(i,e,t=0){let n=[];for(let r of e.fleet)if(r&&(!t||t===r.id))for(let s of _p(r,e,!1))s.cost=At(i,s)+s.rank,n.push(s);n.sort((r,s)=>r.cost-s.cost);for(let r of n){let s=Ar(i,r);if(s.length)return{point:r,path:s,car:e.fleet[r.id]}}return null}function yp(i,e,t){if(i.home||e.door||e.seat||!t||At(i,t)>.54||xp(t,e))return!1;let n=e.fleet[t.id];return!n||At(n,i)>4.12?!1:(e.approach=null,e.door={in:!0,point:t,id:t.id,side:t.side,elapsed:0,f:0},e.events.push("door"),!0)}function yh(i,e){let t=e.fleet[e.seat];if(!t||e.door)return!1;if(Ke(t.speed)>.32)return e.leaving=!0,!0;t.speed=t.omega=t.slip=t.steer=0,e.leaving=!1,_h(e);let n=_p(t,e,!0).sort((r,s)=>r.rank-s.rank)[0];return n?(e.door={in:!1,point:n,id:t.id,side:n.side,elapsed:0,f:0},e.events.push("door"),!0):(e.events.push("blocked"),!1)}function ty(i,e,t){let n=e.door,r=e.fleet[n.id];n.elapsed+=t,n.f=Al(1,n.elapsed/.87);let s=n.in?n.f:1-n.f;n.in&&s>=.55&&!e.seat?(e.seat=r.id,e.trip=0,e.orbit=e.hold=0,e.look=0,r.assist=Ke(r.x)>3.72&&Ke(r.x)<5.25&&Ke(ui(r.angle))<.035&&Ii(r.angle)*r.x>0?1:0,r.launch=0,r.steer=r.speed=r.slip=r.omega=0,Ll(i,r),i.yaw=Hn-r.angle,e.events.push("start")):!n.in&&s<=.55&&e.seat&&(e.seat=0,e.view=0,e.look=0,e.orbit=0,i.x=n.point.x,i.z=n.point.z,i.angle=r.angle+n.side*Hn/2,i.yaw=Hn-i.angle,e.events.push("out")),!e.seat&&n.in&&(i.angle=Cn(i.angle,r.angle-n.side*Hn/2,1-El(-t*17))),n.f>=1&&(e.door=null,e.events.push("shut"))}function ny(i,e,t){for(let n of i.traffic){let r=(e.z-n.z)*n.dir,s=!i.seat&&Ke(e.x-n.x)<1.77&&r>-.35&&r<7;if(i.door){let c=i.door.point;Ke(c.x-n.x)<1.6&&(c.z-n.z)*n.dir>0&&(c.z-n.z)*n.dir<8&&(s=!0)}for(let c of i.traffic)c!==n&&n.dir===c.dir&&(c.z-n.z)*n.dir>0&&(c.z-n.z)*n.dir<8.5&&(s=!0);for(let c of i.fleet)c&&Ke(c.x-n.x)<4.4&&(c.z-n.z)*n.dir>0&&Li(c,{x:n.x,z:n.z+n.dir*3.35},1.23,5.55,.18)&&(s=!0);n.v=wl(n.v,s?0:n.cruise,t*(s?16:4.7));let o=n.z+n.dir*n.v*t,a=o*n.dir>48,l={x:n.x,z:a?-47*n.dir:o};if(i.fleet.some(c=>c&&Li(c,l,1,2.49,.045))||a&&(At(e,l)<5||i.traffic.some(c=>c!==n&&Li(c,l,1,3)))){n.v=0;continue}if(!i.seat&&Ke(e.x-n.x)<1.42&&r>0&&r<2.8){n.v=0;continue}n.z=l.z}}function iy(i,e,t,n){let r=e.fleet[e.seat],s=r.speed,o=Ke(s),a=e.leaving?0:tt(n.gas||0,0,1),l=e.leaving?1:tt(n.brake||0,0,1),c=r.hand=!!n.hand&&!e.leaving,u=tt(n.steer||0,-1,1);if((Ke(u)>.06||l||c)&&(r.assist=0),r.assist&&a){let B=hp(r.x),F=B*1.93,D=(B<0?Hn:0)+tt((F-r.x)*B*.192,-.45,.45);u=tt((Cn(r.angle,D,1)-r.angle)*2.72,-1,1),(r.launch>23||Ke(F-r.x)<.06&&Ke(ui(r.angle))<.014)&&(r.assist=0)}let h=.683/(1+.0055*o*o);r.steer=wl(r.steer,u*h,t*(Ke(u)>.05?2.36:3.58));let d=[5.62,4.52,5.03,4.39,5.93,4.81][r.type];r.brake=!!(c||l&&s>=-.07||a&&s<-.07||e.leaving),l&&Ke(s)<.09&&!a&&!c&&!e.leaving?r.reverseTimer+=t:(!l||a||c||s>.09)&&(r.reverseTimer=0),c||e.leaving||l&&a?r.speed=wl(s,0,t*(e.leaving?10.3:c?6.6:8.8)):l&&s>0?r.speed=Co(0,s-10.4*t*l):a&&s<0?r.speed=Al(0,s+9.84*t*a):l&&r.reverseTimer>.31?r.speed=Co(-5.65,s-(3.78+.48*s)*t*l):a?r.speed=Al(17.5,s+Co(.18,d-.016*s*s-.059*s)*a*t):r.speed=wl(s,0,(1.02+.012*s*s)*t);let f=(r.speed-s)/t,g=r.speed*$v(r.steer)/2.69*(c?1.45:1);r.omega=Pr(r.omega,tt(g,-2.36,2.36),t,c?5.4:10.1),Ke(r.speed)<.04&&(r.omega=0),r.slip=Pr(r.slip,tt(-r.omega*o*(c?.079:.014),-.72,.72),t,c?4.7:8.4),r.slide=tt((Ke(r.slip)-.078)*2.6+(c?o*.085:0),0,1);let x=r.x,p=r.z,m=r.angle,y=r.angle+r.omega*t,_=r.speed*t,b=(y+r.angle)*.5+r.slip,S=ui(b)*_,A=Ii(b)*_;r.angle=y%Rl,r.x+=S,r.z+=A;let R=Po(r,e);if(r.cool=Co(0,r.cool-t),r.impact*=El(-t*9),R){r.angle=m;let B=!Po(r,e);if(!B){r.x=x,r.z=p;for(let F of Ke(S)>Ke(A)?["x","z"]:["z","x"]){let G=r[F];r[F]+=F==="x"?S:A,Po(r,e)&&(r[F]=G)}B=fp(r.x-x,r.z-p)>Ke(_)*.75}r.omega=0,r.slip*=.68,(!B||o>3.9)&&(o>1.3&&!r.cool&&(e.events.push(R==="limite"?"edge":"bump"),r.cool=.72,r.impact=Al(1,o*.12)),r.speed=B?r.speed*.87:0,r.assist=0)}let C=fp(r.x-x,r.z-p);r.launch+=C,e.trip+=C,r.spin=(r.spin+C*hp(s||r.speed)/.338)%Rl;let v=0;for(let B of[-.81,.81])for(let F of[-1.39,1.39]){let G=Is(r,B,F);v+=ft(-.2,.15,Ps(G.x,G.z))*.02875}r.y=Pr(r.y,-.115+v,t,16),r.pitch=Pr(r.pitch,tt(-f*.0055+r.impact*.07,-.048,.074),t,9.3),r.roll=Pr(r.roll,tt(r.omega*r.speed*.0065,-.102,.102),t,7.85);let M=Ke(r.speed);r.gear=r.speed<-.07?-1:M<6.25?1:M<11.38?2:3,r.rev=Pr(r.rev,840+(r.gear===1?M*635:r.gear===2?1200+(M-6.25)*489:r.gear===3?1530+(M-11.38)*388:M*531)+a*431,t,10.38),Ll(i,r),e.hold=Co(0,e.hold-t),e.hold||(e.orbit=Pr(e.orbit,0,t,4)),i.yaw=Cn(i.yaw,Hn-r.angle+e.orbit,1-El(-t*7.8)),e.leaving&&Ke(r.speed)<.32&&yh(i,e)}function Mh(i,e,t,n={}){if(e.home||t<=0)return;let r=Math.ceil(t*120),s=t/r;for(let o=0;o<r;o++)i.door?ty(e,i,s):i.seat&&iy(e,i,s,n),ny(i,e,s),i.clock+=s}function Mp(i,e){if(!i.seat||i.door)return!1;let t=i.fleet[i.seat];for(let[n,r]of[[Rn[t.id][0],Rn[t.id][1]],[-2,27],[2,-29],[0,17],[0,-19.75],[-27.15,0],[27.15,0]]){let s={...mp(t.id),x:n,z:r,angle:n<0?Hn:0};if(!Po(s,i))return Object.assign(t,s),Ll(e,t),e.yaw=Hn-t.angle,i.leaving=!1,i.hold=i.orbit=i.look=0,_h(i),!0}return!1}function ry(){let e=new Uint8Array(1048576),t=8146,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(d){let f=Float32Array.from({length:d*d},n),g=d-1,x=(p,m)=>f[(p&g)+d*(m&g)];return(p,m)=>{let y=p*d/512,_=m*d/512,b=y|0,S=_|0,A=y-b,R=_-S;return A*=A*(3-2*A),R*=R*(3-2*R),(1-R)*((1-A)*x(b,S)+A*x(b+1,S))+R*((1-A)*x(b,S+1)+A*x(b+1,S+1))}}let[s,o,a,l,c,u]=[4,8,16,32,64,128].map(r);for(let d=0;d<512;d++)for(let f=0;f<512;f++){let g=4*(f+d*512);e[g]=255*(.78*n()+.22*u(f,d)),e[g+1]=255*(.44*s(f,d)+.26*o(f,d)+.14*a(f,d)+.09*l(f,d)+.05*c(f,d)+.02*u(f,d)),e[g+2]=255*(.49*l(f,d)+.27*c(f,d)+.16*u(f,d)+.08*n()),e[g+3]=255}let h=new _o(e,512,512,pn);return h.magFilter=$t,h.minFilter=ai,h.generateMipmaps=!0,h.wrapS=h.wrapT=Jn,h.needsUpdate=!0,h}var bh=`
#include <project_vertex>
place=(modelMatrix*vec4(transformed,1.)).xyz;
`;function sy(i,e,t){return i.customProgramCacheKey=()=>e,i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=`varying vec3 place;
`+n.vertexShader.replace("#include <project_vertex>",bh),n.fragmentShader=`varying vec3 place;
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
#include <opaque_fragment>`)},i}function bp(i){let e=new Kn(384,216,{depthBuffer:!0,stencilBuffer:!1}),t=ry(),n=new Ft,r=new O,s=new O,o={speck:{value:t},mirrorMap:{value:e.texture},mirrorVP:{value:new Xe}},a=(x,p)=>sy(x,p,o),l=a(new Rt({roughness:.93,vertexColors:!0}),"plaster"),c=0,u=!0,h=new O,d=new Vt;function f(x,p){let m=Math.min(i?.34:.46,(i?432:768)/Math.max(x,p));e.setSize(Math.max(32,Math.round(x*m)),Math.max(32,Math.round(p*m))),u=!0}function g(x,p,m,y){if(i&&!u&&c++%2===1&&h.distanceToSquared(m.position)<.4&&d.angleTo(m.quaternion)<.085)return;u=!1,h.copy(m.position),d.copy(m.quaternion),r.copy(m.position),r.y=-r.y-.23,m.getWorldDirection(s),s.y*=-1,n.position.copy(r),n.up.set(0,-1,0),n.lookAt(s.add(r)),n.projectionMatrix.copy(m.projectionMatrix),n.updateMatrixWorld(),o.mirrorVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let _=y.map(A=>A.visible),b=x.getRenderTarget(),S=x.shadowMap.autoUpdate;y.forEach(A=>A.visible=!1),x.shadowMap.autoUpdate=!1;try{x.setRenderTarget(e),x.render(p,n)}finally{x.setRenderTarget(b),x.shadowMap.autoUpdate=S,y.forEach((A,R)=>A.visible=_[R])}}return{map:t,bind:a,plaster:l,reflect:g,resize:f}}function Sp(i){let e=new wn({side:on,depthWrite:!1,uniforms:{textureN:{value:i}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
 }`}),t=new lt(new vs(201,32,20),e);return t.frustumCulled=!1,t.renderOrder=-2,t}function Lo(i,e=!1){return i.customProgramCacheKey=()=>e?"storefront":"glazing",i.onBeforeCompile=t=>{t.vertexShader=`varying vec3 place;varying vec3 outside;
`+t.vertexShader.replace("#include <project_vertex>",bh+"outside=normalize(mat3(modelMatrix)*normal);"),t.fragmentShader=`varying vec3 place;varying vec3 outside;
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
  `)},i}function Il(i){i.customProgramCacheKey=()=>"polished",i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 place;varying vec3 outside;
`+e.vertexShader.replace("#include <project_vertex>",bh+"outside=normalize(mat3(modelMatrix)*normal);"),e.fragmentShader=`varying vec3 place; varying vec3 outside;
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
  `)}}var{cos:Dl,sin:Io,PI:hi}=Math;function Tp({root:i,group:e,add:t,box:n,bar:r,bake:s,texture:o,footprint:a,shell:l,paint:c,lit:u,mobile:h}){let d=new Rt({roughness:.27,metalness:.29,vertexColors:!0,side:Bt});Il(d);let f=Lo(new Rt({color:7902366,metalness:.25,roughness:.17,transparent:!0,opacity:.48,depthWrite:!1,vertexColors:!0,side:Bt})),g=1315867,x=2303275,p=14144455,m=15764003,y=[11347994,3184518,2509159,12220984,12795945,2318683],_=[16757592,15656905,13084777,16770764,16772282,11980988],b=new Fn(1,1,1,h?20:32),S=new Mr(.207,.015,6,h?20:30),A=o(128,128,F=>{let G=F.createRadialGradient(64,64,0,64,64,64);for(let[D,N]of[[0,1],[.12,.57],[.36,.17],[.75,.033],[1,0]])G.addColorStop(D,"rgba(255,255,255,"+N+")");F.fillStyle=G,F.fillRect(0,0,128,128)});function R(F,G,D,N,I,U){let z=new Ga(new go({map:A,color:U,transparent:!0,blending:gr,depthWrite:!1}));return z.position.set(G,D,N),z.scale.set(I,I*.68,1),F.add(z),z}function C(F,G,D,...N){let I=[],U=[];for(let k of[0,1,2,0,2,3])I.push(...N[k]),U.push(k===1||k===2?1:0,k>=2?1:0);let z=new Tt;z.setAttribute("position",new it(I,3)),z.setAttribute("uv",new it(U,2)),z.computeVertexNormals(),t(F,z,0,0,0,1,1,1,G,D)}function v(F,G,D){let N=new pt,I=e(N,0,0,0);N.position.set(F*.899,.338,G);let U=(z,k,q,ee,be)=>{let ne=t(I,b,F*z,0,0,k,q,k,ee,be);return ne.rotation.z=hi/2,ne};U(0,.336,.226,1184279),U(.107,.318,.041,2302503),U(.124,.297,.016,1316122),U(.133,.222,.019,p,c),U(.148,.197,.025,2631466),t(I,S,F*.146,0,0,1,1,1,p,c).rotation.y=hi/2;for(let z=0;z<(D?14:7);z++){let k=hi*2*z/(D?14:7),q=D?.138:.115;n(I,F*.164,Io(k)*q,Dl(k)*q,.018,D?.024:.048,D?.119:.164,D?13943198:11315361,c).rotation.x=-k}U(.17,.067,.028,13485747,c),U(.188,.039,.013,4207665);for(let z=0;z<5;z++)n(I,F*.191,.051*Io(z*1.257),.051*Dl(z*1.257),.014,.016,.016,p);return s(I),{pivot:N,roll:I,z:G}}function M(F){let[G,D,,,N]=Rn[F],I=y[N],U=_[N],z=N%2===1,k=new pt,q=e(i,G,-.115,D,G<0?hi:0),ee=e(q),be=[],ne=[],W=[],se=z?1.434:1.381,_e=z?-1.127:-.916,pe=z?.419:.262;a(ee,0,0,3.54,6.52,.017);for(let ue of[-1,1])for(let J of[-1,1])a(ee,ue*.884,1.42*J,.84,1.12,.021);s(ee),n(k,0,.382,0,1.55,.411,4.59,g),n(k,0,.568,.021,1.721,.449,4.642,I,c),l(k,[[.68,.948,2.38,-2.36,.129],[.755,.967,2.37,-2.36,.136,.021],[.837,.923,2.22,-2.28,.116,.067],[.887,.851,1.13,-1.62,.145]],I,d),l(k,[[se-.04,.747,pe+.066,_e-.04,.093],[se+.014,.721,pe,_e,.1],[se+.034,.618,pe-.182,_e+.14,.12]],N===3?16769200:I,d),C(k,2503493,f,[-.815,.885,1.095],[.815,.885,1.095],[.724,se,pe],[-.724,se,pe]),C(k,2503744,f,[.818,.897,-1.679],[-.818,.897,-1.679],[-.701,se,_e],[.701,se,_e]),n(k,0,.892,-1.691,1.626,.031,.042,g),n(k,0,.892,1.095,1.61,.024,.044,g);for(let ue of[-1,1]){let J=K=>ue*K,ie=(K,de,he)=>[J(K),de,he];for(let K of[-1,1]){let de=K*1.42,he=v(ue,de,z);ne.push(he),q.add(he.pivot);for(let ye=0;ye<14;ye++){let Ue=ye/14*hi,Ee=(ye+1)/14*hi,Ie=ie(.968,.319+.402*Io(Ue),de+.419*Dl(Ue)),ze=ie(.968,.319+.402*Io(Ee),de+.419*Dl(Ee));C(k,I,d,Ie,ze,ie(.961,.756,ze[2]),ie(.961,.756,Ie[2])),r(k,Ie,ze,.029,z?p:3679013,c)}for(let ye of[-1,1])r(k,ie(.968,.319,de+ye*.419),ie(.948,.223,de+ye*.427),.026,x);n(k,J(.903),.46,K*2.091,.119,.496,.506,I,c),n(k,J(.964),.568,K*2.069,.023,.061,.421,x),n(k,J(.965),.645,K*2.174,.024,.078,.152,K>0?m:11936798,u),n(k,J(.91),.246,K*2.055,.128,.064,.444,g)}n(k,J(.88),.471,0,.136,.51,2.024,1907488),n(k,J(.927),.234,0,.088,.096,2.048,I,c),n(k,J(.975),.25,0,.011,.036,2.023,x),n(k,J(.946),.493,-.916,.041,.421,.199,I,c);let ve=z?-.292:-.796;z&&(n(k,J(.951),.51,-.649,.027,.475,.673,I,c),n(k,J(.974),.683,-.787,.03,.044,.21,p,c),n(k,J(.971),.558,-.652,.017,.041,.704,g));let me=new pt,w=e(me,0,0,0),T=.999-ve;if(me.position.set(J(.951),0,.999),n(w,0,.514,-T/2,.055,.475,T-.016,I,c),n(w,J(.031),.549,-T/2,.023,.051,T-.02,x),n(w,J(.041),.568,-T/2,.012,.014,T-.01,p,c),n(w,J(.033),.699,-T+.186,.026,.059,.207,g),n(w,J(.05),.716,-T+.186,.026,.021,.189,p,c),n(w,J(.03),.742,-T/2,.013,.019,T-.028,U,c),C(w,I,d,ie(.023,.749,-.015),ie(.023,.749,-T),ie(-.104,.894,-T),ie(-.104,.894,0)),r(w,ie(-.103,.894,-T),ie(-.104,.894,-.002),.042,z?p:g,c),C(w,2241355,f,ie(-.095,.886,-T),ie(-.104,.889,.004),ie(-.227,se-.041,pe-.977),ie(-.219,se-.041,-T+.023)),r(w,ie(-.104,.895,-T),ie(-.216,se-.023,-T+.014),.049,g),r(w,ie(-.1,.877,-.061),ie(.092,1.008,-.15),.041,x),n(w,J(.12),1.014,-.154,.181,.113,.111,I,c),n(w,J(.122),1.014,-.214,.157,.088,.021,p,f),s(w),W.push({k:ue,hinge:me}),C(k,2504260,f,ie(.838,.898,-1.513),ie(.846,.891,ve),ie(.738,se-.036,ve+.028),ie(.719,se-.036,_e+.058)),C(k,I,d,ie(.82,.887,-1.71),ie(.856,.887,-1.39),ie(.734,se,_e+.095),ie(.701,se+.01,_e-.043)),r(k,ie(.835,.894,1.061),ie(.721,se,.36+(z?.093:-.072)),.074,I,c),r(k,ie(.751,se-.018,_e),ie(.751,se-.018,pe+.06),.039,z?p:x,c),r(k,ie(.791,.907,-1.692),ie(.674,se-.013,_e+.022),.041,x),r(k,ie(.84,.898,-1.62),ie(.84,.898,ve),.042,z?p:g,c),n(k,J(.916),.779,-1.587,.025,.02,1.271,U,c),!z)for(let K=0;K<4;K++)r(k,ie(.849,.923+K*.056,-1.36+K*.091),ie(.854,.923+K*.056,-1.214+K*.091),.03,x);r(k,ie(.53,.87,1.17),ie(.579,.823,2.149),.015,4271400),n(k,J(.425),.673,-.545,.486,.548,.185,3286564).rotation.x=-.19,n(k,J(.425),1.01,-.61,.335,.207,.142,4600878),n(k,J(.425),.447,-.21,.527,.133,.672,4994096),n(k,J(.392),.765,-1.126,.648,.205,.28,2697003)}n(k,0,.889,-.32,1.636,.017,2.638,2301473),n(k,0,.722,.721,1.64,.282,.404,x),n(k,0,.844,.487,1.577,.099,.151,3286817),t(k,S,.406,.834,.271,.871,.871,.861,g).rotation.x=.268;for(let ue of[-1,1]){let J=new pt;if(J.position.z=ue*2.38,J.rotation.y=ue<0?hi:0,n(J,0,.325,0,1.813,.136,.074,x),n(J,0,.429,.016,1.938,.127,.146,z?p:I,c),n(J,0,.446,.09,1.94,.054,.03,g),n(J,0,.502,.087,1.853,.019,.02,p,c),n(J,0,.634,.012,1.847,.232,.033,g),ue===1){for(let ie=0;ie<6;ie++)n(J,0,.563+.027*ie,.039,.76,.011,.012,11512742,c);n(J,0,.64,.041,.073,.12,.02,12884820,c)}for(let ie of[-1,1])if(ue<0){n(J,ie*.585,.637,.032,.615,.169,.04,5707032);for(let ve=0;ve<4;ve++){let me=.352+ve*.149;n(J,ie*me,.64,.055,.128,.13,.017,ve===3?15295e3:9704976,u);for(let w=0;w<3;w++)n(J,ie*me,.599+.04*w,.07,.124,.014,.013,ve===3?16750113:15148818,u)}}else{for(let ve=0;ve<2;ve++)n(J,ie*(.512+.191*ve),.645,.035,.178,.135,.039,16113578,u),n(J,ie*(.512+.191*ve),.65,.057,.14,.088,.009,16773326,u);n(J,ie*.838,.645,.041,.062,.143,.026,m,u)}if(ue<0){let ie=o(256,96,(ve,me,w)=>{ve.fillStyle="#ffedcd",ve.fillRect(0,0,me,w),ve.fillStyle="#a4412d",ve.font="bold 17px sans-serif",ve.textAlign="center",ve.fillText("SANTA  VELORA",128,20),ve.fillStyle="#192e49",ve.font="bold 60px sans-serif",ve.fillText("MLZ  "+(180+F),128,77,226),ve.strokeStyle="#514c50",ve.lineWidth=7,ve.strokeRect(0,0,me,w)});t(J,new en,0,.632,.075,.459,.171,1,16777215,new _t({map:ie,vertexColors:!0}));for(let ve of[-1,1]){let me=t(J,b,ve*.656,.206,.023,.07,.169,.07,p,c);me.rotation.x=hi/2,t(J,b,ve*.656,.206,.112,.053,.013,.053,g).rotation.x=hi/2}if(!z){for(let ve of[-1,1])n(J,ve*.58,.859,-.22,.065,.132,.113,g);n(J,0,.926,-.22,1.807,.051,.172,I,c).rotation.x=.14}}k.add(J)}s(k);for(let ue of W)k.add(ue.hinge);q.add(k),q.updateWorldMatrix(!0,!0);let Te=new pt,Me=new Map,Ce=q.matrixWorld.clone().invert();q.traverse(ue=>{if(!ue.isMesh)return;Me.has(ue.material)||Me.set(ue.material,[]);let J=ue.geometry.clone();J.applyMatrix4(new Xe().multiplyMatrices(Ce,ue.matrixWorld)),Me.get(ue.material).push(J)});for(let[ue,J]of Me){let ie=new lt(br(J),ue);ie.castShadow=!ue.isMeshBasicMaterial&&ue!==f,ie.receiveShadow=!0,Te.add(ie),J.forEach(ve=>ve.dispose())}i.add(Te);let Ve=new _t({color:16726307}),j=new _t({color:16775640});for(let ue of[-1,1]){let J=new lt(new Ht(.413,.081,.017),Ve);J.position.set(ue*.503,.642,-2.463),k.add(J);let ie=new lt(new Ht(.157,.071,.02),j);ie.position.set(ue*.331,.344,-2.428),k.add(ie);let ve=R(k,ue*.52,.639,-2.491,1.31,16723730),me=R(k,ue*.62,.626,2.456,1.36,16768426),w=new lt(new en(.835,2.56),new _t({color:16722704,transparent:!0,depthWrite:!1,map:A,blending:gr}));w.rotation.x=-hi/2,w.position.set(ue*.55,.014,-2.95),q.add(w),be.push({light:J,reverse:ie,red:ve,warm:me,trail:w})}function Se(ue,J){let ie=J.seat===F,ve=J.door?.id===F?J.door:null;if(q.position.set(ue.x,ue.y,ue.z),q.rotation.y=ue.angle,q.visible=!!(ie||ve),Te.visible=!q.visible,Te.visible){Te.position.copy(q.position),Te.rotation.y=ue.angle;return}k.rotation.x=ue.pitch,k.rotation.z=ue.roll,k.position.y=ie?.0025*Io(J.clock*31)+ue.impact*.013:0;for(let me of W)me.hinge.rotation.y=ve&&me.k===ve.side?-me.k*1.04*ft(0,.29,ve.f)*(1-ft(.61,1,ve.f)):0;for(let me of ne)me.pivot.rotation.y=me.z>0?ue.steer:0,me.roll.rotation.x=ue.spin;for(let me of be)me.light.visible=ie&&ue.brake,me.reverse.visible=ie&&ue.gear===-1,me.red.visible=me.warm.visible=me.trail.visible=ie,me.red.material.opacity=ue.brake?.98:.32,me.warm.material.opacity=.57,me.trail.material.opacity=ue.brake?.825:.276}return{base:q,body:k,update:Se}}let B=Rn.map((F,G)=>G?M(G):null);return{list:B,step(F){for(let G=1;G<B.length;G++)B[G].update(F.fleet[G],F)}}}var{cos:Ap,sin:oy,PI:Qn}=Math;function wp({city:i,group:e,add:t,box:n,bar:r,rod:s,oval:o,sign:a,texture:l,paint:c,lit:u,leaf:h}){let d=1788,f=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,g=M=>M[Math.floor(f()*M.length)],x=11372640,p=1913656,m=16770758,y=5534777,_=new _t({transparent:!0,opacity:.66,depthWrite:!1,vertexColors:!0,map:l(128,128,M=>{let B=M.createRadialGradient(64,64,3,64,64,64);B.addColorStop(0,"rgba(24,16,16,1)"),B.addColorStop(.64,"rgba(24,12,16,.47)"),B.addColorStop(1,"rgba(24,12,16,0)"),M.fillStyle=B,M.fillRect(0,0,128,128)})}),b=new en;function S(M,B,F,G){t(i,b,M,.008,B,F,G,1,16777215,_).rotation.x=-Qn/2}for(let[M,B]of Vn)S(M,B,2.1,2.55);for(let[M,B]of Tr)S(M,B,1.58,3.55);for(let[M,B]of $i){S(M,B,1.22,1.22);let F=Math.sign(M);for(let D of[.14,.27,.68,.85,5.91,6.37])s(i,M,D,B,D<1?.318:.157,.052,D<1?.318:.157,x,c);let G=e(i,M,0,B,-F*Qn/2);n(G,0,2.1,.089,.455,.657,.047,p),B===31||B===-38?a(G,0,2.1,.121,.426,.618,"BUS","#175162","#fff1c6"):a(G,0,2.1,.121,.426,.618,"P","#1e6963","#f5eace")}for(let M of[-1,1]){for(let B of[22.42,11.44,-14.53,-25.1,34.81,-35]){let F=M*5.639;n(i,F,-.107,B,.451,.018,.884,1710882);for(let G=0;G<12;G++)n(i,F,-.09,B-.395+.071*G,.429,.016,.026,6838605,c);for(let G of[-1,1])n(i,F+G*.207,-.093,B,.026,.014,.865,9797994)}for(let B of[-20,17]){let F=e(i,M*5.05,0,B);s(F,0,-.106,0,.678,.025,.678,2499881),s(F,0,-.091,0,.554,.01,.554,6380114);for(let G=-3;G<=3;G++)n(F,0,-.084,G*.058,.46-.054*Math.abs(G),.012,.025,3352626)}for(let B=0;B<264;B++){let F=M*(5.34+f()**1.9*4.4),G=f()*92-46,D=Math.abs(F)<6.13||Math.abs(G-17)<4.5||Math.abs(G+19.75)<4.24?-.099:.009,N=t(i,b,F,D,G,.014+f()*.034,.04+f()*.089,1,g([10380342,12814667,6902316,6436644,8218946,13152123]));N.rotation.order="YXZ",N.rotation.x=-Qn/2,N.rotation.y=f()*Qn}}for(let[M,B,F,G]of[[-13,11.09,0,"OCEAN  DR"],[13,11.41,0,"PALM  AVE"],[-13,-14.48,Qn,"PALM  AVE"],[13,-25.99,0,"MAR\xC9A  ST"]]){let D=-Math.sign(M),N=e(i,M,3.05,B,F),I=D*Ap(F);r(N,[0,.33,0],[I*1.72,.33,0],.053,p),n(N,I*.89,.024,0,1.57,.395,.092,p),a(N,I*.89,.024,.052,1.54,.37,G,"#17493f","#fffddb")}function A(M,B,F,G){n(M,B,.315,F,G,.51,.42,13085573),n(M,B,.56,F,G+.09,.118,.485,m),n(M,B,.617,F,G-.07,.043,.388,4468511);for(let D=0;D<G*18;D++){let N=B+(f()-.5)*(G-.12),I=F+(f()-.5)*.37,U=.22+f()*.487,z=o(M,N,.56+U*.41,I,.181,U,.122,g([2638381,2774327,y,6782258,9741379]));if(z.rotation.z=f()*1.34-.67,z.rotation.x=(I-F)*3.2,D%2===0){let k=g([13643084,16744833,15483703,14703436]);for(let q=0;q<3;q++)o(M,N+Ap(q*2)*.049,.51+U,I+oy(q*2)*.056,.099,.085,.075,k)}}}let R=new _t({transparent:!0,opacity:.56,blending:gr,depthWrite:!1,vertexColors:!0,side:Bt,map:l(128,128,M=>{let B=M.createRadialGradient(64,64,0,64,64,63);for(let[F,G]of[[0,1],[.12,.64],[.36,.27],[.71,.075],[1,0]])B.addColorStop(F,"rgba(255,244,221,"+G+")");M.fillStyle=B,M.fillRect(0,0,128,128)})});function C(M,B,F,G,D,N,I){t(M,b,B,F,G,D,N,1,I,R)}function v([M,B,F,G,D,N],I,U,z,k,q){let ee=N==="depot",be=N==="motel",ne=N==="diner";for(let W of[-1,1]){let se=W*(G/2-.63);if((ee||be||N==="cinema")&&A(I,W*(G/2-2.27),.249,3.01),W===1)for(let pe of[.36,.42,.48])n(I,0,pe,.031,G,.035,.092,U);let _e=e(I,W*G/2,0,-F/2,W*Qn/2);for(let pe of[.38,.46,.54,2.75,2.88])n(_e,0,pe,.071,F,.063,.071,U);n(_e,-F*.31,1.591,.108,1.39,2.413,.119,5654340),n(_e,-F*.31,1.535,.18,1.229,2.354,.063,U),n(_e,-F*.31+.42,1.39,.249,.09,.19,.09,x,c);for(let pe=0;pe<7;pe++)n(_e,-F*.31,.619+pe*.044,.228,.678,.029,.036,p);for(let pe of[-1,1])s(_e,pe*(F*.5-.51),D*.5,.108,.107,D,.107,x,c);if(ee||be||ne||N==="cinema"){let pe=be?"PALMERA":ee?"SANTA VELORA":ne?"Bluebird":"CINE  MIRAMAR",Te=be?"MOTOR LODGE    \u2022    POOL    \u2022    A/C":ee?"INTERCITY    \u2022    TICKETS    \u2022    PARCELS":ne?"BURGERS    \u2022    PIE    \u2022    COFFEE":"TWO SHOWS NIGHTLY",Me=be?"#923544":ee?"#224861":ne?"#b03437":"#7b2c37";n(_e,1,1.665,.134,6.32,1.845,.156,7950404),a(_e,1,1.88,.221,6.17,1.206,pe,Me,"#fff0c8",ne||be?"script":"neon"),a(_e,1,1.031,.221,6.17,.412,Te,"#f9d59d",Me)}if(ee||be){let pe=k+W*1.28;n(I,pe,2.16,.192,.15,.78,.27,p),s(I,pe,2.16,.38,.149,.56,.149,16769697,u);for(let Te of[-1,1])s(I,pe,2.16+Te*.3,.38,.211,.098,.211,x,c);C(I,pe,2.16,.51,1.1,1.42,16751185)}N!=="bar"&&(n(I,se,2.11,.425,.158,1.06,.105,p),r(I,[se,2.12,.42],[se,2.89,q-.149],.055,x,c))}for(let W=-G/2+.63;W<G/2;W+=1.02)n(I,W,2.83,q/2,.043,.063,q-.024,7557445),(be||ne||N==="cinema")&&(o(I,W,2.89,q+.099,.089,.089,.092,16770743,u),C(I,W,2.89,q+.156,.664,.664,16750650));for(let W=-G/2+1.3;W<G/2;W+=2.1){n(I,W,2.845,.8,.82,.055,.254,8742230,c);let se=t(I,b,W,2.792,.8,1.44,.78,1,16751445,R);se.rotation.x=Qn/2}if(ee)for(let W of[-7.88,1.34,6.65]){let se=e(I,W,2.474,1.21,-Qn/2),_e=W<0?"BAY   3":W<3?"TICKETS":"BAY   2";n(se,0,0,0,1.554,.412,.092,p);for(let pe of[-1,1])s(se,.52*pe,.315,0,.031,.41,.031,x);a(se,0,0,.049,1.51,.376,_e,"#193d4a","#ffde8d"),a(e(se,0,0,0,Qn),0,0,.049,1.51,.376,_e,"#193d4a","#ffde8d")}if(be){for(let W of[-7.3,-.8,9.2])for(let se of[.09,.52,.62,2.53,2.66,2.776])s(I,W,se,1.35,se<.56?.44:.288,.052,se<.56?.44:.288,x,c);for(let W of[-1,1]){let se=e(I,-5.2+.327*W,6.63,1.54,W*Qn/2);for(let _e=-2;_e<3;_e++)C(se,0,_e*1.2,.09,2.42,2.7,16463400);for(let _e=0;_e<23;_e++)for(let pe of[-1,1])o(se,pe*.727,3.07-_e*.277,.112,.063,.063,.063,16771216,u)}}}return{wall:v,alphaShadow:_,glow:R}}function Ep({root:i,horizon:e,group:t,add:n,box:r,bar:s,rod:o,paint:a,lit:l,sign:c}){let u=[];r(e,-100,.06,0,66,.69,211,8416605);for(let f=-68;f<80;f+=7){for(let g of[-1,1])s(e,[-61,2.4,f],[-61,4.71,f+g*1.93],.449,10191472);r(e,-58.1,5.48,f,.179,.743,7.04,10651763),r(e,-58,5.86,f,.142,.159,7.04,5391174),r(e,-61,4.752,f,5.78,.372,7.013,5720395),r(e,-67,.58,f,1.53,.81,7,10783601),r(e,-67.12,1.096,f,.234,.266,7,15845279),f%2&&(s(e,[-58,5.67,f],[-58,9.3,f],.085,4078914),r(e,-58.56,9.31,f,1.16,.124,.165,4078914),r(e,-58.99,9.245,f,.41,.13,.166,16763764,l))}for(let f=-49;f<50;f+=6.5){let g=t(e,-38.5,0,f);r(g,0,-.116,0,1.592,.31,6.51,9198135);for(let x of[-1,1])o(g,.772,.012,x*2.9,.263,2.184,.263,5587511),o(g,.772,1.124,x*2.9,.351,.182,.351,14930875),r(g,-4,-.115,x*2.7,7.08,.32,.527,10776134)}for(let f of[-35,-24,-10,2,11,26,38]){let g=t(i,-44.5,0,f,.28*Math.sin(f));u.push(g);let x=new Fn(1,.67,.95,10);n(g,x,0,-.124,0,1.258,1,3.636,16248532,a),o(g,0,.29,0,2.572,.165,7.322,2113614),o(g,0,.417,0,2.441,.122,7.06,16773067),r(g,0,.69,-.38,1.57,.607,2.94,15655114);for(let p of[-1,1])for(let m of[-1,1])r(g,p*.793,.76,m*.51-.48,.031,.241,.91,2503492);o(g,0,4,.34,.074,7.4,.074,12627350),s(g,[0,1.91,.37],[0,1.91,-2.14],.09,11972263);for(let p of[-1,1])s(g,[0,.421,p*3.1],[0,7.34,.34],.023,3682095);r(g,0,7.24,.033,.033,.35,.64,f>0?13189429:2714235)}let h=t(e,-31.74,1.13,17,Qn/2);r(h,0,0,0,2.42,.482,.108,7753005),c(h,0,0,.061,2.385,.44,"PELICAN  PIER","#13483f","#fff2c4");for(let f of[-1,1])o(h,.78*f,-.256,0,.067,.91,.067,6046516);let d=function(f){for(let[g,x]of u.entries())x.position.y=.045*Math.sin(f*.72+g*3.1),x.rotation.z=Math.sin(f*.631+g)*.027};return d.boats=u,d}var Jt=Math.PI,Gn=Math.sin,ei=Math.cos,Nl=(...i)=>new O(...i),Rp=i=>new Ge(i),_n=16772557,Lr=2109504,Ul=1995124,Ds=13191992;var ay=8972763;function Cp(i,e,t,n){let r=bp(t),s=8357,o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=E=>E[Math.floor(o()*E.length)];function l(E,X,Y,$=1){let H=e(E,X);Y(H.getContext("2d"),E,X);let V=new _s(H);return V.colorSpace=xt,V.wrapS=V.wrapT=Jn,V.repeat.setScalar($),V.anisotropy=4,V}let c=new pt;i.add(c);let u=(E,X=0,Y=0,$=0,H=0)=>{let V=new pt;return E.add(V),V.position.set(X,Y,$),V.rotation.y=H,V},h=new Rt({vertexColors:!0,roughness:.89}),d=new Rt({vertexColors:!0,roughness:.32,metalness:.18}),f=new Rt({vertexColors:!0,roughness:.18,metalness:.38}),g=new _t({vertexColors:!0}),x=new Rt({vertexColors:!0,side:Bt,roughness:.82});Lo(f),Il(d),n&&(n.colorSpace=xt,n.anisotropy=4);let p=n?Lo(new _t({map:n,vertexColors:!0}),!0):null,m=new il(.5,0),y=new Ht,_=new vs(.5,8,6),b=new Fn(.5,.5,1,9),S=new Fn(.5,.5,1,16),A=new Map;function R(E,X,Y,$,H,V,L,ae,Z,ge=h){let re=new lt(X,ge);return re.position.set(Y,$,H),re.scale.set(V,L,ae),E.add(re),re.tint=Z,re}let C=(E,...X)=>R(E,y,...X),v=(E,...X)=>R(E,X[3]<.199?m:_,...X),M=(E,...X)=>R(E,b,...X),B=Nl(0,1,0);function F(E,X,Y,$,H,V=h){let L=Nl(...X),ae=Nl(...Y),Z=L.clone().lerp(ae,.5),ge=M(E,Z.x,Z.y,Z.z,$,L.distanceTo(ae),$,H,V);return ge.quaternion.setFromUnitVectors(B,ae.sub(L).normalize()),ge}function G(E){E.updateWorldMatrix(!0,!0);let X=E.matrixWorld.clone().invert(),Y=new Map,$=new Xe;E.traverse(H=>{if(!H.isMesh||H.tint===void 0)return;let V=H.geometry,L=H.material;V.index&&(A.has(V)||A.set(V,V.toNonIndexed()),V=A.get(V));let ae=V.clone();ae.applyMatrix4($.multiplyMatrices(X,H.matrixWorld));let Z=Rp(H.tint),ge=ae.attributes.position.count,re=new Float32Array(ge*3);for(let ce=0;ce<ge;ce++){let Ae=ae.attributes.position.getY(ce),Pe=L.isMeshBasicMaterial?1:.67+.33*tt((Ae+.05)/1.64,0,1);(L===I||L===N)&&(Pe=1),re[ce*3]=Z.r*Pe,re[ce*3+1]=Z.g*Pe,re[ce*3+2]=Z.b*Pe}ae.setAttribute("color",new Ut(re,3)),Y.has(L)||Y.set(L,[]),Y.get(L).push(ae)}),E.clear();for(let[H,V]of Y){let L=br(V,!1),ae=new lt(L,H);ae.castShadow=!H.isMeshBasicMaterial&&H!==f,ae.receiveShadow=!0,E.add(ae),V.forEach(Z=>Z.dispose())}return E}function D(E,X,Y,$){for(let H=0;H<$;H++)E.fillStyle=o()>.5?"rgba(246,215,197,.16)":"rgba(34,24,30,.18)",E.fillRect(o()*X,o()*Y,o()*2+.4,o()*1.75+.3)}let N=new Rt({map:l(512,512,(E,X,Y)=>{E.fillStyle="#48474c",E.fillRect(0,0,X,Y),D(E,X,Y,41500);for(let $=0;$<55;$++)E.fillStyle="rgba(6,23,30,.034)",E.fillRect(o()*X,0,o()*21+2,Y);E.strokeStyle="#312f3466",E.lineWidth=1.5;for(let $=0;$<9;$++){E.beginPath();let H=o()*510,V=o()*500;E.moveTo(H,V);for(let L=0;L<20;L++)E.lineTo(H+=o()*10-4,V+=o()*9-2);E.stroke()}}),roughness:.68,vertexColors:!0}),I=new Rt({map:l(512,512,(E,X,Y)=>{E.fillStyle="#756965",E.fillRect(0,0,X,Y);for(let $=0;$<512;$+=128)for(let H=0;H<512;H+=128)E.fillStyle=a(["#b9a698","#bea99b","#c7b2a1","#c4b5aa","#c1ad9f"]),E.fillRect($+1,H+1,126.5,126.5),E.fillStyle="#36282925",E.fillRect($+1,H+1,126,2),E.fillRect($+1,H+1,2,126),E.fillStyle="#ffedde77",E.fillRect($+1,H+126,126,1),E.fillRect($+126,H+1,1,126);D(E,X,Y,24500)}),vertexColors:!0});function U(E,X,Y,$,H,V,L,ae=5.8){let Z=new en($,H),ge=Z.attributes.uv;for(let ce=0;ce<4;ce++)ge.setXY(ce,ge.getX(ce)*$/ae,ge.getY(ce)*H/ae);let re=R(E,Z,X,V,Y,1,1,1,16777215,L);return re.rotation.x=-Jt/2,re}function z(E,X,Y,$,H,V,L,ae,Z,ge="block"){let re=128,ce=Math.max(96,Math.round(re*H/V)),Ae=l(ce,re,(Ne,Oe,Be)=>{Ne.fillStyle=ae,Ne.fillRect(0,0,Oe,Be),Ne.strokeStyle=Z,Ne.lineWidth=Be*.02,Ne.strokeRect(4,4,Oe-8,Be-8),Ne.fillStyle=Z,Ne.textAlign="center",Ne.textBaseline="middle",Ne.font=ge==="script"?"bold italic 84px Georgia, serif":"900 84px Arial, sans-serif",Ne.shadowColor=Z,Ne.shadowBlur=ge==="neon"?13:0,Ne.fillText(L,Oe*.5,Be*.55,Oe*.88)}),Pe=new _t({map:Ae,vertexColors:!0});return R(E,new en,X,Y,$,H,V,1,16777215,Pe)}let k=new Rt({vertexColors:!0,roughness:.36,metalness:.12,map:l(128,192,(E,X,Y)=>{let $=E.createLinearGradient(0,0,0,Y);$.addColorStop(0,"#527789"),$.addColorStop(.55,"#304655"),$.addColorStop(.61,"#efb483"),$.addColorStop(.71,"#977465"),$.addColorStop(1,"#243944"),E.fillStyle=$,E.fillRect(0,0,X,Y),E.fillStyle="#182930ac";for(let H=0;H<X;H+=11)E.fillRect(H,108+o()*30,12,Y);for(let H=0;H<X;H+=14)E.fillStyle="#fff6d51f",E.fillRect(H,0,3,Y);E.fillStyle="#20262e92",E.fillRect(0,0,X,22);for(let H=0;H<52;H+=6)E.fillRect(0,H,X,2);E.fillStyle="#fff0c51f",E.beginPath(),E.moveTo(122,0),E.lineTo(119,111),E.lineTo(28,192),E.lineTo(0,192),E.fill()})});function q(E,X,Y,$,H,V,L=_n,ae=-1,Z=0){let ge=ae>=0&&p;if(ge){let re=new en,ce=re.attributes.uv,Ae=ae%2*.5,Pe=ae<2?.5:0;for(let Ne=0;Ne<4;Ne++){let Oe=ce.getX(Ne),Be=Z<0?.103:.233,st=Z<0?.039+(-Z-1)*.103:Z%2*.247;Z>=2&&Z%4>1&&(Oe=1-Oe),ce.setXY(Ne,Ae+.005+st+Be*Oe,Pe+.038+ce.getY(Ne)*.438)}R(E,re,X,Y,$+.101,H,V,1,16777215,p);for(let Ne of[-1,1])C(E,X+Ne*(H/2-.022),Y,$+.135,.05,V+.08,.087,11770999,d),C(E,X,Y+Ne*(V/2-.011),$+.135,H,.043,.09,11905684,d);for(let Ne=0;Ne<Z%4+1;Ne++)C(E,X,Y+V*.455-Ne*.046,$+.144,H,.026,.072,6835521)}C(E,X,Y,$,H+.14,V+.16,.17,L),ge||R(E,new en,X,Y,$+.101,H,V,1,16777215,k),C(E,X,Y,$+.12,.045,V,.045,3491656),C(E,X,Y+V*.32,$+.118,H,.04,.05,Lr),C(E,X,Y-V/2-.084,$+.12,H+.27,.14,.29,L)}r.bind(N,"tarmac"),r.bind(I,"paving");let ee=u(c);U(ee,0,0,74,114,-.115,N,6);for(let E of[-1,1]){for(let[X,Y]of[[-36,24],[-1.5,28],[35,27]]){let $=X===-1.5;if($){U(ee,E*15.535,X,19.07,Y,0,I),U(ee,E*30.645,X,2.71,Y,0,I);for(let H of[25.07,29.29])for(let V=0;V<28;V++)C(ee,E*H,-.051,X-13.5+V,.157,.165,.989,V<3||V>24?Ds:15391934);for(let H of[25.48,28.88])C(ee,E*H,-.107,X,.065,.01,26.8,15655103);for(let H of[-14.81,11.81])for(let V of[-1,1])C(ee,E*27.18+V*.88,-.108,H,1.52,.012,.16,15127721);for(let H of[-19.75,17])for(let V=8;V<24;V+=4)C(ee,V*E,-.106,H,2.5,.012,.086,16172642)}else U(ee,E*19,X,26,Y,0,I);for(let H=-Y/2+.5;H<Y/2;H+=1)C(ee,E*6.03,-.049,X+H,.23,.17,.993,Math.abs(H)>Y*.5-3?Ds:15061164);for(let H of[-1,1])C(ee,E*($?15.535:19),-.05,X+H*Y/2,$?19.07:26,.14,.17,14993062),$&&C(ee,E*30.645,-.05,X+H*Y/2,2.71,.14,.17,14993062)}C(ee,E*.11,-.109,0,.074,.009,109,14920274),C(ee,E*31.95,.26,0,.35,.68,100,_n);for(let X=-49;X<49;X+=4)C(ee,E*31.9,.55,X,.51,1.3,.51,13877411),C(ee,E*31.9,1.23,X,.61,.09,.61,_n),Math.abs(X-17)>4&&Math.abs(X+20)>4&&C(ee,E*3.71,-.107,X,.095,.01,2.4,14470067);for(let X of[17,-19.75]){for(let Y=0;Y<10;Y++)C(ee,-5.45+Y*1.21,-.104,X+E*2.9,.66,.01,1.88,15326409);C(ee,E*2,-.102,X+E*4.65,3.8,.01,.28,_n)}}let be=l(512,256,(E,X,Y)=>{E.clearRect(0,0,X,Y);for(let $ of[-1,1])for(let H=46;H>=0;H--){let V=(H+.21*o())/48,L=V*X,ae=(.28+.72*Gn(Jt*(V*.96+.04))**.61)*(1-V**6),Z=ae*(95+o()*30),ge=Math.min(511,L+ae*(44+105*V)),re=128+$*Z;E.fillStyle=a(["#dbd481","#89a361","#cada93","#b8ba6e","#eff0bc"]),E.beginPath(),E.moveTo(L,128-$*1),E.quadraticCurveTo(L+(ge-L)*.24,128+$*Z*.79,ge,re),E.quadraticCurveTo(L+16,128+$*Z*.46,L+14,128-$*1),E.closePath(),E.fill(),E.strokeStyle="#fff3c780",E.lineWidth=1.16,E.beginPath(),E.moveTo(L+6,128),E.quadraticCurveTo(L+15,128+$*Z*.55,ge,re),E.stroke()}E.fillStyle="#efe484",E.beginPath(),E.moveTo(0,122),E.lineTo(X,128),E.lineTo(0,134),E.fill()});be.wrapS=be.wrapT=hn,x.map=be,x.alphaTest=.34,x.roughness=.69,x.shadowSide=Bt;let ne=new Rt({roughness:.89,vertexColors:!0,map:l(256,256,(E,X,Y)=>{E.fillStyle="#a28469",E.fillRect(0,0,X,Y);for(let $=0;$<34;$++)E.strokeStyle=a(["#54342654","#6c493a6a","#d2aa87ab","#31212160"]),E.lineWidth=1+o()*4,E.beginPath(),E.moveTo(0,$*8-2),E.bezierCurveTo(56,$*8+9,173,$*8-11,X,$*8-2),E.stroke();D(E,X,Y,15280)})});function W(E,X,Y,$){let H=o()*Jt*2,V=X,L=Y;for(let Pe=0;Pe<12;Pe++){let Ne=X+(Pe+1)**2*.006*ei(H),Oe=Y+(Pe+1)**2*.006*Gn(H),Be=.421-Pe*.014+.141*Math.exp(-Pe*1.1);F(E,[V,Pe*$/12-.025,L],[Ne,(Pe+1)*$/12+.024,Oe],Be,a([14532771,15653065,12627352]),ne),M(E,V,Pe*$/12,L,Be+.01,.048,Be+.01,4468776),V=Ne,L=Oe}let ae=[],Z=[],ge=[],re=[];for(let Pe=0;Pe<16;Pe++){let Ne=Pe*2.403+H,Oe=ei(Ne),Be=Gn(Ne),st=(2.18+o()*1.69)*($/7.6)**.5,It=3.33-Pe*.192,We=1.93+o()*1.01,mt=Rp(Pe>13?a([9793595,7951921,5329447]):a([5013332,7510089,6847790,8759128,3627316,6524215,10399312])),Dt=(St,ii=0)=>[V+st*St*Oe-ii*Be,$+It*St-We*St*St-.47*Math.abs(ii)+.045*Gn(St*12+Ne),L+st*St*Be+ii*Oe],bt=.54+o()*.29;for(let St=0;St<7;St++){let ii=St/7,Ws=(St+1)/7;for(let tr of[-1,1])for(let[nr,P]of[[ii,0],[Ws,0],[Ws,tr],[ii,0],[Ws,tr],[ii,tr]]){ae.push(...Dt(nr,bt*P)),ge.push(nr,P*.5+.5);let Q=Nl((2*nr*We-It)/st*Oe-.33*Be*tr,1,(2*nr*We-It)/st*Be+.33*Oe*tr).normalize();Z.push(...Q.toArray());let oe=.71+nr*.45;re.push(mt.r*oe,mt.g*oe,mt.b*oe)}}}let ce=new Tt;for(let[Pe,Ne,Oe]of[["position",ae,3],["normal",Z,3],["uv",ge,2],["color",re,3]])ce.setAttribute(Pe,new it(Ne,Oe));let Ae=new lt(ce,x);E.add(Ae),Ae.keep=!0;for(let Pe=0;Pe<6;Pe++)v(E,V+.23*Gn(Pe),$-.29,L+.23*ei(Pe),.34,.57,.35,6571820);C(E,X,.008,Y,1.08,.015,1.22,7625285);for(let Pe of[-1,1])C(E,X+Pe*.54,.015,Y,.055,.034,1.24,10256480),C(E,X,.015,Y+Pe*.61,1.11,.034,.042,9927002);for(let Pe=0;Pe<13;Pe++){let Ne=Jt*2*o(),Oe=.24+o()*.19,Be=v(E,X+Oe*Gn(Ne),.067,Y+Oe*ei(Ne),.116,.19+o()*.15,.085,a([4807969,6713651,4477988,3560229]));Be.rotation.z=-Gn(Ne)*.96,Be.rotation.x=ei(Ne)*.96}}for(let[E,X]of Vn)W(ee,E,X,5.9+o()*4.1);for(let[E,X]of $i){let Y=Math.sign(E);M(ee,E,3.3,X,.13,6.6,.13,4801354),M(ee,E,.42,X,.28,.84,.28,Lr),F(ee,[E,6.5,X],[E-Y*2.1,7.2,X],.085,4406849),C(ee,E-Y*2.25,7.17,X,.92,.19,.38,Lr),C(ee,E-Y*2.25,7.06,X,.83,.08,.32,16767892,g)}for(let E=-49;E<53;E+=17){M(ee,11.3,4.76,E,.21,9.52,.21,5652018),C(ee,11.3,8.94,E,2.29,.17,.14,3813425);for(let X of[10.5,11.56,12.05])for(let Y=0;Y<9;Y++){let $=H=>[X,9.08-.65*Gn(H*Jt/9),E+H*17/9];F(ee,$(Y),$(Y+1),.023,2695466)}}for(let[E,X]of Tr){let Y=u(ee,E,0,X,Math.sign(E)*Jt/2);for(let $=0;$<4;$++)C(Y,0,.49,.15*$-.22,2.1,.07,.13,11497803),$<3&&C(Y,0,.65+$*.15,-.28,2.1,.121,.055,11365705);for(let $ of[-.78,.78])C(Y,$,.25,0,.09,.49,.55,Ul),C(Y,$,.71,-.32,.08,.7,.07,Ul)}function se(E,X,Y){C(E,X,.32,Y,.97,.64,1.13,14270888),C(E,X,.65,Y,1.09,.12,1.25,_n);for(let $=0;$<21;$++){let H=(o()-.5)*.81,V=o()-.5,L=v(E,X+H,.95,Y+V,.28,.43+o()*.46,.242,a([6780485,2971968,5341278]));L.rotation.z=-H*1.9,L.rotation.x=V*1.3,$%3===0&&v(E,X+H,1.26,Y+V,.165,.19,.166,16141143)}}let _e={motel:[16167061,2853005,"PALMERA","#125b61","#ffffbd"],depot:[15256994,2383213,"SANTA VELORA  \u2022  BUS","#153851","#ffde89"],bar:[7386800,15033425,"LA PERLA","#b3392c","#fbe2ae"],club:[14792040,3362936,"CASA DEL SOL","#25425b","#ffd283"],cinema:[14277561,12800841,"CIN\xC9 MIRAMAR","#892c39","#ffeba3"],diner:[6926269,9776957,"Bluebird","#ac3739","#ffdc90"],shop:[15571834,3687513,"MAR\xC9A   \u2022   RECORDS","#282438","#ffc89a"]},pe=wp({city:ee,group:u,add:R,box:C,bar:F,rod:M,oval:v,sign:z,texture:l,paint:d,lit:g,leaf:x});function Te(E){let[X,Y,$,H,V,L]=E,ae=Math.sign(X),Z=u(ee,X-ae*$/2,0,Y,-ae*Jt/2),[ge,re,ce,Ae,Pe]=_e[L];C(Z,0,V/2,-$/2,H,V,$,ge,r.plaster),C(Z,0,V-.2,-$/2,H+.41,.29,$+.49,re);for(let We of[.16,3.15,V-.57,V+.1])C(Z,0,We,-$/2,H+.28,.17,$+.25,_n);for(let We=0;We<4;We++){let mt=o()*(H-3)-H/2+1.5;C(Z,mt,V+.36,-3-o()*6,1.5,.84,1.94,10262160)}for(let We=4.83;We<V-1;We+=2.74){let mt=Math.floor(H/2.9);for(let Dt=0;Dt<mt;Dt++){let bt=H*((Dt+.5)/mt-.5);if(q(Z,bt,We,0,1.7,1.59),L==="motel"||L==="club"){C(Z,bt,We-.31,.76,2.83,.07,.09,re);for(let St=-1.38;St<1.46;St+=.3)C(Z,bt+St,We-.69,.76,.048,.78,.05,re);C(Z,bt,We-1.11,.42,3.14,.21,1.01,_n)}else if(Dt%2===1){C(Z,bt,We-.66,.25,.82,.39,.45,10656913);for(let St=0;St<5;St++)C(Z,bt,We-.78+.056*St,.49,.66,.032,.01,5525068)}}for(let Dt of[-1,1])for(let bt=0;bt<4;bt++){let St=u(Z,Dt*H/2,0,-1.7-bt*2.94,Dt*Jt/2);q(St,0,We,0,1.65,1.69)}}let Ne=gn[L],Oe=Ne?(Ne.z-Y)*ae:0,Be={shop:1,diner:0,bar:0,motel:2,depot:3}[L]??-1,st=Math.floor(H/2.31);for(let We=0;We<st;We++){let mt=H*((We+.5)/st-.5);Math.abs(mt-Oe)>2.02&&q(Z,mt,1.65,0,H/st-.27,2.13,_n,L==="motel"&&Math.abs(mt-Oe)>5?-1:Be,L==="motel"?mt<Oe?-1:-4:We)}C(Z,Oe,1.38,.13,2.29,2.73,.26,re);for(let We of[-1,1])q(Z,Oe+We*.49,1.6,.25,.77,1.87,Lr,Be,We<0?-2:-3),F(Z,[Oe+We*.17,.89,.41],[Oe+We*.17,1.42,.41],.052,_n);let It=L==="depot"?2.78:1.75;pe.wall(E,Z,re,ge,Oe,It),C(Z,0,2.96,It/2,H+.13,.22,It,re);for(let We of[0,.14])C(Z,0,2.9+We,It+.03,H+.19,.047,.09,We?ay:16756330,g);for(let We=-H/2+1.3;We<H/2;We+=2.1)C(Z,We,2.811,.8,.69,.037,.19,16768407,g);C(Z,Oe,3.59,.36,Math.min(H-.6,9.7)+.21,1.23,.57,re),z(Z,Oe,3.59,.664,Math.min(H-.6,9.7),1.08,ce,Ae,Pe,L==="diner"?"script":"neon");for(let We of[-1,1]){let mt=We*(H/2-.46);C(Z,mt,1.53,.1,.63,3.06,.53,re);for(let Dt=0;Dt<4;Dt++)C(Z,mt,2.17+Dt*.192,.4,.65,.045,.045,_n)}if(L==="diner"&&(se(Z,4.1,.68),se(Z,-3.4,.68)),L==="motel"){for(let mt of[-7.3,-.8,9.2])M(Z,mt,1.5,1.35,.24,3,.24,re),M(Z,mt,.27,1.35,.42,.55,.42,_n);let We=u(Z,-5.2,0,1.54);C(We,0,6.63,0,.43,6.62,1.73,Ds);for(let mt of[-1,1]){let Dt=u(We,.23*mt,6.63,0,mt*Jt/2);C(Dt,0,0,0,1.7,6.43,.101,10366776);for(let bt of[-1,1])C(Dt,.79*bt,0,.07,.055,6.35,.055,16767880,g);for(let bt=0;bt<5;bt++)z(Dt,0,2.4-1.2*bt,.085,1.13,1.13,"MOTEL"[bt],"#9c2735","#ffe1a3","neon")}z(Z,2.12,1.82,.33,1.51,.67,"VACANCY","#582c3b","#ff9772","neon")}}Ki.forEach(Te);let Me=u(ee,11.15,0,-10.52,-Jt/2);C(Me,0,1.25,-.43,1,2.5,.18,Ul),C(Me,0,2.32,0,1.06,.4,1.02,_n),z(Me,0,2.31,.53,.98,.31,"PHONE","#265785","#ffffff");for(let E of[-.465,.465])C(Me,E,1.09,0,.055,2.18,.97,4228758,f),C(Me,E,1.1,.46,.085,2.2,.09,_n);C(Me,0,1.32,-.24,.49,.81,.3,Lr),C(Me,0,1.29,-.079,.25,.26,.06,9870756),F(Me,[-.21,1.15,.06],[-.21,1.56,.06],.104,Ds);let Ce=[];ee.traverse(E=>{E.keep&&(E.updateWorldMatrix(!0,!1),Ce.push(E.geometry.clone().applyMatrix4(E.matrixWorld)))}),G(ee);let Ve=new lt(br(Ce),x);Ve.castShadow=!0,ee.add(Ve);let j=u(c),Se=[0,1,2].map(E=>{let X=l(768,768,(Y,$,H)=>{Y.fillStyle=["#e9d8bd","#76868e","#edc1a8"][E],Y.fillRect(0,0,$,H);for(let V=0;V<8;V++){let L=96*V;for(let ae=0;ae<12;ae++){let Z=64*ae,ge=[7,2,12][E],re=[60,87,53][E],ce=64-ge*2;Y.fillStyle="#192327",Y.fillRect(Z+ge-2,L+4,ce+4,re+6);let Ae=o()<(E===1?.097:.17),Pe=Y.createLinearGradient(Z,L,Z+12,L+re);if(Pe.addColorStop(0,Ae?"#f9d99e":a(["#314553","#1c3246","#39546d","#425162"])),Pe.addColorStop(1,Ae?"#f2945d":a(["#c28f68","#678698","#79909d","#485666"])),Y.fillStyle=Pe,Y.fillRect(Z+ge,L+7,ce,re-1),Y.fillStyle=Ae?"#783e32aa":"#eee5d043",o()<.66&&Y.fillRect(Z+ge,L+6,ce,o()*re*.91),Y.fillStyle="#162837ad",Y.fillRect(Z+32,L+4,2,re+4),E!==1){if(Y.fillStyle="#584d47ab",Y.fillRect(Z,L+76,64,5),Y.fillStyle="#fff4c997",Y.fillRect(Z,L+81,64,3),E===2){Y.fillStyle="#4b5553",Y.fillRect(Z,L+51,64,3);for(let Ne=0;Ne<64;Ne+=8)Y.fillRect(Z+Ne,L+53,2,23)}}else Y.fillStyle="#fff6d8a4",Y.fillRect(Z,L,2,96)}}});return new _t({map:X,vertexColors:!0})});function ue(E,X,Y,$,H,V){let L=Se[V%3],ae=a([15061956,11190229,15518651,11909059,15254441]),Z=new Ht(Y,H,$),ge=Z.attributes.uv;for(let re=0;re<24;re++){let ce=re<8?$:Y;ge.setXY(re,(ge.getX(re)*Math.round(ce/1.49)+V%5)/12,ge.getY(re)*Math.max(3,Math.floor(H/2.87))/8)}if(R(j,Z,E,H*.5,X,1,1,1,ae,L),C(j,E,H+.19,X,Y+.33,.42,$+.33,14796729),C(j,E,H+.79,X,Y*.67,1.4,$*.54,10191483),V%4===0&&(M(j,E,H+2.69,X,.13,4.52,.13,Lr),C(j,E,H+5,X,.2,.26,.2,16727332,g)),V%3!==1)for(let re of[-1,1])for(let ce of[-1,1])C(j,E+Y*.483*re,H/2,X+$*.478*ce,Y*.055,H,$*.091,13287858);else V%2===1&&C(j,E+Y*.14,H*.44,X+$*.52,Y*.55,H*.88,$*.13,8557207)}for(let E of[-1,1]){for(let X=0;X<36;X++){let Y=E*(36+o()*54),$=o()*165-82;E<0&&(Y=-76-o()*38);let H=6+o()**2*37,V=5+o()*9,L=6+o()*9;ue(Y,$,V,L,H,X)}for(let X=0;X<20;X++){let Y=(X%10-4.5)*10+o()*4-2,$=E*(62+Math.floor(X/10)*16+o()*6),H=(X<10?7:13)+o()**1.8*25,V=5+o()*6;E<0&&Y>8&&Y<33&&(H*=.44),X===4&&(H=34),ue(Y,$,V,8,H,X+1)}for(let X=0;X<10;X++)J(36*E,X*11-53)}function J(E,X){M(j,E,4,X,.3,8,.29,6046264);for(let Y=0;Y<7;Y++)v(j,E+Gn(Y),8,X+ei(Y),3.7,.74,1.3,4613451).rotation.y=Y}C(j,0,-.12,56,97,.27,12,11835523),C(j,0,-.12,-56,97,.27,12,11835523);for(let E of[-49.5,49.5])for(let X=-30;X<32;X+=3.8){C(j,X,.57,E,3.5,.3,.2,16773071);for(let Y of[-1,1])C(j,X+Y,.4,E,.21,.9,.2,Lr),C(j,X+Y*.53,.57,E,.78,.31,.22,13912883)}for(let E=-67;E<80;E+=7)C(j,-61,1.6,E,1.45,7,1.34,10589321),C(j,-61,5,E,6,.71,7.05,12099737);let ie=Ep({root:c,horizon:j,group:u,add:R,box:C,bar:F,rod:M,paint:d,lit:g,sign:z});for(let E of ie.boats)G(E);let ve=new Rt({map:l(512,512,(E,X,Y)=>{E.fillStyle="#367b88",E.fillRect(0,0,X,Y);for(let $=0;$<6900;$++)E.fillStyle=o()>.36?"#12274326":"#fcd69956",E.fillRect(o()*512,o()*512,o()*25+1,o()*1.9+.3)}),vertexColors:!0,roughness:.36});U(j,-73,0,86,200,-.55,ve,13),G(j),j.children.forEach(E=>E.castShadow=!1);let me=Sp(r.map);c.add(me);let w=ee.children.filter(E=>E.material===I||E.material===N||E.material===pe.alphaShadow);w.forEach(E=>E.castShadow=!1);let T=[],K=new _t({transparent:!0,opacity:.83,depthWrite:!1,vertexColors:!0,map:l(128,128,(E,X,Y)=>{let $=E.createRadialGradient(64,64,5,64,64,64);$.addColorStop(0,"rgba(8,6,12,1)"),$.addColorStop(.55,"rgba(13,9,16,.91)"),$.addColorStop(1,"rgba(13,9,16,0)"),E.fillStyle=$,E.fillRect(0,0,X,Y)})}),de=12174022,he=1513501,ye=1446935,Ue=new Fn(.5,.5,1,t?16:24);function Ee(E,X,Y,$,H,V,L=1){let ae=R(E,new en,X,V,Y,$,H,1,16777215,K);ae.rotation.x=-Jt/2}function Ie(E,X,Y,$){let H=[],V=[],L=([ge,re,ce,Ae,Pe,Ne=0])=>[[-re+Pe,ge-Ne,ce],[re-Pe,ge-Ne,ce],[re,ge,ce-Pe],[re,ge,Ae+Pe],[re-Pe,ge,Ae],[-re+Pe,ge,Ae],[-re,ge,Ae+Pe],[-re,ge,ce-Pe]],ae=L(X[0]);for(let ge=1;ge<X.length;ge++){let re=L(X[ge]);for(let ce=0;ce<8;ce++){let Ae=(ce+1)%8;H.push(...ae[ce],...ae[Ae],...re[Ae],...ae[ce],...re[Ae],...re[ce]),V.push(0,0,1,0,1,1,0,0,1,1,0,1)}ae=re}for(let ge=1;ge<7;ge++)H.push(...ae[0],...ae[ge],...ae[ge+1]),V.push(0,0,1,0,1,1);let Z=new Tt;Z.setAttribute("position",new it(H,3)),Z.setAttribute("uv",new it(V,2)),Z.computeVertexNormals(),R(E,Z,0,0,0,1,1,1,Y,$)}function ze(E,X,Y,$,H){let V=u(c,E,-.105,X,$===1?0:Jt),L=Y==="bus",ae=[9516076,8829866,2179416,15381098,12869188,4092775][Y]??13878960,Z=L?2.36:1.93,ge=L?10.46:4.85;if(Ee(V,0,0,Z*1.67,ge*1.39,.006),C(V,0,.389,0,Z-.27,.29,ge-.19,he),L){Ie(V,[[.42,1.1,5.08,-5.08,.22],[.55,1.19,5.23,-5.23,.16],[1.68,1.19,5.23,-5.23,.16],[2.98,1.136,5.11,-5.11,.16],[3.17,1.02,5,-5,.26]],ae,d),Ie(V,[[1.81,1.202,5.24,-5.24,.17],[2.73,1.164,5.16,-5.16,.18]],1654875,f);for(let re=-5;re<=5;re++)C(V,0,2.25,re*.985,2.394,1.01,.087,13745043,d);for(let[re,ce]of[[1.12,Ds],[1.365,Ul],[2.91,Ds]])C(V,0,re,0,Z+.061,.19,ge-.14,ce,d);for(let re of[-1,1]){let ce=u(V,re*1.2,0,0,re*Jt/2);for(let Ae=0;Ae<5;Ae++){C(ce,0,.62+Ae*.07,.021,5.816,.027,.02,de,d);for(let Pe of[-1,1])C(ce,Pe*4.49,.62+Ae*.07,.021,1.07,.027,.02,de,d)}for(let Ae=-4;Ae<5;Ae++)C(ce,Ae,1.71,.017,.025,.085,.033,he);for(let Ae of[-3,0,3])C(ce,Ae,1.28,.032,.016,.79,.017,he);for(let Ae of[-4.75,-1.75,1.75,4.75])C(ce,Ae,3.012,.003,.138,.068,.075,16750644,g);z(ce,.19,1.57,.026,2.86,.22,"S A N T A   V E L O R A","#d3c6ae","#32445d");for(let Ae of[-4.54,4.54])z(ce,Ae,1.58,.024,.52,.21,"4108","#d3c6ae","#30455c");for(let Ae of[-1,1])F(V,[re*1.25,1.76,Ae*4.74],[re*1.28,1.96,Ae*4.91],.042,de,d)}C(V,0,3.23,-1,1.6,.24,2.2,7106672),z(V,0,2.94,ge/2+.043,1.78,.41,"MIRALUZ","#202435","#ffb54d")}else{let re=Y%2?.02:-.053;Ie(V,[[.34,.863,2.29,-2.31,.17],[.53,.951,2.418,-2.413,.098],[.83,.973,2.41,-2.41,.096],[.94,.935,2.37,-2.36,.135,.067],[1.005,.838,1.1,-1.76,.141]],ae,d),Ie(V,[[.964,.873,1.07,-1.74,.083],[1.472+re,.756,.399,-1.202,.08]],2110278,f),Ie(V,[[1.449+re,.786,.447,-1.25,.126],[1.505+re,.75,.386,-1.169,.18],[1.532+re,.671,.26,-1.064,.19]],Y===3?16772557:ae,d);for(let ce of[-1,1]){F(V,[ce*.816,.974,1.08],[ce*.713,1.49+re,.384],.059,de,d),F(V,[ce*.821,.976,-1.7],[ce*.733,1.47+re,-1.195],.136,ae,d),F(V,[ce*.881,.98,-.28],[ce*.756,1.47+re,-.28],.059,he);for(let Ae of[-1.46,-.28,.96])C(V,ce*.968,.686,Ae,.014,.543,.02,3156524);for(let Ae of[-1.12,-.128])C(V,ce*.982,.869,Ae,.043,.039,.18,de,d);C(V,ce*.958,.429,0,.028,.04,4.42,de,d),C(V,ce*.969,.71,0,.018,.032,4.61,de,d),C(V,ce*.885,1.005,-.35,.037,.036,2.66,de,d),C(V,ce*1.008,1.09,.814,.176,.117,.118,ae,d),C(V,ce*1.012,1.098,.752,.154,.095,.032,de,f),F(V,[ce*.825,.978,.82],[ce*.972,1.089,.83],.04,he)}}for(let re of[-1,1]){let ce=re*ge*.5;C(V,0,.491,ce,Z-.06,.161,.14,de,d),C(V,0,.491,ce+re*.077,Z-.09,.038,.025,he),C(V,0,.737,ce,Z-.164,.283,.072,he);for(let Ae=0;Ae<5;Ae++)C(V,0,.653+Ae*.046,ce+re*.044,.83,.016,.028,de,d);C(V,0,.485,ce+re*.091,.423,.157,.021,_n);for(let Ae=-2;Ae<=2;Ae++)C(V,.058*Ae,.481,ce+re*.107,.033,.081,.013,2507862);for(let Ae of[-1,1]){for(let st=0;st<2;st++)C(V,Ae*(.546+st*.187),.756,ce+re*.055,.159,.128,.04,re===1?16772548:13908517,g);C(V,Ae*.737,.637,ce+re*.057,.21,.046,.026,16755522,g);let Pe=re*(L?3.43:1.557),Ne=Z*.49,Oe=(st,It,We,mt,Dt,bt)=>{let St=R(V,Ue,Ae*st,It,Pe,We,mt,We,Dt,bt);St.rotation.z=Jt/2},Be=L?.452:.338;Oe(Ne-.061,Be,Be*2,.24,ye),Oe(Ne+.052,Be,Be*1.34,.046,de,d),Oe(Ne+.08,Be,Be*1.14,.026,4539216),Oe(Ne+.105,Be,Be*.72,.033,12303791,d);for(let st=0;st<6;st++)C(V,Ae*(Ne+.099),Be+Be*.424*Gn(st*Jt/3),Pe+Be*.424*ei(st*Jt/3),.042,.035,.038,de,d);Ee(V,Ae*(Ne-.054),Pe,.72,1.16,.01)}}G(V),H&&T.push({x:E,z:X,g:V,dir:$,speed:5.7+o()*2.2,v:0})}ze(Rn[0][0],Rn[0][1],"bus",-1,!1);let qe=Tp({root:c,group:u,add:R,box:C,bar:F,oval:v,bake:G,texture:l,footprint:Ee,shell:Ie,paint:d,lit:g,sign:z,mobile:t});for(let E=0;E<4;E++)ze(E%2?-1.85:1.85,-42+E*26,E,E%2?-1:1,!0);let xe=[],Je=new Fn(.49,.39,1,8),Ye=new Fn(.48,.408,1,8);function je(E,X,Y,$){let H=u(c,E,0,X,Y===1?0:Jt),V=[],L=a([11102791,13867121,7946028,12418135]),ae=a([13066566,4292231,15522994,7219517,14929086,2965330]),Z=a([2376033,4207672,10648144,3358799]),ge=a([2104346,4404010,8935226,2498591]),re=a([11838871,3615785,1778994]),ce=u(H),Ae=.94+.112*o(),Pe=.9+o()*.22;H.scale.set(Pe,Ae,Pe),v(ce,0,1.207,0,.427,.647,.263,ae),v(ce,0,1.347,0,.484,.237,.267,ae),R(ce,Je,0,1.146,0,.423,.419,.27,ae),v(ce,0,.925,0,.365,.249,.28,Z),M(ce,0,.981,0,.365,.046,.265,3615006),C(ce,0,.978,.139,.065,.042,.016,11964242),M(ce,0,1.447,0,.142,.25,.143,L),M(ce,0,1.437,0,.215,.044,.204,ae),v(ce,0,1.611,.013,.213,.282,.235,L),v(ce,0,1.559,.033,.179,.185,.187,L);for(let Be of[-1,1])v(ce,Be*.043,1.615,.118,.026,.014,.017,3153695),v(ce,Be*.044,1.633,.113,.046,.01,.025,ge),v(ce,Be*.104,1.595,.012,.034,.057,.044,L),F(ce,[Be*.084,1.424,.076],[Be*.025,1.33,.142],.031,16177320);if(v(ce,0,1.586,.129,.036,.059,.044,L),v(ce,0,1.532,.116,.047,.012,.014,8405044),v(ce,0,1.702,-.007,.242,.158,.253,ge),v(ce,0,1.645,-.075,.222,.21,.128,ge),$%3===0)v(ce,0,1.531,-.106,.252,.363,.19,ge),v(ce,.101,1.524,-.046,.058,.279,.115,ge);else if($%3===1)v(ce,0,1.714,.01,.254,.14,.261,1386809),v(ce,0,1.68,.125,.23,.033,.221,1386809);else for(let Be=0;Be<7;Be++)v(ce,.091*Gn(Be),1.726+.021*ei(Be),.073*ei(Be),.116,.122,.105,ge);$%2===0&&(F(ce,[.151,1.414,-.046],[-.182,.933,-.102],.033,4665382),F(ce,[.151,1.414,.032],[-.168,.933,.142],.033,4665382),v(ce,-.185,.854,.036,.106,.219,.311,7289385)),G(ce);for(let Be of[-1,1]){let st=u(H,Be*.091,.923,0),It=u(H,Be*.232,1.367,0);R(st,Je,0,-.214,0,.181,.423,.202,Z),v(st,0,-.411,.004,.144,.139,.148,Z),G(st);let We=u(st,0,-.415,0);R(We,Ye,0,-.209,0,.141,.403,.163,Z),v(We,0,-.437,.039,.127,.118,.279,re),v(We,0,-.478,.039,.134,.043,.288,2301473),G(We),R(It,Je,0,-.099,0,.164,.183,.16,ae),v(It,0,-.04,0,.167,.195,.18,ae),M(It,0,-.246,0,.092,.133,.103,L),v(It,0,-.312,0,.094,.108,.102,L),R(It,Je,0,-.432,.045,.099,.272,.096,L).rotation.x=-.304,v(It,0,-.596,.102,.069,.154,.087,L),G(It),V.push({k:Be,leg:st,arm:It,shin:We})}let Ne=.78+o()*.57,Oe=u(H);Ee(Oe,0,0,.744,.812,.014),G(Oe),xe.push({x:E,z:X,g:H,dir:Y,speed:Ne,limbs:V,body:ce}),t&&w.push(H)}for(let E=0;E<10;E++)je((E%2===0?-1:1)*(7.9+o()*1.8),-43+E*9,E%3?-1:1,E);function ke(E,X,Y,$){me.position.set(Y.x,0,Y.z),ie(X),ve.map.offset.set(X*.008,X*.003),qe.step($);for(let H=0;H<T.length;H++){let V=$.traffic[H];T[H].g.position.z=T[H].z=V.z}for(let H of xe){Math.abs(H.z)>46&&(H.dir=H.z>0?-1:1),H.z+=E*H.dir*H.speed;let V=X*4.86*H.speed+H.x,L=Gn(V),ae=Math.abs(Y.z-H.z),Z=H.x-Y.x,ge=Math.sign(Z||1)*Math.max(0,1-Math.max(0,ae-($.seat?3.5:1.6))/1.8)*Math.max(0,($.seat?2.16:1.26)-Math.abs(Z));H.g.position.set(H.x+ge,Math.abs(H.z-17)<4.45||Math.abs(H.z+19.75)<4.21?-.105:0,H.z),H.body.rotation.y=.097*L,H.body.position.y=-.018+.016*ei(V*2),H.g.visible=(!t||ae<33)&&(ae>3.9||Math.abs(H.g.position.x-Y.x)>.84),H.g.rotation.y=H.dir>0?0:Jt;for(let re of H.limbs){let ce=.045+.56*Math.max(0,ei(V)*re.k)**1.68;re.arm.rotation.x=L*re.k*.33-.074,re.leg.rotation.x=-L*re.k*.384-.48*ce,re.shin.rotation.x=ce}}}return{root:c,tick:ke,pool:qe,traffic:T,excluded:w,reflect:r.reflect,resize:r.resize}}var{abs:Dp,min:Np,max:Us,sin:vn,cos:Qi,sqrt:Up,hypot:ly,PI:Ns}=Math,Op=2*Ns,fi=(...i)=>new O(...i),er=()=>new Vt,cy=i=>Math.atan2(vn(i),Qi(i)),uy=[[-.044,.097],[-.031,.102],[-.007,.107],[.104,.111],[.13,.112],[.165,.11],[.184,.107],[.206,.102],[.224,.09]];function Do(i){let e=-1;for(let[t,n]of uy)e=Us(e,n*Qi(i)+t*vn(i));return e+.002}function Pp(i,e,t){let n=i["Cuisse"+e],r=i["Jambe"+e],s=i["Pied"+e],o=i["Orteils"+e],a=d=>d.getWorldPosition(fi()),l=a(r).sub(a(n)),c=a(s).sub(a(r)),u=l.length(),h=c.length();return{a:n,b:r,c:s,d:o,side:t,l:u,r:h,upper:l.normalize(),lower:c.normalize(),start:a(n).sub(a(i.Bassin)),q1:n.getWorldQuaternion(er()),q2:r.getWorldQuaternion(er()),q3:s.getWorldQuaternion(er()),lock:!1,plant:fi(),target:fi(),hip:fi(),knee:fi(),ground:0,foot:fi(),yaw:0,roll:0,phase:0}}var Ir=fi(),Ol=fi(),Lp=fi(),Sh=er(),Th=er(),Ip=er(),Ah=er(),Fp=new Gi;function hy(i,e){let{a:t,b:n,c:r,upper:s,lower:o,l:a,r:l,target:c,hip:u,knee:h,side:d}=i;Ir.subVectors(c,u);let f=tt(Ir.length(),Dp(a-l)+1e-4,a+l-2e-4);Ir.normalize(),Ol.set(.087*d,0,1),Ol.addScaledVector(Ir,-Ol.dot(Ir)).normalize();let g=(a*a-l*l+f*f)/(2*f);h.copy(u).addScaledVector(Ir,g).addScaledVector(Ol,Up(Us(a*a-g*g,0))),c.copy(u).addScaledVector(Ir,f),Sh.setFromUnitVectors(s,Lp.subVectors(h,u).normalize()).multiply(i.q1),Th.setFromUnitVectors(o,Lp.subVectors(c,h).normalize()).multiply(i.q2),Ip.setFromEuler(Fp.set(i.roll,i.yaw,0,"YXZ")).multiply(i.q3),t.quaternion.copy(Ah.copy(e).invert()).multiply(Sh),n.quaternion.copy(Ah.copy(Sh).invert()).multiply(Th),r.quaternion.copy(Ah.copy(Th).invert()).multiply(Ip)}function fy(i,e,t){let n=i.side,r=t.pace,s=t.effort,o=e.angle,a=(t.phase+(n===1?0:.5))%1,l=t.duty,c=t.stride*l,u=c*vt(.421,.342,r),h=u-c,d=a/l,f=ft(.56,1,d),x=-.207*(1-ft(0,.255,d))*(1-r*.66)+(.946+.164*r)*f,p=u-t.stride*a,m=0,y=a<l;if(!y){let G=(a-l)/(1-l),D=ft(.025,.878,G);p=vt(h,u,D)-.033*vn(Op*G),x=(.946+.164*r)*(1-ft(.09,.74,G))-.207*(1-r*.66)*ft(.62,.95,G),m=(.092+.197*r)*vn(Ns*G)**1.17*(1+.47*Qi(Ns*G)),p-=.137*r*vn(Ns*G)**1.52}let _=n*vt(.143,.086-.021*r,s);p=vt(.006,p,s),m*=s,x*=s;let b=Qi(o),S=vn(o),A=n*.035*s,R=e.x+_*b+p*S,C=e.z-_*S+p*b;if((!y||t.airborne||s<.36||a<i.phase-.2)&&(i.lock=!1),y&&s>=.36&&!t.airborne){i.lock||(i.plant.set(R,0,C),i.lock=!0,i.heading=o);let G=cy(i.heading-o),D=ly(R-i.plant.x,C-i.plant.z),N=ft(.36,.9,s)*(1-ft(.12,.54,Dp(G)))*(1-ft(.061,.21,D));R=vt(R,i.plant.x,N),C=vt(C,i.plant.z,N),_=tt((R-e.x)*b-(C-e.z)*S,n===1?.036:-.23,n===1?.23:-.036),p=(R-e.x)*S+(C-e.z)*b,A+=G*N}i.phase=a;let v=.109*vn(x)+(x>0?.184:-.024)*(1-Qi(x));p+=v;let M=n*t.leg,B=Pi(e.x+_*b+p*S,e.z-_*S+p*b,e.home);if(!e.home)for(let G of[-.045,.115,.194]){let D=p+G;B=Us(B,Pi(e.x+_*b+D*S,e.z-_*S+D*b))}y||(m+=s*.038*vn(Ns*(a-l)/(1-l)));let F=B-t.y+Do(x)+m;if(t.airborne){let G=t.travel,D=ft(0,.29,G),N=ft(.62,1,G),I=D-N,U=ft(.35,3.8,t.jumpSpeed),z=!!t.vault,k=z?ft(.015,.274,G)*(1-ft(.69,.967,G)):I,q=M===1,ee=z?q?.285:-.053:q?.078+U*.232:-.132-U*.252,be=n===t.leg?.244:-.121,ne=z?q?.192:.73:q?.035:.89;if(x=vt(vt(x,0,N),ne,D-N),p=vt(vt(p,be*(.5+.45*U),N),ee,D-N),_=vt(_,n*(z?.154:.125),I),z){let W=ft(0,.14,G)*(1-ft(.238,.438,G)),se=t.vault.d*(t.vault.bench-e.x);p=vt(p,-.159,W),x=vt(x,.968,W),G<.255&&(p=Np(p,se-.595+.138*vn(x)))}F=Do(x)+m*(1-D)+k*(z?.52:q?.145+.095*U:.103+.034*U),F=Us(F,B-t.y+Do(x)),A*=1-D}else if(t.landing>0){let G=ft(0,.19,.285-t.landing);p=vt((n===t.leg?.244:-.121)*(.5+.45*ft(.35,3.8,t.jumpSpeed)),p,G),F=B-t.y+vt(.114,Do(x)+m,G),x*=G}i.yaw=A,i.roll=x,i.ground=B,i.target.set(_,F,p)}function Bp(i,e){let t=[Pp(i,"L",1),Pp(i,"R",-1)],n=i.Bassin,r=er(),s=n.getWorldPosition(fi());function o(a,l){let c=l.effort,u=l.phase*Op,h=l.pace,d=Qi(u*2),f=l.bank,g=l.airborne?vn(Ns*l.travel):0,x=Ls(l),p=c*(1-g),m=p*(.032-.019*h)*vn(u-.17),y=vt(-.035-.031*d,-.071-.053*vn(2*u-.31),h)*p;e.position.set(m+f*.081,y-.115*l.load-.152*x-.026*l.brake+.02*g,.032*l.tilt),r.setFromEuler(Fp.set(.017*p,-.122*Qi(u)*p,-.048*vn(u)*p+f*.21,"YXZ")),n.quaternion.copy(r);let _=0;for(let A of t){fy(A,a,l),A.hip.copy(A.start).applyQuaternion(r).add(s).add(e.position);let{hip:R,target:C}=A,v=(A.l+A.r-.0015)**2-(R.x-C.x)**2-(R.z-C.z)**2;_=Us(_,R.y-C.y-Up(Us(.05,v)))}_=Np(.16,_),e.position.y-=_;let b=Qi(a.angle),S=vn(a.angle);for(let A of t){A.hip.y-=_,hy(A,r);let{x:R,y:C,z:v}=A.target;A.foot.set(a.x+R*b+v*S,l.y+C-Do(A.roll),a.z-R*S+v*b)}return t}return{place:o,legs:t}}var ln=(...i)=>new O(...i),wh=Vt,zp=2*Math.PI;function kp(i,e=!0){let t=new pt,n=i.scene,r=new pt;t.add(r),r.add(n);let s={},o={},a=[];n.updateMatrixWorld(!0),n.traverse(Se=>{Se.isBone&&(s[Se.name]=Se,o[Se.name]={rot:Se.quaternion.clone(),parent:Se.parent.getWorldQuaternion(new wh).invert()}),Se.isMesh&&(Se.frustumCulled=!1,Se.castShadow=e,Se.receiveShadow=!0,Se.material?.alphaTest>0&&(Se.material.alphaToCoverage=!0,Se.material.map.anisotropy=4),Se.morphTargetInfluences&&a.push(Se))});let l=n.getObjectByName("Jayley");if(l?.isSkinnedMesh){let{position:Se,skinWeight:ue,skinIndex:J}=l.geometry.attributes,ie=["MainR","MainL"].map(ve=>l.skeleton.bones.indexOf(s[ve]));for(let ve=0;ve<Se.count;ve++)Se.getY(ve)<.904&&Math.abs(Se.getX(ve))>.165&&(J.setXYZW(ve,ie[+(Se.getX(ve)>0)],0,0,0),ue.setXYZW(ve,1,0,0,0));ue.needsUpdate=J.needsUpdate=!0}let c=new dl(n);c.clipAction(i.animations[0]).play();let h=new pt,d=new pt;r.add(h),h.add(d);function f(Se,ue,J,ie,ve,me){let w=new lt(ue,new Rt({color:J,roughness:.82}));return w.position.set(ie,ve,me),Se.add(w),w.castShadow=e,w}let g=6117442;d.position.set(-.347,.895,-.172),d.rotation.x=.22;let x=f(d,new tl(.155,.304,5,12),g,0,0,0);x.rotation.x=Math.PI/2,x.scale.x=.8;for(let Se of[-1,1]){let ue=f(d,new Mr(.154,.014,5,20),4404002,0,0,Se*.14);ue.scale.x=.83;let J=f(d,new Mr(.142,.006,5,20),12161383,0,0,Se*.218);J.scale.x=.83}f(d,new Ht(.012,.062,.105),11901544,-.128,0,.002);let p=Bp(s,r),m=[ln(),ln(-.197,1.158,-.169),ln(.08,1.428,-.147),ln(.14,1.536,-.052),ln(.146,1.55,.034),ln(.113,1.485,.147),ln(.032,1.368,.197),ln(-.133,1.195,.172),ln()],y=m.map(Se=>Se.clone()),_=new bo(y),b=28,S=6,A=new ol(_,b,.022,S,!1),R=f(h,A,5588532,0,0,0);R.frustumCulled=!1;let C=f(h,new Ht(.061,.053,.04),12819556,.041,1.344,.188),v=s.Thorax.matrixWorld.clone().invert(),M=new Xe,B=ln(),F=ln(),G=ln(),D=ln(),N=ln();function I(){s.Thorax.updateWorldMatrix(!0,!1),M.copy(r.matrixWorld).invert().multiply(s.Thorax.matrixWorld).multiply(v),d.updateMatrix(),y[0].set(0,.106,-.153).applyMatrix4(d.matrix),y.at(-1).set(0,.11,.155).applyMatrix4(d.matrix);for(let J=1;J<y.length-1;J++)y[J].copy(m[J]).applyMatrix4(M);y[1].lerp(y[0],.14),y[7].lerp(y[8],.12),C.position.copy(y[6]),C.quaternion.setFromRotationMatrix(M),C.rotateZ(-.66);let{position:Se,normal:ue}=A.attributes;G.set(.85,-.54,0);for(let J=0;J<=b;J++){_.getPoint(J/b,B),_.getTangent(J/b,F),D.crossVectors(F,G).normalize(),G.crossVectors(D,F);for(let ie=0;ie<=S;ie++){let ve=zp*ie/S,me=J*(S+1)+ie;N.copy(G).multiplyScalar(-Math.cos(ve)).addScaledVector(D,Math.sin(ve)),ue.setXYZ(me,N.x,N.y,N.z),N.multiplyScalar(.018).add(B),Se.setXYZ(me,N.x,N.y,N.z)}}Se.needsUpdate=ue.needsUpdate=!0}let U=new pt;r.add(U),f(U,new Ht(.082,.211,.218),12160342,0,0,0),f(U,new Ht(.087,.012,.22),16501901,0,.044,0),f(U,new Ht(.085,.213,.012),7624247,0,0,.027),f(U,new Ht(.004,.061,.118),16770749,-.043,-.043,.026);let z=ln(),k=new Xe,q=new Gi,ee=new wh,be=new wh,ne=Object.values(s).map(Se=>[Se,Se.quaternion.clone()]),W=0,se=0,_e=0,pe=0,Te=0;function Me(Se,ue,J=0,ie=0,ve=1){let me=s[Se],w=o[Se];ee.setFromEuler(q.set(ue,J,ie,"YXZ")).premultiply(w.parent).multiply(be.copy(w.parent).invert()).multiply(w.rot),me.quaternion.slerp(ee,ve)}function Ce(Se,ue,J,ie){for(let[xe,Je]of ne)xe.quaternion.copy(Je);c.update(Se);for(let[xe,Je]of ne)Je.copy(xe.quaternion);t.position.set(ue.x,J.y,ue.z),t.rotation.y=ue.angle;let ve=zp*J.phase,me=J.pace,w=J.airborne?Math.sin(Math.PI*J.travel):0,T=J.airborne?ft(0,.27,J.travel)*(1-ft(.62,1,J.travel)):0,K=J.load,de=Ls(J),he=J.effort*(1-T),ye=Math.cos(ve-.11),Ue=Math.sin(ve),Ee=K*.198+.276*de+w*(J.vault?.318:.128),Ie=ye*he*.136,ze=J.tilt+J.bank*.025,qe=tt(J.turn*.038,-.32,.32);h.visible=ue.home?ue.step>=2:!ue.room,U.visible=!ue.home&&ue.job==="carry",p.place(ue,J),Te=tt(he+K+de+w*2+Math.abs(qe)*2+Math.abs(ze)*3,0,1),Me("Colonne",(.044+.122*me)*he+Ee*.67+ze*.67,Ie+.26*qe,J.bank*.49-.041*Ue*he,Te),Me("Thorax",.035*me*he+.44*Ee+ze*.24,Ie*.84+.32*qe,.039*Ue*he+.27*J.bank,Te),Me("Cou",-.114*me*he-.54*Ee-.39*ze,-Ie*.45+.29*qe,-J.bank*.39,Te),Me("Tete",-.019*he-.045*me*he-.26*Ee-.24*ze-.034*de,-Ie*.43+qe*.35,-.28*J.bank,Te);for(let[xe,Je]of[[1,"L"],[-1,"R"]]){let Ye=ye*xe,je=xe*J.leg===1,ke=xe<0,E=h.visible&&ke,X=(.381+.283*me)*(E?.75:1),Y=he*(X*Ye+.073+.354*me),$=(-.069-.733*me-.121*Math.max(0,-Ye))*he,H=(.012+.033*me)*he+(E?.179:0);Y+=.74*K+.19*de,Y=vt(Y,je?.82:-.708,T),$=vt($,je?-.42:-.783,T),H+=.186*de+w*(J.vault?.568:.356),U.visible&&ke&&(Y=.265+.082*Ye*he,$=-1.42,H=-.011),Me("Clavicule"+Je,0,.024*Ye*he,.034*xe*(w-.41*de),Te),Me("Bras"+Je,Y,-xe*.071*he,xe*H,E||U.visible&&ke?1:Te),Me("AvantBras"+Je,$,-xe*.092*me*he,0,U.visible&&ke?1:Te),Me("Main"+Je,.086*Ye*me*he,xe*.079*he,0,Te)}if(U.visible&&(r.updateWorldMatrix(!0,!1),k.copy(r.matrixWorld).invert(),s.MainR.getWorldPosition(z).applyMatrix4(k),U.position.copy(z).add(j.set(.048,.05,-.049)),U.rotation.set(.071+.055*Ue*he,.045,.093)),h.visible){let xe=Math.max(1,Math.ceil(Se*120)),Je=Se/xe;for(let Ye=0;Ye<xe;Ye++)se+=(112*(.119*Ue*he+.41*ze+.24*w-.227*de-W)-13*se)*Je,W+=se*Je,pe+=(125*(.128*ye*he+.73*J.bank-_e)-15*pe)*Je,_e+=pe*Je;d.position.set(-.348-Math.abs(_e)*.085,.891+.03*Ue*he+.047*w-.033*de,-.198-.31*W),d.rotation.set(.191+.086*ye*he+.46*W,_e,.039*Ue*he+.19*_e),I()}}function Ve(Se,ue){h.visible=U.visible=!1;for(let[ve,me]of ne)ve.quaternion.copy(me);c.update(ue);for(let[ve,me]of ne)me.copy(ve.quaternion);let J=Math.cos(Se.angle),ie=Math.sin(Se.angle);t.position.set(Se.x+.417*J-.26*ie,Se.y-.52,Se.z-.417*ie-.26*J),t.rotation.y=Se.angle,r.position.set(0,0,0),r.rotation.x=0,s.Bassin.quaternion.identity(),Me("Colonne",-.12+Se.pitch),Me("Thorax",.052,-Se.steer*.19,Se.roll*.36),Me("Cou",.05,-Se.steer*.23),Me("Tete",.031,Se.steer*.53);for(let ve of[-1,1]){let me=ve===1?"L":"R";Me("Cuisse"+me,-1.62,0,.03*ve),Me("Jambe"+me,1.18),Me("Pied"+me,.3),Me("Bras"+me,-.58+Se.steer*ve*.34,0,ve*.041),Me("AvantBras"+me,-.91,Se.steer*.42)}}let j=ln();return{anchor:t,update:Ce,sit:Ve,model:n,feet:p.legs,duff:h,parcel:U,body:r}}var Fl=(...i)=>new O(...i);function Vp(i,e,t,n=!1,r=null){let s=new Ha,o=new Ft(54,1,.065,255),a=new Wi,l=new Ss(16764565,2.44),c=new cl(14740479,13867139,1.66);s.add(l,c,l.target),i.outputColorSpace=xt,i.shadowMap.enabled=!0,i.shadowMap.type=Au,l.castShadow=!0,l.shadow.mapSize.setScalar(n?1024:2048),Object.assign(l.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.12,far:115}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=.037,l.shadow.bias=-32e-5;let u=new Va(15971989,.0091);s.fog=u;let h=Cp(s,e,n,r),d=ip(),f=kp(t);s.add(d.root,f.anchor);let g=e(128,128),x=g.getContext("2d"),p=x.createRadialGradient(64,64,2,64,64,62);p.addColorStop(0,"rgba(24,16,24,.82)"),p.addColorStop(.52,"rgba(20,12,20,.43)"),p.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=p,x.fillRect(0,0,128,128);let m=new lt(new en(2,2),new _t({map:new _s(g),transparent:!0,opacity:.85,color:3152932,depthWrite:!1}));m.scale.set(.55,.41,1),m.rotation.x=-Math.PI/2,s.add(m);let y=f.feet.map(()=>{let W=new lt(m.geometry,m.material.clone());return W.rotation.order="YXZ",W.rotation.x=-Math.PI/2,W.scale.set(.146,.239,1),s.add(W),W}),_=0,b=null,S=4.25,A=null;function R(W,se,_e){let pe=Math.max(0,se.y-se.base),Te=se.base+.46*pe-.052*Ls(se)-.027*se.load;(W.home!==b||A!==se)&&(_=Te,b=W.home,A=se,S=N),_+=(Te-_)*(1-Math.exp(-_e*12)),m.material.opacity=.35*Math.exp(-pe*1.9),m.scale.set(.53+.21*pe,.42+.32*pe,1),m.position.set(W.x,.018+Pi(W.x,W.z,W.home),W.z);for(let Me=0;Me<y.length;Me++){let Ce=y[Me],Ve=f.feet[Me],j=Ve.foot,Se=W.angle+Ve.yaw,ue=j.x+.068*Math.sin(Se),J=j.z+.068*Math.cos(Se),ie=Pi(ue,J,W.home);Ce.visible=j.y-ie<.235,Ce.rotation.y=Se,Ce.position.set(ue,ie+.007,J),Ce.material.opacity=.87*Math.exp(-Math.max(0,j.y-ie)*12.8)}}let C=new pt,v=new lt(new sl(.69,.75,48),new _t({color:16764502,side:Bt,transparent:!0,opacity:.82}));v.rotation.x=-Math.PI/2,C.add(v);let M=new lt(new rl(.198),new _t({color:16767604}));M.scale.y=1.48,C.add(M),s.add(C);let B=Fl(),F=Fl(),G=[...Ki,...xn,...Vn.map(([W,se])=>[W,se,.44,.44,10,1]),...$i.map(([W,se])=>[W,se,.21,.21,7,1]),[11.15,-10.52,1,1.1,2.7,1]],D=.136,N=4.25;function I(W,se){i.setSize(W,se,!1),h.resize(W,se);let _e=W/se;o.aspect=_e,o.fov=_e<.83?61:54,o.updateProjectionMatrix();let pe=Math.max(14.58,12.4*_e);Object.assign(a,{left:-pe/2,right:pe/2,bottom:-pe/(2*_e),top:pe/(2*_e),near:.04,far:80}),a.position.set(.5,16,14),a.lookAt(0,0,0),a.updateProjectionMatrix()}function U(W,se,_e){if(W.home)return a;let pe=W.yaw;B.set(W.x,1.34+_+.36*(D-.136),W.z),F.set(-Math.sin(pe)*Math.cos(D),Math.sin(D),Math.cos(pe)*Math.cos(D));let Te=N+.165*_e.pace*_e.effort;for(let Me=.4;Me<=Te;Me+=.16){let Ce=W.x+Me*F.x,Ve=W.z+Me*F.z;if(xn.some(j=>j[4]!=="bus"&&Math.abs(Ce-j[0])<j[2]*.5+.23&&Math.abs(Ve-j[1])<j[3]*.5+.23)){F.y=Math.max(F.y,Math.min(.78,(1.83-B.y)/Me));break}}for(let Me=.4;Me<=Te;Me+=.135){let Ce=W.x+Me*F.x,Ve=W.z+Me*F.z,j=B.y+Me*F.y;if(G.some(Se=>Math.abs(Ce-Se[0])<Se[2]*.5+.23&&Math.abs(Ve-Se[1])<Se[3]*.5+.23&&j<(Se[5]?Se[4]+.2:Se[4]==="bus"?3.55:1.72))){Te=Math.max(.36,Me-.21);break}}return S=Te<=S||!se?Te:S+(Te-S)*(1-Math.exp(-se*7.7)),Te=S,o.position.copy(B).addScaledVector(F,Te),o.position.y=Math.max(.44,o.position.y),o.lookAt(B),f.anchor.visible=Te>1.08,o}let z=new lt(new en(2,2),new wn({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 coord;void main(){coord=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 coord;void main(){float v=smoothstep(.22,1.98,dot(coord,coord));gl_FragColor=vec4(.051,.031,.053,.224*v);}"}));z.frustumCulled=!1,z.renderOrder=5e3,h.root.add(z),h.excluded.push(z);let k=null,q=null,ee=3;function be(W,se,_e){let pe=se.fleet[se.seat],Te=Math.abs(pe.speed),Me=se.look||pe.gear<0&&Te>.35,Ce=se.view===1&&!Me,Ve=Ce?Math.PI-pe.angle:W.yaw+(Me?Math.PI:0),j=Math.sin(Ve),Se=-Math.cos(Ve),ue=pe.y,J=tt(N+2.55+Te*.083,5.55,10),ie=(D+.178)*J+.76,ve=(o.aspect<.82?65:55)+Math.min(7,Te*.55);if(Ce){let me=Is(pe,.15,1.08);o.position.set(me.x,ue+1.37-pe.pitch*.8,me.z),B.set(me.x+j*12,ue-.34-pe.pitch*4,me.z+Se*12),ve=o.aspect<.82?81:76}else{B.set(pe.x+j*(1.15+Te*.096),ue+1.11,pe.z+Se*(1.15+Te*.096));let me=tt(ie,2.1,7.3);for(let w=.75;w<J;w+=.33){let T=pe.x-j*w,K=pe.z-Se*w;for(let de of G){if(de===xn[pe.id]||Math.abs(T-de[0])>de[2]*.5+.25||Math.abs(K-de[1])>de[3]*.5+.25)continue;let he=de[5]?de[4]+.36:de[4]==="bus"?3.74:1.69;if(he>5.5){if(de[2]>3){J=Math.max(2.84,w-.38),me=Math.max(me,4.2);break}}else me=Math.max(me,Math.min(6.7,1.33+(he-1.04)*J/w))}}ee=me>=ee?me:ee+(me-ee)*(1-Math.exp(-_e*7)),o.position.set(pe.x-J*j,ue+ee+pe.impact*.043*Math.sin(se.clock*83),pe.z-J*Se)}return o.fov=ve,o.updateProjectionMatrix(),o.lookAt(B),o}function ne(W,se,_e,pe,Te,Me=Ro(W),Ce=null){Ce||(q??=Pl(W),Ce=q);let Ve=!!Ce.seat;k!==W.home&&(k=W.home,d.root.visible=k,h.root.visible=!k,s.fog=k?null:u,s.background=new Ge(k?1256504:16429956),c.intensity=k?1.95:1.75,l.intensity=k?1.81:3.72,c.color.set(k?16772834:14740479),c.groundColor.set(k?12358295:13867139),l.color.set(k?16767662:16764565));let j=W.home?0:Math.round(W.x/2)*2,Se=W.home?0:Math.round((W.z-6)/2)*2;if(l.position.set(j+(W.home?23:10.8),W.home?31:15,Se-(W.home?40:50)),l.target.position.set(j,0,Se),d.mom.visible=W.step>=2,W.home||h.tick(se,_e,W,Ce),m.visible=!Ve,y.forEach(ie=>ie.visible=!Ve),f.anchor.visible=!0,Ve)f.sit(Ce.fleet[Ce.seat],se),f.anchor.visible=Ce.view!==1||!!Ce.look||Ce.fleet[Ce.seat].gear<0;else if(f.update(se,W,Me,_e),R(W,Me,se),Ce.door){let ie=Ce.door,ve=Ce.fleet[ie.id],me=ie.in?ie.f:1-ie.f,w=tt((me-.165)/.404,0,1);f.anchor.position.lerp(Fl(ve.x,ve.y-.417,ve.z),w*.642),f.body.rotation.x=.39*w}else f.body.rotation.x=0;C.visible=!!Te,Te&&(C.position.set(Te.x,.055,Te.z),M.position.y=2.19+Math.sin(_e*3)*.088,M.rotation.y=_e*1.72),!Ve&&o.fov!==(o.aspect<.83?61:54)&&(o.fov=o.aspect<.83?61:54,o.updateProjectionMatrix());let ue=Ve?be(W,Ce,se):U(W,se,Me);if(W.home||h.reflect(i,s,ue,[C,f.anchor,m,...y,...h.excluded]),i.render(s,ue),!Te)return null;let J=Fl(Te.x,2.47,Te.z).project(ue);return[J.x,J.y,J.z]}return{draw:ne,resize:I,jay:f,city:h,scene:s,cam:o,homeCam:a,look:W=>D=tt(D+W,-.15,.85),zoom:W=>N=tt(N+W,2.15,6.6)}}var Bl=2*Math.PI;function zl(i,e,t,n,r="map",s=0,o=null,a=null){let l=i.getContext("2d"),c=i.width,u=i.height,h=r==="radar",d=r==="map",f=c<650,g=e.home,x="#fff1cc",p="#132d39",m="#ffd46f",y="#84e7cf",_="#e14a33",b="#218184",S=g?Math.min(c/14,u/11):h?c/(a?.seat?64:47):d?Math.min(c/75,u/108):a?.seat?Math.min(c/44,u/52):Math.min(c/37,u/40),A=d||g?0:e.x,R=d||g?0:e.z,C=(N,I)=>[c/2+(N-A)*S,u/2+(I-R)*S];function v(N,I,U,z,k){l.fillStyle=k;let[q,ee]=C(N-U/2,I-z/2);l.fillRect(q,ee,U*S+.25,z*S+.25)}function M(N,I,U,z){l.beginPath(),l.arc(...C(N,I),U,0,Bl),l.fillStyle=z,l.fill()}function B(N,I,U,z,k=p){l.font="bold "+z+"px Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle=k,l.fillText(N,...C(I,U))}function F(N,I,U,z,k,q=p){M(N,I,U+2,p),M(N,I,U,k),B(z,N,I+.04,U*1.14,q)}if(l.fillStyle=h?"#174b54":"#186174",l.fillRect(0,0,c,u),g){v(0,0,12.15,7.26,"#ead2a4"),v(-3.52,0,4.96,7.06,"#cf8654");for(let[N,I,U,z]of bl)v(N,I,U,z,"#7c503e");v(-4.75,-1.23,1.81,2.13,b),v(-2.78,-2.36,.74,.68,p),v(5.3,-1.36,.59,.56,_),e.step>=2&&M(2,-1.58,S*.23,b)}else{let I=function(U,z,k=!1){let q=h?Math.max(S,2):S;l.save(),l.translate(...C(U.x,U.z)),l.rotate(-U.angle),l.fillStyle="#06152155",l.fillRect(-.85*q,-2.14*q,2.1*q,4.96*q),l.fillStyle=z,l.fillRect(-q,-2.43*q,q*2,4.86*q),l.strokeStyle=k?"#fff5b4":p,l.lineWidth=k?2.75:1,l.strokeRect(-q,-2.43*q,2*q,4.86*q),l.fillStyle="#203242",l.fillRect(-.85*q,-1.54*q,q*1.7,2.65*q),l.fillStyle=z,l.fillRect(-.75*q,-.89*q,q*1.5,1.15*q);for(let ee of[-1,1])l.fillStyle="#fff4c4",l.fillRect((ee*.59-.28)*q,2.16*q,.56*q,.24*q),l.fillStyle=k&&U.brake?"#ff3e14":"#ac3929",l.fillRect((ee*.59-.31)*q,-2.48*q,.62*q,.24*q);k&&(l.fillStyle="#ffdc75",l.beginPath(),l.moveTo(-q,2.9*q),l.lineTo(q,2.9*q),l.lineTo(0,3.92*q),l.fill()),l.restore()};v(2,0,70,102,"#e1c49b"),v(0,0,12,105,"#58616a");for(let U of[17,-19.75])v(0,U,65,8.7,"#58616a");for(let U of[-1,1])v(U*29.4,0,4.75,97,"#6da180");for(let U of[-1,1])v(27.18*U,-1.5,4.22,29,"#58616a");for(let U=-49;U<52;U+=4)v(0,U,.19,2,m);for(let U=0;U<10;U++)for(let z of[-22.65,14,-16.84,20])v(-5.41+U*1.18,z,.54,1.79,"#cbc4ab");let N=!h&&!d;if(N){for(let U of[-1,1]){v(U*6.01,0,.24,98,"#fdf1cc");for(let z=-49;z<50;z+=4)Math.abs(z-17)>4&&Math.abs(z+20)>4&&v(U*3.71,z,.085,2.38,"#d7c6a9");for(let z=-49;z<49;z+=1.46)Math.abs(z-17)>4.4&&Math.abs(z+20)>4.4&&v(U*9.58,z,6.9,.024,"#6a504934");for(let z=6.5;z<13;z+=1.46)v(U*z,0,.02,97,"#43252c0e")}for(let U=-49;U<50;U+=6.5)v(-38.6,U,1.52,6.51,"#a47958"),v(-42,U,.42,4.26,"#eee8c9"),v(-42,U,.71,2.18,"#88bdc2"),v(-42,U+.82,.71,.24,"#1c4259");for(let[U,z,k,q,ee]of Ki)v(U-ee*.12,z+ee*.22,k,q,"#46222237")}for(let[U,z,k,q,ee,be]of Ki){if(v(U+.65,z+1,k,q,"#997459"),v(U,z,k,q,x),v(U,z,k-1.09,q-1,be==="motel"?"#d26553":be==="shop"?p:b),N){let ne=U-Math.sign(U)*k*.5;v(ne,z,2.3,q,"#273842"),v(ne-Math.sign(U),z,.19,q,"#ffb550");for(let W=-q/2+.63;W<q/2;W+=1.62)v(ne-Math.sign(U)*.39,z+W,.84,.16,"#ffe7a7");for(let W=1.6;W<k-1;W+=1.23)v(U-k/2+W,z,.059,q-1.42,"#1228322e");for(let W of[-1,0,1])v(U+1.67,z+W*q*.25,1.45,1.52,"#172a34aa")}if(!h)for(let ne=-1;ne<=1;ne++)v(U+2,z+ne*q*.25,1.4,1.46,"#ffffff3b")}for(let[U,z]of Vn)M(U+.33,z+.3,S*.94,"#263f3655"),M(U,z,S*.83,"#316948"),M(U-.12,z-.19,S*.51,"#699050");for(let[U,z,k,q,ee]of xn.slice(0,1))v(U,z,k,q,ee==="bus"?"#eee0bc":p),v(U,z,k*.74,q*.47,"#9bafaa");if(N){for(let[U,z]of Vn){l.save(),l.translate(...C(U,z));for(let k=0;k<10;k++)l.rotate(2.4),l.fillStyle=["#306447","#89a440","#49894c"][k%3],l.beginPath(),l.ellipse(S*.53,0,S*(.61+.28*Math.sin(k)),S*.159,.12,0,Bl),l.fill();l.restore()}for(let[U,z,k,q,ee]of xn.slice(0,1)){v(U-k*.39,z,.092,q*.91,"#b37759"),v(U,z-.12,k*.72,q*.27,ee==="bus"?"#ced4c0":"#b09f89");for(let be of[-1,1])v(U+be*k*.34,z+q*.46,k*.185,.128,"#ff8551")}}if(a){for(let U of a.fleet)U&&U.id!==a.seat&&I(U,Cl[U.type]);if(!d)for(let U of a.traffic)I(U,U.dir===1?"#e1c593":"#d9b4a1")}d&&B("BAIE DE MIRALUZ",0,-51,S*1.36,x)}let G=g?uh[e.step]:gn[t];if((G||n.length)&&(!a?.seat||n.length)){l.beginPath(),l.moveTo(...C(e.x,e.z));for(let N of n.length?n:[G])l.lineTo(...C(N.x,N.z));l.lineJoin="round",l.lineCap="round",l.strokeStyle="#282335ae",l.lineWidth=h?8:6,l.stroke(),l.strokeStyle=m,l.lineWidth=h?5:3.9,l.stroke()}let D=h?11:d?14:Math.max(14,S*.67);if(!g)for(let[N,I]of Object.entries(gn))t!==N&&F(I.x,I.z,D,I.icon,p,x);if(G){let N=G.x,I=G.z;if(h&&!g&&At(e,G)>(a?.seat?26:19.8)){let U=(a?.seat?26:19.8)/At(e,G);N=e.x+(N-e.x)*U,I=e.z+(I-e.z)*U}F(N,I,D*1.24,G.icon,m)}if(!g&&a?.seat){let N=a.fleet[a.seat],I=Math.max(S,h?2.34:d?3.5:2);l.save(),l.translate(...C(N.x,N.z)),l.rotate(-N.angle),l.fillStyle="#0a1525",l.fillRect(-1.16*I,-2.6*I,2.32*I,5.2*I),l.fillStyle=Cl[N.type],l.fillRect(-I,-2.43*I,2*I,4.86*I),l.strokeStyle=m,l.lineWidth=2,l.strokeRect(-I,-2.43*I,2*I,4.86*I),l.fillStyle=p,l.fillRect(-.85*I,-1.56*I,1.7*I,2.62*I),l.fillStyle=Cl[N.type],l.fillRect(-.7*I,-.93*I,1.4*I,1.18*I);for(let U of[-1,1])l.fillStyle="#fff9ce",l.fillRect((U*.62-.26)*I,I*2.15,I*.52,.31*I),l.fillStyle=N.brake?"#ff4424":"#993334",l.fillRect((U*.62-.26)*I,-I*2.45,I*.52,.33*I);l.fillStyle=m,l.beginPath(),l.moveTo(-I,2.95*I),l.lineTo(I,2.95*I),l.lineTo(0,3.76*I),l.fill(),l.restore()}else{let[N,I]=C(e.x,e.z),U=h?15:d?10:Math.max(12,Math.min(28,S*.5)),z=o?Math.max(0,o.y-o.base):0;z>.01&&(l.fillStyle="rgba(10,26,38,.44)",l.beginPath(),l.ellipse(N,I,U,U*.55,0,0,Bl),l.fill()),l.save(),l.translate(N,I-z*U*1.65),l.rotate(e.angle+Math.PI),U*=1+z*.27,l.beginPath(),l.moveTo(0,-U*1.35),l.lineTo(U,U),l.lineTo(0,.64*U),l.lineTo(-U,U),l.closePath(),l.fillStyle=h?"white":y,l.lineWidth=h?4:3,l.strokeStyle=p,l.fill(),l.stroke(),l.restore()}return h&&(l.fillStyle=p,l.beginPath(),l.arc(c/2,17,14,0,Bl),l.fill(),l.font="bold 17px sans-serif",l.fillStyle=x,l.fillText("N",c/2,18)),{screen:(N,I)=>({x:(N*c-c/2)/S+A,z:(I*u-u/2)/S+R}),scale:S}}var we=i=>document.getElementById(i),Ho=i=>'<svg aria-hidden="true"><use href="#'+i+'"/></svg>',Wn=up(),Re,Fo={},te,ct,ti=null,tn=!1,Vl=!1,Dr,Kt="loading",Ln=0,wt={},Hl=[0,0],fn=[],dn=!1,Vs,zs=[],Oo=0,Gl=null,Fs=!1,Yp="nsgr-forty-bucks-02",Nr=matchMedia("(pointer:coarse)").matches,Pn,ql=!0;try{let i=JSON.parse(localStorage.getItem(Yp));vh(i)&&(Pn=i)}catch{ql=!1}function Mn(){if(!te||!Re||ct?.airborne||ct?.vault||ct?.windup)return;let i=gp(te,Re);if(i){Pn=i;try{localStorage.setItem(Yp,JSON.stringify(Pn))}catch{ql=!1}}}var Ct=(i,e)=>{we(i).textContent!==e&&(we(i).textContent=e)};function jp(){Wn.motor(null),tn=!1,ht(),we("title").hidden=!1,we("hud").hidden=!0,we("start").innerHTML=(Pn?"Continuer":"Jouer \xE0 Miraluz")+Ho("go"),Ct("intro",Pn?"Nouvelle partie":"Depuis le prologue"),Ct("subtitle",Pn?(Pn.home?"Lake Aldercrest":"Miraluz")+"   \xB7   "+Ur(Pn.money)+"   \xB7   "+(Rs(Pn)?Cs(Pn,Rs(Pn)):"Balade libre"):"Un aller simple. Quarante dollars en poche.")}var Hp,Gp;function ni(i){clearTimeout(Hp),Ct("toast",i),we("toast").hidden=!1,Hp=setTimeout(()=>we("toast").hidden=!0,3300)}function ks(i,e=6100){clearTimeout(Gp),Ct("tip",i),we("tip").hidden=!1,Gp=setTimeout(()=>we("tip").hidden=!0,e)}var Ur=i=>i+" $",Wl=i=>[Math.floor(i/60)%24,Math.floor(i)%60].map(e=>("0"+e).slice(-2)).join(" h "),dy=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},Rh=1,kl=0;function Yl(){let i=Math.min(Nr?1.45:1.75,devicePixelRatio||1,Math.sqrt((Nr?108e4:211e4)/(innerWidth*innerHeight)))*Rh,e=Math.round(i*innerWidth),t=Math.round(i*innerHeight);Kt==="3D"?Dr.resize(e,t):(we("alt").width=e,we("alt").height=t),tn&&te&&Nh(0,0)}var Ch;function Bo(){Kt="plan",we("scene").hidden=!0,we("alt").hidden=!1,Yl(),tn&&ks("Mode plan \xB7 La 3D demande WebGL. Tu peux continuer \xE0 jouer ici.",6500)}async function py(){if(Kt!=="loading")return;let i=we("scene"),e;try{if(e=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"})||i.getContext("webgl",{antialias:!0}),!e)return Bo();let t=new mo({canvas:i,context:e,antialias:!0,powerPreference:"high-performance"}),n=new Ms().loadAsync(window.miraluzRooms||"art/interieurs.jpg").catch(()=>null),r=await new vl().loadAsync("Jayley-V8.glb",s=>{s.total&&Ct("loadtext","Jayley Parker \xB7 "+Math.min(99,Math.round(100*s.loaded/s.total))+" %")});Ct("loadtext","Ouverture du quartier\u2026"),Dr=Vp(t,dy,r,Nr,await n),Kt="3D",Yl(),i.addEventListener("webglcontextlost",s=>{s.preventDefault(),Bo()})}catch(t){console.warn("Affichage de secours",t),Bo()}}window.addEventListener("resize",Yl);function Go(){Fo={};for(let i of document.querySelectorAll("[data-pad]"))i.classList.remove("down");wt={},yn=null,Os=null,Hl=[0,0],we("joy").firstElementChild.style.transform=""}function Hs(){Re&&(Re.approach=null),dn=!1,fn=[],ti=null,ct&&mh(ct),Go()}function ht(){if(!we("modal").hidden){let i=we("paper").querySelector("video");i&&(i.pause(),i.removeAttribute("src"),i.load())}we("modal").hidden=!0,we("paper").replaceChildren(),Gl=null}function zt(i,e,t=[],n="",r=null,s=""){Wn.motor(null),ht(),Hs(),we("tip").hidden=!0;let o=we("modal"),a=we("paper");if(o.className=n,o.hidden=!1,Gl=r,a.innerHTML=(s?"<small>"+s+"</small>":"")+'<h2 id="heading">'+i+"</h2>"+e,r){let l=document.createElement("button");l.className="cross",l.setAttribute("aria-label","Fermer"),l.innerHTML=Ho("close"),l.onclick=r,a.append(l)}for(let[l,c]of t){let u=document.createElement("button");u.className="choice "+(a.querySelector(".choice")?"outline":"primary")+(t.length===1?" only":""),u.innerHTML=l+Ho("go"),u.onclick=c,a.append(u)}a.scrollTop=0}function Zp(){let i=Wn.toggle();for(let e of document.querySelectorAll(".audio"))e.innerHTML=Ho(i?"sound":"quiet"),e.setAttribute("aria-label",i?"Couper le son":"Activer le son")}document.querySelector(".audio").onclick=Zp;function Wo(){Mn(),zt("Pause","<p>"+(te.home?"Lake Aldercrest":"Miraluz")+" \xB7 "+Wl(te.mins)+" \xB7 "+Ur(te.money)+'</p><p class="muted">'+(ql?"Partie enregistr\xE9e dans ce navigateur.":"Sauvegarde temporaire, garde cet onglet ouvert.")+" "+(Kt==="3D"?"Vue 3D":"Vue en plan")+"</p>",[["Reprendre",ht],...Re?.seat&&!Re.door?[["Replacer la voiture",xy]]:[],["Carnet et plan",Xo],[Wn.on()?"Couper le son":"Activer le son",()=>{Zp(),Wo()}],["Commandes",Jp],["Retour au titre",jp]],"",ht,"Forty Bucks")}we("menu").onclick=Wo;function Jp(){let i=tn?Wo:ht;zt("Commandes",'<p><b>Au volant</b><br>Choisis Conduire ou appuie sur F pour rejoindre une voiture gar\xE9e. Utilise les fl\xE8ches ou ZQSD. Maintiens Frein ou S pour reculer apr\xE8s l\u2019arr\xEAt. Espace actionne le frein \xE0 main. V change de vue. Sortir ou F arr\xEAte la voiture et fait descendre Jayley.</p><p><b>\xC9cran tactile</b><br>D\xE9place le stick \xE0 gauche. Glisse sur la rue pour tourner la cam\xE9ra et touche le coureur pour changer d\u2019allure. Dehors, touche <b>Sauter</b> pour bondir. Face \xE0 un banc, attends que <b>Franchir</b> apparaisse.</p><p><b>Clavier et souris</b><br>ZQSD, WASD ou fl\xE8ches pour marcher. Maj pour courir. Espace pour sauter ou franchir un banc de face. Glisse avec la souris pour regarder autour de toi. Molette pour zoomer.</p><p><b>Y aller</b> te guide jusqu\u2019au rep\xE8re. Une fois sur place, utilise le m\xEAme bouton ou E pour agir. Le carnet permet de choisir une autre adresse.</p><p class="muted">M ouvre le plan. \xC9chap met en pause. Sans WebGL, le quartier se joue en vue de dessus, avec le nord en haut.</p>',[["Retour",i]],"",i,"No Saints Get Rich I")}we("guide").onclick=Jp;we("credits").onclick=()=>zt("Cr\xE9dits",'<p>Prototype 0.5 \xB7 Une cr\xE9ation de Lucas Pouzin.<br>Santa Velora, \xE9t\xE9 1984.</p><p>Mod\xE8le de Jayley r\xE9alis\xE9 avec Blender et des \xE9l\xE9ments de MakeHuman Community. V\xEAtements adapt\xE9s de Mindfront et punkduck. Visuels de r\xE9f\xE9rence et fonds des vitrines cr\xE9\xE9s avec OpenAI. Rendu 3D par Three.js.</p><p>Polices Bebas Neue, DM Sans et Caveat. Musique synth\xE9tis\xE9e en temps r\xE9el.</p><p class="muted">Cet extrait couvre la maison des Parker et une partie du front de mer de Miraluz. Les villes au loin font partie du d\xE9cor.</p><a href="Credits.txt" target="_blank" rel="noopener">Sources et licences</a>',[["Retour",ht]],"",ht,"Forty Bucks");we("trailer").onclick=()=>{zt("Au volant \xE0 Miraluz",'<video autoplay muted loop playsinline controls src="art/arrivee.mp4" aria-label="Parcours en trois dimensions \xE0 Miraluz"></video><p class="muted">V0.5 \xB7 Du trottoir de la gare au quai, avec les deux cam\xE9ras du jeu. Active le son pour entendre le moteur.</p>',[],"cinema",ht,"Miraluz  \u2022  1984")};async function zo(i){if(!Vl){Vl=!0,ht(),we("loading").hidden=!1,Hs(),te={...i},Re=Pl(te),ct=Ro(te),Vs=null,Fs=!1,Ih=Xl=-10,we("sprint").setAttribute("aria-pressed","false"),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),await py(),we("title").hidden=!0,we("loading").hidden=!0,tn=!0,we("hud").hidden=!1,we("toast").hidden=!0,Vl=!1,Oo=performance.now(),Gs(),Mn();try{Nh(0,0)}catch{Bo()}Re.seat?$p():Kt==="plan"?ks("Mode plan \xB7 WebGL indisponible. \xAB Conduire \xBB reste disponible.",6e3):ks(te.home?"Rejoins le rep\xE8re avec \xAB Y aller \xBB.":Nr?"Touche Conduire pour rejoindre une voiture.":"F pour conduire \xB7 ZQSD ou fl\xE8ches \xB7 E pour agir \xB7 Espace pour sauter",5400),ql||ni("Sauvegarde limit\xE9e \xE0 cet onglet")}}we("start").onclick=()=>zo(Pn||Es());we("intro").onclick=()=>Pn?zt("Recommencer ?","<p>La nouvelle partie remplacera ta progression dans ce navigateur.</p>",[["Garder ma partie",ht],["Commencer \xE0 Lake Aldercrest",()=>zo(Es(!0))],["Arriver \xE0 Miraluz",()=>zo(Es())]],"",ht):zo(Es(!0));function ko(i,e){let t=0;function n(){if(t>=i.length)return e();let[r,s]=i[t++],o=r==="Maman"?1:r==="Ta s\u0153ur"?2:r==="Jayley"?0:-1,a=o<0?"":'<div class="photo" style="background-position:'+o*50+'% top"></div>';zt(r,a+"<p>"+s+"</p>",[[t===i.length?"Continuer":"Suite",n]],"speech")}n()}function Kp(i){let e=["Mentir sur les cl\xE9s","Faire une blague","Dire la v\xE9rit\xE9"],t=te.home?"C\u2019\xE9tait qui ?":"Ce matin, quelqu\u2019un t\u2019a menac\xE9 en citant les horaires de ta m\xE8re. Qu\u2019est-ce que tu lui as r\xE9pondu quand elle t\u2019a demand\xE9 qui c\u2019\xE9tait ?";zt(te.home?"Maman":"Le matin du d\xE9part","<p>"+t+"</p>",e.map((n,r)=>[n,()=>{te.choice=r,ko([["Jayley",rp[r]],["Maman",sp[r]]],()=>{i(),Mn()})}]),"speech")}function my(){function i(){te.step++,te.mins=[346,349,354,361,366][te.step],Bs()}te.step===3&&Wn.ring(),ko(op(te.step,te.choice),()=>{if(te.step===3)return Kp(i);if(te.step===4)return zt("Un aller simple",'<img class="route" src="art/ile.webp" alt="Carte de Santa Velora"><p>Le car traverse Copperhay. Au-dessus de Port Calderhook, les tours de Miraluz se d\xE9coupent enfin sur la mer.</p><p><b>'+hh[te.choice]+"</b></p>",[["Descendre \xE0 la gare",()=>zo(Es(!1,te.choice))]],"",null,"Le voyage \xB7 40 $");i()})}function gy(i){if(te.home)return my();let e='<p class="muted">Dans ta poche \xB7 '+Ur(te.money)+"</p>",t=["Repartir",()=>{ht(),Vs=null,Gs()}];function n(r,s,o,a,l,c){let u=o>te.money?[t]:[[l+"  \xB7  "+o+" $",()=>{wr(te,a)?Bs(c):ht()}],t];zt(r,"<p>"+s+"</p>"+e,u,"",ht,gn[i].name)}if(i==="motel")return te.room?te.job==="carry"?ko([["R\xE9ception","Les 45 tours d\u2019In\xE9s ! La derni\xE8re fois elle a mis deux jours. Toi, je retiens ton nom."],["Jayley","Retiens aussi que le ventilateur fait un bruit d\u2019h\xE9lice."]],()=>{wr(te,"deliver")?Wp():ht()}):zt("Chambre 12","<p>Ta cl\xE9 porte un petit palmier orange. Ton sac est \xE0 l\u2019abri pour cette nuit.</p>",[["Retour \xE0 la rue",ht]],"",ht,"Motel Palmera"):n("La chambre 12","\xAB Au bout de la coursive, c\xF4t\xE9 baie. Le ventilateur fait un bruit d\u2019h\xE9lice. S\u2019il s\u2019arr\xEAte, l\xE0, il faut t\u2019inqui\xE9ter. \xBB",24,"motel","Prendre la chambre","Cl\xE9 n\xB0 12 re\xE7ue \xB7 Sac d\xE9pos\xE9");if(i==="phone"){let r=function(){Wn.ring(),ko([["Le standard","Appel en PCV pour la famille Parker. Ne quittez pas\u2026"],...np[te.choice],["Jayley","Demain je te raconte la suite. Faut que je me trouve un boulot."]],()=>{wr(te,"phone"),Bs("Appel en PCV \xB7 0 $")})};return te.room?te.call?zt("Appel pass\xE9","<p>"+["Tu as fini par parler de la menace devant ta m\xE8re et ta s\u0153ur.","Ta s\u0153ur a d\xE9croch\xE9 en cachette. Elle attend que tu lui dises tout.","Ta m\xE8re est rentr\xE9e avec Ruth."][te.choice]+"</p>",[["Raccrocher",ht]],"",ht,"Lake Aldercrest"):te.choice===-1?Kp(r):r():zt("Cabine publique","<p>Elle voudra savoir o\xF9 tu dors. Trouve une adresse avant d\u2019appeler maman.</p>",[["Rep\xE9rer le motel",()=>Vo("motel")],t],"",ht)}if(i==="diner")return te.meal?zt("Bluebird","<p>Il reste une tache de moutarde sur le ticket. Le caf\xE9 \xE9tait offert.</p>",[t],"",ht):n("Le sp\xE9cial du jour","Pain grill\xE9, jambon, cornichons et un caf\xE9 serr\xE9. Le comptoir donne sur le boulevard.",6,"diner","Commander","Repas termin\xE9 \xB7 \u22126 $");if(i==="station")return te.ticket?zt("Ticket local","<p>Tu as d\xE9j\xE0 un ticket dans ton carnet. Valable demain sur le r\xE9seau de Miraluz. La prochaine ligne n\u2019est pas encore jouable.</p>",[t],"",ht):n("Un trajet en ville","Ticket local valable demain. Tu peux le garder pour la suite. Le trajet en bus de ville n\u2019est pas inclus dans cet extrait.",10,"station","Acheter le ticket","Ticket ajout\xE9 au carnet \xB7 \u221210 $");if(i==="pier")return wr(te,"pier"),Mn(),ko([["Jayley","L\xE0-bas, derri\xE8re le viaduc, c\u2019est Doraluna Beach. Para\xEEt qu\u2019ils te servent le champagne au petit d\xE9j."],["Jayley","D\xE9j\xE0, je vais voir combien \xE7a co\xFBte, un caf\xE9."]],()=>Bs("Quai des P\xE9licans d\xE9couvert"));if(i==="vinyl")return te.call?te.job==="carry"?zt("La livraison","<p>D\xE9pose les 45 tours \xE0 la r\xE9ception du Palmera. On te remettra 12 $ sur place.</p>",[["Rep\xE9rer le motel",()=>Vo("motel")],t],"",ht):te.job!=="none"?zt("Merci, Parker","<p>\xAB Je t\u2019ai not\xE9 sur le carnet des extras. Repasse un de ces quatre. \xBB</p>",[t],"",ht,"In\xE9s"):zt("Un service pour In\xE9s","<p>\xAB J\u2019ai une pile de disques pour le juke-box du Palmera. Douze dollars si tu les portes maintenant. Sinon, aide-moi \xE0 ranger le stock, je te donne huit. \xBB</p>",[["Livrer \xE0 pied  \xB7  +12 $",()=>{wr(te,"carry"),Bs("Colis re\xE7u \xB7 Direction le Palmera")}],["Simuler le rangement  \xB7  18 min, +8 $",()=>{wr(te,"auto")&&Wp()}],t],"",ht,"Mar\xE9a Records"):zt("Mar\xE9a Records","<p>Une annonce sur la porte cherche un coursier ce soir. Tu as promis d\u2019appeler \xE0 la maison avant de chercher du travail.</p>",[["Suivre l\u2019objectif",()=>Vo(Rs(te))],t],"",ht)}function Wp(){Bs(),zt("Premi\xE8re paie","<p>Ta cl\xE9 est dans ta poche. Tu as donn\xE9 des nouvelles \xE0 la maison et gagn\xE9 <b>"+(te.job==="done"?12:8)+" $</b>. Pour une premi\xE8re journ\xE9e, tu t\u2019en sors.</p><p>Il te reste <b>"+Ur(te.money)+"</b>. Tu peux encore explorer le front de mer et les autres adresses du carnet.</p>",[["Explorer librement",ht],["Ouvrir le carnet",Xo]],"",ht,"Miraluz \xB7 Fin de la mission")}function Bs(i){ht(),Wn.blip(),Vs=null,Gs(),Mn(),i&&ni(i)}function di(){return Vs||Rs(te)}function Gs(){Hs();let i=$n(te,di());zs=i&&!Re.seat?Ar(te,i,te.home):[],te.home&&te.step===3&&Wn.ring(),pi()}function Vo(i){ht(),Vs=i,Gs(),i!==null&&!jl()&&ks(Re.seat?"Rep\xE8re plac\xE9 \xB7 Garde un \u0153il sur le plan.":"Rep\xE8re plac\xE9 \xB7 Utilise \xAB Y aller \xBB pour suivre le chemin.",3900)}function Xo(){if(te.home)return zt("Le carnet bleu","<p>"+(te.step>0?"Au dos de la photo, ta s\u0153ur a not\xE9 \xAB Pour que tu te rappelles qui a pris la photo. \xBB":"Le carnet bleu t\u2019attend sur la table pr\xE8s du lit.")+"</p><p><b>"+Cs(te,"home")+"</b></p>",[["Reprendre",ht]],"",ht,"Lake Aldercrest");let i=[te.room?"Cl\xE9 n\xB0 12":"Sac de sport",te.ticket?"Ticket local":null,te.meal?"Re\xE7u du Bluebird":null,te.job==="carry"?"Colis de 45 tours":null].filter(Boolean).join(" \xB7 "),e=Rs(te);zt("Miraluz",'<div class="spread"><canvas id="atlas" width="520" height="730" aria-label="Plan du quartier"></canvas><div><small>'+(e?"Prochaine \xE9tape":"Balade libre")+"</small><p><b>"+Cs(te,e)+'</b></p><div id="places"></div><p class="muted">Choisis une adresse pour d\xE9placer le rep\xE8re.</p></div></div><p>'+i+"<br>"+Ur(te.money)+" \xB7 "+Wl(te.mins)+"</p>"+(te.choice!==-1?'<p class="muted">'+(te.call?"Tu as appel\xE9 la maison. ":hh[te.choice])+"</p>":""),[["Reprendre",ht]],"plan",ht,"Carnet de Jayley");for(let[n,r]of Object.entries(gn)){let s=document.createElement("button");s.className="line",s.innerHTML="<b>"+r.icon+"</b>"+r.name+"<span>"+Math.round(At(te,r))+" m</span>",s.onclick=()=>Vo(n),we("places").append(s)}let t=zl(we("atlas"),te,di(),Re.seat?[]:zs,"map",Ln,ct,Re);we("atlas").onclick=n=>{let r=we("atlas").getBoundingClientRect(),s=t.screen((n.clientX-r.left)/r.width,(n.clientY-r.top)/r.height),o=Object.keys(gn).sort((a,l)=>At(gn[a],s)-At(gn[l],s))[0];At(gn[o],s)<5&&Vo(o)}}we("map").onclick=we("journal").onclick=Xo;var Ph=()=>te.home?.66:1.75;function jl(){if(Re.seat||Re.door||Re.approach)return null;let i=di(),e=$n(te,i);if(e&&At(te,e)<Ph())return i;if(!te.home&&!Vs){for(let[t,n]of Object.entries(gn))if(!(At(te,n)>=Ph())&&!(t==="motel"&&te.room||t==="phone"&&(!te.room||te.call)||t==="vinyl"&&(!te.call||te.job!=="none")||t==="diner"&&te.meal||t==="station"&&te.ticket||t==="pier"&&te.view))return t}return null}function $p(){ks(Nr?"Gaz pour avancer \xB7 Maintiens Frein pour reculer":"ZQSD ou fl\xE8ches \xB7 Espace pour d\xE9raper \xB7 V pour la vue \xB7 F pour sortir",4600)}function xy(){Mp(Re,te)?(ht(),Hs(),Mn(),pi(),ks("Voiture replac\xE9e \xE0 l\u2019arr\xEAt.")):ni("Aucun emplacement libre.")}function Lh(){if(!tn||!we("modal").hidden||te.home||Re.door||ct.airborne||ct.windup||ct.vault)return;if(Re.seat){Go(),yh(te,Re),pi();return}if(Re.approach){Gs();return}Hs();let i=vp(te,Re);if(!i)return ni("Rapproche-toi d\u2019une voiture gar\xE9e.");Re.approach=i.point,fn=i.path,dn=!0,we("tip").hidden=!0,pi()}function Qp(){Re.seat&&Kt==="3D"&&(Re.view=1-Re.view,Re.hold=Re.orbit=0,Mn(),ni(Re.view?"Vue capot":"Vue ext\xE9rieure"))}we("car").onclick=we("outCar").onclick=Lh;we("viewCar").onclick=Qp;for(let i of document.querySelectorAll("[data-pad]")){let e=i.dataset.pad;i.oncontextmenu=n=>n.preventDefault(),i.onpointerdown=n=>{!tn||!Re.seat||!we("modal").hidden||Re.door||Re.leaving||(n.preventDefault(),i.setPointerCapture(n.pointerId),Fo[e]=n.pointerId,i.classList.add("down"))};let t=n=>{Fo[e]===n.pointerId&&(delete Fo[e],i.classList.remove("down"))};i.onpointerup=i.onpointercancel=i.onlostpointercapture=t}function _y(){if(Re.events.length){for(let i of Re.events.splice(0))i==="start"&&(zs=[],$p()),i==="out"&&(ct=Ro(te),we("tip").hidden=!0,Go()),i==="shut"&&(Wn.door(),Mn(),Xl=-10),i==="blocked"&&ni("Porti\xE8res bloqu\xE9es. Avance un peu."),i==="edge"&&ni("Fin de la route \xB7 Maintiens le frein pour reculer.");pi()}}function pi(){let i=di(),e=$n(te,i),t=jl(),n=Re.fleet[Re.seat];if(we("hud").classList.toggle("riding",!!n),we("wheelHUD").hidden=!n,we("car").hidden=te.home,we("car").disabled=!!(ct.airborne||ct.windup||Re.door),Ct("carText",Re.approach?"Annuler":"Conduire"),n){Ct("where",Kt==="plan"?"Miraluz \xB7 Plan":"Miraluz"),Ct("clock",Wl(te.mins)),Ct("cash",Ur(te.money));let o=e&&At(te,e)<11.2;Ct("objective",o?"Descends de voiture":e?Cs(te,i):"Balade libre"),Ct("distance",e?e.name+" \xB7 "+Math.round(At(te,e))+" m":Math.round(Re.trip)+" m parcourus"),Ct("kmh",String(dp(n))),Ct("model",xh(n)),Ct("gear",n.gear<0?"R":String(n.gear)),we("rpm").style.setProperty("--rest",Math.round(100-tt(n.rev/55,0,100))+"%"),we("outCar").disabled=!!(Re.door||Re.leaving),Ct("outCar",Re.leaving?"Arr\xEAt\u2026":"Sortir"),we("viewCar").hidden=Kt!=="3D",we("map").hidden=!1;return}Ct("where",te.home?"Lake Aldercrest":Kt==="plan"?"Miraluz \xB7 Plan":"Miraluz"),Ct("clock",Wl(te.mins)),Ct("cash",Ur(te.money)),Ct("objective",Cs(te,i)),Ct("distance",e?(te.home?"":e.name+" \xB7 ")+Math.round(At(te,e))+" m":Kt==="3D"?"Front de mer":"Quartier de la gare");let r=dn?"Arr\xEAter":t?t==="motel"&&te.job==="carry"?"Livrer le colis":$n(te,t).act:e?"Y aller":"Choisir un lieu";we("act").dataset.label!==r&&(we("act").dataset.label=r,we("act").innerHTML=(!t&&!dn?Ho("flag"):"")+r),we("map").hidden=te.home,we("sprint").hidden=te.home,we("leap").hidden=te.home;let s=!!(ct.airborne||ct.windup||ct.vault||Re.door);if(Re.approach&&(Ct("objective","Rejoins la voiture"),Ct("distance",xh(Re.fleet[Re.approach.id])+" \xB7 "+Math.round(At(te,Re.approach))+" m")),we("act").disabled=s,!te.home){let o=!!(ct.vault||!s&&gh(te)),a=o?"Franchir":"Sauter";Ct("leapText",a),we("leap").classList.toggle("ready",o),we("leap").title=a+" (Espace)",we("leap").disabled=s||ct.cooldown>0}}function em(){Re?.seat||Re?.door||!tn||!we("modal").hidden||te.home||ct.airborne||ct.windup||ct.cooldown>0||(Mn(),lp(ct,te)&&(Re.approach=null,dn=!1,fn=[],ti=null,pi()))}we("leap").onclick=em;function Dh(){if(Re?.seat||Re?.door||!tn||!we("modal").hidden||ct.airborne||ct.windup||ct.vault)return;if(dn){Gs();return}let i=jl(),e=$n(te,di());if(i)return gy(i);if(!e)return Xo();fn=Ar(te,e,te.home),dn=fn.length>0,dn||ni("Rapproche-toi de la rue pour relancer le guidage."),pi()}we("act").onclick=Dh;we("sprint").onclick=()=>{Fs=!Fs,we("sprint").setAttribute("aria-pressed",Fs),ni(Fs?"Course activ\xE9e":"Marche")};var yn=null,Os=null,No=[0,0];function Eh(i,e){let t=Math.max(1,Math.hypot(i,e)/40);Hl=[i/t/40,e/t/40],we("joy").firstElementChild.style.transform="translate("+i/t+"px,"+e/t+"px)"}function vy(i){if(!tn||!we("modal").hidden)return;let e=i.currentTarget===we("joy");if(i.type==="pointerdown"){if(i.button!==0)return;if(i.currentTarget.setPointerCapture(i.pointerId),Re.seat){yn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0};return}if(e||i.pointerType==="touch"&&i.clientX<innerWidth*.42&&!te.home&&Os===null){let t=we("joy").getBoundingClientRect();No=e?[t.left+t.width/2,t.top+t.height/2]:[i.clientX,i.clientY],Os=i.pointerId,e&&Eh(i.clientX-No[0],i.clientY-No[1])}else yn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0}}else if(i.type==="pointermove"){if(i.pointerId===Os){Eh(i.clientX-No[0],i.clientY-No[1]);return}if(!yn||yn.id!==i.pointerId)return;let t=i.clientX-yn.x,n=i.clientY-yn.y;if(yn.x=i.clientX,yn.y=i.clientY,yn.d+=Math.abs(t)+Math.abs(n),te.home||Kt==="plan")return;if(Re.seat){Re.orbit=tt(Re.orbit-t*.0061,-Math.PI,Math.PI),Re.hold=1.5;return}ti=null,te.yaw-=t*.0061,Dr.look(n*.004)}else{if(i.pointerId===Os&&(Os=null,Eh(0,0)),!Re.seat&&!Re.door&&yn?.id===i.pointerId&&i.type==="pointerup"&&yn.d<8){let t,n=i.clientX/innerWidth,r=i.clientY/innerHeight;if(Kt==="plan"&&Ch)t=Ch.screen(n,r);else if(te.home){let s=new pl;s.setFromCamera({x:n*2-1,y:1-r*2},Dr.homeCam),t=s.ray.intersectPlane(new jn(new O(0,1,0),0),new O)}if(t&&!ct.airborne&&!ct.windup&&!ct.vault){let s=$n(te,di());if(s&&At(t,s)<Ph()*1.42)return Dh();En(t.x,t.z,te.home)&&(Re.approach=null,fn=Ar(te,{x:t.x,z:t.z},te.home),dn=!!fn.length)}}yn?.id===i.pointerId&&(yn=null)}}for(let i of["scene","alt","joy"])for(let e of["pointerdown","pointermove","pointerup","pointercancel","lostpointercapture"])we(i).addEventListener(e,vy);we("scene").onwheel=i=>{tn&&Dr&&we("modal").hidden&&Dr.zoom(Math.sign(i.deltaY)*.42)};function yy(i){let e=i.key.toLowerCase();if(i.repeat||Vl){tn&&(e===" "||e.startsWith("arrow"))&&i.preventDefault();return}if(!we("modal").hidden){if(e==="escape"&&Gl){Gl();return}if(["e"," "].includes(e)){let t=we("paper").querySelectorAll("button.choice");t.length===1&&(i.preventDefault(),t[0].click())}return}if(tn){if(e==="escape"||e==="p")return i.preventDefault(),Wo();if(e==="m"||e==="c")return i.preventDefault(),Xo();if(e==="f"&&!te.home)return i.preventDefault(),Lh();if(Re.seat){if(e==="v")return i.preventDefault(),Qp();if(e==="e")return i.preventDefault(),Lh();(e===" "||e.startsWith("arrow"))&&i.preventDefault(),wt[e]=1;return}if(e===" "&&!te.home)return i.preventDefault(),em();if(e==="e"||e===" ")return i.preventDefault(),Dh();e.startsWith("arrow")&&i.preventDefault(),wt[e]=1}}window.addEventListener("keydown",yy);window.addEventListener("keyup",i=>delete wt[i.key.toLowerCase()]);window.addEventListener("blur",()=>{Go(),tn&&Mn()});window.addEventListener("pagehide",()=>{tn&&Mn()});document.addEventListener("visibilitychange",()=>{document.hidden&&tn&&(Mn(),Go(),we("modal").hidden&&Wo())});var Xp=0,Ih=0,qp=0,Xl=0,Uo=0;function My(i){let e=c=>Fo[c]!==void 0;if(Re.seat||Re.door){let c=+!!(wt.a||wt.q||wt.arrowleft||e("left"))-+!!(wt.d||wt.arrowright||e("right")),u=+!!(wt.w||wt.z||wt.arrowup||e("gas")),h=+!!(wt.s||wt.arrowdown||e("brake"));return Mh(Re,te,i,{steer:c,gas:u,brake:h,hand:!!wt[" "]||e("hand")}),_y(),Math.abs(Re.fleet[Re.seat]?.speed||0)}Mh(Re,te,i);let t=(wt.d||wt.arrowright||0)-(wt.a||wt.q||wt.arrowleft||0)+Hl[0],n=(wt.w||wt.z||wt.arrowup||0)-(wt.s||wt.arrowdown||0)-Hl[1],r=Kt==="3D"&&!te.home?te.yaw:0,s=t*Math.cos(r)+n*Math.sin(r),o=-n*Math.cos(r)+t*Math.sin(r);Math.hypot(s,o)>.13?(Re.approach=null,dn=!1,fn=[],ti=null):s=o=0;let a=dn&&fn.length?fn[0]:null;a?(ti=null,!te.home&&Kt==="3D"&&(te.yaw=Cn(te.yaw,Math.atan2(a.x-te.x,te.z-a.z),1-Math.exp(-i*3.1)))):ti!==null&&(te.angle=Cn(te.angle,ti,1-Math.exp(-i*10)),te.yaw=Cn(te.yaw,ti,1-Math.exp(-i*5.5)),Math.abs(Cn(te.yaw,ti,1)-te.yaw)<.007&&(ti=null));let l=cp(ct,te,i,{x:s,z:o,run:Fs||!!wt.shift,point:a,final:fn.length===1,cars:Re.traffic});if(a&&At(te,a)<1e-5){if(fn.shift(),Uo=0,!fn.length){if(dn=!1,mh(ct),Re.approach){let u=Re.approach;return Re.approach=null,yp(te,Re,u)||ni("Passage occup\xE9 \xB7 R\xE9essaie dans un instant."),pi(),l}let c=jl();c&&(Wn.tone(785,.14,.08),te.home||(ti=$n(te,c).x<0?-Math.PI/2:Math.PI/2)),Mn(),pi()}}else a&&l<.001&&i>0?(Uo+=i,Uo>.23&&(Hs(),Uo=0,ni("Chemin bloqu\xE9. Relance le guidage."))):Uo=0;return l}function Nh(i,e){let t=Re.approach||$n(te,di()),n;Kt==="3D"?n=Dr.draw(te,i,Ln,e,t,ct,Re):Ch=zl(we("alt"),te,Re.approach?null:di(),dn?fn:zs,"play",Ln,ct,Re);let r=t&&n&&n[2]<1&&n[2]>-1&&Math.abs(n[0])<.81&&Math.abs(n[1])<.57&&!te.home&&At(te,t)>3.7&&At(te,t)<32;we("label").hidden=!r,r&&(we("label").style.left=(1+n[0])*50+"%",we("label").style.top=(1-n[1])*50+"%",Ct("label",(t.short||"Voiture")+" \xB7 "+Math.round(At(te,t))+" m")),!te.home&&(!i||Ln-Ih>.075)&&(Ih=Ln,zl(we("radar"),te,Re.approach?null:di(),dn?fn:zs,"radar",Ln,ct,Re))}function tm(i){if(requestAnimationFrame(tm),!tn||!we("modal").hidden||document.hidden){Oo=i;return}if(Nr&&i-Oo<28)return;let e=Math.min(Re.seat?.25:1.3,Math.max(0,(i-Oo)/1e3));Oo=i,Ln+=e,te.home||(te.mins+=e*.2),Nr&&Kt==="3D"&&!te.home&&Rh>.69&&(kl=Math.max(0,kl+(e>.049&&e<.5?e:-e*.74)),kl>2.65&&(Rh*=.82,kl=0,Yl()));let t=0,n=Math.max(1,Math.ceil(e/.034));for(let r=0;r<n;r++)t+=My(e/n)/n;if(ct.events.length)for(let r of ct.events.splice(0))Wn.impact(r,te.home);if(Wn.motor(Re.fleet[Re.seat]),Ln-Xl>.5&&!Re.seat&&!Re.door&&!dn&&!ct.airborne&&!ct.vault){let r=$n(te,di());zs=r?Ar(te,r,te.home):[],Xl=Ln}Ln-Xp>(Re.seat?.046:.095)&&(pi(),Xp=Ln),Ln-qp>2&&(Mn(),qp=Ln);try{Nh(Math.min(.12,e),t)}catch(r){if(Kt==="3D")console.warn("3D interrompue",r),Bo();else throw r}}jp();requestAnimationFrame(tm);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
