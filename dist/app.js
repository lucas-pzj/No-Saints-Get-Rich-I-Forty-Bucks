(()=>{var Em=0,nf=1,Rm=2;var Gd=1,Bu=2,Ei=3,li=0,an=1,kt=2;var ji=0,xs=1,Er=2,rf=3,sf=4,Cm=5,Mr=100,Pm=101,Lm=102,of=103,af=104,Im=200,Dm=201,Nm=202,Um=203,Zc=204,Jc=205,Om=206,Fm=207,Bm=208,zm=209,km=210,Vm=211,Hm=212,Gm=213,Wm=214,Xm=0,qm=1,Ym=2,La=3,jm=4,Zm=5,Jm=6,Km=7,Wd=0,$m=1,Qm=2,Zi=0,e0=1,t0=2,n0=3,i0=4,r0=5,s0=6,lf="attached",o0="detached",Xd=300,ys=301,Ms=302,Kc=303,$c=304,bl=306,Qn=1e3,fn=1001,yo=1002,Wt=1003,Ia=1004;var fo=1005;var Qt=1006,zu=1007;var ci=1008;var Ji=1009,a0=1010,l0=1011,ku=1012,qd=1013,qi=1014,Ri=1015,Mo=1016,Yd=1017,jd=1018,Tr=1020,c0=1021,xn=1023,u0=1024,h0=1025,Ar=1026,bs=1027,f0=1028,Zd=1029,d0=1030,Jd=1031,Kd=1033,fc=33776,dc=33777,pc=33778,mc=33779,cf=35840,uf=35841,hf=35842,ff=35843,$d=36196,df=37492,pf=37496,mf=37808,gf=37809,xf=37810,_f=37811,vf=37812,yf=37813,Mf=37814,bf=37815,Sf=37816,Tf=37817,Af=37818,wf=37819,Ef=37820,Rf=37821,gc=36492,Cf=36494,Pf=36495,p0=36283,Lf=36284,If=36285,Df=36286,m0=2200,g0=2201,x0=2202,Ss=2300,Rr=2301,xc=2302,ds=2400,ps=2401,Da=2402,Vu=2500,_0=2501,Qd=0,Sl=1,Uo=2,ep=3e3,wr=3001,v0=3200,y0=3201,tp=0,M0=1,Fn="",xt="srgb",qt="srgb-linear",Hu="display-p3",Tl="display-p3-linear",Na="linear",Et="srgb",Ua="rec709",Oa="p3";var qr=7680;var Nf=519,b0=512,S0=513,T0=514,np=515,A0=516,w0=517,E0=518,R0=519,Qc=35044;var Uf="300 es",eu=1035,Ci=2e3,Fa=2001,Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Of=1234567,po=Math.PI/180,Ts=180/Math.PI;function $n(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Xt(i,e,t){return Math.max(e,Math.min(t,i))}function Gu(i,e){return(i%e+e)%e}function C0(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function P0(i,e,t){return i!==e?(t-i)/(e-i):0}function mo(i,e,t){return(1-t)*i+t*e}function L0(i,e,t,n){return mo(i,e,1-Math.exp(-t*n))}function I0(i,e=1){return e-Math.abs(Gu(i,e*2)-e)}function D0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function N0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function U0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function O0(i,e){return i+Math.random()*(e-i)}function F0(i){return i*(.5-Math.random())}function B0(i){i!==void 0&&(Of=i);let e=Of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function z0(i){return i*po}function k0(i){return i*Ts}function tu(i){return(i&i-1)===0&&i!==0}function V0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ba(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function H0(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ai(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ip={DEG2RAD:po,RAD2DEG:Ts,generateUUID:$n,clamp:Xt,euclideanModulo:Gu,mapLinear:C0,inverseLerp:P0,lerp:mo,damp:L0,pingpong:I0,smoothstep:D0,smootherstep:N0,randInt:U0,randFloat:O0,randFloatSpread:F0,seededRandom:B0,degToRad:z0,radToDeg:k0,isPowerOfTwo:tu,ceilPowerOfTwo:V0,floorPowerOfTwo:Ba,setQuaternionFromProperEuler:H0,normalize:gt,denormalize:ai},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=r[0],m=r[3],p=r[6],y=r[1],v=r[4],b=r[7],T=r[2],w=r[5],C=r[8];return s[0]=o*x+a*y+l*T,s[3]=o*m+a*v+l*w,s[6]=o*p+a*b+l*C,s[1]=c*x+u*y+h*T,s[4]=c*m+u*v+h*w,s[7]=c*p+u*b+h*C,s[2]=d*x+f*y+g*T,s[5]=d*m+f*v+g*w,s[8]=d*p+f*b+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,g=t*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_c.makeScale(e,t)),this}rotate(e){return this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new at;function rp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function G0(){let i=bo("canvas");return i.style.display="block",i}var Ff={};function go(i){i in Ff||(Ff[i]=!0,console.warn(i))}var Bf=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zf=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qo={[qt]:{transfer:Na,primaries:Ua,toReference:i=>i,fromReference:i=>i},[xt]:{transfer:Et,primaries:Ua,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Tl]:{transfer:Na,primaries:Oa,toReference:i=>i.applyMatrix3(zf),fromReference:i=>i.applyMatrix3(Bf)},[Hu]:{transfer:Et,primaries:Oa,toReference:i=>i.convertSRGBToLinear().applyMatrix3(zf),fromReference:i=>i.applyMatrix3(Bf).convertLinearToSRGB()}},W0=new Set([qt,Tl]),dt={enabled:!0,_workingColorSpace:qt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!W0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Qo[e].toReference,r=Qo[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Qo[i].primaries},getTransfer:function(i){return i===Fn?Na:Qo[i].transfer}};function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yr,za=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yr===void 0&&(Yr=bo("canvas")),Yr.width=e.width,Yr.height=e.height;let n=Yr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Yr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_s(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X0=0,ka=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=$n(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(yc(r[o].image)):s.push(yc(r[o]))}else s=yc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var q0=0,en=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fn,r=fn,s=Qt,o=ci,a=xn,l=Ji,c=i.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=$n(),this.name="",this.source=new ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(go("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===wr?xt:Fn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return go("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===xt?wr:ep}set encoding(e){go("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===wr?xt:Fn}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Xd;en.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(f+1)/2,T=(p+1)/2,w=(u+d)/4,C=(h+x)/4,S=(g+m)/4;return v>b&&v>T?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=w/n,s=C/n):b>T?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=w/r,s=S/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=C/s,r=S/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nu=class extends Pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(go("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===wr?xt:Fn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new en(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ka(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends nu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Va=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var iu=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),w=Math.atan2(T,p*y);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}let b=a*y;if(l=l*m+d*b,c=c*m+f*b,u=u*m+g*b,h=h*m+x*b,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mc=new V,kf=new Ht,Bn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(s,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),ta.subVectors(this.max,no),jr.subVectors(e.a,no),Zr.subVectors(e.b,no),Jr.subVectors(e.c,no),Vi.subVectors(Zr,jr),Hi.subVectors(Jr,Zr),gr.subVectors(jr,Jr);let t=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-gr.z,gr.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,gr.z,0,-gr.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-gr.y,gr.x,0];return!bc(t,jr,Zr,Jr,ta)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,jr,Zr,Jr,ta))?!1:(na.crossVectors(Vi,Hi),t=[na.x,na.y,na.z],bc(t,jr,Zr,Jr,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mi=[new V,new V,new V,new V,new V,new V,new V,new V],jn=new V,ea=new Bn,jr=new V,Zr=new V,Jr=new V,Vi=new V,Hi=new V,gr=new V,no=new V,ta=new V,na=new V,xr=new V;function bc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){xr.fromArray(i,s);let a=r.x*Math.abs(xr.x)+r.y*Math.abs(xr.y)+r.z*Math.abs(xr.z),l=e.dot(xr),c=t.dot(xr),u=n.dot(xr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Y0=new Bn,io=new V,Sc=new V,Rn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Y0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(io,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(Sc)),this.expandByPoint(io.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new V,Tc=new V,ia=new V,Gi=new V,Ac=new V,ra=new V,wc=new V,Cr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Tc.copy(e).add(t).multiplyScalar(.5),ia.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(Tc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ia),a=Gi.dot(this.direction),l=-Gi.dot(ia),c=Gi.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Tc).addScaledVector(ia,d),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),r=bi.dot(bi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,r,s){Ac.subVectors(t,e),ra.subVectors(n,e),wc.crossVectors(Ac,ra);let o=this.direction.dot(wc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,e);let l=a*this.direction.dot(ra.crossVectors(Gi,ra));if(l<0)return null;let c=a*this.direction.dot(Ac.cross(Gi));if(c<0||l+c>o)return null;let u=-a*Gi.dot(wc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,d,f,g,x,m)}set(e,t,n,r,s,o,a,l,c,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Kr.setFromMatrixColumn(e,0).length(),s=1/Kr.setFromMatrixColumn(e,1).length(),o=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(j0,e,Z0)}lookAt(e,t,n){let r=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Wi.crossVectors(n,wn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Wi.crossVectors(n,wn)),Wi.normalize(),sa.crossVectors(wn,Wi),r[0]=Wi.x,r[4]=sa.x,r[8]=wn.x,r[1]=Wi.y,r[5]=sa.y,r[9]=wn.y,r[2]=Wi.z,r[6]=sa.z,r[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],b=n[11],T=n[15],w=r[0],C=r[4],S=r[8],_=r[12],M=r[1],z=r[5],F=r[9],H=r[13],D=r[2],U=r[6],N=r[10],I=r[14],O=r[3],k=r[7],W=r[11],j=r[15];return s[0]=o*w+a*M+l*D+c*O,s[4]=o*C+a*z+l*U+c*k,s[8]=o*S+a*F+l*N+c*W,s[12]=o*_+a*H+l*I+c*j,s[1]=u*w+h*M+d*D+f*O,s[5]=u*C+h*z+d*U+f*k,s[9]=u*S+h*F+d*N+f*W,s[13]=u*_+h*H+d*I+f*j,s[2]=g*w+x*M+m*D+p*O,s[6]=g*C+x*z+m*U+p*k,s[10]=g*S+x*F+m*N+p*W,s[14]=g*_+x*H+m*I+p*j,s[3]=y*w+v*M+b*D+T*O,s[7]=y*C+v*z+b*U+T*k,s[11]=y*S+v*F+b*N+T*W,s[15]=y*_+v*H+b*I+T*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*h-r*c*h-s*a*d+n*c*d+r*a*f-n*l*f)+x*(+t*l*f-t*c*d+s*o*d-r*o*f+r*c*u-s*l*u)+m*(+t*c*h-t*a*f-s*o*h+n*o*f+s*a*u-n*c*u)+p*(-r*a*u-t*l*h+t*a*d+r*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=h*m*c-x*d*c+x*l*f-a*m*f-h*l*p+a*d*p,v=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,b=u*x*c-g*h*c+g*a*f-o*x*f-u*a*p+o*h*p,T=g*h*l-u*x*l-g*a*d+o*x*d+u*a*m-o*h*m,w=t*y+n*v+r*b+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=y*C,e[1]=(x*d*s-h*m*s-x*r*f+n*m*f+h*r*p-n*d*p)*C,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*p+n*l*p)*C,e[3]=(h*l*s-a*d*s-h*r*c+n*d*c+a*r*f-n*l*f)*C,e[4]=v*C,e[5]=(u*m*s-g*d*s+g*r*f-t*m*f-u*r*p+t*d*p)*C,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*C,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*f+t*l*f)*C,e[8]=b*C,e[9]=(g*h*s-u*x*s-g*n*f+t*x*f+u*n*p-t*h*p)*C,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*p+t*a*p)*C,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*f-t*a*f)*C,e[12]=T*C,e[13]=(u*x*r-g*h*r+g*n*d-t*x*d-u*n*m+t*h*m)*C,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*C,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,g=s*h,x=o*u,m=o*h,p=a*h,y=l*c,v=l*u,b=l*h,T=n.x,w=n.y,C=n.z;return r[0]=(1-(x+p))*T,r[1]=(f+b)*T,r[2]=(g-v)*T,r[3]=0,r[4]=(f-b)*w,r[5]=(1-(d+p))*w,r[6]=(m+y)*w,r[7]=0,r[8]=(g+v)*C,r[9]=(m-y)*C,r[10]=(1-(d+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Kr.set(r[0],r[1],r[2]).length(),o=Kr.set(r[4],r[5],r[6]).length(),a=Kr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Zn.copy(this);let c=1/s,u=1/o,h=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ci){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),f,g;if(a===Ci)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Fa)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ci){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(o-s),d=(t+e)*c,f=(n+r)*u,g,x;if(a===Ci)g=(o+s)*h,x=-2*h;else if(a===Fa)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Kr=new V,Zn=new Ye,j0=new V(0,0,0),Z0=new V(1,1,1),Wi=new V,sa=new V,wn=new V,Vf=new Ye,Hf=new Ht,Ki=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},J0=0,Gf=new V,$r=new Ht,Si=new Ye,oa=new V,ro=new V,K0=new V,$0=new Ht,Wf=new V(1,0,0),Xf=new V(0,1,0),qf=new V(0,0,1),Q0={type:"added"},eg={type:"removed"},It=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Ki,n=new Ht,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ye},normalMatrix:{value:new at}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ro,oa,this.up):Si.lookAt(oa,ro,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(Si),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Q0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,K0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,$0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};It.DEFAULT_UP=new V(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new V,Ti=new V,Ec=new V,Ai=new V,Qr=new V,es=new V,Yf=new V,Rc=new V,Cc=new V,Pc=new V,aa=!1,Sr=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Jn.subVectors(e,t),r.cross(Jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Jn.subVectors(r,t),Ti.subVectors(n,t),Ec.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Ti),l=Jn.dot(Ec),c=Ti.dot(Ti),u=Ti.dot(Ec),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getUV(e,t,n,r,s,o,a,l){return aa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),aa=!0),this.getInterpolation(e,t,n,r,s,o,a,l)}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static isFrontFacing(e,t,n,r){return Jn.subVectors(n,t),Ti.subVectors(e,t),Jn.cross(Ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Jn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return aa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),aa=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Qr.subVectors(r,n),es.subVectors(s,n),Rc.subVectors(e,n);let l=Qr.dot(Rc),c=es.dot(Rc);if(l<=0&&c<=0)return t.copy(n);Cc.subVectors(e,r);let u=Qr.dot(Cc),h=es.dot(Cc);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Qr,o);Pc.subVectors(e,s);let f=Qr.dot(Pc),g=es.dot(Pc);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(es,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Yf.subVectors(s,r),a=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(Yf,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Qr,o).addScaledVector(es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},la={h:0,s:0,l:0};function Lc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=Gu(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Lc(o,s,e+1/3),this.g=Lc(o,s,e),this.b=Lc(o,s,e-1/3)}return dt.toWorkingColorSpace(this,r),this}setStyle(e,t=xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=vc(e.r),this.g=vc(e.g),this.b=vc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return dt.fromWorkingColorSpace(on.copy(this),e),Math.round(Xt(on.r*255,0,255))*65536+Math.round(Xt(on.g*255,0,255))*256+Math.round(Xt(on.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(on.copy(this),t);let n=on.r,r=on.g,s=on.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=xt){dt.fromWorkingColorSpace(on.copy(this),e);let t=on.r,n=on.g,r=on.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(la);let n=mo(Xi.h,la.h,t),r=mo(Xi.s,la.s,t),s=mo(Xi.l,la.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Xe;Xe.NAMES=sp;var tg=0,_n=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=xs,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=La,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zc&&(n.blendSrc=this.blendSrc),this.blendDst!==Jc&&(n.blendDst=this.blendDst),this.blendEquation!==Mr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==La&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new V,ca=new De,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}};var Ha=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ga=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}};var ng=0,On=new Ye,Ic=new It,ts=new V,En=new Bn,so=new Bn,Kt=new V,Tt=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?Ga:Ha)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Ic.lookAt(e),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new rt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];En.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];so.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(En.min,so.min),En.expandByPoint(Kt),Kt.addVectors(En.max,so.max),En.expandByPoint(Kt)):(En.expandByPoint(so.min),En.expandByPoint(so.max))}En.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Kt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Kt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Kt.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(e,c),Kt.add(ts)),r=Math.max(r,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let M=0;M<a;M++)c[M]=new V,u[M]=new V;let h=new V,d=new V,f=new V,g=new De,x=new De,m=new De,p=new V,y=new V;function v(M,z,F){h.fromArray(r,M*3),d.fromArray(r,z*3),f.fromArray(r,F*3),g.fromArray(o,M*2),x.fromArray(o,z*2),m.fromArray(o,F*2),d.sub(h),f.sub(h),x.sub(g),m.sub(g);let H=1/(x.x*m.y-m.x*x.y);isFinite(H)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(H),y.copy(f).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(H),c[M].add(p),c[z].add(p),c[F].add(p),u[M].add(y),u[z].add(y),u[F].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let M=0,z=b.length;M<z;++M){let F=b[M],H=F.start,D=F.count;for(let U=H,N=H+D;U<N;U+=3)v(n[U+0],n[U+1],n[U+2])}let T=new V,w=new V,C=new V,S=new V;function _(M){C.fromArray(s,M*3),S.copy(C);let z=c[M];T.copy(z),T.sub(C.multiplyScalar(C.dot(z))).normalize(),w.crossVectors(S,z);let H=w.dot(u[M])<0?-1:1;l[M*4]=T.x,l[M*4+1]=T.y,l[M*4+2]=T.z,l[M*4+3]=H}for(let M=0,z=b.length;M<z;++M){let F=b[M],H=F.start,D=F.count;for(let U=H,N=H+D;U<N;U+=3)_(n[U+0]),_(n[U+1]),_(n[U+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Ut(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jf=new Ye,_r=new Cr,ua=new Rn,Zf=new V,ns=new V,is=new V,rs=new V,Dc=new V,ha=new V,fa=new De,da=new De,pa=new De,Jf=new V,Kf=new V,$f=new V,ma=new V,ga=new V,lt=class extends It{constructor(e=new Tt,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ha.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Dc.fromBufferAttribute(h,e),o?ha.addScaledVector(Dc,u):ha.addScaledVector(Dc.sub(t),u))}t.add(ha)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),_r.copy(e.ray).recast(e.near),!(ua.containsPoint(_r.origin)===!1&&(_r.intersectSphere(ua,Zf)===null||_r.origin.distanceToSquared(Zf)>(e.far-e.near)**2))&&(jf.copy(s).invert(),_r.copy(e.ray).applyMatrix4(jf),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,T=v;b<T;b+=3){let w=a.getX(b),C=a.getX(b+1),S=a.getX(b+2);r=xa(this,p,e,n,c,u,h,w,C,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);r=xa(this,o,e,n,c,u,h,y,v,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,T=v;b<T;b+=3){let w=b,C=b+1,S=b+2;r=xa(this,p,e,n,c,u,h,w,C,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,b=m+2;r=xa(this,o,e,n,c,u,h,y,v,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function ig(i,e,t,n,r,s,o,a){let l;if(e.side===an?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===li,a),l===null)return null;ga.copy(a),ga.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ga);return c<t.near||c>t.far?null:{distance:c,point:ga.clone(),object:i}}function xa(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,ns),i.getVertexPosition(l,is),i.getVertexPosition(c,rs);let u=ig(i,e,t,n,ns,is,rs,ma);if(u){r&&(fa.fromBufferAttribute(r,a),da.fromBufferAttribute(r,l),pa.fromBufferAttribute(r,c),u.uv=Sr.getInterpolation(ma,ns,is,rs,fa,da,pa,new De)),s&&(fa.fromBufferAttribute(s,a),da.fromBufferAttribute(s,l),pa.fromBufferAttribute(s,c),u.uv1=Sr.getInterpolation(ma,ns,is,rs,fa,da,pa,new De),u.uv2=u.uv1),o&&(Jf.fromBufferAttribute(o,a),Kf.fromBufferAttribute(o,l),$f.fromBufferAttribute(o,c),u.normal=Sr.getInterpolation(ma,ns,is,rs,Jf,Kf,$f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new V,materialIndex:0};Sr.getNormal(ns,is,rs,h.normal),u.face=h}return u}var Gt=class i extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function g(x,m,p,y,v,b,T,w,C,S,_){let M=b/C,z=T/S,F=b/2,H=T/2,D=w/2,U=C+1,N=S+1,I=0,O=0,k=new V;for(let W=0;W<N;W++){let j=W*z-H;for(let ge=0;ge<U;ge++){let X=ge*M-F;k[x]=X*y,k[m]=j*v,k[p]=D,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[p]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(ge/C),h.push(1-W/S),I+=1}}for(let W=0;W<S;W++)for(let j=0;j<C;j++){let ge=d+j+U*W,X=d+j+U*(W+1),G=d+(j+1)+U*(W+1),ne=d+(j+1)+U*W;l.push(ge,X,ne),l.push(X,G,ne),O+=6}a.addGroup(f,O,_),f+=O,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function As(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=As(i[t]);for(let r in n)e[r]=n[r]}return e}function rg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function op(i){return i.getRenderTarget()===null?i.outputColorSpace:dt.workingColorSpace}var sg={clone:As,merge:hn},og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=og,this.fragmentShader=ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=rg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Wa=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zt=class extends Wa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ss=-90,os=1,ru=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zt(ss,os,e,t);r.layers=this.layers,this.add(r);let s=new zt(ss,os,e,t);s.layers=this.layers,this.add(s);let o=new zt(ss,os,e,t);o.layers=this.layers,this.add(o);let a=new zt(ss,os,e,t);a.layers=this.layers,this.add(a);let l=new zt(ss,os,e,t);l.layers=this.layers,this.add(l);let c=new zt(ss,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xa=class extends en{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ys,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},su=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(go("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===wr?xt:Fn),this.texture=new Xa(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gt(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ji});s.uniforms.tEquirect.value=t;let o=new lt(r,s),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=Qt),new ru(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Nc=new V,lg=new V,cg=new at,Kn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Nc.subVectors(n,t).cross(lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cg.getNormalMatrix(e),r=this.coplanarPoint(Nc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vr=new Rn,_a=new V,To=class{constructor(e=new Kn,t=new Kn,n=new Kn,r=new Kn,s=new Kn,o=new Kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],f=r[8],g=r[9],x=r[10],m=r[11],p=r[12],y=r[13],v=r[14],b=r[15];if(n[0].setComponents(l-s,d-c,m-f,b-p).normalize(),n[1].setComponents(l+s,d+c,m+f,b+p).normalize(),n[2].setComponents(l+o,d+u,m+g,b+y).normalize(),n[3].setComponents(l-o,d-u,m-g,b-y).normalize(),n[4].setComponents(l-a,d-h,m-x,b-v).normalize(),t===Ci)n[5].setComponents(l+a,d+h,m+x,b+v).normalize();else if(t===Fa)n[5].setComponents(a,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){return vr.center.set(0,0,0),vr.radius=.7071067811865476,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_a.x=r.normal.x>0?e.max.x:e.min.x,_a.y=r.normal.y>0?e.max.y:e.min.y,_a.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ap(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ug(i,e){let t=e.isWebGL2,n=new WeakMap;function r(c,u){let h=c.array,d=c.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,h,d),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function s(c,u,h){let d=u.array,f=u._updateRange,g=u.updateRanges;if(i.bindBuffer(h,c),f.count===-1&&g.length===0&&i.bufferSubData(h,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}f.count!==-1&&(t?i.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);if(h===void 0)n.set(c,r(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}var Yt=class i extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let v=0;v<c;v++){let b=v*h-s;g.push(b,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,b=y+c*(p+1),T=y+1+c*(p+1),w=y+1+c*p;f.push(v,b,w),f.push(b,T,w)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fg=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,_g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ag=`#ifdef USE_BUMPMAP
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ng=`#define PI 3.141592653589793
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
} // validated`,Ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hg=`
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
}`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Qg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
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
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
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
#endif`,u1=`struct PhysicalMaterial {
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
}`,h1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,x1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M1=`#if defined( USE_POINTS_UV )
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
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A1=`#ifdef USE_MORPHNORMALS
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
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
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
#endif`,R1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hx=`uniform sampler2D t2D;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`#include <common>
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
}`,xx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ax=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Ex=`#define LAMBERT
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
}`,Rx=`#define MATCAP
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
}`,Cx=`#define MATCAP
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
}`,Px=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Dx=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Ux=`#define STANDARD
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
}`,Ox=`#define TOON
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
}`,Fx=`#define TOON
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
}`,Bx=`uniform float size;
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
}`,zx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Vx=`uniform vec3 color;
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
}`,Hx=`uniform float rotation;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:hg,alphahash_pars_fragment:fg,alphamap_fragment:dg,alphamap_pars_fragment:pg,alphatest_fragment:mg,alphatest_pars_fragment:gg,aomap_fragment:xg,aomap_pars_fragment:_g,batching_pars_vertex:vg,batching_vertex:yg,begin_vertex:Mg,beginnormal_vertex:bg,bsdfs:Sg,iridescence_fragment:Tg,bumpmap_pars_fragment:Ag,clipping_planes_fragment:wg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:Rg,clipping_planes_vertex:Cg,color_fragment:Pg,color_pars_fragment:Lg,color_pars_vertex:Ig,color_vertex:Dg,common:Ng,cube_uv_reflection_fragment:Ug,defaultnormal_vertex:Og,displacementmap_pars_vertex:Fg,displacementmap_vertex:Bg,emissivemap_fragment:zg,emissivemap_pars_fragment:kg,colorspace_fragment:Vg,colorspace_pars_fragment:Hg,envmap_fragment:Gg,envmap_common_pars_fragment:Wg,envmap_pars_fragment:Xg,envmap_pars_vertex:qg,envmap_physical_pars_fragment:r1,envmap_vertex:Yg,fog_vertex:jg,fog_pars_vertex:Zg,fog_fragment:Jg,fog_pars_fragment:Kg,gradientmap_pars_fragment:$g,lightmap_fragment:Qg,lightmap_pars_fragment:e1,lights_lambert_fragment:t1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:s1,lights_toon_pars_fragment:o1,lights_phong_fragment:a1,lights_phong_pars_fragment:l1,lights_physical_fragment:c1,lights_physical_pars_fragment:u1,lights_fragment_begin:h1,lights_fragment_maps:f1,lights_fragment_end:d1,logdepthbuf_fragment:p1,logdepthbuf_pars_fragment:m1,logdepthbuf_pars_vertex:g1,logdepthbuf_vertex:x1,map_fragment:_1,map_pars_fragment:v1,map_particle_fragment:y1,map_particle_pars_fragment:M1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:S1,morphcolor_vertex:T1,morphnormal_vertex:A1,morphtarget_pars_vertex:w1,morphtarget_vertex:E1,normal_fragment_begin:R1,normal_fragment_maps:C1,normal_pars_fragment:P1,normal_pars_vertex:L1,normal_vertex:I1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:F1,opaque_fragment:B1,packing:z1,premultiplied_alpha_fragment:k1,project_vertex:V1,dithering_fragment:H1,dithering_pars_fragment:G1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:Y1,shadowmap_vertex:j1,shadowmask_pars_fragment:Z1,skinbase_vertex:J1,skinning_pars_vertex:K1,skinning_vertex:$1,skinnormal_vertex:Q1,specularmap_fragment:ex,specularmap_pars_fragment:tx,tonemapping_fragment:nx,tonemapping_pars_fragment:ix,transmission_fragment:rx,transmission_pars_fragment:sx,uv_pars_fragment:ox,uv_pars_vertex:ax,uv_vertex:lx,worldpos_vertex:cx,background_vert:ux,background_frag:hx,backgroundCube_vert:fx,backgroundCube_frag:dx,cube_vert:px,cube_frag:mx,depth_vert:gx,depth_frag:xx,distanceRGBA_vert:_x,distanceRGBA_frag:vx,equirect_vert:yx,equirect_frag:Mx,linedashed_vert:bx,linedashed_frag:Sx,meshbasic_vert:Tx,meshbasic_frag:Ax,meshlambert_vert:wx,meshlambert_frag:Ex,meshmatcap_vert:Rx,meshmatcap_frag:Cx,meshnormal_vert:Px,meshnormal_frag:Lx,meshphong_vert:Ix,meshphong_frag:Dx,meshphysical_vert:Nx,meshphysical_frag:Ux,meshtoon_vert:Ox,meshtoon_frag:Fx,points_vert:Bx,points_frag:zx,shadow_vert:kx,shadow_frag:Vx,sprite_vert:Hx,sprite_frag:Gx},Le={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},oi={basic:{uniforms:hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:hn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:hn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:hn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:hn([Le.points,Le.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:hn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:hn([Le.common,Le.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:hn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:hn([Le.sprite,Le.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:hn([Le.common,Le.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:hn([Le.lights,Le.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};oi.physical={uniforms:hn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var va={r:0,b:0,g:0};function Wx(i,e,t,n,r,s,o){let a=new Xe(0),l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(m,p){let y=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===bl)?(u===void 0&&(u=new lt(new Gt(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:As(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=dt.getTransfer(v.colorSpace)!==Et,(h!==v||d!==v.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new lt(new Yt(2,2),new Cn({name:"BackgroundMaterial",uniforms:As(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=dt.getTransfer(v.colorSpace)!==Et,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(va,op(i)),n.buffers.color.setClear(va.r,va.g,va.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function Xx(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=m(null),c=l,u=!1;function h(D,U,N,I,O){let k=!1;if(o){let W=x(I,N,U);c!==W&&(c=W,f(c.object)),k=p(D,I,N,O),k&&y(D,I,N,O)}else{let W=U.wireframe===!0;(c.geometry!==I.id||c.program!==N.id||c.wireframe!==W)&&(c.geometry=I.id,c.program=N.id,c.wireframe=W,k=!0)}O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||u)&&(u=!1,S(D,U,N,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function d(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function f(D){return n.isWebGL2?i.bindVertexArray(D):s.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?i.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function x(D,U,N){let I=N.wireframe===!0,O=a[D.id];O===void 0&&(O={},a[D.id]=O);let k=O[U.id];k===void 0&&(k={},O[U.id]=k);let W=k[I];return W===void 0&&(W=m(d()),k[I]=W),W}function m(D){let U=[],N=[],I=[];for(let O=0;O<r;O++)U[O]=0,N[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:I,object:D,attributes:{},index:null}}function p(D,U,N,I){let O=c.attributes,k=U.attributes,W=0,j=N.getAttributes();for(let ge in j)if(j[ge].location>=0){let G=O[ge],ne=k[ge];if(ne===void 0&&(ge==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),ge==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),G===void 0||G.attribute!==ne||ne&&G.data!==ne.data)return!0;W++}return c.attributesNum!==W||c.index!==I}function y(D,U,N,I){let O={},k=U.attributes,W=0,j=N.getAttributes();for(let ge in j)if(j[ge].location>=0){let G=k[ge];G===void 0&&(ge==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),ge==="instanceColor"&&D.instanceColor&&(G=D.instanceColor));let ne={};ne.attribute=G,G&&G.data&&(ne.data=G.data),O[ge]=ne,W++}c.attributes=O,c.attributesNum=W,c.index=I}function v(){let D=c.newAttributes;for(let U=0,N=D.length;U<N;U++)D[U]=0}function b(D){T(D,0)}function T(D,U){let N=c.newAttributes,I=c.enabledAttributes,O=c.attributeDivisors;N[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),O[D]!==U&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,U),O[D]=U)}function w(){let D=c.newAttributes,U=c.enabledAttributes;for(let N=0,I=U.length;N<I;N++)U[N]!==D[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function C(D,U,N,I,O,k,W){W===!0?i.vertexAttribIPointer(D,U,N,O,k):i.vertexAttribPointer(D,U,N,I,O,k)}function S(D,U,N,I){if(n.isWebGL2===!1&&(D.isInstancedMesh||I.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let O=I.attributes,k=N.getAttributes(),W=U.defaultAttributeValues;for(let j in k){let ge=k[j];if(ge.location>=0){let X=O[j];if(X===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){let G=X.normalized,ne=X.itemSize,xe=t.get(X);if(xe===void 0)continue;let re=xe.buffer,me=xe.type,pe=xe.bytesPerElement,Ae=n.isWebGL2===!0&&(me===i.INT||me===i.UNSIGNED_INT||X.gpuType===qd);if(X.isInterleavedBufferAttribute){let Ve=X.data,Q=Ve.stride,Me=X.offset;if(Ve.isInstancedInterleavedBuffer){for(let fe=0;fe<ge.locationSize;fe++)T(ge.location+fe,Ve.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let fe=0;fe<ge.locationSize;fe++)b(ge.location+fe);i.bindBuffer(i.ARRAY_BUFFER,re);for(let fe=0;fe<ge.locationSize;fe++)C(ge.location+fe,ne/ge.locationSize,me,G,Q*pe,(Me+ne/ge.locationSize*fe)*pe,Ae)}else{if(X.isInstancedBufferAttribute){for(let Ve=0;Ve<ge.locationSize;Ve++)T(ge.location+Ve,X.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Ve=0;Ve<ge.locationSize;Ve++)b(ge.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Ve=0;Ve<ge.locationSize;Ve++)C(ge.location+Ve,ne/ge.locationSize,me,G,ne*pe,ne/ge.locationSize*Ve*pe,Ae)}}else if(W!==void 0){let G=W[j];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(ge.location,G);break;case 3:i.vertexAttrib3fv(ge.location,G);break;case 4:i.vertexAttrib4fv(ge.location,G);break;default:i.vertexAttrib1fv(ge.location,G)}}}}w()}function _(){F();for(let D in a){let U=a[D];for(let N in U){let I=U[N];for(let O in I)g(I[O].object),delete I[O];delete U[N]}delete a[D]}}function M(D){if(a[D.id]===void 0)return;let U=a[D.id];for(let N in U){let I=U[N];for(let O in I)g(I[O].object),delete I[O];delete U[N]}delete a[D.id]}function z(D){for(let U in a){let N=a[U];if(N[D.id]===void 0)continue;let I=N[D.id];for(let O in I)g(I[O].object),delete I[O];delete N[D.id]}}function F(){H(),u=!0,c!==l&&(c=l,f(c.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:F,resetDefaultState:H,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfProgram:z,initAttributes:v,enableAttribute:b,disableUnusedAttributes:w}}function qx(i,e,t,n){let r=n.isWebGL2,s;function o(u){s=u}function a(u,h){i.drawArrays(s,u,h),t.update(h,s,1)}function l(u,h,d){if(d===0)return;let f,g;if(r)f=i,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](s,u,h,d),t.update(h,s,d)}function c(u,h,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{f.multiDrawArraysWEBGL(s,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x];t.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Yx(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,b=o||e.has("OES_texture_float"),T=v&&b,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:T,maxSamples:w}}function jx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Kn,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let y=s?0:n,v=y*4,b=p.clippingState||null;l.value=b,b=u(g,d,v,f);for(let T=0;T!==v;++T)b[T]=t[T];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,b=f;v!==x;++v,b+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Zx(i){let e=new WeakMap;function t(o,a){return a===Kc?o.mapping=ys:a===$c&&(o.mapping=Ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Kc||a===$c)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new su(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var $i=class extends Wa{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ms=4,Qf=[.125,.215,.35,.446,.526,.582],br=20,Uc=new $i,ed=new Xe,Oc=null,Fc=0,Bc=0,yr=(1+Math.sqrt(5))/2,as=1/yr,td=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,yr,as),new V(0,yr,-as),new V(as,0,yr),new V(-as,0,yr),new V(yr,as,0),new V(-yr,as,0)],qa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Oc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oc,Fc,Bc),e.scissorTest=!1,ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Mo,format:xn,colorSpace:qt,depthBuffer:!1},r=nd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jx(s)),this._blurMaterial=Kx(s,e,t)}return r}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Uc)}_sceneToCubeUV(e,t,n,r){let a=new zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(ed),u.toneMapping=Zi,u.autoClear=!1;let f=new _t({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new lt(new Gt,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(ed),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;ya(r,y*v,p>2?v:0,v,v),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ys||e.mapping===Ms;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ya(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Uc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=td[(r-1)%td.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new lt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*br-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):br;m>br&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${br}`);let p=[],y=0;for(let C=0;C<br;++C){let S=C/x,_=Math.exp(-S*S/2);p.push(_),C===0?y+=_:C<m&&(y+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let b=this._sizeLods[r],T=3*b*(r>v-ms?r-v+ms:0),w=4*(this._cubeSize-b);ya(t,T,w,3*b,2*b),l.setRenderTarget(t),l.render(h,Uc)}};function Jx(i){let e=[],t=[],n=[],r=i,s=i-ms+1+Qf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-ms?l=Qf[o-i+ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),v=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,S=w>2?0:-1,_=[C,S,0,C+2/3,S,0,C+2/3,S+1,0,C,S,0,C+2/3,S+1,0,C,S+1,0];y.set(_,x*g*w),v.set(d,m*g*w);let M=[w,w,w,w,w,w];b.set(M,p*g*w)}let T=new Tt;T.setAttribute("position",new Ut(y,x)),T.setAttribute("uv",new Ut(v,m)),T.setAttribute("faceIndex",new Ut(b,p)),e.push(T),r>ms&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nd(i,e,t){let n=new ei(i,e,t);return n.texture.mapping=bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Kx(i,e,t){let n=new Float32Array(br),r=new V(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function id(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function rd(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Wu(){return`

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
	`}function $x(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Kc||l===$c,u=l===ys||l===Ms;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new qa(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&r(h)){t===null&&(t=new qa(i));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Qx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function e_(i,e,t,n){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,b=y.length;v<b;v+=3){let T=y[v+0],w=y[v+1],C=y[v+2];d.push(T,w,w,C,C,T)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let T=v+0,w=v+1,C=v+2;d.push(T,w,w,C,C,T)}}else return;let m=new(rp(d)?Ga:Ha)(d,1);m.version=x;let p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function t_(i,e,t,n){let r=n.isWebGL2,s;function o(f){s=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function u(f,g){i.drawElements(s,g,a,f*l),t.update(g,s,1)}function h(f,g,x){if(x===0)return;let m,p;if(r)m=i,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](s,g,a,f*l,x),t.update(g,s,x)}function d(f,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(s,g,0,a,f,0,x);let p=0;for(let y=0;y<x;y++)p+=g[y];t.update(p,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function n_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function i_(i,e){return i[0]-e[0]}function r_(i,e){return Math.abs(e[1])-Math.abs(i[1])}function s_(i,e,t){let n={},r=new Float32Array(8),s=new WeakMap,o=new bt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0,x=s.get(u);if(x===void 0||x.count!==g){let D=function(){F.dispose(),s.delete(u),u.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,T=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],C=u.morphAttributes.color||[],S=0;y===!0&&(S=1),v===!0&&(S=2),b===!0&&(S=3);let _=u.attributes.position.count*S,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let z=new Float32Array(_*M*4*g),F=new Va(z,_,M,g);F.type=Ri,F.needsUpdate=!0;let H=S*4;for(let U=0;U<g;U++){let N=T[U],I=w[U],O=C[U],k=_*M*4*U;for(let W=0;W<N.count;W++){let j=W*H;y===!0&&(o.fromBufferAttribute(N,W),z[k+j+0]=o.x,z[k+j+1]=o.y,z[k+j+2]=o.z,z[k+j+3]=0),v===!0&&(o.fromBufferAttribute(I,W),z[k+j+4]=o.x,z[k+j+5]=o.y,z[k+j+6]=o.z,z[k+j+7]=0),b===!0&&(o.fromBufferAttribute(O,W),z[k+j+8]=o.x,z[k+j+9]=o.y,z[k+j+10]=o.z,z[k+j+11]=O.itemSize===4?o.w:1)}}x={count:g,texture:F,size:new De(_,M)},s.set(u,x),u.addEventListener("dispose",D)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",d),h.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=n[u.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];n[u.id]=g}for(let v=0;v<f;v++){let b=g[v];b[0]=v,b[1]=d[v]}g.sort(r_);for(let v=0;v<8;v++)v<f&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(i_);let x=u.morphAttributes.position,m=u.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let b=a[v],T=b[0],w=b[1];T!==Number.MAX_SAFE_INTEGER&&w?(x&&u.getAttribute("morphTarget"+v)!==x[T]&&u.setAttribute("morphTarget"+v,x[T]),m&&u.getAttribute("morphNormal"+v)!==m[T]&&u.setAttribute("morphNormal"+v,m[T]),r[v]=w,p+=w):(x&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),m&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),r[v]=0)}let y=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function o_(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Ya=class extends en{constructor(e,t,n,r,s,o,a,l,c,u){if(u=u!==void 0?u:Ar,u!==Ar&&u!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ar&&(n=qi),n===void 0&&u===bs&&(n=Tr),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Wt,this.minFilter=l!==void 0?l:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lp=new en,cp=new Ya(1,1);cp.compareFunction=np;var up=new Va,hp=new iu,fp=new Xa,sd=[],od=[],ad=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=sd[r];if(s===void 0&&(s=new Float32Array(r),sd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Al(i,e){let t=od[e];t===void 0&&(t=new Int32Array(e),od[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function a_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function h_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),Zt(t,n)}}function f_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),Zt(t,n)}}function d_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),Zt(t,n)}}function p_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function __(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function b_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?cp:lp;t.setTexture2D(e||s,r)}function S_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||hp,r)}function T_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||fp,r)}function A_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||up,r)}function w_(i){switch(i){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return u_;case 35674:return h_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return __;case 36294:return v_;case 36295:return y_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}function E_(i,e){i.uniform1fv(this.addr,e)}function R_(i,e){let t=Ns(e,this.size,2);i.uniform2fv(this.addr,t)}function C_(i,e){let t=Ns(e,this.size,3);i.uniform3fv(this.addr,t)}function P_(i,e){let t=Ns(e,this.size,4);i.uniform4fv(this.addr,t)}function L_(i,e){let t=Ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function I_(i,e){let t=Ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function D_(i,e){let t=Ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function N_(i,e){i.uniform1iv(this.addr,e)}function U_(i,e){i.uniform2iv(this.addr,e)}function O_(i,e){i.uniform3iv(this.addr,e)}function F_(i,e){i.uniform4iv(this.addr,e)}function B_(i,e){i.uniform1uiv(this.addr,e)}function z_(i,e){i.uniform2uiv(this.addr,e)}function k_(i,e){i.uniform3uiv(this.addr,e)}function V_(i,e){i.uniform4uiv(this.addr,e)}function H_(i,e,t){let n=this.cache,r=e.length,s=Al(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||lp,s[o])}function G_(i,e,t){let n=this.cache,r=e.length,s=Al(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||hp,s[o])}function W_(i,e,t){let n=this.cache,r=e.length,s=Al(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||fp,s[o])}function X_(i,e,t){let n=this.cache,r=e.length,s=Al(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||up,s[o])}function q_(i){switch(i){case 5126:return E_;case 35664:return R_;case 35665:return C_;case 35666:return P_;case 35674:return L_;case 35675:return I_;case 35676:return D_;case 5124:case 35670:return N_;case 35667:case 35671:return U_;case 35668:case 35672:return O_;case 35669:case 35673:return F_;case 5125:return B_;case 36294:return z_;case 36295:return k_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}var ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w_(t.type)}},au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q_(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function ud(i,e){i.seq.push(e),i.map[e.id]=e}function Y_(i,e,t){let n=i.name,r=n.length;for(zc.lastIndex=0;;){let s=zc.exec(n),o=zc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ud(t,c===void 0?new ou(a,i,e):new au(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new lu(a),ud(t,h)),t=h}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Y_(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var j_=37297,Z_=0;function J_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function K_(i){let e=dt.getPrimaries(dt.workingColorSpace),t=dt.getPrimaries(i),n;switch(e===t?n="":e===Oa&&t===Ua?n="LinearDisplayP3ToLinearSRGB":e===Ua&&t===Oa&&(n="LinearSRGBToLinearDisplayP3"),i){case qt:case Tl:return[n,"LinearTransferOETF"];case xt:case Hu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function fd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+J_(i.getShaderSource(e),o)}else return r}function $_(i,e){let t=K_(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Q_(i,e){let t;switch(e){case e0:t="Linear";break;case t0:t="Reinhard";break;case n0:t="OptimizedCineon";break;case i0:t="ACESFilmic";break;case s0:t="AgX";break;case r0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ev(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(gs).join(`
`)}function tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(gs).join(`
`)}function nv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function gs(i){return i!==""}function dd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(rv,ov)}var sv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ov(i,e){let t=it[e];if(t===void 0){let n=sv.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cu(t)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(i){return i.replace(av,lv)}function lv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gd(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function uv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case Ms:e="ENVMAP_TYPE_CUBE";break;case bl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ms&&(e="ENVMAP_MODE_REFRACTION"),e}function fv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wd:e="ENVMAP_BLENDING_MULTIPLY";break;case $m:e="ENVMAP_BLENDING_MIX";break;case Qm:e="ENVMAP_BLENDING_ADD";break}return e}function dv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function pv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=cv(t),c=uv(t),u=hv(t),h=fv(t),d=dv(t),f=t.isWebGL2?"":ev(t),g=tv(t),x=nv(s),m=r.createProgram(),p,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(gs).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(gs).join(`
`),y.length>0&&(y+=`
`)):(p=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),y=[f,gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?it.tonemapping_pars_fragment:"",t.toneMapping!==Zi?Q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,$_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gs).join(`
`)),o=cu(o),o=dd(o,t),o=pd(o,t),a=cu(a),a=dd(a,t),a=pd(a,t),o=md(o),a=md(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=v+p+o,T=v+y+a,w=hd(r,r.VERTEX_SHADER,b),C=hd(r,r.FRAGMENT_SHADER,T);r.attachShader(m,w),r.attachShader(m,C),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function S(F){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(m).trim(),D=r.getShaderInfoLog(w).trim(),U=r.getShaderInfoLog(C).trim(),N=!0,I=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,w,C);else{let O=fd(r,w,"vertex"),k=fd(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+O+`
`+k)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(D===""||U==="")&&(I=!1);I&&(F.diagnostics={runnable:N,programLog:H,vertexShader:{log:D,prefix:p},fragmentShader:{log:U,prefix:y}})}r.deleteShader(w),r.deleteShader(C),_=new vs(r,m),M=iv(r,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(m,j_)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=C,this}var mv=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hu(e),t.set(e,n)),n}},hu=class{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}};function gv(i,e,t,n,r,s,o){let a=new So,l=new uu,c=[],u=r.isWebGL2,h=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function m(_,M,z,F,H){let D=F.fog,U=H.geometry,N=_.isMeshStandardMaterial?F.environment:null,I=(_.isMeshStandardMaterial?t:e).get(_.envMap||N),O=I&&I.mapping===bl?I.image.height:null,k=g[_.type];_.precision!==null&&(f=r.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=W!==void 0?W.length:0,ge=0;U.morphAttributes.position!==void 0&&(ge=1),U.morphAttributes.normal!==void 0&&(ge=2),U.morphAttributes.color!==void 0&&(ge=3);let X,G,ne,xe;if(k){let Ie=oi[k];X=Ie.vertexShader,G=Ie.fragmentShader}else X=_.vertexShader,G=_.fragmentShader,l.update(_),ne=l.getVertexShaderID(_),xe=l.getFragmentShaderID(_);let re=i.getRenderTarget(),me=H.isInstancedMesh===!0,pe=H.isBatchedMesh===!0,Ae=!!_.map,Ve=!!_.matcap,Q=!!I,Me=!!_.aoMap,fe=!!_.lightMap,K=!!_.bumpMap,ie=!!_.normalMap,Te=!!_.displacementMap,ye=!!_.emissiveMap,R=!!_.metalnessMap,A=!!_.roughnessMap,$=_.anisotropy>0,_e=_.clearcoat>0,ce=_.iridescence>0,Se=_.sheen>0,Ue=_.transmission>0,Ce=$&&!!_.anisotropyMap,Ne=_e&&!!_.clearcoatMap,Be=_e&&!!_.clearcoatNormalMap,je=_e&&!!_.clearcoatRoughnessMap,be=ce&&!!_.iridescenceMap,$e=ce&&!!_.iridescenceThicknessMap,qe=Se&&!!_.sheenColorMap,Ze=Se&&!!_.sheenRoughnessMap,ke=!!_.specularMap,Oe=!!_.specularColorMap,P=!!_.specularIntensityMap,q=Ue&&!!_.transmissionMap,Y=Ue&&!!_.thicknessMap,Z=!!_.gradientMap,B=!!_.alphaMap,E=_.alphaTest>0,ee=!!_.alphaHash,oe=!!_.extensions,se=!!U.attributes.uv1,ve=!!U.attributes.uv2,de=!!U.attributes.uv3,he=Zi;return _.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(he=i.toneMapping),{isWebGL2:u,shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:X,fragmentShader:G,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:pe,instancing:me,instancingColor:me&&H.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:qt,map:Ae,matcap:Ve,envMap:Q,envMapMode:Q&&I.mapping,envMapCubeUVHeight:O,aoMap:Me,lightMap:fe,bumpMap:K,normalMap:ie,displacementMap:d&&Te,emissiveMap:ye,normalMapObjectSpace:ie&&_.normalMapType===M0,normalMapTangentSpace:ie&&_.normalMapType===tp,metalnessMap:R,roughnessMap:A,anisotropy:$,anisotropyMap:Ce,clearcoat:_e,clearcoatMap:Ne,clearcoatNormalMap:Be,clearcoatRoughnessMap:je,iridescence:ce,iridescenceMap:be,iridescenceThicknessMap:$e,sheen:Se,sheenColorMap:qe,sheenRoughnessMap:Ze,specularMap:ke,specularColorMap:Oe,specularIntensityMap:P,transmission:Ue,transmissionMap:q,thicknessMap:Y,gradientMap:Z,opaque:_.transparent===!1&&_.blending===xs,alphaMap:B,alphaTest:E,alphaHash:ee,combine:_.combine,mapUv:Ae&&x(_.map.channel),aoMapUv:Me&&x(_.aoMap.channel),lightMapUv:fe&&x(_.lightMap.channel),bumpMapUv:K&&x(_.bumpMap.channel),normalMapUv:ie&&x(_.normalMap.channel),displacementMapUv:Te&&x(_.displacementMap.channel),emissiveMapUv:ye&&x(_.emissiveMap.channel),metalnessMapUv:R&&x(_.metalnessMap.channel),roughnessMapUv:A&&x(_.roughnessMap.channel),anisotropyMapUv:Ce&&x(_.anisotropyMap.channel),clearcoatMapUv:Ne&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Be&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:je&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(_.sheenRoughnessMap.channel),specularMapUv:ke&&x(_.specularMap.channel),specularColorMapUv:Oe&&x(_.specularColorMap.channel),specularIntensityMapUv:P&&x(_.specularIntensityMap.channel),transmissionMapUv:q&&x(_.transmissionMap.channel),thicknessMapUv:Y&&x(_.thicknessMap.channel),alphaMapUv:B&&x(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ie||$),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:se,vertexUv2s:ve,vertexUv3s:de,pointsUvs:H.isPoints===!0&&!!U.attributes.uv&&(Ae||B),fog:!!D,useFog:_.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:H.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===Et,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===kt,flipSided:_.side===an,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:oe&&_.extensions.derivatives===!0,extensionFragDepth:oe&&_.extensions.fragDepth===!0,extensionDrawBuffers:oe&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:oe&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:oe&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let z in _.defines)M.push(z),M.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(y(M,_),v(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function y(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function v(_,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),_.push(a.mask)}function b(_){let M=g[_.type],z;if(M){let F=oi[M];z=sg.clone(F.uniforms)}else z=_.uniforms;return z}function T(_,M){let z;for(let F=0,H=c.length;F<H;F++){let D=c[F];if(D.cacheKey===M){z=D,++z.usedTimes;break}}return z===void 0&&(z=new pv(i,M,_,s),c.push(z)),z}function w(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),_.destroy()}}function C(_){l.remove(_)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:S}}function xv(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function _v(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function xd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _d(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||_v),n.length>1&&n.sort(d||xd),r.length>1&&r.sort(d||xd)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function vv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new _d,i.set(n,[o])):r>=s.length?(o=new _d,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Xe};break;case"SpotLight":t={position:new V,direction:new V,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Mv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bv=0;function Sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Tv(i,e){let t=new yv,n=Mv(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new V);let s=new V,o=new Ye,a=new Ye;function l(u,h){let d=0,f=0,g=0;for(let F=0;F<9;F++)r.probe[F].set(0,0,0);let x=0,m=0,p=0,y=0,v=0,b=0,T=0,w=0,C=0,S=0,_=0;u.sort(Sv);let M=h===!0?Math.PI:1;for(let F=0,H=u.length;F<H;F++){let D=u[F],U=D.color,N=D.intensity,I=D.distance,O=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=U.r*N*M,f+=U.g*N*M,g+=U.b*N*M;else if(D.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(D.sh.coefficients[k],N);_++}else if(D.isDirectionalLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity*M),D.castShadow){let W=D.shadow,j=n.get(D);j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,r.directionalShadow[x]=j,r.directionalShadowMap[x]=O,r.directionalShadowMatrix[x]=D.shadow.matrix,b++}r.directional[x]=k,x++}else if(D.isSpotLight){let k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(U).multiplyScalar(N*M),k.distance=I,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,r.spot[p]=k;let W=D.shadow;if(D.map&&(r.spotLightMap[C]=D.map,C++,W.updateMatrices(D),D.castShadow&&S++),r.spotLightMatrix[p]=W.matrix,D.castShadow){let j=n.get(D);j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,r.spotShadow[p]=j,r.spotShadowMap[p]=O,w++}p++}else if(D.isRectAreaLight){let k=t.get(D);k.color.copy(U).multiplyScalar(N),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),r.rectArea[y]=k,y++}else if(D.isPointLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity*M),k.distance=D.distance,k.decay=D.decay,D.castShadow){let W=D.shadow,j=n.get(D);j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,r.pointShadow[m]=j,r.pointShadowMap[m]=O,r.pointShadowMatrix[m]=D.shadow.matrix,T++}r.point[m]=k,m++}else if(D.isHemisphereLight){let k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(N*M),k.groundColor.copy(D.groundColor).multiplyScalar(N*M),r.hemi[v]=k,v++}}y>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=f,r.ambient[2]=g;let z=r.hash;(z.directionalLength!==x||z.pointLength!==m||z.spotLength!==p||z.rectAreaLength!==y||z.hemiLength!==v||z.numDirectionalShadows!==b||z.numPointShadows!==T||z.numSpotShadows!==w||z.numSpotMaps!==C||z.numLightProbes!==_)&&(r.directional.length=x,r.spot.length=p,r.rectArea.length=y,r.point.length=m,r.hemi.length=v,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=T,r.pointShadowMap.length=T,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=T,r.spotLightMatrix.length=w+C-S,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=S,r.numLightProbes=_,z.directionalLength=x,z.pointLength=m,z.spotLength=p,z.rectAreaLength=y,z.hemiLength=v,z.numDirectionalShadows=b,z.numPointShadows=T,z.numSpotShadows=w,z.numSpotMaps=C,z.numLightProbes=_,r.version=bv++)}function c(u,h){let d=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let y=0,v=u.length;y<v;y++){let b=u[y];if(b.isDirectionalLight){let T=r.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(b.isSpotLight){let T=r.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let T=r.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let T=r.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let T=r.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:r}}function vd(i,e){let t=new Tv(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(h){n.push(h)}function a(h){r.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Av(i,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),l;return a===void 0?(l=new vd(i,e),t.set(s,[l])):o>=a.length?(l=new vd(i,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:n,dispose:r}}var fu=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},du=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`;function Rv(i,e,t){let n=new To,r=new De,s=new De,o=new bt,a=new fu({depthPacking:y0}),l=new du,c={},u=t.maxTextureSize,h={[li]:an,[an]:li,[kt]:kt},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:wv,fragmentShader:Ev}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gd;let p=this.type;this.render=function(w,C,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=i.getRenderTarget(),M=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ji),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=p!==Ei&&this.type===Ei,D=p===Ei&&this.type!==Ei;for(let U=0,N=w.length;U<N;U++){let I=w[U],O=I.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let k=O.getFrameExtents();if(r.multiply(k),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,O.mapSize.y=s.y)),O.map===null||H===!0||D===!0){let j=this.type!==Ei?{minFilter:Wt,magFilter:Wt}:{};O.map!==null&&O.map.dispose(),O.map=new ei(r.x,r.y,j),O.map.texture.name=I.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let W=O.getViewportCount();for(let j=0;j<W;j++){let ge=O.getViewport(j);o.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),F.viewport(o),O.updateMatrices(I,j),n=O.getFrustum(),b(C,S,O.camera,I,this.type)}O.isPointLightShadow!==!0&&this.type===Ei&&y(O,S),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,M,z)};function y(w,C){let S=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ei(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,S,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,S,f,x,null)}function v(w,C,S,_){let M=null,z=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)M=z;else if(M=S.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let F=M.uuid,H=C.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let U=D[H];U===void 0&&(U=M.clone(),D[H]=U,C.addEventListener("dispose",T)),M=U}if(M.visible=C.visible,M.wireframe=C.wireframe,_===Ei?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=S}return M}function b(w,C,S,_,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ei)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let H=e.update(w),D=w.material;if(Array.isArray(D)){let U=H.groups;for(let N=0,I=U.length;N<I;N++){let O=U[N],k=D[O.materialIndex];if(k&&k.visible){let W=v(w,k,_,M);w.onBeforeShadow(i,w,C,S,H,W,O),i.renderBufferDirect(S,null,H,W,w,O),w.onAfterShadow(i,w,C,S,H,W,O)}}}else if(D.visible){let U=v(w,D,_,M);w.onBeforeShadow(i,w,C,S,H,U,null),i.renderBufferDirect(S,null,H,U,w,null),w.onAfterShadow(i,w,C,S,H,U,null)}}let F=w.children;for(let H=0,D=F.length;H<D;H++)b(F[H],C,S,_,M)}function T(w){w.target.removeEventListener("dispose",T);for(let S in c){let _=c[S],M=w.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}function Cv(i,e,t){let n=t.isWebGL2;function r(){let E=!1,ee=new bt,oe=null,se=new bt(0,0,0,0);return{setMask:function(ve){oe!==ve&&!E&&(i.colorMask(ve,ve,ve,ve),oe=ve)},setLocked:function(ve){E=ve},setClear:function(ve,de,he,Pe,Ie){Ie===!0&&(ve*=Pe,de*=Pe,he*=Pe),ee.set(ve,de,he,Pe),se.equals(ee)===!1&&(i.clearColor(ve,de,he,Pe),se.copy(ee))},reset:function(){E=!1,oe=null,se.set(-1,0,0,0)}}}function s(){let E=!1,ee=null,oe=null,se=null;return{setTest:function(ve){ve?pe(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(ve){ee!==ve&&!E&&(i.depthMask(ve),ee=ve)},setFunc:function(ve){if(oe!==ve){switch(ve){case Xm:i.depthFunc(i.NEVER);break;case qm:i.depthFunc(i.ALWAYS);break;case Ym:i.depthFunc(i.LESS);break;case La:i.depthFunc(i.LEQUAL);break;case jm:i.depthFunc(i.EQUAL);break;case Zm:i.depthFunc(i.GEQUAL);break;case Jm:i.depthFunc(i.GREATER);break;case Km:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=ve}},setLocked:function(ve){E=ve},setClear:function(ve){se!==ve&&(i.clearDepth(ve),se=ve)},reset:function(){E=!1,ee=null,oe=null,se=null}}}function o(){let E=!1,ee=null,oe=null,se=null,ve=null,de=null,he=null,Pe=null,Ie=null;return{setTest:function(Ee){E||(Ee?pe(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(Ee){ee!==Ee&&!E&&(i.stencilMask(Ee),ee=Ee)},setFunc:function(Ee,He,ze){(oe!==Ee||se!==He||ve!==ze)&&(i.stencilFunc(Ee,He,ze),oe=Ee,se=He,ve=ze)},setOp:function(Ee,He,ze){(de!==Ee||he!==He||Pe!==ze)&&(i.stencilOp(Ee,He,ze),de=Ee,he=He,Pe=ze)},setLocked:function(Ee){E=Ee},setClear:function(Ee){Ie!==Ee&&(i.clearStencil(Ee),Ie=Ee)},reset:function(){E=!1,ee=null,oe=null,se=null,ve=null,de=null,he=null,Pe=null,Ie=null}}}let a=new r,l=new s,c=new o,u=new WeakMap,h=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,y=null,v=null,b=null,T=null,w=null,C=null,S=null,_=new Xe(0,0,0),M=0,z=!1,F=null,H=null,D=null,U=null,N=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=k>=1):W.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=k>=2);let j=null,ge={},X=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),ne=new bt().fromArray(X),xe=new bt().fromArray(G);function re(E,ee,oe,se){let ve=new Uint8Array(4),de=i.createTexture();i.bindTexture(E,de),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<oe;he++)n&&(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)?i.texImage3D(ee,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ee+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return de}let me={};me[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(me[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),pe(i.DEPTH_TEST),l.setFunc(La),ye(!1),R(nf),pe(i.CULL_FACE),ie(ji);function pe(E){d[E]!==!0&&(i.enable(E),d[E]=!0)}function Ae(E){d[E]!==!1&&(i.disable(E),d[E]=!1)}function Ve(E,ee){return f[E]!==ee?(i.bindFramebuffer(E,ee),f[E]=ee,n&&(E===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ee),E===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ee)),!0):!1}function Q(E,ee){let oe=x,se=!1;if(E)if(oe=g.get(ee),oe===void 0&&(oe=[],g.set(ee,oe)),E.isWebGLMultipleRenderTargets){let ve=E.texture;if(oe.length!==ve.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let de=0,he=ve.length;de<he;de++)oe[de]=i.COLOR_ATTACHMENT0+de;oe.length=ve.length,se=!0}}else oe[0]!==i.COLOR_ATTACHMENT0&&(oe[0]=i.COLOR_ATTACHMENT0,se=!0);else oe[0]!==i.BACK&&(oe[0]=i.BACK,se=!0);se&&(t.isWebGL2?i.drawBuffers(oe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(oe))}function Me(E){return m!==E?(i.useProgram(E),m=E,!0):!1}let fe={[Mr]:i.FUNC_ADD,[Pm]:i.FUNC_SUBTRACT,[Lm]:i.FUNC_REVERSE_SUBTRACT};if(n)fe[of]=i.MIN,fe[af]=i.MAX;else{let E=e.get("EXT_blend_minmax");E!==null&&(fe[of]=E.MIN_EXT,fe[af]=E.MAX_EXT)}let K={[Im]:i.ZERO,[Dm]:i.ONE,[Nm]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[km]:i.SRC_ALPHA_SATURATE,[Bm]:i.DST_COLOR,[Om]:i.DST_ALPHA,[Um]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[zm]:i.ONE_MINUS_DST_COLOR,[Fm]:i.ONE_MINUS_DST_ALPHA,[Vm]:i.CONSTANT_COLOR,[Hm]:i.ONE_MINUS_CONSTANT_COLOR,[Gm]:i.CONSTANT_ALPHA,[Wm]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(E,ee,oe,se,ve,de,he,Pe,Ie,Ee){if(E===ji){p===!0&&(Ae(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),E!==Cm){if(E!==y||Ee!==z){if((v!==Mr||w!==Mr)&&(i.blendEquation(i.FUNC_ADD),v=Mr,w=Mr),Ee)switch(E){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Er:i.blendFunc(i.ONE,i.ONE);break;case rf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Er:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}b=null,T=null,C=null,S=null,_.set(0,0,0),M=0,y=E,z=Ee}return}ve=ve||ee,de=de||oe,he=he||se,(ee!==v||ve!==w)&&(i.blendEquationSeparate(fe[ee],fe[ve]),v=ee,w=ve),(oe!==b||se!==T||de!==C||he!==S)&&(i.blendFuncSeparate(K[oe],K[se],K[de],K[he]),b=oe,T=se,C=de,S=he),(Pe.equals(_)===!1||Ie!==M)&&(i.blendColor(Pe.r,Pe.g,Pe.b,Ie),_.copy(Pe),M=Ie),y=E,z=!1}function Te(E,ee){E.side===kt?Ae(i.CULL_FACE):pe(i.CULL_FACE);let oe=E.side===an;ee&&(oe=!oe),ye(oe),E.blending===xs&&E.transparent===!1?ie(ji):ie(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),l.setFunc(E.depthFunc),l.setTest(E.depthTest),l.setMask(E.depthWrite),a.setMask(E.colorWrite);let se=E.stencilWrite;c.setTest(se),se&&(c.setMask(E.stencilWriteMask),c.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),c.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),$(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(E){F!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),F=E)}function R(E){E!==Em?(pe(i.CULL_FACE),E!==H&&(E===nf?i.cullFace(i.BACK):E===Rm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),H=E}function A(E){E!==D&&(O&&i.lineWidth(E),D=E)}function $(E,ee,oe){E?(pe(i.POLYGON_OFFSET_FILL),(U!==ee||N!==oe)&&(i.polygonOffset(ee,oe),U=ee,N=oe)):Ae(i.POLYGON_OFFSET_FILL)}function _e(E){E?pe(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function ce(E){E===void 0&&(E=i.TEXTURE0+I-1),j!==E&&(i.activeTexture(E),j=E)}function Se(E,ee,oe){oe===void 0&&(j===null?oe=i.TEXTURE0+I-1:oe=j);let se=ge[oe];se===void 0&&(se={type:void 0,texture:void 0},ge[oe]=se),(se.type!==E||se.texture!==ee)&&(j!==oe&&(i.activeTexture(oe),j=oe),i.bindTexture(E,ee||me[E]),se.type=E,se.texture=ee)}function Ue(){let E=ge[j];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function Ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Be(){try{i.texSubImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function je(){try{i.texSubImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function $e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function qe(){try{i.texStorage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ze(){try{i.texStorage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ke(){try{i.texImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function P(E){ne.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),ne.copy(E))}function q(E){xe.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),xe.copy(E))}function Y(E,ee){let oe=h.get(ee);oe===void 0&&(oe=new WeakMap,h.set(ee,oe));let se=oe.get(E);se===void 0&&(se=i.getUniformBlockIndex(ee,E.name),oe.set(E,se))}function Z(E,ee){let se=h.get(ee).get(E);u.get(ee)!==se&&(i.uniformBlockBinding(ee,se,E.__bindingPointIndex),u.set(ee,se))}function B(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},j=null,ge={},f={},g=new WeakMap,x=[],m=null,p=!1,y=null,v=null,b=null,T=null,w=null,C=null,S=null,_=new Xe(0,0,0),M=0,z=!1,F=null,H=null,D=null,U=null,N=null,ne.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:pe,disable:Ae,bindFramebuffer:Ve,drawBuffers:Q,useProgram:Me,setBlending:ie,setMaterial:Te,setFlipSided:ye,setCullFace:R,setLineWidth:A,setPolygonOffset:$,setScissorTest:_e,activeTexture:ce,bindTexture:Se,unbindTexture:Ue,compressedTexImage2D:Ce,compressedTexImage3D:Ne,texImage2D:ke,texImage3D:Oe,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:qe,texStorage3D:Ze,texSubImage2D:Be,texSubImage3D:je,compressedTexSubImage2D:be,compressedTexSubImage3D:$e,scissor:P,viewport:q,reset:B}}function Pv(i,e,t,n,r,s,o){let a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,A){return f?new OffscreenCanvas(R,A):bo("canvas")}function x(R,A,$,_e){let ce=1;if((R.width>_e||R.height>_e)&&(ce=_e/Math.max(R.width,R.height)),ce<1||A===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let Se=A?Ba:Math.floor,Ue=Se(ce*R.width),Ce=Se(ce*R.height);h===void 0&&(h=g(Ue,Ce));let Ne=$?g(Ue,Ce):h;return Ne.width=Ue,Ne.height=Ce,Ne.getContext("2d").drawImage(R,0,0,Ue,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Ue+"x"+Ce+")."),Ne}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function m(R){return tu(R.width)&&tu(R.height)}function p(R){return a?!1:R.wrapS!==fn||R.wrapT!==fn||R.minFilter!==Wt&&R.minFilter!==Qt}function y(R,A){return R.generateMipmaps&&A&&R.minFilter!==Wt&&R.minFilter!==Qt}function v(R){i.generateMipmap(R)}function b(R,A,$,_e,ce=!1){if(a===!1)return A;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Se=A;if(A===i.RED&&($===i.FLOAT&&(Se=i.R32F),$===i.HALF_FLOAT&&(Se=i.R16F),$===i.UNSIGNED_BYTE&&(Se=i.R8)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(Se=i.R8UI),$===i.UNSIGNED_SHORT&&(Se=i.R16UI),$===i.UNSIGNED_INT&&(Se=i.R32UI),$===i.BYTE&&(Se=i.R8I),$===i.SHORT&&(Se=i.R16I),$===i.INT&&(Se=i.R32I)),A===i.RG&&($===i.FLOAT&&(Se=i.RG32F),$===i.HALF_FLOAT&&(Se=i.RG16F),$===i.UNSIGNED_BYTE&&(Se=i.RG8)),A===i.RGBA){let Ue=ce?Na:dt.getTransfer(_e);$===i.FLOAT&&(Se=i.RGBA32F),$===i.HALF_FLOAT&&(Se=i.RGBA16F),$===i.UNSIGNED_BYTE&&(Se=Ue===Et?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(Se=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(Se=i.RGB5_A1)}return(Se===i.R16F||Se===i.R32F||Se===i.RG16F||Se===i.RG32F||Se===i.RGBA16F||Se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Se}function T(R,A,$){return y(R,$)===!0||R.isFramebufferTexture&&R.minFilter!==Wt&&R.minFilter!==Qt?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function w(R){return R===Wt||R===Ia||R===fo?i.NEAREST:i.LINEAR}function C(R){let A=R.target;A.removeEventListener("dispose",C),_(A),A.isVideoTexture&&u.delete(A)}function S(R){let A=R.target;A.removeEventListener("dispose",S),z(A)}function _(R){let A=n.get(R);if(A.__webglInit===void 0)return;let $=R.source,_e=d.get($);if(_e){let ce=_e[A.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&M(R),Object.keys(_e).length===0&&d.delete($)}n.remove(R)}function M(R){let A=n.get(R);i.deleteTexture(A.__webglTexture);let $=R.source,_e=d.get($);delete _e[A.__cacheKey],o.memory.textures--}function z(R){let A=R.texture,$=n.get(R),_e=n.get(A);if(_e.__webglTexture!==void 0&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray($.__webglFramebuffer[ce]))for(let Se=0;Se<$.__webglFramebuffer[ce].length;Se++)i.deleteFramebuffer($.__webglFramebuffer[ce][Se]);else i.deleteFramebuffer($.__webglFramebuffer[ce]);$.__webglDepthbuffer&&i.deleteRenderbuffer($.__webglDepthbuffer[ce])}else{if(Array.isArray($.__webglFramebuffer))for(let ce=0;ce<$.__webglFramebuffer.length;ce++)i.deleteFramebuffer($.__webglFramebuffer[ce]);else i.deleteFramebuffer($.__webglFramebuffer);if($.__webglDepthbuffer&&i.deleteRenderbuffer($.__webglDepthbuffer),$.__webglMultisampledFramebuffer&&i.deleteFramebuffer($.__webglMultisampledFramebuffer),$.__webglColorRenderbuffer)for(let ce=0;ce<$.__webglColorRenderbuffer.length;ce++)$.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer($.__webglColorRenderbuffer[ce]);$.__webglDepthRenderbuffer&&i.deleteRenderbuffer($.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let ce=0,Se=A.length;ce<Se;ce++){let Ue=n.get(A[ce]);Ue.__webglTexture&&(i.deleteTexture(Ue.__webglTexture),o.memory.textures--),n.remove(A[ce])}n.remove(A),n.remove(R)}let F=0;function H(){F=0}function D(){let R=F;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),F+=1,R}function U(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function N(R,A){let $=n.get(R);if(R.isVideoTexture&&Te(R),R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){let _e=R.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne($,R,A);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function I(R,A){let $=n.get(R);if(R.version>0&&$.__version!==R.version){ne($,R,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function O(R,A){let $=n.get(R);if(R.version>0&&$.__version!==R.version){ne($,R,A);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function k(R,A){let $=n.get(R);if(R.version>0&&$.__version!==R.version){xe($,R,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}let W={[Qn]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},j={[Wt]:i.NEAREST,[Ia]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[zu]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},ge={[b0]:i.NEVER,[R0]:i.ALWAYS,[S0]:i.LESS,[np]:i.LEQUAL,[T0]:i.EQUAL,[E0]:i.GEQUAL,[A0]:i.GREATER,[w0]:i.NOTEQUAL};function X(R,A,$){if($?(i.texParameteri(R,i.TEXTURE_WRAP_S,W[A.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,W[A.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,W[A.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,j[A.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,j[A.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==fn||A.wrapT!==fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,w(A.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,w(A.minFilter)),A.minFilter!==Wt&&A.minFilter!==Qt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ge[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let _e=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===Wt||A.minFilter!==fo&&A.minFilter!==ci||A.type===Ri&&e.has("OES_texture_float_linear")===!1||a===!1&&A.type===Mo&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(i.texParameterf(R,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function G(R,A){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",C));let _e=A.source,ce=d.get(_e);ce===void 0&&(ce={},d.set(_e,ce));let Se=U(A);if(Se!==R.__cacheKey){ce[Se]===void 0&&(ce[Se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ce[Se].usedTimes++;let Ue=ce[R.__cacheKey];Ue!==void 0&&(ce[R.__cacheKey].usedTimes--,Ue.usedTimes===0&&M(A)),R.__cacheKey=Se,R.__webglTexture=ce[Se].texture}return $}function ne(R,A,$){let _e=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_e=i.TEXTURE_3D);let ce=G(R,A),Se=A.source;t.bindTexture(_e,R.__webglTexture,i.TEXTURE0+$);let Ue=n.get(Se);if(Se.version!==Ue.__version||ce===!0){t.activeTexture(i.TEXTURE0+$);let Ce=dt.getPrimaries(dt.workingColorSpace),Ne=A.colorSpace===Fn?null:dt.getPrimaries(A.colorSpace),Be=A.colorSpace===Fn||Ce===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let je=p(A)&&m(A.image)===!1,be=x(A.image,je,!1,r.maxTextureSize);be=ye(A,be);let $e=m(be)||a,qe=s.convert(A.format,A.colorSpace),Ze=s.convert(A.type),ke=b(A.internalFormat,qe,Ze,A.colorSpace,A.isVideoTexture);X(_e,A,$e);let Oe,P=A.mipmaps,q=a&&A.isVideoTexture!==!0&&ke!==$d,Y=Ue.__version===void 0||ce===!0,Z=T(A,be,$e);if(A.isDepthTexture)ke=i.DEPTH_COMPONENT,a?A.type===Ri?ke=i.DEPTH_COMPONENT32F:A.type===qi?ke=i.DEPTH_COMPONENT24:A.type===Tr?ke=i.DEPTH24_STENCIL8:ke=i.DEPTH_COMPONENT16:A.type===Ri&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Ar&&ke===i.DEPTH_COMPONENT&&A.type!==ku&&A.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=qi,Ze=s.convert(A.type)),A.format===bs&&ke===i.DEPTH_COMPONENT&&(ke=i.DEPTH_STENCIL,A.type!==Tr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Tr,Ze=s.convert(A.type))),Y&&(q?t.texStorage2D(i.TEXTURE_2D,1,ke,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,ke,be.width,be.height,0,qe,Ze,null));else if(A.isDataTexture)if(P.length>0&&$e){q&&Y&&t.texStorage2D(i.TEXTURE_2D,Z,ke,P[0].width,P[0].height);for(let B=0,E=P.length;B<E;B++)Oe=P[B],q?t.texSubImage2D(i.TEXTURE_2D,B,0,0,Oe.width,Oe.height,qe,Ze,Oe.data):t.texImage2D(i.TEXTURE_2D,B,ke,Oe.width,Oe.height,0,qe,Ze,Oe.data);A.generateMipmaps=!1}else q?(Y&&t.texStorage2D(i.TEXTURE_2D,Z,ke,be.width,be.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,be.width,be.height,qe,Ze,be.data)):t.texImage2D(i.TEXTURE_2D,0,ke,be.width,be.height,0,qe,Ze,be.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){q&&Y&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,ke,P[0].width,P[0].height,be.depth);for(let B=0,E=P.length;B<E;B++)Oe=P[B],A.format!==xn?qe!==null?q?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,Oe.width,Oe.height,be.depth,qe,Oe.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,B,ke,Oe.width,Oe.height,be.depth,0,Oe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?t.texSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,Oe.width,Oe.height,be.depth,qe,Ze,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,B,ke,Oe.width,Oe.height,be.depth,0,qe,Ze,Oe.data)}else{q&&Y&&t.texStorage2D(i.TEXTURE_2D,Z,ke,P[0].width,P[0].height);for(let B=0,E=P.length;B<E;B++)Oe=P[B],A.format!==xn?qe!==null?q?t.compressedTexSubImage2D(i.TEXTURE_2D,B,0,0,Oe.width,Oe.height,qe,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,B,ke,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?t.texSubImage2D(i.TEXTURE_2D,B,0,0,Oe.width,Oe.height,qe,Ze,Oe.data):t.texImage2D(i.TEXTURE_2D,B,ke,Oe.width,Oe.height,0,qe,Ze,Oe.data)}else if(A.isDataArrayTexture)q?(Y&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,ke,be.width,be.height,be.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,qe,Ze,be.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,be.width,be.height,be.depth,0,qe,Ze,be.data);else if(A.isData3DTexture)q?(Y&&t.texStorage3D(i.TEXTURE_3D,Z,ke,be.width,be.height,be.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,qe,Ze,be.data)):t.texImage3D(i.TEXTURE_3D,0,ke,be.width,be.height,be.depth,0,qe,Ze,be.data);else if(A.isFramebufferTexture){if(Y)if(q)t.texStorage2D(i.TEXTURE_2D,Z,ke,be.width,be.height);else{let B=be.width,E=be.height;for(let ee=0;ee<Z;ee++)t.texImage2D(i.TEXTURE_2D,ee,ke,B,E,0,qe,Ze,null),B>>=1,E>>=1}}else if(P.length>0&&$e){q&&Y&&t.texStorage2D(i.TEXTURE_2D,Z,ke,P[0].width,P[0].height);for(let B=0,E=P.length;B<E;B++)Oe=P[B],q?t.texSubImage2D(i.TEXTURE_2D,B,0,0,qe,Ze,Oe):t.texImage2D(i.TEXTURE_2D,B,ke,qe,Ze,Oe);A.generateMipmaps=!1}else q?(Y&&t.texStorage2D(i.TEXTURE_2D,Z,ke,be.width,be.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,qe,Ze,be)):t.texImage2D(i.TEXTURE_2D,0,ke,qe,Ze,be);y(A,$e)&&v(_e),Ue.__version=Se.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function xe(R,A,$){if(A.image.length!==6)return;let _e=G(R,A),ce=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let Se=n.get(ce);if(ce.version!==Se.__version||_e===!0){t.activeTexture(i.TEXTURE0+$);let Ue=dt.getPrimaries(dt.workingColorSpace),Ce=A.colorSpace===Fn?null:dt.getPrimaries(A.colorSpace),Ne=A.colorSpace===Fn||Ue===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Be=A.isCompressedTexture||A.image[0].isCompressedTexture,je=A.image[0]&&A.image[0].isDataTexture,be=[];for(let B=0;B<6;B++)!Be&&!je?be[B]=x(A.image[B],!1,!0,r.maxCubemapSize):be[B]=je?A.image[B].image:A.image[B],be[B]=ye(A,be[B]);let $e=be[0],qe=m($e)||a,Ze=s.convert(A.format,A.colorSpace),ke=s.convert(A.type),Oe=b(A.internalFormat,Ze,ke,A.colorSpace),P=a&&A.isVideoTexture!==!0,q=Se.__version===void 0||_e===!0,Y=T(A,$e,qe);X(i.TEXTURE_CUBE_MAP,A,qe);let Z;if(Be){P&&q&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,Oe,$e.width,$e.height);for(let B=0;B<6;B++){Z=be[B].mipmaps;for(let E=0;E<Z.length;E++){let ee=Z[E];A.format!==xn?Ze!==null?P?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,E,0,0,ee.width,ee.height,Ze,ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,E,Oe,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,E,0,0,ee.width,ee.height,Ze,ke,ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,E,Oe,ee.width,ee.height,0,Ze,ke,ee.data)}}}else{Z=A.mipmaps,P&&q&&(Z.length>0&&Y++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,Oe,be[0].width,be[0].height));for(let B=0;B<6;B++)if(je){P?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,be[B].width,be[B].height,Ze,ke,be[B].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Oe,be[B].width,be[B].height,0,Ze,ke,be[B].data);for(let E=0;E<Z.length;E++){let oe=Z[E].image[B].image;P?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,E+1,0,0,oe.width,oe.height,Ze,ke,oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,E+1,Oe,oe.width,oe.height,0,Ze,ke,oe.data)}}else{P?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Ze,ke,be[B]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Oe,Ze,ke,be[B]);for(let E=0;E<Z.length;E++){let ee=Z[E];P?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,E+1,0,0,Ze,ke,ee.image[B]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,E+1,Oe,Ze,ke,ee.image[B])}}}y(A,qe)&&v(i.TEXTURE_CUBE_MAP),Se.__version=ce.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function re(R,A,$,_e,ce,Se){let Ue=s.convert($.format,$.colorSpace),Ce=s.convert($.type),Ne=b($.internalFormat,Ue,Ce,$.colorSpace);if(!n.get(A).__hasExternalTextures){let je=Math.max(1,A.width>>Se),be=Math.max(1,A.height>>Se);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Se,Ne,je,be,A.depth,0,Ue,Ce,null):t.texImage2D(ce,Se,Ne,je,be,0,Ue,Ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ie(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ce,n.get($).__webglTexture,0,K(A)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,ce,n.get($).__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(R,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),A.depthBuffer&&!A.stencilBuffer){let _e=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if($||ie(A)){let ce=A.depthTexture;ce&&ce.isDepthTexture&&(ce.type===Ri?_e=i.DEPTH_COMPONENT32F:ce.type===qi&&(_e=i.DEPTH_COMPONENT24));let Se=K(A);ie(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,_e,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,_e,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,_e,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(A.depthBuffer&&A.stencilBuffer){let _e=K(A);$&&ie(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,i.DEPTH24_STENCIL8,A.width,A.height):ie(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let _e=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ce=0;ce<_e.length;ce++){let Se=_e[ce],Ue=s.convert(Se.format,Se.colorSpace),Ce=s.convert(Se.type),Ne=b(Se.internalFormat,Ue,Ce,Se.colorSpace),Be=K(A);$&&ie(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ne,A.width,A.height):ie(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),N(A.depthTexture,0);let _e=n.get(A.depthTexture).__webglTexture,ce=K(A);if(A.depthTexture.format===Ar)ie(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0);else if(A.depthTexture.format===bs)ie(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Ae(R){let A=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");pe(A.__webglFramebuffer,R)}else if($){A.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[_e]),A.__webglDepthbuffer[_e]=i.createRenderbuffer(),me(A.__webglDepthbuffer[_e],R,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),me(A.__webglDepthbuffer,R,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(R,A,$){let _e=n.get(R);A!==void 0&&re(_e.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ae(R)}function Q(R){let A=R.texture,$=n.get(R),_e=n.get(A);R.addEventListener("dispose",S),R.isWebGLMultipleRenderTargets!==!0&&(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=A.version,o.memory.textures++);let ce=R.isWebGLCubeRenderTarget===!0,Se=R.isWebGLMultipleRenderTargets===!0,Ue=m(R)||a;if(ce){$.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(a&&A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[Ce]=[];for(let Ne=0;Ne<A.mipmaps.length;Ne++)$.__webglFramebuffer[Ce][Ne]=i.createFramebuffer()}else $.__webglFramebuffer[Ce]=i.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ce=0;Ce<A.mipmaps.length;Ce++)$.__webglFramebuffer[Ce]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Se)if(r.drawBuffers){let Ce=R.texture;for(let Ne=0,Be=Ce.length;Ne<Be;Ne++){let je=n.get(Ce[Ne]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&ie(R)===!1){let Ce=Se?A:[A];$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ne=0;Ne<Ce.length;Ne++){let Be=Ce[Ne];$.__webglColorRenderbuffer[Ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Ne]);let je=s.convert(Be.format,Be.colorSpace),be=s.convert(Be.type),$e=b(Be.internalFormat,je,be,Be.colorSpace,R.isXRRenderTarget===!0),qe=K(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,$e,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,$.__webglColorRenderbuffer[Ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),me($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),X(i.TEXTURE_CUBE_MAP,A,Ue);for(let Ce=0;Ce<6;Ce++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let Ne=0;Ne<A.mipmaps.length;Ne++)re($.__webglFramebuffer[Ce][Ne],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ne);else re($.__webglFramebuffer[Ce],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);y(A,Ue)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){let Ce=R.texture;for(let Ne=0,Be=Ce.length;Ne<Be;Ne++){let je=Ce[Ne],be=n.get(je);t.bindTexture(i.TEXTURE_2D,be.__webglTexture),X(i.TEXTURE_2D,je,Ue),re($.__webglFramebuffer,R,je,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,0),y(je,Ue)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let Ce=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?Ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ce,_e.__webglTexture),X(Ce,A,Ue),a&&A.mipmaps&&A.mipmaps.length>0)for(let Ne=0;Ne<A.mipmaps.length;Ne++)re($.__webglFramebuffer[Ne],R,A,i.COLOR_ATTACHMENT0,Ce,Ne);else re($.__webglFramebuffer,R,A,i.COLOR_ATTACHMENT0,Ce,0);y(A,Ue)&&v(Ce),t.unbindTexture()}R.depthBuffer&&Ae(R)}function Me(R){let A=m(R)||a,$=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let _e=0,ce=$.length;_e<ce;_e++){let Se=$[_e];if(y(Se,A)){let Ue=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ce=n.get(Se).__webglTexture;t.bindTexture(Ue,Ce),v(Ue),t.unbindTexture()}}}function fe(R){if(a&&R.samples>0&&ie(R)===!1){let A=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],$=R.width,_e=R.height,ce=i.COLOR_BUFFER_BIT,Se=[],Ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),Ne=R.isWebGLMultipleRenderTargets===!0;if(Ne)for(let Be=0;Be<A.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Be=0;Be<A.length;Be++){Se.push(i.COLOR_ATTACHMENT0+Be),R.depthBuffer&&Se.push(Ue);let je=Ce.__ignoreDepthValues!==void 0?Ce.__ignoreDepthValues:!1;if(je===!1&&(R.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),Ne&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Be]),je===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ue]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ue])),Ne){let be=n.get(A[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,$,_e,0,0,$,_e,ce,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ne)for(let Be=0;Be<A.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Be]);let je=n.get(A[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}}function K(R){return Math.min(r.maxSamples,R.samples)}function ie(R){let A=n.get(R);return a&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Te(R){let A=o.render.frame;u.get(R)!==A&&(u.set(R,A),R.update())}function ye(R,A){let $=R.colorSpace,_e=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===eu||$!==qt&&$!==Fn&&(dt.getTransfer($)===Et?a===!1?e.has("EXT_sRGB")===!0&&_e===xn?(R.format=eu,R.minFilter=Qt,R.generateMipmaps=!1):A=za.sRGBToLinear(A):(_e!==xn||ce!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}this.allocateTextureUnit=D,this.resetTextureUnits=H,this.setTexture2D=N,this.setTexture2DArray=I,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=Ve,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ie}function Lv(i,e,t){let n=t.isWebGL2;function r(s,o=Fn){let a,l=dt.getTransfer(o);if(s===Ji)return i.UNSIGNED_BYTE;if(s===Yd)return i.UNSIGNED_SHORT_4_4_4_4;if(s===jd)return i.UNSIGNED_SHORT_5_5_5_1;if(s===a0)return i.BYTE;if(s===l0)return i.SHORT;if(s===ku)return i.UNSIGNED_SHORT;if(s===qd)return i.INT;if(s===qi)return i.UNSIGNED_INT;if(s===Ri)return i.FLOAT;if(s===Mo)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===c0)return i.ALPHA;if(s===xn)return i.RGBA;if(s===u0)return i.LUMINANCE;if(s===h0)return i.LUMINANCE_ALPHA;if(s===Ar)return i.DEPTH_COMPONENT;if(s===bs)return i.DEPTH_STENCIL;if(s===eu)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===f0)return i.RED;if(s===Zd)return i.RED_INTEGER;if(s===d0)return i.RG;if(s===Jd)return i.RG_INTEGER;if(s===Kd)return i.RGBA_INTEGER;if(s===fc||s===dc||s===pc||s===mc)if(l===Et)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===fc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===dc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===pc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===fc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===dc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===pc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===mc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===cf||s===uf||s===hf||s===ff)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===cf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===uf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===hf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===ff)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===$d)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===df||s===pf)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===df)return l===Et?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===pf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===mf||s===gf||s===xf||s===_f||s===vf||s===yf||s===Mf||s===bf||s===Sf||s===Tf||s===Af||s===wf||s===Ef||s===Rf)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===mf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===gf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===xf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===_f)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===vf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===yf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Mf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===bf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Sf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Tf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Af)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===wf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ef)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Rf)return l===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===gc||s===Cf||s===Pf)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===gc)return l===Et?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Cf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Pf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===p0||s===Lf||s===If||s===Df)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===gc)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Lf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===If)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Df)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Tr?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}var pu=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},mt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iv={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mu=class extends Pi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=t.getContextAttributes(),m=null,p=null,y=[],v=[],b=new De,T=null,w=new zt;w.layers.enable(1),w.viewport=new bt;let C=new zt;C.layers.enable(2),C.viewport=new bt;let S=[w,C],_=new pu;_.layers.enable(1),_.layers.enable(2);let M=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let G=y[X];return G===void 0&&(G=new xo,y[X]=G),G.getTargetRaySpace()},this.getControllerGrip=function(X){let G=y[X];return G===void 0&&(G=new xo,y[X]=G),G.getGripSpace()},this.getHand=function(X){let G=y[X];return G===void 0&&(G=new xo,y[X]=G),G.getHandSpace()};function F(X){let G=v.indexOf(X.inputSource);if(G===-1)return;let ne=y[G];ne!==void 0&&(ne.update(X.inputSource,X.frame,c||o),ne.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",D);for(let X=0;X<y.length;X++){let G=v[X];G!==null&&(v[X]=null,y[X].disconnect(G))}M=null,z=null,e.setRenderTarget(m),f=null,d=null,h=null,r=null,p=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",H),r.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let G={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,G),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new ei(f.framebufferWidth,f.framebufferHeight,{format:xn,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let G=null,ne=null,xe=null;x.depth&&(xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=x.stencil?bs:Ar,ne=x.stencil?Tr:qi);let re={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new ei(d.textureWidth,d.textureHeight,{format:xn,type:Ji,depthTexture:new Ya(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let me=e.properties.get(p);me.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function D(X){for(let G=0;G<X.removed.length;G++){let ne=X.removed[G],xe=v.indexOf(ne);xe>=0&&(v[xe]=null,y[xe].disconnect(ne))}for(let G=0;G<X.added.length;G++){let ne=X.added[G],xe=v.indexOf(ne);if(xe===-1){for(let me=0;me<y.length;me++)if(me>=v.length){v.push(ne),xe=me;break}else if(v[me]===null){v[me]=ne,xe=me;break}if(xe===-1)break}let re=y[xe];re&&re.connect(ne)}}let U=new V,N=new V;function I(X,G,ne){U.setFromMatrixPosition(G.matrixWorld),N.setFromMatrixPosition(ne.matrixWorld);let xe=U.distanceTo(N),re=G.projectionMatrix.elements,me=ne.projectionMatrix.elements,pe=re[14]/(re[10]-1),Ae=re[14]/(re[10]+1),Ve=(re[9]+1)/re[5],Q=(re[9]-1)/re[5],Me=(re[8]-1)/re[0],fe=(me[8]+1)/me[0],K=pe*Me,ie=pe*fe,Te=xe/(-Me+fe),ye=Te*-Me;G.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ye),X.translateZ(Te),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let R=pe+Te,A=Ae+Te,$=K-ye,_e=ie+(xe-ye),ce=Ve*Ae/A*R,Se=Q*Ae/A*R;X.projectionMatrix.makePerspective($,_e,ce,Se,R,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function O(X,G){G===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(G.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;_.near=C.near=w.near=X.near,_.far=C.far=w.far=X.far,(M!==_.near||z!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,z=_.far);let G=X.parent,ne=_.cameras;O(_,G);for(let xe=0;xe<ne.length;xe++)O(ne[xe],G);ne.length===2?I(_,w,C):_.projectionMatrix.copy(w.projectionMatrix),k(X,_,G)};function k(X,G,ne){ne===null?X.matrix.copy(G.matrixWorld):(X.matrix.copy(ne.matrixWorld),X.matrix.invert(),X.matrix.multiply(G.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(G.projectionMatrix),X.projectionMatrixInverse.copy(G.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ts*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)};let W=null;function j(X,G){if(u=G.getViewerPose(c||o),g=G,u!==null){let ne=u.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let xe=!1;ne.length!==_.cameras.length&&(_.cameras.length=0,xe=!0);for(let re=0;re<ne.length;re++){let me=ne[re],pe=null;if(f!==null)pe=f.getViewport(me);else{let Ve=h.getViewSubImage(d,me);pe=Ve.viewport,re===0&&(e.setRenderTargetTextures(p,Ve.colorTexture,d.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(p))}let Ae=S[re];Ae===void 0&&(Ae=new zt,Ae.layers.enable(re),Ae.viewport=new bt,S[re]=Ae),Ae.matrix.fromArray(me.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(me.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(pe.x,pe.y,pe.width,pe.height),re===0&&(_.matrix.copy(Ae.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),xe===!0&&_.cameras.push(Ae)}}for(let ne=0;ne<y.length;ne++){let xe=v[ne],re=y[ne];xe!==null&&re!==void 0&&re.update(xe,G,c||o)}W&&W(X,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let ge=new ap;ge.setAnimationLoop(j),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}};function Dv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,op(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Nv(i,e,t,n){let r={},s={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){let b=v.program;n.uniformBlockBinding(y,b)}function c(y,v){let b=r[y.id];b===void 0&&(g(y),b=u(y),r[y.id]=b,y.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(y,T);let w=e.render.frame;s[y.id]!==w&&(d(y),s[y.id]=w)}function u(y){let v=h();y.__bindingPointIndex=v;let b=i.createBuffer(),T=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=r[y.id],b=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,C=b.length;w<C;w++){let S=Array.isArray(b[w])?b[w]:[b[w]];for(let _=0,M=S.length;_<M;_++){let z=S[_];if(f(z,w,_,T)===!0){let F=z.__offset,H=Array.isArray(z.value)?z.value:[z.value],D=0;for(let U=0;U<H.length;U++){let N=H[U],I=x(N);typeof N=="number"||typeof N=="boolean"?(z.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,F+D,z.__data)):N.isMatrix3?(z.__data[0]=N.elements[0],z.__data[1]=N.elements[1],z.__data[2]=N.elements[2],z.__data[3]=0,z.__data[4]=N.elements[3],z.__data[5]=N.elements[4],z.__data[6]=N.elements[5],z.__data[7]=0,z.__data[8]=N.elements[6],z.__data[9]=N.elements[7],z.__data[10]=N.elements[8],z.__data[11]=0):(N.toArray(z.__data,D),D+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,v,b,T){let w=y.value,C=v+"_"+b;if(T[C]===void 0)return typeof w=="number"||typeof w=="boolean"?T[C]=w:T[C]=w.clone(),!0;{let S=T[C];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return T[C]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function g(y){let v=y.uniforms,b=0,T=16;for(let C=0,S=v.length;C<S;C++){let _=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,z=_.length;M<z;M++){let F=_[M],H=Array.isArray(F.value)?F.value:[F.value];for(let D=0,U=H.length;D<U;D++){let N=H[D],I=x(N),O=b%T;O!==0&&T-O<I.boundary&&(b+=T-O),F.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=I.storage}}}let w=b%T;return w>0&&(b+=T-w),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Ao=class{constructor(e={}){let{canvas:t=G0(),context:n=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this._useLegacyLights=!1,this.toneMapping=Zi,this.toneMappingExposure=1;let v=this,b=!1,T=0,w=0,C=null,S=-1,_=null,M=new bt,z=new bt,F=null,H=new Xe(0),D=0,U=t.width,N=t.height,I=1,O=null,k=null,W=new bt(0,0,U,N),j=new bt(0,0,U,N),ge=!1,X=new To,G=!1,ne=!1,xe=null,re=new Ye,me=new De,pe=new V,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ve(){return C===null?I:1}let Q=n;function Me(L,te){for(let ae=0;ae<L.length;ae++){let ue=L[ae],le=t.getContext(ue,te);if(le!==null)return le}return null}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",B,!1),t.addEventListener("webglcontextrestored",E,!1),t.addEventListener("webglcontextcreationerror",ee,!1),Q===null){let te=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&te.shift(),Q=Me(te,L),Q===null)throw Me(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Q.getShaderPrecisionFormat===void 0&&(Q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let fe,K,ie,Te,ye,R,A,$,_e,ce,Se,Ue,Ce,Ne,Be,je,be,$e,qe,Ze,ke,Oe,P,q;function Y(){fe=new Qx(Q),K=new Yx(Q,fe,e),fe.init(K),Oe=new Lv(Q,fe,K),ie=new Cv(Q,fe,K),Te=new n_(Q),ye=new xv,R=new Pv(Q,fe,ie,ye,K,Oe,Te),A=new Zx(v),$=new $x(v),_e=new ug(Q,K),P=new Xx(Q,fe,_e,K),ce=new e_(Q,_e,Te,P),Se=new o_(Q,ce,_e,Te),qe=new s_(Q,K,R),je=new jx(ye),Ue=new gv(v,A,$,fe,K,P,je),Ce=new Dv(v,ye),Ne=new vv,Be=new Av(fe,K),$e=new Wx(v,A,$,ie,Se,d,l),be=new Rv(v,Se,K),q=new Nv(Q,Te,K,ie),Ze=new qx(Q,fe,Te,K),ke=new t_(Q,fe,Te,K),Te.programs=Ue.programs,v.capabilities=K,v.extensions=fe,v.properties=ye,v.renderLists=Ne,v.shadowMap=be,v.state=ie,v.info=Te}Y();let Z=new mu(v,Q);this.xr=Z,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let L=fe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=fe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(L){L!==void 0&&(I=L,this.setSize(U,N,!1))},this.getSize=function(L){return L.set(U,N)},this.setSize=function(L,te,ae=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=L,N=te,t.width=Math.floor(L*I),t.height=Math.floor(te*I),ae===!0&&(t.style.width=L+"px",t.style.height=te+"px"),this.setViewport(0,0,L,te)},this.getDrawingBufferSize=function(L){return L.set(U*I,N*I).floor()},this.setDrawingBufferSize=function(L,te,ae){U=L,N=te,I=ae,t.width=Math.floor(L*ae),t.height=Math.floor(te*ae),this.setViewport(0,0,L,te)},this.getCurrentViewport=function(L){return L.copy(M)},this.getViewport=function(L){return L.copy(W)},this.setViewport=function(L,te,ae,ue){L.isVector4?W.set(L.x,L.y,L.z,L.w):W.set(L,te,ae,ue),ie.viewport(M.copy(W).multiplyScalar(I).floor())},this.getScissor=function(L){return L.copy(j)},this.setScissor=function(L,te,ae,ue){L.isVector4?j.set(L.x,L.y,L.z,L.w):j.set(L,te,ae,ue),ie.scissor(z.copy(j).multiplyScalar(I).floor())},this.getScissorTest=function(){return ge},this.setScissorTest=function(L){ie.setScissorTest(ge=L)},this.setOpaqueSort=function(L){O=L},this.setTransparentSort=function(L){k=L},this.getClearColor=function(L){return L.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(L=!0,te=!0,ae=!0){let ue=0;if(L){let le=!1;if(C!==null){let Fe=C.texture.format;le=Fe===Kd||Fe===Jd||Fe===Zd}if(le){let Fe=C.texture.type,Ge=Fe===Ji||Fe===qi||Fe===ku||Fe===Tr||Fe===Yd||Fe===jd,Je=$e.getClearColor(),Qe=$e.getClearAlpha(),st=Je.r,et=Je.g,tt=Je.b;Ge?(f[0]=st,f[1]=et,f[2]=tt,f[3]=Qe,Q.clearBufferuiv(Q.COLOR,0,f)):(g[0]=st,g[1]=et,g[2]=tt,g[3]=Qe,Q.clearBufferiv(Q.COLOR,0,g))}else ue|=Q.COLOR_BUFFER_BIT}te&&(ue|=Q.DEPTH_BUFFER_BIT),ae&&(ue|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",B,!1),t.removeEventListener("webglcontextrestored",E,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Ne.dispose(),Be.dispose(),ye.dispose(),A.dispose(),$.dispose(),Se.dispose(),P.dispose(),q.dispose(),Ue.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ie),Z.removeEventListener("sessionend",Ee),xe&&(xe.dispose(),xe=null),He.stop()};function B(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function E(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let L=Te.autoReset,te=be.enabled,ae=be.autoUpdate,ue=be.needsUpdate,le=be.type;Y(),Te.autoReset=L,be.enabled=te,be.autoUpdate=ae,be.needsUpdate=ue,be.type=le}function ee(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function oe(L){let te=L.target;te.removeEventListener("dispose",oe),se(te)}function se(L){ve(L),ye.remove(L)}function ve(L){let te=ye.get(L).programs;te!==void 0&&(te.forEach(function(ae){Ue.releaseProgram(ae)}),L.isShaderMaterial&&Ue.releaseShaderCache(L))}this.renderBufferDirect=function(L,te,ae,ue,le,Fe){te===null&&(te=Ae);let Ge=le.isMesh&&le.matrixWorld.determinant()<0,Je=vi(L,te,ae,ue,le);ie.setMaterial(ue,Ge);let Qe=ae.index,st=1;if(ue.wireframe===!0){if(Qe=ce.getWireframeAttribute(ae),Qe===void 0)return;st=2}let et=ae.drawRange,tt=ae.attributes.position,Bt=et.start*st,An=(et.start+et.count)*st;Fe!==null&&(Bt=Math.max(Bt,Fe.start*st),An=Math.min(An,(Fe.start+Fe.count)*st)),Qe!==null?(Bt=Math.max(Bt,0),An=Math.min(An,Qe.count)):tt!=null&&(Bt=Math.max(Bt,0),An=Math.min(An,tt.count));let Jt=An-Bt;if(Jt<0||Jt===1/0)return;P.setup(le,ue,Je,ae,Qe);let yi,Dt=Ze;if(Qe!==null&&(yi=_e.get(Qe),Dt=ke,Dt.setIndex(yi)),le.isMesh)ue.wireframe===!0?(ie.setLineWidth(ue.wireframeLinewidth*Ve()),Dt.setMode(Q.LINES)):Dt.setMode(Q.TRIANGLES);else if(le.isLine){let ot=ue.linewidth;ot===void 0&&(ot=1),ie.setLineWidth(ot*Ve()),le.isLineSegments?Dt.setMode(Q.LINES):le.isLineLoop?Dt.setMode(Q.LINE_LOOP):Dt.setMode(Q.LINE_STRIP)}else le.isPoints?Dt.setMode(Q.POINTS):le.isSprite&&Dt.setMode(Q.TRIANGLES);if(le.isBatchedMesh)Dt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else if(le.isInstancedMesh)Dt.renderInstances(Bt,Jt,le.count);else if(ae.isInstancedBufferGeometry){let ot=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,lc=Math.min(ae.instanceCount,ot);Dt.renderInstances(Bt,Jt,lc)}else Dt.render(Bt,Jt)};function de(L,te,ae){L.transparent===!0&&L.side===kt&&L.forceSinglePass===!1?(L.side=an,L.needsUpdate=!0,Pt(L,te,ae),L.side=li,L.needsUpdate=!0,Pt(L,te,ae),L.side=kt):Pt(L,te,ae)}this.compile=function(L,te,ae=null){ae===null&&(ae=L),m=Be.get(ae),m.init(),y.push(m),ae.traverseVisible(function(le){le.isLight&&le.layers.test(te.layers)&&(m.pushLight(le),le.castShadow&&m.pushShadow(le))}),L!==ae&&L.traverseVisible(function(le){le.isLight&&le.layers.test(te.layers)&&(m.pushLight(le),le.castShadow&&m.pushShadow(le))}),m.setupLights(v._useLegacyLights);let ue=new Set;return L.traverse(function(le){let Fe=le.material;if(Fe)if(Array.isArray(Fe))for(let Ge=0;Ge<Fe.length;Ge++){let Je=Fe[Ge];de(Je,ae,le),ue.add(Je)}else de(Fe,ae,le),ue.add(Fe)}),y.pop(),m=null,ue},this.compileAsync=function(L,te,ae=null){let ue=this.compile(L,te,ae);return new Promise(le=>{function Fe(){if(ue.forEach(function(Ge){ye.get(Ge).currentProgram.isReady()&&ue.delete(Ge)}),ue.size===0){le(L);return}setTimeout(Fe,10)}fe.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let he=null;function Pe(L){he&&he(L)}function Ie(){He.stop()}function Ee(){He.start()}let He=new ap;He.setAnimationLoop(Pe),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(L){he=L,Z.setAnimationLoop(L),L===null?He.stop():He.start()},Z.addEventListener("sessionstart",Ie),Z.addEventListener("sessionend",Ee),this.render=function(L,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(te),te=Z.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,te,C),m=Be.get(L,y.length),m.init(),y.push(m),re.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),X.setFromProjectionMatrix(re),ne=this.localClippingEnabled,G=je.init(this.clippingPlanes,ne),x=Ne.get(L,p.length),x.init(),p.push(x),ze(L,te,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(O,k),this.info.render.frame++,G===!0&&je.beginShadows();let ae=m.state.shadowsArray;if(be.render(ae,L,te),G===!0&&je.endShadows(),this.info.autoReset===!0&&this.info.reset(),$e.render(x,L),m.setupLights(v._useLegacyLights),te.isArrayCamera){let ue=te.cameras;for(let le=0,Fe=ue.length;le<Fe;le++){let Ge=ue[le];pt(x,L,Ge,Ge.viewport)}}else pt(x,L,te);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(v,L,te),P.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function ze(L,te,ae,ue){if(L.visible===!1)return;if(L.layers.test(te.layers)){if(L.isGroup)ae=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(te);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||X.intersectsSprite(L)){ue&&pe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(re);let Ge=Se.update(L),Je=L.material;Je.visible&&x.push(L,Ge,Je,ae,pe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||X.intersectsObject(L))){let Ge=Se.update(L),Je=L.material;if(ue&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),pe.copy(L.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),pe.copy(Ge.boundingSphere.center)),pe.applyMatrix4(L.matrixWorld).applyMatrix4(re)),Array.isArray(Je)){let Qe=Ge.groups;for(let st=0,et=Qe.length;st<et;st++){let tt=Qe[st],Bt=Je[tt.materialIndex];Bt&&Bt.visible&&x.push(L,Ge,Bt,ae,pe.z,tt)}}else Je.visible&&x.push(L,Ge,Je,ae,pe.z,null)}}let Fe=L.children;for(let Ge=0,Je=Fe.length;Ge<Je;Ge++)ze(Fe[Ge],te,ae,ue)}function pt(L,te,ae,ue){let le=L.opaque,Fe=L.transmissive,Ge=L.transparent;m.setupLightsView(ae),G===!0&&je.setGlobalState(v.clippingPlanes,ae),Fe.length>0&&Ft(le,Fe,te,ae),ue&&ie.viewport(M.copy(ue)),le.length>0&&We(le,te,ae),Fe.length>0&&We(Fe,te,ae),Ge.length>0&&We(Ge,te,ae),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Ft(L,te,ae,ue){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;let Fe=K.isWebGL2;xe===null&&(xe=new ei(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")?Mo:Ji,minFilter:ci,samples:Fe?4:0})),v.getDrawingBufferSize(me),Fe?xe.setSize(me.x,me.y):xe.setSize(Ba(me.x),Ba(me.y));let Ge=v.getRenderTarget();v.setRenderTarget(xe),v.getClearColor(H),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();let Je=v.toneMapping;v.toneMapping=Zi,We(L,ae,ue),R.updateMultisampleRenderTarget(xe),R.updateRenderTargetMipmap(xe);let Qe=!1;for(let st=0,et=te.length;st<et;st++){let tt=te[st],Bt=tt.object,An=tt.geometry,Jt=tt.material,yi=tt.group;if(Jt.side===kt&&Bt.layers.test(ue.layers)){let Dt=Jt.side;Jt.side=an,Jt.needsUpdate=!0,yt(Bt,ae,ue,An,Jt,yi),Jt.side=Dt,Jt.needsUpdate=!0,Qe=!0}}Qe===!0&&(R.updateMultisampleRenderTarget(xe),R.updateRenderTargetMipmap(xe)),v.setRenderTarget(Ge),v.setClearColor(H,D),v.toneMapping=Je}function We(L,te,ae){let ue=te.isScene===!0?te.overrideMaterial:null;for(let le=0,Fe=L.length;le<Fe;le++){let Ge=L[le],Je=Ge.object,Qe=Ge.geometry,st=ue===null?Ge.material:ue,et=Ge.group;Je.layers.test(ae.layers)&&yt(Je,te,ae,Qe,st,et)}}function yt(L,te,ae,ue,le,Fe){L.onBeforeRender(v,te,ae,ue,le,Fe),L.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),le.onBeforeRender(v,te,ae,ue,L,Fe),le.transparent===!0&&le.side===kt&&le.forceSinglePass===!1?(le.side=an,le.needsUpdate=!0,v.renderBufferDirect(ae,te,ue,le,L,Fe),le.side=li,le.needsUpdate=!0,v.renderBufferDirect(ae,te,ue,le,L,Fe),le.side=kt):v.renderBufferDirect(ae,te,ue,le,L,Fe),L.onAfterRender(v,te,ae,ue,le,Fe)}function Pt(L,te,ae){te.isScene!==!0&&(te=Ae);let ue=ye.get(L),le=m.state.lights,Fe=m.state.shadowsArray,Ge=le.state.version,Je=Ue.getParameters(L,le.state,Fe,te,ae),Qe=Ue.getProgramCacheKey(Je),st=ue.programs;ue.environment=L.isMeshStandardMaterial?te.environment:null,ue.fog=te.fog,ue.envMap=(L.isMeshStandardMaterial?$:A).get(L.envMap||ue.environment),st===void 0&&(L.addEventListener("dispose",oe),st=new Map,ue.programs=st);let et=st.get(Qe);if(et!==void 0){if(ue.currentProgram===et&&ue.lightsStateVersion===Ge)return St(L,Je),et}else Je.uniforms=Ue.getUniforms(L),L.onBuild(ae,Je,v),L.onBeforeCompile(Je,v),et=Ue.acquireProgram(Je,Qe),st.set(Qe,et),ue.uniforms=Je.uniforms;let tt=ue.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(tt.clippingPlanes=je.uniform),St(L,Je),ue.needsLights=dr(L),ue.lightsStateVersion=Ge,ue.needsLights&&(tt.ambientLightColor.value=le.state.ambient,tt.lightProbe.value=le.state.probe,tt.directionalLights.value=le.state.directional,tt.directionalLightShadows.value=le.state.directionalShadow,tt.spotLights.value=le.state.spot,tt.spotLightShadows.value=le.state.spotShadow,tt.rectAreaLights.value=le.state.rectArea,tt.ltc_1.value=le.state.rectAreaLTC1,tt.ltc_2.value=le.state.rectAreaLTC2,tt.pointLights.value=le.state.point,tt.pointLightShadows.value=le.state.pointShadow,tt.hemisphereLights.value=le.state.hemi,tt.directionalShadowMap.value=le.state.directionalShadowMap,tt.directionalShadowMatrix.value=le.state.directionalShadowMatrix,tt.spotShadowMap.value=le.state.spotShadowMap,tt.spotLightMatrix.value=le.state.spotLightMatrix,tt.spotLightMap.value=le.state.spotLightMap,tt.pointShadowMap.value=le.state.pointShadowMap,tt.pointShadowMatrix.value=le.state.pointShadowMatrix),ue.currentProgram=et,ue.uniformsList=null,et}function Lt(L){if(L.uniformsList===null){let te=L.currentProgram.getUniforms();L.uniformsList=vs.seqWithValue(te.seq,L.uniforms)}return L.uniformsList}function St(L,te){let ae=ye.get(L);ae.outputColorSpace=te.outputColorSpace,ae.batching=te.batching,ae.instancing=te.instancing,ae.instancingColor=te.instancingColor,ae.skinning=te.skinning,ae.morphTargets=te.morphTargets,ae.morphNormals=te.morphNormals,ae.morphColors=te.morphColors,ae.morphTargetsCount=te.morphTargetsCount,ae.numClippingPlanes=te.numClippingPlanes,ae.numIntersection=te.numClipIntersection,ae.vertexAlphas=te.vertexAlphas,ae.vertexTangents=te.vertexTangents,ae.toneMapping=te.toneMapping}function vi(L,te,ae,ue,le){te.isScene!==!0&&(te=Ae),R.resetTextureUnits();let Fe=te.fog,Ge=ue.isMeshStandardMaterial?te.environment:null,Je=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:qt,Qe=(ue.isMeshStandardMaterial?$:A).get(ue.envMap||Ge),st=ue.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,et=!!ae.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),tt=!!ae.morphAttributes.position,Bt=!!ae.morphAttributes.normal,An=!!ae.morphAttributes.color,Jt=Zi;ue.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Jt=v.toneMapping);let yi=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Dt=yi!==void 0?yi.length:0,ot=ye.get(ue),lc=m.state.lights;if(G===!0&&(ne===!0||L!==_)){let Un=L===_&&ue.id===S;je.setState(ue,L,Un)}let Nt=!1;ue.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==lc.state.version||ot.outputColorSpace!==Je||le.isBatchedMesh&&ot.batching===!1||!le.isBatchedMesh&&ot.batching===!0||le.isInstancedMesh&&ot.instancing===!1||!le.isInstancedMesh&&ot.instancing===!0||le.isSkinnedMesh&&ot.skinning===!1||!le.isSkinnedMesh&&ot.skinning===!0||le.isInstancedMesh&&ot.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&ot.instancingColor===!1&&le.instanceColor!==null||ot.envMap!==Qe||ue.fog===!0&&ot.fog!==Fe||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==je.numPlanes||ot.numIntersection!==je.numIntersection)||ot.vertexAlphas!==st||ot.vertexTangents!==et||ot.morphTargets!==tt||ot.morphNormals!==Bt||ot.morphColors!==An||ot.toneMapping!==Jt||K.isWebGL2===!0&&ot.morphTargetsCount!==Dt)&&(Nt=!0):(Nt=!0,ot.__version=ue.version);let pr=ot.currentProgram;Nt===!0&&(pr=Pt(ue,te,le));let ef=!1,to=!1,cc=!1,rn=pr.getUniforms(),mr=ot.uniforms;if(ie.useProgram(pr.program)&&(ef=!0,to=!0,cc=!0),ue.id!==S&&(S=ue.id,to=!0),ef||_!==L){rn.setValue(Q,"projectionMatrix",L.projectionMatrix),rn.setValue(Q,"viewMatrix",L.matrixWorldInverse);let Un=rn.map.cameraPosition;Un!==void 0&&Un.setValue(Q,pe.setFromMatrixPosition(L.matrixWorld)),K.logarithmicDepthBuffer&&rn.setValue(Q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&rn.setValue(Q,"isOrthographic",L.isOrthographicCamera===!0),_!==L&&(_=L,to=!0,cc=!0)}if(le.isSkinnedMesh){rn.setOptional(Q,le,"bindMatrix"),rn.setOptional(Q,le,"bindMatrixInverse");let Un=le.skeleton;Un&&(K.floatVertexTextures?(Un.boneTexture===null&&Un.computeBoneTexture(),rn.setValue(Q,"boneTexture",Un.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}le.isBatchedMesh&&(rn.setOptional(Q,le,"batchingTexture"),rn.setValue(Q,"batchingTexture",le._matricesTexture,R));let uc=ae.morphAttributes;if((uc.position!==void 0||uc.normal!==void 0||uc.color!==void 0&&K.isWebGL2===!0)&&qe.update(le,ae,pr),(to||ot.receiveShadow!==le.receiveShadow)&&(ot.receiveShadow=le.receiveShadow,rn.setValue(Q,"receiveShadow",le.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(mr.envMap.value=Qe,mr.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),to&&(rn.setValue(Q,"toneMappingExposure",v.toneMappingExposure),ot.needsLights&&eo(mr,cc),Fe&&ue.fog===!0&&Ce.refreshFogUniforms(mr,Fe),Ce.refreshMaterialUniforms(mr,ue,I,N,xe),vs.upload(Q,Lt(ot),mr,R)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(vs.upload(Q,Lt(ot),mr,R),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&rn.setValue(Q,"center",le.center),rn.setValue(Q,"modelViewMatrix",le.modelViewMatrix),rn.setValue(Q,"normalMatrix",le.normalMatrix),rn.setValue(Q,"modelMatrix",le.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Un=ue.uniformsGroups;for(let hc=0,wm=Un.length;hc<wm;hc++)if(K.isWebGL2){let tf=Un[hc];q.update(tf,pr),q.bind(tf,pr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return pr}function eo(L,te){L.ambientLightColor.needsUpdate=te,L.lightProbe.needsUpdate=te,L.directionalLights.needsUpdate=te,L.directionalLightShadows.needsUpdate=te,L.pointLights.needsUpdate=te,L.pointLightShadows.needsUpdate=te,L.spotLights.needsUpdate=te,L.spotLightShadows.needsUpdate=te,L.rectAreaLights.needsUpdate=te,L.hemisphereLights.needsUpdate=te}function dr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,te,ae){ye.get(L.texture).__webglTexture=te,ye.get(L.depthTexture).__webglTexture=ae;let ue=ye.get(L);ue.__hasExternalTextures=!0,ue.__hasExternalTextures&&(ue.__autoAllocateDepthBuffer=ae===void 0,ue.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,te){let ae=ye.get(L);ae.__webglFramebuffer=te,ae.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(L,te=0,ae=0){C=L,T=te,w=ae;let ue=!0,le=null,Fe=!1,Ge=!1;if(L){let Qe=ye.get(L);Qe.__useDefaultFramebuffer!==void 0?(ie.bindFramebuffer(Q.FRAMEBUFFER,null),ue=!1):Qe.__webglFramebuffer===void 0?R.setupRenderTarget(L):Qe.__hasExternalTextures&&R.rebindTextures(L,ye.get(L.texture).__webglTexture,ye.get(L.depthTexture).__webglTexture);let st=L.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Ge=!0);let et=ye.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(et[te])?le=et[te][ae]:le=et[te],Fe=!0):K.isWebGL2&&L.samples>0&&R.useMultisampledRTT(L)===!1?le=ye.get(L).__webglMultisampledFramebuffer:Array.isArray(et)?le=et[ae]:le=et,M.copy(L.viewport),z.copy(L.scissor),F=L.scissorTest}else M.copy(W).multiplyScalar(I).floor(),z.copy(j).multiplyScalar(I).floor(),F=ge;if(ie.bindFramebuffer(Q.FRAMEBUFFER,le)&&K.drawBuffers&&ue&&ie.drawBuffers(L,le),ie.viewport(M),ie.scissor(z),ie.setScissorTest(F),Fe){let Qe=ye.get(L.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+te,Qe.__webglTexture,ae)}else if(Ge){let Qe=ye.get(L.texture),st=te||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Qe.__webglTexture,ae||0,st)}S=-1},this.readRenderTargetPixels=function(L,te,ae,ue,le,Fe,Ge){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=ye.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ge!==void 0&&(Je=Je[Ge]),Je){ie.bindFramebuffer(Q.FRAMEBUFFER,Je);try{let Qe=L.texture,st=Qe.format,et=Qe.type;if(st!==xn&&Oe.convert(st)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let tt=et===Mo&&(fe.has("EXT_color_buffer_half_float")||K.isWebGL2&&fe.has("EXT_color_buffer_float"));if(et!==Ji&&Oe.convert(et)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE)&&!(et===Ri&&(K.isWebGL2||fe.has("OES_texture_float")||fe.has("WEBGL_color_buffer_float")))&&!tt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=L.width-ue&&ae>=0&&ae<=L.height-le&&Q.readPixels(te,ae,ue,le,Oe.convert(st),Oe.convert(et),Fe)}finally{let Qe=C!==null?ye.get(C).__webglFramebuffer:null;ie.bindFramebuffer(Q.FRAMEBUFFER,Qe)}}},this.copyFramebufferToTexture=function(L,te,ae=0){let ue=Math.pow(2,-ae),le=Math.floor(te.image.width*ue),Fe=Math.floor(te.image.height*ue);R.setTexture2D(te,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ae,0,0,L.x,L.y,le,Fe),ie.unbindTexture()},this.copyTextureToTexture=function(L,te,ae,ue=0){let le=te.image.width,Fe=te.image.height,Ge=Oe.convert(ae.format),Je=Oe.convert(ae.type);R.setTexture2D(ae,0),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,ae.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,ae.unpackAlignment),te.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ue,L.x,L.y,le,Fe,Ge,Je,te.image.data):te.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ue,L.x,L.y,te.mipmaps[0].width,te.mipmaps[0].height,Ge,te.mipmaps[0].data):Q.texSubImage2D(Q.TEXTURE_2D,ue,L.x,L.y,Ge,Je,te.image),ue===0&&ae.generateMipmaps&&Q.generateMipmap(Q.TEXTURE_2D),ie.unbindTexture()},this.copyTextureToTexture3D=function(L,te,ae,ue,le=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Fe=L.max.x-L.min.x+1,Ge=L.max.y-L.min.y+1,Je=L.max.z-L.min.z+1,Qe=Oe.convert(ue.format),st=Oe.convert(ue.type),et;if(ue.isData3DTexture)R.setTexture3D(ue,0),et=Q.TEXTURE_3D;else if(ue.isDataArrayTexture||ue.isCompressedArrayTexture)R.setTexture2DArray(ue,0),et=Q.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,ue.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,ue.unpackAlignment);let tt=Q.getParameter(Q.UNPACK_ROW_LENGTH),Bt=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),An=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Jt=Q.getParameter(Q.UNPACK_SKIP_ROWS),yi=Q.getParameter(Q.UNPACK_SKIP_IMAGES),Dt=ae.isCompressedTexture?ae.mipmaps[le]:ae.image;Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Dt.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Dt.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,L.min.x),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,L.min.y),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,L.min.z),ae.isDataTexture||ae.isData3DTexture?Q.texSubImage3D(et,le,te.x,te.y,te.z,Fe,Ge,Je,Qe,st,Dt.data):ae.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Q.compressedTexSubImage3D(et,le,te.x,te.y,te.z,Fe,Ge,Je,Qe,Dt.data)):Q.texSubImage3D(et,le,te.x,te.y,te.z,Fe,Ge,Je,Qe,st,Dt),Q.pixelStorei(Q.UNPACK_ROW_LENGTH,tt),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Bt),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,An),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Jt),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,yi),le===0&&ue.generateMipmaps&&Q.generateMipmap(et),ie.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?R.setTextureCube(L,0):L.isData3DTexture?R.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?R.setTexture2DArray(L,0):R.setTexture2D(L,0),ie.unbindTexture()},this.resetState=function(){T=0,w=0,C=null,ie.reset(),P.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Hu?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===Tl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===xt?wr:ep}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===wr?xt:qt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},gu=class extends Ao{};gu.prototype.isWebGL1Renderer=!0;var ja=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Za=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ws=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new V,Pr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ai(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wo=class extends _n{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ls,oo=new V,cs=new V,us=new V,hs=new De,ao=new De,dp=new Ye,Ma=new V,lo=new V,ba=new V,yd=new De,kc=new De,Md=new De,Ja=class extends It{constructor(e=new wo){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ws(t,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new Pr(n,3,0,!1)),ls.setAttribute("uv",new Pr(n,2,3,!1))}this.geometry=ls,this.material=e,this.center=new De(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),dp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-us.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Sa(Ma.set(-.5,-.5,0),us,o,cs,r,s),Sa(lo.set(.5,-.5,0),us,o,cs,r,s),Sa(ba.set(.5,.5,0),us,o,cs,r,s),yd.set(0,0),kc.set(1,0),Md.set(1,1);let a=e.ray.intersectTriangle(Ma,lo,ba,!1,oo);if(a===null&&(Sa(lo.set(-.5,.5,0),us,o,cs,r,s),kc.set(0,1),a=e.ray.intersectTriangle(Ma,ba,lo,!1,oo),a===null))return;let l=e.ray.origin.distanceTo(oo);l<e.near||l>e.far||t.push({distance:l,point:oo.clone(),uv:Sr.getInterpolation(oo,Ma,lo,ba,yd,kc,Md,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Sa(i,e,t,n,r,s){hs.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(ao.x=s*hs.x-r*hs.y,ao.y=r*hs.x+s*hs.y):ao.copy(hs),i.copy(e),i.x+=ao.x,i.y+=ao.y,i.applyMatrix4(dp)}var bd=new V,Sd=new bt,Td=new bt,Uv=new V,Ad=new Ye,Ta=new V,Vc=new Rn,wd=new Ye,Hc=new Cr,Ka=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lf,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingBox.expandByPoint(Ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingSphere.expandByPoint(Ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vc.copy(this.boundingSphere),Vc.applyMatrix4(r),e.ray.intersectsSphere(Vc)!==!1&&(wd.copy(r).invert(),Hc.copy(e.ray).applyMatrix4(wd),!(this.boundingBox!==null&&Hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===o0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Sd.fromBufferAttribute(r.attributes.skinIndex,e),Td.fromBufferAttribute(r.attributes.skinWeight,e),bd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Td.getComponent(s);if(o!==0){let a=Sd.getComponent(s);Ad.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Uv.copy(bd).applyMatrix4(Ad),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Eo=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ro=class extends en{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Wt,u=Wt,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ed=new Ye,Ov=new Ye,$a=class i{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Ov;Ed.multiplyMatrices(a,t[s]),Ed.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ro(t,e,e,xn,Ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Eo),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Lr=class extends Ut{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fs=new Ye,Rd=new Ye,Aa=[],Cd=new Bn,Fv=new Ye,co=new lt,uo=new Rn,Qa=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Fv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),Cd.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(Cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),uo.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),e.ray.intersectsSphere(uo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,fs),Rd.multiplyMatrices(n,fs),co.matrixWorld=Rd,co.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=s,l.object=this,t.push(l)}Aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Co=class extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pd=new V,Ld=new V,Id=new Ye,Gc=new Cr,wa=new Rn,Es=class extends It{constructor(e=new Tt,t=new Co){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Pd.fromBufferAttribute(t,r-1),Ld.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Pd.distanceTo(Ld);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),wa.radius+=s,e.ray.intersectsSphere(wa)===!1)return;Id.copy(r).invert(),Gc.copy(e.ray).applyMatrix4(Id);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new V,u=new V,h=new V,d=new V,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let v=p,b=y-1;v<b;v+=f){let T=g.getX(v),w=g.getX(v+1);if(c.fromBufferAttribute(m,T),u.fromBufferAttribute(m,w),Gc.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(d);S<e.near||S>e.far||t.push({distance:S,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let v=p,b=y-1;v<b;v+=f){if(c.fromBufferAttribute(m,v),u.fromBufferAttribute(m,v+1),Gc.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(d);w<e.near||w>e.far||t.push({distance:w,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},Dd=new V,Nd=new V,el=class extends Es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Dd.fromBufferAttribute(t,r),Nd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Dd.distanceTo(Nd);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},tl=class extends Es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Po=class extends _n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ud=new Ye,xu=new Cr,Ea=new Rn,Ra=new V,nl=class extends It{constructor(e=new Tt,t=new Po){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ea.radius+=s,e.ray.intersectsSphere(Ea)===!1)return;Ud.copy(r).invert(),xu.copy(e.ray).applyMatrix4(Ud);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Ra.fromBufferAttribute(h,m),Od(Ra,m,l,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Ra.fromBufferAttribute(h,g),Od(Ra,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Od(i,e,t,n,r,s,o){let a=xu.distanceSqToPoint(i);if(a<t){let l=new V;xu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Rs=class extends en{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],d=n[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new De:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new V,r=[],s=[],o=[],a=new V,l=new Ye;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Xt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Lo=class extends zn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new De,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_u=class extends Lo{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xu(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Ca=new V,Wc=new Xu,Xc=new Xu,qc=new Xu,Io=class extends zn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Ca.subVectors(r[0],r[1]).add(r[0]),c=Ca);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ca.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Wc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,m),Xc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,m),qc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Xc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),qc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Wc.calc(l),Xc.calc(l),qc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fd(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Bv(i,e){let t=1-i;return t*t*e}function zv(i,e){return 2*(1-i)*i*e}function kv(i,e){return i*i*e}function _o(i,e,t,n){return Bv(i,e)+zv(i,t)+kv(i,n)}function Vv(i,e){let t=1-i;return t*t*t*e}function Hv(i,e){let t=1-i;return 3*t*t*i*e}function Gv(i,e){return 3*(1-i)*i*i*e}function Wv(i,e){return i*i*i*e}function vo(i,e,t,n,r){return Vv(i,e)+Hv(i,t)+Gv(i,n)+Wv(i,r)}var il=class extends zn{constructor(e=new De,t=new De,n=new De,r=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new De){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(vo(e,r.x,s.x,o.x,a.x),vo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vu=class extends zn{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(vo(e,r.x,s.x,o.x,a.x),vo(e,r.y,s.y,o.y,a.y),vo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends zn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends zn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends zn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(_o(e,r.x,s.x,o.x),_o(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends zn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(_o(e,r.x,s.x,o.x),_o(e,r.y,s.y,o.y),_o(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Fd(a,l.x,c.x,u.x,h.x),Fd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new De().fromArray(r))}return this}},Mu=Object.freeze({__proto__:null,ArcCurve:_u,CatmullRomCurve3:Io,CubicBezierCurve:il,CubicBezierCurve3:vu,EllipseCurve:Lo,LineCurve:rl,LineCurve3:yu,QuadraticBezierCurve:sl,QuadraticBezierCurve3:ol,SplineCurve:al}),bu=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Mu[r.type]().fromJSON(r))}return this}},Su=class extends bu{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rl(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new sl(this.currentPoint.clone(),new De(e,t),new De(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new il(this.currentPoint.clone(),new De(e,t),new De(n,r),new De(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new al(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Lo(e,t,n,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Tu=class i extends Tt{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Xt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new V,d=new De,f=new V,g=new V,x=new V,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){let v=n+y*u*r,b=Math.sin(v),T=Math.cos(v);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*b,h.y=e[w].y,h.z=e[w].x*T,o.push(h.x,h.y,h.z),d.x=y/t,d.y=w/(e.length-1),a.push(d.x,d.y);let C=l[3*w+0]*b,S=l[3*w+1],_=l[3*w+0]*T;c.push(C,S,_)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let b=v+y*e.length,T=b,w=b+e.length,C=b+e.length+1,S=b+1;s.push(T,w,S),s.push(C,S,w)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},ll=class i extends Tu{constructor(e=1,t=1,n=4,r=8){let s=new Su;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}};var kn=class i extends Tt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function y(){let b=new V,T=new V,w=0,C=(t-e)/n;for(let S=0;S<=s;S++){let _=[],M=S/s,z=M*(t-e)+e;for(let F=0;F<=r;F++){let H=F/r,D=H*l+a,U=Math.sin(D),N=Math.cos(D);T.x=z*U,T.y=-M*n+m,T.z=z*N,h.push(T.x,T.y,T.z),b.set(U,C,N).normalize(),d.push(b.x,b.y,b.z),f.push(H,1-M),_.push(g++)}x.push(_)}for(let S=0;S<r;S++)for(let _=0;_<s;_++){let M=x[_][S],z=x[_+1][S],F=x[_+1][S+1],H=x[_][S+1];u.push(M,z,H),u.push(z,F,H),w+=6}c.addGroup(p,w,0),p+=w}function v(b){let T=g,w=new De,C=new V,S=0,_=b===!0?e:t,M=b===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let z=g;for(let F=0;F<=r;F++){let D=F/r*l+a,U=Math.cos(D),N=Math.sin(D);C.x=_*N,C.y=m*M,C.z=_*U,h.push(C.x,C.y,C.z),d.push(0,M,0),w.x=U*.5+.5,w.y=N*.5*M+.5,f.push(w.x,w.y),g++}for(let F=0;F<r;F++){let H=T+F,D=z+F;b===!0?u.push(D,D+1,H):u.push(D+1,D,H),S+=3}c.addGroup(p,S,b===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cl=class i extends Tt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new V,b=new V,T=new V;for(let w=0;w<t.length;w+=3)f(t[w+0],v),f(t[w+1],b),f(t[w+2],T),l(v,b,T,y)}function l(y,v,b,T){let w=T+1,C=[];for(let S=0;S<=w;S++){C[S]=[];let _=y.clone().lerp(b,S/w),M=v.clone().lerp(b,S/w),z=w-S;for(let F=0;F<=z;F++)F===0&&S===w?C[S][F]=_:C[S][F]=_.clone().lerp(M,F/z)}for(let S=0;S<w;S++)for(let _=0;_<2*(w-S)-1;_++){let M=Math.floor(_/2);_%2===0?(d(C[S][M+1]),d(C[S+1][M]),d(C[S][M])):(d(C[S][M+1]),d(C[S+1][M+1]),d(C[S+1][M]))}}function c(y){let v=new V;for(let b=0;b<s.length;b+=3)v.x=s[b+0],v.y=s[b+1],v.z=s[b+2],v.normalize().multiplyScalar(y),s[b+0]=v.x,s[b+1]=v.y,s[b+2]=v.z}function u(){let y=new V;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let b=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(b,1-T)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],b=o[y+2],T=o[y+4],w=Math.max(v,b,T),C=Math.min(v,b,T);w>.9&&C<.1&&(v<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,v){let b=y*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function g(){let y=new V,v=new V,b=new V,T=new V,w=new De,C=new De,S=new De;for(let _=0,M=0;_<s.length;_+=9,M+=6){y.set(s[_+0],s[_+1],s[_+2]),v.set(s[_+3],s[_+4],s[_+5]),b.set(s[_+6],s[_+7],s[_+8]),w.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),T.copy(y).add(v).add(b).divideScalar(3);let z=m(T);x(w,M+0,y,z),x(C,M+2,v,z),x(S,M+4,b,z)}}function x(y,v,b,T){T<0&&y.x===1&&(o[v]=y.x-1),b.x===0&&b.z===0&&(o[v]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ul=class i extends cl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hl=class i extends cl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fl=class i extends Tt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/r,f=new V,g=new De;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let p=s+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<r;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,v=y,b=y+n+1,T=y+n+2,w=y+1;a.push(v,b,w),a.push(b,T,w)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Cs=class i extends Tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new V,d=new V,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let w=T/t;h.x=-e*Math.cos(r+w*s)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(r+w*s)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(w+b,1-v),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=u[p][y+1],b=u[p][y],T=u[p+1][y],w=u[p+1][y+1];(p!==0||o>0)&&f.push(v,b,w),(p!==n-1||l<Math.PI)&&f.push(b,T,w)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ir=class i extends Tt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new V,h=new V,d=new V;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){let x=g/r*s,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,y=(r+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var dl=class i extends Tt{constructor(e=new ol(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new De,u=new V,h=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),y(),p()}function m(v){u=e.getPointAt(v/t,u);let b=o.normals[v],T=o.binormals[v];for(let w=0;w<=r;w++){let C=w/r*Math.PI*2,S=Math.sin(C),_=-Math.cos(C);l.x=_*b.x+S*T.x,l.y=_*b.y+S*T.y,l.z=_*b.z+S*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let b=1;b<=r;b++){let T=(r+1)*(v-1)+(b-1),w=(r+1)*v+(b-1),C=(r+1)*v+b,S=(r+1)*(v-1)+b;g.push(T,w,S),g.push(w,C,S)}}function y(){for(let v=0;v<=t;v++)for(let b=0;b<=r;b++)c.x=v/t,c.y=b/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Mu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Rt=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tp,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vn=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Pa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qv(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Bd(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function pp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var Qi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Au=class extends Qi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ds,endingEnd:ds}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ps:s=e,a=2*t-n;break;case Da:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ps:o=e,l=2*n-t;break;case Da:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,b=f*m-f*x;for(let T=0;T!==a;++T)s[T]=p*o[u+T]+y*o[c+T]+v*o[l+T]+b*o[h+T];return s}},pl=class extends Qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},wu=class extends Qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pa(t,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pa(e.times,Array),values:Pa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Au(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case Rr:t=this.InterpolantFactoryMethodLinear;break;case xc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Xv(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Rr;var er=class extends Hn{};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Ss;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Hn{};ml.prototype.ValueTypeName="color";var Li=class extends Hn{};Li.prototype.ValueTypeName="number";var Eu=class extends Qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ht.slerpFlat(s,0,o,c-a,o,c,l);return s}},ui=class extends Hn{InterpolantFactoryMethodLinear(e){return new Eu(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.DefaultInterpolation=Rr;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Hn{};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Ss;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Hn{};Ii.prototype.ValueTypeName="vector";var Ps=class{constructor(e,t=-1,n,r=Vu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=$n(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(jv(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Hn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=qv(l);l=Bd(l,1,u),c=Bd(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Li(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];pp(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let v=d[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}r.push(new Li(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(Ii,f+".position",d,"pos",r),n(ui,f+".quaternion",d,"rot",r),n(Ii,f+".scale",d,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Yv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return ml;case"quaternion":return ui;case"bool":case"boolean":return er;case"string":return tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function jv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yv(i.type);if(i.times===void 0){let t=[],n=[];pp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Yi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ru=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},Zv=new Ru,Di=class{constructor(e){this.manager=e!==void 0?e:Zv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi={},Cu=class extends Error{constructor(e,t){super(e),this.response=t}},Do=class extends Di{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Yi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:n,onError:r});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=wi[e],h=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){y();function y(){h.read().then(({done:v,value:b})=>{if(v)p.close();else{x+=b.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,C=u.length;w<C;w++){let S=u[w];S.onProgress&&S.onProgress(T)}p.enqueue(b),y()}})}}});return new Response(m)}else throw new Cu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Yi.add(e,c);let u=wi[e];delete wi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=wi[e];if(u===void 0)throw this.manager.itemError(e),c;delete wi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Pu=class extends Di{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Yi.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=bo("img");function l(){u(),Yi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Ls=class extends Di{constructor(e){super(e)}load(e,t,n,r){let s=new en,o=new Pu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Is=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},gl=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yc=new Ye,zd=new V,kd=new V,No=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(zd),kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kd),t.updateMatrixWorld(),Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lu=class extends No{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ts*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xl=class extends Is{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vd=new Ye,ho=new V,jc=new V,Iu=class extends No{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ho.setFromMatrixPosition(e.matrixWorld),n.position.copy(ho),jc.copy(n.position),jc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jc),n.updateMatrixWorld(),r.makeTranslation(-ho.x,-ho.y,-ho.z),Vd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vd)}},_l=class extends Is{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Du=class extends No{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Du}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var nr=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var vl=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Yi.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Yi.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Yi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Yi.add(e,l),s.manager.itemStart(e)}};var Nu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){Ht.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let o=this._workIndex*s;Ht.multiplyQuaternionsFlat(e,o,e,t,e,n),Ht.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){let o=1-r;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*r}}},qu="\\[\\]\\.:\\/",Jv=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",Kv="[^"+qu.replace("\\.","")+"]",$v=/((?:WC+[\/:])*)/.source.replace("WC",Yu),Qv=/(WCOD+)?/.source.replace("WCOD",Kv),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),ty=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),ny=new RegExp("^"+$v+Qv+ey+ty+"$"),iy=["material","materials","bones","map"],Uu=class{constructor(e,t,n){let r=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jv,"")}static parseTrackName(e){let t=ny.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);iy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Uu;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ou=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:ds,endingEnd:ds};for(let c=0;c!==o;++c){let u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=g0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case _0:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Vu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,o=n===x0;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===m0){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){let a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=ps,r.endingEnd=ps):(e?r.endingStart=this.zeroSlopeAtStart?ps:ds:r.endingStart=Da,t?r.endingEnd=this.zeroSlopeAtEnd?ps:ds:r.endingEnd=Da)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},ry=new Float32Array(1),yl=class extends Pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let d=r[h],f=d.name,g=u[f];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;g=new Nu(Mt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new pl(new Float32Array(2),new Float32Array(2),1,ry),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,o=typeof e=="string"?Ps.findByName(r,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Vu),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Ou(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?Ps.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Ml=class{constructor(e,t,n=0,r=1/0){this.ray=new Cr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new So,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Fu(e,this,n,t),n.sort(Hd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Fu(e[r],this,n,t);return n.sort(Hd),n}};function Hd(i,e){return i.distance-e.distance}function Fu(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)Fu(r[s],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Dr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Tt,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=mp(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let g=mp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function mp(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.array.length}let o=new e(s),a=0;for(let c=0;c<i.length;++c)o.set(i[c].array,a),a+=i[c].array.length;let l=new Ut(o,t,n);return r!==void 0&&(l.gpuType=r),l}function ju(i,e){if(e===Qd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Uo||e===Sl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Uo)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var wl=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new th(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ph(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=nr.extractUrlBase(e);o=nr.resolveURL(c,this.path)}else o=nr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Do(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===yp){try{o[ut.KHR_BINARY_GLTF]=new mh(e)}catch(h){r&&r(h);return}s=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new bh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case ut.KHR_MATERIALS_UNLIT:o[h]=new Qu;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[h]=new gh(s,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[h]=new xh;break;case ut.KHR_MESH_QUANTIZATION:o[h]=new _h;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function sy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$u=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Xe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],qt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ds(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new _l(u),c.distance=h;break;case"spot":c=new xl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,rr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Qu=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(e,t,n){let r=[];e.color=new Xe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,xt))}return Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},th=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(a,a)}return Promise.all(s)}},nh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},ih=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,xt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},rh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},sh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(a[0],a[1],a[2],qt),Promise.all(s)}},oh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},ah=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(a[0],a[1],a[2],qt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,xt)),Promise.all(s)}},lh=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},ch=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},hh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},fh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},dh=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,r.mode,r.filter),f})})}else return null}},ph=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Gn.TRIANGLES&&c.mode!==Gn.TRIANGLE_STRIP&&c.mode!==Gn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let x=new Ye,m=new V,p=new Ht,y=new V(1,1,1),v=new Qa(g.geometry,g.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&y.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,x.compose(m,p,y));for(let b in l)if(b==="_COLOR_0"){let T=l[b];v.instanceColor=new Lr(T.array,T.itemSize,T.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);It.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},yp="glTF",Oo=12,gp={JSON:1313821514,BIN:5130562},mh=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Oo,s=new DataView(e,Oo),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===gp.JSON){let c=new Uint8Array(e,Oo+o,a);this.content=n.decode(c)}else if(l===gp.BIN){let c=Oo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=yh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=yh[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Us[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},a,c,qt,d)})})}},xh=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_h=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},El=class extends Qi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+h;for(let b=0;b!==a;b++){let T=o[x+b+a],w=o[x+b+l]*u,C=o[g+b+a],S=o[g+b]*u;s[b]=y*T+v*w+m*C+p*S}return s}},oy=new Ht,vh=class extends El{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return oy.fromArray(s).normalize().toArray(s),s}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xp={9728:Wt,9729:Qt,9984:Ia,9985:zu,9986:fo,9987:ci},_p={33071:fn,33648:yo,10497:Qn},Zu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ir={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ay={CUBICSPLINE:void 0,LINEAR:Rr,STEP:Ss},Ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ly(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:li})),i.DefaultMaterial}function Nr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function rr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cy(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function uy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hy(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ku(t.attributes):e=i.indices+":"+Ku(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Ku(i.targets[n]);return e}function Ku(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var dy=new Ye,bh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,s=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||r&&s<98?this.textureLoader=new Ls(this.options.manager):this.textureLoader=new vl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Do(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Nr(s,a,r),rr(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(nr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Zu[r.type],a=Us[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Ut(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Zu[r.type],c=Us[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,v=t.cache.get(y);v||(x=new c(a,p*f,r.count*f/u),v=new ws(x,f/u),t.cache.add(y,v)),m=new Pr(v,l,d%f/u,g)}else a===null?x=new c(r.count*l):x=new c(a,d,r.count*l),m=new Ut(x,l,g);if(r.sparse!==void 0){let p=Zu.SCALAR,y=Us[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,T=new y(o[1],v,r.sparse.count*p),w=new c(o[2],b,r.sparse.count*l);a!==null&&(m=new Ut(m.array.slice(),m.itemSize,m.normalized));for(let C=0,S=T.length;C<S;C++){let _=T[C];if(m.setX(_,w[C*l]),l>=2&&m.setY(_,w[C*l+1]),l>=3&&m.setZ(_,w[C*l+2]),l>=4&&m.setW(_,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return u.magFilter=xp[d.magFilter]||Qt,u.minFilter=xp[d.minFilter]||ci,u.wrapS=_p[d.wrapS]||Qn,u.wrapT=_p[d.wrapT]||Qn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new en(x);m.needsUpdate=!0,d(m)}),t.load(nr.resolveURL(h,s.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),h.userData.mimeType=o.mimeType||fy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Po,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Co,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let h=r[ut.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,xt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=kt);let u=s.alphaMode||Ju.OPAQUE;if(u===Ju.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ju.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new De(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==_t){let h=s.emissiveFactor;a.emissive=new Xe().setRGB(h[0],h[1],h[2],qt)}return s.emissiveTexture!==void 0&&o!==_t&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,xt)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),rr(h,s),t.associations.set(h,{materials:e}),s.extensions&&Nr(r,h,s),h})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return vp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=hy(c),h=r[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=vp(new Tt,c,t),r[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?ly(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,y=c[f];if(m.mode===Gn.TRIANGLES||m.mode===Gn.TRIANGLE_STRIP||m.mode===Gn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Ka(x,y):new lt(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Gn.TRIANGLE_STRIP?p.geometry=ju(p.geometry,Sl):m.mode===Gn.TRIANGLE_FAN&&(p.geometry=ju(p.geometry,Uo));else if(m.mode===Gn.LINES)p=new el(x,y);else if(m.mode===Gn.LINE_STRIP)p=new Es(x,y);else if(m.mode===Gn.LINE_LOOP)p=new tl(x,y);else if(m.mode===Gn.POINTS)p=new nl(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&uy(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),rr(p,s),m.extensions&&Nr(r,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&Nr(r,h[0],s),h[0];let d=new mt;s.extensions&&Nr(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(ip.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new $i(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Ye;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new $a(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let f=r.channels[h],g=r.samplers[f.sampler],x=f.target,m=x.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let y=0,v=d.length;y<v;y++){let b=d[y],T=f[y],w=g[y],C=x[y],S=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let _=n._createAnimationTracks(b,T,w,C,S);if(_)for(let M=0;M<_.length;M++)p.push(_[M])}return new Ps(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,dy)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new Eo:c.length>1?u=new mt:c.length===1?u=c[0]:u=new It,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),rr(u,s),s.extensions&&Nr(n,u,s),s.matrix!==void 0){let h=new Ye;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new mt;n.name&&(s.name=r.createUniqueName(n.name)),rr(s,n),n.extensions&&Nr(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of r.associations)(d instanceof _n||d instanceof en)&&h.set(d,f);return u.traverse(d=>{let f=r.associations.get(d);f!=null&&h.set(d,f)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];ir[s.path]===ir.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ir[s.path]){case ir.weights:c=Li;break;case ir.rotation:c=ui;break;case ir.position:case ir.scale:c=Ii;break;default:n.itemSize===1?c=Li:c=Ii;break}let u=r.interpolation!==void 0?ay[r.interpolation]:Rr,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+ir[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Mh(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof ui?vh:El;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function py(i,e,t){let n=e.attributes,r=new Bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){let u=Mh(Us[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new V,l=new V;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Mh(Us[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new Rn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function vp(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=yh[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return dt.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),rr(i,e),py(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?cy(i,e.targets,t):i})}var hi=[52,96,142],Ui=[[-41,4],[-19.75,4.25],[17,4.5],[39.5,4]],sr=[[38,-35,11,18,14,"hotel"],[39,-2,10,19,9,"salon"],[38,34,11,19,10,"cafe"],[66,-30.5,13,9,10,"florist"],[82,-30.5,14,9,17,"suites"],[73,7,23,7,5.5,"market"],[73,-6,5.4,5.4,2.4,"fountain"],[66,28.5,12,10,8,"bakery"],[82,28.5,13,10,13,"post"],[119,-30.5,27,9.5,7,"gym"],[111,-1.5,13,19,22,"bank"],[128,-1.5,12,19,10,"auto"],[119,29,28,10,12,"radio"],[153,-30,7,22,15,"east"],[153,-1,7,17,19,"east"],[153,30,7,24,11,"east"]],Cl=[...hi.flatMap(i=>[-25.6,23.1].map(e=>[i-6.2,e,.17,.17,6,"lamp"])),...[-1,1].flatMap(i=>[[73+i*5.87,3.01,9.32,1.08,1.25,"fruit"],[119+i*5.7,-25.1,.56,.56,2.1,"bag"]])],Oi=[36,44,60,86,104,135,148].flatMap(i=>[-13.65,10.96].map(e=>[i,e])),Ah=i=>i<32?"Front de mer":i<96?"Las Flores":"Santa Luz",wh={market:{x:73,z:1.55,name:"March\xE9 Las Flores",short:"March\xE9",icon:"F",task:"Retrouver Rosa au march\xE9",act:"Parler \xE0 Rosa",face:0},gym:{x:119,z:-24.5,name:"Boxe Santa Luz",short:"Boxe",icon:"G",task:"R\xE9cup\xE9rer la cassette",act:"Voir le coach",face:Math.PI},radio:{x:119,z:22.8,name:"Radio Sol 97.7",short:"Radio",icon:"S",task:"Livrer la cassette \xE0 Radio Sol",act:"Sonner au studio",face:0}};function bp(i,e){let t=Math.min(Math.abs(i)-6,Math.abs(e-17)-4.5,Math.abs(e+19.75)-4.25,Math.max(Math.abs(Math.abs(i)-27.18)-2.11,-19.75-e,e-17));return i<44?t:Math.min(t,Math.abs(i-52)-5,Math.abs(i-96)-5,Math.abs(i-142)-5,Math.max(52-i,i-142,Math.min(Math.abs(e+41),Math.abs(e-39.5))-4))}var Eh=[];function Sh(i,e,t,n){Eh.push([{x:i,z:e},{x:t,z:n}])}var Rl=[-27.18,0,27.18,...hi];for(let[i]of Ui){let e=i===-41||i===39.5;for(let t=e?3:0;t<Rl.length-1;t++)Sh(Rl[t],i,Rl[t+1],i);e||Sh(142,i,148,i)}for(let i of Rl){let e=i===0?[-46,-19.75,17,46]:i<32?[-19.75,17]:[-41,-19.75,17,39.5];for(let t=1;t<e.length;t++)Sh(i,e[t-1],i,e[t])}var Th=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function Mp(i){let e,t=1/0;for(let n of Eh){let[r,s]=n,o={x:Math.min(s.x,Math.max(r.x,i.x)),z:Math.min(s.z,Math.max(r.z,i.z))},a=Th(o,i);a<t&&(t=a,e={pair:n,q:o})}return e}function Pl(i,e){if(!e)return[];let t=Mp(i),n=Mp(e===wh.market?{x:i.x<75?52:96,z:1.55}:e);if(t.pair===n.pair)return[t.q,n.q,e];let r=a=>a.x+":"+a.z,s=new Set,o=[{p:t.q,c:0,path:[]}];for(;o.length;){o.sort((u,h)=>h.c-u.c);let{p:a,c:l,path:c}=o.pop();if(!s.has(r(a))){if(s.add(r(a)),c=[...c,a],a===n.q||Th(a,n.q)<.001)return[...c,e];for(let u of Eh)if(!(!(a===t.q&&u===t.pair)&&!u.some(h=>r(h)===r(a))))for(let h of u===n.pair?[n.q]:u)s.has(r(h))||o.push({p:h,c:l+Th(a,h),path:c})}}return[]}var ln={motel:{x:-11.65,z:-1.6,name:"Motel Palmera",short:"Motel",icon:"M",task:"Trouver une chambre",act:"Entrer au motel",price:24},phone:{x:10,z:-10.5,name:"Cabine t\xE9l\xE9phonique",short:"Cabine",icon:"T",task:"Appeler la maison",act:"D\xE9crocher"},vinyl:{x:11.55,z:-34,name:"Disques Mar\xE9a",short:"Disquaire",icon:"D",task:"Chercher du travail",act:"Parler \xE0 In\xE9s"},diner:{x:11.6,z:4.7,name:"Diner Bluebird",short:"Diner",icon:"R",task:"Manger au Bluebird",act:"Lire le menu",price:6},station:{x:-11.6,z:33,name:"Gare routi\xE8re",short:"Gare",icon:"B",task:"Acheter un ticket",act:"Au guichet",price:10},pier:{x:-30,z:17,name:"Quai des P\xE9licans",short:"Quai",icon:"Q",task:"Regarder la baie",act:"Sur le quai"},...wh},or=[[-18.8,34,11.6,23,5.1,"depot"],[-19,-1.7,12,25,9.3,"motel"],[-19,-35.7,12,19,12,"club"],[19,34.1,12,22,10,"cinema"],[18.4,5.1,10.8,12.4,4.7,"diner"],[19,-8.7,12,11,8.4,"bar"],[19,-35.7,12,19,7.4,"shop"]],vn=[[-4.7,38,2.1,10.4,"bus"],[-4.74,24,1.96,4.85,0],[-4.74,7.6,1.96,4.85,2],[-4.74,-11,1.96,4.85,3],[4.74,-2.5,1.96,4.85,1],[4.74,-37.4,1.96,4.85,4],[4.74,31,1.96,4.85,0],[-4.74,-30,1.96,4.85,5],[4.74,42,1.96,4.85,2]],Ln=vn.map(i=>[...i]),Wn=[],ar=[];for(let i of[-1,1]){for(let e of[-44,-32,-14,0,10,26,43])Wn.push([i*6.92,e+.38*i]);for(let e of[-38,-7,7,31])ar.push([i*6.42,e]);for(let e of[-45,-39,-28,-12,-4,6,25,35,44])Wn.push([i*(Math.abs(e)<14?30.9:28.7),e+.5*i])}var Ur=[[-8.3,29],[-8.3,-10.9],[8.3,37],[8.3,-30],[-29.7,5],[-29.7,-8]],Os=[...or,...sr,...Cl,...Oi.map(([i,e])=>[i,e,.56,.56]),...vn,...Wn.map(([i,e])=>[i,e,.56,.56]),...ar.map(([i,e])=>[i,e,.29,.29]),...Ur.map(([i,e])=>[i,e,.68,2.05]),[11.15,-10.52,1,1.1],[12.35,1,1.25,1.55],[12.35,8.5,1.25,1.55],[-11.65,5.6,.4,.4],[-11.65,-.9,.4,.4],[-11.65,-10.9,.4,.4],...Array.from({length:6},(i,e)=>[11.3,-49+e*17,.22,.22])],Dl=[[-1,-1.98,.16,3.05],[-1,2.6,.16,1.96],[-4.75,-1.45,1.95,3.03],[-2.78,-2.42,1.6,1],[-5,1.6,1.25,.76],[2.46,-2.6,6.1,1.25],[2,-.5,2.25,1.25],[5.3,-1.36,1.2,1.2],[-1.72,-1.7,.42,.42]],Rh=[[-2.75,-1.05,"Ouvrir le carnet bleu","Lire"],[-3.88,1.45,"Fermer le sac de sport","Fermer le sac"],[2,.82,"Prendre le caf\xE9 avec maman","S\u2019asseoir"],[4.28,-.48,"D\xE9crocher le t\xE9l\xE9phone rouge","D\xE9crocher"],[5,1.75,"Dire au revoir et partir","Ouvrir la porte"]].map(([i,e,t,n])=>({x:i,z:e,task:t,act:n,icon:"\u2726",name:t})),nt=(i,e,t)=>Math.max(e,Math.min(t,i)),At=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),vt=(i,e,t)=>i+(e-i)*t,In=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t;function Pn(i,e,t=!1,n=t?.25:.31){if(i<(t?-5.55:-31.1)||i>(t?5.55:158)||Math.abs(e)>(t?3.04:48))return!1;for(let r of t?Dl:Os)if(Math.abs(i-r[0])<r[2]*.5+n&&Math.abs(e-r[1])<r[3]*.5+n)return!1;return!0}function Ll(i,e,t){let n=t?.25:.31,r=e.x-i.x,s=e.z-i.z;for(let o of t?Dl:Os){let a=o[0]-i.x,l=o[1]-i.z,c=o[2]*.5+n,u=o[3]*.5+n;if(!r&&Math.abs(a)>=c||!s&&Math.abs(l)>=u)continue;let h=0,d=1;if(r){let f=a/r,g=c/Math.abs(r);h=Math.max(h,f-g),d=Math.min(d,f+g)}if(s){let f=l/s,g=u/Math.abs(s);h=Math.max(h,f-g),d=Math.min(d,f+g)}if(h<d-1e-10)return!1}return!0}function Or(i,e,t=!1){if(!Pn(e.x,e.z,t))return[];if(Ll(i,e,t))return[e];let n=t?.19:.66,r=[{x:i.x,z:i.z,u:0,v:0,c:0,f:0}],s=new Set,o=new Map;for(let a=0;a<5e4&&r.length;a++){let l=0;for(let h=1;h<r.length;h++)r[h].f<r[l].f&&(l=h);let c=r[l];r[l]=r[r.length-1],r.pop();let u=c.u*500+c.v;if(!s.has(u)){if(s.add(u),At(c,e)<n*5&&Ll(c,e,t)){let h=[e];for(;c.prev;)h.push({x:c.x,z:c.z}),c=c.prev;let d=[],f=i;for(;h.length;){let g=0;for(;g<h.length-1&&!Ll(f,h[g],t);)g++;f=h[g],d.push(f),h.length=g}return d}for(let[h,d]of[[1,0],[-1,0],[0,1],[0,-1],[-1,1],[1,1],[-1,-1],[1,-1]]){let f=c.u+h,g=c.v+d,x=i.x+f*n,m=i.z+g*n,p=f*500+g;if(s.has(p)||!Pn(x,m,t)||!Ll(c,{x,z:m},t))continue;let y=c.c+Math.hypot(h,d)*n;y>=(o.get(p)??1/0)||(o.set(p,y),r.push({x,z:m,u:f,v:g,c:y,f:y+Math.hypot(x-e.x,m-e.z)*1.23,prev:c}))}}}return[]}function Fs(i=!1,e=-1){return{version:2,home:i,choice:e,x:i?-3:-9.45,z:i?.5:36.4,angle:i?2.9:Math.PI,yaw:0,mins:i?346:1112,money:40,step:0,room:!1,call:!1,job:"none",meal:!1,ticket:!1,view:!1}}function Bs(i){return i.home?"home":i.room?i.call?i.job==="none"?"vinyl":i.job==="carry"?"motel":i.runTape===1?"gym":i.runTape===2?"radio":null:"phone":"motel"}var yn=(i,e)=>e==="home"?Rh[i.step]:ln[e],zs=(i,e)=>e==="motel"&&i.job==="carry"?"Livrer les disques au motel":yn(i,e)?.task||"Explorer Miraluz";function fi(i,e){let t=n=>{i.money-=n};if(i.home)return!1;if(e==="motel"&&!i.room&&i.money>=24)t(24),i.room=!0;else if(e==="phone"&&i.room&&!i.call)i.call=!0;else if((e==="carry"||e==="auto")&&i.call&&i.job==="none")i.job=e,e==="auto"&&(t(-8),i.mins+=18);else if(e==="deliver"&&i.job==="carry")i.job="done",t(-12);else if(e==="diner"&&!i.meal&&i.money>=6)i.meal=!0,t(6),i.mins+=6;else if(e==="station"&&!i.ticket&&i.money>=10)i.ticket=!0,t(10);else if(e==="takeRun"&&!i.runTape&&["done","auto"].includes(i.job))i.runTape=1;else if(e==="getTape"&&i.runTape===1)i.runTape=2;else if(e==="airTape"&&i.runTape===2)i.runTape=3,t(-15);else if(e==="pier"&&!i.view)i.view=!0;else return!1;return!0}var Ch=["Maman n\u2019a pas cru ton histoire de cl\xE9s.","Ta s\u0153ur a compris que tu cachais quelque chose.","Maman a promis de rentrer avec Ruth."],Sp=[[["Maman","Attends. Ta s\u0153ur reste avec moi. Tu peux r\xE9p\xE9ter ce que le type de la station voulait ce matin ?"],["Jayley","\u2026 C\u2019\xE9tait pas la station."],["Ta s\u0153ur","On sait, Jay. On voulait juste que tu nous le dises."]],[["Ta s\u0153ur","Maman croit que je vais chercher un crayon. Alors t\u2019as trente secondes. C\u2019\xE9tait qui, le type au t\xE9l\xE9phone ?"],["Jayley","Quelqu\u2019un qui voulait me faire peur."],["Ta s\u0153ur","\xC7a a march\xE9 sur moi. La prochaine fois, fais-moi rire apr\xE8s."]],[["Maman","Je suis rentr\xE9e avec Ruth. Elle a pris deux rues de plus pour v\xE9rifier que personne ne nous suivait."],["Jayley","Tu lui diras merci."],["Maman","Je lui dirai quand elle aura fini de piquer dans ton g\xE2teau. Tu as un toit, au moins ?"],["Jayley","Chambre douze. Et la mer, si je me penche beaucoup."]]];function Fo(i){return i?.version===2&&Number.isInteger(i.step)&&i.step>=0&&i.step<5&&Number.isInteger(i.choice)&&i.choice>=(i.home&&i.step>=4||i.call?0:-1)&&i.choice<3&&[i.x,i.z,i.mins,i.yaw,i.angle,i.money].every(Number.isFinite)&&Pn(i.x,i.z,i.home)&&["auto","carry","none","done"].includes(i.job)&&(!i.call||i.room)&&(!i.home||!i.room)&&(i.job==="none"||i.call)&&[void 0,0,1,2,3].includes(i.runTape)&&(!i.runTape||["done","auto"].includes(i.job))&&i.money===(i.runTape===3?15:0)+40-24*i.room-6*i.meal-10*i.ticket+(i.job==="auto"?8:i.job==="done"?12:0)}function Tp(){let i=new mt,e=new Gt,t={};function n(f,g,x,m,p,y,v,b=i){let T=new lt(e,t[v]??=new Rt({color:v}));return T.scale.set(m,p,y),T.position.set(f,g,x),b.add(T),T.castShadow=T.receiveShadow=!0,T}let r=10180152,s=5254697,o=16770477,a=2389111,l=13121832;n(0,-.24,0,12.3,.46,7.3,s);for(let f=0;f<24;f++)for(let g=0;g<14;g++)n(f/2-5.75,-.035,g/2-3.25,.497,.07,.497,f<10?[13142357,12090442][f%2]:[15320215,5470324][(f+g)%2]);for(let f=0;f<48;f++)n(f/4-5.875,1.35,-3.56,.248,2.7,.18,f%2?r:11233350);for(let f of[-3.6,2.4]){n(f,1.65,-3.41,2.6,1.7,.14,s),n(f,1.65,-3.3,2.42,1.55,.1,10082012);for(let g=-1;g<2;g++)n(f+g*.72,1.25,-3.23,.86,.81,.04,4351096).rotation.z=.76;n(f,1.1,-3.17,2.45,.42,.04,a),n(f,1.68,-3.12,.07,1.55,.07,o),n(f,1.7,-3.12,2.43,.07,.07,o)}n(-1,1,-2,.15,2,3,s),n(-1,.52,2.55,.15,1.04,1.9,s),n(-4.75,.28,-1.45,1.85,.56,3,o),n(-4.75,.63,-2.46,1.34,.2,.6,16774106),n(-4.75,.58,-1.12,1.91,.16,2.05,a);for(let f=0;f<5;f++)n(-4.75,.67,-1.85+f*.35,1.91,.02,.055,15706188);n(-2.78,.41,-2.42,1.6,.82,1,r),n(-2.75,.88,-2.3,.65,.1,.76,1200485).rotation.y=-.2,n(-4.6,.02,1.75,2.6,.03,2,10763818);for(let f of[1,2.5])n(-4.6,.042,f,2.55,.02,.08,o);n(-5,.32,1.6,1.25,.57,.76,3752245);for(let f of[-5.35,-4.65])n(f,.33,1.6,.09,.59,.79,s);n(.12,1,-2.56,1.3,2,1.25,o),n(.6,1.22,-1.9,.09,.5,.1,s);for(let f=0;f<5;f++)n(1.34+f*.74,.5,-2.65,.71,1,1,r),n(1.34+f*.74,.75,-2.12,.24,.055,.05,s);n(2.82,1.04,-2.65,3.8,.12,1.12,o),n(2,.78,-.5,2.25,.15,1.25,r);for(let f of[1.1,2.9])for(let g of[-1,0])n(f,.39,g,.11,.78,.11,s);for(let f of[1.56,2.3])n(f,.98,-.38,.22,.26,.22,o),n(f,1.12,-.38,.16,.01,.16,s);n(5.3,.55,-1.36,1.2,1.1,1.2,r),n(5.25,1.2,-1.36,.63,.22,.58,l),n(5.25,1.39,-1.51,.85,.17,.22,l),n(5.88,1.15,1.7,.18,2.3,1.65,a),n(5.73,1,2.2,.17,.15,.15,o);function c(f,g,x,m,p){let y=new mt;i.add(y),y.position.set(f,0,g);let v=14256990,b=(...T)=>n(...T,y);y.feet=[];for(let T of[-1,1])y.feet.push(b(T*.135,.36,0,.24,.72,.28,2507101)),b(T*.135,.095,.04,.255,.18,.4,o),b(T*.33,.97,0,.16,.61,.23,v),p&&b(T*.33,1.1,0,.18,.4,.27,x);b(0,1,0,.54,.67,.34,x),b(0,1.55,0,.43,.45,.4,v),b(0,1.8,0,.52,.2,.47,m),b(0,1.57,-.18,.52,p?.67:.51,.19,m);for(let T of[-1,1])b(.11*T,1.6,.21,.05,.05,.02,s);return p||b(0,1.47,.22,.23,.06,.03,m),y.scale.setScalar(p?.91:1),y}let u=c(-1.72,-1.7,15375657,6895902,1),h=c(2,-1.68,a,s,1);h.visible=!1;let d=new Map;for(let f of i.children.slice())if(f.isMesh){f.updateMatrix();let g=f.geometry.clone().applyMatrix4(f.matrix),x=d.get(f.material)||[];d.set(f.material,x),x.push(g),i.remove(f)}for(let[f,g]of d){let x=new lt(Dr(g),f);x.receiveShadow=!0,x.castShadow=!0,i.add(x)}return{root:i,mom:h,sis:u}}var my="Une photo de vous trois au lac, gliss\xE9e devant un dessin de la maison. Au dos, ta s\u0153ur a \xE9crit \xAB Pour que tu te rappelles qui a pris la photo. \xBB",Ap=["La station. Ils retrouvent plus les cl\xE9s.","Un type qui voulait savoir d\u2019o\xF9 je tiens mon charme. J\u2019ai prot\xE9g\xE9 ta vie priv\xE9e.","Il conna\xEEt tes horaires. Il veut que je sache que vous \xEAtes encore l\xE0 quand je serai parti."],wp=["Tu viens de leur dire de me laisser en dehors de \xE7a.","T\u2019as deux minutes pour en trouver une meilleure.","Je rentrerai avec Ruth. Appelle ce soir, m\xEAme si c\u2019est pour me dire que t\u2019as peur."],gy=["Ta m\xE8re range sa tasse encore pleine. Elle te laisse ouvrir la porte.","Ta s\u0153ur rit, puis te serre le bras quand maman se retourne.","Ta m\xE8re note un deuxi\xE8me num\xE9ro au dos du billet te prend contre elle."];function Ep(i,e){return[[["Ta s\u0153ur","Si maman demande, t\u2019\xE9tais d\xE9j\xE0 r\xE9veill\xE9. Ouvre le carnet. Doucement."],["Le cadeau",my],["Jayley","T\u2019as encore mis ton doigt devant l\u2019objectif."],["Ta s\u0153ur","T\u2019auras qu\u2019\xE0 revenir en faire une autre."]],[["Le sac","Un jean, deux t-shirts, ton carnet. Dans la poche int\xE9rieure, un aller simple pour Miraluz et 40 dollars. Tu entends les cl\xE9s de maman."]],[["Maman","Il te reste combien, une fois le car pay\xE9 ?"],["Jayley","Quarante."],["Maman","Et pour revenir ?"],["Jayley","Tu pourrais au moins attendre que je parte avant de me faire revenir."],["Maman","Elle te tend ses pourboires. Tu lui refermes les doigts dessus."],["Jayley","Garde \xE7a pour son dossier d\u2019inscription."],["Maman","Alors appelle ce soir. M\xEAme si t\u2019as rien \xE0 raconter."]],[["Une voix famili\xE8re","T\u2019as oubli\xE9 un truc, Parker."],["Jayley","J\u2019ai rendu les cl\xE9s hier."],["La voix","Ta m\xE8re finit \xE0 cinq heures le jeudi. C\u2019est long, le chemin du retour \xE0 pied."],["Jayley","Tu la laisses en dehors de \xE7a."]],[["Sur le seuil",gy[e]],["Ta s\u0153ur","H\xE9, Jay ! La prochaine photo, c\u2019est toi qui la prends."]]][i]}var{abs:ti,min:ks,max:Vs,sin:Ul,cos:xy,hypot:Nl,sqrt:_y,PI:Fr,exp:di}=Math,aM=2*Fr,vy=1.69,Rp=4.48,Ph=9.81;function ft(i,e,t){let n=nt((t-i)/(e-i),0,1);return n*n*(3-2*n)}function lr(i,e){return bp(i,e)}function Fi(i,e,t=!1){if(t)return 0;let n=lr(i,e);return n<-.085?-.115:n<.118?.027:0}function Ih(i){if(i.home)return 0;let e=lr(i.x,i.z);return-.115+.115*ft(-.23,.23,e)}function Bo(i){return{vx:0,vz:0,speed:0,facing:i.angle,base:Ih(i),y:Ih(i),vy:0,turn:0,phase:.22,duty:.6,stride:1.45,effort:0,pace:0,tilt:0,bank:0,brake:0,airborne:!1,load:0,landing:0,cooldown:0,travel:0,windup:0,flight:0,airTime:0,vault:null,events:[],takeoff:0,leg:1,jumpSpeed:0,walked:0,braced:0}}function Dh(i){!i.airborne&&!i.vault&&(i.vx=i.vz=i.speed=0,i.windup=0,i.load=0)}function Nh(i,e=Ul(i.angle),t=xy(i.angle)){if(i.home||ti(e)<.73||ti(t)>.58)return null;let n=Math.sign(e);for(let r of Ur){let s=n*(r[0]-i.x);if(s<.644||s>1.67||ti(r[1]-i.z)>.952)continue;let o=r[0]+1.2*n;if(!Pn(o,i.z))continue;let a=!0;for(let c=1;c<=28&&a;c++){let u=vt(i.x,o,c/28);for(let h of Os)if((h[0]!==r[0]||h[1]!==r[1])&&ti(h[0]-u)<h[2]*.5+.32&&ti(h[1]-i.z)<h[3]*.5+.32){a=!1;break}}let l=Vs(0,.866-s);if(a&&Pn(i.x-n*l,i.z))return{from:i.x,to:o,d:n,bench:r[0],z:i.z,back:l}}return null}function Cp(i,e){return e.home||i.airborne||i.windup>0||i.cooldown>0||i.vault?!1:(i.vault=Nh(e),i.windup=i.vault?.116:i.speed>2?.084:.143,i.prep=i.windup,i.leg=i.phase>.5?-1:1,i.jumpSpeed=i.speed,i.load=0,i.vault&&(i.vx=i.vz=0,i.facing=i.vault.d*Fr/2),!0)}function Lh(i,e,t,n){if(!Pn(i,e,t.home))return!1;if(!t.home&&n){for(let r of n)if(ti(i-r.x)<1.238&&ti(e-r.z)<2.732&&(ti(t.x-r.x)>=1.238||ti(t.z-r.z)>=2.732))return!1}return!0}function yy(i,e,t,n){let r=e.x,s=e.z,o=e.angle,a=i.speed,l=n.point,c=l?l.x-e.x:n.x||0,u=l?l.z-e.z:n.z||0,h=Nl(c,u),d=l?1:nt((h-.11)/.89,0,1),f=e.home?1.98:n.run||l?Rp:vy,g=f*d,x=h>1e-4?Math.atan2(c,u):e.angle;if(l&&(g=ks(g,_y(2*(n.final?14:23)*h))),i.vault){if(e.angle=In(e.angle,i.vault.d*Fr/2,1-di(-27*t)),i.airborne){let T=ks(1,(i.airTime+t)/i.flight),{from:w,to:C,bench:S,z:_}=i.vault,M=w-i.vault.back*i.vault.d;e.x=vt(M,C,ft(0,1,T))+(S-(M+C)*.5)*Ul(Fr*T)**2,e.z=_}}else{let T=l?h>1e-10:h>1e-4&&d>.001,w=T?c/h:0,C=T?u/h:0;if(l){let z=a+nt(g-a,-22*t,12*t),F=ks(h,z*t);i.vx=w*F/t,i.vz=C*F/t}else{let z=w*i.vx+C*i.vz,H=(!T||z<0||g<a?16.8:a<1.6?12.4:8.7)*t;i.airborne&&(H=t*(T?3.6:.55));let D=w*g-i.vx,U=C*g-i.vz,N=ks(1,H/Vs(1e-8,Nl(D,U)));i.vx+=D*N,i.vz+=U*N}let S=e.x+t*i.vx,_=e.z+t*i.vz,M=l?null:n.cars;if(Lh(S,_,e,M)?(e.x=S,e.z=_):(Lh(S,e.z,e,M)?e.x=S:i.vx=0,Lh(e.x,_,e,M)?e.z=_:i.vz=0),T){let z=Nl(i.vx,i.vz)>.46?Math.atan2(i.vx,i.vz):x,F=i.airborne?3.8:l?15:a>2.6?9.8:13.6;ti(In(z,x,1)-z)>2.35&&!i.airborne&&(z=x);let H=In(e.angle,z,1-di(-(l?19:16)*t));e.angle+=nt(H-e.angle,-F*t,F*t)}i.facing=x}let m=Nl(e.x-r,e.z-s);i.walked+=m,i.speed=m/t,i.base=Ih(e);let p=(i.speed-a)/t,y=(e.angle-o)/t;if(i.turn+=(y-i.turn)*(1-di(-13*t)),i.bank+=(nt(-i.turn*i.speed*.021,-.245,.245)-i.bank)*(1-di(-11*t)),i.tilt+=(nt(p*.011,-.14,.135)-i.tilt)*(1-di(-12*t)),i.brake+=(nt(-p*.063,0,1)-i.brake)*(1-di(-17*t)),i.braced+=(nt(d-i.speed/f,0,1)-i.braced)*(1-di(-11*t)),i.landing=Vs(0,i.landing-t),i.cooldown=Vs(0,i.cooldown-t),i.windup>0){i.windup=Vs(0,i.windup-t);let T=1-i.windup/i.prep;if(i.load=Ul(T*Fr)*.76+Ul(Fr*.5*T)*.24,i.vault&&(e.x=i.vault.from-i.vault.d*i.vault.back*ft(0,1,T)),!i.windup){i.airborne=!0,i.airTime=0,i.takeoff=i.base,i.y=i.base,i.jumpSpeed=Vs(i.jumpSpeed,i.speed);let w=e.x<-11.2&&e.x>-13.1&&[41.88,32.66,27.35].some(C=>ti(C-e.z)<2.1);i.launch=i.vault?3.67:w?2.45:3.02+.235*ks(1,i.jumpSpeed/Rp),i.vy=i.launch,i.flight=2*i.launch/Ph,i.events.push({kind:"push",x:e.x,z:e.z,energy:.62})}}if(i.airborne){if(i.airTime+=t,i.vy=i.launch-Ph*i.airTime,i.y=i.takeoff+(i.launch-.5*Ph*i.airTime)*i.airTime,i.travel=nt(i.airTime/i.flight,0,1),i.load*=di(-t*39),i.vy<0&&i.y<=i.base+1e-5){let T=nt(-i.vy/3.3,.52,1.22);i.vault&&(e.x=i.vault.to,e.z=i.vault.z,i.vx=i.vault.d*ks(2.5,i.jumpSpeed),i.vz=0),i.y=i.base,i.vy=0,i.airborne=!1,i.vault=null,i.travel=0,i.landing=.285,i.cooldown=.225,i.phase=i.leg===1?.018:.518,i.events.push({kind:"land",x:e.x,z:e.z,energy:T})}}else i.y=i.base;let v=ft(1.82,3.8,i.speed),b=ft(.025,.75,i.speed);if(i.pace+=(v-i.pace)*(1-di(-t*12)),i.effort+=(b-i.effort)*(1-di(-t*(b>i.effort?16:14))),i.stride=vt(1.47,2.89,i.pace)*vt(.66,1,ft(.32,1.55,i.speed)),i.duty=vt(.59,.325,i.pace),!i.airborne&&i.windup===0){let T=i.phase;i.phase+=m/i.stride,Math.floor(i.phase*2)!==Math.floor(T*2)&&i.speed>.34&&i.landing<.13&&i.events.push({kind:"step",x:e.x,z:e.z,energy:.45+.5*i.pace,foot:i.phase>=1?1:-1}),i.phase%=1}}function Pp(i,e,t,n={}){let r=Math.max(1,Math.ceil(t*120)),s=t/r;if(s<=0)return 0;let o=i.walked;for(let a=0;a<r;a++)yy(i,e,s,n);return(i.walked-o)/t}var Hs=i=>i.landing>0?Math.sin(Fr*((.285-i.landing)/.285)**.61):0;function My(i,e,t){let{kind:n,x:r,z:s,energy:o,foot:a}=i,l=n==="land",c=Fi(r,s,e)<0,u=Math.floor(t*(l?.32:.19)),h=new Float32Array(u),d=0,f=0,g=a===1?73:175,x=(e?135:c?85:98)+(a===1?5:-4);for(let m=0;m<u;m++){g=Math.imul(g,1664525)+1013904223>>>0;let p=g/2147483648-1,y=m/t;d+=(p-d)*.11,f+=(d-f)*.15;let v=Math.sin(6.283*(y*x*.68+1.6*(1-Math.exp(-41*y))))*.32+f,b=(.45*p+d)*Math.exp(-81*y),T=v*Math.exp(-(l?24:36)*y)+b*.49,w=y-(l?.047:.033);w>0&&(T+=Math.min(w*470,1)*(f*.65+(p*.13+d*.68)*(c?1.32:.78))*Math.exp(-w*(l?24:49))),h[m]=T*Math.min(1,y*900)*o*(l?.91:n==="push"?.51:.59)}return h}function Lp(){let i,e,t,n=0,r=!1,s=[130.81,164.81,196,246.94,110,130.81,164.81,196,87.31,110,130.81,164.81,98,123.47,146.83,196];function o(T,w=.14,C=.06,S="sine",_=0){if(!i||!r)return;let M=i.createOscillator(),z=i.createGain(),F=i.currentTime+_;M.type=S,M.frequency.value=T,M.connect(z).connect(e),z.gain.setValueAtTime(1e-4,F),z.gain.exponentialRampToValueAtTime(C,F+.017),z.gain.exponentialRampToValueAtTime(1e-4,F+w),M.start(F),M.stop(F+w+.01)}let a=new Map;function l(T,w){if(!r||!i)return;let C=i.createBufferSource(),S=i.createGain(),_=[T.kind,w?"wood":Fi(T.x,T.z)<0?"road":"slab",T.foot].join("/");if(!a.has(_)){let M=My({...T,energy:1},w,i.sampleRate),z=i.createBuffer(1,M.length,i.sampleRate);z.getChannelData(0).set(M),a.set(_,z)}C.buffer=a.get(_),C.playbackRate.value=.965+Math.random()*.07,S.gain.value=T.energy*.91,C.connect(S).connect(e),C.start()}let c,u,h,d,f=!1;async function g(){if(!i||f)return;f=!0;async function T(w){let C=await fetch(w);return i.decodeAudioData(await C.arrayBuffer())}try{c=await T(window.nsgrEngine||"art/moteur.wav"),u=await T(window.nsgrDoor||"art/portiere.wav")}catch{f=!1}}function x(){if(!r||!u)return;let T=i.createBufferSource();T.buffer=u,T.connect(e),T.start()}function m(T){if(!r||!T||document.hidden){h&&(d.gain.setTargetAtTime(1e-4,i.currentTime,.028),h.stop(i.currentTime+.17),h=null);return}c&&(h||(h=i.createBufferSource(),h.buffer=c,h.loop=!0,d=i.createGain(),d.gain.value=0,h.connect(d).connect(e),h.playbackRate.value=.58,h.start()),h.playbackRate.setTargetAtTime(.23+T.rev/2210,i.currentTime,.038),d.gain.setTargetAtTime(.6+T.rev/5555,i.currentTime,.06))}function p(){if(!r||document.hidden||h)return;let T=n%16,w=Math.floor(n/16)%4*4;if([0,3,6,9,10,14].includes(T)&&o(s[w]*.5*(T===6||T===14?2:1),.29,.135,"triangle"),[2,8,13].includes(T))for(let C of[1,2,3])o(s[w+C]*2,T===8?.55:.24,.038,"sine",.007*C);T%4===0&&o(56,.17,.19),(T===4||T===12)&&(o(190,.101,.038,"triangle"),o(323,.105,.026,"triangle")),(n%32===22||n%32===25||n%32===29)&&o(s[w+n%4]*4,.44,.03,"sine"),n++}function y(){try{i||(i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.connect(i.destination),t=setInterval(p,164)),i.resume(),r=!r,e.gain.value=r?.57:0,r?(o(620),g()):m(null)}catch{r=!1}return r}function v(){for(let T=0;T<3;T++)o(489,.12,.064,"sine",T*.151),o(623,.12,.046,"sine",T*.151)}function b(){o(560,.12,.072,"sine"),o(810,.19,.05,"sine",.072)}return{toggle:y,ring:v,blip:b,tone:o,impact:l,door:x,motor:m,on:()=>r}}var{cos:zi,sin:pi,abs:Ke,sign:Ip,PI:Xn,max:zo,min:Ol,exp:Bl,hypot:Dp,tan:by}=Math,zl=2*Xn,Sy=["Vela GT","Marino","Altair","Belmont","Vela S","Marino LX"],kl=["#d24732","#78c8bb","#527e9f","#edb15c","#dc5939","#569985"],Uh=i=>Sy[i.type]||"Santa Velora",Np=i=>Math.round(Ke(i.speed)*3.6),Up=Os.filter(i=>!vn.includes(i)||i===vn[0]).map(([i,e,t,n])=>({x:i,z:e,w:t*.5,l:n*.5})),Br=(i,e,t,n)=>vt(i,e,1-Bl(-n*t)),Fl=(i,e,t)=>i+nt(e-i,-t,t);function Gs(i,e,t){let n=zi(i.angle),r=pi(i.angle);return{x:i.x+n*e+r*t,z:i.z-r*e+n*t}}function Bi(i,e,t=.99,n=2.46,r=0){let s=i.x-e.x,o=i.z-e.z;if(Ke(s)>t+n+3+r||Ke(o)>t+n+3+r)return!1;let a=i.angle,l=e.angle||0,c=zi(a),u=pi(a),h=zi(l),d=pi(l),f=Ke(c*h+u*d),g=Ke(u*h-c*d),x=1+r,m=2.48+r;return Ke(s*c-o*u)<x+t*f+n*g&&Ke(s*u+o*c)<m+t*g+n*f&&Ke(s*h-o*d)<t+x*f+m*g&&Ke(s*d+o*h)<n+x*g+m*f}function ko(i,e,t=!0){let n=Ke(zi(i.angle)),r=Ke(pi(i.angle));if(i.x-n-r*2.48<-31.5||i.x+n+r*2.48>158||Ke(i.z)+r+n*2.48>49.13)return"limite";for(let s of Up)if(Bi(i,s,s.w,s.l))return"fixe";for(let s of e.fleet)if(s&&i.id!==s.id&&Bi(i,s))return"stationnement";if(t){for(let s of e.traffic)if(Bi(i,s))return"circulation"}for(let s of[-.79,.79])for(let o of[-1.47,1.47]){let a=Gs(i,s,o);if(lr(a.x,a.z)>1.12)return"trottoir"}return""}function Oh(i){for(let e of i.fleet)if(e){let t=vn[e.id],n=Ke(zi(e.angle)),r=Ke(pi(e.angle));t[0]=e.x,t[1]=e.z,t[2]=1.98*n+4.91*r,t[3]=4.91*n+1.98*r}}function Ty(){for(let[i,e]of Ln.entries())Object.assign(vn[i],e)}function Op(i){let[e,t,,,n]=Ln[i];return{x:e,z:t,type:n,id:i,angle:e<0?Xn:0,speed:0,steer:0,spin:0,slip:0,omega:0,roll:0,pitch:0,y:-.114,brake:!1,hand:!1,rev:850,gear:1,reverseTimer:0,cool:0,impact:0,launch:0,assist:0,slide:0}}function Vl(i){Ty();let e={fleet:[null,...Ln.slice(1).map((t,n)=>Op(n+1))],traffic:[],seat:0,door:null,approach:null,events:[],clock:0,view:0,look:0,hold:0,orbit:0,trip:0,leaving:!1};if(!i.home&&Array.isArray(i.cars)&&i.cars.length===Ln.length-1){let t=e.fleet.map((n,r)=>{let s=i.cars[r-1];return!n||!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite)||Ke(s[2])>zl+.001?n:{...n,x:s[0],z:s[1],angle:s[2]}});if(t.some(n=>n&&ko(n,{fleet:t},!1))||(e.fleet=t),Oh(e),Number.isInteger(i.seat)&&e.fleet[i.seat]){e.seat=i.seat,e.view=i.viewCar===1?1:0,e.trip=nt(Number(i.trip)||0,0,1e6);let n=e.fleet[e.seat];Ke(n.x)>3.72&&Ke(n.x)<5.25&&Ke(pi(n.angle))<.035&&zi(n.angle)*n.x>0&&(n.assist=1),Hl(i,n),i.yaw=Xn-i.angle}}if(!i.home&&!e.seat&&!Pn(i.x,i.z)){let t=null;for(let n=.22;n<6&&!t;n+=.23)for(let r=0;r<6.28;r+=.42){let s=i.x+zi(r)*n,o=i.z+pi(r)*n;if(Pn(s,o)){t={x:s,z:o};break}}Object.assign(i,t||{x:-9.45,z:36.4})}for(let t=0;t<8;t++){let n=t%2?-1:1,r={x:n*1.85+(t<4?0:t<6?52:96),z:-42+t%4*26,dir:n,v:0,angle:n===1?0:Xn,cruise:5.72+t*.55};for(let s=0;s<90&&(e.fleet.some(o=>o&&Bi(o,r,1,2.48,.5))||e.traffic.some(o=>Bi(r,o,1,2.48,1))||At(i,r)<4);s++)r.z=(r.z+49)%94-47;e.traffic.push(r)}return e}function Fh(i){return!!i&&(i.home?Fo(i):Fo({...i,x:-9.45,z:36.4})&&Number.isFinite(i.x)&&Number.isFinite(i.z)&&i.x>=-31.5&&i.x<=158&&Ke(i.z)<=49)}function Fp(i,e){return e.door?null:i.home?Fo(i)?{...i}:null:!e.seat&&!Fo(i)||!Fh(i)?null:{...i,seat:e.seat,trip:e.trip,viewCar:e.view,cars:e.fleet.slice(1).map(t=>[t.x,t.z,t.angle%zl])}}function Hl(i,e){i.x=e.x,i.z=e.z,i.angle=e.angle}function Bp(i,e){return e.traffic.some(t=>Ke(i.x-t.x)<1.36&&Ke(i.z-t.z)<3.15)}function zp(i,e,t){let n=[];for(let r of[1,-1])for(let s of[1.64,1.94,2.41,2.92,3.44])for(let o of[.21,-.57,.79]){let a=Gs(i,s*r,o);if(!Pn(a.x,a.z,!1,.338)||Bp(a,e))continue;let l=!0;for(let c=1.03;c<s;c+=.16){let u=Gs(i,c*r,o);if(Up.some(h=>Ke(h.x-u.x)<h.w+.2&&Ke(h.z-u.z)<h.l+.2)||e.fleet.some(h=>h&&h!==i&&Bi(h,u,.22,.22))){l=!1;break}}l&&n.push({...a,id:i.id,side:r,rank:s-1.6+Ke(o-.21)*.7+(r===1?0:.18)+(t&&lr(a.x,a.z)<0?1.32:0)})}return n}function kp(i,e,t=0){let n=[];for(let r of e.fleet)if(r&&(!t||t===r.id))for(let s of zp(r,e,!1))s.cost=At(i,s)+s.rank,n.push(s);n.sort((r,s)=>r.cost-s.cost);for(let r of n){let s=Or(i,r);if(s.length)return{point:r,path:s,car:e.fleet[r.id]}}return null}function Vp(i,e,t){if(i.home||e.door||e.seat||!t||At(i,t)>.54||Bp(t,e))return!1;let n=e.fleet[t.id];return!n||At(n,i)>4.12?!1:(e.approach=null,e.door={in:!0,point:t,id:t.id,side:t.side,elapsed:0,f:0},e.events.push("door"),!0)}function Bh(i,e){let t=e.fleet[e.seat];if(!t||e.door)return!1;if(Ke(t.speed)>.32)return e.leaving=!0,!0;t.speed=t.omega=t.slip=t.steer=0,e.leaving=!1,Oh(e);let n=zp(t,e,!0).sort((r,s)=>r.rank-s.rank)[0];return n?(e.door={in:!1,point:n,id:t.id,side:n.side,elapsed:0,f:0},e.events.push("door"),!0):(e.events.push("blocked"),!1)}function Ay(i,e,t){let n=e.door,r=e.fleet[n.id];n.elapsed+=t,n.f=Ol(1,n.elapsed/.87);let s=n.in?n.f:1-n.f;n.in&&s>=.55&&!e.seat?(e.seat=r.id,e.trip=0,e.orbit=e.hold=0,e.look=0,r.assist=Ke(r.x)>3.72&&Ke(r.x)<5.25&&Ke(pi(r.angle))<.035&&zi(r.angle)*r.x>0?1:0,r.launch=0,r.steer=r.speed=r.slip=r.omega=0,Hl(i,r),i.yaw=Xn-r.angle,e.events.push("start")):!n.in&&s<=.55&&e.seat&&(e.seat=0,e.view=0,e.look=0,e.orbit=0,i.x=n.point.x,i.z=n.point.z,i.angle=r.angle+n.side*Xn/2,i.yaw=Xn-i.angle,e.events.push("out")),!e.seat&&n.in&&(i.angle=In(i.angle,r.angle-n.side*Xn/2,1-Bl(-t*17))),n.f>=1&&(e.door=null,e.events.push("shut"))}function wy(i,e,t){for(let n of i.traffic){let r=(e.z-n.z)*n.dir,s=!i.seat&&Ke(e.x-n.x)<1.77&&r>-.35&&r<7;if(i.door){let c=i.door.point;Ke(c.x-n.x)<1.6&&(c.z-n.z)*n.dir>0&&(c.z-n.z)*n.dir<8&&(s=!0)}for(let c of i.traffic)c!==n&&Ke(n.x-c.x)<3&&n.dir===c.dir&&(c.z-n.z)*n.dir>0&&(c.z-n.z)*n.dir<8.5&&(s=!0);for(let c of i.fleet)c&&Ke(c.x-n.x)<4.4&&(c.z-n.z)*n.dir>0&&Bi(c,{x:n.x,z:n.z+n.dir*3.35},1.23,5.55,.18)&&(s=!0);n.v=Fl(n.v,s?0:n.cruise,t*(s?16:4.7));let o=n.z+n.dir*n.v*t,a=o*n.dir>48,l={x:n.x,z:a?-47*n.dir:o};if(i.fleet.some(c=>c&&Bi(c,l,1,2.49,.045))||a&&(At(e,l)<5||i.traffic.some(c=>c!==n&&Bi(c,l,1,3)))){n.v=0;continue}if(!i.seat&&Ke(e.x-n.x)<1.42&&r>0&&r<2.8){n.v=0;continue}n.z=l.z}}function Ey(i,e,t,n){let r=e.fleet[e.seat],s=r.speed,o=Ke(s),a=e.leaving?0:nt(n.gas||0,0,1),l=e.leaving?1:nt(n.brake||0,0,1),c=r.hand=!!n.hand&&!e.leaving,u=nt(n.steer||0,-1,1);if((Ke(u)>.06||l||c)&&(r.assist=0),r.assist&&a){let z=Ip(r.x),F=z*1.93,D=(z<0?Xn:0)+nt((F-r.x)*z*.192,-.45,.45);u=nt((In(r.angle,D,1)-r.angle)*2.72,-1,1),(r.launch>23||Ke(F-r.x)<.06&&Ke(pi(r.angle))<.014)&&(r.assist=0)}let h=.683/(1+.0055*o*o);r.steer=Fl(r.steer,u*h,t*(Ke(u)>.05?2.36:3.58));let d=[5.62,4.52,5.03,4.39,5.93,4.81][r.type];r.brake=!!(c||l&&s>=-.07||a&&s<-.07||e.leaving),l&&Ke(s)<.09&&!a&&!c&&!e.leaving?r.reverseTimer+=t:(!l||a||c||s>.09)&&(r.reverseTimer=0),c||e.leaving||l&&a?r.speed=Fl(s,0,t*(e.leaving?10.3:c?6.6:8.8)):l&&s>0?r.speed=zo(0,s-10.4*t*l):a&&s<0?r.speed=Ol(0,s+9.84*t*a):l&&r.reverseTimer>.31?r.speed=zo(-5.65,s-(3.78+.48*s)*t*l):a?r.speed=Ol(17.5,s+zo(.18,d-.016*s*s-.059*s)*a*t):r.speed=Fl(s,0,(1.02+.012*s*s)*t);let f=(r.speed-s)/t,g=r.speed*by(r.steer)/2.69*(c?1.45:1);r.omega=Br(r.omega,nt(g,-2.36,2.36),t,c?5.4:10.1),Ke(r.speed)<.04&&(r.omega=0),r.slip=Br(r.slip,nt(-r.omega*o*(c?.079:.014),-.72,.72),t,c?4.7:8.4),r.slide=nt((Ke(r.slip)-.078)*2.6+(c?o*.085:0),0,1);let x=r.x,m=r.z,p=r.angle,y=r.angle+r.omega*t,v=r.speed*t,b=(y+r.angle)*.5+r.slip,T=pi(b)*v,w=zi(b)*v;r.angle=y%zl,r.x+=T,r.z+=w;let C=ko(r,e);if(r.cool=zo(0,r.cool-t),r.impact*=Bl(-t*9),C){r.angle=p;let z=!ko(r,e);if(!z){r.x=x,r.z=m;for(let F of Ke(T)>Ke(w)?["x","z"]:["z","x"]){let H=r[F];r[F]+=F==="x"?T:w,ko(r,e)&&(r[F]=H)}z=Dp(r.x-x,r.z-m)>Ke(v)*.75}r.omega=0,r.slip*=.68,(!z||o>3.9)&&(o>1.3&&!r.cool&&(e.events.push(C==="limite"?"edge":"bump"),r.cool=.72,r.impact=Ol(1,o*.12)),r.speed=z?r.speed*.87:0,r.assist=0)}let S=Dp(r.x-x,r.z-m);r.launch+=S,e.trip+=S,r.spin=(r.spin+S*Ip(s||r.speed)/.338)%zl;let _=0;for(let z of[-.81,.81])for(let F of[-1.39,1.39]){let H=Gs(r,z,F);_+=ft(-.2,.15,lr(H.x,H.z))*.02875}r.y=Br(r.y,-.115+_,t,16),r.pitch=Br(r.pitch,nt(-f*.0055+r.impact*.07,-.048,.074),t,9.3),r.roll=Br(r.roll,nt(r.omega*r.speed*.0065,-.102,.102),t,7.85);let M=Ke(r.speed);r.gear=r.speed<-.07?-1:M<6.25?1:M<11.38?2:3,r.rev=Br(r.rev,840+(r.gear===1?M*635:r.gear===2?1200+(M-6.25)*489:r.gear===3?1530+(M-11.38)*388:M*531)+a*431,t,10.38),Hl(i,r),e.hold=zo(0,e.hold-t),e.hold||(e.orbit=Br(e.orbit,0,t,4)),i.yaw=In(i.yaw,Xn-r.angle+e.orbit,1-Bl(-t*7.8)),e.leaving&&Ke(r.speed)<.32&&Bh(i,e)}function zh(i,e,t,n={}){if(e.home||t<=0)return;let r=Math.ceil(t*120),s=t/r;for(let o=0;o<r;o++)i.door?Ay(e,i,s):i.seat&&Ey(e,i,s,n),wy(i,e,s),i.clock+=s}function Hp(i,e){if(!i.seat||i.door)return!1;let t=i.fleet[i.seat];for(let[n,r]of[[Ln[t.id][0],Ln[t.id][1]],[-2,27],[2,-29],[0,17],[0,-19.75],[-27.15,0],[27.15,0]]){let s={...Op(t.id),x:n,z:r,angle:n<0?Xn:0};if(!ko(s,i))return Object.assign(t,s),Hl(e,t),e.yaw=Xn-t.angle,i.leaving=!1,i.hold=i.orbit=i.look=0,Oh(i),!0}return!1}var Ry=new Yt,{PI:Gl,sin:Gp,cos:Wp}=Math,tn=16770751,mi=2110790,kh=1342329,zr=13123638,Wl=16765049,Cy={hotel:["HOTEL ROSA",15240823,2712149],salon:["Lola",16762743,10302786],cafe:["CAF\xC9 NORTE",6928556,2049381],florist:["FLORISTA",14191734,2192977],suites:["LOS ARCOS",15720378,11558211],market:["MERCADO  LAS  FLORES",15972180,zr],bakery:["PANADER\xCDA",16239492,2250337],post:["CORREOS",9749439,1198960],gym:["SANTA LUZ   \u2022   BOXING CLUB",11753023,mi],bank:["BANCO VELORA",14669245,2713964],auto:["CALLE  8   MOTOR",7705500,10825012],radio:["RADIO SOL   97.7 FM",15907477,kh],east:["",8431015,mi]};function Xp({city:i,group:e,add:t,box:n,bar:r,rod:s,oval:o,sign:a,pane:l,paint:c,lit:u,glass:h,surf:d,floor:f,roadMat:g,paving:x,palm:m,windows:p,random:y,bake:v}){let b=e(i.parent),T=[e(i.parent),e(i.parent)];function w(S,_,M,z){let F=(S+_)/2,H=(M+z)/2,D=_-S,U=z-M;f(b,F,H,D,U,0,x);for(let N of[-1,1]){n(b,F+N*D/2,-.051,H,.15,.15,U,tn),n(b,F,-.051,H+N*U/2,D,.15,.15,tn);for(let I of[-1,1])n(b,F+N*D/2,-.038,H+I*(U/2-1.24),.17,.142,2.4,zr),n(b,F+N*(D/2-1.24),-.038,H+I*U/2,2.4,.142,.17,zr)}}f(b,98,0,122,114,-.115,g,6);for(let[S,_]of[[32,47],[57,91],[101,137],[147,159]])w(S,_,-15.5,12.5),S===32||S===147?(w(S,_,-49,-24),w(S,_,21.5,49)):(w(S,_,-37,-24),w(S,_,21.5,35.5),w(S,_,-49,-45),w(S,_,43.5,49));for(let S of hi){for(let _=-49;_<49;_+=3.5)if(Ui.every(([M])=>Math.abs(M-_)>5.4)){n(b,S,-.104,_,.125,.012,2,Wl);for(let M of[-1,1])n(b,S+4.57*M,-.106,_,.08,.012,2.9,tn)}for(let[_]of Ui)for(let M=-4;M<=4;M++)for(let z of[-1,1])S===142&&z===1&&Math.abs(_)>30||S===52&&z===-1&&Math.abs(_)>30||n(b,S+z*6.43,-.105,_+M*.87,1.96,.012,.46,tn)}for(let[S]of Ui)for(let _=Math.abs(S)>30?57.5:31;_<143;_+=3.8)hi.every(M=>Math.abs(_-M)>8)&&n(b,_,-.105,S,2.38,.011,.094,Wl);for(let S=32;S<159;S+=3.76)for(let _ of[-49.5,49.5])n(b,S,.3,_,3.8,.89,.54,12627353),n(b,S,.72,_,3.8,.09,.55,tn),n(b,S,.47,_,1.5,.18,.56,zr);n(b,158.7,1,0,.7,2.4,100,10191472);for(let[S,_]of Oi)m(i,S,_,6+y()*3.6);for(let S of hi)for(let _ of[-25.6,23.1]){let M=e(b,S-6.2,0,_);s(M,0,3,0,.14,6,.14,mi),r(M,[0,5.65,0],[2.43,6.27,0],.085,mi),n(M,2.64,6.26,0,1.13,.14,.42,mi),n(M,2.67,6.16,0,1.02,.08,.33,Wl,u),a(e(M,0,3.84,0,Gl),0,0,.1,2.83,.56,S===52?"LAS FLORES":S===96?"SANTA LUZ":"AV. DEL SOL","#135755","#fff4d3")}let C=e(b,73,0,-6);for(let[S,_,M,z]of[[.14,5.38,.26,tn],[.39,4.92,.36,kh],[.59,5.06,.12,tn],[.68,4.77,.062,4041143],[1,.68,1.22,tn],[1.68,2.43,.2,kh],[1.79,2.28,.05,5951180],[2,.31,.4,tn]])s(C,0,S,0,_,M,_,z,c);for(let S=0;S<12;S++){let _=S*Gl/6;r(C,[1.13*Wp(_),1.81,1.13*Gp(_)],[1.42*Wp(_),.69,1.42*Gp(_)],.048,10153196,u)}for(let[S,_,M,z,F,H]of sr){if(H==="fountain")continue;let D=e(T[+(S>96)],S,0,_),[U,N,I]=Cy[H],O=H==="market",k=H==="gym";n(D,0,F/2,0,M,F,z,N,d.plaster),n(D,0,F-.23,0,M+.55,.39,z+.55,I),n(D,0,F+.075,0,M+.75,.22,z+.75,tn),n(D,0,F+.53,0,M*.71,1,z*.56,N);for(let j=0;j<3;j++){let ge=M*(j-1)*.18;n(D,ge,F+1.24,0,1.4,.72,1.21,8882054);for(let X=0;X<3;X++)n(D,ge,F+1.09+X*.14,.616,1.19,.06,.02,mi)}let W=S>147||S===39?3:_>0?2:0;for(let j=0;j<4;j++){let ge=j%2?z:M,X=e(D,0,0,0,j*Gl/2);X.translateZ((j%2?M:z)/2);let G=Math.max(2,Math.floor(ge/2.87)),ne=(ge-.82)/G;n(X,0,.31,.018,ge,.61,.09,I),n(X,0,3.76,.18,ge+.17,.24,.63,I);for(let re=0;re<G;re++){let me=(re-(G-1)/2)*ne;if(j===W)if(k||H==="radio"){l(X,me,1.73,.12,ne-.27,2.51,I);for(let pe=0;pe<6;pe++)n(X,me,2.88-pe*.118,.28,ne-.21,.073,.12,I);if(re===1||re===G-2)if(k){n(X,me,1.44,.29,1.27,1.63,.045,16768934),a(X,me,1.95,.32,1.22,.42,"VIERNES","#a8312c","#fff0cf"),a(X,me,1.02,.32,1.22,.61,"BOXEO","#242c38","#fff0cf");for(let pe of[-1,1])o(X,me+.21*pe,1.55,.338,.41,.38,.07,zr)}else a(X,me,1.65,.32,1.74,.56,"ON AIR","#96212a","#ffdfb4","neon")}else l(X,me,1.73,.12,ne-.27,2.51,I,O?0:(re+Math.floor(S))%4,re%4);else n(X,me,1.88,.046,ne-.31,2.13,.08,mi),n(X,me,1.85,.115,ne-.45,1.84,.085,8890796,h),n(X,me,1.85,.18,.062,1.9,.05,tn);for(let pe=5.52;pe<F-1;pe+=3){let Ae=H==="bank"?ne-.13:ne*.65;n(X,me,pe,.064,Ae+.2,1.97,.14,I),t(X,Ry,me,pe,.14,Ae,1.83,1,16777215,p),n(X,me,pe-.98,.2,Ae+.43,.11,.44,tn),j===W&&(n(X,me,pe,.16,.072,1.89,.09,tn),(H==="hotel"||H==="suites"||H==="salon")&&(n(X,me,pe-1.04,.55,ne-.08,.15,1.32,tn),n(X,me,pe-.59,1.12,ne-.15,.83,.09,I),n(X,me,pe-.15,1.12,ne-.11,.07,.17,tn)))}}if(j!==W||!U)continue;let xe=Math.min(ge-.61,Math.max(4,U.length*.63));if(O||k||H==="cafe"||H==="florist"||H==="bakery"){let re=Math.round(ge/.6);for(let me=0;me<re;me++){let pe=(me-(re-1)/2)*ge/re,Ae=me%2?tn:I;n(X,pe,3.19,.94,ge/re+.006,.085,1.96,Ae).rotation.x=.31,n(X,pe,2.77,1.85,ge/re,.3,.085,Ae)}}else n(X,0,3.21,.66,ge+.07,.25,1.55,I),n(X,0,3.04,1.36,ge-.24,.08,.11,Wl,u);if(n(X,0,4.21,.38,xe+.28,1.38,.32,mi),a(X,0,4.21,.55,xe,1.2,U,k?"#80232b":O?"#176253":"#193a49","#ffe6ab",H==="salon"?"script":"neon"),O){for(let re=-4;re<=4;re++)if(re){let me=re*2.35;n(X,me,.5,.5,2.12,.96,.93,10379318);for(let pe=0;pe<4;pe++)n(X,me,.21+pe*.19,1,2.19,.135,.04,13206601);for(let pe=0;pe<12;pe++)o(X,me+(pe%6-2.5)*.301,1.055+y()*.07,.3+Math.floor(pe/6)*.41,.295,.286,.32,[14369828,15768358,6986821][Math.abs(re)%3])}}if(k)for(let re of[-1,1])s(X,re*5.7,2.31,.65,.045,1.49,.045,mi),s(X,re*5.7,1.37,.65,.54,1.4,.54,zr),s(X,re*5.7,1.93,.65,.565,.22,.565,mi)}if(H==="radio"){let j=e(D,0,F+1,0);for(let ge=0;ge<8;ge++){let X=1.63-ge*.18,G=X-.18,ne=ge%2?zr:tn,xe=ge*3;for(let re of[-1,1])for(let me of[-1,1])r(j,[re*X,xe,me*X],[re*G,xe+3,me*G],.133,ne),r(j,[re*X,xe,me*X],[-re*G,xe+3,me*G],.06,ne),r(j,[re*X,xe,me*X],[re*G,xe+3,-me*G],.06,ne)}o(j,0,24,0,.54,.67,.54,16725287,u);for(let ge of[0,Gl])a(e(D,0,F+2.42,0,ge),0,0,4.67,11.52,2.42,"SOL  97.7","#922934","#ffedac","neon")}}for(let S of[b,...T])v(S);return T}function Py(){let e=new Uint8Array(1048576),t=8146,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(d){let f=Float32Array.from({length:d*d},n),g=d-1,x=(m,p)=>f[(m&g)+d*(p&g)];return(m,p)=>{let y=m*d/512,v=p*d/512,b=y|0,T=v|0,w=y-b,C=v-T;return w*=w*(3-2*w),C*=C*(3-2*C),(1-C)*((1-w)*x(b,T)+w*x(b+1,T))+C*((1-w)*x(b,T+1)+w*x(b+1,T+1))}}let[s,o,a,l,c,u]=[4,8,16,32,64,128].map(r);for(let d=0;d<512;d++)for(let f=0;f<512;f++){let g=4*(f+d*512);e[g]=255*(.78*n()+.22*u(f,d)),e[g+1]=255*(.44*s(f,d)+.26*o(f,d)+.14*a(f,d)+.09*l(f,d)+.05*c(f,d)+.02*u(f,d)),e[g+2]=255*(.49*l(f,d)+.27*c(f,d)+.16*u(f,d)+.08*n()),e[g+3]=255}let h=new Ro(e,512,512,xn);return h.magFilter=Qt,h.minFilter=ci,h.generateMipmaps=!0,h.wrapS=h.wrapT=Qn,h.needsUpdate=!0,h}var Vh=`
#include <project_vertex>
place=(modelMatrix*vec4(transformed,1.)).xyz;
`;function Ly(i,e,t){return i.customProgramCacheKey=()=>e,i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=`varying vec3 place;
`+n.vertexShader.replace("#include <project_vertex>",Vh),n.fragmentShader=`varying vec3 place;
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
#include <opaque_fragment>`)},i}function qp(i){let e=new ei(384,216,{depthBuffer:!0,stencilBuffer:!1}),t=Py(),n=new zt,r=new V,s=new V,o={speck:{value:t},mirrorMap:{value:e.texture},mirrorVP:{value:new Ye}},a=(x,m)=>Ly(x,m,o),l=a(new Rt({roughness:.93,vertexColors:!0}),"plaster"),c=0,u=!0,h=new V,d=new Ht;function f(x,m){let p=Math.min(i?.34:.46,(i?432:768)/Math.max(x,m));e.setSize(Math.max(32,Math.round(x*p)),Math.max(32,Math.round(m*p))),u=!0}function g(x,m,p,y){if(i&&!u&&c++%2===1&&h.distanceToSquared(p.position)<.4&&d.angleTo(p.quaternion)<.085)return;u=!1,h.copy(p.position),d.copy(p.quaternion),r.copy(p.position),r.y=-r.y-.23,p.getWorldDirection(s),s.y*=-1,n.position.copy(r),n.up.set(0,-1,0),n.lookAt(s.add(r)),n.projectionMatrix.copy(p.projectionMatrix),n.updateMatrixWorld(),o.mirrorVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let v=y.map(w=>w.visible),b=x.getRenderTarget(),T=x.shadowMap.autoUpdate;y.forEach(w=>w.visible=!1),x.shadowMap.autoUpdate=!1;try{x.setRenderTarget(e),x.render(m,n)}finally{x.setRenderTarget(b),x.shadowMap.autoUpdate=T,y.forEach((w,C)=>w.visible=v[C])}}return{map:t,bind:a,plaster:l,reflect:g,resize:f}}function Yp(i){let e=new Cn({side:an,depthWrite:!1,uniforms:{textureN:{value:i}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
 }`}),t=new lt(new Cs(201,32,20),e);return t.frustumCulled=!1,t.renderOrder=-2,t}function Vo(i,e=!1){return i.customProgramCacheKey=()=>e?"storefront":"glazing",i.onBeforeCompile=t=>{t.vertexShader=`varying vec3 place;varying vec3 outside;
`+t.vertexShader.replace("#include <project_vertex>",Vh+"outside=normalize(mat3(modelMatrix)*normal);"),t.fragmentShader=`varying vec3 place;varying vec3 outside;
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
  `)},i}function Xl(i){i.customProgramCacheKey=()=>"polished",i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 place;varying vec3 outside;
`+e.vertexShader.replace("#include <project_vertex>",Vh+"outside=normalize(mat3(modelMatrix)*normal);"),e.fragmentShader=`varying vec3 place; varying vec3 outside;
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
  `)}}var{cos:ql,sin:Ho,PI:gi}=Math;function jp({root:i,group:e,add:t,box:n,bar:r,bake:s,texture:o,footprint:a,shell:l,paint:c,lit:u,mobile:h}){let d=new Rt({roughness:.27,metalness:.29,vertexColors:!0,side:kt});Xl(d);let f=Vo(new Rt({color:7902366,metalness:.25,roughness:.17,transparent:!0,opacity:.48,depthWrite:!1,vertexColors:!0,side:kt})),g=1315867,x=2303275,m=14144455,p=15764003,y=[11347994,3184518,2509159,12220984,12795945,2318683],v=[16757592,15656905,13084777,16770764,16772282,11980988],b=new kn(1,1,1,h?20:32),T=new Ir(.207,.015,6,h?20:30),w=o(128,128,F=>{let H=F.createRadialGradient(64,64,0,64,64,64);for(let[D,U]of[[0,1],[.12,.57],[.36,.17],[.75,.033],[1,0]])H.addColorStop(D,"rgba(255,255,255,"+U+")");F.fillStyle=H,F.fillRect(0,0,128,128)});function C(F,H,D,U,N,I){let O=new Ja(new wo({map:w,color:I,transparent:!0,blending:Er,depthWrite:!1}));return O.position.set(H,D,U),O.scale.set(N,N*.68,1),F.add(O),O}function S(F,H,D,...U){let N=[],I=[];for(let k of[0,1,2,0,2,3])N.push(...U[k]),I.push(k===1||k===2?1:0,k>=2?1:0);let O=new Tt;O.setAttribute("position",new rt(N,3)),O.setAttribute("uv",new rt(I,2)),O.computeVertexNormals(),t(F,O,0,0,0,1,1,1,H,D)}function _(F,H,D){let U=new mt,N=e(U,0,0,0);U.position.set(F*.899,.338,H);let I=(O,k,W,j,ge)=>{let X=t(N,b,F*O,0,0,k,W,k,j,ge);return X.rotation.z=gi/2,X};I(0,.336,.226,1184279),I(.107,.318,.041,2302503),I(.124,.297,.016,1316122),I(.133,.222,.019,m,c),I(.148,.197,.025,2631466),t(N,T,F*.146,0,0,1,1,1,m,c).rotation.y=gi/2;for(let O=0;O<(D?14:7);O++){let k=gi*2*O/(D?14:7),W=D?.138:.115;n(N,F*.164,Ho(k)*W,ql(k)*W,.018,D?.024:.048,D?.119:.164,D?13943198:11315361,c).rotation.x=-k}I(.17,.067,.028,13485747,c),I(.188,.039,.013,4207665);for(let O=0;O<5;O++)n(N,F*.191,.051*Ho(O*1.257),.051*ql(O*1.257),.014,.016,.016,m);return s(N),{pivot:U,roll:N,z:H}}function M(F){let[H,D,,,U]=Ln[F],N=y[U],I=v[U],O=U%2===1,k=new mt,W=e(i,H,-.115,D,H<0?gi:0),j=e(W),ge=[],X=[],G=[],ne=O?1.434:1.381,xe=O?-1.127:-.916,re=O?.419:.262;a(j,0,0,3.54,6.52,.017);for(let fe of[-1,1])for(let K of[-1,1])a(j,fe*.884,1.42*K,.84,1.12,.021);s(j),n(k,0,.382,0,1.55,.411,4.59,g),n(k,0,.568,.021,1.721,.449,4.642,N,c),l(k,[[.68,.948,2.38,-2.36,.129],[.755,.967,2.37,-2.36,.136,.021],[.837,.923,2.22,-2.28,.116,.067],[.887,.851,1.13,-1.62,.145]],N,d),l(k,[[ne-.04,.747,re+.066,xe-.04,.093],[ne+.014,.721,re,xe,.1],[ne+.034,.618,re-.182,xe+.14,.12]],U===3?16769200:N,d),S(k,2503493,f,[-.815,.885,1.095],[.815,.885,1.095],[.724,ne,re],[-.724,ne,re]),S(k,2503744,f,[.818,.897,-1.679],[-.818,.897,-1.679],[-.701,ne,xe],[.701,ne,xe]),n(k,0,.892,-1.691,1.626,.031,.042,g),n(k,0,.892,1.095,1.61,.024,.044,g);for(let fe of[-1,1]){let K=$=>fe*$,ie=($,_e,ce)=>[K($),_e,ce];for(let $ of[-1,1]){let _e=$*1.42,ce=_(fe,_e,O);X.push(ce),W.add(ce.pivot);for(let Se=0;Se<14;Se++){let Ue=Se/14*gi,Ce=(Se+1)/14*gi,Ne=ie(.968,.319+.402*Ho(Ue),_e+.419*ql(Ue)),Be=ie(.968,.319+.402*Ho(Ce),_e+.419*ql(Ce));S(k,N,d,Ne,Be,ie(.961,.756,Be[2]),ie(.961,.756,Ne[2])),r(k,Ne,Be,.029,O?m:3679013,c)}for(let Se of[-1,1])r(k,ie(.968,.319,_e+Se*.419),ie(.948,.223,_e+Se*.427),.026,x);n(k,K(.903),.46,$*2.091,.119,.496,.506,N,c),n(k,K(.964),.568,$*2.069,.023,.061,.421,x),n(k,K(.965),.645,$*2.174,.024,.078,.152,$>0?p:11936798,u),n(k,K(.91),.246,$*2.055,.128,.064,.444,g)}n(k,K(.88),.471,0,.136,.51,2.024,1907488),n(k,K(.927),.234,0,.088,.096,2.048,N,c),n(k,K(.975),.25,0,.011,.036,2.023,x),n(k,K(.946),.493,-.916,.041,.421,.199,N,c);let Te=O?-.292:-.796;O&&(n(k,K(.951),.51,-.649,.027,.475,.673,N,c),n(k,K(.974),.683,-.787,.03,.044,.21,m,c),n(k,K(.971),.558,-.652,.017,.041,.704,g));let ye=new mt,R=e(ye,0,0,0),A=.999-Te;if(ye.position.set(K(.951),0,.999),n(R,0,.514,-A/2,.055,.475,A-.016,N,c),n(R,K(.031),.549,-A/2,.023,.051,A-.02,x),n(R,K(.041),.568,-A/2,.012,.014,A-.01,m,c),n(R,K(.033),.699,-A+.186,.026,.059,.207,g),n(R,K(.05),.716,-A+.186,.026,.021,.189,m,c),n(R,K(.03),.742,-A/2,.013,.019,A-.028,I,c),S(R,N,d,ie(.023,.749,-.015),ie(.023,.749,-A),ie(-.104,.894,-A),ie(-.104,.894,0)),r(R,ie(-.103,.894,-A),ie(-.104,.894,-.002),.042,O?m:g,c),S(R,2241355,f,ie(-.095,.886,-A),ie(-.104,.889,.004),ie(-.227,ne-.041,re-.977),ie(-.219,ne-.041,-A+.023)),r(R,ie(-.104,.895,-A),ie(-.216,ne-.023,-A+.014),.049,g),r(R,ie(-.1,.877,-.061),ie(.092,1.008,-.15),.041,x),n(R,K(.12),1.014,-.154,.181,.113,.111,N,c),n(R,K(.122),1.014,-.214,.157,.088,.021,m,f),s(R),G.push({k:fe,hinge:ye}),S(k,2504260,f,ie(.838,.898,-1.513),ie(.846,.891,Te),ie(.738,ne-.036,Te+.028),ie(.719,ne-.036,xe+.058)),S(k,N,d,ie(.82,.887,-1.71),ie(.856,.887,-1.39),ie(.734,ne,xe+.095),ie(.701,ne+.01,xe-.043)),r(k,ie(.835,.894,1.061),ie(.721,ne,.36+(O?.093:-.072)),.074,N,c),r(k,ie(.751,ne-.018,xe),ie(.751,ne-.018,re+.06),.039,O?m:x,c),r(k,ie(.791,.907,-1.692),ie(.674,ne-.013,xe+.022),.041,x),r(k,ie(.84,.898,-1.62),ie(.84,.898,Te),.042,O?m:g,c),n(k,K(.916),.779,-1.587,.025,.02,1.271,I,c),!O)for(let $=0;$<4;$++)r(k,ie(.849,.923+$*.056,-1.36+$*.091),ie(.854,.923+$*.056,-1.214+$*.091),.03,x);r(k,ie(.53,.87,1.17),ie(.579,.823,2.149),.015,4271400),n(k,K(.425),.673,-.545,.486,.548,.185,3286564).rotation.x=-.19,n(k,K(.425),1.01,-.61,.335,.207,.142,4600878),n(k,K(.425),.447,-.21,.527,.133,.672,4994096),n(k,K(.392),.765,-1.126,.648,.205,.28,2697003)}n(k,0,.889,-.32,1.636,.017,2.638,2301473),n(k,0,.722,.721,1.64,.282,.404,x),n(k,0,.844,.487,1.577,.099,.151,3286817),t(k,T,.406,.834,.271,.871,.871,.861,g).rotation.x=.268;for(let fe of[-1,1]){let K=new mt;if(K.position.z=fe*2.38,K.rotation.y=fe<0?gi:0,n(K,0,.325,0,1.813,.136,.074,x),n(K,0,.429,.016,1.938,.127,.146,O?m:N,c),n(K,0,.446,.09,1.94,.054,.03,g),n(K,0,.502,.087,1.853,.019,.02,m,c),n(K,0,.634,.012,1.847,.232,.033,g),fe===1){for(let ie=0;ie<6;ie++)n(K,0,.563+.027*ie,.039,.76,.011,.012,11512742,c);n(K,0,.64,.041,.073,.12,.02,12884820,c)}for(let ie of[-1,1])if(fe<0){n(K,ie*.585,.637,.032,.615,.169,.04,5707032);for(let Te=0;Te<4;Te++){let ye=.352+Te*.149;n(K,ie*ye,.64,.055,.128,.13,.017,Te===3?15295e3:9704976,u);for(let R=0;R<3;R++)n(K,ie*ye,.599+.04*R,.07,.124,.014,.013,Te===3?16750113:15148818,u)}}else{for(let Te=0;Te<2;Te++)n(K,ie*(.512+.191*Te),.645,.035,.178,.135,.039,16113578,u),n(K,ie*(.512+.191*Te),.65,.057,.14,.088,.009,16773326,u);n(K,ie*.838,.645,.041,.062,.143,.026,p,u)}if(fe<0){let ie=o(256,96,(Te,ye,R)=>{Te.fillStyle="#ffedcd",Te.fillRect(0,0,ye,R),Te.fillStyle="#a4412d",Te.font="bold 17px sans-serif",Te.textAlign="center",Te.fillText("SANTA  VELORA",128,20),Te.fillStyle="#192e49",Te.font="bold 60px sans-serif",Te.fillText("MLZ  "+(180+F),128,77,226),Te.strokeStyle="#514c50",Te.lineWidth=7,Te.strokeRect(0,0,ye,R)});t(K,new Yt,0,.632,.075,.459,.171,1,16777215,new _t({map:ie,vertexColors:!0}));for(let Te of[-1,1]){let ye=t(K,b,Te*.656,.206,.023,.07,.169,.07,m,c);ye.rotation.x=gi/2,t(K,b,Te*.656,.206,.112,.053,.013,.053,g).rotation.x=gi/2}if(!O){for(let Te of[-1,1])n(K,Te*.58,.859,-.22,.065,.132,.113,g);n(K,0,.926,-.22,1.807,.051,.172,N,c).rotation.x=.14}}k.add(K)}s(k);for(let fe of G)k.add(fe.hinge);W.add(k),W.updateWorldMatrix(!0,!0);let me=new mt,pe=new Map,Ae=W.matrixWorld.clone().invert();W.traverse(fe=>{if(!fe.isMesh)return;pe.has(fe.material)||pe.set(fe.material,[]);let K=fe.geometry.clone();K.applyMatrix4(new Ye().multiplyMatrices(Ae,fe.matrixWorld)),pe.get(fe.material).push(K)});for(let[fe,K]of pe){let ie=new lt(Dr(K),fe);ie.castShadow=!fe.isMeshBasicMaterial&&fe!==f,ie.receiveShadow=!0,me.add(ie),K.forEach(Te=>Te.dispose())}i.add(me);let Ve=new _t({color:16726307}),Q=new _t({color:16775640});for(let fe of[-1,1]){let K=new lt(new Gt(.413,.081,.017),Ve);K.position.set(fe*.503,.642,-2.463),k.add(K);let ie=new lt(new Gt(.157,.071,.02),Q);ie.position.set(fe*.331,.344,-2.428),k.add(ie);let Te=C(k,fe*.52,.639,-2.491,1.31,16723730),ye=C(k,fe*.62,.626,2.456,1.36,16768426),R=new lt(new Yt(.835,2.56),new _t({color:16722704,transparent:!0,depthWrite:!1,map:w,blending:Er}));R.rotation.x=-gi/2,R.position.set(fe*.55,.014,-2.95),W.add(R),ge.push({light:K,reverse:ie,red:Te,warm:ye,trail:R})}function Me(fe,K){let ie=K.seat===F,Te=K.door?.id===F?K.door:null;if(W.position.set(fe.x,fe.y,fe.z),W.rotation.y=fe.angle,W.visible=!!(ie||Te),me.visible=!W.visible,me.visible){me.position.copy(W.position),me.rotation.y=fe.angle;return}k.rotation.x=fe.pitch,k.rotation.z=fe.roll,k.position.y=ie?.0025*Ho(K.clock*31)+fe.impact*.013:0;for(let ye of G)ye.hinge.rotation.y=Te&&ye.k===Te.side?-ye.k*1.04*ft(0,.29,Te.f)*(1-ft(.61,1,Te.f)):0;for(let ye of X)ye.pivot.rotation.y=ye.z>0?fe.steer:0,ye.roll.rotation.x=fe.spin;for(let ye of ge)ye.light.visible=ie&&fe.brake,ye.reverse.visible=ie&&fe.gear===-1,ye.red.visible=ye.warm.visible=ye.trail.visible=ie,ye.red.material.opacity=fe.brake?.98:.32,ye.warm.material.opacity=.57,ye.trail.material.opacity=fe.brake?.825:.276}return{base:W,body:k,update:Me}}let z=Ln.map((F,H)=>H?M(H):null);return{list:z,step(F){for(let H=1;H<z.length;H++)z[H].update(F.fleet[H],F)}}}var{cos:Zp,sin:Iy,PI:ni}=Math;function Jp({city:i,group:e,add:t,box:n,bar:r,rod:s,oval:o,sign:a,texture:l,paint:c,lit:u,leaf:h}){let d=1788,f=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,g=M=>M[Math.floor(f()*M.length)],x=11372640,m=1913656,p=16770758,y=5534777,v=new _t({transparent:!0,opacity:.66,depthWrite:!1,vertexColors:!0,map:l(128,128,M=>{let z=M.createRadialGradient(64,64,3,64,64,64);z.addColorStop(0,"rgba(24,16,16,1)"),z.addColorStop(.64,"rgba(24,12,16,.47)"),z.addColorStop(1,"rgba(24,12,16,0)"),M.fillStyle=z,M.fillRect(0,0,128,128)})}),b=new Yt;function T(M,z,F,H){t(i,b,M,.008,z,F,H,1,16777215,v).rotation.x=-ni/2}for(let[M,z]of Wn)T(M,z,2.1,2.55);for(let[M,z]of Ur)T(M,z,1.58,3.55);for(let[M,z]of ar){T(M,z,1.22,1.22);let F=Math.sign(M);for(let D of[.14,.27,.68,.85,5.91,6.37])s(i,M,D,z,D<1?.318:.157,.052,D<1?.318:.157,x,c);let H=e(i,M,0,z,-F*ni/2);n(H,0,2.1,.089,.455,.657,.047,m),z===31||z===-38?a(H,0,2.1,.121,.426,.618,"BUS","#175162","#fff1c6"):a(H,0,2.1,.121,.426,.618,"P","#1e6963","#f5eace")}for(let M of[-1,1]){for(let z of[22.42,11.44,-14.53,-25.1,34.81,-35]){let F=M*5.639;n(i,F,-.107,z,.451,.018,.884,1710882);for(let H=0;H<12;H++)n(i,F,-.09,z-.395+.071*H,.429,.016,.026,6838605,c);for(let H of[-1,1])n(i,F+H*.207,-.093,z,.026,.014,.865,9797994)}for(let z of[-20,17]){let F=e(i,M*5.05,0,z);s(F,0,-.106,0,.678,.025,.678,2499881),s(F,0,-.091,0,.554,.01,.554,6380114);for(let H=-3;H<=3;H++)n(F,0,-.084,H*.058,.46-.054*Math.abs(H),.012,.025,3352626)}for(let z=0;z<264;z++){let F=M*(5.34+f()**1.9*4.4),H=f()*92-46,D=Math.abs(F)<6.13||Math.abs(H-17)<4.5||Math.abs(H+19.75)<4.24?-.099:.009,U=t(i,b,F,D,H,.014+f()*.034,.04+f()*.089,1,g([10380342,12814667,6902316,6436644,8218946,13152123]));U.rotation.order="YXZ",U.rotation.x=-ni/2,U.rotation.y=f()*ni}}for(let[M,z,F,H]of[[-13,11.09,0,"OCEAN  DR"],[13,11.41,0,"PALM  AVE"],[-13,-14.48,ni,"PALM  AVE"],[13,-25.99,0,"MAR\xC9A  ST"]]){let D=-Math.sign(M),U=e(i,M,3.05,z,F),N=D*Zp(F);r(U,[0,.33,0],[N*1.72,.33,0],.053,m),n(U,N*.89,.024,0,1.57,.395,.092,m),a(U,N*.89,.024,.052,1.54,.37,H,"#17493f","#fffddb")}function w(M,z,F,H){n(M,z,.315,F,H,.51,.42,13085573),n(M,z,.56,F,H+.09,.118,.485,p),n(M,z,.617,F,H-.07,.043,.388,4468511);for(let D=0;D<H*18;D++){let U=z+(f()-.5)*(H-.12),N=F+(f()-.5)*.37,I=.22+f()*.487,O=o(M,U,.56+I*.41,N,.181,I,.122,g([2638381,2774327,y,6782258,9741379]));if(O.rotation.z=f()*1.34-.67,O.rotation.x=(N-F)*3.2,D%2===0){let k=g([13643084,16744833,15483703,14703436]);for(let W=0;W<3;W++)o(M,U+Zp(W*2)*.049,.51+I,N+Iy(W*2)*.056,.099,.085,.075,k)}}}let C=new _t({transparent:!0,opacity:.56,blending:Er,depthWrite:!1,vertexColors:!0,side:kt,map:l(128,128,M=>{let z=M.createRadialGradient(64,64,0,64,64,63);for(let[F,H]of[[0,1],[.12,.64],[.36,.27],[.71,.075],[1,0]])z.addColorStop(F,"rgba(255,244,221,"+H+")");M.fillStyle=z,M.fillRect(0,0,128,128)})});function S(M,z,F,H,D,U,N){t(M,b,z,F,H,D,U,1,N,C)}function _([M,z,F,H,D,U],N,I,O,k,W){let j=U==="depot",ge=U==="motel",X=U==="diner";for(let G of[-1,1]){let ne=G*(H/2-.63);if((j||ge||U==="cinema")&&w(N,G*(H/2-2.27),.249,3.01),G===1)for(let re of[.36,.42,.48])n(N,0,re,.031,H,.035,.092,I);let xe=e(N,G*H/2,0,-F/2,G*ni/2);for(let re of[.38,.46,.54,2.75,2.88])n(xe,0,re,.071,F,.063,.071,I);n(xe,-F*.31,1.591,.108,1.39,2.413,.119,5654340),n(xe,-F*.31,1.535,.18,1.229,2.354,.063,I),n(xe,-F*.31+.42,1.39,.249,.09,.19,.09,x,c);for(let re=0;re<7;re++)n(xe,-F*.31,.619+re*.044,.228,.678,.029,.036,m);for(let re of[-1,1])s(xe,re*(F*.5-.51),D*.5,.108,.107,D,.107,x,c);if(j||ge||X||U==="cinema"){let re=ge?"PALMERA":j?"SANTA VELORA":X?"Bluebird":"CINE  MIRAMAR",me=ge?"MOTOR LODGE    \u2022    POOL    \u2022    A/C":j?"INTERCITY    \u2022    TICKETS    \u2022    PARCELS":X?"BURGERS    \u2022    PIE    \u2022    COFFEE":"TWO SHOWS NIGHTLY",pe=ge?"#923544":j?"#224861":X?"#b03437":"#7b2c37";n(xe,1,1.665,.134,6.32,1.845,.156,7950404),a(xe,1,1.88,.221,6.17,1.206,re,pe,"#fff0c8",X||ge?"script":"neon"),a(xe,1,1.031,.221,6.17,.412,me,"#f9d59d",pe)}if(j||ge){let re=k+G*1.28;n(N,re,2.16,.192,.15,.78,.27,m),s(N,re,2.16,.38,.149,.56,.149,16769697,u);for(let me of[-1,1])s(N,re,2.16+me*.3,.38,.211,.098,.211,x,c);S(N,re,2.16,.51,1.1,1.42,16751185)}U!=="bar"&&(n(N,ne,2.11,.425,.158,1.06,.105,m),r(N,[ne,2.12,.42],[ne,2.89,W-.149],.055,x,c))}for(let G=-H/2+.63;G<H/2;G+=1.02)n(N,G,2.83,W/2,.043,.063,W-.024,7557445),(ge||X||U==="cinema")&&(o(N,G,2.89,W+.099,.089,.089,.092,16770743,u),S(N,G,2.89,W+.156,.664,.664,16750650));for(let G=-H/2+1.3;G<H/2;G+=2.1){n(N,G,2.845,.8,.82,.055,.254,8742230,c);let ne=t(N,b,G,2.792,.8,1.44,.78,1,16751445,C);ne.rotation.x=ni/2}if(j)for(let G of[-7.88,1.34,6.65]){let ne=e(N,G,2.474,1.21,-ni/2),xe=G<0?"BAY   3":G<3?"TICKETS":"BAY   2";n(ne,0,0,0,1.554,.412,.092,m);for(let re of[-1,1])s(ne,.52*re,.315,0,.031,.41,.031,x);a(ne,0,0,.049,1.51,.376,xe,"#193d4a","#ffde8d"),a(e(ne,0,0,0,ni),0,0,.049,1.51,.376,xe,"#193d4a","#ffde8d")}if(ge){for(let G of[-7.3,-.8,9.2])for(let ne of[.09,.52,.62,2.53,2.66,2.776])s(N,G,ne,1.35,ne<.56?.44:.288,.052,ne<.56?.44:.288,x,c);for(let G of[-1,1]){let ne=e(N,-5.2+.327*G,6.63,1.54,G*ni/2);for(let xe=-2;xe<3;xe++)S(ne,0,xe*1.2,.09,2.42,2.7,16463400);for(let xe=0;xe<23;xe++)for(let re of[-1,1])o(ne,re*.727,3.07-xe*.277,.112,.063,.063,.063,16771216,u)}}}return{wall:_,alphaShadow:v,glow:C}}function Kp({root:i,horizon:e,group:t,add:n,box:r,bar:s,rod:o,paint:a,lit:l,sign:c}){let u=[];r(e,-100,.06,0,66,.69,211,8416605);for(let f=-68;f<80;f+=7){for(let g of[-1,1])s(e,[-61,2.4,f],[-61,4.71,f+g*1.93],.449,10191472);r(e,-58.1,5.48,f,.179,.743,7.04,10651763),r(e,-58,5.86,f,.142,.159,7.04,5391174),r(e,-61,4.752,f,5.78,.372,7.013,5720395),r(e,-67,.58,f,1.53,.81,7,10783601),r(e,-67.12,1.096,f,.234,.266,7,15845279),f%2&&(s(e,[-58,5.67,f],[-58,9.3,f],.085,4078914),r(e,-58.56,9.31,f,1.16,.124,.165,4078914),r(e,-58.99,9.245,f,.41,.13,.166,16763764,l))}for(let f=-49;f<50;f+=6.5){let g=t(e,-38.5,0,f);r(g,0,-.116,0,1.592,.31,6.51,9198135);for(let x of[-1,1])o(g,.772,.012,x*2.9,.263,2.184,.263,5587511),o(g,.772,1.124,x*2.9,.351,.182,.351,14930875),r(g,-4,-.115,x*2.7,7.08,.32,.527,10776134)}for(let f of[-35,-24,-10,2,11,26,38]){let g=t(i,-44.5,0,f,.28*Math.sin(f));u.push(g);let x=new kn(1,.67,.95,10);n(g,x,0,-.124,0,1.258,1,3.636,16248532,a),o(g,0,.29,0,2.572,.165,7.322,2113614),o(g,0,.417,0,2.441,.122,7.06,16773067),r(g,0,.69,-.38,1.57,.607,2.94,15655114);for(let m of[-1,1])for(let p of[-1,1])r(g,m*.793,.76,p*.51-.48,.031,.241,.91,2503492);o(g,0,4,.34,.074,7.4,.074,12627350),s(g,[0,1.91,.37],[0,1.91,-2.14],.09,11972263);for(let m of[-1,1])s(g,[0,.421,m*3.1],[0,7.34,.34],.023,3682095);r(g,0,7.24,.033,.033,.35,.64,f>0?13189429:2714235)}let h=t(e,-31.74,1.13,17,ni/2);r(h,0,0,0,2.42,.482,.108,7753005),c(h,0,0,.061,2.385,.44,"PELICAN  PIER","#13483f","#fff2c4");for(let f of[-1,1])o(h,.78*f,-.256,0,.067,.91,.067,6046516);let d=function(f){for(let[g,x]of u.entries())x.position.y=.045*Math.sin(f*.72+g*3.1),x.rotation.z=Math.sin(f*.631+g)*.027};return d.boats=u,d}var $t=Math.PI,qn=Math.sin,ii=Math.cos,Yl=(...i)=>new V(...i),$p=i=>new Xe(i),Mn=16772557,kr=2109504,jl=1995124,Ws=13191992;var Dy=8972763;function Qp(i,e,t,n){let r=qp(t),s=8357,o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=P=>P[Math.floor(o()*P.length)];function l(P,q,Y,Z=1){let B=e(P,q);Y(B.getContext("2d"),P,q);let E=new Rs(B);return E.colorSpace=xt,E.wrapS=E.wrapT=Qn,E.repeat.setScalar(Z),E.anisotropy=4,E}let c=new mt;i.add(c);let u=(P,q=0,Y=0,Z=0,B=0)=>{let E=new mt;return P.add(E),E.position.set(q,Y,Z),E.rotation.y=B,E},h=new Rt({vertexColors:!0,roughness:.89}),d=new Rt({vertexColors:!0,roughness:.32,metalness:.18}),f=new Rt({vertexColors:!0,roughness:.18,metalness:.38}),g=new _t({vertexColors:!0}),x=new Rt({vertexColors:!0,side:kt,roughness:.82});Vo(f),Xl(d),n&&(n.colorSpace=xt,n.anisotropy=4);let m=n?Vo(new _t({map:n,vertexColors:!0}),!0):null,p=new ul(.5,0),y=new Gt,v=new Cs(.5,8,6),b=new kn(.5,.5,1,9),T=new kn(.5,.5,1,16),w=new Map;function C(P,q,Y,Z,B,E,ee,oe,se,ve=h){let de=new lt(q,ve);return de.position.set(Y,Z,B),de.scale.set(E,ee,oe),P.add(de),de.tint=se,de}let S=(P,...q)=>C(P,y,...q),_=(P,...q)=>C(P,q[3]<.199?p:v,...q),M=(P,...q)=>C(P,b,...q),z=Yl(0,1,0);function F(P,q,Y,Z,B,E=h){let ee=Yl(...q),oe=Yl(...Y),se=ee.clone().lerp(oe,.5),ve=M(P,se.x,se.y,se.z,Z,ee.distanceTo(oe),Z,B,E);return ve.quaternion.setFromUnitVectors(z,oe.sub(ee).normalize()),ve}function H(P){P.updateWorldMatrix(!0,!0);let q=P.matrixWorld.clone().invert(),Y=new Map,Z=new Ye;P.traverse(B=>{if(!B.isMesh||B.tint===void 0)return;let E=B.geometry,ee=B.material;E.index&&(w.has(E)||w.set(E,E.toNonIndexed()),E=w.get(E));let oe=E.clone();oe.applyMatrix4(Z.multiplyMatrices(q,B.matrixWorld));let se=$p(B.tint),ve=oe.attributes.position.count,de=new Float32Array(ve*3);for(let he=0;he<ve;he++){let Pe=oe.attributes.position.getY(he),Ie=ee.isMeshBasicMaterial?1:.67+.33*nt((Pe+.05)/1.64,0,1);(ee===N||ee===U)&&(Ie=1),de[he*3]=se.r*Ie,de[he*3+1]=se.g*Ie,de[he*3+2]=se.b*Ie}oe.setAttribute("color",new Ut(de,3)),Y.has(ee)||Y.set(ee,[]),Y.get(ee).push(oe)}),P.clear();for(let[B,E]of Y){let ee=Dr(E,!1),oe=new lt(ee,B);oe.castShadow=!B.isMeshBasicMaterial&&B!==f,oe.receiveShadow=!0,P.add(oe),E.forEach(se=>se.dispose())}return P}function D(P,q,Y,Z){for(let B=0;B<Z;B++)P.fillStyle=o()>.5?"rgba(246,215,197,.16)":"rgba(34,24,30,.18)",P.fillRect(o()*q,o()*Y,o()*2+.4,o()*1.75+.3)}let U=new Rt({map:l(512,512,(P,q,Y)=>{P.fillStyle="#48474c",P.fillRect(0,0,q,Y),D(P,q,Y,41500);for(let Z=0;Z<55;Z++)P.fillStyle="rgba(6,23,30,.034)",P.fillRect(o()*q,0,o()*21+2,Y);P.strokeStyle="#312f3466",P.lineWidth=1.5;for(let Z=0;Z<9;Z++){P.beginPath();let B=o()*510,E=o()*500;P.moveTo(B,E);for(let ee=0;ee<20;ee++)P.lineTo(B+=o()*10-4,E+=o()*9-2);P.stroke()}}),roughness:.68,vertexColors:!0}),N=new Rt({map:l(512,512,(P,q,Y)=>{P.fillStyle="#756965",P.fillRect(0,0,q,Y);for(let Z=0;Z<512;Z+=128)for(let B=0;B<512;B+=128)P.fillStyle=a(["#b9a698","#bea99b","#c7b2a1","#c4b5aa","#c1ad9f"]),P.fillRect(Z+1,B+1,126.5,126.5),P.fillStyle="#36282925",P.fillRect(Z+1,B+1,126,2),P.fillRect(Z+1,B+1,2,126),P.fillStyle="#ffedde77",P.fillRect(Z+1,B+126,126,1),P.fillRect(Z+126,B+1,1,126);D(P,q,Y,24500)}),vertexColors:!0});function I(P,q,Y,Z,B,E,ee,oe=5.8){let se=new Yt(Z,B),ve=se.attributes.uv;for(let he=0;he<4;he++)ve.setXY(he,ve.getX(he)*Z/oe,ve.getY(he)*B/oe);let de=C(P,se,q,E,Y,1,1,1,16777215,ee);return de.rotation.x=-$t/2,de}function O(P,q,Y,Z,B,E,ee,oe,se,ve="block"){let de=128,he=Math.max(96,Math.round(de*B/E)),Pe=l(he,de,(Ee,He,ze)=>{Ee.fillStyle=oe,Ee.fillRect(0,0,He,ze),Ee.strokeStyle=se,Ee.lineWidth=ze*.02,Ee.strokeRect(4,4,He-8,ze-8),Ee.fillStyle=se,Ee.textAlign="center",Ee.textBaseline="middle",Ee.font=ve==="script"?"bold italic 84px Georgia, serif":"900 84px Arial, sans-serif",Ee.shadowColor=se,Ee.shadowBlur=ve==="neon"?13:0,Ee.fillText(ee,He*.5,ze*.55,He*.88)}),Ie=new _t({map:Pe,vertexColors:!0});return C(P,new Yt,q,Y,Z,B,E,1,16777215,Ie)}let k=new Rt({vertexColors:!0,roughness:.36,metalness:.12,map:l(128,192,(P,q,Y)=>{let Z=P.createLinearGradient(0,0,0,Y);Z.addColorStop(0,"#527789"),Z.addColorStop(.55,"#304655"),Z.addColorStop(.61,"#efb483"),Z.addColorStop(.71,"#977465"),Z.addColorStop(1,"#243944"),P.fillStyle=Z,P.fillRect(0,0,q,Y),P.fillStyle="#182930ac";for(let B=0;B<q;B+=11)P.fillRect(B,108+o()*30,12,Y);for(let B=0;B<q;B+=14)P.fillStyle="#fff6d51f",P.fillRect(B,0,3,Y);P.fillStyle="#20262e92",P.fillRect(0,0,q,22);for(let B=0;B<52;B+=6)P.fillRect(0,B,q,2);P.fillStyle="#fff0c51f",P.beginPath(),P.moveTo(122,0),P.lineTo(119,111),P.lineTo(28,192),P.lineTo(0,192),P.fill()})});function W(P,q,Y,Z,B,E,ee=Mn,oe=-1,se=0){let ve=oe>=0&&m;if(ve){let de=new Yt,he=de.attributes.uv,Pe=oe%2*.5,Ie=oe<2?.5:0;for(let Ee=0;Ee<4;Ee++){let He=he.getX(Ee),ze=se<0?.103:.233,pt=se<0?.039+(-se-1)*.103:se%2*.247;se>=2&&se%4>1&&(He=1-He),he.setXY(Ee,Pe+.005+pt+ze*He,Ie+.038+he.getY(Ee)*.438)}C(P,de,q,Y,Z+.101,B,E,1,16777215,m);for(let Ee of[-1,1])S(P,q+Ee*(B/2-.022),Y,Z+.135,.05,E+.08,.087,11770999,d),S(P,q,Y+Ee*(E/2-.011),Z+.135,B,.043,.09,11905684,d);for(let Ee=0;Ee<se%4+1;Ee++)S(P,q,Y+E*.455-Ee*.046,Z+.144,B,.026,.072,6835521)}S(P,q,Y,Z,B+.14,E+.16,.17,ee),ve||C(P,new Yt,q,Y,Z+.101,B,E,1,16777215,k),S(P,q,Y,Z+.12,.045,E,.045,3491656),S(P,q,Y+E*.32,Z+.118,B,.04,.05,kr),S(P,q,Y-E/2-.084,Z+.12,B+.27,.14,.29,ee)}r.bind(U,"tarmac"),r.bind(N,"paving");let j=u(c);I(j,0,0,74,114,-.115,U,6);for(let P of[-1,1]){for(let[q,Y]of[[-36,24],[-1.5,28],[35,27]]){let Z=q===-1.5;if(Z){I(j,P*15.535,q,19.07,Y,0,N),I(j,P*30.645,q,2.71,Y,0,N);for(let B of[25.07,29.29])for(let E=0;E<28;E++)S(j,P*B,-.051,q-13.5+E,.157,.165,.989,E<3||E>24?Ws:15391934);for(let B of[25.48,28.88])S(j,P*B,-.107,q,.065,.01,26.8,15655103);for(let B of[-14.81,11.81])for(let E of[-1,1])S(j,P*27.18+E*.88,-.108,B,1.52,.012,.16,15127721);for(let B of[-19.75,17])for(let E=8;E<24;E+=4)S(j,E*P,-.106,B,2.5,.012,.086,16172642)}else I(j,P*19,q,26,Y,0,N);for(let B=-Y/2+.5;B<Y/2;B+=1)S(j,P*6.03,-.049,q+B,.23,.17,.993,Math.abs(B)>Y*.5-3?Ws:15061164);for(let B of[-1,1])S(j,P*(Z?15.535:19),-.05,q+B*Y/2,Z?19.07:26,.14,.17,14993062),Z&&S(j,P*30.645,-.05,q+B*Y/2,2.71,.14,.17,14993062)}S(j,P*.11,-.109,0,.074,.009,109,14920274),P<0&&S(j,P*31.95,.26,0,.35,.68,100,Mn);for(let q=-49;q<49;q+=4)P<0&&S(j,P*31.9,.55,q,.51,1.3,.51,13877411),P<0&&S(j,P*31.9,1.23,q,.61,.09,.61,Mn),Math.abs(q-17)>4&&Math.abs(q+20)>4&&S(j,P*3.71,-.107,q,.095,.01,2.4,14470067);for(let q of[17,-19.75]){for(let Y=0;Y<10;Y++)S(j,-5.45+Y*1.21,-.104,q+P*2.9,.66,.01,1.88,15326409);S(j,P*2,-.102,q+P*4.65,3.8,.01,.28,Mn)}}let ge=l(512,256,(P,q,Y)=>{P.clearRect(0,0,q,Y);for(let Z of[-1,1])for(let B=46;B>=0;B--){let E=(B+.21*o())/48,ee=E*q,oe=(.28+.72*qn($t*(E*.96+.04))**.61)*(1-E**6),se=oe*(95+o()*30),ve=Math.min(511,ee+oe*(44+105*E)),de=128+Z*se;P.fillStyle=a(["#dbd481","#89a361","#cada93","#b8ba6e","#eff0bc"]),P.beginPath(),P.moveTo(ee,128-Z*1),P.quadraticCurveTo(ee+(ve-ee)*.24,128+Z*se*.79,ve,de),P.quadraticCurveTo(ee+16,128+Z*se*.46,ee+14,128-Z*1),P.closePath(),P.fill(),P.strokeStyle="#fff3c780",P.lineWidth=1.16,P.beginPath(),P.moveTo(ee+6,128),P.quadraticCurveTo(ee+15,128+Z*se*.55,ve,de),P.stroke()}P.fillStyle="#efe484",P.beginPath(),P.moveTo(0,122),P.lineTo(q,128),P.lineTo(0,134),P.fill()});ge.wrapS=ge.wrapT=fn,x.map=ge,x.alphaTest=.34,x.roughness=.69,x.shadowSide=kt;let X=new Rt({roughness:.89,vertexColors:!0,map:l(256,256,(P,q,Y)=>{P.fillStyle="#a28469",P.fillRect(0,0,q,Y);for(let Z=0;Z<34;Z++)P.strokeStyle=a(["#54342654","#6c493a6a","#d2aa87ab","#31212160"]),P.lineWidth=1+o()*4,P.beginPath(),P.moveTo(0,Z*8-2),P.bezierCurveTo(56,Z*8+9,173,Z*8-11,q,Z*8-2),P.stroke();D(P,q,Y,15280)})});function G(P,q,Y,Z){let B=o()*$t*2,E=q,ee=Y;for(let Ie=0;Ie<12;Ie++){let Ee=q+(Ie+1)**2*.006*ii(B),He=Y+(Ie+1)**2*.006*qn(B),ze=.421-Ie*.014+.141*Math.exp(-Ie*1.1);F(P,[E,Ie*Z/12-.025,ee],[Ee,(Ie+1)*Z/12+.024,He],ze,a([14532771,15653065,12627352]),X),M(P,E,Ie*Z/12,ee,ze+.01,.048,ze+.01,4468776),E=Ee,ee=He}let oe=[],se=[],ve=[],de=[];for(let Ie=0;Ie<16;Ie++){let Ee=Ie*2.403+B,He=ii(Ee),ze=qn(Ee),pt=(2.18+o()*1.69)*(Z/7.6)**.5,Ft=3.33-Ie*.192,We=1.93+o()*1.01,yt=$p(Ie>13?a([9793595,7951921,5329447]):a([5013332,7510089,6847790,8759128,3627316,6524215,10399312])),Pt=(St,vi=0)=>[E+pt*St*He-vi*ze,Z+Ft*St-We*St*St-.47*Math.abs(vi)+.045*qn(St*12+Ee),ee+pt*St*ze+vi*He],Lt=.54+o()*.29;for(let St=0;St<7;St++){let vi=St/7,eo=(St+1)/7;for(let dr of[-1,1])for(let[L,te]of[[vi,0],[eo,0],[eo,dr],[vi,0],[eo,dr],[vi,dr]]){oe.push(...Pt(L,Lt*te)),ve.push(L,te*.5+.5);let ae=Yl((2*L*We-Ft)/pt*He-.33*ze*dr,1,(2*L*We-Ft)/pt*ze+.33*He*dr).normalize();se.push(...ae.toArray());let ue=.71+L*.45;de.push(yt.r*ue,yt.g*ue,yt.b*ue)}}}let he=new Tt;for(let[Ie,Ee,He]of[["position",oe,3],["normal",se,3],["uv",ve,2],["color",de,3]])he.setAttribute(Ie,new rt(Ee,He));let Pe=new lt(he,x);P.add(Pe),Pe.keep=!0;for(let Ie=0;Ie<6;Ie++)_(P,E+.23*qn(Ie),Z-.29,ee+.23*ii(Ie),.34,.57,.35,6571820);S(P,q,.008,Y,1.08,.015,1.22,7625285);for(let Ie of[-1,1])S(P,q+Ie*.54,.015,Y,.055,.034,1.24,10256480),S(P,q,.015,Y+Ie*.61,1.11,.034,.042,9927002);for(let Ie=0;Ie<13;Ie++){let Ee=$t*2*o(),He=.24+o()*.19,ze=_(P,q+He*qn(Ee),.067,Y+He*ii(Ee),.116,.19+o()*.15,.085,a([4807969,6713651,4477988,3560229]));ze.rotation.z=-qn(Ee)*.96,ze.rotation.x=ii(Ee)*.96}}for(let[P,q]of Wn)G(j,P,q,5.9+o()*4.1);for(let[P,q]of ar){let Y=Math.sign(P);M(j,P,3.3,q,.13,6.6,.13,4801354),M(j,P,.42,q,.28,.84,.28,kr),F(j,[P,6.5,q],[P-Y*2.1,7.2,q],.085,4406849),S(j,P-Y*2.25,7.17,q,.92,.19,.38,kr),S(j,P-Y*2.25,7.06,q,.83,.08,.32,16767892,g)}for(let P=-49;P<53;P+=17){M(j,11.3,4.76,P,.21,9.52,.21,5652018),S(j,11.3,8.94,P,2.29,.17,.14,3813425);for(let q of[10.5,11.56,12.05])for(let Y=0;Y<9;Y++){let Z=B=>[q,9.08-.65*qn(B*$t/9),P+B*17/9];F(j,Z(Y),Z(Y+1),.023,2695466)}}for(let[P,q]of Ur){let Y=u(j,P,0,q,Math.sign(P)*$t/2);for(let Z=0;Z<4;Z++)S(Y,0,.49,.15*Z-.22,2.1,.07,.13,11497803),Z<3&&S(Y,0,.65+Z*.15,-.28,2.1,.121,.055,11365705);for(let Z of[-.78,.78])S(Y,Z,.25,0,.09,.49,.55,jl),S(Y,Z,.71,-.32,.08,.7,.07,jl)}function ne(P,q,Y){S(P,q,.32,Y,.97,.64,1.13,14270888),S(P,q,.65,Y,1.09,.12,1.25,Mn);for(let Z=0;Z<21;Z++){let B=(o()-.5)*.81,E=o()-.5,ee=_(P,q+B,.95,Y+E,.28,.43+o()*.46,.242,a([6780485,2971968,5341278]));ee.rotation.z=-B*1.9,ee.rotation.x=E*1.3,Z%3===0&&_(P,q+B,1.26,Y+E,.165,.19,.166,16141143)}}let xe={motel:[16167061,2853005,"PALMERA","#125b61","#ffffbd"],depot:[15256994,2383213,"SANTA VELORA  \u2022  BUS","#153851","#ffde89"],bar:[7386800,15033425,"LA PERLA","#b3392c","#fbe2ae"],club:[14792040,3362936,"CASA DEL SOL","#25425b","#ffd283"],cinema:[14277561,12800841,"CIN\xC9 MIRAMAR","#892c39","#ffeba3"],diner:[6926269,9776957,"Bluebird","#ac3739","#ffdc90"],shop:[15571834,3687513,"MAR\xC9A   \u2022   RECORDS","#282438","#ffc89a"]},re=Jp({city:j,group:u,add:C,box:S,bar:F,rod:M,oval:_,sign:O,texture:l,paint:d,lit:g,leaf:x});function me(P){let[q,Y,Z,B,E,ee]=P,oe=Math.sign(q),se=u(j,q-oe*Z/2,0,Y,-oe*$t/2),[ve,de,he,Pe,Ie]=xe[ee];S(se,0,E/2,-Z/2,B,E,Z,ve,r.plaster),S(se,0,E-.2,-Z/2,B+.41,.29,Z+.49,de);for(let We of[.16,3.15,E-.57,E+.1])S(se,0,We,-Z/2,B+.28,.17,Z+.25,Mn);for(let We=0;We<4;We++){let yt=o()*(B-3)-B/2+1.5;S(se,yt,E+.36,-3-o()*6,1.5,.84,1.94,10262160)}for(let We=4.83;We<E-1;We+=2.74){let yt=Math.floor(B/2.9);for(let Pt=0;Pt<yt;Pt++){let Lt=B*((Pt+.5)/yt-.5);if(W(se,Lt,We,0,1.7,1.59),ee==="motel"||ee==="club"){S(se,Lt,We-.31,.76,2.83,.07,.09,de);for(let St=-1.38;St<1.46;St+=.3)S(se,Lt+St,We-.69,.76,.048,.78,.05,de);S(se,Lt,We-1.11,.42,3.14,.21,1.01,Mn)}else if(Pt%2===1){S(se,Lt,We-.66,.25,.82,.39,.45,10656913);for(let St=0;St<5;St++)S(se,Lt,We-.78+.056*St,.49,.66,.032,.01,5525068)}}for(let Pt of[-1,1])for(let Lt=0;Lt<4;Lt++){let St=u(se,Pt*B/2,0,-1.7-Lt*2.94,Pt*$t/2);W(St,0,We,0,1.65,1.69)}}let Ee=ln[ee],He=Ee?(Ee.z-Y)*oe:0,ze={shop:1,diner:0,bar:0,motel:2,depot:3}[ee]??-1,pt=Math.floor(B/2.31);for(let We=0;We<pt;We++){let yt=B*((We+.5)/pt-.5);Math.abs(yt-He)>2.02&&W(se,yt,1.65,0,B/pt-.27,2.13,Mn,ee==="motel"&&Math.abs(yt-He)>5?-1:ze,ee==="motel"?yt<He?-1:-4:We)}S(se,He,1.38,.13,2.29,2.73,.26,de);for(let We of[-1,1])W(se,He+We*.49,1.6,.25,.77,1.87,kr,ze,We<0?-2:-3),F(se,[He+We*.17,.89,.41],[He+We*.17,1.42,.41],.052,Mn);let Ft=ee==="depot"?2.78:1.75;re.wall(P,se,de,ve,He,Ft),S(se,0,2.96,Ft/2,B+.13,.22,Ft,de);for(let We of[0,.14])S(se,0,2.9+We,Ft+.03,B+.19,.047,.09,We?Dy:16756330,g);for(let We=-B/2+1.3;We<B/2;We+=2.1)S(se,We,2.811,.8,.69,.037,.19,16768407,g);S(se,He,3.59,.36,Math.min(B-.6,9.7)+.21,1.23,.57,de),O(se,He,3.59,.664,Math.min(B-.6,9.7),1.08,he,Pe,Ie,ee==="diner"?"script":"neon");for(let We of[-1,1]){let yt=We*(B/2-.46);S(se,yt,1.53,.1,.63,3.06,.53,de);for(let Pt=0;Pt<4;Pt++)S(se,yt,2.17+Pt*.192,.4,.65,.045,.045,Mn)}if(ee==="diner"&&(ne(se,4.1,.68),ne(se,-3.4,.68)),ee==="motel"){for(let yt of[-7.3,-.8,9.2])M(se,yt,1.5,1.35,.24,3,.24,de),M(se,yt,.27,1.35,.42,.55,.42,Mn);let We=u(se,-5.2,0,1.54);S(We,0,6.63,0,.43,6.62,1.73,Ws);for(let yt of[-1,1]){let Pt=u(We,.23*yt,6.63,0,yt*$t/2);S(Pt,0,0,0,1.7,6.43,.101,10366776);for(let Lt of[-1,1])S(Pt,.79*Lt,0,.07,.055,6.35,.055,16767880,g);for(let Lt=0;Lt<5;Lt++)O(Pt,0,2.4-1.2*Lt,.085,1.13,1.13,"MOTEL"[Lt],"#9c2735","#ffe1a3","neon")}O(se,2.12,1.82,.33,1.51,.67,"VACANCY","#582c3b","#ff9772","neon")}}or.forEach(me);let pe=u(j,11.15,0,-10.52,-$t/2);S(pe,0,1.25,-.43,1,2.5,.18,jl),S(pe,0,2.32,0,1.06,.4,1.02,Mn),O(pe,0,2.31,.53,.98,.31,"PHONE","#265785","#ffffff");for(let P of[-.465,.465])S(pe,P,1.09,0,.055,2.18,.97,4228758,f),S(pe,P,1.1,.46,.085,2.2,.09,Mn);S(pe,0,1.32,-.24,.49,.81,.3,kr),S(pe,0,1.29,-.079,.25,.26,.06,9870756),F(pe,[-.21,1.15,.06],[-.21,1.56,.06],.104,Ws);let Ae=Xp({city:j,group:u,add:C,box:S,bar:F,rod:M,oval:_,sign:O,pane:W,paint:d,lit:g,glass:f,surf:r,floor:I,roadMat:U,paving:N,palm:G,windows:k,random:o,bake:H}),Ve=[];j.traverse(P=>{P.keep&&(P.updateWorldMatrix(!0,!1),Ve.push(P.geometry.clone().applyMatrix4(P.matrixWorld)))}),H(j);let Q=new lt(Dr(Ve),x);Q.castShadow=!0,j.add(Q);let Me=u(c),fe=[0,1,2].map(P=>{let q=l(768,768,(Y,Z,B)=>{Y.fillStyle=["#e9d8bd","#76868e","#edc1a8"][P],Y.fillRect(0,0,Z,B);for(let E=0;E<8;E++){let ee=96*E;for(let oe=0;oe<12;oe++){let se=64*oe,ve=[7,2,12][P],de=[60,87,53][P],he=64-ve*2;Y.fillStyle="#192327",Y.fillRect(se+ve-2,ee+4,he+4,de+6);let Pe=o()<(P===1?.097:.17),Ie=Y.createLinearGradient(se,ee,se+12,ee+de);if(Ie.addColorStop(0,Pe?"#f9d99e":a(["#314553","#1c3246","#39546d","#425162"])),Ie.addColorStop(1,Pe?"#f2945d":a(["#c28f68","#678698","#79909d","#485666"])),Y.fillStyle=Ie,Y.fillRect(se+ve,ee+7,he,de-1),Y.fillStyle=Pe?"#783e32aa":"#eee5d043",o()<.66&&Y.fillRect(se+ve,ee+6,he,o()*de*.91),Y.fillStyle="#162837ad",Y.fillRect(se+32,ee+4,2,de+4),P!==1){if(Y.fillStyle="#584d47ab",Y.fillRect(se,ee+76,64,5),Y.fillStyle="#fff4c997",Y.fillRect(se,ee+81,64,3),P===2){Y.fillStyle="#4b5553",Y.fillRect(se,ee+51,64,3);for(let Ee=0;Ee<64;Ee+=8)Y.fillRect(se+Ee,ee+53,2,23)}}else Y.fillStyle="#fff6d8a4",Y.fillRect(se,ee,2,96)}}});return new _t({map:q,vertexColors:!0})});function K(P,q,Y,Z,B,E){let ee=fe[E%3],oe=a([15061956,11190229,15518651,11909059,15254441]),se=new Gt(Y,B,Z),ve=se.attributes.uv;for(let de=0;de<24;de++){let he=de<8?Z:Y;ve.setXY(de,(ve.getX(de)*Math.round(he/1.49)+E%5)/12,ve.getY(de)*Math.max(3,Math.floor(B/2.87))/8)}if(C(Me,se,P,B*.5,q,1,1,1,oe,ee),S(Me,P,B+.19,q,Y+.33,.42,Z+.33,14796729),S(Me,P,B+.79,q,Y*.67,1.4,Z*.54,10191483),E%4===0&&(M(Me,P,B+2.69,q,.13,4.52,.13,kr),S(Me,P,B+5,q,.2,.26,.2,16727332,g)),E%3!==1)for(let de of[-1,1])for(let he of[-1,1])S(Me,P+Y*.483*de,B/2,q+Z*.478*he,Y*.055,B,Z*.091,13287858);else E%2===1&&S(Me,P+Y*.14,B*.44,q+Z*.52,Y*.55,B*.88,Z*.13,8557207)}for(let P of[-1,1]){for(let q=0;q<36;q++){let Y=P*(172+o()*54),Z=o()*165-82;P<0&&(Y=-76-o()*38);let B=6+o()**2*37,E=5+o()*9,ee=6+o()*9;K(Y,Z,E,ee,B,q)}for(let q=0;q<20;q++){let Y=(q%10-4.5)*10+o()*4-2,Z=P*(62+Math.floor(q/10)*16+o()*6),B=(q<10?7:13)+o()**1.8*25,E=5+o()*6;P<0&&Y>8&&Y<33&&(B*=.44),q===4&&(B=34),K(Y,Z,E,8,B,q+1)}for(let q=0;q<10;q++)ie(P<0?-36:164,q*11-53)}function ie(P,q){M(Me,P,4,q,.3,8,.29,6046264);for(let Y=0;Y<7;Y++)_(Me,P+qn(Y),8,q+ii(Y),3.7,.74,1.3,4613451).rotation.y=Y}for(let P of[-1,1])for(let q=0;q<14;q++)K(59+q*9,P*(61+o()*6),8.65,11,8+o()*31,q);for(let P of[-1,1])S(Me,101,-.12,56*P,122,.27,13,11835523);S(Me,0,-.12,56,97,.27,12,11835523),S(Me,0,-.12,-56,97,.27,12,11835523);for(let P of[-49.5,49.5])for(let q=-30;q<32;q+=3.8){S(Me,q,.57,P,3.5,.3,.2,16773071);for(let Y of[-1,1])S(Me,q+Y,.4,P,.21,.9,.2,kr),S(Me,q+Y*.53,.57,P,.78,.31,.22,13912883)}for(let P=-67;P<80;P+=7)S(Me,-61,1.6,P,1.45,7,1.34,10589321),S(Me,-61,5,P,6,.71,7.05,12099737);let Te=Kp({root:c,horizon:Me,group:u,add:C,box:S,bar:F,rod:M,paint:d,lit:g,sign:O});for(let P of Te.boats)H(P);let ye=new Rt({map:l(512,512,(P,q,Y)=>{P.fillStyle="#367b88",P.fillRect(0,0,q,Y);for(let Z=0;Z<6900;Z++)P.fillStyle=o()>.36?"#12274326":"#fcd69956",P.fillRect(o()*512,o()*512,o()*25+1,o()*1.9+.3)}),vertexColors:!0,roughness:.36});I(Me,-73,0,86,200,-.55,ye,13),H(Me),Me.children.forEach(P=>P.castShadow=!1);let R=Yp(r.map);c.add(R);let A=j.children.filter(P=>P.material===N||P.material===U||P.material===re.alphaShadow);A.forEach(P=>P.castShadow=!1);let $=[],_e=new _t({transparent:!0,opacity:.83,depthWrite:!1,vertexColors:!0,map:l(128,128,(P,q,Y)=>{let Z=P.createRadialGradient(64,64,5,64,64,64);Z.addColorStop(0,"rgba(8,6,12,1)"),Z.addColorStop(.55,"rgba(13,9,16,.91)"),Z.addColorStop(1,"rgba(13,9,16,0)"),P.fillStyle=Z,P.fillRect(0,0,q,Y)})}),ce=12174022,Se=1513501,Ue=1446935,Ce=new kn(.5,.5,1,t?16:24);function Ne(P,q,Y,Z,B,E,ee=1){let oe=C(P,new Yt,q,E,Y,Z,B,1,16777215,_e);oe.rotation.x=-$t/2}function Be(P,q,Y,Z){let B=[],E=[],ee=([ve,de,he,Pe,Ie,Ee=0])=>[[-de+Ie,ve-Ee,he],[de-Ie,ve-Ee,he],[de,ve,he-Ie],[de,ve,Pe+Ie],[de-Ie,ve,Pe],[-de+Ie,ve,Pe],[-de,ve,Pe+Ie],[-de,ve,he-Ie]],oe=ee(q[0]);for(let ve=1;ve<q.length;ve++){let de=ee(q[ve]);for(let he=0;he<8;he++){let Pe=(he+1)%8;B.push(...oe[he],...oe[Pe],...de[Pe],...oe[he],...de[Pe],...de[he]),E.push(0,0,1,0,1,1,0,0,1,1,0,1)}oe=de}for(let ve=1;ve<7;ve++)B.push(...oe[0],...oe[ve],...oe[ve+1]),E.push(0,0,1,0,1,1);let se=new Tt;se.setAttribute("position",new rt(B,3)),se.setAttribute("uv",new rt(E,2)),se.computeVertexNormals(),C(P,se,0,0,0,1,1,1,Y,Z)}function je(P,q,Y,Z,B){let E=u(c,P,-.105,q,Z===1?0:$t),ee=Y==="bus",oe=[9516076,8829866,2179416,15381098,12869188,4092775][Y]??13878960,se=ee?2.36:1.93,ve=ee?10.46:4.85;if(Ne(E,0,0,se*1.67,ve*1.39,.006),S(E,0,.389,0,se-.27,.29,ve-.19,Se),ee){Be(E,[[.42,1.1,5.08,-5.08,.22],[.55,1.19,5.23,-5.23,.16],[1.68,1.19,5.23,-5.23,.16],[2.98,1.136,5.11,-5.11,.16],[3.17,1.02,5,-5,.26]],oe,d),Be(E,[[1.81,1.202,5.24,-5.24,.17],[2.73,1.164,5.16,-5.16,.18]],1654875,f);for(let de=-5;de<=5;de++)S(E,0,2.25,de*.985,2.394,1.01,.087,13745043,d);for(let[de,he]of[[1.12,Ws],[1.365,jl],[2.91,Ws]])S(E,0,de,0,se+.061,.19,ve-.14,he,d);for(let de of[-1,1]){let he=u(E,de*1.2,0,0,de*$t/2);for(let Pe=0;Pe<5;Pe++){S(he,0,.62+Pe*.07,.021,5.816,.027,.02,ce,d);for(let Ie of[-1,1])S(he,Ie*4.49,.62+Pe*.07,.021,1.07,.027,.02,ce,d)}for(let Pe=-4;Pe<5;Pe++)S(he,Pe,1.71,.017,.025,.085,.033,Se);for(let Pe of[-3,0,3])S(he,Pe,1.28,.032,.016,.79,.017,Se);for(let Pe of[-4.75,-1.75,1.75,4.75])S(he,Pe,3.012,.003,.138,.068,.075,16750644,g);O(he,.19,1.57,.026,2.86,.22,"S A N T A   V E L O R A","#d3c6ae","#32445d");for(let Pe of[-4.54,4.54])O(he,Pe,1.58,.024,.52,.21,"4108","#d3c6ae","#30455c");for(let Pe of[-1,1])F(E,[de*1.25,1.76,Pe*4.74],[de*1.28,1.96,Pe*4.91],.042,ce,d)}S(E,0,3.23,-1,1.6,.24,2.2,7106672),O(E,0,2.94,ve/2+.043,1.78,.41,"MIRALUZ","#202435","#ffb54d")}else{let de=Y%2?.02:-.053;Be(E,[[.34,.863,2.29,-2.31,.17],[.53,.951,2.418,-2.413,.098],[.83,.973,2.41,-2.41,.096],[.94,.935,2.37,-2.36,.135,.067],[1.005,.838,1.1,-1.76,.141]],oe,d),Be(E,[[.964,.873,1.07,-1.74,.083],[1.472+de,.756,.399,-1.202,.08]],2110278,f),Be(E,[[1.449+de,.786,.447,-1.25,.126],[1.505+de,.75,.386,-1.169,.18],[1.532+de,.671,.26,-1.064,.19]],Y===3?16772557:oe,d);for(let he of[-1,1]){F(E,[he*.816,.974,1.08],[he*.713,1.49+de,.384],.059,ce,d),F(E,[he*.821,.976,-1.7],[he*.733,1.47+de,-1.195],.136,oe,d),F(E,[he*.881,.98,-.28],[he*.756,1.47+de,-.28],.059,Se);for(let Pe of[-1.46,-.28,.96])S(E,he*.968,.686,Pe,.014,.543,.02,3156524);for(let Pe of[-1.12,-.128])S(E,he*.982,.869,Pe,.043,.039,.18,ce,d);S(E,he*.958,.429,0,.028,.04,4.42,ce,d),S(E,he*.969,.71,0,.018,.032,4.61,ce,d),S(E,he*.885,1.005,-.35,.037,.036,2.66,ce,d),S(E,he*1.008,1.09,.814,.176,.117,.118,oe,d),S(E,he*1.012,1.098,.752,.154,.095,.032,ce,f),F(E,[he*.825,.978,.82],[he*.972,1.089,.83],.04,Se)}}for(let de of[-1,1]){let he=de*ve*.5;S(E,0,.491,he,se-.06,.161,.14,ce,d),S(E,0,.491,he+de*.077,se-.09,.038,.025,Se),S(E,0,.737,he,se-.164,.283,.072,Se);for(let Pe=0;Pe<5;Pe++)S(E,0,.653+Pe*.046,he+de*.044,.83,.016,.028,ce,d);S(E,0,.485,he+de*.091,.423,.157,.021,Mn);for(let Pe=-2;Pe<=2;Pe++)S(E,.058*Pe,.481,he+de*.107,.033,.081,.013,2507862);for(let Pe of[-1,1]){for(let pt=0;pt<2;pt++)S(E,Pe*(.546+pt*.187),.756,he+de*.055,.159,.128,.04,de===1?16772548:13908517,g);S(E,Pe*.737,.637,he+de*.057,.21,.046,.026,16755522,g);let Ie=de*(ee?3.43:1.557),Ee=se*.49,He=(pt,Ft,We,yt,Pt,Lt)=>{let St=C(E,Ce,Pe*pt,Ft,Ie,We,yt,We,Pt,Lt);St.rotation.z=$t/2},ze=ee?.452:.338;He(Ee-.061,ze,ze*2,.24,Ue),He(Ee+.052,ze,ze*1.34,.046,ce,d),He(Ee+.08,ze,ze*1.14,.026,4539216),He(Ee+.105,ze,ze*.72,.033,12303791,d);for(let pt=0;pt<6;pt++)S(E,Pe*(Ee+.099),ze+ze*.424*qn(pt*$t/3),Ie+ze*.424*ii(pt*$t/3),.042,.035,.038,ce,d);Ne(E,Pe*(Ee-.054),Ie,.72,1.16,.01)}}H(E),B&&$.push({x:P,z:q,g:E,dir:Z,speed:5.7+o()*2.2,v:0})}je(Ln[0][0],Ln[0][1],"bus",-1,!1);let be=jp({root:c,group:u,add:C,box:S,bar:F,oval:_,bake:H,texture:l,footprint:Ne,shell:Be,paint:d,lit:g,sign:O,mobile:t});for(let P=0;P<8;P++)je((P%2?-1.85:1.85)+(P<4?0:P<6?52:96),-42+P%4*26,P%6,P%2?-1:1,!0);let $e=[],qe=new kn(.49,.39,1,8),Ze=new kn(.48,.408,1,8);function ke(P,q,Y,Z){let B=u(c,P,0,q,Y===1?0:$t),E=[],ee=a([11102791,13867121,7946028,12418135]),oe=a([13066566,4292231,15522994,7219517,14929086,2965330]),se=a([2376033,4207672,10648144,3358799]),ve=a([2104346,4404010,8935226,2498591]),de=a([11838871,3615785,1778994]),he=u(B),Pe=.94+.112*o(),Ie=.9+o()*.22;B.scale.set(Ie,Pe,Ie),_(he,0,1.207,0,.427,.647,.263,oe),_(he,0,1.347,0,.484,.237,.267,oe),C(he,qe,0,1.146,0,.423,.419,.27,oe),_(he,0,.925,0,.365,.249,.28,se),M(he,0,.981,0,.365,.046,.265,3615006),S(he,0,.978,.139,.065,.042,.016,11964242),M(he,0,1.447,0,.142,.25,.143,ee),M(he,0,1.437,0,.215,.044,.204,oe),_(he,0,1.611,.013,.213,.282,.235,ee),_(he,0,1.559,.033,.179,.185,.187,ee);for(let ze of[-1,1])_(he,ze*.043,1.615,.118,.026,.014,.017,3153695),_(he,ze*.044,1.633,.113,.046,.01,.025,ve),_(he,ze*.104,1.595,.012,.034,.057,.044,ee),F(he,[ze*.084,1.424,.076],[ze*.025,1.33,.142],.031,16177320);if(_(he,0,1.586,.129,.036,.059,.044,ee),_(he,0,1.532,.116,.047,.012,.014,8405044),_(he,0,1.702,-.007,.242,.158,.253,ve),_(he,0,1.645,-.075,.222,.21,.128,ve),Z%3===0)_(he,0,1.531,-.106,.252,.363,.19,ve),_(he,.101,1.524,-.046,.058,.279,.115,ve);else if(Z%3===1)_(he,0,1.714,.01,.254,.14,.261,1386809),_(he,0,1.68,.125,.23,.033,.221,1386809);else for(let ze=0;ze<7;ze++)_(he,.091*qn(ze),1.726+.021*ii(ze),.073*ii(ze),.116,.122,.105,ve);Z%2===0&&(F(he,[.151,1.414,-.046],[-.182,.933,-.102],.033,4665382),F(he,[.151,1.414,.032],[-.168,.933,.142],.033,4665382),_(he,-.185,.854,.036,.106,.219,.311,7289385)),H(he);for(let ze of[-1,1]){let pt=u(B,ze*.091,.923,0),Ft=u(B,ze*.232,1.367,0);C(pt,qe,0,-.214,0,.181,.423,.202,se),_(pt,0,-.411,.004,.144,.139,.148,se),H(pt);let We=u(pt,0,-.415,0);C(We,Ze,0,-.209,0,.141,.403,.163,se),_(We,0,-.437,.039,.127,.118,.279,de),_(We,0,-.478,.039,.134,.043,.288,2301473),H(We),C(Ft,qe,0,-.099,0,.164,.183,.16,oe),_(Ft,0,-.04,0,.167,.195,.18,oe),M(Ft,0,-.246,0,.092,.133,.103,ee),_(Ft,0,-.312,0,.094,.108,.102,ee),C(Ft,qe,0,-.432,.045,.099,.272,.096,ee).rotation.x=-.304,_(Ft,0,-.596,.102,.069,.154,.087,ee),H(Ft),E.push({k:ze,leg:pt,arm:Ft,shin:We})}let Ee=.78+o()*.57,He=u(B);Ne(He,0,0,.744,.812,.014),H(He),$e.push({x:P,z:q,g:B,dir:Y,speed:Ee,limbs:E,body:he}),t&&A.push(B)}for(let P=0;P<10;P++)ke((P%2===0?-1:1)*(7.9+o()*1.8),-43+P*9,P%3?-1:1,P);for(let[P,q]of[45.4,58.4,89.3,102.6,148.4].entries())ke(q,-28+P*13,P%2?1:-1,P+10);function Oe(P,q,Y,Z){Ae[0].visible=Y.x<154,Ae[1].visible=Y.x>(t?0:-20),R.position.set(Y.x,0,Y.z),Te(q),ye.map.offset.set(q*.008,q*.003),be.step(Z);for(let B=0;B<$.length;B++){let E=Z.traffic[B];$[B].g.position.z=$[B].z=E.z}for(let B of $e){Math.abs(B.z)>46&&(B.dir=B.z>0?-1:1),B.z+=P*B.dir*B.speed;let E=q*4.86*B.speed+B.x,ee=qn(E),oe=Math.abs(Y.z-B.z),se=B.x-Y.x,ve=Math.sign(se||1)*Math.max(0,1-Math.max(0,oe-(Z.seat?3.5:1.6))/1.8)*Math.max(0,(Z.seat?2.16:1.26)-Math.abs(se));B.g.position.set(B.x+ve,lr(B.x,B.z)<0?-.105:0,B.z),B.body.rotation.y=.097*ee,B.body.position.y=-.018+.016*ii(E*2),B.g.visible=(!t||oe<33)&&(oe>3.9||Math.abs(B.g.position.x-Y.x)>.84),B.g.rotation.y=B.dir>0?0:$t;for(let de of B.limbs){let he=.045+.56*Math.max(0,ii(E)*de.k)**1.68;de.arm.rotation.x=ee*de.k*.33-.074,de.leg.rotation.x=-ee*de.k*.384-.48*he,de.shin.rotation.x=he}}}return{root:c,tick:Oe,pool:be,traffic:$,excluded:A,reflect:r.reflect,resize:r.resize}}var{abs:im,min:rm,max:qs,sin:bn,cos:cr,sqrt:sm,hypot:Ny,PI:Xs}=Math,om=2*Xs,xi=(...i)=>new V(...i),ur=()=>new Ht,Uy=i=>Math.atan2(bn(i),cr(i)),Oy=[[-.044,.097],[-.031,.102],[-.007,.107],[.104,.111],[.13,.112],[.165,.11],[.184,.107],[.206,.102],[.224,.09]];function Go(i){let e=-1;for(let[t,n]of Oy)e=qs(e,n*cr(i)+t*bn(i));return e+.002}function em(i,e,t){let n=i["Cuisse"+e],r=i["Jambe"+e],s=i["Pied"+e],o=i["Orteils"+e],a=d=>d.getWorldPosition(xi()),l=a(r).sub(a(n)),c=a(s).sub(a(r)),u=l.length(),h=c.length();return{a:n,b:r,c:s,d:o,side:t,l:u,r:h,upper:l.normalize(),lower:c.normalize(),start:a(n).sub(a(i.Bassin)),q1:n.getWorldQuaternion(ur()),q2:r.getWorldQuaternion(ur()),q3:s.getWorldQuaternion(ur()),lock:!1,plant:xi(),target:xi(),hip:xi(),knee:xi(),ground:0,foot:xi(),yaw:0,roll:0,phase:0}}var Vr=xi(),Zl=xi(),tm=xi(),Hh=ur(),Gh=ur(),nm=ur(),Wh=ur(),am=new Ki;function Fy(i,e){let{a:t,b:n,c:r,upper:s,lower:o,l:a,r:l,target:c,hip:u,knee:h,side:d}=i;Vr.subVectors(c,u);let f=nt(Vr.length(),im(a-l)+1e-4,a+l-2e-4);Vr.normalize(),Zl.set(.087*d,0,1),Zl.addScaledVector(Vr,-Zl.dot(Vr)).normalize();let g=(a*a-l*l+f*f)/(2*f);h.copy(u).addScaledVector(Vr,g).addScaledVector(Zl,sm(qs(a*a-g*g,0))),c.copy(u).addScaledVector(Vr,f),Hh.setFromUnitVectors(s,tm.subVectors(h,u).normalize()).multiply(i.q1),Gh.setFromUnitVectors(o,tm.subVectors(c,h).normalize()).multiply(i.q2),nm.setFromEuler(am.set(i.roll,i.yaw,0,"YXZ")).multiply(i.q3),t.quaternion.copy(Wh.copy(e).invert()).multiply(Hh),n.quaternion.copy(Wh.copy(Hh).invert()).multiply(Gh),r.quaternion.copy(Wh.copy(Gh).invert()).multiply(nm)}function By(i,e,t){let n=i.side,r=t.pace,s=t.effort,o=e.angle,a=(t.phase+(n===1?0:.5))%1,l=t.duty,c=t.stride*l,u=c*vt(.421,.342,r),h=u-c,d=a/l,f=ft(.56,1,d),x=-.207*(1-ft(0,.255,d))*(1-r*.66)+(.946+.164*r)*f,m=u-t.stride*a,p=0,y=a<l;if(!y){let H=(a-l)/(1-l),D=ft(.025,.878,H);m=vt(h,u,D)-.033*bn(om*H),x=(.946+.164*r)*(1-ft(.09,.74,H))-.207*(1-r*.66)*ft(.62,.95,H),p=(.092+.197*r)*bn(Xs*H)**1.17*(1+.47*cr(Xs*H)),m-=.137*r*bn(Xs*H)**1.52}let v=n*vt(.143,.086-.021*r,s);m=vt(.006,m,s),p*=s,x*=s;let b=cr(o),T=bn(o),w=n*.035*s,C=e.x+v*b+m*T,S=e.z-v*T+m*b;if((!y||t.airborne||s<.36||a<i.phase-.2)&&(i.lock=!1),y&&s>=.36&&!t.airborne){i.lock||(i.plant.set(C,0,S),i.lock=!0,i.heading=o);let H=Uy(i.heading-o),D=Ny(C-i.plant.x,S-i.plant.z),U=ft(.36,.9,s)*(1-ft(.12,.54,im(H)))*(1-ft(.061,.21,D));C=vt(C,i.plant.x,U),S=vt(S,i.plant.z,U),v=nt((C-e.x)*b-(S-e.z)*T,n===1?.036:-.23,n===1?.23:-.036),m=(C-e.x)*T+(S-e.z)*b,w+=H*U}i.phase=a;let _=.109*bn(x)+(x>0?.184:-.024)*(1-cr(x));m+=_;let M=n*t.leg,z=Fi(e.x+v*b+m*T,e.z-v*T+m*b,e.home);if(!e.home)for(let H of[-.045,.115,.194]){let D=m+H;z=qs(z,Fi(e.x+v*b+D*T,e.z-v*T+D*b))}y||(p+=s*.038*bn(Xs*(a-l)/(1-l)));let F=z-t.y+Go(x)+p;if(t.airborne){let H=t.travel,D=ft(0,.29,H),U=ft(.62,1,H),N=D-U,I=ft(.35,3.8,t.jumpSpeed),O=!!t.vault,k=O?ft(.015,.274,H)*(1-ft(.69,.967,H)):N,W=M===1,j=O?W?.285:-.053:W?.078+I*.232:-.132-I*.252,ge=n===t.leg?.244:-.121,X=O?W?.192:.73:W?.035:.89;if(x=vt(vt(x,0,U),X,D-U),m=vt(vt(m,ge*(.5+.45*I),U),j,D-U),v=vt(v,n*(O?.154:.125),N),O){let G=ft(0,.14,H)*(1-ft(.238,.438,H)),ne=t.vault.d*(t.vault.bench-e.x);m=vt(m,-.159,G),x=vt(x,.968,G),H<.255&&(m=rm(m,ne-.595+.138*bn(x)))}F=Go(x)+p*(1-D)+k*(O?.52:W?.145+.095*I:.103+.034*I),F=qs(F,z-t.y+Go(x)),w*=1-D}else if(t.landing>0){let H=ft(0,.19,.285-t.landing);m=vt((n===t.leg?.244:-.121)*(.5+.45*ft(.35,3.8,t.jumpSpeed)),m,H),F=z-t.y+vt(.114,Go(x)+p,H),x*=H}i.yaw=w,i.roll=x,i.ground=z,i.target.set(v,F,m)}function lm(i,e){let t=[em(i,"L",1),em(i,"R",-1)],n=i.Bassin,r=ur(),s=n.getWorldPosition(xi());function o(a,l){let c=l.effort,u=l.phase*om,h=l.pace,d=cr(u*2),f=l.bank,g=l.airborne?bn(Xs*l.travel):0,x=Hs(l),m=c*(1-g),p=m*(.032-.019*h)*bn(u-.17),y=vt(-.035-.031*d,-.071-.053*bn(2*u-.31),h)*m;e.position.set(p+f*.081,y-.115*l.load-.152*x-.026*l.brake+.02*g,.032*l.tilt),r.setFromEuler(am.set(.017*m,-.122*cr(u)*m,-.048*bn(u)*m+f*.21,"YXZ")),n.quaternion.copy(r);let v=0;for(let w of t){By(w,a,l),w.hip.copy(w.start).applyQuaternion(r).add(s).add(e.position);let{hip:C,target:S}=w,_=(w.l+w.r-.0015)**2-(C.x-S.x)**2-(C.z-S.z)**2;v=qs(v,C.y-S.y-sm(qs(.05,_)))}v=rm(.16,v),e.position.y-=v;let b=cr(a.angle),T=bn(a.angle);for(let w of t){w.hip.y-=v,Fy(w,r);let{x:C,y:S,z:_}=w.target;w.foot.set(a.x+C*b+_*T,l.y+S-Go(w.roll),a.z-C*T+_*b)}return t}return{place:o,legs:t}}var cn=(...i)=>new V(...i),Xh=Ht,cm=2*Math.PI;function um(i,e=!0){let t=new mt,n=i.scene,r=new mt;t.add(r),r.add(n);let s={},o={},a=[];n.updateMatrixWorld(!0),n.traverse(Me=>{Me.isBone&&(s[Me.name]=Me,o[Me.name]={rot:Me.quaternion.clone(),parent:Me.parent.getWorldQuaternion(new Xh).invert()}),Me.isMesh&&(Me.frustumCulled=!1,Me.castShadow=e,Me.receiveShadow=!0,Me.material?.alphaTest>0&&(Me.material.alphaToCoverage=!0,Me.material.map.anisotropy=4),Me.morphTargetInfluences&&a.push(Me))});let l=n.getObjectByName("Jayley");if(l?.isSkinnedMesh){let{position:Me,skinWeight:fe,skinIndex:K}=l.geometry.attributes,ie=["MainR","MainL"].map(Te=>l.skeleton.bones.indexOf(s[Te]));for(let Te=0;Te<Me.count;Te++)Me.getY(Te)<.904&&Math.abs(Me.getX(Te))>.165&&(K.setXYZW(Te,ie[+(Me.getX(Te)>0)],0,0,0),fe.setXYZW(Te,1,0,0,0));fe.needsUpdate=K.needsUpdate=!0}let c=new yl(n);c.clipAction(i.animations[0]).play();let h=new mt,d=new mt;r.add(h),h.add(d);function f(Me,fe,K,ie,Te,ye){let R=new lt(fe,new Rt({color:K,roughness:.82}));return R.position.set(ie,Te,ye),Me.add(R),R.castShadow=e,R}let g=6117442;d.position.set(-.347,.895,-.172),d.rotation.x=.22;let x=f(d,new ll(.155,.304,5,12),g,0,0,0);x.rotation.x=Math.PI/2,x.scale.x=.8;for(let Me of[-1,1]){let fe=f(d,new Ir(.154,.014,5,20),4404002,0,0,Me*.14);fe.scale.x=.83;let K=f(d,new Ir(.142,.006,5,20),12161383,0,0,Me*.218);K.scale.x=.83}f(d,new Gt(.012,.062,.105),11901544,-.128,0,.002);let m=lm(s,r),p=[cn(),cn(-.197,1.158,-.169),cn(.08,1.428,-.147),cn(.14,1.536,-.052),cn(.146,1.55,.034),cn(.113,1.485,.147),cn(.032,1.368,.197),cn(-.133,1.195,.172),cn()],y=p.map(Me=>Me.clone()),v=new Io(y),b=28,T=6,w=new dl(v,b,.022,T,!1),C=f(h,w,5588532,0,0,0);C.frustumCulled=!1;let S=f(h,new Gt(.061,.053,.04),12819556,.041,1.344,.188),_=s.Thorax.matrixWorld.clone().invert(),M=new Ye,z=cn(),F=cn(),H=cn(),D=cn(),U=cn();function N(){s.Thorax.updateWorldMatrix(!0,!1),M.copy(r.matrixWorld).invert().multiply(s.Thorax.matrixWorld).multiply(_),d.updateMatrix(),y[0].set(0,.106,-.153).applyMatrix4(d.matrix),y.at(-1).set(0,.11,.155).applyMatrix4(d.matrix);for(let K=1;K<y.length-1;K++)y[K].copy(p[K]).applyMatrix4(M);y[1].lerp(y[0],.14),y[7].lerp(y[8],.12),S.position.copy(y[6]),S.quaternion.setFromRotationMatrix(M),S.rotateZ(-.66);let{position:Me,normal:fe}=w.attributes;H.set(.85,-.54,0);for(let K=0;K<=b;K++){v.getPoint(K/b,z),v.getTangent(K/b,F),D.crossVectors(F,H).normalize(),H.crossVectors(D,F);for(let ie=0;ie<=T;ie++){let Te=cm*ie/T,ye=K*(T+1)+ie;U.copy(H).multiplyScalar(-Math.cos(Te)).addScaledVector(D,Math.sin(Te)),fe.setXYZ(ye,U.x,U.y,U.z),U.multiplyScalar(.018).add(z),Me.setXYZ(ye,U.x,U.y,U.z)}}Me.needsUpdate=fe.needsUpdate=!0}let I=new mt;r.add(I),f(I,new Gt(.082,.211,.218),12160342,0,0,0),f(I,new Gt(.087,.012,.22),16501901,0,.044,0),f(I,new Gt(.085,.213,.012),7624247,0,0,.027),f(I,new Gt(.004,.061,.118),16770749,-.043,-.043,.026);let O=cn(),k=new Ye,W=new Ki,j=new Xh,ge=new Xh,X=Object.values(s).map(Me=>[Me,Me.quaternion.clone()]),G=0,ne=0,xe=0,re=0,me=0;function pe(Me,fe,K=0,ie=0,Te=1){let ye=s[Me],R=o[Me];j.setFromEuler(W.set(fe,K,ie,"YXZ")).premultiply(R.parent).multiply(ge.copy(R.parent).invert()).multiply(R.rot),ye.quaternion.slerp(j,Te)}function Ae(Me,fe,K,ie){for(let[be,$e]of X)be.quaternion.copy($e);c.update(Me);for(let[be,$e]of X)$e.copy(be.quaternion);t.position.set(fe.x,K.y,fe.z),t.rotation.y=fe.angle;let Te=cm*K.phase,ye=K.pace,R=K.airborne?Math.sin(Math.PI*K.travel):0,A=K.airborne?ft(0,.27,K.travel)*(1-ft(.62,1,K.travel)):0,$=K.load,_e=Hs(K),ce=K.effort*(1-A),Se=Math.cos(Te-.11),Ue=Math.sin(Te),Ce=$*.198+.276*_e+R*(K.vault?.318:.128),Ne=Se*ce*.136,Be=K.tilt+K.bank*.025,je=nt(K.turn*.038,-.32,.32);h.visible=fe.home?fe.step>=2:!fe.room,I.visible=!fe.home&&fe.job==="carry",m.place(fe,K),me=nt(ce+$+_e+R*2+Math.abs(je)*2+Math.abs(Be)*3,0,1),pe("Colonne",(.044+.122*ye)*ce+Ce*.67+Be*.67,Ne+.26*je,K.bank*.49-.041*Ue*ce,me),pe("Thorax",.035*ye*ce+.44*Ce+Be*.24,Ne*.84+.32*je,.039*Ue*ce+.27*K.bank,me),pe("Cou",-.114*ye*ce-.54*Ce-.39*Be,-Ne*.45+.29*je,-K.bank*.39,me),pe("Tete",-.019*ce-.045*ye*ce-.26*Ce-.24*Be-.034*_e,-Ne*.43+je*.35,-.28*K.bank,me);for(let[be,$e]of[[1,"L"],[-1,"R"]]){let qe=Se*be,Ze=be*K.leg===1,ke=be<0,Oe=h.visible&&ke,P=(.381+.283*ye)*(Oe?.75:1),q=ce*(P*qe+.073+.354*ye),Y=(-.069-.733*ye-.121*Math.max(0,-qe))*ce,Z=(.012+.033*ye)*ce+(Oe?.179:0);q+=.74*$+.19*_e,q=vt(q,Ze?.82:-.708,A),Y=vt(Y,Ze?-.42:-.783,A),Z+=.186*_e+R*(K.vault?.568:.356),I.visible&&ke&&(q=.265+.082*qe*ce,Y=-1.42,Z=-.011),pe("Clavicule"+$e,0,.024*qe*ce,.034*be*(R-.41*_e),me),pe("Bras"+$e,q,-be*.071*ce,be*Z,Oe||I.visible&&ke?1:me),pe("AvantBras"+$e,Y,-be*.092*ye*ce,0,I.visible&&ke?1:me),pe("Main"+$e,.086*qe*ye*ce,be*.079*ce,0,me)}if(I.visible&&(r.updateWorldMatrix(!0,!1),k.copy(r.matrixWorld).invert(),s.MainR.getWorldPosition(O).applyMatrix4(k),I.position.copy(O).add(Q.set(.048,.05,-.049)),I.rotation.set(.071+.055*Ue*ce,.045,.093)),h.visible){let be=Math.max(1,Math.ceil(Me*120)),$e=Me/be;for(let qe=0;qe<be;qe++)ne+=(112*(.119*Ue*ce+.41*Be+.24*R-.227*_e-G)-13*ne)*$e,G+=ne*$e,re+=(125*(.128*Se*ce+.73*K.bank-xe)-15*re)*$e,xe+=re*$e;d.position.set(-.348-Math.abs(xe)*.085,.891+.03*Ue*ce+.047*R-.033*_e,-.198-.31*G),d.rotation.set(.191+.086*Se*ce+.46*G,xe,.039*Ue*ce+.19*xe),N()}}function Ve(Me,fe){h.visible=I.visible=!1;for(let[Te,ye]of X)Te.quaternion.copy(ye);c.update(fe);for(let[Te,ye]of X)ye.copy(Te.quaternion);let K=Math.cos(Me.angle),ie=Math.sin(Me.angle);t.position.set(Me.x+.417*K-.26*ie,Me.y-.52,Me.z-.417*ie-.26*K),t.rotation.y=Me.angle,r.position.set(0,0,0),r.rotation.x=0,s.Bassin.quaternion.identity(),pe("Colonne",-.12+Me.pitch),pe("Thorax",.052,-Me.steer*.19,Me.roll*.36),pe("Cou",.05,-Me.steer*.23),pe("Tete",.031,Me.steer*.53);for(let Te of[-1,1]){let ye=Te===1?"L":"R";pe("Cuisse"+ye,-1.62,0,.03*Te),pe("Jambe"+ye,1.18),pe("Pied"+ye,.3),pe("Bras"+ye,-.58+Me.steer*Te*.34,0,Te*.041),pe("AvantBras"+ye,-.91,Me.steer*.42)}}let Q=cn();return{anchor:t,update:Ae,sit:Ve,model:n,feet:m.legs,duff:h,parcel:I,body:r}}var Jl=(...i)=>new V(...i);function hm(i,e,t,n=!1,r=null){let s=new Za,o=new zt(54,1,.065,255),a=new $i,l=new Ds(16764565,2.44),c=new gl(14740479,13867139,1.66);s.add(l,c,l.target),i.outputColorSpace=xt,i.shadowMap.enabled=!0,i.shadowMap.type=Bu,l.castShadow=!0,l.shadow.mapSize.setScalar(n?1024:2048),Object.assign(l.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.12,far:115}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=.037,l.shadow.bias=-32e-5;let u=new ja(15971989,.0091);s.fog=u;let h=Qp(s,e,n,r),d=Tp(),f=um(t);s.add(d.root,f.anchor);let g=e(128,128),x=g.getContext("2d"),m=x.createRadialGradient(64,64,2,64,64,62);m.addColorStop(0,"rgba(24,16,24,.82)"),m.addColorStop(.52,"rgba(20,12,20,.43)"),m.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=m,x.fillRect(0,0,128,128);let p=new lt(new Yt(2,2),new _t({map:new Rs(g),transparent:!0,opacity:.85,color:3152932,depthWrite:!1}));p.scale.set(.55,.41,1),p.rotation.x=-Math.PI/2,s.add(p);let y=f.feet.map(()=>{let G=new lt(p.geometry,p.material.clone());return G.rotation.order="YXZ",G.rotation.x=-Math.PI/2,G.scale.set(.146,.239,1),s.add(G),G}),v=0,b=null,T=4.25,w=null;function C(G,ne,xe){let re=Math.max(0,ne.y-ne.base),me=ne.base+.46*re-.052*Hs(ne)-.027*ne.load;(G.home!==b||w!==ne)&&(v=me,b=G.home,w=ne,T=U),v+=(me-v)*(1-Math.exp(-xe*12)),p.material.opacity=.35*Math.exp(-re*1.9),p.scale.set(.53+.21*re,.42+.32*re,1),p.position.set(G.x,.018+Fi(G.x,G.z,G.home),G.z);for(let pe=0;pe<y.length;pe++){let Ae=y[pe],Ve=f.feet[pe],Q=Ve.foot,Me=G.angle+Ve.yaw,fe=Q.x+.068*Math.sin(Me),K=Q.z+.068*Math.cos(Me),ie=Fi(fe,K,G.home);Ae.visible=Q.y-ie<.235,Ae.rotation.y=Me,Ae.position.set(fe,ie+.007,K),Ae.material.opacity=.87*Math.exp(-Math.max(0,Q.y-ie)*12.8)}}let S=new mt,_=new lt(new fl(.69,.75,48),new _t({color:16764502,side:kt,transparent:!0,opacity:.82}));_.rotation.x=-Math.PI/2,S.add(_);let M=new lt(new hl(.198),new _t({color:16767604}));M.scale.y=1.48,S.add(M),s.add(S);let z=Jl(),F=Jl(),H=[...or,...sr,...Cl,...vn,...[...Wn,...Oi].map(([G,ne])=>[G,ne,.44,.44,10,1]),...ar.map(([G,ne])=>[G,ne,.21,.21,7,1]),[11.15,-10.52,1,1.1,2.7,1]],D=.136,U=4.25;function N(G,ne){i.setSize(G,ne,!1),h.resize(G,ne);let xe=G/ne;o.aspect=xe,o.fov=xe<.83?61:54,o.updateProjectionMatrix();let re=Math.max(14.58,12.4*xe);Object.assign(a,{left:-re/2,right:re/2,bottom:-re/(2*xe),top:re/(2*xe),near:.04,far:80}),a.position.set(.5,16,14),a.lookAt(0,0,0),a.updateProjectionMatrix()}function I(G,ne,xe){if(G.home)return a;let re=G.yaw;z.set(G.x,1.34+v+.36*(D-.136),G.z),F.set(-Math.sin(re)*Math.cos(D),Math.sin(D),Math.cos(re)*Math.cos(D));let me=U+.165*xe.pace*xe.effort;for(let pe=.4;pe<=me;pe+=.16){let Ae=G.x+pe*F.x,Ve=G.z+pe*F.z;if(vn.some(Q=>Q[4]!=="bus"&&Math.abs(Ae-Q[0])<Q[2]*.5+.23&&Math.abs(Ve-Q[1])<Q[3]*.5+.23)){F.y=Math.max(F.y,Math.min(.78,(1.83-z.y)/pe));break}}for(let pe=.4;pe<=me;pe+=.135){let Ae=G.x+pe*F.x,Ve=G.z+pe*F.z,Q=z.y+pe*F.y;if(H.some(Me=>Math.abs(Ae-Me[0])<Me[2]*.5+.23&&Math.abs(Ve-Me[1])<Me[3]*.5+.23&&Q<(Me[5]?Me[4]+.2:Me[4]==="bus"?3.55:1.72))){me=Math.max(.36,pe-.21);break}}return T=me<=T||!ne?me:T+(me-T)*(1-Math.exp(-ne*7.7)),me=T,o.position.copy(z).addScaledVector(F,me),o.position.y=Math.max(.44,o.position.y),o.lookAt(z),f.anchor.visible=me>1.08,o}let O=new lt(new Yt(2,2),new Cn({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 coord;void main(){coord=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 coord;void main(){float v=smoothstep(.22,1.98,dot(coord,coord));gl_FragColor=vec4(.051,.031,.053,.224*v);}"}));O.frustumCulled=!1,O.renderOrder=5e3,h.root.add(O),h.excluded.push(O);let k=null,W=null,j=3;function ge(G,ne,xe){let re=ne.fleet[ne.seat],me=Math.abs(re.speed),pe=ne.look||re.gear<0&&me>.35,Ae=ne.view===1&&!pe,Ve=Ae?Math.PI-re.angle:G.yaw+(pe?Math.PI:0),Q=Math.sin(Ve),Me=-Math.cos(Ve),fe=re.y,K=nt(U+2.55+me*.083,5.55,10),ie=(D+.178)*K+.76,Te=(o.aspect<.82?65:55)+Math.min(7,me*.55);if(Ae){let ye=Gs(re,.15,1.08);o.position.set(ye.x,fe+1.37-re.pitch*.8,ye.z),z.set(ye.x+Q*12,fe-.34-re.pitch*4,ye.z+Me*12),Te=o.aspect<.82?81:76}else{z.set(re.x+Q*(1.15+me*.096),fe+1.11,re.z+Me*(1.15+me*.096));let ye=nt(ie,2.1,7.3);for(let R=.75;R<K;R+=.33){let A=re.x-Q*R,$=re.z-Me*R;for(let _e of H){if(_e===vn[re.id]||Math.abs(A-_e[0])>_e[2]*.5+.25||Math.abs($-_e[1])>_e[3]*.5+.25)continue;let ce=_e[5]?_e[4]+.36:_e[4]==="bus"?3.74:1.69;if(ce>5.5){if(_e[2]>3){K=Math.max(2.84,R-.38),ye=Math.max(ye,4.2);break}}else ye=Math.max(ye,Math.min(6.7,1.33+(ce-1.04)*K/R))}}j=ye>=j?ye:j+(ye-j)*(1-Math.exp(-xe*7)),o.position.set(re.x-K*Q,fe+j+re.impact*.043*Math.sin(ne.clock*83),re.z-K*Me)}return o.fov=Te,o.updateProjectionMatrix(),o.lookAt(z),o}function X(G,ne,xe,re,me,pe=Bo(G),Ae=null){Ae||(W??=Vl(G),Ae=W);let Ve=!!Ae.seat;k!==G.home&&(k=G.home,d.root.visible=k,h.root.visible=!k,s.fog=k?null:u,s.background=new Xe(k?1256504:16429956),c.intensity=k?1.95:1.75,l.intensity=k?1.81:3.72,c.color.set(k?16772834:14740479),c.groundColor.set(k?12358295:13867139),l.color.set(k?16767662:16764565));let Q=G.home?0:Math.round(G.x/2)*2,Me=G.home?0:Math.round((G.z-6)/2)*2;if(l.position.set(Q+(G.home?23:10.8),G.home?31:15,Me-(G.home?40:50)),l.target.position.set(Q,0,Me),d.mom.visible=G.step>=2,G.home||h.tick(ne,xe,G,Ae),p.visible=!Ve,y.forEach(ie=>ie.visible=!Ve),f.anchor.visible=!0,Ve)f.sit(Ae.fleet[Ae.seat],ne),f.anchor.visible=Ae.view!==1||!!Ae.look||Ae.fleet[Ae.seat].gear<0;else if(f.update(ne,G,pe,xe),C(G,pe,ne),Ae.door){let ie=Ae.door,Te=Ae.fleet[ie.id],ye=ie.in?ie.f:1-ie.f,R=nt((ye-.165)/.404,0,1);f.anchor.position.lerp(Jl(Te.x,Te.y-.417,Te.z),R*.642),f.body.rotation.x=.39*R}else f.body.rotation.x=0;S.visible=!!me,me&&(S.position.set(me.x,.055,me.z),M.position.y=2.19+Math.sin(xe*3)*.088,M.rotation.y=xe*1.72),!Ve&&o.fov!==(o.aspect<.83?61:54)&&(o.fov=o.aspect<.83?61:54,o.updateProjectionMatrix());let fe=Ve?ge(G,Ae,ne):I(G,ne,pe);if(G.home||h.reflect(i,s,fe,[S,f.anchor,p,...y,...h.excluded]),i.render(s,fe),!me)return null;let K=Jl(me.x,2.47,me.z).project(fe);return[K.x,K.y,K.z]}return{draw:X,resize:N,jay:f,city:h,scene:s,cam:o,homeCam:a,look:G=>D=nt(D+G,-.15,.85),zoom:G=>U=nt(U+G,2.15,6.6)}}var Kl=2*Math.PI;function $l(i,e,t,n,r="map",s=0,o=null,a=null){let l=i.getContext("2d"),c=i.width,u=i.height,h=r==="radar",d=r==="map",f=c<650,g=e.home,x="#fff1cc",m="#132d39",p="#ffd46f",y="#84e7cf",v="#e14a33",b="#218184",T=g?Math.min(c/14,u/11):h?c/(a?.seat?64:47):d?Math.min(c/202,u/115):a?.seat?Math.min(c/44,u/52):Math.min(c/37,u/40),w=d?63:g?0:e.x,C=d||g?0:e.z,S=(U,N)=>[c/2+(U-w)*T,u/2+(N-C)*T];function _(U,N,I,O,k){l.fillStyle=k;let[W,j]=S(U-I/2,N-O/2);l.fillRect(W,j,I*T+.25,O*T+.25)}function M(U,N,I,O){l.beginPath(),l.arc(...S(U,N),I,0,Kl),l.fillStyle=O,l.fill()}function z(U,N,I,O,k=m){l.font="bold "+O+"px Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle=k,l.fillText(U,...S(N,I))}function F(U,N,I,O,k,W=m){M(U,N,I+2,m),M(U,N,I,k),z(O,U,N+.04,I*1.14,W)}if(l.fillStyle=h?"#174b54":"#186174",l.fillRect(0,0,c,u),g){_(0,0,12.15,7.26,"#ead2a4"),_(-3.52,0,4.96,7.06,"#cf8654");for(let[U,N,I,O]of Dl)_(U,N,I,O,"#7c503e");_(-4.75,-1.23,1.81,2.13,b),_(-2.78,-2.36,.74,.68,m),_(5.3,-1.36,.59,.56,v),e.step>=2&&M(2,-1.58,T*.23,b)}else{let N=function(I,O,k=!1){let W=h?Math.max(T,2):T;l.save(),l.translate(...S(I.x,I.z)),l.rotate(-I.angle),l.fillStyle="#06152155",l.fillRect(-.85*W,-2.14*W,2.1*W,4.96*W),l.fillStyle=O,l.fillRect(-W,-2.43*W,W*2,4.86*W),l.strokeStyle=k?"#fff5b4":m,l.lineWidth=k?2.75:1,l.strokeRect(-W,-2.43*W,2*W,4.86*W),l.fillStyle="#203242",l.fillRect(-.85*W,-1.54*W,W*1.7,2.65*W),l.fillStyle=O,l.fillRect(-.75*W,-.89*W,W*1.5,1.15*W);for(let j of[-1,1])l.fillStyle="#fff4c4",l.fillRect((j*.59-.28)*W,2.16*W,.56*W,.24*W),l.fillStyle=k&&I.brake?"#ff3e14":"#ac3929",l.fillRect((j*.59-.31)*W,-2.48*W,.62*W,.24*W);k&&(l.fillStyle="#ffdc75",l.beginPath(),l.moveTo(-W,2.9*W),l.lineTo(W,2.9*W),l.lineTo(0,3.92*W),l.fill()),l.restore()};_(63,0,192,99,"#e1c49b"),_(0,0,12,105,"#58616a");for(let I of[17,-19.75])_(63,I,191,8.7,"#58616a");for(let I of[-1,1])_(I*29.4,0,4.75,97,"#6da180");for(let I of[-1,1])_(27.18*I,-1.5,4.22,29,"#58616a");for(let I=-49;I<52;I+=4)_(0,I,.19,2,p);for(let I=0;I<10;I++)for(let O of[-22.65,14,-16.84,20])_(-5.41+I*1.18,O,.54,1.79,"#cbc4ab");for(let I of hi)_(I,0,10,99,"#58616a");for(let[I,O]of Ui)Math.abs(I)>30&&_(97,I,90,O*2,"#58616a");for(let I of hi)for(let O=-47;O<48;O+=4)Ui.every(([k])=>Math.abs(k-O)>5)&&_(I,O,.22,1.97,p);for(let[I]of Ui)for(let O=Math.abs(I)>30?58:32;O<142;O+=4)hi.every(k=>Math.abs(O-k)>5)&&_(O,I,2,.22,p);for(let[I,O,k,W,j,ge]of sr){if(ge==="fountain"){M(I,O,T*2.7,x),M(I,O,T*2.17,"#3299af"),M(I,O,T*.83,x);continue}if(_(I+.56,O+.7,k,W,"#875849"),_(I,O,k,W,x),_(I,O,k-.95,W-.95,["gym","radio","market"].includes(ge)?"#c3493b":I>96?"#476582":"#338465"),!d&&!h)for(let X=-1;X<=1;X++)_(I+X*k*.25,O,1.44,1.61,"#18394388")}let U=!h&&!d;if(U){for(let I of[-1,1]){_(I*6.01,0,.24,98,"#fdf1cc");for(let O=-49;O<50;O+=4)Math.abs(O-17)>4&&Math.abs(O+20)>4&&_(I*3.71,O,.085,2.38,"#d7c6a9");for(let O=-49;O<49;O+=1.46)Math.abs(O-17)>4.4&&Math.abs(O+20)>4.4&&_(I*9.58,O,6.9,.024,"#6a504934");for(let O=6.5;O<13;O+=1.46)_(I*O,0,.02,97,"#43252c0e")}for(let I=-49;I<50;I+=6.5)_(-38.6,I,1.52,6.51,"#a47958"),_(-42,I,.42,4.26,"#eee8c9"),_(-42,I,.71,2.18,"#88bdc2"),_(-42,I+.82,.71,.24,"#1c4259");for(let[I,O,k,W,j]of or)_(I-j*.12,O+j*.22,k,W,"#46222237")}for(let[I,O,k,W,j,ge]of or){if(_(I+.65,O+1,k,W,"#997459"),_(I,O,k,W,x),_(I,O,k-1.09,W-1,ge==="motel"?"#d26553":ge==="shop"?m:b),U){let X=I-Math.sign(I)*k*.5;_(X,O,2.3,W,"#273842"),_(X-Math.sign(I),O,.19,W,"#ffb550");for(let G=-W/2+.63;G<W/2;G+=1.62)_(X-Math.sign(I)*.39,O+G,.84,.16,"#ffe7a7");for(let G=1.6;G<k-1;G+=1.23)_(I-k/2+G,O,.059,W-1.42,"#1228322e");for(let G of[-1,0,1])_(I+1.67,O+G*W*.25,1.45,1.52,"#172a34aa")}if(!h)for(let X=-1;X<=1;X++)_(I+2,O+X*W*.25,1.4,1.46,"#ffffff3b")}for(let[I,O]of[...Wn,...Oi])M(I+.33,O+.3,T*.94,"#263f3655"),M(I,O,T*.83,"#316948"),M(I-.12,O-.19,T*.51,"#699050");for(let[I,O,k,W,j]of vn.slice(0,1))_(I,O,k,W,j==="bus"?"#eee0bc":m),_(I,O,k*.74,W*.47,"#9bafaa");if(U){for(let[I,O]of[...Wn,...Oi]){l.save(),l.translate(...S(I,O));for(let k=0;k<10;k++)l.rotate(2.4),l.fillStyle=["#306447","#89a440","#49894c"][k%3],l.beginPath(),l.ellipse(T*.53,0,T*(.61+.28*Math.sin(k)),T*.159,.12,0,Kl),l.fill();l.restore()}for(let[I,O,k,W,j]of vn.slice(0,1)){_(I-k*.39,O,.092,W*.91,"#b37759"),_(I,O-.12,k*.72,W*.27,j==="bus"?"#ced4c0":"#b09f89");for(let ge of[-1,1])_(I+ge*k*.34,O+W*.46,k*.185,.128,"#ff8551")}}if(a){for(let I of a.fleet)I&&I.id!==a.seat&&N(I,kl[I.type]);if(!d)for(let I of a.traffic)N(I,I.dir===1?"#e1c593":"#d9b4a1")}if(d)for(let[I,O]of[[0,"FRONT DE MER"],[65,"LAS FLORES"],[126,"SANTA LUZ"]])z(O,I,-53.4,T*3.48,x)}let H=g?Rh[e.step]:ln[t];if((H||n.length)&&(!a?.seat||n.length)){l.beginPath(),l.moveTo(...S(e.x,e.z));for(let U of n.length?n:[H])l.lineTo(...S(U.x,U.z));l.lineJoin="round",l.lineCap="round",l.strokeStyle="#282335ae",l.lineWidth=h?8:6,l.stroke(),l.strokeStyle=p,l.lineWidth=h?5:3.9,l.stroke()}let D=h?11:d?17:Math.max(14,T*.67);if(!g)for(let[U,N]of Object.entries(ln))t!==U&&F(N.x,N.z,D,N.icon,m,x);if(H){let U=H.x,N=H.z;if(h&&!g&&At(e,H)>(a?.seat?26:19.8)){let I=(a?.seat?26:19.8)/At(e,H);U=e.x+(U-e.x)*I,N=e.z+(N-e.z)*I}F(U,N,D*1.24,H.icon,p)}if(!g&&a?.seat){let U=a.fleet[a.seat],N=Math.max(T,h?2.34:d?3.5:2);l.save(),l.translate(...S(U.x,U.z)),l.rotate(-U.angle),l.fillStyle="#0a1525",l.fillRect(-1.16*N,-2.6*N,2.32*N,5.2*N),l.fillStyle=kl[U.type],l.fillRect(-N,-2.43*N,2*N,4.86*N),l.strokeStyle=p,l.lineWidth=2,l.strokeRect(-N,-2.43*N,2*N,4.86*N),l.fillStyle=m,l.fillRect(-.85*N,-1.56*N,1.7*N,2.62*N),l.fillStyle=kl[U.type],l.fillRect(-.7*N,-.93*N,1.4*N,1.18*N);for(let I of[-1,1])l.fillStyle="#fff9ce",l.fillRect((I*.62-.26)*N,N*2.15,N*.52,.31*N),l.fillStyle=U.brake?"#ff4424":"#993334",l.fillRect((I*.62-.26)*N,-N*2.45,N*.52,.33*N);l.fillStyle=p,l.beginPath(),l.moveTo(-N,2.95*N),l.lineTo(N,2.95*N),l.lineTo(0,3.76*N),l.fill(),l.restore()}else{let[U,N]=S(e.x,e.z),I=h?15:d?10:Math.max(12,Math.min(28,T*.5)),O=o?Math.max(0,o.y-o.base):0;O>.01&&(l.fillStyle="rgba(10,26,38,.44)",l.beginPath(),l.ellipse(U,N,I,I*.55,0,0,Kl),l.fill()),l.save(),l.translate(U,N-O*I*1.65),l.rotate(e.angle+Math.PI),I*=1+O*.27,l.beginPath(),l.moveTo(0,-I*1.35),l.lineTo(I,I),l.lineTo(0,.64*I),l.lineTo(-I,I),l.closePath(),l.fillStyle=h?"white":y,l.lineWidth=h?4:3,l.strokeStyle=m,l.fill(),l.stroke(),l.restore()}return h&&(l.fillStyle=m,l.beginPath(),l.arc(c/2,17,14,0,Kl),l.fill(),l.font="bold 17px sans-serif",l.fillStyle=x,l.fillText("N",c/2,18)),{screen:(U,N)=>({x:(U*c-c/2)/T+w,z:(N*u-u/2)/T+C}),scale:T}}var we=i=>document.getElementById(i),Jo=i=>'<svg aria-hidden="true"><use href="#'+i+'"/></svg>',Yn=Lp(),Re,Yo={},J,ct,ri=null,nn=!1,ec=!1,Gr,gn="loading",dn=0,wt={},tc=[0,0],pn=[],mn=!1,Ks,fr=[],qo=0,nc=null,js=!1,xm="nsgr-forty-bucks-02",Wr=matchMedia("(pointer:coarse)").matches,Dn,rc=!0;try{let i=JSON.parse(localStorage.getItem(xm));Fh(i)&&(Dn=i)}catch{rc=!1}function Tn(){if(!J||!Re||ct?.airborne||ct?.vault||ct?.windup)return;let i=Fp(J,Re);if(i){Dn=i;try{localStorage.setItem(xm,JSON.stringify(Dn))}catch{rc=!1}}}var Ct=(i,e)=>{we(i).textContent!==e&&(we(i).textContent=e)};function _m(){Yn.motor(null),nn=!1,ht(),we("title").hidden=!1,we("hud").hidden=!0,we("start").innerHTML=(Dn?"Continuer":"Jouer \xE0 Miraluz")+Jo("go"),Ct("intro",Dn?"Nouvelle partie":"Depuis le prologue"),Ct("subtitle",Dn?(Dn.home?"Lake Aldercrest":"Miraluz")+"   \xB7   "+Xr(Dn.money)+"   \xB7   "+(Bs(Dn)?zs(Dn,Bs(Dn)):"Balade libre"):"Un aller simple. Quarante dollars en poche.")}var fm,dm;function si(i){clearTimeout(fm),Ct("toast",i),we("toast").hidden=!1,fm=setTimeout(()=>we("toast").hidden=!0,3300)}function Js(i,e=6100){clearTimeout(dm),Ct("tip",i),we("tip").hidden=!1,dm=setTimeout(()=>we("tip").hidden=!0,e)}var Xr=i=>i+" $",ic=i=>[Math.floor(i/60)%24,Math.floor(i)%60].map(e=>("0"+e).slice(-2)).join(" h "),zy=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},Yh=1,Ql=0;function sc(){let i=Math.min(Wr?1.45:1.75,devicePixelRatio||1,Math.sqrt((Wr?108e4:211e4)/(innerWidth*innerHeight)))*Yh,e=Math.round(i*innerWidth),t=Math.round(i*innerHeight);gn==="3D"?Gr.resize(e,t):(we("alt").width=e,we("alt").height=t),nn&&J&&Qh(0,0)}var jh;function jo(){gn="plan",we("scene").hidden=!0,we("alt").hidden=!1,sc(),nn&&Js("Mode plan \xB7 La 3D demande WebGL. Tu peux continuer \xE0 jouer ici.",6500)}async function ky(){if(gn!=="loading")return;let i=we("scene"),e;try{if(e=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"})||i.getContext("webgl",{antialias:!0}),!e)return jo();let t=new Ao({canvas:i,context:e,antialias:!0,powerPreference:"high-performance"}),n=new Ls().loadAsync(window.miraluzRooms||"art/interieurs.jpg").catch(()=>null),r=await new wl().loadAsync("Jayley-V8.glb",s=>{s.total&&Ct("loadtext","Jayley Parker \xB7 "+Math.min(99,Math.round(100*s.loaded/s.total))+" %")});Ct("loadtext","Ouverture du quartier\u2026"),Gr=hm(t,zy,r,Wr,await n),gn="3D",sc(),i.addEventListener("webglcontextlost",s=>{s.preventDefault(),jo()})}catch(t){console.warn("Affichage de secours",t),jo()}}window.addEventListener("resize",sc);function Ko(){Yo={};for(let i of document.querySelectorAll("[data-pad]"))i.classList.remove("down");wt={},Sn=null,Ys=null,tc=[0,0],we("joy").firstElementChild.style.transform=""}function $s(){Re&&(Re.approach=null),mn=!1,pn=[],ri=null,ct&&Dh(ct),Ko()}function ht(){if(!we("modal").hidden){let i=we("paper").querySelector("video");i&&(i.pause(),i.removeAttribute("src"),i.load())}we("modal").hidden=!0,we("paper").replaceChildren(),nc=null}function Ot(i,e,t=[],n="",r=null,s=""){Yn.motor(null),ht(),$s(),we("tip").hidden=!0;let o=we("modal"),a=we("paper");if(o.className=n,o.hidden=!1,nc=r,a.innerHTML=(s?"<small>"+s+"</small>":"")+'<h2 id="heading">'+i+"</h2>"+e,r){let l=document.createElement("button");l.className="cross",l.setAttribute("aria-label","Fermer"),l.innerHTML=Jo("close"),l.onclick=r,a.append(l)}for(let[l,c]of t){let u=document.createElement("button");u.className="choice "+(a.querySelector(".choice")?"outline":"primary")+(t.length===1?" only":""),u.innerHTML=l+Jo("go"),u.onclick=c,a.append(u)}a.scrollTop=0}function vm(){let i=Yn.toggle();for(let e of document.querySelectorAll(".audio"))e.innerHTML=Jo(i?"sound":"quiet"),e.setAttribute("aria-label",i?"Couper le son":"Activer le son")}document.querySelector(".audio").onclick=vm;function $o(){Tn(),Ot("Pause","<p>"+(J.home?"Lake Aldercrest":"Miraluz")+" \xB7 "+ic(J.mins)+" \xB7 "+Xr(J.money)+'</p><p class="muted">'+(rc?"Partie enregistr\xE9e dans ce navigateur.":"Sauvegarde temporaire, garde cet onglet ouvert.")+" "+(gn==="3D"?"Vue 3D":"Vue en plan")+"</p>",[["Reprendre",ht],...Re?.seat&&!Re.door?[["Replacer la voiture",Gy]]:[],["Carnet et plan",oc],[Yn.on()?"Couper le son":"Activer le son",()=>{vm(),$o()}],["Commandes",ym],["Retour au titre",_m]],"",ht,"Forty Bucks")}we("menu").onclick=$o;function ym(){let i=nn?$o:ht;Ot("Commandes",'<p><b>Au volant</b><br>Choisis Conduire ou appuie sur F pour rejoindre une voiture gar\xE9e. Utilise les fl\xE8ches ou ZQSD. Maintiens Frein ou S pour reculer apr\xE8s l\u2019arr\xEAt. Espace actionne le frein \xE0 main. V change de vue. Sortir ou F arr\xEAte la voiture et fait descendre Jayley.</p><p><b>\xC9cran tactile</b><br>D\xE9place le stick \xE0 gauche. Glisse sur la rue pour tourner la cam\xE9ra et touche le coureur pour changer d\u2019allure. Dehors, touche <b>Sauter</b> pour bondir. Face \xE0 un banc, attends que <b>Franchir</b> apparaisse.</p><p><b>Clavier et souris</b><br>ZQSD, WASD ou fl\xE8ches pour marcher. Maj pour courir. Espace pour sauter ou franchir un banc de face. Glisse avec la souris pour regarder autour de toi. Molette pour zoomer.</p><p><b>Y aller</b> te guide jusqu\u2019au rep\xE8re. Une fois sur place, utilise le m\xEAme bouton ou E pour agir. Le carnet permet de choisir une autre adresse. Les deux rues transversales m\xE8nent \xE0 Las Flores et Santa Luz, \xE0 l\u2019est. Apr\xE8s ton premier salaire, retrouve Rosa au march\xE9.</p><p class="muted">M ouvre le plan. \xC9chap met en pause. Sans WebGL, le quartier se joue en vue de dessus, avec le nord en haut.</p>',[["Retour",i]],"",i,"No Saints Get Rich I")}we("guide").onclick=ym;we("credits").onclick=()=>Ot("Cr\xE9dits",'<p>Prototype 0.6 \xB7 Une cr\xE9ation de Lucas Pouzin.<br>Santa Velora, \xE9t\xE9 1984.</p><p>Mod\xE8le de Jayley r\xE9alis\xE9 avec Blender et des \xE9l\xE9ments de MakeHuman Community. V\xEAtements adapt\xE9s de Mindfront et punkduck. Visuels de r\xE9f\xE9rence et fonds des vitrines cr\xE9\xE9s avec OpenAI. Rendu 3D par Three.js.</p><p>Polices Bebas Neue, DM Sans et Caveat. Musique synth\xE9tis\xE9e en temps r\xE9el.</p><p class="muted">Cet extrait couvre la maison des Parker et le front de mer, Las Flores et Santa Luz. Les villes au loin font partie du d\xE9cor.</p><a href="Credits.txt" target="_blank" rel="noopener">Sources et licences</a>',[["Retour",ht]],"",ht,"Forty Bucks");we("trailer").onclick=()=>{Ot("Au volant \xE0 Miraluz",'<video autoplay muted loop playsinline controls src="art/arrivee.mp4" aria-label="Parcours en trois dimensions \xE0 Miraluz"></video><p class="muted">V0.5 \xB7 Du trottoir de la gare au quai, avec les deux cam\xE9ras du jeu. Active le son pour entendre le moteur.</p>',[],"cinema",ht,"Miraluz  \u2022  1984")};async function Zo(i){if(!ec){ec=!0,ht(),we("loading").hidden=!1,$s(),J={...i},Re=Vl(J),ct=Bo(J),Ks=null,js=!1,Kh=Hr=-10,we("sprint").setAttribute("aria-pressed","false"),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),await ky(),we("title").hidden=!0,we("loading").hidden=!0,nn=!0,we("hud").hidden=!1,we("toast").hidden=!0,ec=!1,qo=performance.now(),Qs(),Tn();try{Qh(0,0)}catch{jo()}Re.seat?bm():gn==="plan"?Js("Mode plan \xB7 WebGL indisponible. \xAB Conduire \xBB reste disponible.",6e3):Js(J.home?"Rejoins le rep\xE8re avec \xAB Y aller \xBB.":Wr?"Touche Conduire pour rejoindre une voiture.":"F pour conduire \xB7 ZQSD ou fl\xE8ches \xB7 E pour agir \xB7 Espace pour sauter",5400),rc||si("Sauvegarde limit\xE9e \xE0 cet onglet")}}we("start").onclick=()=>Zo(Dn||Fs());we("intro").onclick=()=>Dn?Ot("Recommencer ?","<p>La nouvelle partie remplacera ta progression dans ce navigateur.</p>",[["Garder ma partie",ht],["Commencer \xE0 Lake Aldercrest",()=>Zo(Fs(!0))],["Arriver \xE0 Miraluz",()=>Zo(Fs())]],"",ht):Zo(Fs(!0));function Zs(i,e){let t=0;function n(){if(t>=i.length)return e();let[r,s]=i[t++],o=r==="Maman"?1:r==="Ta s\u0153ur"?2:r==="Jayley"?0:-1,a=o<0?"":'<div class="photo" style="background-position:'+o*50+'% top"></div>';Ot(r,a+"<p>"+s+"</p>",[[t===i.length?"Continuer":"Suite",n]],"speech")}n()}function Mm(i){let e=["Mentir sur les cl\xE9s","Faire une blague","Dire la v\xE9rit\xE9"],t=J.home?"C\u2019\xE9tait qui ?":"Ce matin, quelqu\u2019un t\u2019a menac\xE9 en citant les horaires de ta m\xE8re. Qu\u2019est-ce que tu lui as r\xE9pondu quand elle t\u2019a demand\xE9 qui c\u2019\xE9tait ?";Ot(J.home?"Maman":"Le matin du d\xE9part","<p>"+t+"</p>",e.map((n,r)=>[n,()=>{J.choice=r,Zs([["Jayley",Ap[r]],["Maman",wp[r]]],()=>{i(),Tn()})}]),"speech")}function Vy(){function i(){J.step++,J.mins=[346,349,354,361,366][J.step],ki()}J.step===3&&Yn.ring(),Zs(Ep(J.step,J.choice),()=>{if(J.step===3)return Mm(i);if(J.step===4)return Ot("Un aller simple",'<img class="route" src="art/ile.webp" alt="Carte de Santa Velora"><p>Le car traverse Copperhay. Au-dessus de Port Calderhook, les tours de Miraluz se d\xE9coupent enfin sur la mer.</p><p><b>'+Ch[J.choice]+"</b></p>",[["Descendre \xE0 la gare",()=>Zo(Fs(!1,J.choice))]],"",null,"Le voyage \xB7 40 $");i()})}function Hy(i){if(J.home)return Vy();let e='<p class="muted">Dans ta poche \xB7 '+Xr(J.money)+"</p>",t=["Repartir",()=>{ht(),Ks=null,Qs()}];function n(r,s,o,a,l,c){let u=o>J.money?[t]:[[l+"  \xB7  "+o+" $",()=>{fi(J,a)?ki(c):ht()}],t];Ot(r,"<p>"+s+"</p>"+e,u,"",ht,ln[i].name)}if(i==="motel")return J.room?J.job==="carry"?Zs([["R\xE9ception","Les 45 tours d\u2019In\xE9s ! La derni\xE8re fois elle a mis deux jours. Toi, je retiens ton nom."],["Jayley","Retiens aussi que le ventilateur fait un bruit d\u2019h\xE9lice."]],()=>{fi(J,"deliver")?pm():ht()}):Ot("Chambre 12","<p>Ta cl\xE9 porte un petit palmier orange. Ton sac est \xE0 l\u2019abri pour cette nuit.</p>",[["Retour \xE0 la rue",ht]],"",ht,"Motel Palmera"):n("La chambre 12","\xAB Au bout de la coursive, c\xF4t\xE9 baie. Le ventilateur fait un bruit d\u2019h\xE9lice. S\u2019il s\u2019arr\xEAte, l\xE0, il faut t\u2019inqui\xE9ter. \xBB",24,"motel","Prendre la chambre","Cl\xE9 n\xB0 12 re\xE7ue \xB7 Sac d\xE9pos\xE9");if(i==="phone"){let r=function(){Yn.ring(),Zs([["Le standard","Appel en PCV pour la famille Parker. Ne quittez pas\u2026"],...Sp[J.choice],["Jayley","Demain je te raconte la suite. Faut que je me trouve un boulot."]],()=>{fi(J,"phone"),ki("Appel en PCV \xB7 0 $")})};return J.room?J.call?Ot("Appel pass\xE9","<p>"+["Tu as fini par parler de la menace devant ta m\xE8re et ta s\u0153ur.","Ta s\u0153ur a d\xE9croch\xE9 en cachette. Elle attend que tu lui dises tout.","Ta m\xE8re est rentr\xE9e avec Ruth."][J.choice]+"</p>",[["Raccrocher",ht]],"",ht,"Lake Aldercrest"):J.choice===-1?Mm(r):r():Ot("Cabine publique","<p>Elle voudra savoir o\xF9 tu dors. Trouve une adresse avant d\u2019appeler maman.</p>",[["Rep\xE9rer le motel",()=>hr("motel")],t],"",ht)}if(i==="diner")return J.meal?Ot("Bluebird","<p>Il reste une tache de moutarde sur le ticket. Le caf\xE9 \xE9tait offert.</p>",[t],"",ht):n("Le sp\xE9cial du jour","Pain grill\xE9, jambon, cornichons et un caf\xE9 serr\xE9. Le comptoir donne sur le boulevard.",6,"diner","Commander","Repas termin\xE9 \xB7 \u22126 $");if(i==="station")return J.ticket?Ot("Ticket local","<p>Tu as d\xE9j\xE0 un ticket dans ton carnet. Valable demain sur le r\xE9seau de Miraluz. La prochaine ligne n\u2019est pas encore jouable.</p>",[t],"",ht):n("Un trajet en ville","Ticket local valable demain. Tu peux le garder pour la suite. Le trajet en bus de ville n\u2019est pas inclus dans cet extrait.",10,"station","Acheter le ticket","Ticket ajout\xE9 au carnet \xB7 \u221210 $");if(["market","gym","radio"].includes(i)){let r=ln[i].name,s=(a,l,c)=>Ot(a,"<p>"+l+"</p>",c,"",ht,r);if(J.runTape===3)return s("Apr\xE8s le direct",{market:"Rosa a remis sa radio sous le comptoir. Sur la vitre, elle a scotch\xE9 la photo du petit avec ses gants.",gym:"Derri\xE8re la porte, un gamin r\xE9p\xE8te sa d\xE9dicace. Les autres lui r\xE9clament des autographes.",radio:"Une cassette \xE9tiquet\xE9e \xAB Santa Luz, premier combat \xBB s\xE8che sur le rebord de la fen\xEAtre."}[i],[t]);if(i==="market"&&!J.runTape)return["auto","done"].includes(J.job)?s("Avant le direct","\xAB Mon fils gagne son premier combat et moi je suis coinc\xE9e ici \xE0 vendre des mangues. Le coach a enregistr\xE9 son interview. R\xE9cup\xE8re la cassette \xE0 Santa Luz et porte-la \xE0 Radio Sol. Je veux entendre la voix de mon petit sur ce fichu poste. \xBB",[["Accepter la course  \xB7  +15 $",()=>{fi(J,"takeRun")&&ki("Avant le direct \xB7 Direction Santa Luz")}],t]):s("Le poste de Rosa","Rosa tape sur une petite radio \xE0 piles. \xAB Tu cherches du boulot ? Termine d\xE9j\xE0 ton service chez In\xE9s. Apr\xE8s, passe me voir. \xBB",[["Reprendre l\u2019objectif",()=>hr(null)],t]);if(i==="gym"&&J.runTape===1)return s("Face B","Le coach te tend une cassette rembobin\xE9e au crayon. \xAB La face A, c\u2019est ma femme au karaok\xE9. Si la radio passe \xE7a, je suis un homme mort. \xBB",[["Prendre la cassette",()=>{fi(J,"getTape")&&ki("Cassette en poche \xB7 Radio Sol 97.7")}],t]);if(i==="radio"&&J.runTape===2)return s("En r\xE9gie","Le voyant rouge s\u2019allume derri\xE8re la vitre. Une main passe par le guichet. \xAB T\u2019as trente secondes. C\u2019est quel c\xF4t\xE9 ? \xBB",[["Donner la cassette, face B",()=>Zs([["Radio Sol","On finit la soir\xE9e avec le vainqueur de Santa Luz. Tu veux remercier qui ?"],["Le gamin","Ma m\xE8re. M\u2019man, si tu m\u2019\xE9coutes, mets les mangues au frais. J\u2019ai la l\xE8vre en vrac."]],()=>{fi(J,"airTape")&&ki("Avant le direct termin\xE9 \xB7 +15 $")})],t]);let o=Bs(J)||"market";return s(r,i==="gym"?"Les cordes du ring grincent. Au mur, une affiche pour le combat de ce soir porte le nom de Rosa, du march\xE9 Las Flores.":i==="radio"?"\xAB Les interviews, c\u2019est au guichet. T\u2019as quelque chose \xE0 nous faire \xE9couter ? \xBB":"\xAB D\xE9p\xEAche-toi, ils ont d\xE9j\xE0 pass\xE9 la m\xE9t\xE9o ! \xBB",[[ln[o].name,()=>hr(o)],t])}if(i==="pier")return fi(J,"pier"),Tn(),Zs([["Jayley","L\xE0-bas, derri\xE8re le viaduc, c\u2019est Doraluna Beach. Para\xEEt qu\u2019ils te servent le champagne au petit d\xE9j."],["Jayley","D\xE9j\xE0, je vais voir combien \xE7a co\xFBte, un caf\xE9."]],()=>ki("Quai des P\xE9licans d\xE9couvert"));if(i==="vinyl")return J.call?J.job==="carry"?Ot("La livraison","<p>D\xE9pose les 45 tours \xE0 la r\xE9ception du Palmera. On te remettra 12 $ sur place.</p>",[["Rep\xE9rer le motel",()=>hr("motel")],t],"",ht):J.job!=="none"?Ot("Merci, Parker","<p>\xAB Je t\u2019ai not\xE9 sur le carnet des extras. Repasse un de ces quatre. \xBB</p>",[t],"",ht,"In\xE9s"):Ot("Un service pour In\xE9s","<p>\xAB J\u2019ai une pile de disques pour le juke-box du Palmera. Douze dollars si tu les portes maintenant. Sinon, aide-moi \xE0 ranger le stock, je te donne huit. \xBB</p>",[["Livrer \xE0 pied  \xB7  +12 $",()=>{fi(J,"carry"),ki("Colis re\xE7u \xB7 Direction le Palmera")}],["Simuler le rangement  \xB7  18 min, +8 $",()=>{fi(J,"auto")&&pm()}],t],"",ht,"Mar\xE9a Records"):Ot("Mar\xE9a Records","<p>Une annonce sur la porte cherche un coursier ce soir. Tu as promis d\u2019appeler \xE0 la maison avant de chercher du travail.</p>",[["Suivre l\u2019objectif",()=>hr(Bs(J))],t],"",ht)}function pm(){ki(),Ot("Premi\xE8re paie","<p>Ta cl\xE9 est dans ta poche. Tu as donn\xE9 des nouvelles \xE0 la maison et gagn\xE9 <b>"+(J.job==="done"?12:8)+" $</b>. Pour une premi\xE8re journ\xE9e, tu t\u2019en sors.</p><p>Il te reste <b>"+Xr(J.money)+"</b>. Rosa, au march\xE9 Las Flores, cherche un coursier pour Radio Sol.</p>",[["Rep\xE9rer le march\xE9",()=>hr("market")],["Explorer librement",ht]],"",ht,"Miraluz \xB7 Fin de la mission")}function ki(i){ht(),Yn.blip(),Ks=null,Qs(),Tn(),i&&si(i)}function Nn(){return Ks||Bs(J)}function Qs(){$s();let i=yn(J,Nn());fr=i?Re.seat?Pl(J,i):Or(J,i,J.home):[],J.home&&J.step===3&&Yn.ring(),_i()}function hr(i){ht(),Ks=i,Qs(),i!==null&&!ac()&&Js(Re.seat?"Rep\xE8re plac\xE9 \xB7 Garde un \u0153il sur le plan.":"Rep\xE8re plac\xE9 \xB7 Utilise \xAB Y aller \xBB pour suivre le chemin.",3900)}function oc(){if(J.home)return Ot("Le carnet bleu","<p>"+(J.step>0?"Au dos de la photo, ta s\u0153ur a not\xE9 \xAB Pour que tu te rappelles qui a pris la photo. \xBB":"Le carnet bleu t\u2019attend sur la table pr\xE8s du lit.")+"</p><p><b>"+zs(J,"home")+"</b></p>",[["Reprendre",ht]],"",ht,"Lake Aldercrest");let i=[J.runTape===2?"Cassette du combat":J.runTape===3?"Re\xE7u de Radio Sol":null,J.room?"Cl\xE9 n\xB0 12":"Sac de sport",J.ticket?"Ticket local":null,J.meal?"Re\xE7u du Bluebird":null,J.job==="carry"?"Colis de 45 tours":null].filter(Boolean).join(" \xB7 "),e=Nn();Ot("Miraluz",'<div class="spread"><canvas id="atlas" width="940" height="534" aria-label="Plan de Miraluz"></canvas><div><small>'+(e?"Prochaine \xE9tape":"Balade libre")+"</small><p><b>"+zs(J,e)+'</b></p><div id="places"></div><p class="muted">Choisis une adresse pour d\xE9placer le rep\xE8re.</p></div></div><p>'+i+"<br>"+Xr(J.money)+" \xB7 "+ic(J.mins)+"</p>"+(J.choice!==-1?'<p class="muted">'+(J.call?"Tu as appel\xE9 la maison. ":Ch[J.choice])+"</p>":""),[["Reprendre",ht]],"plan",ht,"Carnet de Jayley");for(let[n,r]of Object.entries(ln).sort(([s],[o])=>+(o===e)-+(s===e))){let s=document.createElement("button");s.className="line"+(e===n?" current":""),s.innerHTML="<b>"+r.icon+"</b>"+r.name+"<span>"+Math.round(At(J,r))+" m</span>",s.onclick=()=>hr(n),we("places").append(s)}let t=$l(we("atlas"),J,Nn(),Re.seat?Pl(J,yn(J,Nn())):fr,"map",dn,ct,Re);we("atlas").onclick=n=>{let r=we("atlas").getBoundingClientRect(),s=t.screen((n.clientX-r.left)/r.width,(n.clientY-r.top)/r.height),o=Object.keys(ln).sort((a,l)=>At(ln[a],s)-At(ln[l],s))[0];At(ln[o],s)<7&&hr(o)}}we("map").onclick=we("journal").onclick=oc;var Zh=()=>J.home?.66:1.75;function ac(){if(Re.seat||Re.door||Re.approach)return null;let i=Nn(),e=yn(J,i);if(e&&At(J,e)<Zh())return i;if(J.runTape===1||J.runTape===2)return null;if(!J.home&&!Ks){for(let[t,n]of Object.entries(ln))if(!(At(J,n)>=Zh()||J.runTape===3&&["market","gym","radio"].includes(t))&&!(t==="motel"&&J.room||t==="phone"&&(!J.room||J.call)||t==="vinyl"&&(!J.call||J.job!=="none")||t==="diner"&&J.meal||t==="station"&&J.ticket||t==="pier"&&J.view))return t}return null}function bm(){Js(Wr?"Gaz pour avancer \xB7 Maintiens Frein pour reculer":"ZQSD ou fl\xE8ches \xB7 Espace pour d\xE9raper \xB7 V pour la vue \xB7 F pour sortir",4600)}function Gy(){Hp(Re,J)?(ht(),$s(),Tn(),_i(),Js("Voiture replac\xE9e \xE0 l\u2019arr\xEAt.")):si("Aucun emplacement libre.")}function Jh(){if(!nn||!we("modal").hidden||J.home||Re.door||ct.airborne||ct.windup||ct.vault)return;if(Re.seat){Ko(),Bh(J,Re),_i();return}if(Re.approach){Qs();return}$s();let i=kp(J,Re);if(!i)return si("Rapproche-toi d\u2019une voiture gar\xE9e.");Re.approach=i.point,pn=i.path,mn=!0,we("tip").hidden=!0,_i()}function Sm(){Re.seat&&gn==="3D"&&(Re.view=1-Re.view,Re.hold=Re.orbit=0,Tn(),si(Re.view?"Vue capot":"Vue ext\xE9rieure"))}we("car").onclick=we("outCar").onclick=Jh;we("viewCar").onclick=Sm;for(let i of document.querySelectorAll("[data-pad]")){let e=i.dataset.pad;i.oncontextmenu=n=>n.preventDefault(),i.onpointerdown=n=>{!nn||!Re.seat||!we("modal").hidden||Re.door||Re.leaving||(n.preventDefault(),i.setPointerCapture(n.pointerId),Yo[e]=n.pointerId,i.classList.add("down"))};let t=n=>{Yo[e]===n.pointerId&&(delete Yo[e],i.classList.remove("down"))};i.onpointerup=i.onpointercancel=i.onlostpointercapture=t}function Wy(){if(Re.events.length){for(let i of Re.events.splice(0))i==="start"&&(Hr=-10,fr=[],bm()),i==="out"&&(fr=[],ct=Bo(J),we("tip").hidden=!0,Ko()),i==="shut"&&(Yn.door(),Tn(),Hr=-10),i==="blocked"&&si("Porti\xE8res bloqu\xE9es. Avance un peu."),i==="edge"&&si("Fin de la route \xB7 Maintiens le frein pour reculer.");_i()}}function _i(){let i=Nn(),e=yn(J,i),t=ac(),n=Re.fleet[Re.seat];if(we("hud").classList.toggle("riding",!!n),we("wheelHUD").hidden=!n,we("car").hidden=J.home,we("car").disabled=!!(ct.airborne||ct.windup||Re.door),Ct("carText",Re.approach?"Annuler":"Conduire"),n){Ct("where",Ah(J.x)),Ct("clock",ic(J.mins)),Ct("cash",Xr(J.money));let o=e&&At(J,e)<(i==="market"?26:11.2);Ct("objective",o?"Descends de voiture":e?zs(J,i):"Balade libre"),Ct("distance",e?e.name+" \xB7 "+Math.round(At(J,e))+" m":Math.round(Re.trip)+" m parcourus"),Ct("kmh",String(Np(n))),Ct("model",Uh(n)),Ct("gear",n.gear<0?"R":String(n.gear)),we("rpm").style.setProperty("--rest",Math.round(100-nt(n.rev/55,0,100))+"%"),we("outCar").disabled=!!(Re.door||Re.leaving),Ct("outCar",Re.leaving?"Arr\xEAt\u2026":"Sortir"),we("viewCar").hidden=gn!=="3D",we("map").hidden=!1;return}Ct("where",J.home?"Lake Aldercrest":Ah(J.x)),Ct("clock",ic(J.mins)),Ct("cash",Xr(J.money)),Ct("objective",zs(J,i)),Ct("distance",e?(J.home?"":e.name+" \xB7 ")+Math.round(At(J,e))+" m":"Miraluz");let r=mn?"Arr\xEAter":t?t==="motel"&&J.job==="carry"?"Livrer le colis":yn(J,t).act:e?"Y aller":"Choisir un lieu";we("act").dataset.label!==r&&(we("act").dataset.label=r,we("act").innerHTML=(!t&&!mn?Jo("flag"):"")+r),we("map").hidden=J.home,we("sprint").hidden=J.home,we("leap").hidden=J.home;let s=!!(ct.airborne||ct.windup||ct.vault||Re.door);if(Re.approach&&(Ct("objective","Rejoins la voiture"),Ct("distance",Uh(Re.fleet[Re.approach.id])+" \xB7 "+Math.round(At(J,Re.approach))+" m")),we("act").disabled=s,!J.home){let o=!!(ct.vault||!s&&Nh(J)),a=o?"Franchir":"Sauter";Ct("leapText",a),we("leap").classList.toggle("ready",o),we("leap").title=a+" (Espace)",we("leap").disabled=s||ct.cooldown>0}}function Tm(){Re?.seat||Re?.door||!nn||!we("modal").hidden||J.home||ct.airborne||ct.windup||ct.cooldown>0||(Tn(),Cp(ct,J)&&(Re.approach=null,mn=!1,pn=[],ri=null,_i()))}we("leap").onclick=Tm;function $h(){if(Re?.seat||Re?.door||!nn||!we("modal").hidden||ct.airborne||ct.windup||ct.vault)return;if(mn){Qs();return}let i=ac(),e=yn(J,Nn());if(i)return Hy(i);if(!e)return oc();pn=Or(J,e,J.home),mn=pn.length>0,mn||si("Rapproche-toi de la rue pour relancer le guidage."),_i()}we("act").onclick=$h;we("sprint").onclick=()=>{js=!js,we("sprint").setAttribute("aria-pressed",js),si(js?"Course activ\xE9e":"Marche")};var Sn=null,Ys=null,Wo=[0,0];function qh(i,e){let t=Math.max(1,Math.hypot(i,e)/40);tc=[i/t/40,e/t/40],we("joy").firstElementChild.style.transform="translate("+i/t+"px,"+e/t+"px)"}function Xy(i){if(!nn||!we("modal").hidden)return;let e=i.currentTarget===we("joy");if(i.type==="pointerdown"){if(i.button!==0)return;if(i.currentTarget.setPointerCapture(i.pointerId),Re.seat){Sn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0};return}if(e||i.pointerType==="touch"&&i.clientX<innerWidth*.42&&!J.home&&Ys===null){let t=we("joy").getBoundingClientRect();Wo=e?[t.left+t.width/2,t.top+t.height/2]:[i.clientX,i.clientY],Ys=i.pointerId,e&&qh(i.clientX-Wo[0],i.clientY-Wo[1])}else Sn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0}}else if(i.type==="pointermove"){if(i.pointerId===Ys){qh(i.clientX-Wo[0],i.clientY-Wo[1]);return}if(!Sn||Sn.id!==i.pointerId)return;let t=i.clientX-Sn.x,n=i.clientY-Sn.y;if(Sn.x=i.clientX,Sn.y=i.clientY,Sn.d+=Math.abs(t)+Math.abs(n),J.home||gn==="plan")return;if(Re.seat){Re.orbit=nt(Re.orbit-t*.0061,-Math.PI,Math.PI),Re.hold=1.5;return}ri=null,J.yaw-=t*.0061,Gr.look(n*.004)}else{if(i.pointerId===Ys&&(Ys=null,qh(0,0)),!Re.seat&&!Re.door&&Sn?.id===i.pointerId&&i.type==="pointerup"&&Sn.d<8){let t,n=i.clientX/innerWidth,r=i.clientY/innerHeight;if(gn==="plan"&&jh)t=jh.screen(n,r);else if(J.home){let s=new Ml;s.setFromCamera({x:n*2-1,y:1-r*2},Gr.homeCam),t=s.ray.intersectPlane(new Kn(new V(0,1,0),0),new V)}if(t&&!ct.airborne&&!ct.windup&&!ct.vault){let s=yn(J,Nn());if(s&&At(t,s)<Zh()*1.42)return $h();Pn(t.x,t.z,J.home)&&(Re.approach=null,pn=Or(J,{x:t.x,z:t.z},J.home),mn=!!pn.length)}}Sn?.id===i.pointerId&&(Sn=null)}}for(let i of["scene","alt","joy"])for(let e of["pointerdown","pointermove","pointerup","pointercancel","lostpointercapture"])we(i).addEventListener(e,Xy);we("scene").onwheel=i=>{nn&&Gr&&we("modal").hidden&&Gr.zoom(Math.sign(i.deltaY)*.42)};function qy(i){let e=i.key.toLowerCase();if(i.repeat||ec){nn&&(e===" "||e.startsWith("arrow"))&&i.preventDefault();return}if(!we("modal").hidden){if(e==="escape"&&nc){nc();return}if(["e"," "].includes(e)){let t=we("paper").querySelectorAll("button.choice");t.length===1&&(i.preventDefault(),t[0].click())}return}if(nn){if(e==="escape"||e==="p")return i.preventDefault(),$o();if(e==="m"||e==="c")return i.preventDefault(),oc();if(e==="f"&&!J.home)return i.preventDefault(),Jh();if(Re.seat){if(e==="v")return i.preventDefault(),Sm();if(e==="e")return i.preventDefault(),Jh();(e===" "||e.startsWith("arrow"))&&i.preventDefault(),wt[e]=1;return}if(e===" "&&!J.home)return i.preventDefault(),Tm();if(e==="e"||e===" ")return i.preventDefault(),$h();e.startsWith("arrow")&&i.preventDefault(),wt[e]=1}}window.addEventListener("keydown",qy);window.addEventListener("keyup",i=>delete wt[i.key.toLowerCase()]);window.addEventListener("blur",()=>{Ko(),nn&&Tn()});window.addEventListener("pagehide",()=>{nn&&Tn()});document.addEventListener("visibilitychange",()=>{document.hidden&&nn&&(Tn(),Ko(),we("modal").hidden&&$o())});var mm=0,Kh=0,gm=0,Hr=0,Xo=0;function Yy(i){let e=c=>Yo[c]!==void 0;if(Re.seat||Re.door){let c=+!!(wt.a||wt.q||wt.arrowleft||e("left"))-+!!(wt.d||wt.arrowright||e("right")),u=+!!(wt.w||wt.z||wt.arrowup||e("gas")),h=+!!(wt.s||wt.arrowdown||e("brake"));return zh(Re,J,i,{steer:c,gas:u,brake:h,hand:!!wt[" "]||e("hand")}),Wy(),Math.abs(Re.fleet[Re.seat]?.speed||0)}zh(Re,J,i);let t=(wt.d||wt.arrowright||0)-(wt.a||wt.q||wt.arrowleft||0)+tc[0],n=(wt.w||wt.z||wt.arrowup||0)-(wt.s||wt.arrowdown||0)-tc[1],r=gn==="3D"&&!J.home?J.yaw:0,s=t*Math.cos(r)+n*Math.sin(r),o=-n*Math.cos(r)+t*Math.sin(r);Math.hypot(s,o)>.13?(Re.approach=null,mn=!1,pn=[],ri=null):s=o=0;let a=mn&&pn.length?pn[0]:null;a?(ri=null,!J.home&&gn==="3D"&&(J.yaw=In(J.yaw,Math.atan2(a.x-J.x,J.z-a.z),1-Math.exp(-i*3.1)))):ri!==null&&(J.angle=In(J.angle,ri,1-Math.exp(-i*10)),J.yaw=In(J.yaw,ri,1-Math.exp(-i*5.5)),Math.abs(In(J.yaw,ri,1)-J.yaw)<.007&&(ri=null));let l=Pp(ct,J,i,{x:s,z:o,run:js||!!wt.shift,point:a,final:pn.length===1,cars:Re.traffic});if(a&&At(J,a)<1e-5){if(pn.shift(),Xo=0,!pn.length){if(mn=!1,Dh(ct),Re.approach){let u=Re.approach;return Re.approach=null,Vp(J,Re,u)||si("Passage occup\xE9 \xB7 R\xE9essaie dans un instant."),_i(),l}let c=ac();c&&(Yn.tone(785,.14,.08),J.home||(ri=yn(J,c).face??(yn(J,c).x<0?-Math.PI/2:Math.PI/2))),Tn(),_i()}}else a&&l<.001&&i>0?(Xo+=i,Xo>.23&&($s(),Xo=0,si("Chemin bloqu\xE9. Relance le guidage."))):Xo=0;return l}function Qh(i,e){let t=Re.approach||yn(J,Nn()),n;gn==="3D"?n=Gr.draw(J,i,dn,e,t,ct,Re):jh=$l(we("alt"),J,Re.approach?null:Nn(),mn?pn:fr,"play",dn,ct,Re);let r=t&&n&&n[2]<1&&n[2]>-1&&Math.abs(n[0])<.81&&Math.abs(n[1])<.57&&!J.home&&At(J,t)>3.7&&At(J,t)<32;we("label").hidden=!r,r&&(we("label").style.left=(1+n[0])*50+"%",we("label").style.top=(1-n[1])*50+"%",Ct("label",(t.short||"Voiture")+" \xB7 "+Math.round(At(J,t))+" m")),!J.home&&(!i||dn-Kh>.075)&&(Kh=dn,$l(we("radar"),J,Re.approach?null:Nn(),mn?pn:fr,"radar",dn,ct,Re))}function Am(i){if(requestAnimationFrame(Am),!nn||!we("modal").hidden||document.hidden){qo=i;return}if(Wr&&i-qo<28)return;let e=Math.min(Re.seat?.25:1.3,Math.max(0,(i-qo)/1e3));qo=i,dn+=e,J.home||(J.mins+=e*.2),Wr&&gn==="3D"&&!J.home&&Yh>.69&&(Ql=Math.max(0,Ql+(e>.049&&e<.5?e:-e*.74)),Ql>2.65&&(Yh*=.82,Ql=0,sc()));let t=0,n=Math.max(1,Math.ceil(e/.034));for(let r=0;r<n;r++)t+=Yy(e/n)/n;if(ct.events.length)for(let r of ct.events.splice(0))Yn.impact(r,J.home);if(Yn.motor(Re.fleet[Re.seat]),Re.seat&&dn-Hr>.28&&(fr=Pl(J,yn(J,Nn())),Hr=dn),dn-Hr>.65&&!Re.seat&&!Re.door&&!mn&&!ct.airborne&&!ct.vault){let r=yn(J,Nn());fr=r?Or(J,r,J.home):[],Hr=dn}dn-mm>(Re.seat?.046:.095)&&(_i(),mm=dn),dn-gm>2&&(Tn(),gm=dn);try{Qh(Math.min(.12,e),t)}catch(r){if(gn==="3D")console.warn("3D interrompue",r),jo();else throw r}}_m();requestAnimationFrame(Am);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
