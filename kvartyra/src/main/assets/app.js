(()=>{var pm=0,Ku=1,mm=2;var pf=1,Xh=2,pi=3,ei=0,$e=1,Xe=2,Ni=0,Ks=1,Eo=2,ju=3,wo=4,gm=5,os=100,xm=101,_m=102,vm=103,ym=104,Mm=200,bm=201,Sm=202,Em=203,_c=204,vc=205,wm=206,Tm=207,Am=208,Rm=209,Cm=210,Pm=211,Im=212,Lm=213,Dm=214,yc=0,Mc=1,bc=2,er=3,Sc=4,Ec=5,wc=6,Tc=7,mf=0,Um=1,Nm=2,Fi=0,Fm=1,Om=2,Bm=3,zm=4,km=5,Hm=6,$h=7;var gf=300,nr=301,ir=302,Ac=303,Rc=304,il=306,sr=1e3,cs=1001,Cc=1002,an=1003,Vm=1004;var Ha=1005;var jn=1006,Ol=1007;var hs=1008;var xi=1009,xf=1010,_f=1011,ia=1012,qh=1013,us=1014,Qn=1015,_a=1016,Yh=1017,Zh=1018,rr=1020,vf=35902,yf=1021,Mf=1022,_n=1023,bf=1024,Sf=1025,js=1026,ar=1027,Jh=1028,Kh=1029,Ef=1030,jh=1031;var Qh=1033,vo=33776,yo=33777,Mo=33778,bo=33779,Pc=35840,Ic=35841,Lc=35842,Dc=35843,Uc=36196,Nc=37492,Fc=37496,Oc=37808,Bc=37809,zc=37810,kc=37811,Hc=37812,Vc=37813,Gc=37814,Wc=37815,Xc=37816,$c=37817,qc=37818,Yc=37819,Zc=37820,Jc=37821,So=36492,Kc=36494,jc=36495,wf=36283,Qc=36284,th=36285,eh=36286;var To=2300,nh=2301,Bl=2302,Qu=2400,td=2401,ed=2402;var Gm=3200,Wm=3201;var Tf=0,Xm=1,Di="",We="srgb",gr="srgb-linear",sl="linear",xe="srgb";var Ps=7680;var nd=519,$m=512,qm=513,Ym=514,Af=515,Zm=516,Jm=517,Km=518,jm=519,ih=35044;var id="300 es",mi=2e3,Ao=2001,Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sd=1234567,Kr=Math.PI/180,or=180/Math.PI;function ti(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function tu(n,t){return(n%t+t)%t}function Qm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function t0(n,t,e){return n!==t?(e-n)/(t-n):0}function jr(n,t,e){return(1-e)*n+e*t}function e0(n,t,e,i){return jr(n,t,1-Math.exp(-e*i))}function n0(n,t=1){return t-Math.abs(tu(n,t*2)-t)}function i0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function s0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function r0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function a0(n,t){return n+Math.random()*(t-n)}function o0(n){return n*(.5-Math.random())}function l0(n){n!==void 0&&(sd=n);let t=sd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function c0(n){return n*Kr}function h0(n){return n*or}function u0(n){return(n&n-1)===0&&n!==0}function d0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function f0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function p0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Dn={DEG2RAD:Kr,RAD2DEG:or,generateUUID:ti,clamp:Ke,euclideanModulo:tu,mapLinear:Qm,inverseLerp:t0,lerp:jr,damp:e0,pingpong:n0,smoothstep:i0,smootherstep:s0,randInt:r0,randFloat:a0,randFloatSpread:o0,seededRandom:l0,degToRad:c0,radToDeg:h0,isPowerOfTwo:u0,ceilPowerOfTwo:d0,floorPowerOfTwo:f0,setQuaternionFromProperEuler:p0,normalize:me,denormalize:Gn},bt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],S=s[1],_=s[4],v=s[7],D=s[2],A=s[5],P=s[8];return r[0]=a*x+o*S+l*D,r[3]=a*m+o*_+l*A,r[6]=a*p+o*v+l*P,r[1]=c*x+h*S+u*D,r[4]=c*m+h*_+u*A,r[7]=c*p+h*v+u*P,r[2]=d*x+f*S+g*D,r[5]=d*m+f*_+g*A,r[8]=d*p+f*v+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(zl.makeScale(t,e)),this}rotate(t){return this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zl=new qt;function Rf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function m0(){let n=Ro("canvas");return n.style.display="block",n}var rd={};function Zr(n){n in rd||(rd[n]=!0,console.warn(n))}function g0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function x0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(n.r=gi(n.r),n.g=gi(n.g),n.b=gi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(n.r=Qs(n.r),n.g=Qs(n.g),n.b=Qs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Di?sl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ad=[.64,.33,.3,.6,.15,.06],od=[.2126,.7152,.0722],ld=[.3127,.329],cd=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[gr]:{primaries:ad,whitePoint:ld,transfer:sl,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:od,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:ad,whitePoint:ld,transfer:xe,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:od,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});var Is,sh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Is===void 0&&(Is=Ro("canvas")),Is.width=t.width,Is.height=t.height;let i=Is.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},v0=0,Co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kl(s[a].image)):r.push(kl(s[a]))}else r=kl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function kl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?sh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var y0=0,vn=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cs,s=cs,r=jn,a=hs,o=_n,l=xi,c=n.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=ti(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=gf;vn.DEFAULT_ANISOTROPY=1;var ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,D=(p+1)/2,A=(h+d)/4,P=(u+x)/4,U=(g+m)/4;return _>v&&_>D?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=P/i):v>D?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=U/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=P/r,s=U/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rh=class extends Oi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends rh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Po=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ah=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,S=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let D=Math.sqrt(_),A=Math.atan2(D,p*S);m=Math.sin(m*A)/D,o=Math.sin(o*A)/D}let v=o*S;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new R,ud=new Wn,vi=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Br),Ga.subVectors(this.max,Br),Ls.subVectors(t.a,Br),Ds.subVectors(t.b,Br),Us.subVectors(t.c,Br),Ai.subVectors(Ds,Ls),Ri.subVectors(Us,Ds),ts.subVectors(Ls,Us);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-ts.z,ts.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,ts.z,0,-ts.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-ts.y,ts.x,0];return!Vl(e,Ls,Ds,Us,Ga)||(e=[1,0,0,0,1,0,0,0,1],!Vl(e,Ls,Ds,Us,Ga))?!1:(Wa.crossVectors(Ai,Ri),e=[Wa.x,Wa.y,Wa.z],Vl(e,Ls,Ds,Us,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new R,new R,new R,new R,new R,new R,new R,new R],kn=new R,Va=new vi,Ls=new R,Ds=new R,Us=new R,Ai=new R,Ri=new R,ts=new R,Br=new R,Ga=new R,Wa=new R,es=new R;function Vl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){es.fromArray(n,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=i.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var M0=new vi,zr=new R,Gl=new R,Bi=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):M0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Gl)),this.expandByPoint(zr.copy(t.center).sub(Gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new R,Wl=new R,Xa=new R,Ci=new R,Xl=new R,$a=new R,$l=new R,sa=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wl.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(Wl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),o=Ci.dot(this.direction),l=-Ci.dot(Xa),c=Ci.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wl).addScaledVector(Xa,d),f}intersectSphere(t,e){hi.subVectors(t.center,this.origin);let i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,i,s,r){Xl.subVectors(e,t),$a.subVectors(i,t),$l.crossVectors(Xl,$a);let a=this.direction.dot($l),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,t);let l=o*this.direction.dot($a.crossVectors(Ci,$a));if(l<0)return null;let c=o*this.direction.dot(Xl.cross(Ci));if(c<0||l+c>a)return null;let h=-o*Ci.dot($l);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),a=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b0,t,S0)}lookAt(t,e,i){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Pi.crossVectors(i,wn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Pi.crossVectors(i,wn)),Pi.normalize(),qa.crossVectors(wn,Pi),s[0]=Pi.x,s[4]=qa.x,s[8]=wn.x,s[1]=Pi.y,s[5]=qa.y,s[9]=wn.y,s[2]=Pi.z,s[6]=qa.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],S=i[3],_=i[7],v=i[11],D=i[15],A=s[0],P=s[4],U=s[8],w=s[12],y=s[1],L=s[5],F=s[9],H=s[13],Y=s[2],Q=s[6],V=s[10],rt=s[14],X=s[3],nt=s[7],ct=s[11],It=s[15];return r[0]=a*A+o*y+l*Y+c*X,r[4]=a*P+o*L+l*Q+c*nt,r[8]=a*U+o*F+l*V+c*ct,r[12]=a*w+o*H+l*rt+c*It,r[1]=h*A+u*y+d*Y+f*X,r[5]=h*P+u*L+d*Q+f*nt,r[9]=h*U+u*F+d*V+f*ct,r[13]=h*w+u*H+d*rt+f*It,r[2]=g*A+x*y+m*Y+p*X,r[6]=g*P+x*L+m*Q+p*nt,r[10]=g*U+x*F+m*V+p*ct,r[14]=g*w+x*H+m*rt+p*It,r[3]=S*A+_*y+v*Y+D*X,r[7]=S*P+_*L+v*Q+D*nt,r[11]=S*U+_*F+v*V+D*ct,r[15]=S*w+_*H+v*rt+D*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,_=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,v=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,D=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,A=e*S+i*_+s*v+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return t[0]=S*P,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*P,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*P,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*P,t[4]=_*P,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*P,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*P,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*P,t[8]=v*P,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*P,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*P,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*P,t[12]=D*P,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*P,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*P,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,S=l*c,_=l*h,v=l*u,D=i.x,A=i.y,P=i.z;return s[0]=(1-(x+p))*D,s[1]=(f+v)*D,s[2]=(g-_)*D,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(d+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+_)*P,s[9]=(m-S)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),o=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let c=1/r,h=1/a,u=1/o;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=mi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(o===mi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ao)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=mi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h,g,x;if(o===mi)g=(a+r)*u,x=-2*u;else if(o===Ao)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ns=new R,Hn=new te,b0=new R(0,0,0),S0=new R(1,1,1),Pi=new R,qa=new R,wn=new R,dd=new te,fd=new Wn,ni=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fd.setFromEuler(this),this.setFromQuaternion(fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},E0=0,pd=new R,Fs=new Wn,ui=new te,Ya=new R,kr=new R,w0=new R,T0=new Wn,md=new R(1,0,0),gd=new R(0,1,0),xd=new R(0,0,1),_d={type:"added"},A0={type:"removed"},Os={type:"childadded",child:null},ql={type:"childremoved",child:null},ze=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new R,e=new ni,i=new Wn,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new qt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(md,t)}rotateY(t){return this.rotateOnAxis(gd,t)}rotateZ(t){return this.rotateOnAxis(xd,t)}translateOnAxis(t,e){return pd.copy(t).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(md,t)}translateY(t){return this.translateOnAxis(gd,t)}translateZ(t){return this.translateOnAxis(xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ya.copy(t):Ya.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(kr,Ya,this.up):ui.lookAt(Ya,kr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(ui),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_d),Os.child=t,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(A0),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_d),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,w0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,T0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ze.DEFAULT_UP=new R(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new R,di=new R,Yl=new R,fi=new R,Bs=new R,zs=new R,vd=new R,Zl=new R,Jl=new R,Kl=new R,jl=new ue,Ql=new ue,tc=new ue,Ui=class n{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),di.subVectors(i,e),Yl.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(di),l=Vn.dot(Yl),c=di.dot(di),h=di.dot(Yl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return jl.setScalar(0),Ql.setScalar(0),tc.setScalar(0),jl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,i),tc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jl,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(tc,r.z),a}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),di.subVectors(t,e),Vn.cross(di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Vn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,i),zs.subVectors(r,i),Zl.subVectors(t,i);let l=Bs.dot(Zl),c=zs.dot(Zl);if(l<=0&&c<=0)return e.copy(i);Jl.subVectors(t,s);let h=Bs.dot(Jl),u=zs.dot(Jl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Bs,a);Kl.subVectors(t,r);let f=Bs.dot(Kl),g=zs.dot(Kl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(zs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return vd.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(vd,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(Bs,a).addScaledVector(zs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Za={h:0,s:0,l:0};function ec(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=tu(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ec(a,r,t+1/3),this.g=ec(a,r,t),this.b=ec(a,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=We){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let i=Cf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ae.fromWorkingColorSpace(rn.copy(this),t),Math.round(Ke(rn.r*255,0,255))*65536+Math.round(Ke(rn.g*255,0,255))*256+Math.round(Ke(rn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(rn.copy(this),e);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=We){ae.fromWorkingColorSpace(rn.copy(this),t);let e=rn.r,i=rn.g,s=rn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(Za);let i=jr(Ii.h,Za.h,e),s=jr(Ii.s,Za.s,e),r=jr(Ii.l,Za.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Vt;Vt.NAMES=Cf;var R0=0,yi=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ti(),this.name="",this.blending=Ks,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=vc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(i.blending=this.blending),this.side!==ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_c&&(i.blendSrc=this.blendSrc),this.blendDst!==vc&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Le=class extends yi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new R,Ja=new bt,Qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ih,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ih&&(t.usage=this.usage),t}};var Io=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Lo=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ge=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},C0=0,Pn=new te,nc=new ze,ks=new R,Tn=new vi,Hr=new vi,Ge=new R,Fe=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rf(t)?Lo:Io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(Tn.min,Hr.min),Tn.expandByPoint(Ge),Ge.addVectors(Tn.max,Hr.max),Tn.expandByPoint(Ge)):(Tn.expandByPoint(Hr.min),Tn.expandByPoint(Hr.max))}Tn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ge.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(t,c),Ge.add(ks)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new R,l[U]=new R;let c=new R,h=new R,u=new R,d=new bt,f=new bt,g=new bt,x=new R,m=new R;function p(U,w,y){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[U].add(x),o[w].add(x),o[y].add(x),l[U].add(m),l[w].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let U=0,w=S.length;U<w;++U){let y=S[U],L=y.start,F=y.count;for(let H=L,Y=L+F;H<Y;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new R,v=new R,D=new R,A=new R;function P(U){D.fromBufferAttribute(s,U),A.copy(D);let w=o[U];_.copy(w),_.sub(D.multiplyScalar(D.dot(w))).normalize(),v.crossVectors(A,w);let L=v.dot(l[U])<0?-1:1;a.setXYZW(U,_.x,_.y,_.z,L)}for(let U=0,w=S.length;U<w;++U){let y=S[U],L=y.start,F=y.count;for(let H=L,Y=L+F;H<Y;H+=3)P(t.getX(H+0)),P(t.getX(H+1)),P(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yd=new te,ns=new sa,Ka=new Bi,Md=new R,ja=new R,Qa=new R,to=new R,ic=new R,eo=new R,bd=new R,no=new R,St=class extends ze{constructor(t=new Fe,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ic.fromBufferAttribute(u,t),a?eo.addScaledVector(ic,h):eo.addScaledVector(ic.sub(e),h))}e.add(eo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Ka.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Ka,Md)===null||ns.origin.distanceToSquared(Md)>(t.far-t.near)**2))&&(yd.copy(r).invert(),ns.copy(t.ray).applyMatrix4(yd),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,D=_;v<D;v+=3){let A=o.getX(v),P=o.getX(v+1),U=o.getX(v+2);s=io(this,p,t,i,c,h,u,A,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=io(this,a,t,i,c,h,u,S,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,D=_;v<D;v+=3){let A=v,P=v+1,U=v+2;s=io(this,p,t,i,c,h,u,A,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=m,_=m+1,v=m+2;s=io(this,a,t,i,c,h,u,S,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function P0(n,t,e,i,s,r,a,o){let l;if(t.side===$e?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ei,o),l===null)return null;no.copy(o),no.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(no);return c<e.near||c>e.far?null:{distance:c,point:no.clone(),object:n}}function io(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ja),n.getVertexPosition(l,Qa),n.getVertexPosition(c,to);let h=P0(n,t,e,i,ja,Qa,to,bd);if(h){let u=new R;Ui.getBarycoord(bd,ja,Qa,to,u),s&&(h.uv=Ui.getInterpolatedAttribute(s,o,l,c,u,new bt)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,o,l,c,u,new bt)),a&&(h.normal=Ui.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};Ui.getNormal(ja,Qa,to,d.normal),h.face=d,h.barycoord=u}return h}var De=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function g(x,m,p,S,_,v,D,A,P,U,w){let y=v/P,L=D/U,F=v/2,H=D/2,Y=A/2,Q=P+1,V=U+1,rt=0,X=0,nt=new R;for(let ct=0;ct<V;ct++){let It=ct*L-H;for(let Ht=0;Ht<Q;Ht++){let jt=Ht*y-F;nt[x]=jt*S,nt[m]=It*_,nt[p]=Y,c.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[p]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Ht/P),u.push(1-ct/U),rt+=1}}for(let ct=0;ct<U;ct++)for(let It=0;It<P;It++){let Ht=d+It+Q*ct,jt=d+It+Q*(ct+1),J=d+(It+1)+Q*(ct+1),lt=d+(It+1)+Q*ct;l.push(Ht,jt,lt),l.push(jt,J,lt),X+=6}o.addGroup(f,X,w),f+=X,d+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function I0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var L0={clone:lr,merge:pn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends yi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=I0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Do=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new R,Sd=new bt,Ed=new bt,je=class extends Do{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Sd,Ed),e.subVectors(Ed,Sd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hs=-90,Vs=1,oh=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Hs,Vs,t,e);s.layers=this.layers,this.add(s);let r=new je(Hs,Vs,t,e);r.layers=this.layers,this.add(r);let a=new je(Hs,Vs,t,e);a.layers=this.layers,this.add(a);let o=new je(Hs,Vs,t,e);o.layers=this.layers,this.add(o);let l=new je(Hs,Vs,t,e);l.layers=this.layers,this.add(l);let c=new je(Hs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Uo=class extends vn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:nr,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lh=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Ni});r.uniforms.tEquirect.value=e;let a=new St(s,r),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=jn),new oh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},sc=new R,N0=new R,F0=new qt,In=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sc.subVectors(i,e).cross(N0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(sc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||F0.getNormalMatrix(t),s=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new Bi,so=new R,aa=class{constructor(t=new In,e=new In,i=new In,s=new In,r=new In,a=new In){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],S=s[13],_=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-f,v-p).normalize(),i[1].setComponents(l+r,d+c,m+f,v+p).normalize(),i[2].setComponents(l+a,d+h,m+g,v+S).normalize(),i[3].setComponents(l-a,d-h,m-g,v-S).normalize(),i[4].setComponents(l-o,d-u,m-x,v-_).normalize(),e===mi)i[5].setComponents(l+o,d+u,m+x,v+_).normalize();else if(e===Ao)i[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function If(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function O0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var on=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*d-a;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-S,0),x.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let _=S+c*p,v=S+c*(p+1),D=S+1+c*(p+1),A=S+1+c*p;f.push(_,v,A),f.push(v,D,A)}this.setIndex(f),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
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
#endif`,X0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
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
#endif`,wg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,Pg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Fg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Og=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xx=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,$x=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jx=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kx=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,jx=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Qx=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,t_=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,e_=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,n_=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,i_=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,s_=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,r_=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,a_=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,o_=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,l_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,c_=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,h_=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,u_=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,d_=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,f_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,p_=`uniform vec3 color;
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
}`,m_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,g_=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Kt={alphahash_fragment:B0,alphahash_pars_fragment:z0,alphamap_fragment:k0,alphamap_pars_fragment:H0,alphatest_fragment:V0,alphatest_pars_fragment:G0,aomap_fragment:W0,aomap_pars_fragment:X0,batching_pars_vertex:$0,batching_vertex:q0,begin_vertex:Y0,beginnormal_vertex:Z0,bsdfs:J0,iridescence_fragment:K0,bumpmap_pars_fragment:j0,clipping_planes_fragment:Q0,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:eg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:ag,common:og,cube_uv_reflection_fragment:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:dg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:xg,envmap_pars_fragment:_g,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Pg,envmap_vertex:yg,fog_vertex:Mg,fog_pars_vertex:bg,fog_fragment:Sg,fog_pars_fragment:Eg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ug,lights_physical_fragment:Ng,lights_physical_pars_fragment:Fg,lights_fragment_begin:Og,lights_fragment_maps:Bg,lights_fragment_end:zg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Gg,map_fragment:Wg,map_pars_fragment:Xg,map_particle_fragment:$g,map_particle_pars_fragment:qg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Jg,morphcolor_vertex:Kg,morphnormal_vertex:jg,morphtarget_pars_vertex:Qg,morphtarget_vertex:tx,normal_fragment_begin:ex,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:rx,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:hx,opaque_fragment:ux,packing:dx,premultiplied_alpha_fragment:fx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:yx,shadowmap_vertex:Mx,shadowmask_pars_fragment:bx,skinbase_vertex:Sx,skinning_pars_vertex:Ex,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Ax,specularmap_pars_fragment:Rx,tonemapping_fragment:Cx,tonemapping_pars_fragment:Px,transmission_fragment:Ix,transmission_pars_fragment:Lx,uv_pars_fragment:Dx,uv_pars_vertex:Ux,uv_vertex:Nx,worldpos_vertex:Fx,background_vert:Ox,background_frag:Bx,backgroundCube_vert:zx,backgroundCube_frag:kx,cube_vert:Hx,cube_frag:Vx,depth_vert:Gx,depth_frag:Wx,distanceRGBA_vert:Xx,distanceRGBA_frag:$x,equirect_vert:qx,equirect_frag:Yx,linedashed_vert:Zx,linedashed_frag:Jx,meshbasic_vert:Kx,meshbasic_frag:jx,meshlambert_vert:Qx,meshlambert_frag:t_,meshmatcap_vert:e_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:a_,meshphysical_vert:o_,meshphysical_frag:l_,meshtoon_vert:c_,meshtoon_frag:h_,points_vert:u_,points_frag:d_,shadow_vert:f_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},gt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Kn={basic:{uniforms:pn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:pn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:pn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:pn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:pn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:pn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:pn([gt.points,gt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:pn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:pn([gt.common,gt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:pn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:pn([gt.sprite,gt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:pn([gt.common,gt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:pn([gt.lights,gt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Kn.physical={uniforms:pn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var ro={r:0,b:0,g:0},ss=new ni,x_=new te;function __(n,t,e,i,s,r,a){let o=new Vt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function x(S){let _=!1,v=g(S);v===null?p(o,l):v&&v.isColor&&(p(v,1),_=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===il)?(h===void 0&&(h=new St(new De(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:lr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(_.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(ss)),h.material.toneMapped=ae.getTransfer(v.colorSpace)!==xe,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new St(new on(2,2),new An({name:"BackgroundMaterial",uniforms:lr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ae.getTransfer(v.colorSpace)!==xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,_){S.getRGB(ro,Pf(n)),i.buffers.color.setClear(ro.r,ro.g,ro.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:x,addToRenderList:m}}function v_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,L,F,H,Y){let Q=!1,V=u(H,F,L);r!==V&&(r=V,c(r.object)),Q=f(y,H,F,Y),Q&&g(y,H,F,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(y,L,F,H),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,L,F){let H=F.wireframe===!0,Y=i[y.id];Y===void 0&&(Y={},i[y.id]=Y);let Q=Y[L.id];Q===void 0&&(Q={},Y[L.id]=Q);let V=Q[H];return V===void 0&&(V=d(l()),Q[H]=V),V}function d(y){let L=[],F=[],H=[];for(let Y=0;Y<e;Y++)L[Y]=0,F[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:H,object:y,attributes:{},index:null}}function f(y,L,F,H){let Y=r.attributes,Q=L.attributes,V=0,rt=F.getAttributes();for(let X in rt)if(rt[X].location>=0){let ct=Y[X],It=Q[X];if(It===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(It=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(It=y.instanceColor)),ct===void 0||ct.attribute!==It||It&&ct.data!==It.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function g(y,L,F,H){let Y={},Q=L.attributes,V=0,rt=F.getAttributes();for(let X in rt)if(rt[X].location>=0){let ct=Q[X];ct===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let It={};It.attribute=ct,ct&&ct.data&&(It.data=ct.data),Y[X]=It,V++}r.attributes=Y,r.attributesNum=V,r.index=H}function x(){let y=r.newAttributes;for(let L=0,F=y.length;L<F;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){let F=r.newAttributes,H=r.enabledAttributes,Y=r.attributeDivisors;F[y]=1,H[y]===0&&(n.enableVertexAttribArray(y),H[y]=1),Y[y]!==L&&(n.vertexAttribDivisor(y,L),Y[y]=L)}function S(){let y=r.newAttributes,L=r.enabledAttributes;for(let F=0,H=L.length;F<H;F++)L[F]!==y[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function _(y,L,F,H,Y,Q,V){V===!0?n.vertexAttribIPointer(y,L,F,Y,Q):n.vertexAttribPointer(y,L,F,H,Y,Q)}function v(y,L,F,H){x();let Y=H.attributes,Q=F.getAttributes(),V=L.defaultAttributeValues;for(let rt in Q){let X=Q[rt];if(X.location>=0){let nt=Y[rt];if(nt===void 0&&(rt==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),rt==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){let ct=nt.normalized,It=nt.itemSize,Ht=t.get(nt);if(Ht===void 0)continue;let jt=Ht.buffer,J=Ht.type,lt=Ht.bytesPerElement,Pt=J===n.INT||J===n.UNSIGNED_INT||nt.gpuType===qh;if(nt.isInterleavedBufferAttribute){let mt=nt.data,Ft=mt.stride,Ot=nt.offset;if(mt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<X.locationSize;Gt++)p(X.location+Gt,mt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Gt=0;Gt<X.locationSize;Gt++)m(X.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let Gt=0;Gt<X.locationSize;Gt++)_(X.location+Gt,It/X.locationSize,J,ct,Ft*lt,(Ot+It/X.locationSize*Gt)*lt,Pt)}else{if(nt.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)p(X.location+mt,nt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let mt=0;mt<X.locationSize;mt++)m(X.location+mt);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let mt=0;mt<X.locationSize;mt++)_(X.location+mt,It/X.locationSize,J,ct,It*lt,It/X.locationSize*mt*lt,Pt)}}else if(V!==void 0){let ct=V[rt];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(X.location,ct);break;case 3:n.vertexAttrib3fv(X.location,ct);break;case 4:n.vertexAttrib4fv(X.location,ct);break;default:n.vertexAttrib1fv(X.location,ct)}}}}S()}function D(){U();for(let y in i){let L=i[y];for(let F in L){let H=L[F];for(let Y in H)h(H[Y].object),delete H[Y];delete L[F]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let L=i[y.id];for(let F in L){let H=L[F];for(let Y in H)h(H[Y].object),delete H[Y];delete L[F]}delete i[y.id]}function P(y){for(let L in i){let F=i[L];if(F[y.id]===void 0)continue;let H=F[y.id];for(let Y in H)h(H[Y].object),delete H[Y];delete F[y.id]}}function U(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function y_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function M_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==_n&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let U=P===_a&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==xi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Qn&&!U)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:D,maxSamples:A}}function b_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new In,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,_=S*4,v=p.clippingState||null;l.value=v,v=h(g,d,_,f);for(let D=0;D!==_;++D)v[D]=e[D];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(S,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function S_(n){let t=new WeakMap;function e(a,o){return o===Ac?a.mapping=nr:o===Rc&&(a.mapping=ir),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ac||o===Rc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new lh(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var No=class extends Do{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zs=4,wd=[.125,.215,.35,.446,.526,.582],ls=20,rc=new No,Td=new Vt,ac=null,oc=0,lc=0,cc=!1,as=(1+Math.sqrt(5))/2,Gs=1/as,Ad=[new R(-as,Gs,0),new R(as,Gs,0),new R(-Gs,0,as),new R(Gs,0,as),new R(0,as,-Gs),new R(0,as,Gs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],cr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ac=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ac,oc,lc),this._renderer.xr.enabled=cc,t.scissorTest=!1,ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ac=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:_a,format:_n,colorSpace:gr,depthBuffer:!1},s=Rd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E_(r)),this._blurMaterial=w_(r,t,e)}return s}_compileMaterial(t){let e=new St(this._lodPlanes[0],t);this._renderer.compile(e,rc)}_sceneToCubeUV(t,e,i,s){let o=new je(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Td),h.toneMapping=Fi,h.autoClear=!1;let f=new Le({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new St(new De,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Td),x=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;ao(s,S*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===nr||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new St(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ao(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,rc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ad[(s-r-1)%Ad.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new St(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ls-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ls;m>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ls}`);let p=[],S=0;for(let P=0;P<ls;++P){let U=P/x,w=Math.exp(-U*U/2);p.push(w),P===0?S+=w:P<m&&(S+=2*w)}for(let P=0;P<p.length;P++)p[P]=p[P]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let v=this._sizeLods[s],D=3*v*(s>_-Zs?s-_+Zs:0),A=4*(this._cubeSize-v);ao(e,D,A,3*v,2*v),l.setRenderTarget(e),l.render(u,rc)}};function E_(n){let t=[],e=[],i=[],s=n,r=n-Zs+1+wd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Zs?l=wd[a-n+Zs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let A=0;A<f;A++){let P=A%3*2/3-1,U=A>2?0:-1,w=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];S.set(w,x*g*A),_.set(d,m*g*A);let y=[A,A,A,A,A,A];v.set(y,p*g*A)}let D=new Fe;D.setAttribute("position",new Qe(S,x)),D.setAttribute("uv",new Qe(_,m)),D.setAttribute("faceIndex",new Qe(v,p)),t.push(D),s>Zs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Rd(n,t,e){let i=new _i(n,t,e);return i.texture.mapping=il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ao(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function w_(n,t,e){let i=new Float32Array(ls),s=new R(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eu(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Cd(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eu(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Pd(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function eu(){return`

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
	`}function T_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ac||l===Rc,h=l===nr||l===ir;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new cr(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new cr(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function A_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function R_(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let _=0,v=S.length;_<v;_+=3){let D=S[_+0],A=S[_+1],P=S[_+2];d.push(D,A,A,P,P,D)}}else if(g!==void 0){let S=g.array;x=g.version;for(let _=0,v=S.length/3-1;_<v;_+=3){let D=_+0,A=_+1,P=_+2;d.push(D,A,A,P,P,D)}}else return;let m=new(Rf(d)?Lo:Io)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function C_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function P_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function I_(n,t,e){let i=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*D*4*u),P=new Po(A,v,D,u);P.type=Qn,P.needsUpdate=!0;let U=_*4;for(let y=0;y<u;y++){let L=m[y],F=p[y],H=S[y],Y=v*D*4*y;for(let Q=0;Q<L.count;Q++){let V=Q*U;f===!0&&(s.fromBufferAttribute(L,Q),A[Y+V+0]=s.x,A[Y+V+1]=s.y,A[Y+V+2]=s.z,A[Y+V+3]=0),g===!0&&(s.fromBufferAttribute(F,Q),A[Y+V+4]=s.x,A[Y+V+5]=s.y,A[Y+V+6]=s.z,A[Y+V+7]=0),x===!0&&(s.fromBufferAttribute(H,Q),A[Y+V+8]=s.x,A[Y+V+9]=s.y,A[Y+V+10]=s.z,A[Y+V+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new bt(v,D)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function L_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Fo=class extends vn{constructor(t,e,i,s,r,a,o,l,c,h=js){if(h!==js&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===js&&(i=us),i===void 0&&h===ar&&(i=rr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Lf=new vn,Id=new Fo(1,1),Df=new Po,Uf=new ah,Nf=new Uo,Ld=[],Dd=[],Ud=new Float32Array(16),Nd=new Float32Array(9),Fd=new Float32Array(4);function xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ld[s];if(r===void 0&&(r=new Float32Array(s),Ld[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rl(n,t){let e=Dd[t];e===void 0&&(e=new Int32Array(t),Dd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function D_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function U_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function O_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;Fd.set(i),n.uniformMatrix2fv(this.addr,!1,Fd),He(e,i)}}function B_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;Nd.set(i),n.uniformMatrix3fv(this.addr,!1,Nd),He(e,i)}}function z_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;Ud.set(i),n.uniformMatrix4fv(this.addr,!1,Ud),He(e,i)}}function k_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function H_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function W_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function X_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function $_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function Y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Id.compareFunction=Af,r=Id):r=Lf,e.setTexture2D(t||r,s)}function Z_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Uf,s)}function J_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Nf,s)}function K_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Df,s)}function j_(n){switch(n){case 5126:return D_;case 35664:return U_;case 35665:return N_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return H_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return X_;case 36295:return $_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return K_}}function Q_(n,t){n.uniform1fv(this.addr,t)}function tv(n,t){let e=xr(t,this.size,2);n.uniform2fv(this.addr,e)}function ev(n,t){let e=xr(t,this.size,3);n.uniform3fv(this.addr,e)}function nv(n,t){let e=xr(t,this.size,4);n.uniform4fv(this.addr,e)}function iv(n,t){let e=xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function sv(n,t){let e=xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function rv(n,t){let e=xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function av(n,t){n.uniform1iv(this.addr,t)}function ov(n,t){n.uniform2iv(this.addr,t)}function lv(n,t){n.uniform3iv(this.addr,t)}function cv(n,t){n.uniform4iv(this.addr,t)}function hv(n,t){n.uniform1uiv(this.addr,t)}function uv(n,t){n.uniform2uiv(this.addr,t)}function dv(n,t){n.uniform3uiv(this.addr,t)}function fv(n,t){n.uniform4uiv(this.addr,t)}function pv(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Lf,r[a])}function mv(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Uf,r[a])}function gv(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Nf,r[a])}function xv(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Df,r[a])}function _v(n){switch(n){case 5126:return Q_;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return hv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return xv}}var ch=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=j_(e.type)}},hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_v(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},hc=/(\w+)(\])?(\[|\.)?/g;function Od(n,t){n.seq.push(t),n.map[t.id]=t}function vv(n,t,e){let i=n.name,s=i.length;for(hc.lastIndex=0;;){let r=hc.exec(i),a=hc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Od(e,c===void 0?new ch(o,n,t):new hh(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new uh(o),Od(e,u)),e=u}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);vv(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Bd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var yv=37297,Mv=0;function bv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var zd=new qt;function Sv(n){ae._getMatrix(zd,ae.workingColorSpace,n);let t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case sl:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+bv(n.getShaderSource(t),a)}else return s}function Ev(n,t){let e=Sv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wv(n,t){let e;switch(t){case Fm:e="Linear";break;case Om:e="Reinhard";break;case Bm:e="Cineon";break;case zm:e="ACESFilmic";break;case Hm:e="AgX";break;case $h:e="Neutral";break;case km:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oo=new R;function Tv(){ae.getLuminanceCoefficients(oo);let n=oo.x.toFixed(4),t=oo.y.toFixed(4),e=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function Rv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Cv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Jr(n){return n!==""}function Hd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(Pv,Lv)}var Iv=new Map;function Lv(n,t){let e=Kt[t];if(e===void 0){let i=Iv.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return dh(e)}var Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(n){return n.replace(Dv,Uv)}function Uv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Nv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===pf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Fv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case nr:case ir:t="ENVMAP_TYPE_CUBE";break;case il:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ov(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ir&&(t="ENVMAP_MODE_REFRACTION"),t}function Bv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mf:t="ENVMAP_BLENDING_MULTIPLY";break;case Um:t="ENVMAP_BLENDING_MIX";break;case Nm:t="ENVMAP_BLENDING_ADD";break}return t}function zv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function kv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Nv(e),c=Fv(e),h=Ov(e),u=Bv(e),d=zv(e),f=Av(e),g=Rv(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jr).join(`
`),p.length>0&&(p+=`
`)):(m=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),p=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Ev("linearToOutputTexel",e.outputColorSpace),Tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),a=dh(a),a=Hd(a,e),a=Vd(a,e),o=dh(o),o=Hd(o,e),o=Vd(o,e),a=Gd(a),o=Gd(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=S+m+a,v=S+p+o,D=Bd(s,s.VERTEX_SHADER,_),A=Bd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,D),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),H=s.getShaderInfoLog(D).trim(),Y=s.getShaderInfoLog(A).trim(),Q=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,D,A);else{let rt=kd(s,D,"vertex"),X=kd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+rt+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(H===""||Y==="")&&(V=!1);V&&(L.diagnostics={runnable:Q,programLog:F,vertexShader:{log:H,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(D),s.deleteShader(A),U=new tr(s,x),w=Cv(s,x)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,yv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=A,this}var Hv=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ph(t),e.set(t,i)),i}},ph=class{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}};function Vv(n,t,e,i,s,r,a){let o=new ra,l=new fh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,L,F,H){let Y=F.fog,Q=H.geometry,V=w.isMeshStandardMaterial?F.environment:null,rt=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),X=rt&&rt.mapping===il?rt.image.height:null,nt=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ct=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,It=ct!==void 0?ct.length:0,Ht=0;Q.morphAttributes.position!==void 0&&(Ht=1),Q.morphAttributes.normal!==void 0&&(Ht=2),Q.morphAttributes.color!==void 0&&(Ht=3);let jt,J,lt,Pt;if(nt){let pe=Kn[nt];jt=pe.vertexShader,J=pe.fragmentShader}else jt=w.vertexShader,J=w.fragmentShader,l.update(w),lt=l.getVertexShaderID(w),Pt=l.getFragmentShaderID(w);let mt=n.getRenderTarget(),Ft=n.state.buffers.depth.getReversed(),Ot=H.isInstancedMesh===!0,Gt=H.isBatchedMesh===!0,re=!!w.map,ne=!!w.matcap,_e=!!rt,C=!!w.aoMap,zt=!!w.lightMap,At=!!w.bumpMap,vt=!!w.normalMap,ot=!!w.displacementMap,kt=!!w.emissiveMap,pt=!!w.metalnessMap,T=!!w.roughnessMap,M=w.anisotropy>0,W=w.clearcoat>0,tt=w.dispersion>0,it=w.iridescence>0,b=w.sheen>0,I=w.transmission>0,O=M&&!!w.anisotropyMap,B=W&&!!w.clearcoatMap,st=W&&!!w.clearcoatNormalMap,G=W&&!!w.clearcoatRoughnessMap,K=it&&!!w.iridescenceMap,at=it&&!!w.iridescenceThicknessMap,ft=b&&!!w.sheenColorMap,dt=b&&!!w.sheenRoughnessMap,Wt=!!w.specularMap,Rt=!!w.specularColorMap,yt=!!w.specularIntensityMap,N=I&&!!w.transmissionMap,ht=I&&!!w.thicknessMap,Z=!!w.gradientMap,et=!!w.alphaMap,_t=w.alphaTest>0,Mt=!!w.alphaHash,Xt=!!w.extensions,ve=Fi;w.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(ve=n.toneMapping);let nn={shaderID:nt,shaderType:w.type,shaderName:w.name,vertexShader:jt,fragmentShader:J,defines:w.defines,customVertexShaderID:lt,customFragmentShaderID:Pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&H._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&H.instanceColor!==null,instancingMorph:Ot&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:gr,alphaToCoverage:!!w.alphaToCoverage,map:re,matcap:ne,envMap:_e,envMapMode:_e&&rt.mapping,envMapCubeUVHeight:X,aoMap:C,lightMap:zt,bumpMap:At,normalMap:vt,displacementMap:d&&ot,emissiveMap:kt,normalMapObjectSpace:vt&&w.normalMapType===Xm,normalMapTangentSpace:vt&&w.normalMapType===Tf,metalnessMap:pt,roughnessMap:T,anisotropy:M,anisotropyMap:O,clearcoat:W,clearcoatMap:B,clearcoatNormalMap:st,clearcoatRoughnessMap:G,dispersion:tt,iridescence:it,iridescenceMap:K,iridescenceThicknessMap:at,sheen:b,sheenColorMap:ft,sheenRoughnessMap:dt,specularMap:Wt,specularColorMap:Rt,specularIntensityMap:yt,transmission:I,transmissionMap:N,thicknessMap:ht,gradientMap:Z,opaque:w.transparent===!1&&w.blending===Ks&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:_t,alphaHash:Mt,combine:w.combine,mapUv:re&&x(w.map.channel),aoMapUv:C&&x(w.aoMap.channel),lightMapUv:zt&&x(w.lightMap.channel),bumpMapUv:At&&x(w.bumpMap.channel),normalMapUv:vt&&x(w.normalMap.channel),displacementMapUv:ot&&x(w.displacementMap.channel),emissiveMapUv:kt&&x(w.emissiveMap.channel),metalnessMapUv:pt&&x(w.metalnessMap.channel),roughnessMapUv:T&&x(w.roughnessMap.channel),anisotropyMapUv:O&&x(w.anisotropyMap.channel),clearcoatMapUv:B&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(w.sheenRoughnessMap.channel),specularMapUv:Wt&&x(w.specularMap.channel),specularColorMapUv:Rt&&x(w.specularColorMap.channel),specularIntensityMapUv:yt&&x(w.specularIntensityMap.channel),transmissionMapUv:N&&x(w.transmissionMap.channel),thicknessMapUv:ht&&x(w.thicknessMap.channel),alphaMapUv:et&&x(w.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(vt||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Q.attributes.uv&&(re||et),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ft,skinning:H.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Ht,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:re&&w.map.isVideoTexture===!0&&ae.getTransfer(w.map.colorSpace)===xe,decodeVideoTextureEmissive:kt&&w.emissiveMap.isVideoTexture===!0&&ae.getTransfer(w.emissiveMap.colorSpace)===xe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Xe,flipSided:w.side===$e,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||Gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)y.push(L),y.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(S(y,w),_(y,w),y.push(n.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function S(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function _(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let y=g[w.type],L;if(y){let F=Kn[y];L=L0.clone(F.uniforms)}else L=w.uniforms;return L}function D(w,y){let L;for(let F=0,H=h.length;F<H;F++){let Y=h[F];if(Y.cacheKey===y){L=Y,++L.usedTimes;break}}return L===void 0&&(L=new kv(n,y,w,r),h.push(L)),L}function A(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:D,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:U}}function Gv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Wv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Xd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function $d(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Wv),i.length>1&&i.sort(d||Xd),s.length>1&&s.sort(d||Xd)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Xv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new $d,n.set(i,[a])):s>=r.length?(a=new $d,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function $v(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Vt};break;case"SpotLight":e={position:new R,direction:new R,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function qv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Yv=0;function Zv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Jv(n){let t=new $v,e=qv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let s=new R,r=new te,a=new te;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,_=0,v=0,D=0,A=0,P=0;c.sort(Zv);for(let w=0,y=c.length;w<y;w++){let L=c[w],F=L.color,H=L.intensity,Y=L.distance,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*H,u+=F.g*H,d+=F.b*H;else if(L.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(L.sh.coefficients[V],H);P++}else if(L.isDirectionalLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let rt=L.shadow,X=e.get(L);X.shadowIntensity=rt.intensity,X.shadowBias=rt.bias,X.shadowNormalBias=rt.normalBias,X.shadowRadius=rt.radius,X.shadowMapSize=rt.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=Q,i.directionalShadowMatrix[f]=L.shadow.matrix,S++}i.directional[f]=V,f++}else if(L.isSpotLight){let V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(F).multiplyScalar(H),V.distance=Y,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[x]=V;let rt=L.shadow;if(L.map&&(i.spotLightMap[D]=L.map,D++,rt.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[x]=rt.matrix,L.castShadow){let X=e.get(L);X.shadowIntensity=rt.intensity,X.shadowBias=rt.bias,X.shadowNormalBias=rt.normalBias,X.shadowRadius=rt.radius,X.shadowMapSize=rt.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=Q,v++}x++}else if(L.isRectAreaLight){let V=t.get(L);V.color.copy(F).multiplyScalar(H),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=V,m++}else if(L.isPointLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let rt=L.shadow,X=e.get(L);X.shadowIntensity=rt.intensity,X.shadowBias=rt.bias,X.shadowNormalBias=rt.normalBias,X.shadowRadius=rt.radius,X.shadowMapSize=rt.mapSize,X.shadowCameraNear=rt.camera.near,X.shadowCameraFar=rt.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=L.shadow.matrix,_++}i.point[g]=V,g++}else if(L.isHemisphereLight){let V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(H),V.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let U=i.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==_||U.numSpotShadows!==v||U.numSpotMaps!==D||U.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+D-A,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,U.directionalLength=f,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=_,U.numSpotShadows=v,U.numSpotMaps=D,U.numLightProbes=P,i.version=Yv++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let _=c[p];if(_.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function qd(n){let t=new Jv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Kv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qd(n),t.set(s,[o])):r>=a.length?(o=new qd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var mh=class extends yi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gh=class extends yi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`;function ty(n,t,e){let i=new aa,s=new bt,r=new bt,a=new ue,o=new mh({depthPacking:Wm}),l=new gh,c={},h=e.maxTextureSize,u={[ei]:$e,[$e]:ei,[Xe]:Xe},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:jv,fragmentShader:Qv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pf;let p=this.type;this.render=function(A,P,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let w=n.getRenderTarget(),y=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ni),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=p!==pi&&this.type===pi,Y=p===pi&&this.type!==pi;for(let Q=0,V=A.length;Q<V;Q++){let rt=A[Q],X=rt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let nt=X.getFrameExtents();if(s.multiply(nt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,X.mapSize.y=r.y)),X.map===null||H===!0||Y===!0){let It=this.type!==pi?{minFilter:an,magFilter:an}:{};X.map!==null&&X.map.dispose(),X.map=new _i(s.x,s.y,It),X.map.texture.name=rt.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let ct=X.getViewportCount();for(let It=0;It<ct;It++){let Ht=X.getViewport(It);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),F.viewport(a),X.updateMatrices(rt,It),i=X.getFrustum(),v(P,U,X.camera,rt,this.type)}X.isPointLightShadow!==!0&&this.type===pi&&S(X,U),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,y,L)};function S(A,P){let U=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new _i(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,U,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,U,f,x,null)}function _(A,P,U,w){let y=null,L=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)y=L;else if(y=U.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let F=y.uuid,H=P.uuid,Y=c[F];Y===void 0&&(Y={},c[F]=Y);let Q=Y[H];Q===void 0&&(Q=y.clone(),Y[H]=Q,P.addEventListener("dispose",D)),y=Q}if(y.visible=P.visible,y.wireframe=P.wireframe,w===pi?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=n.properties.get(y);F.light=U}return y}function v(A,P,U,w,y){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===pi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let H=t.update(A),Y=A.material;if(Array.isArray(Y)){let Q=H.groups;for(let V=0,rt=Q.length;V<rt;V++){let X=Q[V],nt=Y[X.materialIndex];if(nt&&nt.visible){let ct=_(A,nt,w,y);A.onBeforeShadow(n,A,P,U,H,ct,X),n.renderBufferDirect(U,null,H,ct,A,X),A.onAfterShadow(n,A,P,U,H,ct,X)}}}else if(Y.visible){let Q=_(A,Y,w,y);A.onBeforeShadow(n,A,P,U,H,Q,null),n.renderBufferDirect(U,null,H,Q,A,null),A.onAfterShadow(n,A,P,U,H,Q,null)}}let F=A.children;for(let H=0,Y=F.length;H<Y;H++)v(F[H],P,U,w,y)}function D(A){A.target.removeEventListener("dispose",D);for(let U in c){let w=c[U],y=A.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var ey={[yc]:Mc,[bc]:wc,[Sc]:Tc,[er]:Ec,[Mc]:yc,[wc]:bc,[Tc]:Sc,[Ec]:er};function ny(n,t){function e(){let N=!1,ht=new ue,Z=null,et=new ue(0,0,0,0);return{setMask:function(_t){Z!==_t&&!N&&(n.colorMask(_t,_t,_t,_t),Z=_t)},setLocked:function(_t){N=_t},setClear:function(_t,Mt,Xt,ve,nn){nn===!0&&(_t*=ve,Mt*=ve,Xt*=ve),ht.set(_t,Mt,Xt,ve),et.equals(ht)===!1&&(n.clearColor(_t,Mt,Xt,ve),et.copy(ht))},reset:function(){N=!1,Z=null,et.set(-1,0,0,0)}}}function i(){let N=!1,ht=!1,Z=null,et=null,_t=null;return{setReversed:function(Mt){if(ht!==Mt){let Xt=t.get("EXT_clip_control");ht?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let ve=_t;_t=null,this.setClear(ve)}ht=Mt},getReversed:function(){return ht},setTest:function(Mt){Mt?mt(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(Mt){Z!==Mt&&!N&&(n.depthMask(Mt),Z=Mt)},setFunc:function(Mt){if(ht&&(Mt=ey[Mt]),et!==Mt){switch(Mt){case yc:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case bc:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case Sc:n.depthFunc(n.EQUAL);break;case Ec:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){_t!==Mt&&(ht&&(Mt=1-Mt),n.clearDepth(Mt),_t=Mt)},reset:function(){N=!1,Z=null,et=null,_t=null,ht=!1}}}function s(){let N=!1,ht=null,Z=null,et=null,_t=null,Mt=null,Xt=null,ve=null,nn=null;return{setTest:function(pe){N||(pe?mt(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(pe){ht!==pe&&!N&&(n.stencilMask(pe),ht=pe)},setFunc:function(pe,Bn,oi){(Z!==pe||et!==Bn||_t!==oi)&&(n.stencilFunc(pe,Bn,oi),Z=pe,et=Bn,_t=oi)},setOp:function(pe,Bn,oi){(Mt!==pe||Xt!==Bn||ve!==oi)&&(n.stencilOp(pe,Bn,oi),Mt=pe,Xt=Bn,ve=oi)},setLocked:function(pe){N=pe},setClear:function(pe){nn!==pe&&(n.clearStencil(pe),nn=pe)},reset:function(){N=!1,ht=null,Z=null,et=null,_t=null,Mt=null,Xt=null,ve=null,nn=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,_=null,v=null,D=null,A=null,P=new Vt(0,0,0),U=0,w=!1,y=null,L=null,F=null,H=null,Y=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,rt=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=rt>=1):X.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=rt>=2);let nt=null,ct={},It=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),jt=new ue().fromArray(It),J=new ue().fromArray(Ht);function lt(N,ht,Z,et){let _t=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(N,Mt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<Z;Xt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(ht+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return Mt}let Pt={};Pt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(er),At(!1),vt(Ku),mt(n.CULL_FACE),C(Ni);function mt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ot(N,ht){return u[N]!==ht?(n.bindFramebuffer(N,ht),u[N]=ht,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function Gt(N,ht){let Z=f,et=!1;if(N){Z=d.get(ht),Z===void 0&&(Z=[],d.set(ht,Z));let _t=N.textures;if(Z.length!==_t.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Xt=_t.length;Mt<Xt;Mt++)Z[Mt]=n.COLOR_ATTACHMENT0+Mt;Z.length=_t.length,et=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,et=!0);et&&n.drawBuffers(Z)}function re(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let ne={[os]:n.FUNC_ADD,[xm]:n.FUNC_SUBTRACT,[_m]:n.FUNC_REVERSE_SUBTRACT};ne[vm]=n.MIN,ne[ym]=n.MAX;let _e={[Mm]:n.ZERO,[bm]:n.ONE,[Sm]:n.SRC_COLOR,[_c]:n.SRC_ALPHA,[Cm]:n.SRC_ALPHA_SATURATE,[Am]:n.DST_COLOR,[wm]:n.DST_ALPHA,[Em]:n.ONE_MINUS_SRC_COLOR,[vc]:n.ONE_MINUS_SRC_ALPHA,[Rm]:n.ONE_MINUS_DST_COLOR,[Tm]:n.ONE_MINUS_DST_ALPHA,[Pm]:n.CONSTANT_COLOR,[Im]:n.ONE_MINUS_CONSTANT_COLOR,[Lm]:n.CONSTANT_ALPHA,[Dm]:n.ONE_MINUS_CONSTANT_ALPHA};function C(N,ht,Z,et,_t,Mt,Xt,ve,nn,pe){if(N===Ni){x===!0&&(Ft(n.BLEND),x=!1);return}if(x===!1&&(mt(n.BLEND),x=!0),N!==gm){if(N!==m||pe!==w){if((p!==os||v!==os)&&(n.blendEquation(n.FUNC_ADD),p=os,v=os),pe)switch(N){case Ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eo:n.blendFunc(n.ONE,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wo:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wo:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,_=null,D=null,A=null,P.set(0,0,0),U=0,m=N,w=pe}return}_t=_t||ht,Mt=Mt||Z,Xt=Xt||et,(ht!==p||_t!==v)&&(n.blendEquationSeparate(ne[ht],ne[_t]),p=ht,v=_t),(Z!==S||et!==_||Mt!==D||Xt!==A)&&(n.blendFuncSeparate(_e[Z],_e[et],_e[Mt],_e[Xt]),S=Z,_=et,D=Mt,A=Xt),(ve.equals(P)===!1||nn!==U)&&(n.blendColor(ve.r,ve.g,ve.b,nn),P.copy(ve),U=nn),m=N,w=!1}function zt(N,ht){N.side===Xe?Ft(n.CULL_FACE):mt(n.CULL_FACE);let Z=N.side===$e;ht&&(Z=!Z),At(Z),N.blending===Ks&&N.transparent===!1?C(Ni):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let et=N.stencilWrite;o.setTest(et),et&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(N){y!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),y=N)}function vt(N){N!==pm?(mt(n.CULL_FACE),N!==L&&(N===Ku?n.cullFace(n.BACK):N===mm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),L=N}function ot(N){N!==F&&(V&&n.lineWidth(N),F=N)}function kt(N,ht,Z){N?(mt(n.POLYGON_OFFSET_FILL),(H!==ht||Y!==Z)&&(n.polygonOffset(ht,Z),H=ht,Y=Z)):Ft(n.POLYGON_OFFSET_FILL)}function pt(N){N?mt(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function T(N){N===void 0&&(N=n.TEXTURE0+Q-1),nt!==N&&(n.activeTexture(N),nt=N)}function M(N,ht,Z){Z===void 0&&(nt===null?Z=n.TEXTURE0+Q-1:Z=nt);let et=ct[Z];et===void 0&&(et={type:void 0,texture:void 0},ct[Z]=et),(et.type!==N||et.texture!==ht)&&(nt!==Z&&(n.activeTexture(Z),nt=Z),n.bindTexture(N,ht||Pt[N]),et.type=N,et.texture=ht)}function W(){let N=ct[nt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function b(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function I(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(N){jt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),jt.copy(N))}function dt(N){J.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function Wt(N,ht){let Z=c.get(ht);Z===void 0&&(Z=new WeakMap,c.set(ht,Z));let et=Z.get(N);et===void 0&&(et=n.getUniformBlockIndex(ht,N.name),Z.set(N,et))}function Rt(N,ht){let et=c.get(ht).get(N);l.get(ht)!==et&&(n.uniformBlockBinding(ht,et,N.__bindingPointIndex),l.set(ht,et))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,ct={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,_=null,v=null,D=null,A=null,P=new Vt(0,0,0),U=0,w=!1,y=null,L=null,F=null,H=null,Y=null,jt.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ft,bindFramebuffer:Ot,drawBuffers:Gt,useProgram:re,setBlending:C,setMaterial:zt,setFlipSided:At,setCullFace:vt,setLineWidth:ot,setPolygonOffset:kt,setScissorTest:pt,activeTexture:T,bindTexture:M,unbindTexture:W,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:K,texImage3D:at,updateUBOMapping:Wt,uniformBlockBinding:Rt,texStorage2D:st,texStorage3D:G,texSubImage2D:b,texSubImage3D:I,compressedTexSubImage2D:O,compressedTexSubImage3D:B,scissor:ft,viewport:dt,reset:yt}}function Yd(n,t,e,i){let s=iy(i);switch(e){case yf:return n*t;case bf:return n*t;case Sf:return n*t*2;case Jh:return n*t/s.components*s.byteLength;case Kh:return n*t/s.components*s.byteLength;case Ef:return n*t*2/s.components*s.byteLength;case jh:return n*t*2/s.components*s.byteLength;case Mf:return n*t*3/s.components*s.byteLength;case _n:return n*t*4/s.components*s.byteLength;case Qh:return n*t*4/s.components*s.byteLength;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mo:case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:case Dc:return Math.max(n,16)*Math.max(t,8)/4;case Pc:case Lc:return Math.max(n,8)*Math.max(t,8)/2;case Uc:case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case So:case Kc:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wf:case Qc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case th:case eh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function iy(n){switch(n){case xi:case xf:return{byteLength:1,components:1};case ia:case _f:case _a:return{byteLength:2,components:1};case Yh:case Zh:return{byteLength:2,components:4};case us:case qh:case Qn:return{byteLength:4,components:1};case vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function sy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return f?new OffscreenCanvas(T,M):Ro("canvas")}function x(T,M,W){let tt=1,it=pt(T);if((it.width>W||it.height>W)&&(tt=W/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let b=Math.floor(tt*it.width),I=Math.floor(tt*it.height);u===void 0&&(u=g(b,I));let O=M?g(b,I):u;return O.width=b,O.height=I,O.getContext("2d").drawImage(T,0,0,b,I),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+b+"x"+I+")."),O}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(T,M,W,tt,it=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let b=M;if(M===n.RED&&(W===n.FLOAT&&(b=n.R32F),W===n.HALF_FLOAT&&(b=n.R16F),W===n.UNSIGNED_BYTE&&(b=n.R8)),M===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(b=n.R8UI),W===n.UNSIGNED_SHORT&&(b=n.R16UI),W===n.UNSIGNED_INT&&(b=n.R32UI),W===n.BYTE&&(b=n.R8I),W===n.SHORT&&(b=n.R16I),W===n.INT&&(b=n.R32I)),M===n.RG&&(W===n.FLOAT&&(b=n.RG32F),W===n.HALF_FLOAT&&(b=n.RG16F),W===n.UNSIGNED_BYTE&&(b=n.RG8)),M===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(b=n.RG8UI),W===n.UNSIGNED_SHORT&&(b=n.RG16UI),W===n.UNSIGNED_INT&&(b=n.RG32UI),W===n.BYTE&&(b=n.RG8I),W===n.SHORT&&(b=n.RG16I),W===n.INT&&(b=n.RG32I)),M===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(b=n.RGB8UI),W===n.UNSIGNED_SHORT&&(b=n.RGB16UI),W===n.UNSIGNED_INT&&(b=n.RGB32UI),W===n.BYTE&&(b=n.RGB8I),W===n.SHORT&&(b=n.RGB16I),W===n.INT&&(b=n.RGB32I)),M===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(b=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(b=n.RGBA16UI),W===n.UNSIGNED_INT&&(b=n.RGBA32UI),W===n.BYTE&&(b=n.RGBA8I),W===n.SHORT&&(b=n.RGBA16I),W===n.INT&&(b=n.RGBA32I)),M===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(b=n.RGB9_E5),M===n.RGBA){let I=it?sl:ae.getTransfer(tt);W===n.FLOAT&&(b=n.RGBA32F),W===n.HALF_FLOAT&&(b=n.RGBA16F),W===n.UNSIGNED_BYTE&&(b=I===xe?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(b=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(b=n.RGB5_A1)}return(b===n.R16F||b===n.R32F||b===n.RG16F||b===n.RG32F||b===n.RGBA16F||b===n.RGBA32F)&&t.get("EXT_color_buffer_float"),b}function v(T,M){let W;return T?M===null||M===us||M===rr?W=n.DEPTH24_STENCIL8:M===Qn?W=n.DEPTH32F_STENCIL8:M===ia&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===us||M===rr?W=n.DEPTH_COMPONENT24:M===Qn?W=n.DEPTH_COMPONENT32F:M===ia&&(W=n.DEPTH_COMPONENT16),W}function D(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==an&&T.minFilter!==jn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function A(T){let M=T.target;M.removeEventListener("dispose",A),U(M),M.isVideoTexture&&h.delete(M)}function P(T){let M=T.target;M.removeEventListener("dispose",P),y(M)}function U(T){let M=i.get(T);if(M.__webglInit===void 0)return;let W=T.source,tt=d.get(W);if(tt){let it=tt[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(T),Object.keys(tt).length===0&&d.delete(W)}i.remove(T)}function w(T){let M=i.get(T);n.deleteTexture(M.__webglTexture);let W=T.source,tt=d.get(W);delete tt[M.__cacheKey],a.memory.textures--}function y(T){let M=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(M.__webglFramebuffer[tt]))for(let it=0;it<M.__webglFramebuffer[tt].length;it++)n.deleteFramebuffer(M.__webglFramebuffer[tt][it]);else n.deleteFramebuffer(M.__webglFramebuffer[tt]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let tt=0;tt<M.__webglFramebuffer.length;tt++)n.deleteFramebuffer(M.__webglFramebuffer[tt]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let tt=0;tt<M.__webglColorRenderbuffer.length;tt++)M.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[tt]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=T.textures;for(let tt=0,it=W.length;tt<it;tt++){let b=i.get(W[tt]);b.__webglTexture&&(n.deleteTexture(b.__webglTexture),a.memory.textures--),i.remove(W[tt])}i.remove(T)}let L=0;function F(){L=0}function H(){let T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function Y(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function Q(T,M){let W=i.get(T);if(T.isVideoTexture&&ot(T),T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){let tt=T.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,T,M);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+M)}function V(T,M){let W=i.get(T);if(T.version>0&&W.__version!==T.version){J(W,T,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+M)}function rt(T,M){let W=i.get(T);if(T.version>0&&W.__version!==T.version){J(W,T,M);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+M)}function X(T,M){let W=i.get(T);if(T.version>0&&W.__version!==T.version){lt(W,T,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+M)}let nt={[sr]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[Cc]:n.MIRRORED_REPEAT},ct={[an]:n.NEAREST,[Vm]:n.NEAREST_MIPMAP_NEAREST,[Ha]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[Ol]:n.LINEAR_MIPMAP_NEAREST,[hs]:n.LINEAR_MIPMAP_LINEAR},It={[$m]:n.NEVER,[jm]:n.ALWAYS,[qm]:n.LESS,[Af]:n.LEQUAL,[Ym]:n.EQUAL,[Km]:n.GEQUAL,[Zm]:n.GREATER,[Jm]:n.NOTEQUAL};function Ht(T,M){if(M.type===Qn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===jn||M.magFilter===Ol||M.magFilter===Ha||M.magFilter===hs||M.minFilter===jn||M.minFilter===Ol||M.minFilter===Ha||M.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,nt[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,nt[M.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,nt[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ct[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ct[M.minFilter]),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,It[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===an||M.minFilter!==Ha&&M.minFilter!==hs||M.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function jt(T,M){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",A));let tt=M.source,it=d.get(tt);it===void 0&&(it={},d.set(tt,it));let b=Y(M);if(b!==T.__cacheKey){it[b]===void 0&&(it[b]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[b].usedTimes++;let I=it[T.__cacheKey];I!==void 0&&(it[T.__cacheKey].usedTimes--,I.usedTimes===0&&w(M)),T.__cacheKey=b,T.__webglTexture=it[b].texture}return W}function J(T,M,W){let tt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(tt=n.TEXTURE_3D);let it=jt(T,M),b=M.source;e.bindTexture(tt,T.__webglTexture,n.TEXTURE0+W);let I=i.get(b);if(b.version!==I.__version||it===!0){e.activeTexture(n.TEXTURE0+W);let O=ae.getPrimaries(ae.workingColorSpace),B=M.colorSpace===Di?null:ae.getPrimaries(M.colorSpace),st=M.colorSpace===Di||O===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let G=x(M.image,!1,s.maxTextureSize);G=kt(M,G);let K=r.convert(M.format,M.colorSpace),at=r.convert(M.type),ft=_(M.internalFormat,K,at,M.colorSpace,M.isVideoTexture);Ht(tt,M);let dt,Wt=M.mipmaps,Rt=M.isVideoTexture!==!0,yt=I.__version===void 0||it===!0,N=b.dataReady,ht=D(M,G);if(M.isDepthTexture)ft=v(M.format===ar,M.type),yt&&(Rt?e.texStorage2D(n.TEXTURE_2D,1,ft,G.width,G.height):e.texImage2D(n.TEXTURE_2D,0,ft,G.width,G.height,0,K,at,null));else if(M.isDataTexture)if(Wt.length>0){Rt&&yt&&e.texStorage2D(n.TEXTURE_2D,ht,ft,Wt[0].width,Wt[0].height);for(let Z=0,et=Wt.length;Z<et;Z++)dt=Wt[Z],Rt?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,dt.width,dt.height,K,at,dt.data):e.texImage2D(n.TEXTURE_2D,Z,ft,dt.width,dt.height,0,K,at,dt.data);M.generateMipmaps=!1}else Rt?(yt&&e.texStorage2D(n.TEXTURE_2D,ht,ft,G.width,G.height),N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,G.width,G.height,K,at,G.data)):e.texImage2D(n.TEXTURE_2D,0,ft,G.width,G.height,0,K,at,G.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Rt&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,ft,Wt[0].width,Wt[0].height,G.depth);for(let Z=0,et=Wt.length;Z<et;Z++)if(dt=Wt[Z],M.format!==_n)if(K!==null)if(Rt){if(N)if(M.layerUpdates.size>0){let _t=Yd(dt.width,dt.height,M.format,M.type);for(let Mt of M.layerUpdates){let Xt=dt.data.subarray(Mt*_t/dt.data.BYTES_PER_ELEMENT,(Mt+1)*_t/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,Mt,dt.width,dt.height,1,K,Xt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,dt.width,dt.height,G.depth,K,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,ft,dt.width,dt.height,G.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,dt.width,dt.height,G.depth,K,at,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,ft,dt.width,dt.height,G.depth,0,K,at,dt.data)}else{Rt&&yt&&e.texStorage2D(n.TEXTURE_2D,ht,ft,Wt[0].width,Wt[0].height);for(let Z=0,et=Wt.length;Z<et;Z++)dt=Wt[Z],M.format!==_n?K!==null?Rt?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,dt.width,dt.height,K,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,ft,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,dt.width,dt.height,K,at,dt.data):e.texImage2D(n.TEXTURE_2D,Z,ft,dt.width,dt.height,0,K,at,dt.data)}else if(M.isDataArrayTexture)if(Rt){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,ft,G.width,G.height,G.depth),N)if(M.layerUpdates.size>0){let Z=Yd(G.width,G.height,M.format,M.type);for(let et of M.layerUpdates){let _t=G.data.subarray(et*Z/G.data.BYTES_PER_ELEMENT,(et+1)*Z/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,G.width,G.height,1,K,at,_t)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,K,at,G.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,G.width,G.height,G.depth,0,K,at,G.data);else if(M.isData3DTexture)Rt?(yt&&e.texStorage3D(n.TEXTURE_3D,ht,ft,G.width,G.height,G.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,K,at,G.data)):e.texImage3D(n.TEXTURE_3D,0,ft,G.width,G.height,G.depth,0,K,at,G.data);else if(M.isFramebufferTexture){if(yt)if(Rt)e.texStorage2D(n.TEXTURE_2D,ht,ft,G.width,G.height);else{let Z=G.width,et=G.height;for(let _t=0;_t<ht;_t++)e.texImage2D(n.TEXTURE_2D,_t,ft,Z,et,0,K,at,null),Z>>=1,et>>=1}}else if(Wt.length>0){if(Rt&&yt){let Z=pt(Wt[0]);e.texStorage2D(n.TEXTURE_2D,ht,ft,Z.width,Z.height)}for(let Z=0,et=Wt.length;Z<et;Z++)dt=Wt[Z],Rt?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,K,at,dt):e.texImage2D(n.TEXTURE_2D,Z,ft,K,at,dt);M.generateMipmaps=!1}else if(Rt){if(yt){let Z=pt(G);e.texStorage2D(n.TEXTURE_2D,ht,ft,Z.width,Z.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,K,at,G)}else e.texImage2D(n.TEXTURE_2D,0,ft,K,at,G);m(M)&&p(tt),I.__version=b.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function lt(T,M,W){if(M.image.length!==6)return;let tt=jt(T,M),it=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+W);let b=i.get(it);if(it.version!==b.__version||tt===!0){e.activeTexture(n.TEXTURE0+W);let I=ae.getPrimaries(ae.workingColorSpace),O=M.colorSpace===Di?null:ae.getPrimaries(M.colorSpace),B=M.colorSpace===Di||I===O?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let st=M.isCompressedTexture||M.image[0].isCompressedTexture,G=M.image[0]&&M.image[0].isDataTexture,K=[];for(let et=0;et<6;et++)!st&&!G?K[et]=x(M.image[et],!0,s.maxCubemapSize):K[et]=G?M.image[et].image:M.image[et],K[et]=kt(M,K[et]);let at=K[0],ft=r.convert(M.format,M.colorSpace),dt=r.convert(M.type),Wt=_(M.internalFormat,ft,dt,M.colorSpace),Rt=M.isVideoTexture!==!0,yt=b.__version===void 0||tt===!0,N=it.dataReady,ht=D(M,at);Ht(n.TEXTURE_CUBE_MAP,M);let Z;if(st){Rt&&yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Wt,at.width,at.height);for(let et=0;et<6;et++){Z=K[et].mipmaps;for(let _t=0;_t<Z.length;_t++){let Mt=Z[_t];M.format!==_n?ft!==null?Rt?N&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,Mt.width,Mt.height,ft,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,Wt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,Mt.width,Mt.height,ft,dt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,Wt,Mt.width,Mt.height,0,ft,dt,Mt.data)}}}else{if(Z=M.mipmaps,Rt&&yt){Z.length>0&&ht++;let et=pt(K[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Wt,et.width,et.height)}for(let et=0;et<6;et++)if(G){Rt?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,K[et].width,K[et].height,ft,dt,K[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Wt,K[et].width,K[et].height,0,ft,dt,K[et].data);for(let _t=0;_t<Z.length;_t++){let Xt=Z[_t].image[et].image;Rt?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,Xt.width,Xt.height,ft,dt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,Wt,Xt.width,Xt.height,0,ft,dt,Xt.data)}}else{Rt?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ft,dt,K[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Wt,ft,dt,K[et]);for(let _t=0;_t<Z.length;_t++){let Mt=Z[_t];Rt?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,ft,dt,Mt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,Wt,ft,dt,Mt.image[et])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),b.__version=it.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Pt(T,M,W,tt,it,b){let I=r.convert(W.format,W.colorSpace),O=r.convert(W.type),B=_(W.internalFormat,I,O,W.colorSpace),st=i.get(M),G=i.get(W);if(G.__renderTarget=M,!st.__hasExternalTextures){let K=Math.max(1,M.width>>b),at=Math.max(1,M.height>>b);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,b,B,K,at,M.depth,0,I,O,null):e.texImage2D(it,b,B,K,at,0,I,O,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),vt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,it,G.__webglTexture,0,At(M)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,it,G.__webglTexture,b),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(T,M,W){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer){let tt=M.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,b=v(M.stencilBuffer,it),I=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=At(M);vt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O,b,M.width,M.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,O,b,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,b,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,T)}else{let tt=M.textures;for(let it=0;it<tt.length;it++){let b=tt[it],I=r.convert(b.format,b.colorSpace),O=r.convert(b.type),B=_(b.internalFormat,I,O,b.colorSpace),st=At(M);W&&vt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,B,M.width,M.height):vt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,B,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,B,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(M.depthTexture);tt.__renderTarget=M,(!tt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Q(M.depthTexture,0);let it=tt.__webglTexture,b=At(M);if(M.depthTexture.format===js)vt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,b):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(M.depthTexture.format===ar)vt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,b):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ot(T){let M=i.get(T),W=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let tt=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),tt){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=tt}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ft(M.__webglFramebuffer,T)}else if(W){M.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[tt]),M.__webglDepthbuffer[tt]===void 0)M.__webglDepthbuffer[tt]=n.createRenderbuffer(),mt(M.__webglDepthbuffer[tt],T,!1);else{let it=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,b=M.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,b),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,b)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),mt(M.__webglDepthbuffer,T,!1);else{let tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(T,M,W){let tt=i.get(T);M!==void 0&&Pt(tt.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ot(T)}function re(T){let M=T.texture,W=i.get(T),tt=i.get(M);T.addEventListener("dispose",P);let it=T.textures,b=T.isWebGLCubeRenderTarget===!0,I=it.length>1;if(I||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=M.version,a.memory.textures++),b){W.__webglFramebuffer=[];for(let O=0;O<6;O++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[O]=[];for(let B=0;B<M.mipmaps.length;B++)W.__webglFramebuffer[O][B]=n.createFramebuffer()}else W.__webglFramebuffer[O]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let O=0;O<M.mipmaps.length;O++)W.__webglFramebuffer[O]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(I)for(let O=0,B=it.length;O<B;O++){let st=i.get(it[O]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&vt(T)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let O=0;O<it.length;O++){let B=it[O];W.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[O]);let st=r.convert(B.format,B.colorSpace),G=r.convert(B.type),K=_(B.internalFormat,st,G,B.colorSpace,T.isXRRenderTarget===!0),at=At(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,K,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,W.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(b){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,M);for(let O=0;O<6;O++)if(M.mipmaps&&M.mipmaps.length>0)for(let B=0;B<M.mipmaps.length;B++)Pt(W.__webglFramebuffer[O][B],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,B);else Pt(W.__webglFramebuffer[O],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);m(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(I){for(let O=0,B=it.length;O<B;O++){let st=it[O],G=i.get(st);e.bindTexture(n.TEXTURE_2D,G.__webglTexture),Ht(n.TEXTURE_2D,st),Pt(W.__webglFramebuffer,T,st,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,0),m(st)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let O=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(O=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,tt.__webglTexture),Ht(O,M),M.mipmaps&&M.mipmaps.length>0)for(let B=0;B<M.mipmaps.length;B++)Pt(W.__webglFramebuffer[B],T,M,n.COLOR_ATTACHMENT0,O,B);else Pt(W.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,O,0);m(M)&&p(O),e.unbindTexture()}T.depthBuffer&&Ot(T)}function ne(T){let M=T.textures;for(let W=0,tt=M.length;W<tt;W++){let it=M[W];if(m(it)){let b=S(T),I=i.get(it).__webglTexture;e.bindTexture(b,I),p(b),e.unbindTexture()}}}let _e=[],C=[];function zt(T){if(T.samples>0){if(vt(T)===!1){let M=T.textures,W=T.width,tt=T.height,it=n.COLOR_BUFFER_BIT,b=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=i.get(T),O=M.length>1;if(O)for(let B=0;B<M.length;B++)e.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,I.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglFramebuffer);for(let B=0;B<M.length;B++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,I.__webglColorRenderbuffer[B]);let st=i.get(M[B]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,W,tt,0,0,W,tt,it,n.NEAREST),l===!0&&(_e.length=0,C.length=0,_e.push(n.COLOR_ATTACHMENT0+B),T.depthBuffer&&T.resolveDepthBuffer===!1&&(_e.push(b),C.push(b),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let B=0;B<M.length;B++){e.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,I.__webglColorRenderbuffer[B]);let st=i.get(M[B]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function At(T){return Math.min(s.maxSamples,T.samples)}function vt(T){let M=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ot(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function kt(T,M){let W=T.colorSpace,tt=T.format,it=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==gr&&W!==Di&&(ae.getTransfer(W)===xe?(tt!==_n||it!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function pt(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=Q,this.setTexture2DArray=V,this.setTexture3D=rt,this.setTextureCube=X,this.rebindTextures=Gt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=vt}function ry(n,t){function e(i,s=Di){let r,a=ae.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===Yh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xf)return n.BYTE;if(i===_f)return n.SHORT;if(i===ia)return n.UNSIGNED_SHORT;if(i===qh)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===_a)return n.HALF_FLOAT;if(i===yf)return n.ALPHA;if(i===Mf)return n.RGB;if(i===_n)return n.RGBA;if(i===bf)return n.LUMINANCE;if(i===Sf)return n.LUMINANCE_ALPHA;if(i===js)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===Jh)return n.RED;if(i===Kh)return n.RED_INTEGER;if(i===Ef)return n.RG;if(i===jh)return n.RG_INTEGER;if(i===Qh)return n.RGBA_INTEGER;if(i===vo||i===yo||i===Mo||i===bo)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pc||i===Ic||i===Lc||i===Dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uc||i===Nc||i===Fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uc||i===Nc)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Oc||i===Bc||i===zc||i===kc||i===Hc||i===Vc||i===Gc||i===Wc||i===Xc||i===$c||i===qc||i===Yc||i===Zc||i===Jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$c)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===So||i===Kc||i===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===So)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wf||i===Qc||i===th||i===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===So)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var xh=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},oe=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},ay={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new An({vertexShader:oy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new on(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new _h,m=e.getContextAttributes(),p=null,S=null,_=[],v=[],D=new bt,A=null,P=new je;P.viewport=new ue;let U=new je;U.viewport=new ue;let w=[P,U],y=new xh,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let lt=_[J];return lt===void 0&&(lt=new Qr,_[J]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(J){let lt=_[J];return lt===void 0&&(lt=new Qr,_[J]=lt),lt.getGripSpace()},this.getHand=function(J){let lt=_[J];return lt===void 0&&(lt=new Qr,_[J]=lt),lt.getHandSpace()};function H(J){let lt=v.indexOf(J.inputSource);if(lt===-1)return;let Pt=_[lt];Pt!==void 0&&(Pt.update(J.inputSource,J.frame,c||a),Pt.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<_.length;J++){let lt=v[J];lt!==null&&(v[J]=null,_[J].disconnect(lt))}L=null,F=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new _i(f.framebufferWidth,f.framebufferHeight,{format:_n,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,Pt=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?ar:js,Pt=m.stencil?rr:us);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new _i(d.textureWidth,d.textureHeight,{format:_n,type:xi,depthTexture:new Fo(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(J){for(let lt=0;lt<J.removed.length;lt++){let Pt=J.removed[lt],mt=v.indexOf(Pt);mt>=0&&(v[mt]=null,_[mt].disconnect(Pt))}for(let lt=0;lt<J.added.length;lt++){let Pt=J.added[lt],mt=v.indexOf(Pt);if(mt===-1){for(let Ot=0;Ot<_.length;Ot++)if(Ot>=v.length){v.push(Pt),mt=Ot;break}else if(v[Ot]===null){v[Ot]=Pt,mt=Ot;break}if(mt===-1)break}let Ft=_[mt];Ft&&Ft.connect(Pt)}}let V=new R,rt=new R;function X(J,lt,Pt){V.setFromMatrixPosition(lt.matrixWorld),rt.setFromMatrixPosition(Pt.matrixWorld);let mt=V.distanceTo(rt),Ft=lt.projectionMatrix.elements,Ot=Pt.projectionMatrix.elements,Gt=Ft[14]/(Ft[10]-1),re=Ft[14]/(Ft[10]+1),ne=(Ft[9]+1)/Ft[5],_e=(Ft[9]-1)/Ft[5],C=(Ft[8]-1)/Ft[0],zt=(Ot[8]+1)/Ot[0],At=Gt*C,vt=Gt*zt,ot=mt/(-C+zt),kt=ot*-C;if(lt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(kt),J.translateZ(ot),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ft[10]===-1)J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let pt=Gt+ot,T=re+ot,M=At-kt,W=vt+(mt-kt),tt=ne*re/T*pt,it=_e*re/T*pt;J.projectionMatrix.makePerspective(M,W,tt,it,pt,T),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function nt(J,lt){lt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(lt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let lt=J.near,Pt=J.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(Pt=x.depthFar)),y.near=U.near=P.near=lt,y.far=U.far=P.far=Pt,(L!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,F=y.far),P.layers.mask=J.layers.mask|2,U.layers.mask=J.layers.mask|4,y.layers.mask=P.layers.mask|U.layers.mask;let mt=J.parent,Ft=y.cameras;nt(y,mt);for(let Ot=0;Ot<Ft.length;Ot++)nt(Ft[Ot],mt);Ft.length===2?X(y,P,U):y.projectionMatrix.copy(P.projectionMatrix),ct(J,y,mt)};function ct(J,lt,Pt){Pt===null?J.matrix.copy(lt.matrixWorld):(J.matrix.copy(Pt.matrixWorld),J.matrix.invert(),J.matrix.multiply(lt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=or*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let It=null;function Ht(J,lt){if(h=lt.getViewerPose(c||a),g=lt,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let mt=!1;Pt.length!==y.cameras.length&&(y.cameras.length=0,mt=!0);for(let Ot=0;Ot<Pt.length;Ot++){let Gt=Pt[Ot],re=null;if(f!==null)re=f.getViewport(Gt);else{let _e=u.getViewSubImage(d,Gt);re=_e.viewport,Ot===0&&(t.setRenderTargetTextures(S,_e.colorTexture,d.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(S))}let ne=w[Ot];ne===void 0&&(ne=new je,ne.layers.enable(Ot),ne.viewport=new ue,w[Ot]=ne),ne.matrix.fromArray(Gt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Gt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(re.x,re.y,re.width,re.height),Ot===0&&(y.matrix.copy(ne.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),mt===!0&&y.cameras.push(ne)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let Ot=u.getDepthInformation(Pt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,s.renderState)}}for(let Pt=0;Pt<_.length;Pt++){let mt=v[Pt],Ft=_[Pt];mt!==null&&Ft!==void 0&&Ft.update(mt,lt,c||a)}It&&It(J,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),g=null}let jt=new If;jt.setAnimationLoop(Ht),this.setAnimationLoop=function(J){It=J},this.dispose=function(){}}},rs=new ni,cy=new te;function hy(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Pf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),_=S.envMap,v=S.envMapRotation;_&&(m.envMap.value=_,rs.copy(v),rs.x*=-1,rs.y*=-1,rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(cy.makeRotationFromEuler(rs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uy(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,_){let v=_.program;i.uniformBlockBinding(S,v)}function c(S,_){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",m));let D=_.program;i.updateUBOMapping(S,D);let A=t.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){let _=u();S.__bindingPointIndex=_;let v=n.createBuffer(),D=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,D,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let _=s[S.id],v=S.uniforms,D=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,P=v.length;A<P;A++){let U=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,y=U.length;w<y;w++){let L=U[w];if(f(L,A,w,D)===!0){let F=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],Y=0;for(let Q=0;Q<H.length;Q++){let V=H[Q],rt=x(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,F+Y,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,Y),Y+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,_,v,D){let A=S.value,P=_+"_"+v;if(D[P]===void 0)return typeof A=="number"||typeof A=="boolean"?D[P]=A:D[P]=A.clone(),!0;{let U=D[P];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return D[P]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(S){let _=S.uniforms,v=0,D=16;for(let P=0,U=_.length;P<U;P++){let w=Array.isArray(_[P])?_[P]:[_[P]];for(let y=0,L=w.length;y<L;y++){let F=w[y],H=Array.isArray(F.value)?F.value:[F.value];for(let Y=0,Q=H.length;Y<Q;Y++){let V=H[Y],rt=x(V),X=v%D,nt=X%rt.boundary,ct=X+nt;v+=nt,ct!==0&&D-ct<rt.storage&&(v+=D-ct),F.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=rt.storage}}}let A=v%D;return A>0&&(v+=D-A),S.__size=v,S.__cache={},this}function x(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function m(S){let _=S.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Oo=class{constructor(t={}){let{canvas:e=m0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=Fi,this.toneMappingExposure=1;let v=this,D=!1,A=0,P=0,U=null,w=-1,y=null,L=new ue,F=new ue,H=null,Y=new Vt(0),Q=0,V=e.width,rt=e.height,X=1,nt=null,ct=null,It=new ue(0,0,V,rt),Ht=new ue(0,0,V,rt),jt=!1,J=new aa,lt=!1,Pt=!1,mt=new te,Ft=new te,Ot=new R,Gt=new ue,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function _e(){return U===null?X:1}let C=i;function zt(E,z){return e.getContext(E,z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),C===null){let z="webgl2";if(C=zt(z,E),C===null)throw zt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let At,vt,ot,kt,pt,T,M,W,tt,it,b,I,O,B,st,G,K,at,ft,dt,Wt,Rt,yt,N;function ht(){At=new A_(C),At.init(),Rt=new ry(C,At),vt=new M_(C,At,t,Rt),ot=new ny(C,At),vt.reverseDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),kt=new P_(C),pt=new Gv,T=new sy(C,At,ot,pt,vt,Rt,kt),M=new S_(v),W=new T_(v),tt=new O0(C),yt=new v_(C,tt),it=new R_(C,tt,kt,yt),b=new L_(C,it,tt,kt),ft=new I_(C,vt,T),G=new b_(pt),I=new Vv(v,M,W,At,vt,yt,G),O=new hy(v,pt),B=new Xv,st=new Kv(At),at=new __(v,M,W,ot,b,f,l),K=new ty(v,b,vt),N=new uy(C,kt,vt,ot),dt=new y_(C,At,kt),Wt=new C_(C,At,kt),kt.programs=I.programs,v.capabilities=vt,v.extensions=At,v.properties=pt,v.renderLists=B,v.shadowMap=K,v.state=ot,v.info=kt}ht();let Z=new vh(v,C);this.xr=Z,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=At.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=At.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(V,rt,!1))},this.getSize=function(E){return E.set(V,rt)},this.setSize=function(E,z,$=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,rt=z,e.width=Math.floor(E*X),e.height=Math.floor(z*X),$===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(V*X,rt*X).floor()},this.setDrawingBufferSize=function(E,z,$){V=E,rt=z,X=$,e.width=Math.floor(E*$),e.height=Math.floor(z*$),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(It)},this.setViewport=function(E,z,$,q){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,z,$,q),ot.viewport(L.copy(It).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,z,$,q){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,z,$,q),ot.scissor(F.copy(Ht).multiplyScalar(X).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){ot.setScissorTest(jt=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){ct=E},this.getClearColor=function(E){return E.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(E=!0,z=!0,$=!0){let q=0;if(E){let k=!1;if(U!==null){let ut=U.texture.format;k=ut===Qh||ut===jh||ut===Kh}if(k){let ut=U.texture.type,Tt=ut===xi||ut===us||ut===ia||ut===rr||ut===Yh||ut===Zh,Lt=at.getClearColor(),Dt=at.getClearAlpha(),$t=Lt.r,Yt=Lt.g,Ut=Lt.b;Tt?(g[0]=$t,g[1]=Yt,g[2]=Ut,g[3]=Dt,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=$t,x[1]=Yt,x[2]=Ut,x[3]=Dt,C.clearBufferiv(C.COLOR,0,x))}else q|=C.COLOR_BUFFER_BIT}z&&(q|=C.DEPTH_BUFFER_BIT),$&&(q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),B.dispose(),st.dispose(),pt.dispose(),M.dispose(),W.dispose(),b.dispose(),yt.dispose(),N.dispose(),I.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Gu),Z.removeEventListener("sessionend",Wu),Qi.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let E=kt.autoReset,z=K.enabled,$=K.autoUpdate,q=K.needsUpdate,k=K.type;ht(),kt.autoReset=E,K.enabled=z,K.autoUpdate=$,K.needsUpdate=q,K.type=k}function Mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){let z=E.target;z.removeEventListener("dispose",Xt),ve(z)}function ve(E){nn(E),pt.remove(E)}function nn(E){let z=pt.get(E).programs;z!==void 0&&(z.forEach(function($){I.releaseProgram($)}),E.isShaderMaterial&&I.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,$,q,k,ut){z===null&&(z=re);let Tt=k.isMesh&&k.matrixWorld.determinant()<0,Lt=um(E,z,$,q,k);ot.setMaterial(q,Tt);let Dt=$.index,$t=1;if(q.wireframe===!0){if(Dt=it.getWireframeAttribute($),Dt===void 0)return;$t=2}let Yt=$.drawRange,Ut=$.attributes.position,he=Yt.start*$t,ye=(Yt.start+Yt.count)*$t;ut!==null&&(he=Math.max(he,ut.start*$t),ye=Math.min(ye,(ut.start+ut.count)*$t)),Dt!==null?(he=Math.max(he,0),ye=Math.min(ye,Dt.count)):Ut!=null&&(he=Math.max(he,0),ye=Math.min(ye,Ut.count));let be=ye-he;if(be<0||be===1/0)return;yt.setup(k,q,Lt,$,Dt);let xn,de=dt;if(Dt!==null&&(xn=tt.get(Dt),de=Wt,de.setIndex(xn)),k.isMesh)q.wireframe===!0?(ot.setLineWidth(q.wireframeLinewidth*_e()),de.setMode(C.LINES)):de.setMode(C.TRIANGLES);else if(k.isLine){let Nt=q.linewidth;Nt===void 0&&(Nt=1),ot.setLineWidth(Nt*_e()),k.isLineSegments?de.setMode(C.LINES):k.isLineLoop?de.setMode(C.LINE_LOOP):de.setMode(C.LINE_STRIP)}else k.isPoints?de.setMode(C.POINTS):k.isSprite&&de.setMode(C.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)de.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))de.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Nt=k._multiDrawStarts,li=k._multiDrawCounts,fe=k._multiDrawCount,zn=Dt?tt.get(Dt).bytesPerElement:1,Cs=pt.get(q).currentProgram.getUniforms();for(let En=0;En<fe;En++)Cs.setValue(C,"_gl_DrawID",En),de.render(Nt[En]/zn,li[En])}else if(k.isInstancedMesh)de.renderInstances(he,be,k.count);else if($.isInstancedBufferGeometry){let Nt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,li=Math.min($.instanceCount,Nt);de.renderInstances(he,be,li)}else de.render(he,be)};function pe(E,z,$){E.transparent===!0&&E.side===Xe&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,ka(E,z,$),E.side=ei,E.needsUpdate=!0,ka(E,z,$),E.side=Xe):ka(E,z,$)}this.compile=function(E,z,$=null){$===null&&($=E),p=st.get($),p.init(z),_.push(p),$.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==$&&E.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let q=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ut=k.material;if(ut)if(Array.isArray(ut))for(let Tt=0;Tt<ut.length;Tt++){let Lt=ut[Tt];pe(Lt,$,k),q.add(Lt)}else pe(ut,$,k),q.add(ut)}),_.pop(),p=null,q},this.compileAsync=function(E,z,$=null){let q=this.compile(E,z,$);return new Promise(k=>{function ut(){if(q.forEach(function(Tt){pt.get(Tt).currentProgram.isReady()&&q.delete(Tt)}),q.size===0){k(E);return}setTimeout(ut,10)}At.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Bn=null;function oi(E){Bn&&Bn(E)}function Gu(){Qi.stop()}function Wu(){Qi.start()}let Qi=new If;Qi.setAnimationLoop(oi),typeof self!="undefined"&&Qi.setContext(self),this.setAnimationLoop=function(E){Bn=E,Z.setAnimationLoop(E),E===null?Qi.stop():Qi.start()},Z.addEventListener("sessionstart",Gu),Z.addEventListener("sessionend",Wu),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,z,U),p=st.get(E,_.length),p.init(z),_.push(p),Ft.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),J.setFromProjectionMatrix(Ft),Pt=this.localClippingEnabled,lt=G.init(this.clippingPlanes,Pt),m=B.get(E,S.length),m.init(),S.push(m),Z.enabled===!0&&Z.isPresenting===!0){let ut=v.xr.getDepthSensingMesh();ut!==null&&Fl(ut,z,-1/0,v.sortObjects)}Fl(E,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(nt,ct),ne=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ne&&at.addToRenderList(m,E),this.info.render.frame++,lt===!0&&G.beginShadows();let $=p.state.shadowsArray;K.render($,E,z),lt===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ut=z.cameras;if(k.length>0)for(let Tt=0,Lt=ut.length;Tt<Lt;Tt++){let Dt=ut[Tt];$u(q,k,E,Dt)}ne&&at.render(E);for(let Tt=0,Lt=ut.length;Tt<Lt;Tt++){let Dt=ut[Tt];Xu(m,E,Dt,Dt.viewport)}}else k.length>0&&$u(q,k,E,z),ne&&at.render(E),Xu(m,E,z);U!==null&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(v,E,z),yt.resetDefaultState(),w=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],lt===!0&&G.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Fl(E,z,$,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){q&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ft);let Tt=b.update(E),Lt=E.material;Lt.visible&&m.push(E,Tt,Lt,$,Gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){let Tt=b.update(E),Lt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Gt.copy(Tt.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(Ft)),Array.isArray(Lt)){let Dt=Tt.groups;for(let $t=0,Yt=Dt.length;$t<Yt;$t++){let Ut=Dt[$t],he=Lt[Ut.materialIndex];he&&he.visible&&m.push(E,Tt,he,$,Gt.z,Ut)}}else Lt.visible&&m.push(E,Tt,Lt,$,Gt.z,null)}}let ut=E.children;for(let Tt=0,Lt=ut.length;Tt<Lt;Tt++)Fl(ut[Tt],z,$,q)}function Xu(E,z,$,q){let k=E.opaque,ut=E.transmissive,Tt=E.transparent;p.setupLightsView($),lt===!0&&G.setGlobalState(v.clippingPlanes,$),q&&ot.viewport(L.copy(q)),k.length>0&&za(k,z,$),ut.length>0&&za(ut,z,$),Tt.length>0&&za(Tt,z,$),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function $u(E,z,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new _i(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?_a:xi,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ut=p.state.transmissionRenderTarget[q.id],Tt=q.viewport||L;ut.setSize(Tt.z,Tt.w);let Lt=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(Y),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),ne&&at.render($);let Dt=v.toneMapping;v.toneMapping=Fi;let $t=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),lt===!0&&G.setGlobalState(v.clippingPlanes,q),za(E,$,q),T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut),At.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ut=0,he=z.length;Ut<he;Ut++){let ye=z[Ut],be=ye.object,xn=ye.geometry,de=ye.material,Nt=ye.group;if(de.side===Xe&&be.layers.test(q.layers)){let li=de.side;de.side=$e,de.needsUpdate=!0,qu(be,$,q,xn,de,Nt),de.side=li,de.needsUpdate=!0,Yt=!0}}Yt===!0&&(T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut))}v.setRenderTarget(Lt),v.setClearColor(Y,Q),$t!==void 0&&(q.viewport=$t),v.toneMapping=Dt}function za(E,z,$){let q=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ut=E.length;k<ut;k++){let Tt=E[k],Lt=Tt.object,Dt=Tt.geometry,$t=q===null?Tt.material:q,Yt=Tt.group;Lt.layers.test($.layers)&&qu(Lt,z,$,Dt,$t,Yt)}}function qu(E,z,$,q,k,ut){E.onBeforeRender(v,z,$,q,k,ut),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(v,z,$,q,E,ut),k.transparent===!0&&k.side===Xe&&k.forceSinglePass===!1?(k.side=$e,k.needsUpdate=!0,v.renderBufferDirect($,z,q,k,E,ut),k.side=ei,k.needsUpdate=!0,v.renderBufferDirect($,z,q,k,E,ut),k.side=Xe):v.renderBufferDirect($,z,q,k,E,ut),E.onAfterRender(v,z,$,q,k,ut)}function ka(E,z,$){z.isScene!==!0&&(z=re);let q=pt.get(E),k=p.state.lights,ut=p.state.shadowsArray,Tt=k.state.version,Lt=I.getParameters(E,k.state,ut,z,$),Dt=I.getProgramCacheKey(Lt),$t=q.programs;q.environment=E.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(E.isMeshStandardMaterial?W:M).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",Xt),$t=new Map,q.programs=$t);let Yt=$t.get(Dt);if(Yt!==void 0){if(q.currentProgram===Yt&&q.lightsStateVersion===Tt)return Zu(E,Lt),Yt}else Lt.uniforms=I.getUniforms(E),E.onBeforeCompile(Lt,v),Yt=I.acquireProgram(Lt,Dt),$t.set(Dt,Yt),q.uniforms=Lt.uniforms;let Ut=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=G.uniform),Zu(E,Lt),q.needsLights=fm(E),q.lightsStateVersion=Tt,q.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Yt,q.uniformsList=null,Yt}function Yu(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=tr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Zu(E,z){let $=pt.get(E);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function um(E,z,$,q,k){z.isScene!==!0&&(z=re),T.resetTextureUnits();let ut=z.fog,Tt=q.isMeshStandardMaterial?z.environment:null,Lt=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:gr,Dt=(q.isMeshStandardMaterial?W:M).get(q.envMap||Tt),$t=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Yt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,ye=!!$.morphAttributes.color,be=Fi;q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(be=v.toneMapping);let xn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,de=xn!==void 0?xn.length:0,Nt=pt.get(q),li=p.state.lights;if(lt===!0&&(Pt===!0||E!==y)){let Cn=E===y&&q.id===w;G.setState(q,E,Cn)}let fe=!1;q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==li.state.version||Nt.outputColorSpace!==Lt||k.isBatchedMesh&&Nt.batching===!1||!k.isBatchedMesh&&Nt.batching===!0||k.isBatchedMesh&&Nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Nt.instancing===!1||!k.isInstancedMesh&&Nt.instancing===!0||k.isSkinnedMesh&&Nt.skinning===!1||!k.isSkinnedMesh&&Nt.skinning===!0||k.isInstancedMesh&&Nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Nt.instancingMorph===!1&&k.morphTexture!==null||Nt.envMap!==Dt||q.fog===!0&&Nt.fog!==ut||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==G.numPlanes||Nt.numIntersection!==G.numIntersection)||Nt.vertexAlphas!==$t||Nt.vertexTangents!==Yt||Nt.morphTargets!==Ut||Nt.morphNormals!==he||Nt.morphColors!==ye||Nt.toneMapping!==be||Nt.morphTargetsCount!==de)&&(fe=!0):(fe=!0,Nt.__version=q.version);let zn=Nt.currentProgram;fe===!0&&(zn=ka(q,z,k));let Cs=!1,En=!1,Fr=!1,Se=zn.getUniforms(),Jn=Nt.uniforms;if(ot.useProgram(zn.program)&&(Cs=!0,En=!0,Fr=!0),q.id!==w&&(w=q.id,En=!0),Cs||y!==E){ot.buffers.depth.getReversed()?(mt.copy(E.projectionMatrix),x0(mt),_0(mt),Se.setValue(C,"projectionMatrix",mt)):Se.setValue(C,"projectionMatrix",E.projectionMatrix),Se.setValue(C,"viewMatrix",E.matrixWorldInverse);let wi=Se.map.cameraPosition;wi!==void 0&&wi.setValue(C,Ot.setFromMatrixPosition(E.matrixWorld)),vt.logarithmicDepthBuffer&&Se.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Se.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,En=!0,Fr=!0)}if(k.isSkinnedMesh){Se.setOptional(C,k,"bindMatrix"),Se.setOptional(C,k,"bindMatrixInverse");let Cn=k.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Se.setValue(C,"boneTexture",Cn.boneTexture,T))}k.isBatchedMesh&&(Se.setOptional(C,k,"batchingTexture"),Se.setValue(C,"batchingTexture",k._matricesTexture,T),Se.setOptional(C,k,"batchingIdTexture"),Se.setValue(C,"batchingIdTexture",k._indirectTexture,T),Se.setOptional(C,k,"batchingColorTexture"),k._colorsTexture!==null&&Se.setValue(C,"batchingColorTexture",k._colorsTexture,T));let Or=$.morphAttributes;if((Or.position!==void 0||Or.normal!==void 0||Or.color!==void 0)&&ft.update(k,$,zn),(En||Nt.receiveShadow!==k.receiveShadow)&&(Nt.receiveShadow=k.receiveShadow,Se.setValue(C,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Jn.envMap.value=Dt,Jn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(Jn.envMapIntensity.value=z.environmentIntensity),En&&(Se.setValue(C,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&dm(Jn,Fr),ut&&q.fog===!0&&O.refreshFogUniforms(Jn,ut),O.refreshMaterialUniforms(Jn,q,X,rt,p.state.transmissionRenderTarget[E.id]),tr.upload(C,Yu(Nt),Jn,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(tr.upload(C,Yu(Nt),Jn,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Se.setValue(C,"center",k.center),Se.setValue(C,"modelViewMatrix",k.modelViewMatrix),Se.setValue(C,"normalMatrix",k.normalMatrix),Se.setValue(C,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Cn=q.uniformsGroups;for(let wi=0,Ti=Cn.length;wi<Ti;wi++){let Ju=Cn[wi];N.update(Ju,zn),N.bind(Ju,zn)}}return zn}function dm(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function fm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,z,$){pt.get(E.texture).__webglTexture=z,pt.get(E.depthTexture).__webglTexture=$;let q=pt.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=$===void 0,q.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){let $=pt.get(E);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,$=0){U=E,A=z,P=$;let q=!0,k=null,ut=!1,Tt=!1;if(E){let Dt=pt.get(E);if(Dt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(C.FRAMEBUFFER,null),q=!1;else if(Dt.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Dt.__hasExternalTextures)T.rebindTextures(E,pt.get(E.texture).__webglTexture,pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ut=E.depthTexture;if(Dt.__boundDepthTexture!==Ut){if(Ut!==null&&pt.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}let $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Tt=!0);let Yt=pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Yt[z])?k=Yt[z][$]:k=Yt[z],ut=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?k=pt.get(E).__webglMultisampledFramebuffer:Array.isArray(Yt)?k=Yt[$]:k=Yt,L.copy(E.viewport),F.copy(E.scissor),H=E.scissorTest}else L.copy(It).multiplyScalar(X).floor(),F.copy(Ht).multiplyScalar(X).floor(),H=jt;if(ot.bindFramebuffer(C.FRAMEBUFFER,k)&&q&&ot.drawBuffers(E,k),ot.viewport(L),ot.scissor(F),ot.setScissorTest(H),ut){let Dt=pt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,Dt.__webglTexture,$)}else if(Tt){let Dt=pt.get(E.texture),$t=z||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Dt.__webglTexture,$||0,$t)}w=-1},this.readRenderTargetPixels=function(E,z,$,q,k,ut,Tt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){ot.bindFramebuffer(C.FRAMEBUFFER,Lt);try{let Dt=E.texture,$t=Dt.format,Yt=Dt.type;if(!vt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&$>=0&&$<=E.height-k&&C.readPixels(z,$,q,k,Rt.convert($t),Rt.convert(Yt),ut)}finally{let Dt=U!==null?pt.get(U).__webglFramebuffer:null;ot.bindFramebuffer(C.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,z,$,q,k,ut,Tt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){let Dt=E.texture,$t=Dt.format,Yt=Dt.type;if(!vt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-q&&$>=0&&$<=E.height-k){ot.bindFramebuffer(C.FRAMEBUFFER,Lt);let Ut=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.bufferData(C.PIXEL_PACK_BUFFER,ut.byteLength,C.STREAM_READ),C.readPixels(z,$,q,k,Rt.convert($t),Rt.convert(Yt),0);let he=U!==null?pt.get(U).__webglFramebuffer:null;ot.bindFramebuffer(C.FRAMEBUFFER,he);let ye=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await g0(C,ye,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ut),C.deleteBuffer(Ut),C.deleteSync(ye),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,$=0){E.isTexture!==!0&&(Zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);let q=Math.pow(2,-$),k=Math.floor(E.image.width*q),ut=Math.floor(E.image.height*q),Tt=z!==null?z.x:0,Lt=z!==null?z.y:0;T.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,$,0,0,Tt,Lt,k,ut),ot.unbindTexture()},this.copyTextureToTexture=function(E,z,$=null,q=null,k=0){E.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],z=arguments[2],k=arguments[3]||0,$=null);let ut,Tt,Lt,Dt,$t,Yt,Ut,he,ye,be=E.isCompressedTexture?E.mipmaps[k]:E.image;$!==null?(ut=$.max.x-$.min.x,Tt=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,Dt=$.min.x,$t=$.min.y,Yt=$.isBox3?$.min.z:0):(ut=be.width,Tt=be.height,Lt=be.depth||1,Dt=0,$t=0,Yt=0),q!==null?(Ut=q.x,he=q.y,ye=q.z):(Ut=0,he=0,ye=0);let xn=Rt.convert(z.format),de=Rt.convert(z.type),Nt;z.isData3DTexture?(T.setTexture3D(z,0),Nt=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(T.setTexture2DArray(z,0),Nt=C.TEXTURE_2D_ARRAY):(T.setTexture2D(z,0),Nt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let li=C.getParameter(C.UNPACK_ROW_LENGTH),fe=C.getParameter(C.UNPACK_IMAGE_HEIGHT),zn=C.getParameter(C.UNPACK_SKIP_PIXELS),Cs=C.getParameter(C.UNPACK_SKIP_ROWS),En=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,be.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,be.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Dt),C.pixelStorei(C.UNPACK_SKIP_ROWS,$t),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Yt);let Fr=E.isDataArrayTexture||E.isData3DTexture,Se=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Jn=pt.get(E),Or=pt.get(z),Cn=pt.get(Jn.__renderTarget),wi=pt.get(Or.__renderTarget);ot.bindFramebuffer(C.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ot.bindFramebuffer(C.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Ti=0;Ti<Lt;Ti++)Fr&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pt.get(E).__webglTexture,k,Yt+Ti),E.isDepthTexture?(Se&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pt.get(z).__webglTexture,k,ye+Ti),C.blitFramebuffer(Dt,$t,ut,Tt,Ut,he,ut,Tt,C.DEPTH_BUFFER_BIT,C.NEAREST)):Se?C.copyTexSubImage3D(Nt,k,Ut,he,ye+Ti,Dt,$t,ut,Tt):C.copyTexSubImage2D(Nt,k,Ut,he,ye+Ti,Dt,$t,ut,Tt);ot.bindFramebuffer(C.READ_FRAMEBUFFER,null),ot.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Se?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Nt,k,Ut,he,ye,ut,Tt,Lt,xn,de,be.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(Nt,k,Ut,he,ye,ut,Tt,Lt,xn,be.data):C.texSubImage3D(Nt,k,Ut,he,ye,ut,Tt,Lt,xn,de,be):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,k,Ut,he,ut,Tt,xn,de,be.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,k,Ut,he,be.width,be.height,xn,be.data):C.texSubImage2D(C.TEXTURE_2D,k,Ut,he,ut,Tt,xn,de,be);C.pixelStorei(C.UNPACK_ROW_LENGTH,li),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,fe),C.pixelStorei(C.UNPACK_SKIP_PIXELS,zn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Cs),C.pixelStorei(C.UNPACK_SKIP_IMAGES,En),k===0&&z.generateMipmaps&&C.generateMipmap(Nt),ot.unbindTexture()},this.copyTextureToTexture3D=function(E,z,$=null,q=null,k=0){return E.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,q=arguments[1]||null,E=arguments[2],z=arguments[3],k=arguments[4]||0),Zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,$,q,k)},this.initRenderTarget=function(E){pt.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){A=0,P=0,U=null,ot.reset(),yt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Bo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oa=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},yh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ih,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new R,zo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},la=class extends yi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ws,Vr=new R,Xs=new R,$s=new R,qs=new bt,Gr=new bt,Ff=new te,lo=new R,Wr=new R,co=new R,Zd=new bt,uc=new bt,Jd=new bt,ko=class extends ze{constructor(t=new la){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new yh(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new zo(i,3,0,!1)),Ws.setAttribute("uv",new zo(i,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),Ff.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-$s.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ho(lo.set(-.5,-.5,0),$s,a,Xs,s,r),ho(Wr.set(.5,-.5,0),$s,a,Xs,s,r),ho(co.set(.5,.5,0),$s,a,Xs,s,r),Zd.set(0,0),uc.set(1,0),Jd.set(1,1);let o=t.ray.intersectTriangle(lo,Wr,co,!1,Vr);if(o===null&&(ho(Wr.set(-.5,.5,0),$s,a,Xs,s,r),uc.set(0,1),o=t.ray.intersectTriangle(lo,co,Wr,!1,Vr),o===null))return;let l=t.ray.origin.distanceTo(Vr);l<t.near||l>t.far||e.push({distance:l,point:Vr.clone(),uv:Ui.getInterpolation(Vr,lo,Wr,co,Zd,uc,Jd,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ho(n,t,e,i,s,r){qs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Gr.x=r*qs.x-s*qs.y,Gr.y=s*qs.x+r*qs.y):Gr.copy(qs),n.copy(t),n.x+=Gr.x,n.y+=Gr.y,n.applyMatrix4(Ff)}var hr=class extends vn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=an,h=an,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ho=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new te,Kd=new te,uo=[],jd=new vi,dy=new te,Xr=new St,$r=new Bi,ur=class extends St{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ho(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ys),jd.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(jd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ys),$r.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(i),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),Kd.multiplyMatrices(i,Ys),Xr.matrixWorld=Kd,Xr.raycast(t,uo);for(let a=0,o=uo.length;a<o;a++){let l=uo[a];l.instanceId=r,l.object=this,e.push(l)}uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,Jh,Qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ca=class extends yi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vo=new R,Go=new R,Qd=new te,qr=new sa,fo=new Bi,dc=new R,tf=new R,Mh=class extends ze{constructor(t=new Fe,e=new ca){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Vo.fromBufferAttribute(e,s-1),Go.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Vo.distanceTo(Go);t.setAttribute("lineDistance",new ge(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,t.ray.intersectsSphere(fo)===!1)return;Qd.copy(s).invert(),qr.copy(t.ray).applyMatrix4(Qd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),S=h.getX(x+1),_=po(this,t,qr,l,p,S);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=po(this,t,qr,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=po(this,t,qr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=po(this,t,qr,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function po(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Vo.fromBufferAttribute(a,s),Go.fromBufferAttribute(a,r),e.distanceSqToSegment(Vo,Go,dc,tf)>i)return;dc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(dc);if(!(l<t.near||l>t.far))return{distance:l,point:tf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ef=new R,nf=new R,Wo=class extends Mh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ef.fromBufferAttribute(e,s),nf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ef.distanceTo(nf);t.setAttribute("lineDistance",new ge(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dr=class extends vn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new R,s=[],r=[],a=[],o=new R,l=new te;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ke(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ha=class extends Ln{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bh=class extends ha{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var mo=new R,fc=new nu,pc=new nu,mc=new nu,Sh=class extends Ln{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(mo.subVectors(s[0],s[1]).add(s[0]),c=mo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),fc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),pc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),mc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),pc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),mc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(fc.calc(l),pc.calc(l),mc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function fy(n,t){let e=1-n;return e*e*t}function py(n,t){return 2*(1-n)*n*t}function my(n,t){return n*n*t}function ta(n,t,e,i){return fy(n,t)+py(n,e)+my(n,i)}function gy(n,t){let e=1-n;return e*e*e*t}function xy(n,t){let e=1-n;return 3*e*e*n*t}function _y(n,t){return 3*(1-n)*n*n*t}function vy(n,t){return n*n*n*t}function ea(n,t,e,i,s){return gy(n,t)+xy(n,e)+_y(n,i)+vy(n,s)}var Xo=class extends Ln{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(t,s.x,r.x,a.x,o.x),ea(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Eh=class extends Ln{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(t,s.x,r.x,a.x,o.x),ea(t,s.y,r.y,a.y,o.y),ea(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends Ln{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wh=class extends Ln{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Ln{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ta(t,s.x,r.x,a.x),ta(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Th=class extends Ln{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ta(t,s.x,r.x,a.x),ta(t,s.y,r.y,a.y),ta(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(sf(o,l.x,c.x,h.x,u.x),sf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},rf=Object.freeze({__proto__:null,ArcCurve:bh,CatmullRomCurve3:Sh,CubicBezierCurve:Xo,CubicBezierCurve3:Eh,EllipseCurve:ha,LineCurve:$o,LineCurve3:wh,QuadraticBezierCurve:qo,QuadraticBezierCurve3:Th,SplineCurve:Yo}),Ah=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new rf[s.type]().fromJSON(s))}return this}},Zo=class extends Ah{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new $o(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new qo(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Xo(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Yo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ha(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var qe=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;S(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function S(){let v=new R,D=new R,A=0,P=(e-t)/i;for(let U=0;U<=r;U++){let w=[],y=U/r,L=y*(e-t)+t;for(let F=0;F<=s;F++){let H=F/s,Y=H*l+o,Q=Math.sin(Y),V=Math.cos(Y);D.x=L*Q,D.y=-y*i+m,D.z=L*V,u.push(D.x,D.y,D.z),v.set(Q,P,V).normalize(),d.push(v.x,v.y,v.z),f.push(H,1-y),w.push(g++)}x.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){let y=x[w][U],L=x[w+1][U],F=x[w+1][U+1],H=x[w][U+1];(t>0||w!==0)&&(h.push(y,L,H),A+=3),(e>0||w!==r-1)&&(h.push(L,F,H),A+=3)}c.addGroup(p,A,0),p+=A}function _(v){let D=g,A=new bt,P=new R,U=0,w=v===!0?t:e,y=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let Y=F/s*l+o,Q=Math.cos(Y),V=Math.sin(Y);P.x=w*V,P.y=m*y,P.z=w*Q,u.push(P.x,P.y,P.z),d.push(0,y,0),A.x=Q*.5+.5,A.y=V*.5*y+.5,f.push(A.x,A.y),g++}for(let F=0;F<s;F++){let H=D+F,Y=L+F;v===!0?h.push(Y,Y+1,H):h.push(Y+1,Y,H),U+=3}c.addGroup(p,U,v===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fr=class n extends qe{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rh=class n extends Fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let _=new R,v=new R,D=new R;for(let A=0;A<e.length;A+=3)f(e[A+0],_),f(e[A+1],v),f(e[A+2],D),l(_,v,D,S)}function l(S,_,v,D){let A=D+1,P=[];for(let U=0;U<=A;U++){P[U]=[];let w=S.clone().lerp(v,U/A),y=_.clone().lerp(v,U/A),L=A-U;for(let F=0;F<=L;F++)F===0&&U===A?P[U][F]=w:P[U][F]=w.clone().lerp(y,F/L)}for(let U=0;U<A;U++)for(let w=0;w<2*(A-U)-1;w++){let y=Math.floor(w/2);w%2===0?(d(P[U][y+1]),d(P[U+1][y]),d(P[U][y])):(d(P[U][y+1]),d(P[U+1][y+1]),d(P[U+1][y]))}}function c(S){let _=new R;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(S),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let S=new R;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];let v=m(S)/2/Math.PI+.5,D=p(S)/Math.PI+.5;a.push(v,1-D)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){let _=a[S+0],v=a[S+2],D=a[S+4],A=Math.max(_,v,D),P=Math.min(_,v,D);A>.9&&P<.1&&(_<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),D<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,_){let v=S*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let S=new R,_=new R,v=new R,D=new R,A=new bt,P=new bt,U=new bt;for(let w=0,y=0;w<r.length;w+=9,y+=6){S.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),A.set(a[y+0],a[y+1]),P.set(a[y+2],a[y+3]),U.set(a[y+4],a[y+5]),D.copy(S).add(_).add(v).divideScalar(3);let L=m(D);x(A,y+0,S,L),x(P,y+2,_,L),x(U,y+4,v,L)}}function x(S,_,v,D){D<0&&S.x===1&&(a[_]=S.x-1),v.x===0&&v.z===0&&(a[_]=D/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ua=class extends Zo{constructor(t){super(t),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Zo().fromJSON(s))}return this}},yy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Of(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=wy(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return da(r,a,e,o,l,f,0),a}};function Of(n,t,e,i,s){let r,a;if(s===Fy(n,t,e,i)>0)for(r=t;r<e;r+=i)a=af(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=af(r,n[r],n[r+1],a);return a&&al(a,a.next)&&(pa(a),a=a.next),a}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(al(e,e.next)||Re(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function da(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Py(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?by(n,i,s,r):My(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),pa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Sy(ds(n),t,e),da(n,t,e,i,s,r,2)):a===2&&Ey(n,t,e,i,s,r):da(ds(n),t,e,i,s,r,1);break}}}function My(n){let t=n.prev,e=n,i=n.next;if(Re(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Js(s,o,r,l,a,c,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function by(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Re(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Ch(f,g,t,e,i),S=Ch(x,m,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=p&&v&&v.z<=S;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Js(o,h,l,u,c,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Js(o,h,l,u,c,d,v.x,v.y)&&Re(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Js(o,h,l,u,c,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Js(o,h,l,u,c,d,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Sy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!al(s,r)&&Bf(s,i,i.next,r)&&fa(s,r)&&fa(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),pa(i),pa(i.next),i=n=r),i=i.next}while(i!==n);return ds(i)}function Ey(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dy(a,o)){let l=zf(a,o);a=ds(a,a.next),l=ds(l,l.next),da(a,t,e,i,s,r,0),da(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function wy(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Of(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Ly(c));for(s.sort(Ty),r=0;r<s.length;r++)e=Ay(s[r],e);return e}function Ty(n,t){return n.x-t.x}function Ay(n,t){let e=Ry(n,t);if(!e)return t;let i=zf(e,n);return ds(i,i.next),ds(e,e.next)}function Ry(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Js(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),fa(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Cy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Cy(n,t){return Re(n.prev,n,t.prev)<0&&Re(t.next,n,n.next)<0}function Py(n,t,e,i){let s=n;do s.z===0&&(s.z=Ch(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Iy(s)}function Iy(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function Ch(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ly(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Js(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Dy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Uy(n,t)&&(fa(n,t)&&fa(t,n)&&Ny(n,t)&&(Re(n.prev,n,t.prev)||Re(n,t.prev,t))||al(n,t)&&Re(n.prev,n,n.next)>0&&Re(t.prev,t,t.next)>0)}function Re(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function al(n,t){return n.x===t.x&&n.y===t.y}function Bf(n,t,e,i){let s=xo(Re(n,t,e)),r=xo(Re(n,t,i)),a=xo(Re(e,i,n)),o=xo(Re(e,i,t));return!!(s!==r&&a!==o||s===0&&go(n,e,t)||r===0&&go(n,i,t)||a===0&&go(e,n,i)||o===0&&go(e,t,i))}function go(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function xo(n){return n>0?1:n<0?-1:0}function Uy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Bf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function fa(n,t){return Re(n.prev,n,n.next)<0?Re(n,t,n.next)>=0&&Re(n,n.prev,t)>=0:Re(n,t,n.prev)<0||Re(n,n.next,t)<0}function Ny(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function zf(n,t){let e=new Ph(n.i,n.x,n.y),i=new Ph(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function af(n,t,e,i){let s=new Ph(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ph(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fy(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var na=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];of(t),lf(i,t);let a=t.length;e.forEach(of);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,lf(i,e[l]);let o=yy.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function of(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function lf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Jo=class n extends Rh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ko=class n extends Fe{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new R,g=new bt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let S=p+m,_=S,v=S+i+1,D=S+i+2,A=S+1;o.push(_,v,A),o.push(v,D,A)}}this.setIndex(o),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},jo=class n extends Fe{constructor(t=new ua([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(r,3)),this.setAttribute("uv",new ge(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;na.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let S=g[m];na.isClockWise(S)===!0&&(g[m]=S.reverse())}let x=na.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){let S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,p=x.length;m<p;m++){let S=x[m],_=S[0]+u,v=S[1]+u,D=S[2]+u;i.push(_,v,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Oy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Oy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Rn=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let S=[],_=p/i,v=0;p===0&&a===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){let A=D/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+v,1-_),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){let _=h[p][S+1],v=h[p][S],D=h[p+1][S],A=h[p+1][S+1];(p!==0||a>0)&&f.push(_,v,A),(p!==i-1||l<Math.PI)&&f.push(v,D,A)}this.setIndex(f),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zi=class n extends Fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;a.push(x,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ee=class extends yi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tf,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _o(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function By(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var pr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ih=class extends pr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case td:r=t,o=2*e-i;break;case ed:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case td:a=t,l=2*i-e;break;case ed:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let D=0;D!==o;++D)r[D]=p*a[h+D]+S*a[c+D]+_*a[l+D]+v*a[u+D];return r}},Lh=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Dh=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_o(e,this.TimeBufferType),this.values=_o(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_o(t.times,Array),values:_o(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ih(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case nh:e=this.InterpolantFactoryMethodLinear;break;case Bl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return nh;case this.InterpolantFactoryMethodSmooth:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&By(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=nh;var fs=class extends Xn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=To;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends Xn{};Uh.prototype.ValueTypeName="color";var Nh=class extends Xn{};Nh.prototype.ValueTypeName="number";var Fh=class extends pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qo=class extends Xn{InterpolantFactoryMethodLinear(t){return new Fh(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Xn{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=To;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Oh=class extends Xn{};Oh.prototype.ValueTypeName="vector";var Bh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},zy=new Bh,zh=class{constructor(t){this.manager=t!==void 0?t:zy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};zh.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},tl=class extends mr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},gc=new te,cf=new R,hf=new R,ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},kh=class extends ma{constructor(){super(new je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=or*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},el=class extends mr{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},uf=new te,Yr=new R,xc=new R,Hh=class extends ma{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Yr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Yr),xc.copy(i.position),xc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(xc),i.updateMatrixWorld(),s.makeTranslation(-Yr.x,-Yr.y,-Yr.z),uf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uf)}},nl=class extends mr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Vh=class extends ma{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Vh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var iu="\\[\\]\\.:\\/",ky=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",Hy="[^"+iu.replace("\\.","")+"]",Vy=/((?:WC+[\/:])*)/.source.replace("WC",su),Gy=/(WCOD+)?/.source.replace("WCOD",Hy),Wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),Xy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),$y=new RegExp("^"+Vy+Gy+Wy+Xy+"$"),qy=["material","materials","bones","map"],Gh=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ky,"")}static parseTrackName(t){let e=$y.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Gh;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ub=new Float32Array(1);var df=new te,xa=class{constructor(t,e,i=0,s=1/0){this.ray=new sa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return df.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(t,e=!0,i=[]){return Wh(t,this,i,e),i.sort(ff),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Wh(t[s],this,i,e);return i.sort(ff),i}};function ff(n,t){return n.distance-t.distance}function Wh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Wh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ms={width:10.29,depth:7.7,depthWithBalcony:8.97,height:2.62,officialArea:"77,3",winSill:.05,winTop:2.42,walls:[{axis:"x",t1:-.3,t2:0,from:-.3,to:10.59,ext:1,holes:[{a:6.2,b:7.2,type:"door"}]},{axis:"x",t1:7.7,t2:8,from:-.3,to:10.59,ext:1,holes:[{a:1.09,b:2.91,type:"win"},{a:4.74,b:6.51,type:"win"},{a:7.85,b:8.65,type:"balcony"},{a:8.65,b:9.66,type:"fixed"}]},{axis:"z",t1:-.3,t2:0,from:0,to:7.7,ext:1},{axis:"z",t1:10.29,t2:10.59,from:0,to:7.7,ext:1},{axis:"z",t1:4.05,t2:4.17,from:2.83,to:7.7},{axis:"z",t1:7.17,t2:7.29,from:2.83,to:7.7},{axis:"x",t1:2.83,t2:2.95,from:4.05,to:10.29,holes:[{a:5.77,b:6.6,type:"door"},{a:7.42,b:8.25,type:"door"}]},{axis:"z",t1:8.47,t2:8.59,from:0,to:2.83,holes:[{a:.26,b:.9,type:"door"},{a:1.75,b:2.43,type:"door"}]},{axis:"x",t1:1,t2:1.12,from:8.59,to:10.29}],doors:[{x:7.2,z:-.15,w:.95,angle:150,entry:1},{x:5.77,z:2.89,w:.8,angle:-35},{x:7.42,z:2.89,w:.8,angle:-35},{x:8.53,z:.26,w:.62,angle:-125},{x:8.53,z:2.43,w:.66,angle:125},{x:7.88,z:7.85,w:.75,angle:35,white:1}],rooms:[{name:"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F",area:31.18,floor:"oak",rects:[[0,0,4.05,7.7]],label:[2,3.9]},{name:"\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439",area:12.62,floor:"stone",rects:[[4.05,0,8.47,2.83]],label:[6.2,1.5]},{name:"\u041A\u0456\u043C\u043D\u0430\u0442\u0430",area:14.2,floor:"light",rects:[[4.17,2.95,7.17,7.7]],label:[5.67,5.3]},{name:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",area:14.25,floor:"walnut",rects:[[7.29,2.95,10.29,7.7]],label:[8.8,5.3]},{name:"\u0412\u0430\u043D\u043D\u0430",area:2.8,floor:"tile",rects:[[8.59,1.12,10.29,2.83]],label:[9.2,2]},{name:"\u0422\u0443\u0430\u043B\u0435\u0442",area:1.65,floor:"tile",rects:[[8.59,0,10.29,1]],label:[9.2,.5]},{name:"\u0411\u0430\u043B\u043A\u043E\u043D",area:2.13,floor:"stone",rects:[[7.79,8,9.89,8.870000000000001]],label:[8.84,8.45]}],balcony:[[7.69,8,7.79,8.97],[9.89,8,9.99,8.97],[7.69,8.870000000000001,9.99,8.97]],fixtures:[{type:"counter",r:[0,0,4.05,.6],sink:[1.32,1.88],hob:[2.52,3.08]},{type:"fridge",r:[0,.6,.6,1.2]},{type:"tall",r:[0,1.2,.6,1.8]},{type:"vent",r:[4.05,0,4.3,.66]},{type:"panel",r:[7.4,0,7.75,.08]},{type:"bath",r:[9.52,1.15,10.29,2.8]},{type:"washer",r:[8.86,1.15,9.3,1.75]},{type:"sink",r:[8.8,2.35,9.43,2.83]},{type:"toilet",r:[9.6,.24,10.29,.68],back:[10.08,.24,10.29,.68]}],power:[{x:2,z:0,f:"S",k:"kitchen"},{x:3.2,z:0,f:"S",k:"kitchen"},{x:2.8,z:0,f:"S",k:"hood"},{x:0,z:3.24,f:"E",k:"socket"},{x:0,z:5.31,f:"E",k:"socket2"},{x:0,z:6.7,f:"E",k:"socket"},{x:4.05,z:3.3,f:"W",k:"switch"},{x:6.05,z:0,f:"S",k:"intercom"},{x:6.05,z:0,f:"S",k:"switch2"},{x:8,z:0,f:"S",k:"net"},{x:4.17,z:4.2,f:"E",k:"socket"},{x:4.17,z:6.33,f:"E",k:"socket2"},{x:7.17,z:5.27,f:"W",k:"socket"},{x:6.75,z:2.95,f:"S",k:"switch"},{x:5.4,z:2.95,f:"S",k:"net"},{x:10.29,z:3.97,f:"W",k:"socket"},{x:10.29,z:6.11,f:"W",k:"socket2"},{x:7.29,z:5.1,f:"E",k:"socket"},{x:8.4,z:2.95,f:"S",k:"switch"},{x:9.2,z:2.95,f:"S",k:"ac"},{x:9.9,z:1.12,f:"S",k:"boiler"},{x:8.59,z:2.6,f:"E",k:"km"},{x:8.47,z:1.3,f:"W",k:"switch2"}],lamps:[[2,1.7],[2,5.3],[6.3,1.4],[5.67,5.3],[8.8,5.3],[9.4,2],[9.4,.5]],start:[6.7,.9,3.7]},Yy={x1:4.17,x2:6.08,z2:1.59,wall:.1,door:[.35,1.15]};function kf(n){let t=Yy,e=t.x2+t.wall,i=t.z2+t.wall;n.closet=t,n.walls.push({axis:"z",t1:4.05,t2:t.x1,from:.66,to:t.z2},{axis:"x",t1:t.z2,t2:i,from:4.05,to:e},{axis:"z",t1:t.x2,t2:e,from:0,to:t.z2,holes:[{a:t.door[0],b:t.door[1],type:"door"}]}),n.doors.push({x:(t.x2+e)/2,z:t.door[0],w:t.door[1]-t.door[0],angle:-125});let s=n.rooms.find(r=>r.name==="\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439");s.rects=[[e,0,8.47,2.83],[4.05,i,e,2.83]],s.area=0,s.label=[7.25,1.5],n.rooms.splice(n.rooms.indexOf(s)+1,0,{name:"\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430",floor:s.floor,floorAs:"\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439",rects:[[t.x1,0,t.x2,t.z2]],label:[5.25,1.05]});for(let r of[s,n.rooms[n.rooms.indexOf(s)+1]])r.area=r.rects.reduce((a,[o,l,c,h])=>a+(c-o)*(h-l),0);for(let r of n.power)r.x===6.05&&r.z===0&&(r.x=e,r.z=t.door[1]+.25,r.f="E");return n.lamps.push([5.2,1.1]),n}function Zy(n,t,e,i,s=2){let r=s*2+1;i=Math.max(5e-4,Math.min(i,n/2-1e-4,t/2-1e-4,e/2-1e-4));let a=new De(1,1,1,r,r,r).toNonIndexed(),o=a.attributes.position.array,l=a.attributes.normal.array,c=new R(n/2-i,t/2-i,e/2-i),h=new R,u=new R,d=.5/r;for(let f=0;f<o.length;f+=3)h.fromArray(o,f),u.copy(h),u.x-=Math.sign(u.x)*d,u.y-=Math.sign(u.y)*d,u.z-=Math.sign(u.z)*d,u.normalize(),o[f]=c.x*Math.sign(h.x)+u.x*i,o[f+1]=c.y*Math.sign(h.y)+u.y*i,o[f+2]=c.z*Math.sign(h.z)+u.z*i,l[f]=u.x,l[f+1]=u.y,l[f+2]=u.z;return a.deleteAttribute("uv"),a.attributes.position.needsUpdate=!0,a}var Hf=new Map;function ol(n,t,e,i){let s=[n,t,e,i].map(a=>Math.round(a*1e3)).join(":"),r=Hf.get(s);return r||(r=Zy(Math.abs(n),Math.abs(t),Math.abs(e),i,i>.03?3:2),r.userData.cached=!0,Hf.set(s,r)),r}function ll(n,t,e,i){let s=Math.min(Math.abs(n),Math.abs(t),Math.abs(e));return s<.012?0:i?Math.min(.08,s*.45):Math.min(.018,s*.3)}var _r=[{id:"raw",short:"\u042F\u043A \u0454",name:"\u042F\u043A \u0454",sub:"\u0437\u0430\u0440\u0430\u0437: \u0441\u0442\u044F\u0436\u043A\u0430, \u0431\u0456\u043B\u0456 \u0441\u0442\u0456\u043D\u0438, \u0431\u0435\u0437 \u0434\u0432\u0435\u0440\u0435\u0439"},{id:"base",short:"\u0420\u0435\u043C\u043E\u043D\u0442",name:"\u0420\u0435\u043C\u043E\u043D\u0442",sub:"\u043F\u0435\u0440\u0448\u0438\u0439 \u0432\u0430\u0440\u0456\u0430\u043D\u0442: \u043F\u0456\u0434\u043B\u043E\u0433\u0430, \u043A\u0443\u0445\u043D\u044F, \u0432\u0430\u043D\u043D\u0430"},{id:"scandi",short:"\u0421\u043A\u0430\u043D\u0434\u0456",name:"\u0421\u043A\u0430\u043D\u0434\u0438\u043D\u0430\u0432\u0441\u044C\u043A\u0438\u0439",sub:"\u0441\u0432\u0456\u0442\u043B\u0438\u0439 \u0434\u0443\u0431, \u0431\u0456\u043B\u0435, \u0441\u0456\u0440\u0435 \u0439 \u0433\u0456\u0440\u0447\u0438\u0447\u043D\u0435",wall:16250610,door:15921386,cabinet:16052972,counter:13215612,upper:16052972,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"ash",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"ash",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"ash",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"ash",\u0412\u0430\u043D\u043D\u0430:"tileWhite",\u0422\u0443\u0430\u043B\u0435\u0442:"tileWhite",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:15262680,bedroom:12174527,room:15789024},sofa:12106685,cushion:14263870,wood:13939852,metal:1974050,rug:15328474,rug2:13617339,bed:15855593,duvet:14475232,throw:14263870,textile:15987180,plants:3,shade:16777215,lamp:16769712},{id:"japandi",short:"Japandi",name:"Japandi",sub:"\u0442\u0435\u043F\u043B\u0438\u0439 \u043C\u0456\u043D\u0456\u043C\u0430\u043B\u0456\u0437\u043C: \u0431\u0435\u0436, \u0433\u043E\u0440\u0456\u0445, \u043E\u043B\u0438\u0432\u043A\u0430",wall:15525079,door:12032632,cabinet:8357218,counter:15327956,upper:15327956,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"oakWarm",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"oakWarm",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"oakWarm",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"oakWarm",\u0412\u0430\u043D\u043D\u0430:"tileSand",\u0422\u0443\u0430\u043B\u0435\u0442:"tileSand",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:14273461,bedroom:13350810,room:14931908},sofa:14208184,cushion:11887935,wood:7031346,metal:2762274,rug:13483942,rug2:12167304,bed:7031346,duvet:15196112,throw:9080682,textile:14997958,plants:2,shade:15853263,lamp:16765850,low:!0},{id:"loft",short:"\u041B\u043E\u0444\u0442",name:"\u041B\u043E\u0444\u0442",sub:"\u0433\u0440\u0430\u0444\u0456\u0442, \u0433\u043E\u0440\u0456\u0445, \u043A\u043E\u043D\u044C\u044F\u0447\u043D\u0430 \u0448\u043A\u0456\u0440\u0430 \u0439 \u0447\u043E\u0440\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B",wall:15329509,door:2829616,cabinet:2500651,counter:9267786,upper:2500651,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"walnutDark",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"polished",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"walnutDark",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"walnutDark",\u0412\u0430\u043D\u043D\u0430:"tileDark",\u0422\u0443\u0430\u043B\u0435\u0442:"tileDark",\u0411\u0430\u043B\u043A\u043E\u043D:"polished"},accent:{living:10132638,bedroom:6119524,room:10724775},sofa:9064234,cushion:14209734,wood:5913382,metal:1381912,rug:6053731,rug2:4079684,bed:2829616,duvet:12567236,throw:9064234,textile:9409430,plants:2,shade:1381912,lamp:16760944},{id:"lviv",short:"\u041A\u043B\u0430\u0441\u0438\u043A\u0430",name:"\u041B\u044C\u0432\u0456\u0432\u0441\u044C\u043A\u0430 \u043A\u043B\u0430\u0441\u0438\u043A\u0430",sub:"\u0441\u043C\u0430\u0440\u0430\u0433\u0434, \u044F\u043B\u0438\u043D\u043A\u0430-\u043F\u0430\u0440\u043A\u0435\u0442, \u043B\u0430\u0442\u0443\u043D\u044C \u0456 \u043E\u043A\u0441\u0430\u043C\u0438\u0442",wall:16052198,door:16052198,cabinet:3099199,counter:15525853,upper:16052198,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"herring",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"herring",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"herring",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"herring",\u0412\u0430\u043D\u043D\u0430:"tileGreen",\u0422\u0443\u0430\u043B\u0435\u0442:"tileGreen",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:3099199,bedroom:7027263,room:3030876},sofa:3030876,cushion:13214026,wood:7162415,metal:12095818,rug:9190196,rug2:14271644,bed:7027263,duvet:15920610,throw:13214026,textile:15195336,plants:3,shade:15853263,lamp:16765066,classic:!0},{id:"avtor",short:"\u0410\u0432\u0442\u043E\u0440\u0441\u044C\u043A\u0438\u0439",name:"\u0410\u0432\u0442\u043E\u0440\u0441\u044C\u043A\u0438\u0439",sub:"\u0433\u043B\u0438\u043D\u0430 \u0439 \u0447\u043E\u0440\u043D\u0438\u043B\u044C\u043D\u0430 \u044F\u043B\u0438\u043D\u0430, \u043B\u0430\u0442\u0443\u043D\u044C, \u044F\u043B\u0438\u043D\u043A\u0430-\u043F\u0430\u0440\u043A\u0435\u0442",wall:15722975,door:14933197,cabinet:2766382,counter:14274492,upper:15722975,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"herring",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"herring",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"herring",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"herring",\u0412\u0430\u043D\u043D\u0430:"tileSand",\u0422\u0443\u0430\u043B\u0435\u0442:"tileSand",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:11101247,bedroom:3096903,room:13350805},sofa:15064785,cushion:11753263,wood:6243632,metal:11570519,rug:13221028,rug2:10391154,bed:6243632,duvet:15327956,throw:12618302,textile:15261904,plants:3,shade:15721679,lamp:16767392,low:!0}];function Vf(n,t,e,i){return{herring:()=>n(512,512,(a,o,l)=>{let c=i(41),h=128,u=32;a.fillStyle="#7a5434",a.fillRect(0,0,o,l);for(let d=-2;d<12;d++)for(let f=-2;f<10;f++)for(let g of[0,1]){a.save(),a.translate(f*2*u*1.414+(g?u*1.414:0),d*h*.707*.7+0),a.rotate(g?-Math.PI/4:Math.PI/4);let x=(c()-.5)*16;a.fillStyle=`hsl(${28+(c()-.5)*6},45%,${36+x}%)`,a.fillRect(0,0,h,u),a.strokeStyle="rgba(30,15,5,.45)",a.lineWidth=1.5,a.strokeRect(0,0,h,u),a.restore()}},.9,.9),polished:()=>n(512,512,(a,o,l)=>{let c=i(9);a.fillStyle="#b4b3ae",a.fillRect(0,0,o,l);for(let h=0;h<6e3;h++){let u=150+c()*60|0;a.fillStyle=`rgba(${u},${u},${u},${.03+c()*.05})`;let d=1+c()*5;a.fillRect(c()*o,c()*l,d,d)}},.4,.4),ash:()=>t([38,30,76],51),oakWarm:()=>t([30,42,60],61),walnutDark:()=>t([24,35,30],71),tileWhite:()=>e("#f2f3f3","#eceeee",3),tileSand:()=>e("#d8ccb6","#d2c5ae",3),tileDark:()=>e("#4a4d51","#45484c",3),tileGreen:()=>e("#5d7d6c","#577665",5)}}function Gf(n,t,e,i={}){let s=new oe,r=new Map,a=(b,I=.7,O=0)=>{let B=b+":"+I+":"+O;return r.has(B)||r.set(B,new ee({color:b,roughness:I,metalness:O})),r.get(B)},o=(b,I,O,B,st,G,K,at)=>{let ft=Math.abs(O-b),dt=G-st,Wt=Math.abs(B-I),Rt=ll(ft,dt,Wt,K.roughness>=.9&&K.metalness===0),yt=new St(Rt>0?ol(ft,dt,Wt,Rt):new De(ft,dt,Wt),K);return yt.position.set((b+O)/2,(st+G)/2,(I+B)/2),yt.castShadow=!0,yt.receiveShadow=!0,yt.userData.y1=st,yt.userData.h=dt,s.add(yt),at&&e.push([Math.min(b,O),Math.min(I,B),Math.max(b,O),Math.max(I,B),2]),yt},l=(b,I,O,B,st,G,K,at=16)=>{let ft=new St(new qe(O,B,G-st,at),K);return ft.position.set(b,(st+G)/2,I),ft.castShadow=!0,s.add(ft),ft},c=(b,I,O,B,st)=>{let G=new St(new Rn(B,14,10),st);return G.position.set(b,I,O),G.castShadow=!0,s.add(G),G},h=t.width,u=t.depth,d=2.95,f=a(n.wood,.6),g=a(n.metal,.4,.6),x=a(n.sofa,.95),m=a(n.cushion,.95),p=a(n.textile,.95),S=a(16448250,.5),_=n.low?.05:.14,v=(b,I,O,B,st)=>{let G=new ee({color:st,roughness:.9});i.addWallAO&&i.addWallAO(G);let K=o(b,I,O,B,0,t.height-.01,G);K.userData.wallLike=!0,K.castShadow=!1};v(.001,2.6,.012,u,n.accent.living),v(h-.012,d+.02,h-.001,u,n.accent.bedroom),v(4.18,d+.02,4.19,u,n.accent.room);let D=4.05,A=.65,P=(D-A)/5,U=i.addDepth?i.addDepth(new ee({color:n.upper,roughness:.55})):a(n.upper,.55);U.userData.own=!0,o(A,0,D,.36,1.45,2.25,U),o(A+.02,.36,D-.02,.365,1.47,2.23,a(n.upper,.4));for(let b=A+P;b<D-.05;b+=P)o(b-.004,.362,b+.004,.37,1.47,2.23,a(2236962,.6));let w=a(12172996,.25,.9);for(let b=A+P/2;b<D;b+=P)o(b-.09,.37,b+.09,.39,1.5,1.515,w),o(b-.09,.6,b+.09,.625,.78,.795,w);for(let b=A+P;b<D-.05;b+=P)o(b-.003,.598,b+.003,.606,.12,.84,a(3355443,.6));l(1.6,.1,.022,.026,.9,1.18,w);{let b=new St(new zi(.11,.016,8,16,Math.PI),w);b.position.set(1.6,1.18,.21),b.rotation.y=Math.PI/2,s.add(b)}for(let[b,I,O]of[[2.65,.18,.09],[2.95,.18,.07],[2.65,.42,.07],[2.95,.42,.09]]){let B=new St(new zi(O,.006,6,28),a(5592405,.5));B.rotation.x=Math.PI/2,B.position.set(b,.908,I),s.add(B)}{let b=a(1184792,.1,.35),I=a(1776928,.3),O=a(12765132,.22,.85),B=a(2500651,.35),st=.6;o(st,.66,st+.02,.69,.25,2.05,O),o(st,.6,st+.006,1.2,1.28,1.31,a(2042404,.5));let G=1.26,K=1.74;o(st,G,st+.025,K,.82,1.42,b),o(st+.012,G+.03,st+.02,K-.03,.9,1.3,I),o(st+.025,G,st+.035,K,1.34,1.4,B),o(st+.035,G+.05,st+.045,K-.05,1.355,1.37,O),o(st,G,st+.025,K,1.47,1.8,b),o(st+.012,G+.03,st+.02,K-.22,1.52,1.74,I),o(st+.012,K-.2,st+.02,K-.04,1.54,1.76,B),o(st+.035,G+.05,st+.045,K-.05,1.78,1.792,O),o(2.42,0,3.18,.4,1.36,1.5,a(n.upper,.5),!1),o(2.47,.36,3.13,.5,1.28,1.42,b),o(2.5,.05,3.1,.38,1.345,1.36,O),c(2.8,1.375,.3,.028,new Le({color:16773590}))}let y=((i.layout|0)%8+8)%8,L=(b,I,O)=>{let B=n.id==="scandi"?a(15921386,.6):n.id==="loft"?a(9064234,.8):n.classic?a(n.sofa,.95):f;o(b-.21,I-.21,b+.21,I+.21,.44,.48,B);for(let[G,K]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])o(b+G-.015,I+K-.015,b+G+.015,I+K+.015,0,.44,n.id==="loft"?g:f);let st=b-O*.2;o(st-.02,I-.2,st+.02,I+.2,.48,.9,B)},F=(b,I)=>{if(o(b-1.1,I-.9,b+1.1,I+.9,.001,.011,a(n.rug2,1)),n.classic)l(b,I,.55,.55,.72,.76,f,32),l(b,I,.06,.12,0,.72,f),e.push([b-.55,I-.55,b+.55,I+.55,2]);else{o(b-.7,I-.42,b+.7,I+.42,.72,.76,f,!0);for(let[O,B]of[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]])o(b+O-.025,I+B-.025,b+O+.025,I+B+.025,0,.72,n.id==="loft"?g:f)}L(b-.95,I-.2,1),L(b-.95,I+.25,1),L(b+.95,I-.2,-1),L(b+.95,I+.25,-1),l(b,I,.05,.07,.76,.97,a(10133642,.5));for(let[O,B,st]of[[.06,1.06,.02],[-.05,1.12,-.03],[.01,1.18,.05]])c(b+O,B,I+st,.045,a(6126938,.9));for(let O of n.classic?[0]:[-.4,.4]){o(b+O-.004,I-.004,b+O+.004,I+.004,1.75,2.7,g);let B=new St(new fr(n.classic?.32:.17,.22,24,1,!0),a(n.shade,.6,n.id==="loft"?.5:0));B.material.side=Xe,B.position.set(b+O,1.68,I),s.add(B),c(b+O,1.6,I,.05,new Le({color:n.lamp}))}},H=(b,I,O,B,st)=>{o(b,I,O,B,_,_+.3,x,!0),o(b,I,b+.24,B,_+.3,_+.78,x),o(b,I,O,I+.18,_+.3,_+.55,x),o(b,B-.18,O,B,_+.3,_+.55,x);let G=Math.max(2,Math.round((B-I-.3)/.8)),K=(B-I-.3)/G;for(let at=0;at<G;at++){let ft=I+.15+K*(at+.5);o(b+.24,ft-K/2+.03,O-.04,ft+K/2-.03,_+.3,_+.42,x)}if(o(b+.24,I+.3,b+.36,I+.75,_+.42,_+.82,m),o(b+.24,B-.75,b+.36,B-.3,_+.42,_+.82,m),o(b+.26,B-.88,O-.05,B-.32,_+.43,_+.475,a(n.throw,.95)),o(O-.05,B-.88,O+.04,B-.32,_+.08,_+.44,a(n.throw,.95)),!n.low)for(let[at,ft]of[[b+.06,I+.06],[O-.06,I+.06],[b+.06,B-.06],[O-.06,B-.06]])o(at-.02,ft-.02,at+.02,ft+.02,0,_,g);st&&(o(b,B-.02,O+.78,B+.9,_,_+.3,x,!0),o(b,B+.72,O+.78,B+.9,_+.3,_+.55,x))},Y=(b,I)=>{if(n.low||n.classic)l(b,I,.45,.45,.32,.36,f,32),l(b,I,.36,.36,0,.32,f,32),e.push([b-.4,I-.4,b+.4,I+.4,2]);else{o(b-.4,I-.5,b+.4,I+.5,.36,.4,n.id==="loft"?a(5913382,.5):f,!0);for(let[G,K]of[[b-.37,I-.47],[b+.37,I-.47],[b-.37,I+.47],[b+.37,I+.47]])o(G-.015,K-.015,G+.015,K+.015,0,.36,g)}let O=n.low||n.classic?.365:.405,B=o(b-.3,I-.32,b-.02,I-.1,O,O+.022,a(3030876,.7));B.rotation.y=.16;let st=o(b-.27,I-.3,b-.05,I-.12,O+.022,O+.04,a(13214026,.7));st.rotation.y=-.09,c(b,.45,I,.07,a(n.cushion,.5))},Q=(b,I)=>{o(3.62,b,4.04,I,n.low?0:.2,.55,n.id==="loft"?g:f,!0),o(3.99,(b+I)/2-.6,4.04,(b+I)/2+.6,1,1.68,a(789775,.25,.3))},V=null,rt=()=>{if(V)return V;if(!i.canvasTex)return V=a(n.rug,1);let b=O=>"#"+O.toString(16).padStart(6,"0"),I=i.canvasTex(256,256,(O,B,st)=>{O.fillStyle=b(n.rug),O.fillRect(0,0,B,st),O.strokeStyle=b(n.rug2),O.lineWidth=2,O.globalAlpha=.4;for(let G=3;G<st;G+=7)O.beginPath(),O.moveTo(0,G),O.lineTo(B,G),O.stroke();O.globalAlpha=.14;for(let G=3;G<B;G+=7)O.beginPath(),O.moveTo(G,0),O.lineTo(G,st),O.stroke()},1.6,1.6);return V=new ee({map:I,roughness:1}),V.userData.own=!0,V},X=(b,I,O,B)=>{o(b,I,O,B,.002,.012,rt()),n.classic&&o(b+.15,I+.15,O-.15,B-.15,.0125,.014,a(n.rug2,1))},nt=(b,I)=>{o(b-.4,I-.4,b+.4,I+.4,_,_+.32,m,!0),o(b-.4,I+.22,b+.4,I+.4,_+.32,_+.8,m)},ct=()=>{let b=a(n.cabinet,.5),I=a(n.counter,.35);o(1.2,1.2,2.8,1.92,0,.86,b,!0),o(1.12,1.12,2.88,2.06,.86,.9,I);for(let O of[1.5,2,2.5])l(O,2.3,.18,.21,.58,.62,a(n.id==="loft"?9064234:n.wood,.6),20),l(O,2.3,.02,.02,0,.58,g);e.push([1.2,1.2,2.8,2.5,2])},It=(b,I,O,B)=>{o(b,I,O,B,_,_+.3,x,!0),o(b,I,O,I+.24,_+.3,_+.78,x),o(b,I,b+.18,B,_+.3,_+.55,x),o(O-.18,I,O,B,_+.3,_+.55,x);let st=Math.max(2,Math.round((O-b-.3)/.8)),G=(O-b-.3)/st;for(let K=0;K<st;K++){let at=b+.15+G*(K+.5);o(at-G/2+.03,I+.24,at+G/2-.03,B-.04,_+.3,_+.42,x)}if(o(b+.3,I+.24,b+.75,I+.36,_+.42,_+.82,m),o(O-.75,I+.24,O-.3,I+.36,_+.42,_+.82,m),o(O-.88,I+.26,O-.32,B-.05,_+.43,_+.475,a(n.throw,.95)),o(O-.88,B-.05,O-.32,B+.04,_+.08,_+.44,a(n.throw,.95)),!n.low)for(let[K,at]of[[b+.06,I+.06],[O-.06,I+.06],[b+.06,B-.06],[O-.06,B-.06]])o(K-.02,at-.02,K+.02,at+.02,0,_,g)},Ht=(b,I,O,B)=>{o(b,I,O,B,_,_+.3,x,!0),o(O-.24,I,O,B,_+.3,_+.78,x),o(b,I,O,I+.18,_+.3,_+.55,x),o(b,B-.18,O,B,_+.3,_+.55,x);let st=Math.max(2,Math.round((B-I-.3)/.8)),G=(B-I-.3)/st;for(let K=0;K<st;K++){let at=I+.15+G*(K+.5);o(b+.04,at-G/2+.03,O-.24,at+G/2-.03,_+.3,_+.42,x)}if(o(O-.36,I+.3,O-.24,I+.75,_+.42,_+.82,m),o(O-.36,B-.75,O-.24,B-.3,_+.42,_+.82,m),o(b+.05,B-.88,O-.26,B-.32,_+.43,_+.475,a(n.throw,.95)),o(b-.04,B-.88,b+.05,B-.32,_+.08,_+.44,a(n.throw,.95)),!n.low)for(let[K,at]of[[b+.06,I+.06],[O-.06,I+.06],[b+.06,B-.06],[O-.06,B-.06]])o(K-.02,at-.02,K+.02,at+.02,0,_,g)},jt=(b,I)=>{o(b-.5,I-.28,b+.5,I+.28,.72,.75,f,!0);for(let[O,B]of[[b-.46,I-.24],[b+.46,I-.24],[b-.46,I+.24],[b+.46,I+.24]])o(O-.02,B-.02,O+.02,B+.02,0,.72,n.id==="loft"?g:f);o(b-.22,I+.22,b+.22,I+.25,.75,1.22,a(789775,.3)),o(b-.06,I+.2,b+.06,I+.24,.75,.9,g),o(b-.22,I-.78,b+.22,I-.36,.44,.48,m),o(b-.22,I-.78,b+.22,I-.74,.48,.86,m),e.push([b-.55,I-.85,b+.55,I+.3,2])};y===0?(X(.6,4,3.2,6.7),H(.02,4.2,.95,6.5,!1),Y(1.8,5.35),Q(4.4,6.3),nt(3.15,6.75),F(2,2.15)):y===1?(F(2,6.5),X(.6,2.55,3.2,5.05),H(.02,2.7,.95,5,!1),Y(1.8,3.85),Q(2.95,4.8),nt(3.45,6.95),ct()):y===2?(X(.6,3.9,3.5,6.9),H(.02,4,.95,6.4,!0),Y(2.15,5),Q(4.4,6.3),F(2,2.15)):y===3?(X(.6,4.4,3.5,7),It(.9,4.65,3.3,5.6),Y(2.1,6.15),nt(.6,6.55),nt(3.4,6.55),Q(3,4.4),F(2,2.15)):y===4?(X(.55,3.6,3.5,6.2),H(.02,3.7,.9,6,!1),Ht(3.15,3.7,4.03,6),Y(2,4.85),F(2,2.15)):y===5?(X(.6,4,3.2,6.1),H(.02,4.2,.95,6.5,!1),Y(1.8,5.35),Q(4.4,6.3),jt(3.3,7.05),F(2,2.15)):y===6?(ct(),X(.6,4.1,3.4,6.7),It(.9,4.3,3,5.2),Y(1.95,5.7),Q(3.6,5.2)):((()=>{let b=a(n.cabinet,.5),I=a(n.counter,.35);o(0,1.82,.72,3.5,0,.86,b,!0),o(0,1.78,.8,3.56,.86,.9,I);for(let O of[2.35,3.05])l(.98,O,.18,.21,.58,.62,a(n.id==="loft"?9064234:n.wood,.6),20),l(.98,O,.02,.02,0,.58,g);e.push([0,1.82,1.2,3.5,2])})(),X(.7,3.8,3.4,6.3),H(.02,3.75,.9,6,!1),Y(1.7,4.85),Q(4,5.6),F(2.6,6.4));let lt=[[.45,6.95],[.45,6.95],[3.5,7],[2.05,7.25],[2,6.9],[.45,6.95],[2,6.95],[3.6,6.9]],[Pt,mt]=lt[y]||[.45,6.95];l(Pt,mt,.14,.16,0,.03,g),l(Pt,mt,.012,.012,.03,1.5,g);let Ft=new St(new qe(.16,.22,.28,24,1,!0),a(n.shade,.8));Ft.material.side=Xe,Ft.position.set(Pt,1.6,mt),s.add(Ft);let Ot=new ee({color:n.textile,roughness:1,side:Xe}),Gt=(b,I,O)=>{let B=t.height-.12,st=new on(O,B,30,1),G=st.attributes.position,K=Math.max(3,Math.round(O/.085));for(let ft=0;ft<G.count;ft++){let dt=G.getX(ft)/O+.5;G.setZ(ft,Math.sin(dt*Math.PI*2*K)*.03+Math.sin(dt*9.4+b)*.012)}st.computeVertexNormals();let at=new St(st,Ot);at.position.set(b,.02+B/2,I+.05),at.castShadow=!0,at.receiveShadow=!0,at.userData.wallLike=!0,at.userData.y1=.02,at.userData.h=B,s.add(at)},re=(b,I)=>{o(b,u-.225,I,u-.205,t.height-.1,t.height-.08,g).userData.wallLike=!0};Gt(.85,u-.26,.42),Gt(3.15,u-.26,.42),re(.55,3.45),Gt(4.5,u-.26,.34),Gt(6.8,u-.26,.34),re(4.28,7.05),Gt(7.6,u-.26,.34),Gt(9.9,u-.26,.42),re(7.4,10.18),o(A,.001,D,.012,.9,1.45,a(n.id==="loft"?3816512:n.id==="lviv"?15328470:15987180,.18));let ne=o(3.22,.14,3.68,.46,.905,.925,a(9071176,.7));ne.rotation.y=.12,l(1.55,.3,.1,.12,.9,1.08,a(n.id==="loft"?2829616:14209734,.35,.4)),c(1.55,1.1,.3,.04,g),l(2.2,.3,.16,.1,.9,.99,a(n.counter,.5));for(let[b,I]of[[2.13,.26],[2.27,.31],[2.2,.37]])c(b,1,I,.05,a(14257980,.6));let _e=b=>"#"+b.toString(16).padStart(6,"0"),C=(b,I,O,B,st,G,K)=>{if(!i.canvasTex)return;let at=i.canvasTex(256,Math.round(256*st/B),(Rt,yt,N)=>{let ht=K,Z=()=>(ht=ht*16807%2147483647)/2147483647,et=[n.cushion,n.sofa,n.wood,n.accent.bedroom,n.throw].map(_e);Rt.fillStyle=_e(n.id==="loft"?14210768:16052454),Rt.fillRect(0,0,yt,N);for(let _t=0;_t<5;_t++){Rt.globalAlpha=.82,Rt.fillStyle=et[(_t+K)%et.length],Rt.beginPath();let Mt=yt*(.18+Z()*.64),Xt=N*(.3+Z()*.45),ve=N*(.16+Z()*.22);_t%2?Rt.arc(Mt,Xt,ve,Math.PI,Math.PI*2):Rt.ellipse(Mt,Xt,ve*1.2,ve*.75,Z()*3,0,7),Rt.fill()}Rt.globalAlpha=1,Rt.strokeStyle="#26282b",Rt.lineWidth=2,Rt.beginPath(),Rt.moveTo(yt*.08,N*.78),Rt.bezierCurveTo(yt*.35,N*.5,yt*.6,N*.95,yt*.93,N*.62),Rt.stroke(),Rt.fillStyle=_e(n.cushion),Rt.beginPath(),Rt.arc(yt*.78,N*.24,N*.07,0,7),Rt.fill()},1,1),ft=new ee({map:at,roughness:.85});ft.userData.own=!0;let dt=new St(new on(B,st),ft);dt.position.set(b+G*.024,I,O),dt.rotation.y=G*Math.PI/2,dt.userData.hideLow=!0,s.add(dt);let Wt=o(Math.min(b,b+G*.022),O-B/2-.025,Math.max(b,b+G*.022),O+B/2+.025,I-st/2-.025,I+st/2+.025,n.classic?a(n.metal,.35,.8):n.id==="loft"?g:f);Wt.userData.hideLow=!0,Wt.castShadow=!1};C(.013,1.62,5.35,1.35,.85,1,5),C(4.192,1.6,5.2,.7,.95,1,9),C(h-.013,1.9,5.6,1.1,.6,-1,13),o(4.19,4.2,5.05,6.2,_,_+.36,p,!0),o(4.19,4.2,4.4,6.2,_+.36,_+.8,p),o(4.42,4.35,4.55,4.85,_+.36,_+.75,m),o(4.42,5.55,4.55,6.05,_+.36,_+.75,m),o(6.45,5.5,7.16,7,.72,.75,f,!0);for(let[b,I]of[[6.48,5.53],[7.13,5.53],[6.48,6.97],[7.13,6.97]])o(b-.02,I-.02,b+.02,I+.02,0,.72,g);o(7.1,5.95,7.14,6.55,.98,1.36,a(789775,.3)),o(7,6.2,7.08,6.3,.75,.98,g),o(6,6,6.4,6.4,.45,.5,a(n.cushion,.8)),o(5.97,6,6,6.4,.5,.95,a(n.cushion,.8)),l(6.2,6.2,.02,.02,0,.45,g),o(4.19,3.15,4.55,3.95,0,2.1,f,!0);let zt=(()=>{let b=7;return()=>(b=b*16807%2147483647)/2147483647})(),At=[9190196,3030876,13214026,6126956,15195336,3815994];for(let b=0;b<5;b++){let I=.05+b*.41;o(4.2,3.17,4.55,3.93,I,I+.02,a(n.wood,.6));let O=3.2;for(;O<3.85;){let B=.03+zt()*.04,st=.22+zt()*.1;o(4.25,O,4.5,O+B,I+.02,I+.02+st,a(At[zt()*6|0],.8)),O+=B+.005}}o(4.6,4,6.3,6.4,.002,.012,a(n.rug2,1));let vt=h-.01,ot=vt-2.05,kt=4.8,pt=6.4;o(ot,kt,vt,pt,n.low?0:.12,.34,a(n.bed,.8),!0),o(ot+.04,kt+.04,vt-.05,pt-.04,.34,.56,S),o(ot+.02,kt+.02,vt-.55,pt-.02,.56,.6,a(n.duvet,.95)),o(ot+.02,kt+.02,ot+.5,pt-.02,.6,.63,a(n.throw,.95)),o(vt-.5,kt+.1,vt-.12,kt+.75,.56,.7,S),o(vt-.5,pt-.75,vt-.12,pt-.1,.56,.7,S),o(vt-.1,kt-.1,vt,pt+.1,0,n.classic?1.35:1.1,a(n.classic?n.sofa:n.bed,.9));for(let b of[kt-.5,pt+.05])o(vt-.45,b,vt-.02,b+.45,n.low?0:.12,.5,f,!0),l(vt-.22,b+.22,.07,.09,.5,.75,a(n.shade,.6)),c(vt-.22,.8,b+.22,.03,new Le({color:n.lamp}));o(7.8,4.3,9.6,7,.002,.012,a(n.rug,1)),o(8.52,2.96,h-.01,3.56,0,2.25,a(n.id==="scandi"?16052972:n.id==="loft"?2500651:n.id==="lviv"?16052198:14273461,.6),!0);for(let b of[9.11,9.7])o(b-.003,3.56,b+.003,3.57,.05,2.2,a(3355443,.6));for(let b of[9,9.22,9.59,9.81])o(b-.008,3.57,b+.008,3.6,.95,1.35,a(12172996,.25,.9));if(t.closet){let b=t.closet,I=a(n.id==="loft"?2500651:n.id==="lviv"?16052198:n.upper,.55),O=a(12172996,.25,.9),B=[n.sofa,n.textile,n.throw,n.cushion,n.duvet,3028032,14275786,8030874].map(yt=>a(yt,.95)),st=3,G=()=>(st=st*16807%2147483647)/2147483647,K=b.x1+.02,at=b.x2-.38,ft=.56;for(let yt of[K,(K+at)/2-.25,(K+at)/2+.25,at-.02])o(yt-.01,.01,yt+.01,ft,0,2.3,I,!0);o(K,.01,at,ft,2.28,2.3,I),o(K,.01,at,ft,0,.06,I);for(let[yt,N]of[[K+.01,(K+at)/2-.26],[(K+at)/2+.26,at-.03]]){o(yt,.01,N,ft,1.9,1.92,I),o(yt,ft/2-.01,N,ft/2+.01,1.78,1.8,O);for(let ht=yt+.05;ht<N-.04;ht+=.045+G()*.03){let Z=.65+G()*.35;o(ht-.012,.07,ht+.012,ft-.05,1.78-Z,1.77,B[G()*B.length|0])}o(yt+.02,.05,N-.02,ft-.05,.12,.14,I);for(let ht=yt+.1;ht<N-.1;ht+=.22)o(ht-.08,.1,ht+.08,.36,.14,.24,B[5])}for(let yt=.4;yt<2.2;yt+=.36)o((K+at)/2-.25,.01,(K+at)/2+.25,ft,yt,yt+.02,I);for(let yt=.42;yt<2.2;yt+=.36)o((K+at)/2-.2,.08,(K+at)/2+.2,ft-.08,yt,yt+.18,B[G()*4|0]);let dt=b.x1+.42,Wt=ft+.02,Rt=b.z2-.02;o(b.x1+.01,Wt,dt,Wt+.02,0,2.3,I,!0),o(b.x1+.01,Rt-.02,dt,Rt,0,2.3,I,!0);for(let yt=.05;yt<2.35;yt+=.45)o(b.x1+.01,Wt,dt,Rt,yt,yt+.02,I,!0);for(let yt=.07;yt<2.2;yt+=.45)for(let N=Wt+.06;N<Rt-.3;N+=.36)G()>.25&&o(b.x1+.05,N,dt-.04,N+.3,yt,yt+.2+G()*.12,a([14272680,15262940,n.cushion,10133670][G()*4|0],.85));o(b.x2-.012,b.door[1]+.1,b.x2-.002,b.z2-.05,.3,2,new ee({color:13621470,roughness:.05,metalness:.9}))}else{o(4.35,.01,5.95,.6,0,2.5,a(n.id==="loft"?2500651:n.upper,.55),!0);for(let b of[4.75,5.15,5.55])o(b-.003,.6,b+.003,.61,.05,2.45,a(3355443,.6))}o(7.78,.02,8.12,.4,0,.45,f,!0);let T=new St(new qe(.35,.35,.02,40),new ee({color:13621470,roughness:.05,metalness:.9}));T.rotation.x=Math.PI/2,T.position.set(7.95,1.25,.012),T.scale.set(.7,1,.7),s.add(T);let M=new St(new zi(.36,.015,8,40),g);M.position.copy(T.position),M.position.z+=.005,M.scale.set(.7,.7,1),s.add(M);let W=a(5208650,.9),tt=a(4155965,.9),it=(b,I,O)=>{l(b,I,.16,.12,0,.32,a(n.id==="loft"?2829616:n.classic?12095818:15327956,.7));for(let B=0;B<7;B++){let st=B*.9,G=.08+B%3*.05;c(b+Math.cos(st)*G,.32+O*(.45+B%4*.15),I+Math.sin(st)*G,.14+B%2*.05,B%2?W:tt)}e.push([b-.2,I-.2,b+.2,I+.2,2])};return it(.4,7.35,1),n.plants>1&&it(9.95,7.3,.8),n.plants>2&&it(4.6,7.05,.7),s}var gb=new te,Wf=new qt,ki=new R;function ru(n){let t=0;for(let a of n)t+=a.geo.index?a.geo.index.count:a.geo.attributes.position.count;let e=new Float32Array(t*3),i=new Float32Array(t*3),s=0;for(let{geo:a,matrix:o}of n){let l=a.attributes.position,c=a.attributes.normal,h=a.index;Wf.getNormalMatrix(o);let u=h?h.count:l.count;for(let d=0;d<u;d++){let f=h?h.getX(d):d;ki.fromBufferAttribute(l,f).applyMatrix4(o),e[s]=ki.x,e[s+1]=ki.y,e[s+2]=ki.z,ki.fromBufferAttribute(c,f).applyMatrix3(Wf).normalize(),i[s]=ki.x,i[s+1]=ki.y,i[s+2]=ki.z,s+=3}}let r=new Fe;return r.setAttribute("position",new Qe(e,3)),r.setAttribute("normal",new Qe(i,3)),r}function mn(n,t){n.updateWorldMatrix(!0,!0);let e=new te().copy(n.matrixWorld).invert(),i=new Map,s=[],r=a=>{for(let o of a.children){let l=o.userData;if(!(!t&&(l.keep||l.wallLike||l.openable||l.hideLow||!o.visible)))if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&!o.material.map&&o.geometry.attributes.normal&&!o.children.length){let c=o.material.uuid+":"+(o.castShadow?1:0)+(o.receiveShadow?1:0)+":"+o.layers.mask+":"+o.renderOrder;i.has(c)||i.set(c,{sample:o,items:[]}),i.get(c).items.push({geo:o.geometry,matrix:new te().multiplyMatrices(e,o.matrixWorld)}),s.push(o)}else!o.isMesh&&!o.isLight&&!o.isLine&&!o.isLineSegments&&!o.isSprite&&r(o)}};r(n);for(let a of s)a.parent.remove(a);for(let{sample:a,items:o}of i.values()){let l=new St(ru(o),a.material);l.castShadow=a.castShadow,l.receiveShadow=a.receiveShadow,l.layers.mask=a.layers.mask,l.renderOrder=a.renderOrder,n.add(l)}return n}var Jy=49.84,Ky=24.03,ii=Math.PI/180;function ou(n,t,e,i){let s=c=>{let h=new Date(Date.UTC(n,c+1,0));return h.getUTCDate()-h.getUTCDay()},r=t*100+e,a=200+s(2),o=900+s(9),l=r>a&&r<o?3:r===a?i>=3?3:2:r===o&&i<4?3:2;return new Date(Date.UTC(n,t,e)+(i-l)*36e5)}function lu(n,t=Jy,e=Ky){let i=n.getTime()/864e5-10957.5,s=(357.529+.98560028*i)*ii,a=(280.459+.98564736*i+1.915*Math.sin(s)+.02*Math.sin(2*s))*ii,o=(23.439-36e-8*i)*ii,l=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),c=Math.asin(Math.sin(o)*Math.sin(a)),u=((18.697374558+24.06570982441908*i)%24*15+e)*ii-l,d=t*ii,f=Math.asin(Math.sin(d)*Math.sin(c)+Math.cos(d)*Math.cos(c)*Math.cos(u));return{az:(Math.atan2(Math.sin(u),Math.cos(u)*Math.sin(d)-Math.tan(c)*Math.cos(d))/ii+180+360)%360,el:f/ii}}function cu(n,t,e){let i=(n-e)*ii,s=Math.cos(t*ii);return new R(-Math.sin(i)*s,Math.sin(t*ii),Math.cos(i)*s)}function cl(n,t,e,i,s){let r=null,a=null,o=null,l=null;for(let c=3;c<=22.5;c+=1/30){let h=lu(ou(n,t,e,c));h.el>0&&(o==null&&(o=c),l=c);let u=(h.az-i+540)%360-180;h.el>0&&Math.abs(u)<85&&h.el>s(u)&&(r==null&&(r=c),a=c)}return{from:r,to:a,rise:o,set:l}}var Un=n=>n==null?"\u2014":`${Math.floor(n)}:${String(Math.round(n%1*60)%60).padStart(2,"0")}`,vr=new De(1,1,1),Ve=class{constructor(t,e=!0){this.mat=t,this.m=[],this.cast=e}add(t,e,i,s,r,a){let o=new te().compose(new R((t+s)/2,(e+r)/2,(i+a)/2),new Wn,new R(Math.abs(s-t)||.001,Math.abs(r-e)||.001,Math.abs(a-i)||.001));this.m.push(o)}mesh(){let t=new ur(vr,this.mat,this.m.length);return this.m.forEach((e,i)=>t.setMatrixAt(i,e)),t.castShadow=this.cast,t.receiveShadow=!0,t}},$f=[],Ee=(n,t=.85,e=0)=>{let i=new ee({color:n,roughness:t,metalness:e});return $f.push(i),i},au=new Map,jy=n=>(au.has(n)||au.set(n,Ee(n,.92)),au.get(n));function qf(n){for(let t of $f)t.userData.keepEmissive||t.emissive.copy(t.color).multiplyScalar(n)}function Xf(n,t,e){let{x0:i,x1:s,fz:r,dir:a,y0:o,floors:l,fh:c,seed:h}=e,u=13,d=h,f=()=>(d=d*16807%2147483647)/2147483647,g=[15986922,14468774,11186392,15986922,15195596],x=o+.45+l*c,m=i,p=h%3;for(;m<s-.5;){let S=Math.min(s-m,9+f()*7),_=g[p++%g.length],v=(p%2?0:.18)*a,D=r+v,A=D-a*u,P=new St(vr,jy(_)),U=x-(e.drop||0);P.scale.set(S,U-o,u),P.position.set(m+S/2,(U+o)/2,(D+A)/2),P.castShadow=!0,P.receiveShadow=!0,n.add(P),e.drop?t.slab.add(m,U,Math.min(D,A),m+S,U+.05,Math.max(D,A)):t.parapet.add(m,x,Math.min(D,A),m+S,x+.12,Math.max(D,A)),t.plinth.add(m,o,D-a*.03,m+S,o+.45,D+a*.02);let w=Math.max(2,Math.round(S/2.9)),y=S/w;for(let L=0;L<w;L++){let F=m+y*(L+.5),H=1.25+L%2*.35,Y=(L+p)%3===0&&S>10;for(let Q=0;Q<l;Q++){let V=o+.45+Q*c,rt=V+.12,X=V+2.45,nt=D+a*.005;if(Q===0&&L===Math.floor(w/2)&&p%3===1){t.glass.add(F-.8,V,nt,F+.8,V+2.4,nt+a*.02),t.frame.add(F-.85,V+2.4,nt,F+.85,V+2.5,nt+a*.06),t.frame.add(F-.02,V,nt,F+.02,V+2.4,nt+a*.06),t.slab.add(F-1.2,V+2.7,nt,F+1.2,V+2.82,nt+a*1.2),t.lamp.add(F-.05,V+2.62,nt+a*.6,F+.05,V+2.68,nt+a*.7);continue}if(t.glass.add(F-H/2,rt,nt,F+H/2,X,nt+a*.01),t.frame.add(F-H/2-.06,rt,nt,F-H/2,X,nt+a*.07),t.frame.add(F+H/2,rt,nt,F+H/2+.06,X,nt+a*.07),t.frame.add(F-H/2-.06,X,nt,F+H/2+.06,X+.06,nt+a*.07),t.frame.add(F-H/2-.06,rt-.05,nt,F+H/2+.06,rt,nt+a*.09),t.frame.add(F-.03+H*.1,rt,nt,F+.03+H*.1,X,nt+a*.06),t.frame.add(F-H/2,rt+.95,nt,F+H/2,rt+1,nt+a*.06),f()<.25&&t.curtain.add(F-H/2+.05,rt+.1,nt-a*.05,F-H/2+.35,X-.05,nt-a*.04),Q>0&&Y){let ct=H+.5,It=1.05,Ht=D,jt=D+a*It;t.slab.add(F-ct/2,V-.05,Ht,F+ct/2,V+.13,jt),t.bar.add(F-ct/2,V+1.05,jt-a*.02,F+ct/2,V+1.09,jt),t.bar.add(F-ct/2,V+1.05,Ht,F-ct/2+.04,V+1.09,jt),t.bar.add(F+ct/2-.04,V+1.05,Ht,F+ct/2,V+1.09,jt);for(let J=-ct/2+.05;J<=ct/2-.04;J+=.11)t.bar.add(F+J-.01,V+.13,jt-a*.02,F+J+.01,V+1.05,jt-a*0);for(let J=.12;J<It-.05;J+=.11)t.bar.add(F-ct/2,V+.13,D+a*J,F-ct/2+.02,V+1.05,D+a*(J+.02)),t.bar.add(F+ct/2-.02,V+.13,D+a*J,F+ct/2,V+1.05,D+a*(J+.02))}else if(Q>0&&f()<.18){let ct=F+H/2+.25;t.ac.add(ct,V+.4,D,ct+.75,V+.95,D+a*.3)}}}m+=S}return x}function Yf(n,t){let e=new oe,i=n.width,s=n.depth,r=t.below,a=t.gap,o=t.floors,l=3,c=-r,h=s+.3,u=h+a,d=i/2-38,f=i/2+38,g=()=>({glass:new Ve((()=>{let C=Ee(3885658,.15,.45);return C.emissive.set(1911352),C.userData.keepEmissive=!0,C})(),!1),frame:new Ve(Ee(3159098,.5,.3)),slab:new Ve(Ee(10329499,.9)),bar:new Ve(Ee(1842721,.5,.5)),ac:new Ve(Ee(15856111,.6)),parapet:new Ve(Ee(9409174,.8)),plinth:new Ve(Ee(7303797,.9)),curtain:new Ve(Ee(15327956,1),!1),lamp:new Ve(new Le({color:16773584}),!1),curb:new Ve(Ee(12433840,.9),!1),fence:new Ve(Ee(1842721,.5,.5)),hedge:new Ve(Ee(4155957,1)),bench:new Ve(Ee(13081186,.7)),benchF:new Ve(Ee(2829875,.5,.5)),pole:new Ve(Ee(2829875,.5,.5)),line:new Ve(Ee(15658730,.8),!1)}),x=g(),m=g();m.glass=x.glass,m.glass=new Ve(x.glass.mat,!1);let p=new oe;e.add(p),Xf(e,x,{x0:d+8,x1:f-8,fz:h,dir:1,y0:c,floors:2,fh:l,seed:11,drop:.08});let _=Xf(p,m,{x0:d,x1:f,fz:u,dir:-1,y0:c,floors:o,fh:l,seed:7}),v=Ee(7309909,1),D=Ee(11052187,.95),A=Ee(4079942,.95),P=(C,zt,At,vt,ot,kt=0)=>{let pt=new St(new on(At-C,Math.abs(vt-zt)),ot);return pt.rotation.x=-Math.PI/2,pt.position.set((C+At)/2,c+kt,(zt+vt)/2),pt.receiveShadow=!0,e.add(pt),pt};P(i/2-90,h-30,i/2+90,u+40,v,-.01);let U=a/18,w=h+3*U,y=w+2*U,L=u-7*U,F=L+2*U;P(d-10,w,f+10,y,D,.02),P(d-10,L,f+10,F,D,.02),P(d-10,y,f+10,L,A,.015);for(let C=d-10;C<f+10;C+=6)x.line.add(C,c+.02,(y+L)/2-.06,C+3,c+.025,(y+L)/2+.06);x.curb.add(d-10,c,y-.08,f+10,c+.15,y+.04),x.curb.add(d-10,c,L-.04,f+10,c+.15,L+.08);for(let[C,zt]of[[w-.15,w-.75],[F+.15,F+.75]]){x.fence.add(d,c+.95,C-.02,f,c+1,C+.02),x.fence.add(d,c+.1,C-.015,f,c+.14,C+.015);for(let At=d;At<f;At+=.14)x.fence.add(At-.008,c,C-.008,At+.008,c+1,C+.008);x.hedge.add(d,c,Math.min(zt,C)-.3,f,c+.85,Math.min(zt,C)+.3+Math.abs(zt-C)-.6+.35)}for(let C=d+4;C<f;C+=14){x.pole.add(C-.05,c,F-.4,C+.05,c+4.2,F-.3),x.pole.add(C-.25,c+4.15,F-.45,C+.25,c+4.3,F-.25),x.lamp.add(C-.2,c+4.1,F-.42,C+.2,c+4.15,F-.28);let zt=C+6,At=F-1;for(let vt=0;vt<4;vt++)x.bench.add(zt-.9,c+.45+(vt<3?0:.2),At-.25+vt*.13*(vt<3?1:.6),zt+.9,c+.48+(vt<3?0:.35),At-.15+vt*.13*(vt<3?1:.6));x.benchF.add(zt-.85,c,At-.3,zt-.8,c+.9,At+.2),x.benchF.add(zt+.8,c,At-.3,zt+.85,c+.9,At+.2)}let H=[9051940,14277339,2832981,4540492,10134443],Y=5,Q=()=>(Y=Y*16807%2147483647)/2147483647,V=Ee(1710618,.8),rt=new qe(.33,.33,.24,14);for(let C=0;C<6;C++){let zt=d+6+C*11+Q()*4,At=C%2?L-1.2:y+1.2,vt=Ee(H[C%H.length],.35,.5),ot=new oe,kt=new St(vr,vt);kt.scale.set(4.3,.7,1.8),kt.position.y=.55,ot.add(kt);let pt=new St(vr,vt);pt.scale.set(2.3,.55,1.6),pt.position.set(-.2,1.15,0),ot.add(pt);let T=new St(vr,x.glass.mat);T.scale.set(2.2,.45,1.62),T.position.set(-.2,1.15,0),ot.add(T);for(let[M,W]of[[-1.35,-.85],[1.35,-.85],[-1.35,.85],[1.35,.85]]){let tt=new St(rt,V);tt.rotation.x=Math.PI/2,tt.position.set(M,.33,W),ot.add(tt)}ot.position.set(zt,c,At),ot.traverse(M=>{M.isMesh&&(M.castShadow=!0)}),e.add(ot)}let X=[5208650,6130256,6983486].map(C=>Ee(C,.9)),nt=Ee(5981750,1),ct=Ee(3103290,.95),It=[],Ht=new oe,jt=new qe(.02,.05,1.3,5),J=new Jo(1,1);Ht.userData.keep=!0,e.add(Ht);let lt=X.map(C=>{let zt=new St(new Fe,C);return zt.castShadow=!0,zt.userData.keep=!0,zt.frustumCulled=!1,e.add(zt),zt}),Pt=-1,mt=C=>{C!==Pt&&(Pt=C,lt.forEach((zt,At)=>{let vt=It.filter(ot=>ot.mi===At).map(ot=>({geo:J,matrix:new te().compose(new R(ot.c[0]+ot.o[0]*C,ot.c[1]+ot.o[1]*C,ot.c[2]+ot.o[2]*C),new Wn,new R(ot.r*C,ot.r*C,ot.r*C))}));zt.geometry.dispose(),zt.geometry=ru(vt)}))},Ft=3,Ot=()=>(Ft=Ft*16807%2147483647)/2147483647,Gt=(C,zt,At)=>{let vt=new St(new qe(.08,.14,At,7),nt);vt.position.set(C,c+At/2,zt),vt.castShadow=!0,e.add(vt);for(let ot=0;ot<5;ot++){let kt=ot*1.3+Ot(),pt=ot?.55:0,T=.7+Ot()*.4;It.push({c:[C,c+At,zt],o:[Math.cos(kt)*pt,.4+(ot?Ot()*.6:.9),Math.sin(kt)*pt],r:T,mi:ot%3})}for(let ot=0;ot<5;ot++){let kt=new St(jt,nt),pt=ot*1.25+Ot();kt.position.set(C+Math.cos(pt)*.35,c+At+.3,zt+Math.sin(pt)*.35),kt.rotation.set(Math.sin(pt)*.6,0,-Math.cos(pt)*.6),Ht.add(kt)}};for(let C=d+2;C<f;C+=8+Ot()*3)Gt(C,w+.6,2.6+Ot()*1.2),Gt(C+4,F-.6-.9,2.8+Ot()*1.4);for(let C of[i/2-12,i/2+17]){let zt=new St(new fr(.9,3.2,10),ct);zt.position.set(C,c+1.9,u+2),zt.castShadow=!0,e.add(zt);let At=new St(new qe(.1,.12,.6,6),nt);At.position.set(C,c+.3,u+2),e.add(At)}let re=new St(vr,Ee(16054266,.9));re.scale.set(f-d,.1,12.6),re.position.set((d+f)/2,_+.13,u+6.5),re.userData.keep=!0,p.add(re);for(let C of Object.values(x))C.m.length&&e.add(C.mesh());for(let C of Object.values(m))C.m.length&&p.add(C.mesh());p.userData.keep=!0,mn(p),mn(Ht),mn(e),p.traverse(C=>C.layers.set(1));let ne=[[15331058,null,0,1],[14936298,null,0,1],[9083482,null,0,0],[9286490,[11917706,15910614,10275941],.8,0],[8366421,[8172354,9159498,6987582],1,0],[7314e3,[5208650,6130256,6983486],1,0],[7309909,[4879172,5603144,6588988],1,0],[8030802,[5208650,6983486,8359738],1,0],[8358485,[9411130,14262842,6983486],1,0],[9077845,[14715438,13194798,15119162],.95,0],[8223322,[10511662,9067054,11565626],.55,0],[14673384,null,0,1]];function _e(C){let[zt,At,vt,ot]=ne[C];v.color.set(zt),D.color.set(ot?14278113:11052187),lt.forEach(kt=>{kt.visible=!!At}),At&&mt(vt),At&&X.forEach((kt,pt)=>kt.color.set(At[pt])),Ht.visible=!At||vt<.7,re.visible=!!ot}return{group:e,top:_,setSeason:_e}}var j=n=>document.getElementById(n),Jt=new URLSearchParams(location.search),Zf=window.Kvartyra||null,Bt={get(n,t){try{let e=localStorage.getItem("kv."+n);return e==null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem("kv."+n,JSON.stringify(t))}catch{}}},we=ms.height,qi=Jt.get("layout")||Bt.get("layout","plan");qi==="closet"&&kf(ms);var Ne=new Oo({antialias:!0,powerPreference:"high-performance"}),Pu=window.devicePixelRatio||1,vl=Math.min(Pu,1.5),Yi=Jt.get("q")||Bt.get("q","auto"),Es=Yi==="lite"||Yi==="auto"&&Bt.get("autoLite",!1),mp=()=>Math.min(Pu,Es?1.5:2,Math.sqrt(52e5/Math.max(1,innerWidth*innerHeight))),Mn=Yi==="high"?vl:Math.max(.6,Math.min(vl,Bt.get("movePR",Math.min(Pu,1.25)))),hu=vl,yl=mp();Ne.setPixelRatio(yl);Ne.shadowMap.enabled=!0;Ne.shadowMap.autoUpdate=!1;var vs=3,ml=!0,pu=0;function gn(n){vs=Math.max(vs,2),pu=performance.now(),n&&(ml=!0)}Ne.shadowMap.type=Xh;Ne.toneMapping=$h;Ne.toneMappingExposure=1.12;document.body.prepend(Ne.domElement);var Ue=new oa,se=new je(50,1,.05,200),gl=new tl(15855854,11050640,1.2);Ue.add(gl);var Je=new ga(16773596,2.4);Je.castShadow=!0;Je.shadow.mapSize.set(2048,2048);Je.shadow.radius=4;Object.assign(Je.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:100});Je.shadow.bias=-6e-4;Je.shadow.normalBias=.02;Je.shadow.camera.layers.enable(1);Ue.add(Je,Je.target);var Zi=ms.width/2,La=ms.depth/2;Je.target.position.set(Zi,0,La);var Aa=new ga(15921386,0);Aa.position.set(Zi,2.2,ms.depth+4);Aa.target.position.set(Zi,.2,0);Ue.add(Aa,Aa.target);function Ur(n,t,e,i,s){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let a=new dr(r);return a.wrapS=a.wrapT=sr,a.repeat.set(i,s),a.colorSpace=We,a.anisotropy=4,a}function Sl(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function xl(n,t){return Ur(1024,1024,(e,i,s)=>{let r=Sl(t),a=128;for(let o=0;o<s;o+=a){let l=-r()*600;for(;l<i;){let c=520+r()*420,h=(r()-.5)*11,u=n[0]+(r()-.5)*5,d=n[1]+(r()-.5)*6;e.save(),e.beginPath(),e.rect(l,o,c,a),e.clip(),e.fillStyle=`hsl(${u},${d}%,${n[2]+h}%)`,e.fillRect(l,o,c,a);for(let g=0;g<26;g++){let x=o+r()*a,m=r()>.35;e.globalAlpha=.03+r()*.07,e.strokeStyle=m?"#3a2412":"#fff3dc",e.lineWidth=.6+r()*1.6,e.beginPath(),e.moveTo(l,x),e.bezierCurveTo(l+c*.3,x+(r()-.5)*10,l+c*.7,x+(r()-.5)*10,l+c,x+(r()-.5)*6),e.stroke()}if(r()>.55){let g=l+c*(.25+r()*.5),x=o+a*(.35+r()*.3);e.strokeStyle="#3a2412",e.lineWidth=1.2;for(let m=1;m<6;m++)e.globalAlpha=.05+.012*m,e.beginPath(),e.ellipse(g,x,m*(26+r()*10),m*5.5,0,0,7),e.stroke()}if(r()>.86){let g=l+c*r(),x=o+a*(.2+r()*.6),m=e.createRadialGradient(g,x,0,g,x,9);m.addColorStop(0,"rgba(50,28,12,.55)"),m.addColorStop(1,"rgba(50,28,12,0)"),e.globalAlpha=1,e.fillStyle=m,e.fillRect(g-10,x-10,20,20)}let f=e.createLinearGradient(0,o,0,o+a);f.addColorStop(0,"rgba(0,0,0,.07)"),f.addColorStop(.5,"rgba(255,255,255,.04)"),f.addColorStop(1,"rgba(0,0,0,.09)"),e.globalAlpha=1,e.fillStyle=f,e.fillRect(l,o,c,a),e.restore(),e.fillStyle="rgba(30,18,8,.42)",e.fillRect(l,o,2,a),l+=c}e.fillStyle="rgba(30,18,8,.42)",e.fillRect(0,o,i,2),e.fillStyle="rgba(255,255,255,.07)",e.fillRect(0,o+2,i,1)}},.7,.7)}function mu(n,t,e){return Ur(512,512,(i,s,r)=>{let a=s/e,o=Sl(7);for(let l=0;l<e;l++)for(let c=0;c<e;c++){i.fillStyle=(l+c)%2?n:t,i.fillRect(l*a,c*a,a,a),i.globalAlpha=.03+o()*.05,i.fillStyle=o()>.5?"#fff":"#000",i.fillRect(l*a,c*a,a,a),i.globalAlpha=1;for(let h=0;h<3;h++){let u=i.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,o()>.5?"rgba(255,255,255,.07)":"rgba(0,0,0,.05)"),u.addColorStop(1,"rgba(0,0,0,0)"),i.save(),i.beginPath(),i.rect(l*a,c*a,a,a),i.clip(),i.translate(l*a+o()*a,c*a+o()*a),i.scale(a*.6,a*.35),i.fillStyle=u,i.fillRect(-1,-1,2,2),i.restore()}}i.strokeStyle="rgba(70,70,68,.35)",i.lineWidth=3;for(let l=0;l<=e;l++)i.beginPath(),i.moveTo(l*a,0),i.lineTo(l*a,r),i.moveTo(0,l*a),i.lineTo(s,l*a),i.stroke();i.strokeStyle="rgba(255,255,255,.25)",i.lineWidth=1;for(let l=0;l<=e;l++)i.beginPath(),i.moveTo(l*a+2.5,0),i.lineTo(l*a+2.5,r),i.moveTo(0,l*a+2.5),i.lineTo(s,l*a+2.5),i.stroke()},1.6,1.6)}function Qy(){return Ur(512,512,(n,t,e)=>{let i=Sl(5);n.fillStyle="#a3a29d",n.fillRect(0,0,t,e);for(let s=0;s<9e3;s++){let r=140+i()*50|0;n.fillStyle=`rgba(${r},${r},${r-3},${.04+i()*.06})`;let a=1+i()*7;n.fillRect(i()*t,i()*e,a,a)}for(let s=0;s<40;s++){let r=120+i()*70|0,a=n.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,`rgba(${r},${r},${r},.10)`),a.addColorStop(1,"rgba(0,0,0,0)"),n.save(),n.translate(i()*t,i()*e),n.scale(40+i()*90,40+i()*90),n.fillStyle=a,n.fillRect(-1,-1,2,2),n.restore()}},.4,.4)}var Ra={concrete:Qy,oak:()=>xl([32,45,58],11),light:()=>xl([36,40,70],23),walnut:()=>xl([26,38,44],37),tile:()=>mu("#d9dde0","#cfd4d8",4),stone:()=>mu("#bfb6aa","#b5ab9e",3)};Object.assign(Ra,Vf(Ur,xl,mu,Sl));var Jf={},Iu=n=>Jf[n]||(Jf[n]=(Ra[n]||Ra.oak)()),Et={wall:new ee({color:16316404,roughness:.92}),wallTop:new ee({color:3882826,roughness:.8}),ext:new ee({color:15130064,roughness:.95}),glass:new ee({color:13625077,transparent:!0,opacity:.2,roughness:.03,metalness:0,depthWrite:!1,envMapIntensity:2.2}),base:new ee({color:15987438,roughness:.55}),frame:new ee({color:16448250,roughness:.5}),door:new ee({color:9071180,roughness:.6}),entry:new ee({color:4869976,roughness:.5,metalness:.3}),white:new ee({color:16777215,roughness:.25}),counter:new ee({color:14209736,roughness:.4}),cabinet:new ee({color:7305836,roughness:.6}),steel:new ee({color:10133670,roughness:.3,metalness:.7}),ground:new ee({color:6253397,roughness:1})},dn=new oe;Ue.add(dn);var Sn=new oe;dn.add(Sn);var Pe=[],Lu=[];function Zt(n,t,e,i,s,r,a,o,l={}){let c=e-n,h=i-t,u=r-s,d=l.round||o&&o.userData.round?ll(c,u,h,!1):0,f=new St(d>0?ol(c,u,h,d):new De(c,u,h),a);return f.position.set((n+e)/2,(s+r)/2,(t+i)/2),f.castShadow=l.cast!==!1,f.receiveShadow=!0,(o||Sn).add(f),f}function tM(n,t,e,i,s,r,a){r=(r||[]).slice().sort((h,u)=>h.a-u.a);let o=(h,u,d,f,g)=>n==="x"?Zt(h,t,u,e,d,f,g):Zt(t,h,e,u,d,f,g),l=(h,u,d)=>{let f=n==="x"?[h,t,u,e]:[t,h,e,u];Pe.push(f),d&&Lu.push(f)},c=i;for(let h of r){h.a>c&&(o(c,h.a,0,we,a),l(c,h.a,!0));let u=h.type==="win"||h.type==="balcony"||h.type==="fixed"?wt.winTop:2.1,d=wt.winSill;if(o(h.a,h.b,u,we,a),h.type==="fixed"){o(h.a,h.b,0,d,a),l(h.a,h.b);let f=(t+e)/2,g=d+.95;Zt(h.a,f-.01,h.b,f+.01,d,u,Et.glass).castShadow=!1,Zt(h.a,t-.02,h.b,e+.02,d-.03,d,Et.frame),Zt(h.a,f-.04,h.b,f+.04,g-.03,g+.03,Et.frame),Zt(h.a,f-.04,h.b,f+.04,u-.04,u,Et.frame),Zt(h.b-.05,f-.04,h.b,f+.04,d,u,Et.frame)}if(h.type==="win"){o(h.a,h.b,0,d,a),l(h.a,h.b);let f=(t+e)/2,g=h.b-(h.b-h.a)*.6,x=d+.95;if(n==="x"){Zt(g,f-.01,h.b,f+.01,d,u,Et.glass).castShadow=!1,Zt(h.a,f-.01,g,f+.01,d,x,Et.glass).castShadow=!1;let m=g-h.a-.05,p=u-x-.03,S=new oe;S.position.set(h.a+.02,x+.03,t+.03);let _=new St(new De(m,p-.06,.02),Et.glass);_.position.set(m/2,p/2,0);let v=new oe;for(let[A,P,U,w]of[[m,.05,m/2,.025],[m,.05,m/2,p-.025],[.05,p,.025,p/2],[.05,p,m-.025,p/2]]){let y=new St(new De(A,P,.06),Et.frame);y.position.set(U,w,0),y.castShadow=!0,v.add(y)}let D=new St(new De(.14,.03,.05),Et.steel);D.position.set(m/2,p-.12,-.05),S.add(_,v,D),Sn.add(S),S.traverse(A=>{A.userData.openable=S}),Ji.push({g:S,kind:"win",axis:"x",a0:0,a1:-.14,open:!1,cur:0}),Zt(h.a,t-.02,h.b,e+.02,d-.03,d,Et.frame),Zt(g-.035,f-.04,g+.035,f+.04,d,u,Et.frame),Zt(h.a,f-.04,h.b,f+.04,x-.03,x+.03,Et.frame),Zt(h.a,f-.04,h.b,f+.04,u-.04,u,Et.frame)}else Zt(f-.01,h.a,f+.01,h.b,d,u,Et.glass).castShadow=!1;n!=="x"&&Zt(t-.02,h.a,e+.02,h.b,d-.03,d,Et.frame)}c=h.b}s>c&&(o(c,s,0,we,a),l(c,s,!0))}var Ji=[];function eM(n,t,e,i,s,r,a){let o=new oe,l;if(a){l=new oe;let h=wt.winTop-.03;for(let[d,f,g,x]of[[e,.08,e/2,.04],[e,.08,e/2,h-.04],[.08,h,.04,h/2],[.08,h,e-.04,h/2],[e,.06,e/2,wt.winSill+.95]]){let m=new St(new De(d,f,.06),Et.frame);m.position.set(g,x,0),m.castShadow=!0,l.add(m)}let u=new St(new De(e-.12,h-.12,.02),Et.glass);u.position.set(e/2,h/2,0),l.add(u)}else l=new St(new De(e,2.05,r||.04),s||Et.door),l.position.set(e/2,1.025,0),l.castShadow=!0,l.receiveShadow=!0;let c=new St(new Rn(.03,10,8),Et.steel);return c.position.set(e-.08,1,.04),o.add(l,c),o.position.set(n,0,t),o.rotation.y=i,Sn.add(o),o}var wt=ms;for(let n of wt.walls)tM(n.axis,n.t1,n.t2,n.from,n.to,n.holes,n.ext?Et.ext:Et.wall);var gp=[];for(let n of wt.doors){let t=n.angle*Math.PI/180,e=Math.round(t/(Math.PI/2))*(Math.PI/2)||0,i=!n.entry,s=eM(n.x,n.z,n.w,i?t:e,n.entry?Et.entry:n.white?Et.frame:Et.door,n.entry?.07:.04,!!n.white);!n.entry&&!n.white&&gp.push(s);let r=n.x+Math.cos(e)*n.w,a=n.z-Math.sin(e)*n.w,o=[Math.min(n.x,r)-.03,Math.min(n.z,a)-.03,Math.max(n.x,r)+.03,Math.max(n.z,a)+.03,3],l={g:s,kind:"door",a0:e,a1:t,open:i,cur:i?1:0,block:o,inner:!n.entry&&!n.white};i||Pe.push(o),s.traverse(c=>{c.userData.openable=s}),Ji.push(l)}function xp(n){if(n.open=!n.open,n.block){let t=Pe.indexOf(n.block);n.open&&t>=0&&Pe.splice(t,1),!n.open&&t<0&&Pe.push(n.block)}}function nM(n){let t=!1;for(let e of Ji){let i=e.open?1:0;if(e.cur===i)continue;t=!0,e.cur+=Math.sign(i-e.cur)*Math.min(Math.abs(i-e.cur),n*1.6);let s=e.cur*e.cur*(3-2*e.cur);e.g.rotation[e.axis||"y"]=e.a0+(e.a1-e.a0)*s}return t}function iM(n,t){On.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Be.setFromCamera(On,se);let e=Ji.filter(r=>r.g.visible&&r.g.parent&&r.g.parent.visible).map(r=>r.g),i=Be.intersectObjects(e,!0)[0];if(!i||Qt==="walk"&&i.distance>5)return!1;let s=Ji.find(r=>r.g===i.object.userData.openable);return!s||s.inner&&qn?!1:(xp(s),!0)}var Cr=[],_p=[];for(let n of wt.rooms){for(let[e,i,s,r]of n.rects){let a=new St(new on(s-e,r-i),Et.wall);_p.push({m:a,room:n.name,as:n.floorAs,w:s-e,h:r-i,key:n.floor}),a.rotation.x=-Math.PI/2,a.position.set((e+s)/2,.001,(i+r)/2),a.receiveShadow=!0,dn.add(a)}let t=n.area||n.rects.reduce((e,[i,s,r,a])=>e+(r-i)*(a-s),0);Cr.push({name:n.name,area:t,pos:new R(n.label[0],.05,n.label[1])})}var Kf=new ee({color:2040358,roughness:.5,metalness:.4}),sM=new ee({color:16185076,roughness:.45}),gu=[],Ca=new oe;Ca.userData.round=!0;dn.add(Ca);for(let n of wt.balcony){let[t,e,i,s]=n,r=i-t>s-e,a=(t+i)/2,o=(e+s)/2,l=r?i-t:s-e,c=.02,h=(d,f,g,x,m)=>r?Zt(d,o-m,f,o+m,g,x,Kf,Sn,{cast:!1}):Zt(a-m,d,a+m,f,g,x,Kf,Sn,{cast:!1}),u=r?t:e;h(u,u+l,1,1.05,.025),h(u,u+l,.1,.13,c);for(let d=u+.06;d<u+l-.03;d+=.12)h(d-.009,d+.009,0,1,.009);Pe.push(n)}for(let n of wt.walls)for(let t of n.holes||[]){if(t.type!=="win"&&t.type!=="fixed"||n.axis!=="x"||n.t1<1)continue;let e=t.type==="fixed"?(t.a+t.b)/2+.05:t.b-(t.b-t.a)*.3,i=Math.min(1,t.type==="fixed"?t.b-t.a-.25:(t.b-t.a)*.6-.15);Zt(e-i/2,n.t1-.17,e+i/2,n.t1-.07,.12,.62,sM,Ca);for(let s=e-i/2+.03;s<e+i/2-.02;s+=.05)gu.push([s,n.t1-.175]);Zt(e-.015,n.t1-.12,e+.015,n.t1-.07,0,.12,Et.steel,Ca),Pe.push([e-i/2,n.t1-.17,e+i/2,n.t1-.07])}{let n=new ur(new De(.012,.44,.008),new ee({color:14606046,roughness:.5}),gu.length),t=new te;gu.forEach(([e,i],s)=>{t.makeTranslation(e,.37,i),n.setMatrixAt(s,t)}),dn.add(n)}var Pr=new oe;Sn.add(Pr);for(let n of wt.walls)if(!n.ext){for(let t of n.holes||[])if(t.type==="door")for(let[e,i]of[[n.t1-.014,n.t1],[n.t2,n.t2+.014]]){let s=(r,a,o,l)=>n.axis==="x"?Zt(r,e,a,i,o,l,Et.frame,Pr,{round:!0}):Zt(e,r,i,a,o,l,Et.frame,Pr,{round:!0});s(t.a-.07,t.a,0,2.17),s(t.b,t.b+.07,0,2.17),s(t.a-.07,t.b+.07,2.1,2.17)}}var Me=new oe;Me.userData.round=!0;dn.add(Me);for(let n of wt.fixtures){let[t,e,i,s]=n.r;if(n.type==="kitchen"){Zt(t,e,i,s,0,.86,Et.cabinet,Me),Zt(t-.02,e,i+.02,s+.02,.86,.9,Et.counter,Me);let r=e+(s-e)*.7,a=e+(s-e)*.25;Zt((t+i)/2-.2,r-.2,(t+i)/2+.2,r+.2,.9,.91,Et.steel,Me,{cast:!1}),Zt((t+i)/2-.25,a-.25,(t+i)/2+.25,a+.25,.9,.905,new ee({color:1382170,roughness:.2}),Me,{cast:!1}),Pe.push([t,e,i,s,1])}else if(n.type==="counter")Zt(t,e,i,s,.1,.86,Et.cabinet,Me),Zt(t,e+.04,i,s-.04,0,.1,Et.wallTop,Me,{cast:!1}),Zt(t,e,i,s+.02,.86,.9,Et.counter,Me),n.sink&&Zt(n.sink[0],e+.08,n.sink[1],s-.1,.9,.905,Et.steel,Me,{cast:!1}),n.hob&&Zt(n.hob[0],e+.06,n.hob[1],s-.06,.9,.906,new ee({color:1382170,roughness:.2}),Me,{cast:!1}),Pe.push([t,e,i,s,1]);else if(n.type==="tall"||n.type==="fridge")Zt(t,e,i,s,0,2.25,Et.cabinet,Me),Pe.push([t,e,i,s,1]);else if(n.type==="washer")Zt(t,e,i,s,0,.85,Et.white,Me),Pe.push([t,e,i,s,1]);else if(n.type==="vent")Zt(t,e,i,s,0,we,Et.wall),Pe.push([t,e,i,s]),Lu.push([t,e,i,s]);else if(n.type==="bath")Zt(t,e,i,s,0,.56,Et.white,Me),Zt(t+.08,e+.08,i-.08,s-.08,.4,.565,new ee({color:13625071,roughness:.1}),Me,{cast:!1}),Pe.push([t,e,i,s,1]);else if(n.type==="toilet"){let r=(t+i)/2-.05,a=(e+s)/2,o=new St(new Rn(.2,24,16),Et.white);o.scale.set(1.35,.95,.95),o.position.set(r,.32,a),o.castShadow=!0,Me.add(o);let l=new St(new zi(.17,.035,10,28),Et.white);l.rotation.x=Math.PI/2,l.scale.set(1.3,1,1),l.position.set(r,.43,a),Me.add(l);let c=n.back;Zt(c[0],c[1],c[2],c[3],.2,1.15,Et.white,Me),Zt(c[0]-.012,a-.12,c[0],a+.12,.95,1.1,Et.steel,Me),Pe.push([t,e,i,s,1])}else if(n.type==="sink"){Zt(t,e,i,s,.15,.8,Et.cabinet,Me),Zt(t,e,i,s,.8,.86,Et.white,Me);let r=new St(new Rn(.17,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),new ee({color:15331056,roughness:.15,side:Xe}));r.scale.set(1.1,.5,.9),r.position.set((t+i)/2,.865,(e+s)/2),Me.add(r);let a=Math.abs(s-e)<Math.abs(i-t)?s>2?s-.05:e+.05:(e+s)/2,o=new St(new qe(.015,.02,.2,10),Et.steel);o.position.set((t+i)/2,.96,a),Me.add(o),Pe.push([t,e,i,s,1])}else n.type==="panel"&&Zt(t,e,i,s,1.35,1.85,Et.frame,Sn)}var Du=[],xu=new Le({color:9211020}),rM=new ee({color:16053232,roughness:.5}),El=new oe,wl=new oe,Tl=new oe;dn.add(El,wl,Tl);var aM=Ur(128,128,(n,t)=>{let e=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,236,200,1)"),e.addColorStop(.25,"rgba(255,214,160,.45)"),e.addColorStop(1,"rgba(255,200,140,0)"),n.fillStyle=e,n.fillRect(0,0,t,t)},1,1),oM=new la({map:aM,blending:Eo,depthWrite:!1,transparent:!0,opacity:.85,fog:!1});for(let[n,t]of wt.lamps){let e=new nl(16765594,0,6,1.6);e.position.set(n,we-.3,t),dn.add(e);let i=new St(new qe(.19,.2,.012,32),xu);i.position.set(n,we-.062,t);let s=new St(new qe(.2,.2,.055,32,1,!0),rM);s.position.set(n,we-.03,t),El.add(i,s);let r=new St(new Rn(.045,12,8),xu);r.position.set(n,we-.3,t);let a=new St(new qe(.004,.004,.26,5),Et.entry);a.position.set(n,we-.13,t),wl.add(r,a);let o=new ko(oM);o.scale.setScalar(1.1),o.position.set(n,we-.16,t),Tl.add(o),Du.push({l:e})}mn(El);mn(wl);var Uu={socket:{h:.3,c:16777215,name:"\u0420\u043E\u0437\u0435\u0442\u043A\u0430",note:"30 \u0441\u043C"},socket2:{h:.3,c:16777215,name:"\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430",note:"30 \u0441\u043C"},kitchen:{h:1,c:15905884,name:"\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E",note:"100 \u0441\u043C"},net:{h:.3,c:6080744,name:"\u0406\u043D\u0442\u0435\u0440\u043D\u0435\u0442",note:"30 \u0441\u043C"},intercom:{h:1.3,c:10189808,name:"\u0414\u043E\u043C\u043E\u0444\u043E\u043D",note:"130 \u0441\u043C"},hood:{h:2.1,c:15235676,name:"\u0412\u0438\u0442\u044F\u0436\u043A\u0430",note:"210 \u0441\u043C"},boiler:{h:2.1,c:15228042,name:"\u0411\u043E\u0439\u043B\u0435\u0440",note:"210 \u0441\u043C"},ac:{h:2.4,c:6088880,name:"\u041A\u043E\u043D\u0434\u0438\u0446\u0456\u043E\u043D\u0435\u0440",note:"240 \u0441\u043C"},switch:{h:.9,c:13202234,name:"\u0412\u0438\u043C\u0438\u043A\u0430\u0447",note:"90 \u0441\u043C"},switch2:{h:.9,c:13202234,name:"\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0438\u0439 \u0432\u0438\u043C\u0438\u043A\u0430\u0447",note:"90 \u0441\u043C"},km:{h:.3,c:10133670,name:"\u041C\u043E\u043D\u0442\u0430\u0436\u043D\u0430 \u043A\u043E\u0440\u043E\u0431\u043A\u0430",note:"30 \u0441\u043C"},panel:{h:1.6,c:7831434,name:"\u0429\u0438\u0442\u043E\u043A \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u043D\u0438\u0439",note:"160 \u0441\u043C"}},Da=new oe;Da.visible=!1;dn.add(Da);var Ir=!1,Mr=!1,vp={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]},lM=new De(.09,.09,.015),cM=new Rn(.032,12,8),hM=new ee({color:16777215,roughness:.4}),jf={};for(let n of wt.power){let t=Uu[n.k],[e,i]=vp[n.f],s=new St(lM,hM);(n.k==="socket2"||n.k==="kitchen"||n.k==="switch2")&&(s.scale.x=1.9),s.position.set(n.x+e*.008,t.h,n.z+i*.008),e&&(s.rotation.y=Math.PI/2);let a=new St(cM,jf[t.c]||(jf[t.c]=new Le({color:t.c})));a.position.set(n.x+e*.06,t.h,n.z+i*.06),Da.add(s,a)}var yp=[],Mp=null;for(let n of wt.walls)if(n.ext&&n.axis==="x"&&n.t1>1){for(let t of n.holes||[])if(t.type!=="door"){let e=(t.a+t.b)/2,i=new el(15987180,0,5.5,1.15,1,2.1);i.position.set(e,1.5,n.t1-.12),i.target.position.set(e,.4,n.t1-4),dn.add(i,i.target),yp.push({L:i,w:t.b-t.a})}}{let n=new Le({colorWrite:!1,depthWrite:!1}),t=(e,i,s,r,a,o)=>{let l=new St(new De(s-e,o-a,r-i),n);return l.position.set((e+s)/2,(a+o)/2,(i+r)/2),l.castShadow=!0,l.layers.set(2),Ue.add(l),l};Mp=t(-40,-16,wt.width+40,wt.depth+.3,we+.001,we+3.6),t(-40,-16,-.3,wt.depth+.3,0,we+.001),t(wt.width+.3,-16,wt.width+40,wt.depth+.3,0,we+.001),t(-.3,-16,wt.width+.3,-.3,0,we+.001),Je.shadow.camera.layers.enable(2)}var Rs=new St(new on(wt.width+.6,wt.depth+.6),new ee({color:16513783,roughness:1,envMapIntensity:1.7}));Rs.rotation.x=Math.PI/2;Rs.position.set(Zi,we,La);Rs.visible=!1;dn.add(Rs);var Ua=new St(new on(80,80),Et.ground);Ua.rotation.x=-Math.PI/2;Ua.position.set(Zi,-.02,La);Ua.receiveShadow=!0;Ua.visible=!1;Ue.add(Ua);var Al=new oe;dn.add(Al);{let n=(a,o)=>Lu.some(([l,c,h,u])=>a>l&&a<h&&o>c&&o<u),s=(a,o,l,c)=>Zt(Math.min(a,l),Math.min(o,c),Math.max(a,l),Math.max(o,c),0,.07,Et.base,Al,{cast:!1}),r=(a,o,l,c,h)=>{let u=null;for(let d=o;d<=l+.02;d+=.02){let f=d+.01,g=f<l&&(c?n(f,a+h*.04):n(a+h*.04,f));g&&u==null&&(u=d),!g&&u!=null&&(d-u>.06&&(c?s(u,a,Math.min(d,l),a-h*.012):s(a,u,a-h*.012,Math.min(d,l))),u=null)}};for(let a of wt.rooms)if(a.name!=="\u0411\u0430\u043B\u043A\u043E\u043D")for(let[o,l,c,h]of a.rects)r(l,o,c,!0,-1),r(h,o,c,!0,1),r(o,l,h,!1,-1),r(c,l,h,!1,1);for(let a of wt.fixtures)if(a.type==="vent"){let[o,l,c,h]=a.r;s(c,l,c+.012,h+.012),s(o,h,c,h+.012)}}for(let n of Ji)mn(n.g,!0),n.g.traverse(t=>{t.userData.openable=n.g});mn(Al);mn(Ca);mn(Pr);Pr.userData.keep=!0;mn(Me);mn(Da);mn(Sn);var bp={value:0},Nu={value:0},Qf=wt.depth,Sp=`diffuseColor.rgb *= 1.0 - uDepth * 0.42 * clamp((${Qf.toFixed(2)} - vKvZ) / ${Qf.toFixed(2)}, 0.0, 1.0);`,Ae={x0:-.3,z0:-.3,x1:wt.width+.3,z1:wt.depthWithBalcony+.3},Vi=30,Lr=Math.ceil((Ae.x1-Ae.x0)*Vi),Na=Math.ceil((Ae.z1-Ae.z0)*Vi),Ep=new Uint8Array(Lr*Na*4),ws=new hr(Ep,Lr,Na,_n);ws.colorSpace=We;ws.magFilter=ws.minFilter=an;ws.generateMipmaps=!1;ws.needsUpdate=!0;var _u={tex:{value:ws},box:{value:new ue(Ae.x0,Ae.z0,1/(Ae.x1-Ae.x0),1/(Ae.z1-Ae.z0))}},bs=8,Er={a:{value:Array.from({length:bs},()=>new ue)},b:{value:Array.from({length:bs},()=>new ue)},n:{value:0}};function wp(n){n.uniforms.uPaint=_u.tex,n.uniforms.uPaintBox=_u.box,n.uniforms.uAccA=Er.a,n.uniforms.uAccB=Er.b,n.uniforms.uAccN=Er.n,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vKpW;
varying vec3 vKpN;`).replace("#include <project_vertex>",`#include <project_vertex>
vKpW = (modelMatrix * vec4(transformed, 1.0)).xyz;
vKpN = mat3(modelMatrix) * objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vKpW;
varying vec3 vKpN;
uniform sampler2D uPaint;
uniform vec4 uPaintBox;
uniform vec4 uAccA[${bs}];
uniform vec4 uAccB[${bs}];
uniform float uAccN;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec2 kq = (vKpW.xz + normalize(vKpN).xz * 0.06 - uPaintBox.xy) * uPaintBox.zw;
  if (kq.x > 0.0 && kq.x < 1.0 && kq.y > 0.0 && kq.y < 1.0) { vec4 kc = texture2D(uPaint, kq); diffuseColor.rgb = mix(diffuseColor.rgb, kc.rgb, kc.a); }
  vec3 kn = normalize(vKpN);
  for (int i = 0; i < ${bs}; i++) { if (float(i) >= uAccN) break; vec4 A = uAccA[i]; vec4 B = uAccB[i];
    float pc = A.x > 0.5 ? vKpW.x : vKpW.z, al = A.x > 0.5 ? vKpW.z : vKpW.x, nc = A.x > 0.5 ? kn.x : kn.z;
    if (abs(pc - A.y) < 0.025 && nc * B.w > 0.7 && al > A.z - 0.01 && al < A.w + 0.01) diffuseColor.rgb = B.rgb; } }`)}Et.ext.onBeforeCompile=wp;Et.ext.customProgramCacheKey=()=>"kv-ext-paint";var Tp=new Uint8Array(Lr*Na*4),Ki=new hr(Tp,Lr,Na,_n);Ki.colorSpace=We;Ki.magFilter=Ki.minFilter=an;Ki.generateMipmaps=!1;Ki.needsUpdate=!0;Rs.material.customProgramCacheKey=()=>"kv-ceil-paint";Rs.material.onBeforeCompile=n=>{n.uniforms.uCeilP={value:Ki},n.uniforms.uPaintBox=_u.box,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vKcW;`).replace("#include <project_vertex>",`#include <project_vertex>
vKcW = (modelMatrix * vec4(transformed, 1.0)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vKcW;
uniform sampler2D uCeilP;
uniform vec4 uPaintBox;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec2 kq = (vKcW - uPaintBox.xy) * uPaintBox.zw; vec4 kc = texture2D(uCeilP, clamp(kq, 0.0, 1.0)); diffuseColor.rgb = mix(diffuseColor.rgb, kc.rgb, kc.a); }`)};var Si=new St(new on(Ae.x1-Ae.x0,Ae.z1-Ae.z0),new Le({map:Ki,transparent:!0,opacity:.62,depthWrite:!1,side:Xe}));Si.rotation.x=-Math.PI/2;Si.position.set((Ae.x0+Ae.x1)/2,we,(Ae.z0+Ae.z1)/2);Si.visible=!1;Si.renderOrder=5;dn.add(Si);{let n=Si.geometry.attributes.uv;for(let t=0;t<n.count;t++)n.setY(t,1-n.getY(t));n.needsUpdate=!0}function Ap(n){return n.customProgramCacheKey=()=>"kv-wall-ao-paint",n.onBeforeCompile=t=>{t.uniforms.uCeil=bp,t.uniforms.uDepth=Nu,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vKvY;
varying float vKvZ;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 _kvW = modelMatrix * vec4(transformed, 1.0);
vKvY = _kvW.y;
vKvZ = _kvW.z;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vKvY;
varying float vKvZ;
uniform float uCeil;
uniform float uDepth;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= 1.0 - 0.16 * exp(-max(vKvY, 0.0) * 6.0) - uCeil * 0.24 * exp(-max(${we.toFixed(2)} - vKvY, 0.0) * 5.0);
${Sp}`),wp(t)},n}Ap(Et.wall);function Rl(n){return n.onBeforeCompile=t=>{t.uniforms.uDepth=Nu,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vKvZ;`).replace("#include <project_vertex>",`#include <project_vertex>
vKvZ = (modelMatrix * vec4(transformed, 1.0)).z;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vKvZ;
uniform float uDepth;`).replace("#include <color_fragment>",`#include <color_fragment>
${Sp}`)},n}Rl(Et.cabinet);Rl(Et.counter);Rl(Et.white);var br=48,yn={x0:-.3,z0:-.3,x1:wt.width+.3,z1:wt.depth+.3};function Rp(n,t){let e=n.getContext("2d"),i=4e3;e.shadowColor="transparent",e.fillStyle="#fff",e.fillRect(0,0,n.width,n.height);let s=(r,a,o,l,c,h,u)=>{e.shadowColor=`rgba(0,0,0,${h})`,e.shadowBlur=c,e.shadowOffsetX=i,e.fillStyle="#000",e.fillRect((r-u-yn.x0)*br-i,(a-u-yn.z0)*br,(o-r+u*2)*br,(l-a+u*2)*br)};for(let r of Pe)r[4]!==3&&(r[4]?t&&!Ir&&!(r[4]===1&&qn)&&s(r[0],r[1],r[2],r[3],13,.42,.01):s(r[0],r[1],r[2],r[3],24,.5,.03))}function Cp(n,t){let e=document.createElement("canvas");e.width=Math.round((yn.x1-yn.x0)*br),e.height=Math.round((yn.z1-yn.z0)*br);let i=new dr(e);i.colorSpace=We;let s=new St(new on(yn.x1-yn.x0,yn.z1-yn.z0),new Le({map:i,blending:wo,premultipliedAlpha:!0,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,side:t}));return s.rotation.x=-Math.PI/2,s.position.set((yn.x0+yn.x1)/2,n,(yn.z0+yn.z1)/2),s.renderOrder=2,dn.add(s),{c:e,t:i,m:s}}var tp=Cp(.004,ei),Cl=Cp(we-.003,$e);Rp(Cl.c,!1);Cl.t.needsUpdate=!0;Cl.m.visible=!1;function Pp(){Rp(tp.c,!0),tp.t.needsUpdate=!0}var Ma={top:{value:new Vt},hor:{value:new Vt},sunDir:{value:new R(0,1,0)},sunK:{value:0}},Fa=new St(new Rn(150,32,16),new An({uniforms:Ma,side:$e,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform float sunK; varying vec3 vDir;
    void main(){ vec3 d = normalize(vDir); float h = d.y;
      vec3 c = mix(hor, top, pow(clamp(h, 0.0, 1.0), 0.55)); c = mix(c, hor * 0.92, smoothstep(0.0, -0.3, h));
      float s = max(dot(d, sunDir), 0.0);
      c += vec3(1.0, 0.86, 0.66) * sunK * (pow(s, 600.0) * 4.0 + pow(s, 24.0) * 0.28 + pow(s, 4.0) * 0.08);
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));Fa.renderOrder=10;Fa.frustumCulled=!1;Ue.add(Fa);var Ip=!1,vu=null;try{if(!Ne.capabilities.isWebGL2||!(Ne.extensions.has("EXT_color_buffer_float")||Ne.extensions.has("EXT_color_buffer_half_float")))throw new Error("no float targets");let n=new cr(Ne),t=new oa;t.add(new St(new Rn(20,24,12),new An({side:$e,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; void main(){ vec3 d = normalize(vDir);
      vec3 c = mix(vec3(0.5, 0.47, 0.43), vec3(0.78, 0.77, 0.75), smoothstep(-0.5, 0.2, d.y)); c = mix(c, vec3(0.98, 0.97, 0.95), smoothstep(0.35, 0.9, d.y));
      c *= 0.75 + 0.35 * smoothstep(-0.6, 0.8, d.z);
      gl_FragColor = vec4(c, 1.0); }`})));let e=new St(new on(8,3.4),new Le({color:new Vt().setRGB(4.6,4.8,5.1),side:Xe}));e.position.set(0,1.2,9),t.add(e),vu=n.fromScene(t,.03).texture,n.dispose(),Ip=!0}catch{}var xt={orient:Bt.get("orient",150),gap:Bt.get("gap",18),live:!0,y:0,m:0,d:0,h:12};Bt.get("sunV",0)<2&&(xt.orient=150,xt.gap=18,Bt.set("orient",150),Bt.set("gap",18),Bt.set("sunV",2));var ys=null;function Lp(){ys&&(Ue.remove(ys.group),ys.group.traverse(n=>{n.geometry&&n.geometry.dispose()})),ys=Yf(wt,{below:6.45,gap:xt.gap,floors:4}),Ue.add(ys.group),gn(!0)}Lp();function Sa(){let n=new Date,t=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Kyiv",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"});try{let e=Object.fromEntries(t.formatToParts(n).map(i=>[i.type,i.value]));return{y:+e.year,m:+e.month-1,d:+e.day,h:+e.hour+ +e.minute/60}}catch{return{y:n.getFullYear(),m:n.getMonth(),d:n.getDate(),h:n.getHours()+n.getMinutes()/60}}}Object.assign(xt,Sa());if(Jt.get("date")){let[n,t,e]=Jt.get("date").split("-").map(Number);Object.assign(xt,{y:n,m:t-1,d:e,live:!1})}Jt.get("hour")&&(xt.h=+Jt.get("hour"),xt.live=!1);Jt.get("orient")&&(xt.orient=+Jt.get("orient"));var Fu=n=>Math.atan2(ys.top-1.2,xt.gap/Math.max(.2,Math.cos(n*Math.PI/180)))*180/Math.PI,Qt=Jt.get("mode")||Bt.get("mode","doll"),Gi=Bt.get("low",!1),$n=Jt.get("night")?!0:Bt.get("evening",!1),ce={yaw:Bt.get("yaw",-.5),pitch:.95,dist:15,tx:Zi,tz:La+.3},Ct={x:wt.start[0],z:wt.start[1],yaw:wt.start[2],pitch:-.05,bob:0,goal:null};Jt.get("yaw")&&(ce.yaw=+Jt.get("yaw"));Jt.get("wx")&&(Ct.x=+Jt.get("wx"),Ct.z=+Jt.get("wz"),Ct.yaw=+(Jt.get("wyaw")||0));function Ou(){let n=Qt==="walk"?1:Gi?.42:1;Sn.scale.y=n,Rs.visible=Cl.m.visible=Qt==="walk",bp.value=Nu.value=Qt==="walk"?1:0;let t=Qt==="walk"||!Gi;Mp.visible=Qt!=="plan"&&t,Nn&&Nn.traverse(e=>{e.userData.wallLike&&(e.scale.y=n,e.position.y=(e.userData.y1+e.userData.h/2)*n),e.userData.hideLow&&(e.visible=t)}),El.visible=t&&!qn,wl.visible=t&&qn,Tl.visible=t&&Up,gn(!0)}var Dp="paint."+qi,ie=Bt.get(Dp,null);if(Jt.get("paint"))try{ie=JSON.parse(Jt.get("paint"))}catch{ie=null}function Bu(n){return(!n||typeof n!="object")&&(n={}),(!n.walls||typeof n.walls!="object")&&(n.walls={}),(!n.floors||typeof n.floors!="object")&&(n.floors={}),(!n.ceil||typeof n.ceil!="object")&&(n.ceil={}),Array.isArray(n.acc)||(n.acc=[]),n.acc=n.acc.filter(t=>t&&(t.ax==="x"||t.ax==="z")&&[t.c,t.s,t.a,t.b,t.col].every(Number.isFinite)).slice(-bs),{walls:n.walls,floors:n.floors,ceil:n.ceil,acc:n.acc}}ie=Bu(ie);var tn=Jt.get("look")||(Jt.get("raw")==="0"?"base":Jt.get("raw")==="1"?"raw":null)||Bt.get("look",Bt.get("raw",!0)?"raw":"base");_r.some(n=>n.id===tn)||(tn="raw");var Ss=Jt.get("arr")!=null?+Jt.get("arr"):+Bt.get("arr",0);Ss>=0&&Ss<=7||(Ss=0);var uM=[["\u0412\u0437\u0434\u043E\u0432\u0436 \u0441\u0442\u0456\u043D\u0438","\u0434\u0438\u0432\u0430\u043D \u043F\u0456\u0434 \u0441\u0442\u0456\u043D\u043E\u044E, \u0422\u0412 \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438"],["\u0407\u0434\u0430\u043B\u044C\u043D\u044F \u0431\u0456\u043B\u044F \u0432\u0456\u043A\u043D\u0430","\u043E\u0431\u0456\u0434 \u0443 \u0441\u0432\u0456\u0442\u043B\u0456 + \u043A\u0443\u0445\u043D\u044F-\u043E\u0441\u0442\u0440\u0456\u0432 (\u041F)"],["\u041A\u0443\u0442\u043E\u0432\u0438\u0439 \u0434\u0438\u0432\u0430\u043D","\u0413-\u043F\u043E\u0434\u0456\u0431\u043D\u0438\u0439 \u043B\u0430\u0443\u043D\u0436 \u0443 \u043A\u0443\u0442\u043A\u0443"],["\u0414\u0438\u0432\u0430\u043D \u0434\u043E \u0432\u0456\u043A\u043D\u0430","\u043B\u0430\u0443\u043D\u0436 \u043D\u0430 \u043A\u0440\u0430\u0454\u0432\u0438\u0434, \u0434\u0432\u0430 \u043A\u0440\u0456\u0441\u043B\u0430"],["\u0414\u0432\u0430 \u0434\u0438\u0432\u0430\u043D\u0438","\u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438 \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u043E\u043B\u0438\u043A, \u0432\u0456\u043A\u043D\u043E \u044F\u043A \u0444\u043E\u043A\u0443\u0441"],["\u0420\u043E\u0431\u043E\u0447\u0438\u0439 \u043A\u0443\u0442","\u0434\u0438\u0432\u0430\u043D \u043F\u0456\u0434 \u0441\u0442\u0456\u043D\u043E\u044E + \u0441\u0442\u0456\u043B-\u043E\u0444\u0456\u0441 \u0431\u0456\u043B\u044F \u0432\u0456\u043A\u043D\u0430"],["\u041E\u0441\u0442\u0440\u0456\u0432 \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443","\u0457\u043C\u043E \u0437\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u043E\u043C, \u043B\u0430\u0443\u043D\u0436 \u0434\u043E \u0432\u0456\u043A\u043E\u043D"],["\u0413-\u043A\u0443\u0445\u043D\u044F, \u043F\u0456\u0432\u043E\u0441\u0442\u0440\u0456\u0432","\u0441\u0442\u0456\u0439\u043A\u0430 \u0437\u0430\u0432\u0435\u0440\u0442\u0430\u0454 \u0432\u043D\u0438\u0437, \u043E\u0431\u0456\u0434 \u0431\u0456\u043B\u044F \u0432\u0456\u043A\u043D\u0430"]],qn=tn==="raw",Nn=null,Up=!1,hl={wall:Et.wall.color.getHex(),door:Et.door.color.getHex(),cabinet:Et.cabinet.color.getHex(),counter:Et.counter.color.getHex()},uu=new Map;function dM(n,t){let e=t+":"+n.w.toFixed(2)+":"+n.h.toFixed(2);if(!uu.has(e)){let i=t==="polished"||t==="concrete",s=Iu(t).clone();s.repeat.set(n.w*(i?.4:.7),n.h*(i?.4:.7)),s.needsUpdate=!0,uu.set(e,new ee({map:s,roughness:t.startsWith("tile")?.22:t==="polished"?.32:t==="concrete"?.95:t==="stone"?.6:.5,envMapIntensity:t==="concrete"?.6:1}))}return uu.get(e)}function Np(n){let t=ie.floors[n.room];if(t&&Ra[t])return t;let e=_r.find(i=>i.id===tn);return tn==="raw"?"concrete":e.wall?e.floors[n.room]||e.floors[n.as]||"oak":n.key}function Pl(){for(let n of _p)n.m.material=dM(n,Np(n));gn()}function yu(){let n=_r.find(e=>e.id===tn);qn=tn==="raw";let t=!!n.wall;Pl(),Me.visible=!qn&&!Ir,Pr.visible=Al.visible=!qn;for(let e of gp)e.visible=!qn;if(qn)for(let e of Ji)e.inner&&!e.open&&xp(e);Et.wall.color.set(t?n.wall:hl.wall),Et.door.color.set(t?n.door:hl.door),Et.cabinet.color.set(t?n.cabinet:hl.cabinet),Et.counter.color.set(t?n.counter:hl.counter),Nn&&(dn.remove(Nn),Nn.traverse(e=>{e.geometry&&!e.geometry.userData.cached&&e.geometry.dispose(),e.material&&e.material.userData.own&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),Nn=null);for(let e=Pe.length-1;e>=0;e--)Pe[e][4]===2&&Pe.splice(e,1);t&&(Nn=Gf(n,wt,Pe,{canvasTex:Ur,addWallAO:Ap,addDepth:Rl,layout:Ss}),mn(Nn),Nn.visible=!Ir,dn.add(Nn)),Pp();for(let e of Du)e.l.color.set(t?n.lamp:16765594);j("vFinish").textContent=n.short,j("bFinish").classList.toggle("on",tn!=="raw"),Ou()}function fM(){let n=j("styles");if(!n.hidden){n.hidden=!0;return}let t=[["plan","\u042F\u043A \u0443 \u0437\u0430\u0431\u0443\u0434\u043E\u0432\u043D\u0438\u043A\u0430","\u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438\u0439 \u043F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439"],["closet","\u0417 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u043E\u044E","\u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430 \u0431\u0456\u043B\u044F \u043A\u0443\u0445\u043D\u0456, \u043F\u0440\u043E\u0445\u0456\u0434 114 \u0441\u043C"]];n.innerHTML='<div class="sec">\u041F\u043B\u0430\u043D\u0443\u0432\u0430\u043D\u043D\u044F</div>'+t.map(([e,i,s])=>`<button class="chip${e===qi?" on":""}" data-layout="${e}"><b>${i}</b><span>${s}</span></button>`).join("")+`<div class="sec">\u0406\u043D\u0442\u0435\u0440'\u0454\u0440</div>`+_r.map(e=>`<button class="chip${e.id===tn?" on":""}" data-id="${e.id}"><b>${e.name}</b><span>${e.sub}</span></button>`).join("")+'<div class="sec">\u0420\u043E\u0437\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043C\u0435\u0431\u043B\u0456\u0432</div>'+uM.map(([e,i],s)=>`<button class="chip${s===Ss?" on":""}" data-arr="${s}"><b>${e}</b><span>${i}</span></button>`).join(""),n.querySelectorAll("[data-layout]").forEach(e=>e.addEventListener("click",()=>{if(e.dataset.layout===qi){n.hidden=!0;return}Bt.set("layout",e.dataset.layout),location.reload()})),n.querySelectorAll(".chip[data-id]").forEach(e=>e.addEventListener("click",()=>{tn=e.dataset.id,Bt.set("look",tn),yu(),n.hidden=!0})),n.querySelectorAll("[data-arr]").forEach(e=>e.addEventListener("click",()=>{Ss=+e.dataset.arr,Bt.set("arr",Ss),(tn==="raw"||tn==="base")&&(tn="scandi",Bt.set("look",tn)),yu(),n.hidden=!0})),n.hidden=!1}var pM=new Vt(13623534),mM=new Vt(15250570),gM=new Vt(922146),xM=new Vt(5214168),_M=new Vt(6123422),vM=new Vt(263694);function bn(){let n=lu(ou(xt.y,xt.m,xt.d,xt.h)),t=$n?-20:n.el,e=Dn.smoothstep(t,-6,12),i=gM.clone().lerp(mM,Dn.smoothstep(t,-8,2)).lerp(pM,Dn.smoothstep(t,2,18));Ue.background=i,Ue.fog?Ue.fog.color.copy(i):Ue.fog=new Bo(i,60,160);let s=Dn.smoothstep(t,-8,2),r=Dn.smoothstep(t,2,18);Ma.hor.value.copy(i),Ma.top.value.copy(vM).lerp(_M,s).lerp(xM,r),Ma.sunDir.value.copy(cu(n.az,n.el,xt.orient)),Ma.sunK.value=$n?0:Dn.smoothstep(n.el,-3,5);let a=Qt==="walk",o=Ip&&!Es;Ue.environment!==(o?vu:null)&&(Ue.environment=o?vu:null),gl.intensity=a?.05+.08*e:.1+.5*e,Ue.environmentIntensity=a?.05+.12*e:.08+.3*e,Aa.intensity=$n?0:(a?1.35:.45)*e,o||(gl.intensity=a?.1+.6*e:.2+.8*e),gl.groundColor.set(o?11050640:14078150);for(let{L:h,w:u}of yp)h.intensity=$n?0:(a?4:3)*u*e,h.visible=!Es&&h.intensity>.02;qf(a?.22*e:.04*e);let l=$n||t<-4;document.body.classList.toggle("night",l),Je.intensity=t>0?2.8*Dn.smoothstep(t,0,10):0,Je.visible=Je.intensity>.02,Je.color.setHSL(.09,.9,.55+.4*Dn.smoothstep(t,0,25)),Je.position.copy(cu(n.az,Math.max(t,1),xt.orient).multiplyScalar(45)).add(Je.target.position);let c=$n||t<2;Up=c;for(let{l:h}of Du)h.intensity=c?3.2:0,h.visible=c;xu.color.set(c?16773846:12171444),Tl.visible=c&&(a||!Gi),j("bLight").classList.toggle("on",$n),j("vLight").textContent=$n?"\u0412\u0435\u0447\u0456\u0440":"\u0414\u0435\u043D\u044C",j("vSun").textContent=Un(xt.h),j("bSun").title=xt.d+" "+Mu[xt.m],ys.setSeason(xt.m),j("sunp").hidden||(bM(n),j("sunYear")&&(j("sunYear").innerHTML=wM(),j("sunYear").querySelectorAll("[data-m]").forEach(h=>h.onclick=()=>{xt.m=+h.dataset.m,xt.d=21,xt.live=!1,TM(),bn(),Ea()}))),j("sunFacts")&&(j("sunFacts").innerHTML=SM()),gn(!0)}var zu=[["\u041F\u043D",0],["\u041F\u043D\u0421\u0445",45],["\u0421\u0445",90],["\u041F\u0434\u0421\u0445",135],["\u041F\u0434",180],["\u041F\u0434\u0417\u0445",225],["\u0417\u0445",270],["\u041F\u043D\u0417\u0445",315]],ep=[["\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456",null],["\u0412\u0435\u0441\u043D\u0430",[3,20]],["\u041B\u0456\u0442\u043E",[6,15]],["\u041E\u0441\u0456\u043D\u044C",[9,15]],["\u0417\u0438\u043C\u0430",[0,20]]],Mu=["\u0441\u0456\u0447\u043D\u044F","\u043B\u044E\u0442\u043E\u0433\u043E","\u0431\u0435\u0440\u0435\u0437\u043D\u044F","\u043A\u0432\u0456\u0442\u043D\u044F","\u0442\u0440\u0430\u0432\u043D\u044F","\u0447\u0435\u0440\u0432\u043D\u044F","\u043B\u0438\u043F\u043D\u044F","\u0441\u0435\u0440\u043F\u043D\u044F","\u0432\u0435\u0440\u0435\u0441\u043D\u044F","\u0436\u043E\u0432\u0442\u043D\u044F","\u043B\u0438\u0441\u0442\u043E\u043F\u0430\u0434\u0430","\u0433\u0440\u0443\u0434\u043D\u044F"],yM=(n,t)=>Math.round((Date.UTC(2026,n,t)-Date.UTC(2026,0,1))/864e5)+1,MM=n=>{let t=new Date(Date.UTC(2026,0,n));return[t.getUTCMonth(),t.getUTCDate()]};function bM(n){let t=cl(xt.y,xt.m,xt.d,xt.orient,Fu),e=zu.reduce((i,s)=>Math.abs((xt.orient-s[1]+540)%360-180)<Math.abs((xt.orient-i[1]+540)%360-180)?s:i)[0];j("sunInfo").innerHTML=`\u0421\u0445\u0456\u0434 ${Un(t.rise)} \xB7 \u0437\u0430\u0445\u0456\u0434 ${Un(t.set)}<br>`+(t.from!=null?`\u041F\u0440\u044F\u043C\u0435 \u0441\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430\u0445: <b>${Un(t.from)}\u2013${Un(t.to)}</b>`:"\u0426\u044C\u043E\u0433\u043E \u0434\u043D\u044F \u043F\u0440\u044F\u043C\u0435 \u0441\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430 \u043D\u0435 \u043F\u043E\u0442\u0440\u0430\u043F\u043B\u044F\u0454")+`<br><small>\u0412\u0456\u043A\u043D\u0430 \u0434\u0438\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u043D\u0430 ${xt.orient}\xB0 (${e}); \u0431\u0443\u0434\u0438\u043D\u043E\u043A \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438 \u2014 4 \u043F\u043E\u0432\u0435\u0440\u0445\u0438, ${xt.gap} \u043C. \u0417\u0430\u0440\u0430\u0437 \u0441\u043E\u043D\u0446\u0435: \u0432\u0438\u0441\u043E\u0442\u0430 ${n.el.toFixed(0)}\xB0, \u0430\u0437\u0438\u043C\u0443\u0442 ${n.az.toFixed(0)}\xB0.</small>`}function SM(){let n=zu.reduce((i,s)=>Math.abs((xt.orient-s[1]+540)%360-180)<Math.abs((xt.orient-i[1]+540)%360-180)?s:i)[0],t=(i,s)=>`<div class="row"><span>${i}</span><b>${s}</b></div>`,e=(i,s)=>{let r=cl(xt.y,i,s,xt.orient,Fu);return r.from!=null?Un(r.from)+"\u2013"+Un(r.to):"\u043D\u0435\u043C\u0430\u0454"};return t("\u0412\u0456\u043A\u043D\u0430 \u0434\u0438\u0432\u043B\u044F\u0442\u044C\u0441\u044F",`${n}, ${xt.orient}\xB0`)+t("\u041F\u043E\u0432\u0435\u0440\u0445","3-\u0439, \u22486,4 \u043C \u043D\u0430\u0434 \u0437\u0435\u043C\u043B\u0435\u044E")+t("\u0411\u0443\u0434\u0438\u043D\u043E\u043A \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438",`4 \u043F\u043E\u0432\u0435\u0440\u0445\u0438, \u2248${xt.gap} \u043C`)+t("\u0421\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430\u0445 21 \u0447\u0435\u0440\u0432\u043D\u044F",e(5,21))+t("21 \u0431\u0435\u0440\u0435\u0437\u043D\u044F / 23 \u0432\u0435\u0440\u0435\u0441\u043D\u044F",e(2,21)+" / "+e(8,23))+t("21 \u0433\u0440\u0443\u0434\u043D\u044F",e(11,21))}var EM=["\u0421\u0456\u0447","\u041B\u044E\u0442","\u0411\u0435\u0440","\u041A\u0432\u0456","\u0422\u0440\u0430","\u0427\u0435\u0440","\u041B\u0438\u043F","\u0421\u0435\u0440","\u0412\u0435\u0440","\u0416\u043E\u0432","\u041B\u0438\u0441","\u0413\u0440\u0443"];function wM(){return EM.map((n,t)=>{let e=cl(xt.y,t,21,xt.orient,Fu),i=e.from!=null?e.to-e.from:0;return`<div data-m="${t}" class="${t===xt.m?"on":""}"><span>${n}</span><i style="width:${Math.round(i/11*100)}%"></i><b>${e.from!=null?Un(e.from)+"\u2013"+Un(e.to):"\u043D\u0435\u043C\u0430\u0454"}</b></div>`}).join("")}function TM(){j("sunp").hidden=!0}function Ea(){let n=j("sunp");if(!n.hidden){n.hidden=!0;return}j("styles").hidden=!0;let t=Sa();n.innerHTML=`<b class="ttl">\u0421\u043E\u043D\u0446\u0435 \u043D\u0430\u0434 \u041B\u044C\u0432\u043E\u0432\u043E\u043C</b>
    <div class="row2">${ep.map(([e,i],s)=>`<button class="mini${(i?i[0]===xt.m&&i[1]===xt.d:xt.m===t.m&&xt.d===t.d)?" on":""}" data-date="${s}">${e}</button>`).join("")}</div>
    <label class="lab">\u0414\u0430\u0442\u0430: <b id="sunD">${xt.d} ${Mu[xt.m]}</b></label>
    <input type="range" id="sunDay" min="1" max="365" step="1" value="${yM(xt.m,xt.d)}">
    <label class="lab">\u0427\u0430\u0441: <b id="sunT">${Un(xt.h)}</b> <button class="mini" id="sunNow">\u0417\u0430\u0440\u0430\u0437</button></label>
    <input type="range" id="sunH" min="4" max="22" step="0.0833" value="${xt.h}">
    <label class="lab">\u041A\u0443\u0434\u0438 \u0434\u0438\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u0432\u0456\u043A\u043D\u0430</label>
    <div class="row2">${zu.map(([e,i])=>`<button class="mini${Math.abs(xt.orient-i)<23?" on":""}" data-or="${i}">${e}</button>`).join("")}</div>
    <input type="range" id="sunO" min="0" max="359" step="1" value="${xt.orient}">
    <label class="lab">\u0414\u043E \u0431\u0443\u0434\u0438\u043D\u043A\u0443 \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438: <b id="sunGv">${xt.gap} \u043C</b></label>
    <input type="range" id="sunG" min="12" max="50" step="1" value="${xt.gap}">
    <div id="sunInfo" class="info"></div>
    <label class="lab">\u0421\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430\u0445 \u043F\u0440\u043E\u0442\u044F\u0433\u043E\u043C \u0440\u043E\u043A\u0443</label>
    <div id="sunYear" class="year"></div>`,n.hidden=!1,n.querySelectorAll("[data-date]").forEach(e=>e.onclick=()=>{let i=ep[+e.dataset.date][1],s=Sa();xt.y=s.y,i?(xt.m=i[0],xt.d=i[1]):(xt.m=s.m,xt.d=s.d),xt.live=!1,n.hidden=!0,bn(),Ea()}),n.querySelectorAll("[data-or]").forEach(e=>e.onclick=()=>{xt.orient=+e.dataset.or,Bt.set("orient",xt.orient),n.hidden=!0,bn(),Ea()}),j("sunDay").oninput=e=>{let[i,s]=MM(+e.target.value);xt.m=i,xt.d=s,xt.live=!1,j("sunD").textContent=s+" "+Mu[i],bn()},j("sunH").oninput=e=>{xt.h=+e.target.value,xt.live=!1,j("sunT").textContent=Un(xt.h),bn()},j("sunO").oninput=e=>{xt.orient=+e.target.value,Bt.set("orient",xt.orient),bn()},j("sunG").oninput=e=>{xt.gap=+e.target.value,Bt.set("gap",xt.gap),j("sunGv").textContent=xt.gap+" \u043C",Lp(),bn()},j("sunNow").onclick=()=>{Object.assign(xt,Sa(),{live:!0}),n.hidden=!0,bn(),Ea()},bn()}setInterval(()=>{xt.live&&(Object.assign(xt,Sa()),bn())},6e4);function Il(n){Qt=n,Bt.set("mode",n),document.body.classList.toggle("walking",n==="walk"),document.querySelectorAll("[data-mode]").forEach(t=>t.classList.toggle("on",t.dataset.mode===n)),j("joy").hidden=n!=="walk",j("bWalls").hidden=n==="walk",n==="plan"?(ce.tx=Zi+.6,ce.tz=wt.depthWithBalcony/2-.3):n==="doll"&&(ce.tx=Zi,ce.tz=La+.3),Ou(),am(),bn(),rp&&Ei(),rp&&Yn&&Zn()}function AM(){if(Qt==="walk"?se.layers.enable(1):se.layers.disable(1),Qt==="walk"){se.fov=70;let n=1.6+Math.sin(Ct.bob)*.025;se.position.set(Ct.x,n,Ct.z);let t=Math.cos(Ct.pitch);se.lookAt(Ct.x+Math.sin(Ct.yaw)*t,n+Math.sin(Ct.pitch),Ct.z-Math.cos(Ct.yaw)*t)}else{let n=Qt==="plan"?Math.PI/2-.001:ce.pitch,t=Qt==="plan"?0:ce.yaw;se.fov=Qt==="plan"?30:45;let e=Qt==="plan"?Fp():ce.dist;se.position.set(ce.tx+Math.sin(t)*Math.cos(n)*e,Math.sin(n)*e,ce.tz+Math.cos(t)*Math.cos(n)*e),se.lookAt(ce.tx,0,ce.tz)}se.updateProjectionMatrix(),Fa.position.copy(se.position)}function Fp(){let n=se.aspect,t=Math.tan(Dn.degToRad(30/2));return Math.max((wt.depthWithBalcony+2.4)/2/t,(wt.width+3.2)/2/t/n)+we}var np=.22;function wr(n,t){if(n<-.05||t<-.05||n>wt.width+.05||t>wt.depthWithBalcony)return!0;for(let[e,i,s,r,a]of Pe){if(a&&qn)continue;let o=Math.max(e,Math.min(n,s)),l=Math.max(i,Math.min(t,r));if((n-o)**2+(t-l)**2<np*np)return!0}return!1}function ip(n,t){let e=Ct.x+n,i=Ct.z+t;wr(e,i)?wr(e,Ct.z)?wr(Ct.x,i)||(Ct.z=i):Ct.x=e:(Ct.x=e,Ct.z=i)}var Ts=Ne.domElement,ai=new Map,Fn=null;Ts.addEventListener("pointerdown",n=>{Ts.setPointerCapture(n.pointerId),ai.set(n.pointerId,{x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,t:performance.now()}),Ll()});Ts.addEventListener("pointermove",n=>{let t=ai.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(ai.size===1)Qt==="walk"?(Ct.yaw+=e*.005,Ct.pitch=Math.max(-1.1,Math.min(1.1,Ct.pitch-i*.004))):Qt==="doll"?(ce.yaw-=e*.006,ce.pitch=Math.max(.25,Math.min(1.45,ce.pitch+i*.004))):sp(e,i);else if(ai.size===2&&Qt!=="walk"){let[s,r]=[...ai.values()],a=Math.hypot(s.x-r.x,s.y-r.y);t.x=n.clientX,t.y=n.clientY;let o=Math.hypot(s.x-r.x,s.y-r.y);Qt==="doll"&&(ce.dist=Math.max(4,Math.min(28,ce.dist*a/Math.max(1,o)))),sp(e/2,i/2);return}t.x=n.clientX,t.y=n.clientY});function sp(n,t){let e=(Qt==="plan"?Fp():ce.dist)*.0016,i=Qt==="plan"?0:ce.yaw,s=Math.sin(i),r=Math.cos(i);ce.tx-=(r*n+s*t)*e,ce.tz-=(-s*n+r*t)*e,ce.tx=Math.max(-2,Math.min(wt.width+2,ce.tx)),ce.tz=Math.max(-2,Math.min(wt.depthWithBalcony+2,ce.tz))}function RM(n){let t=ai.get(n.pointerId);ai.delete(n.pointerId),t&&performance.now()-t.t<300&&Math.hypot(n.clientX-t.sx,n.clientY-t.sy)<8&&CM(n.clientX,n.clientY),gn()}Ts.addEventListener("pointerup",RM);Ts.addEventListener("pointercancel",n=>ai.delete(n.pointerId));Ts.addEventListener("wheel",n=>{ce.dist=Math.max(4,Math.min(28,ce.dist*(1+n.deltaY*.001))),gn()},{passive:!0});for(let n of["click","input","keydown","keyup"])addEventListener(n,()=>gn(!0),!0);window.resumeAll=()=>gn(!0);var Tr=j("joy"),Op=j("knob");Tr.addEventListener("pointerdown",n=>{n.stopPropagation(),Tr.setPointerCapture(n.pointerId);let t=Tr.getBoundingClientRect();Fn={id:n.pointerId,cx:t.left+t.width/2,cy:t.top+t.height/2,x:0,y:0},zp(n)});Tr.addEventListener("pointermove",n=>{Fn&&Fn.id===n.pointerId&&zp(n)});var Bp=()=>{Fn=null,Op.style.transform=""};Tr.addEventListener("pointerup",Bp);Tr.addEventListener("pointercancel",Bp);function zp(n){let t=n.clientX-Fn.cx,e=n.clientY-Fn.cy,i=Math.hypot(t,e),s=46;i>s&&(t*=s/i,e*=s/i),Fn.x=t/s,Fn.y=e/s,Op.style.transform=`translate(${t}px,${e}px)`}var si=new Set;addEventListener("keydown",n=>si.add(n.key));addEventListener("keyup",n=>si.delete(n.key));var Be=new xa,On=new bt,Pa=new In(new R(0,1,0),0);function CM(n,t){if(Yn){tb(n,t);return}if(ji){$M(n,t);return}if(iM(n,t))return;if(Qt==="walk"){On.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Be.setFromCamera(On,se);let s=new R;if(!Be.ray.intersectPlane(Pa,s)||s.distanceTo(se.position)>14)return;Ct.goal={x:s.x,z:s.z,stuck:0},LM(s.x,s.z);return}On.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Be.setFromCamera(On,se);let e=new R;if(!Be.ray.intersectPlane(Pa,e))return;let i=wt.rooms.find(s=>s.rects.some(([r,a,o,l])=>e.x>=r&&e.x<=o&&e.z>=a&&e.z<=l));i&&IM(n,t,i,e)}var PM=null,ya=null;function IM(n,t,e,i){let s=j("tip");PM=e,ya=i.clone();let r=Cr.find(a=>a.name===e.name);s.innerHTML=`<b>${e.name}</b><span>${r.area.toFixed(2).replace(".",",")} \u043C\xB2</span><button id="goIn">\u0417\u0430\u0439\u0442\u0438 \u0441\u044E\u0434\u0438</button>`,s.hidden=!1,s.style.left=Math.min(innerWidth-190,n+10)+"px",s.style.top=Math.max(10,t-90)+"px",j("goIn").onclick=()=>{wr(ya.x,ya.z)?(Ct.x=e.label[0],Ct.z=e.label[1]):(Ct.x=ya.x,Ct.z=ya.z),Ct.yaw=Math.PI,Ct.pitch=-.05,Ll(),Il("walk")}}function Ll(){j("tip").hidden=!0}var As=new St(new Ko(.16,.22,32),new Le({color:13202234,transparent:!0,opacity:.85,depthWrite:!1}));As.rotation.x=-Math.PI/2;As.visible=!1;Ue.add(As);function LM(n,t){As.position.set(n,.02,t),As.visible=!0}function _l(){As.visible=!1}var Wi=j("minimap"),Ce=Wi.getContext("2d"),Dr=8;function kp(){let n=Wi.getBoundingClientRect();return{w:n.width,h:n.height,k:Math.min((n.width-Dr*2)/(wt.width+.6),(n.height-Dr*2)/(wt.depthWithBalcony+.6))}}function DM(){let n=Qt==="walk";if(Wi.hidden=!n,!n)return;let{w:t,h:e,k:i}=kp(),s=Math.min(2,devicePixelRatio||1);Wi.width!==Math.round(t*s)&&(Wi.width=Math.round(t*s),Wi.height=Math.round(e*s)),Ce.setTransform(s,0,0,s,0,0),Ce.clearRect(0,0,t,e);let r=Dr+.3*i,a=Dr+.3*i,o=d=>r+d*i,l=d=>a+d*i;for(let d of wt.rooms)for(let[f,g,x,m]of d.rects){let p=Ct.x>=f&&Ct.x<=x&&Ct.z>=g&&Ct.z<=m;Ce.fillStyle=p?"rgba(201,115,58,.28)":"rgba(255,255,255,.55)",Ce.fillRect(o(f),l(g),(x-f)*i,(m-g)*i)}Ce.fillStyle="#3a3f4a";for(let[d,f,g,x,m]of Pe)m||Ce.fillRect(o(d),l(f),Math.max(1,(g-d)*i),Math.max(1,(x-f)*i));let c=o(Ct.x),h=l(Ct.z),u=Ct.yaw;Ce.fillStyle="rgba(201,115,58,.35)",Ce.beginPath(),Ce.moveTo(c,h),Ce.arc(c,h,26,u-Math.PI/2-.6,u-Math.PI/2+.6),Ce.closePath(),Ce.fill(),Ce.fillStyle="#c9733a",Ce.beginPath(),Ce.arc(c,h,5,0,7),Ce.fill(),Ce.strokeStyle="#fff",Ce.lineWidth=2,Ce.stroke(),Ct.goal&&(Ce.strokeStyle="#c9733a",Ce.beginPath(),Ce.arc(o(Ct.goal.x),l(Ct.goal.z),4,0,7),Ce.stroke())}Wi.addEventListener("pointerdown",n=>{n.stopPropagation();let t=Wi.getBoundingClientRect(),{k:e}=kp(),i=(n.clientX-t.left-Dr)/e-.3,s=(n.clientY-t.top-Dr)/e-.3;for(let r=0;r<1;r+=.05)for(let a=0;a<12;a++){let o=i+Math.cos(a*.52)*r,l=s+Math.sin(a*.52)*r;if(!wr(o,l)){Ct.x=o,Ct.z=l,Ct.goal=null,_l(),gn();return}}});var wa=n=>n.toFixed(2).replace(".",","),Hp=[],Dl=new oe;Dl.visible=!1;Ue.add(Dl);var UM=new ca({color:13202234});function Ta(n,t,e){let i=[n,t];if(e)for(let r of[n,t])i.push(r.clone().add(e),r.clone().sub(e));let s=new Fe().setFromPoints(i.length>2?[n,t,i[2],i[3],i[4],i[5]]:i);Dl.add(new Wo(s,UM))}function Ar(n,t,e){let i=document.createElement("div");i.className="tag "+e,i.innerHTML=t,j("tags").appendChild(i),Hp.push({pos:n,el:i,kind:e})}for(let n of wt.rooms){let[t,e,i,s]=n.rects[0],r=.03;if(Ta(new R(t+.05,r,e+.25),new R(i-.05,r,e+.25),new R(0,0,.08)),Ar(new R((t+i)/2,r,e+.25),wa(i-t)+" \u043C","dims"),Ta(new R(t+.25,r,e+.05),new R(t+.25,r,s-.05),new R(.08,0,0)),Ar(new R(t+.25,r,(e+s)/2),wa(s-e)+" \u043C","dims"),n.name!=="\u0411\u0430\u043B\u043A\u043E\u043D"){let a=i-.3,o=s-.3;Ta(new R(a,0,o),new R(a,we,o),new R(.08,0,0)),Ar(new R(a,we/2,o),"\u0441\u0442\u0435\u043B\u044F "+wa(we)+" \u043C","dims")}}for(let n of wt.walls)for(let t of n.holes||[]){let e=t.type==="win"||t.type==="fixed",i=e||t.type==="balcony"?wt.winTop:2.1,s=e?wt.winSill:0,r=(n.t1+n.t2)/2,a=n.ext?n.t1>1?-.1:.1:0,o=(c,h)=>n.axis==="x"?new R(c,h,r+a*1.5):new R(r+a*1.5,h,c);Ta(o(t.a+.02,i+.06),o(t.b-.02,i+.06),new R(0,.05,0)),Ta(o(t.a+.12,s),o(t.a+.12,i),n.axis==="x"?new R(.05,0,0):new R(0,0,.05));let l=t.type==="door"?n.ext?"\u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0432\u0435\u0440\u0456":"\u0434\u0432\u0435\u0440\u0456":t.type==="balcony"?"\u0431\u0430\u043B\u043A\u043E\u043D\u043D\u0456 \u0434\u0432\u0435\u0440\u0456":"\u0432\u0456\u043A\u043D\u043E";Ar(o((t.a+t.b)/2,i+.14),`${l} ${wa(t.b-t.a)} \xD7 ${wa(i-s)} \u043C`,"dims")}for(let n of wt.power){let t=Uu[n.k],[e,i]=vp[n.f];Ar(new R(n.x+e*.12,t.h+.08,n.z+i*.12),`${t.name.replace("\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E","\u0420\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E")} \xB7 <b>${t.note}</b>`,"elec")}Ar(new R(7.57,1.95,.15),"\u0429\u0438\u0442\u043E\u043A \xB7 <b>160 \u0441\u043C</b>","elec");var Rr=new xa,NM=0,Xi=null;function FM(n){let t=Qt==="walk"&&(n||NM++%8===0);t&&!Xi&&(Xi=[],Sn.traverse(e=>{e.isMesh&&e.material!==Et.glass&&Xi.push(e)}));for(let e of Hp){if(!(e.kind==="dims"?Mr:Ir)){e.el.style.display="none";continue}let s=e.pos.distanceTo(se.position);if(Qt==="walk"&&s>7){e.el.style.display="none";continue}if(t&&(Rr.set(se.position,e.pos.clone().sub(se.position).normalize()),Rr.far=s-.2,e.hid=Rr.intersectObjects(Xi,!1).length>0),Qt==="walk"&&e.hid){e.el.style.display="none";continue}if(cn.copy(e.pos).project(se),cn.z>1||Math.abs(cn.x)>1.1||Math.abs(cn.y)>1.1){e.el.style.display="none";continue}e.el.style.display="",e.el.style.transform=`translate(${(cn.x+1)/2*innerWidth}px,${(1-cn.y)/2*innerHeight}px) translate(-50%,-50%)`}}var Vp="tape."+qi,rp=!0,Mi=new oe;Ue.add(Mi);var OM=(()=>{let n=document.createElement("canvas");n.width=64,n.height=16;let t=n.getContext("2d");t.fillStyle="#f3c623",t.fillRect(0,0,64,16),t.fillStyle="#1e2128",t.fillRect(0,0,3,16),t.fillRect(32,0,2,7);let e=new dr(n);return e.wrapS=sr,e.colorSpace=We,e.anisotropy=4,e})(),Gp=new Le({color:13202234}),Wp=new Le({color:13202234,transparent:!0,opacity:.35,depthTest:!1}),Xp=new Rn(1,16,10),$p=new qe(1,1,1,10,1,!0),ji=!1,en=null,hn=[],qp="area."+qi,$i=Jt.get("tmode")||Bt.get("tapeKind","line"),un=[],Ie=[],Yp=new Le({color:15975971,transparent:!0,opacity:.32,depthWrite:!1,side:Xe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ri=[],Ms=n=>Math.round(n*100);function Zp(){let n=[],t=e=>{for(let i=e;i;i=i.parent)if(!i.visible)return!1;return!0};return Ue.traverse(e=>{if(!e.isMesh||e===Fa||e===As||e.parent===Mi||Mi.children.includes(e.parent))return;let i=e.material;!i||Array.isArray(i)||i.isShaderMaterial||i.depthWrite===!1||i.transparent&&i.opacity<.2&&i!==Et.glass||!e.layers.test(se.layers)||!t(e)||n.push(e)}),n}function BM(n,t){On.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Be.setFromCamera(On,se),Be.layers.mask=se.layers.mask;let e=Be.intersectObjects(Zp(),!1).find(s=>s.distance>.05&&s.distance<60);if(Be.layers.set(0),!e){let s=new R;return Be.ray.intersectPlane(Pa,s)?s:null}let i=e.point.clone();return e.face&&i.add(e.face.normal.clone().transformDirection(e.object.matrixWorld).multiplyScalar(.012)),i}function zM(n,t){let e=t.clone().sub(n),i=e.length();if(i<.001)return t;for(let s of["x","y","z"])if(Math.abs(e[s])/i>Math.cos(Dn.degToRad(7))){let r=n.clone();return r[s]=t[s],r}return t}function kM(n,t){let e=t.clone().sub(n),i=e.length(),s=[],r=`<b>${Ms(i)} \u0441\u043C</b>`,a=Math.hypot(e.x,e.z),o=Math.abs(e.y);return a>.03&&o>.03?s.push(`\u2194 ${Ms(a)}`,`\u2195 ${Ms(o)}`):Math.abs(e.x)>.03&&Math.abs(e.z)>.03&&s.push(`${Ms(Math.abs(e.x))} \xD7 ${Ms(Math.abs(e.z))}`),r+(s.length?`<small>${s.join(" \xB7 ")}</small>`:"")}function Ml(n,t,e){let i=new oe,s=n.distanceTo(t),r=Qt==="walk"?.008:.018;if(s>.005){let a=e?Wp:new Le({map:OM.clone()});e||(a.map.needsUpdate=!0,a.map.repeat.set(1,s/.1),a.map.rotation=Math.PI/2,a.map.center.set(.5,.5));let o=new St($p,a);o.scale.set(r,s,r),o.position.copy(n).lerp(t,.5),o.quaternion.setFromUnitVectors(new R(0,1,0),t.clone().sub(n).normalize()),o.renderOrder=20,i.add(o)}for(let a of s>.005?[n,t]:[n]){let o=new St(Xp,Gp);o.scale.setScalar(r*2.4),o.position.copy(a),o.renderOrder=21,i.add(o)}return i}function HM(n){n.g.traverse(t=>{t.geometry&&t.geometry!==Xp&&t.geometry!==$p&&t.geometry.dispose(),t.material&&t.material!==Gp&&t.material!==Wp&&t.material!==Yp&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),Mi.remove(n.g),n.el&&n.el.remove()}var bu=n=>n.toFixed(2).replace(".",","),VM=n=>(Math.round(n*100)/100).toFixed(2).replace(".",",");function bl(n){let t=0;for(let e=0;e<n.length;e++){let[i,s]=n[e],[r,a]=n[(e+1)%n.length];t+=i*a-r*s}return Math.abs(t)/2}function GM(n,t){let e=0;for(let i=0;i<n.length-(t?0:1);i++){let[s,r]=n[i],[a,o]=n[(i+1)%n.length];e+=Math.hypot(a-s,o-r)}return e}function WM(n){let t=0,e=0,i=0;for(let s=0;s<n.length;s++){let[r,a]=n[s],[o,l]=n[(s+1)%n.length],c=r*l-o*a;t+=c,e+=(r+o)*c,i+=(a+l)*c}return Math.abs(t)<1e-4?n.reduce((s,r)=>[s[0]+r[0]/n.length,s[1]+r[1]/n.length],[0,0]):[e/(3*t),i/(3*t)]}var Su=.03,ul=([n,t])=>new R(n,Su,t);function ap(n,t){let e=new oe,i=[];if(t&&n.length>=3){let l=new ua(n.map(([h,u])=>new bt(h,-u))),c=new St(new jo(l),Yp);c.rotation.x=-Math.PI/2,c.position.y=Su-.008,c.renderOrder=19,e.add(c)}let s=t?n.length:n.length-1;for(let l=0;l<s;l++){let c=ul(n[l]),h=ul(n[(l+1)%n.length]);if(e.add(Ml(c,h,!t)),t&&c.distanceTo(h)>.3){let u=document.createElement("div");u.className="tag tape edge",u.textContent=`${Ms(c.distanceTo(h))}`,j("tags").appendChild(u),i.push({g:new oe,el:u,mid:c.clone().lerp(h,.5)})}}if(!t)for(let l of n)e.add(Ml(ul(l),ul(l),!0));let r=null;t&&(r=document.createElement("div"),r.className="tag tape area",r.innerHTML=`<b>${bu(bl(n))} \u043C\xB2</b><small>\u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440 ${VM(GM(n,!0))} \u043C</small>`,j("tags").appendChild(r));let[a,o]=t?WM(n):n[n.length-1];return i.unshift({g:e,el:r,mid:new R(a,Su+.05,o)}),i}var dl=null;function XM(n,t,e){if(!dl){dl=[];for(let a of wt.rooms)for(let[o,l,c,h]of a.rects)dl.push([o,l],[c,l],[o,h],[c,h])}let i=Qt==="walk"?.12:.2,s=null,r=i;for(let a of dl){let o=Math.hypot(a[0]-n,a[1]-t);o<r&&(r=o,s=a)}if(s)return[s[0],s[1]];if(e){let a=n-e[0],o=t-e[1],l=Math.hypot(a,o),c=Math.cos(Dn.degToRad(7));if(l>.01&&Math.abs(a)/l>c)return[n,e[1]];if(l>.01&&Math.abs(o)/l>c)return[e[0],t]}return[n,t]}function Jp(n,t){On.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Be.setFromCamera(On,se);let e=new R;if(!Be.ray.intersectPlane(Pa,e)||e.distanceTo(se.position)>40)return;let i=Ie[0];if(Ie.length>=3&&Math.hypot(e.x-i[0],e.z-i[1])<(Qt==="walk"?.2:.3)){ku();return}let s=XM(e.x,e.z,Ie[Ie.length-1]).map(a=>+a.toFixed(3)),r=Ie[Ie.length-1];r&&Math.hypot(s[0]-r[0],s[1]-r[1])<.03||(Ie.push(s),Ei())}function ku(){Ie.length>=3&&bl(Ie)>.01&&(un.push(Ie),un.length>8&&un.shift()),Ie=[],Ei()}function Kp(n){$i=n,en=null,Ie=[],Bt.set("tapeKind",n),Ei()}function Ei(){for(;ri.length;)HM(ri.pop());for(let n of hn){let t=new R(...n.a),e=new R(...n.b),i=document.createElement("div");i.className="tag tape",i.innerHTML=kM(t,e),j("tags").appendChild(i),ri.push({g:Ml(t,e),el:i,mid:t.clone().lerp(e,.5)}),Mi.add(ri[ri.length-1].g)}for(let n of un)for(let t of ap(n,!0))Mi.add(t.g),ri.push(t);if(Ie.length)for(let n of ap(Ie,!1))Mi.add(n.g),ri.push(n);if(en){let n={g:Ml(en,en,!0),el:null,mid:en};Mi.add(n.g),ri.push(n)}Bt.set(Vp,hn),Bt.set(qp,un),qM(),gn()}function $M(n,t){if($i==="area"){Jp(n,t);return}let e=BM(n,t);if(e){if(Qt==="plan"&&(e.y=.015),!en)en=e;else{let i=zM(en,e);i.distanceTo(en)>.02&&(hn.push({a:en.toArray().map(s=>+s.toFixed(3)),b:i.toArray().map(s=>+s.toFixed(3))}),hn.length>12&&hn.shift()),en=null}Ei()}}function qM(){let n=j("tapebar");if(n.hidden=!ji,!ji)return;if(j("tapebar").querySelectorAll("[data-tk]").forEach(e=>e.classList.toggle("on",e.dataset.tk===$i)),j("tapeClear").hidden=hn.length+un.length<2,j("tapeClose").hidden=!($i==="area"&&Ie.length>=3),$i==="area"){let e=un[un.length-1],i=Ie.length;j("tapeMsg").innerHTML=i>=3?`\u0423\u0436\u0435 <b>${bu(bl(Ie))} \u043C\xB2</b> \xB7 \u0442\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043F\u0435\u0440\u0448\u043E\u0457 \u0442\u043E\u0447\u043A\u0438, \u0449\u043E\u0431 \u0437\u0430\u043C\u043A\u043D\u0443\u0442\u0438`:i?`\u0422\u043E\u0447\u043E\u043A: ${i} \xB7 \u0442\u043E\u0440\u043A\u0430\u0439\u0442\u0435\u0441\u044F <b>\u043D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0445 \u043A\u0443\u0442\u0456\u0432</b>`:e?`\u041E\u0441\u0442\u0430\u043D\u043D\u044F \u043F\u043B\u043E\u0449\u0430: <b>${bu(bl(e))} \u043C\xB2</b> \xB7 \u043E\u0431\u0432\u0435\u0434\u0456\u0442\u044C \u0449\u0435`:"\u0422\u043E\u0440\u043A\u0430\u0439\u0442\u0435\u0441\u044F <b>\u043A\u0443\u0442\u0456\u0432</b> \u043D\u0430 \u043F\u0456\u0434\u043B\u043E\u0437\u0456 \u2014 \u043E\u0431\u0432\u0435\u0434\u0456\u0442\u044C \u0434\u0456\u043B\u044F\u043D\u043A\u0443",j("tapeUndo").hidden=!un.length&&!i;return}let t=hn[hn.length-1];j("tapeMsg").innerHTML=en?"\u0422\u0435\u043F\u0435\u0440 \u0442\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F <b>\u0434\u0440\u0443\u0433\u043E\u0457 \u0442\u043E\u0447\u043A\u0438</b>":t?`\u041E\u0441\u0442\u0430\u043D\u043D\u0456\u0439 \u0432\u0438\u043C\u0456\u0440: <b>${Ms(new R(...t.a).distanceTo(new R(...t.b)))} \u0441\u043C</b> \xB7 \u0442\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F, \u0449\u043E\u0431 \u043C\u0456\u0440\u044F\u0442\u0438 \u0449\u0435`:"\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F <b>\u043F\u0435\u0440\u0448\u043E\u0457 \u0442\u043E\u0447\u043A\u0438</b> \u2014 \u0441\u0442\u0456\u043D\u0438, \u043F\u0456\u0434\u043B\u043E\u0433\u0438 \u0447\u0438 \u043C\u0435\u0431\u043B\u0456\u0432",j("tapeUndo").hidden=!hn.length&&!en}function Oa(n){n&&Yn&&Nl(!1),ji=n,j("bTape").classList.toggle("on",n),n||(en=null,Ie.length>=3&&ku(),Ie=[]),Ll(),Ei(),document.body.classList.toggle("taping",n)}function YM(){let n=ji||hn.length||un.length;Mi.visible=!!n;let t=[];for(let e=ri.length-1;e>=0;e--){let i=ri[e];if(!i.el)continue;if(!n){i.el.style.display="none";continue}if(Qt==="walk"){Xi||(Xi=[],Sn.traverse(c=>{c.isMesh&&c.material!==Et.glass&&Xi.push(c)}));let l=i.mid.distanceTo(se.position);if(Rr.set(se.position,i.mid.clone().sub(se.position).normalize()),Rr.far=l-.05,l>10||Rr.intersectObjects(Xi,!1).length){i.el.style.display="none";continue}}if(cn.copy(i.mid).project(se),cn.z>1||Math.abs(cn.x)>1.1||Math.abs(cn.y)>1.1){i.el.style.display="none";continue}i.el.style.display="";let s=i.el.offsetWidth||70,r=i.el.offsetHeight||34,a=(cn.x+1)/2*innerWidth,o=(1-cn.y)/2*innerHeight-r*1.3;for(let l=0;l<8;l++){let c=t.find(h=>Math.abs(h.x-a)<(h.w+s)/2+4&&Math.abs(h.y-o)<(h.h+r)/2+3);if(!c)break;o=c.y+(c.h+r)/2+4}t.push({x:a,y:o,w:s,h:r}),i.el.style.transform=`translate(${a-s/2}px,${o-r/2}px)`}}j("bTape").addEventListener("click",()=>Oa(!ji));j("tapeUndo").addEventListener("click",()=>{$i==="area"?Ie.length?Ie.pop():un.pop():en?en=null:hn.pop(),Ei()});j("tapeClose").addEventListener("click",ku);j("tapebar").querySelectorAll("[data-tk]").forEach(n=>n.addEventListener("click",()=>Kp(n.dataset.tk)));j("tapeClear").addEventListener("click",()=>{hn=[],en=null,un=[],Ie=[],Ei()});j("tapeDone").addEventListener("click",()=>Oa(!1));try{hn=(Bt.get(Vp,[])||[]).filter(n=>n&&n.a&&n.b&&n.a.length===3&&n.b.length===3)}catch{hn=[]}var jp=n=>Array.isArray(n)&&n.length>=3&&n.every(t=>Array.isArray(t)&&t.length===2&&t.every(isFinite));try{un=(Bt.get(qp,[])||[]).filter(jp)}catch{un=[]}Jt.get("area")&&(un=Jt.get("area").split(";").map(n=>{let t=n.split(",").map(Number),e=[];for(let i=0;i+1<t.length;i+=2)e.push([t[i],t[i+1]]);return e}).filter(jp));if(Jt.get("apts")){let n=Jt.get("apts").split(",").map(Number);for(let t=0;t+1<n.length;t+=2)isFinite(n[t])&&isFinite(n[t+1])&&Ie.push([n[t],n[t+1]])}$i!=="area"&&($i="line");Jt.get("tape")&&(hn=Jt.get("tape").split(";").map(n=>n.split(",").map(Number)).filter(n=>n.length===6&&n.every(isFinite)).map(n=>({a:n.slice(0,3),b:n.slice(3)})));var Ul=[["\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456",null],["\u041C\u043E\u043B\u043E\u043A\u043E",16052454],["\u041B\u044C\u043E\u043D",15129284],["\u041F\u0456\u0441\u043E\u043A",14205084],["\u041F\u0443\u0434\u0440\u0430",15124413],["\u0422\u0435\u0440\u0430\u043A\u043E\u0442\u0430",12546128],["\u0413\u0456\u0440\u0447\u0438\u0446\u044F",13804611],["\u0428\u0430\u0432\u043B\u0456\u044F",11780003],["\u041E\u043B\u0438\u0432\u043A\u0430",8883299],["\u0421\u043C\u0430\u0440\u0430\u0433\u0434",3103308],["\u041C\u2019\u044F\u0442\u0430",13492436],["\u041D\u0435\u0431\u043E",13031397],["\u0406\u043D\u0434\u0438\u0433\u043E",4020344],["\u041B\u0430\u0432\u0430\u043D\u0434\u0430",13156312],["\u0413\u0440\u0430\u0444\u0456\u0442",4869458]],Hu=[["\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456",null],["\u0414\u0443\u0431","oak"],["\u0421\u0432\u0456\u0442\u043B\u0438\u0439 \u0434\u0443\u0431","light"],["\u042F\u0441\u0435\u043D","ash"],["\u0422\u0435\u043F\u043B\u0438\u0439 \u0434\u0443\u0431","oakWarm"],["\u0413\u043E\u0440\u0456\u0445","walnut"],["\u0422\u0435\u043C\u043D\u0438\u0439 \u0433\u043E\u0440\u0456\u0445","walnutDark"],["\u042F\u043B\u0438\u043D\u043A\u0430","herring"],["\u041C\u0456\u043A\u0440\u043E\u0446\u0435\u043C\u0435\u043D\u0442","polished"],["\u0421\u0442\u044F\u0436\u043A\u0430","concrete"],["\u041A\u0430\u043C\u0456\u043D\u044C","stone"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0431\u0456\u043B\u0430","tileWhite"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0441\u0456\u0440\u0430","tile"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u043F\u0456\u0441\u043E\u043A","tileSand"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0437\u0435\u043B\u0435\u043D\u0430","tileGreen"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0433\u0440\u0430\u0444\u0456\u0442","tileDark"]],ZM=[["\u0411\u0456\u043B\u0430",null],...Ul.slice(1)],Yn=!1,le="walls",Sr={walls:7,floors:7,acc:5,ceil:11},Ye=null,Qp=n=>n==="floors"?Hu:n==="ceil"?ZM:Ul,bi=n=>"#"+n.toString(16).padStart(6,"0"),Ia=(n,t)=>wt.rooms.find(e=>e.rects.some(([i,s,r,a])=>n>=i&&n<=r&&t>=s&&t<=a));function Nr(){for(let[t,e,i]of[[Ep,ie.walls,[0]],[Tp,ie.ceil,[.12,0]]]){t.fill(0);for(let s of i)for(let r of wt.rooms){let a=e[r.name];if(typeof a!="number")continue;let o=a>>16&255,l=a>>8&255,c=a&255;for(let[h,u,d,f]of r.rects){let g=Math.max(0,Math.floor((h-s-Ae.x0)*Vi)),x=Math.min(Lr,Math.ceil((d+s-Ae.x0)*Vi)),m=Math.max(0,Math.floor((u-s-Ae.z0)*Vi)),p=Math.min(Na,Math.ceil((f+s-Ae.z0)*Vi));for(let S=m;S<p;S++)for(let _=g;_<x;_++){if(s&&Ia(Ae.x0+(_+.5)/Vi,Ae.z0+(S+.5)/Vi))continue;let v=(S*Lr+_)*4;t[v]=o,t[v+1]=l,t[v+2]=c,t[v+3]=255}}}}ws.needsUpdate=Ki.needsUpdate=!0;let n=new Vt;ie.acc.forEach((t,e)=>{n.setHex(t.col),Er.a.value[e].set(t.ax==="x"?1:0,t.c,t.a,t.b),Er.b.value[e].set(n.r,n.g,n.b,t.s)}),Er.n.value=ie.acc.length,gn()}var Eu=n=>n.toFixed(2).replace(".",",");function JM(n){if(!n||!n.face||n.object.material!==Et.wall&&n.object.material!==Et.ext)return null;let t=n.face.normal.clone().transformDirection(n.object.matrixWorld);if(Math.abs(t.y)>.3)return null;let e=Math.abs(t.x)>Math.abs(t.z)?"x":"z",i=Math.sign(e==="x"?t.x:t.z)||1,s=e==="x"?n.point.x:n.point.z,r=s+i*.08,a=e==="x"?n.point.z:n.point.x,o=u=>e==="x"?Ia(r,u):Ia(u,r),l=o(a);if(!l||l.name==="\u0411\u0430\u043B\u043A\u043E\u043D")return null;let c=a,h=a;for(;c>-.4&&o(c-.02)===l;)c-=.02;for(;h<11.5&&o(h+.02)===l;)h+=.02;return{ax:e,c:+s.toFixed(3),s:i,a:+(c-.03).toFixed(3),b:+(h+.03).toFixed(3),room:l.name}}var KM=(n,t)=>n.ax===t.ax&&n.s===t.s&&Math.abs(n.c-t.c)<.03&&n.a<t.b&&t.a<n.b;function jM(n){let t=JM(n);if(!t){Ye={tab:"acc",miss:!0},Zn();return}let[e,i]=Ul[Sr.acc];ie.acc=ie.acc.filter(s=>!KM(s,t)),i!=null&&(t.col=i,ie.acc.push(t),ie.acc.length>bs&&ie.acc.shift()),Ye={room:t.room,tab:"acc",name:i==null?"\u044F\u043A \u0443 \u043A\u0456\u043C\u043D\u0430\u0442\u0456":e,len:t.b-t.a-.06},Ba(),Nr(),Zn()}function Ba(){Bt.set(Dp,ie)}function tm(n){if(!n)return;let[t,e]=Qp(le)[Sr[le]],i=ie[le];e==null?delete i[n.name]:i[n.name]=e,Ye={room:n.name,tab:le,name:t},Ba(),le==="floors"?Pl():Nr(),Zn()}var du={};function QM(n){if(du[n])return du[n];let t=Iu(n).image,e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=Math.min(t.width,t.height)*(n.startsWith("tile")||n==="stone"?.75:.32);return i.drawImage(t,0,0,s,s,0,0,64,64),du[n]=e.toDataURL()}function op(n,t){return n==="ceil"?"background:"+(t==null?"#fdfcf9":bi(t)):t==null?"background:repeating-linear-gradient(135deg,#fff 0 6px,#e9e6e0 6px 12px)":n==="walls"?"background:"+bi(t):`background:url(${QM(t)}) center/cover`}function em(){let n=Yn&&le==="ceil"&&Qt!=="walk";Si.position.y=we*Sn.scale.y+.02,Si.visible!==n&&(Si.visible=n,gn())}function Zn(){let n=j("paintbar");if(n.hidden=!Yn,em(),!Yn)return;if(n.querySelectorAll("[data-pt]").forEach(h=>h.classList.toggle("on",h.dataset.pt===le)),n.classList.toggle("calc",le==="calc"||le==="vars"),j("bPaint").classList.toggle("on",Yn),le==="calc"){j("paintReset").hidden=!0,Au();return}if(le==="vars"){j("paintReset").hidden=!0,ba();return}let t=le==="acc",e=Qp(le),i=t?"walls":le;j("paintSw").innerHTML=e.map(([h,u],d)=>`<button class="sw${d===Sr[le]?" on":""}" data-b="${d}"><i style="${op(i,u)}"></i><span>${t&&u==null?"\u041F\u0440\u0438\u0431\u0440\u0430\u0442\u0438":h}</span></button>`).join(""),j("paintSw").querySelectorAll("[data-b]").forEach(h=>h.addEventListener("click",()=>{Sr[le]=+h.dataset.b,Ye=null,Zn()}));let s=Object.keys(ie.walls).length+Object.keys(ie.floors).length+Object.keys(ie.ceil).length+ie.acc.length;if(j("paintReset").hidden=!s,j("bPaint").classList.toggle("on",Yn),t){j("paintRooms").innerHTML=ie.acc.length?ie.acc.map((d,f)=>`<button class="rc" data-acc="${f}"><i style="background:${bi(d.col)}"></i>${d.room} \xB7 ${Eu(d.b-d.a-.06)} \u043C<b class="x">\xD7</b></button>`).join(""):'<span class="rnote">\u0410\u043A\u0446\u0435\u043D\u0442\u043D\u0438\u0445 \u0441\u0442\u0456\u043D \u0449\u0435 \u043D\u0435\u043C\u0430\u0454 \u2014 \u043E\u0434\u043D\u0430 \u044F\u0441\u043A\u0440\u0430\u0432\u0430 \u0441\u0442\u0456\u043D\u0430 \u043E\u0436\u0438\u0432\u043B\u044F\u0454 \u043A\u0456\u043C\u043D\u0430\u0442\u0443, \u0440\u0435\u0448\u0442\u0430 \u043B\u0438\u0448\u0430\u044E\u0442\u044C\u0441\u044F \u0441\u043F\u043E\u043A\u0456\u0439\u043D\u0438\u043C\u0438</span>',j("paintRooms").querySelectorAll("[data-acc]").forEach(d=>d.addEventListener("click",()=>{let f=ie.acc.splice(+d.dataset.acc,1)[0];Ye={room:f.room,tab:"acc",name:"\u044F\u043A \u0443 \u043A\u0456\u043C\u043D\u0430\u0442\u0456",len:f.b-f.a-.06},Ba(),Nr(),Zn()}));let[h,u]=e[Sr.acc];j("paintMsg").innerHTML=Ye&&Ye.tab==="acc"?Ye.miss?Qt==="plan"?"\u0423 \xAB\u041F\u043B\u0430\u043D\u0456\xBB \u0441\u0442\u0456\u043D \u043D\u0435 \u0432\u0438\u0434\u043D\u043E \u2014 \u043F\u0435\u0440\u0435\u0439\u0434\u0456\u0442\u044C \u0443 \xAB\u0411\u0443\u0434\u0438\u043D\u043E\u0447\u043E\u043A\xBB \u0447\u0438 \xAB\u041F\u0440\u043E\u0433\u0443\u043B\u044F\u043D\u043A\u0443\xBB":"\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u0441\u0430\u043C\u0435 \u0441\u0442\u0456\u043D\u0438 \u043A\u0456\u043C\u043D\u0430\u0442\u0438":`<b>${Ye.room}</b> \u2014 \u0441\u0442\u0456\u043D\u0430 ${Eu(Ye.len)} \u043C: ${Ye.name.toLowerCase()}`:u==null?"\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u043E\u0457 \u0441\u0442\u0456\u043D\u0438 \u2014 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u0457\u0439 \u043A\u043E\u043B\u0456\u0440 \u043A\u0456\u043C\u043D\u0430\u0442\u0438":`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043E\u0434\u043D\u0456\u0454\u0457 \u0441\u0442\u0456\u043D\u0438, \u0449\u043E\u0431 \u0437\u0440\u043E\u0431\u0438\u0442\u0438 \u043B\u0438\u0448\u0435 \u0457\u0457 \xAB${h}\xBB`;return}let r=wt.rooms.filter(h=>le!=="floors"?h.name!=="\u0411\u0430\u043B\u043A\u043E\u043D":!0);j("paintRooms").innerHTML=r.map(h=>{let u=ie[le][h.name];return`<button class="rc" data-room="${h.name}"><i style="${op(le,u==null?null:u)}"></i>${h.name}</button>`}).join(""),j("paintRooms").querySelectorAll("[data-room]").forEach(h=>h.addEventListener("click",()=>tm(wt.rooms.find(u=>u.name===h.dataset.room))));let[a,o]=e[Sr[le]],l={walls:"\u0441\u0442\u0456\u043D\u0438",floors:"\u043F\u0456\u0434\u043B\u043E\u0433\u0443",ceil:"\u0441\u0442\u0435\u043B\u044E"}[le],c=le==="ceil"&&Qt!=="walk"?" \xB7 \u0437\u043D\u0438\u0437\u0443 \u2014 \u0443 \xAB\u041F\u0440\u043E\u0433\u0443\u043B\u044F\u043D\u0446\u0456\xBB":"";j("paintMsg").innerHTML=Ye&&Ye.tab===le?`<b>${Ye.room}</b> \u2014 ${{walls:"\u0441\u0442\u0456\u043D\u0438",floors:"\u043F\u0456\u0434\u043B\u043E\u0433\u0430",ceil:"\u0441\u0442\u0435\u043B\u044F"}[le]}: ${Ye.name.toLowerCase()}${c}`:o==null?`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043A\u0456\u043C\u043D\u0430\u0442\u0438 \u2014 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 ${l} ${le==="ceil"?"\u0431\u0456\u043B\u043E\u044E":"\u044F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"}`:le==="ceil"?`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043A\u0456\u043C\u043D\u0430\u0442\u0438 \u2014 \u0441\u0442\u0435\u043B\u044F \xAB${a}\xBB`:`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043A\u0456\u043C\u043D\u0430\u0442\u0438, \u0449\u043E\u0431 \u0437\u0440\u043E\u0431\u0438\u0442\u0438 ${l} \xAB${a}\xBB`}function tb(n,t){On.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Be.setFromCamera(On,se),Be.layers.mask=se.layers.mask;let e=Be.intersectObjects(Zp(),!1).find(s=>s.distance>.05&&s.distance<60);Be.layers.set(0);let i=null;if(e)i=e.point.clone(),e.face&&i.add(e.face.normal.clone().transformDirection(e.object.matrixWorld).multiplyScalar(.08));else{let s=new R;Be.ray.intersectPlane(Pa,s)&&(i=s)}if(le!=="vars"){if(le==="acc"){jM(e);return}if(le==="ceil"){let s=new R,r=new In(new R(0,-1,0),we*Sn.scale.y);Be.ray.intersectPlane(r,s)&&(!e||Be.ray.origin.distanceTo(s)<e.distance+.01)&&(i=s)}if(le==="calc"){let s=i&&Ia(i.x,i.z);Hi=s?s.name:null,Zn();let r=s&&j("paintSw").querySelector(`[data-room="${s.name}"]`);r&&r.scrollIntoView({inline:"center",block:"nearest"});return}i&&tm(Ia(i.x,i.z))}}function Nl(n){Yn=n,n&&ji&&Oa(!1),Ll(),document.body.classList.toggle("painting",n),j("bPaint").classList.toggle("on",n),Zn()}j("bPaint").addEventListener("click",()=>Nl(!Yn));j("paintDone").addEventListener("click",()=>Nl(!1));j("paintReset").addEventListener("click",()=>{ie={walls:{},floors:{},ceil:{},acc:[]},Ye=null,Ba(),Nr(),Pl(),Zn()});j("paintbar").querySelectorAll("[data-pt]").forEach(n=>n.addEventListener("click",()=>{le=n.dataset.pt,Ye=null,Zn()}));var nm="paintVars."+qi,wu=8,Ze=Bt.get(nm,[]);if(Jt.get("pvars"))try{Ze=JSON.parse(Jt.get("pvars"))}catch{Ze=[]}Ze=(Array.isArray(Ze)?Ze:[]).filter(n=>n&&n.set).map((n,t)=>({id:n.id||"v"+t,n:n.n||t+1,t:+n.t||Date.now(),set:Bu(n.set)})).slice(0,wu);var yr=null,gs=null,fl=n=>JSON.stringify([n.walls,n.floors,n.ceil,n.acc].map(t=>Array.isArray(t)?t:Object.keys(t).sort().map(e=>[e,t[e]]))),lp=()=>Bt.set(nm,Ze),pl={};function eb(n){if(pl[n])return pl[n];try{let t=document.createElement("canvas");t.width=t.height=1;let e=t.getContext("2d");e.drawImage(Iu(n).image,0,0,1,1);let i=e.getImageData(0,0,1,1).data;return pl[n]=`rgb(${i[0]},${i[1]},${i[2]})`}catch{return pl[n]="#c9b18f"}}function cp(n){let t=Et.wall.color.getHex(),e=.08,i=0,s=0;for(let o of wt.rooms)for(let l of o.rects)i=Math.max(i,l[2]),s=Math.max(s,l[3]);let r=o=>{let l=n.floors[o.name];if(l&&Ra[l])return l;let c=_r.find(h=>h.id===tn);return tn==="raw"?"concrete":c.wall?c.floors[o.name]||c.floors[o.floorAs]||"oak":o.floor},a="";for(let o of wt.rooms){let l=o.name==="\u0411\u0430\u043B\u043A\u043E\u043D"?14276303:typeof n.walls[o.name]=="number"?n.walls[o.name]:t,c=.42;for(let[h,u,d,f]of o.rects){a+=`<rect x="${h+e}" y="${u+e}" width="${d-h-2*e}" height="${f-u-2*e}" fill="${eb(r(o))}"/>`,a+=`<rect x="${h+e+c/2}" y="${u+e+c/2}" width="${Math.max(0,d-h-2*e-c)}" height="${Math.max(0,f-u-2*e-c)}" fill="none" stroke="${bi(l)}" stroke-width="${c}"/>`;let g=n.ceil[o.name];typeof g=="number"&&(a+=`<circle cx="${(h+d)/2}" cy="${(u+f)/2}" r="0.42" fill="${bi(g)}" stroke="#fff" stroke-width="0.12"/>`)}}for(let o of n.acc){let l=o.c+o.s*.3;a+=o.ax==="x"?`<line x1="${l}" y1="${o.a}" x2="${l}" y2="${o.b}" stroke="${bi(o.col)}" stroke-width="0.5" stroke-linecap="round"/>`:`<line x1="${o.a}" y1="${l}" x2="${o.b}" y2="${l}" stroke="${bi(o.col)}" stroke-width="0.5" stroke-linecap="round"/>`}return`<svg viewBox="-0.1 -0.1 ${i+.2} ${s+.2}" preserveAspectRatio="xMidYMid meet"><rect x="-0.1" y="-0.1" width="${i+.2}" height="${s+.2}" fill="#5b5f66" rx="0.3"/>${a}</svg>`}function nb(n){let t=[...new Set([...Object.values(n.walls),...n.acc.map(r=>r.col)])].map(Tu).filter(r=>r!=="\u0421\u0432\u0456\u0439"),e=wt.rooms[0].name,i=n.floors[e]&&(Hu.find(([,r])=>r===n.floors[e])||[])[0];return[t.slice(0,3).join(", ")+(t.length>3?` +${t.length-3}`:""),i].filter(Boolean).join(" \xB7 ")||"\u044F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"}var ib=n=>{let t=new Date(n);return t.getDate()+" "+["\u0441\u0456\u0447","\u043B\u044E\u0442","\u0431\u0435\u0440","\u043A\u0432\u0456\u0442","\u0442\u0440\u0430\u0432","\u0447\u0435\u0440\u0432","\u043B\u0438\u043F","\u0441\u0435\u0440\u043F","\u0432\u0435\u0440","\u0436\u043E\u0432\u0442","\u043B\u0438\u0441\u0442","\u0433\u0440\u0443\u0434"][t.getMonth()]};function hp(n){ie=Bu(JSON.parse(JSON.stringify(n))),Ba(),Nr(),Pl()}function ba(){let n=fl(ie),t=Ze.find(a=>fl(a.set)===n),e=Ze.length>=wu,i=a=>`<button class="card vcard${t===a?" on":""}" data-v="${a.id}">${cp(a.set)}
    <b>\u0412\u0430\u0440\u0456\u0430\u043D\u0442 ${a.n}${t===a?" <small>\u0437\u0430\u0440\u0430\u0437</small>":""}<span class="x" data-del="${a.id}">\xD7</span></b><span>${nb(a.set)}</span><span class="dim">${ib(a.t)}</span></button>`;j("paintSw").innerHTML=(t?"":`<button class="card vcard vnew${e?" off":""}" id="varSave">${cp(ie)}<b>\uFF0B \u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438</b><span>${e?"\u043C\u0456\u0441\u0446\u044F \u043D\u0435\u043C\u0430\u0454 \u2014 \u0432\u0438\u0434\u0430\u043B\u0456\u0442\u044C \u043E\u0434\u0438\u043D":"\u043F\u043E\u0442\u043E\u0447\u043D\u0456 \u043A\u043E\u043B\u044C\u043E\u0440\u0438"}</span></button>`)+Ze.map(i).join(""),j("paintSw").querySelectorAll("[data-v]").forEach(a=>a.addEventListener("click",o=>{let l=Ze.find(c=>c.id===a.dataset.v);if(l){if(o.target.dataset.del){Ze=Ze.filter(c=>c!==l),lp(),gs=`\xAB\u0412\u0430\u0440\u0456\u0430\u043D\u0442 ${l.n}\xBB \u0432\u0438\u0434\u0430\u043B\u0435\u043D\u043E`,ba();return}l!==t&&(Ze.some(c=>fl(c.set)===n)||(yr=JSON.parse(JSON.stringify(ie))),hp(l.set),gs=`<b>\u0412\u0430\u0440\u0456\u0430\u043D\u0442 ${l.n}</b> \u043D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0456 \u2014 \u0442\u043E\u0440\u043A\u0430\u0439\u0442\u0435\u0441\u044C \u043A\u0430\u0440\u0442\u043E\u043A \u043F\u043E \u0447\u0435\u0440\u0437\u0456, \u0449\u043E\u0431 \u043F\u043E\u0440\u0456\u0432\u043D\u044F\u0442\u0438`,ba())}}));let s=j("varSave");s&&s.addEventListener("click",()=>{if(e)return;let a=Ze.reduce((o,l)=>Math.max(o,l.n),0)+1;Ze.push({id:"v"+Date.now().toString(36),n:a,t:Date.now(),set:JSON.parse(JSON.stringify(ie))}),lp(),yr=null,gs=`\u0417\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E \u044F\u043A <b>\u0412\u0430\u0440\u0456\u0430\u043D\u0442 ${a}</b> \u2014 \u0442\u0435\u043F\u0435\u0440 \u0437\u043C\u0456\u043D\u044E\u0439\u0442\u0435 \u043A\u043E\u043B\u044C\u043E\u0440\u0438, \u0430 \u0446\u0435\u0439 \u043B\u0438\u0448\u0438\u0442\u044C\u0441\u044F`,ba()});let r=[];yr&&fl(yr)!==n&&r.push('<button class="rc" id="varUndo">\u21A9 \u042F\u043A \u0431\u0443\u043B\u043E (\u043D\u0435\u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u0435)</button>'),t&&r.push('<button class="rc" id="varNew">\uFF0B \u041D\u043E\u0432\u0438\u0439 \u0432\u0430\u0440\u0456\u0430\u043D\u0442 \u0437 \u0446\u044C\u043E\u0433\u043E</button>'),r.push(`<span class="rnote">${Ze.length} \u0437 ${wu} \xB7 \u043A\u043E\u0436\u043D\u0435 \u043F\u043B\u0430\u043D\u0443\u0432\u0430\u043D\u043D\u044F \u043C\u0430\u0454 \u0441\u0432\u043E\u0457 \u0432\u0430\u0440\u0456\u0430\u043D\u0442\u0438</span>`),j("paintRooms").innerHTML=r.join(""),j("varUndo")&&j("varUndo").addEventListener("click",()=>{hp(yr),yr=null,gs="\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u043E \u0442\u0435, \u0449\u043E \u0431\u0443\u043B\u043E \u0434\u043E \u0432\u0430\u0440\u0456\u0430\u043D\u0442\u0456\u0432",ba()}),j("varNew")&&j("varNew").addEventListener("click",()=>{le="walls",Ye=null,gs=null,Zn()}),j("paintMsg").innerHTML=gs||(Ze.length?t?`\u041D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0456 \u2014 <b>\u0412\u0430\u0440\u0456\u0430\u043D\u0442 ${t.n}</b>. \u0417\u043C\u0456\u043D\u0456\u0442\u044C \u0449\u043E\u0441\u044C \u0443 \xAB\u0421\u0442\u0456\u043D\u0430\u0445\xBB \u0447\u0438 \xAB\u041F\u0456\u0434\u043B\u043E\u0437\u0456\xBB \u2014 \u0456 \u0437\u0431\u0435\u0440\u0435\u0436\u0456\u0442\u044C \u044F\u043A \u043D\u043E\u0432\u0438\u0439`:"\u041F\u043E\u0442\u043E\u0447\u043D\u0456 \u043A\u043E\u043B\u044C\u043E\u0440\u0438 \u0449\u0435 \u043D\u0435 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u0456 \u2014 \xAB\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438\xBB, \u0449\u043E\u0431 \u043D\u0435 \u0437\u0430\u0433\u0443\u0431\u0438\u0442\u0438":"\u0417\u0431\u0435\u0440\u0435\u0436\u0456\u0442\u044C \u043A\u0456\u043B\u044C\u043A\u0430 \u0432\u0430\u0440\u0456\u0430\u043D\u0442\u0456\u0432 \u0440\u0435\u043C\u043E\u043D\u0442\u0443 \u0439 \u043F\u0435\u0440\u0435\u043C\u0438\u043A\u0430\u0439\u0442\u0435 \u0457\u0445 \u043E\u0434\u043D\u0438\u043C \u0434\u043E\u0442\u0438\u043A\u043E\u043C"),gs=null}Nr();var sb=new Set(["\u0412\u0430\u043D\u043D\u0430","\u0422\u0443\u0430\u043B\u0435\u0442"]),up=9,rb=n=>n.type==="door"?[0,2.1]:n.type==="balcony"?[0,wt.winTop]:[wt.winSill,wt.winTop];function dp(n,t){for(let e of wt.walls){let i=e.axis==="x"?t:n,s=e.axis==="x"?n:t;if(i>e.t1-1e-4&&i<e.t2+1e-4&&s>e.from&&s<e.to)return{hole:(e.holes||[]).find(r=>s>r.a&&s<r.b)||null}}for(let e of wt.fixtures)if(e.type==="vent"){let[i,s,r,a]=e.r;if(n>i&&n<r&&t>s&&t<a)return{hole:null}}return null}var fu=new Map;function im(n){if(fu.has(n))return fu.get(n);let t=wt.height,e=.01,i={len:0,net:0,gross:0,plinth:0,pts:[]},s=(a,o)=>n.rects.some(([l,c,h,u])=>a>l&&a<h&&o>c&&o<u),r=[];for(let[a,o,l,c]of n.rects)r.push([a,o,a,c,-1,0],[l,o,l,c,1,0],[a,o,l,o,0,-1],[a,c,l,c,0,1]);for(let a of wt.fixtures)if(a.type==="vent"){let[o,l,c,h]=a.r;r.push([o,l,o,h,1,0,1],[c,l,c,h,-1,0,1],[o,l,c,l,0,1,1],[o,h,c,h,0,-1,1])}for(let[a,o,l,c,h,u,d]of r){let f=Math.hypot(l-a,c-o),g=Math.round(f/e);for(let x=0;x<g;x++){let m=(x+.5)/g,p=a+(l-a)*m,S=o+(c-o)*m;if(!s(p-h*.01,S-u*.01)||s(p+h*.01,S+u*.01)!==!!d||dp(p-h*.01,S-u*.01))continue;let _=dp(p+h*.06,S+u*.06);if(!_)continue;let[v,D]=_.hole?rb(_.hole):[0,0],A=t-(D-v),P=f/g;i.len+=P,i.gross+=t*P,i.net+=A*P,_.hole||(i.plinth+=P),i.pts.push(h?["x",p,-h,S,A*P]:["z",S,-u,p,A*P])}}return i.floor=n.area||n.rects.reduce((a,[o,l,c,h])=>a+(c-o)*(h-l),0),fu.set(n,i),i}var Hi=null,xs=+Bt.get("calcCoats",2)||2,ln=n=>n.toFixed(1).replace(".",","),Tu=n=>{let t=Ul.find(([,e])=>e===n);return t?t[0]:"\u0421\u0432\u0456\u0439"};function fp(n){let t=Math.floor(n/9),e=Math.ceil(Math.max(0,n-t*9)/2.5-1e-6);return e>=3&&(t++,e=0),[t&&`${t} \xD7 9 \u043B`,e&&`${e} \xD7 2,5 \u043B`].filter(Boolean).join(" + ")||"\u2014"}function sm(){let n=Et.wall.color.getHex(),t=new Map,e=new Map,i=0,s=0,r=0,a=0,o=0,l=new Map;return{rooms:wt.rooms.map(h=>{let u=im(h),d=h.name==="\u0411\u0430\u043B\u043A\u043E\u043D",f=sb.has(h.name),g=ie.walls[h.name],x=typeof g=="number"?g:n,m=Np({room:h.name,as:h.floorAs,key:h.floor}),p=(Hu.find(([,A])=>A===m)||["\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"])[0],S=m==="herring"?.12:/^tile|stone/.test(m)?.1:.07,_=e.get(p)||{area:0,buy:0};_.area+=u.floor,_.buy+=u.floor*(1+S),e.set(p,_),o+=u.floor;let v={r:h,s:u,bal:d,wet:f,base:x,own:typeof g=="number",fname:p,acc:[]};if(d)return v;s+=u.floor;{let A=typeof ie.ceil[h.name]=="number"?ie.ceil[h.name]:null;l.set(A,(l.get(A)||0)+u.floor)}if(f)return a+=u.net,v;i+=u.net,r+=u.plinth;let D=0;for(let A of ie.acc){if(A.room!==h.name)continue;let P=u.pts.reduce((U,[w,y,L,F,H])=>w===A.ax&&L===A.s&&Math.abs(y-A.c)<.1&&F>A.a&&F<A.b?U+H:U,0);P>0&&(v.acc.push([A.col,P]),D+=P,t.set(A.col,(t.get(A.col)||0)+P))}return t.set(x,(t.get(x)||0)+u.net-D),v}),colours:t,floors:e,walls:i,ceil:s,ceils:l,plinth:r,tiles:a,floorAll:o,styleWall:n}}function Au(){let n=sm(),t=s=>`<i style="background:${bi(s)}"></i>`;j("paintSw").innerHTML=n.rooms.map(({r:s,s:r,bal:a,wet:o,base:l,fname:c,acc:h})=>`<button class="card${Hi===s.name?" on":""}" data-room="${s.name}">
    <b>${a?"":t(l)}${s.name}</b>
    ${a?"":`<span>${o?"\u041F\u043B\u0438\u0442\u043A\u0430":"\u0421\u0442\u0456\u043D\u0438"} <em>${ln(r.net)} \u043C\xB2</em></span>`}
    ${h.length?`<span>${h.map(([u])=>t(u)).join("")}\u0430\u043A\u0446\u0435\u043D\u0442 <em>${ln(h.reduce((u,[,d])=>u+d,0))} \u043C\xB2</em></span>`:""}
    <span>${c==="\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"?"\u041F\u0456\u0434\u043B\u043E\u0433\u0430":c} <em>${ln(r.floor)} \u043C\xB2</em></span>
    ${a||o?"":`<span>\u041F\u043B\u0456\u043D\u0442\u0443\u0441 <em>${ln(r.plinth)} \u043C</em></span>`}
  </button>`).join(""),j("paintSw").querySelectorAll("[data-room]").forEach(s=>s.addEventListener("click",()=>{Hi=Hi===s.dataset.room?null:s.dataset.room,Au()}));let e=[`<button class="rc" id="calcCoats"><b>${xs}</b>&nbsp;${xs===1?"\u0448\u0430\u0440":"\u0448\u0430\u0440\u0438"} \u27F3</button>`];for(let[s,r]of[...n.colours].sort((a,o)=>o[1]-a[1]))r>.05&&e.push(`<span class="rc">${t(s)}${s===n.styleWall&&!Object.values(ie.walls).includes(s)?"\u041A\u043E\u043B\u0456\u0440 \u0441\u0442\u0438\u043B\u044E":Tu(s)} \xB7 ${ln(r)} \u043C\xB2 \u2192 ${fp(r*xs/up)}</span>`);for(let[s,r]of[...n.ceils].sort((a,o)=>o[1]-a[1]))e.push(`<span class="rc"><i style="background:${s==null?"#fff":bi(s)}"></i>\u0421\u0442\u0435\u043B\u044F ${s==null?"\u0431\u0456\u043B\u0430":"\xAB"+Tu(s)+"\xBB"} \xB7 ${ln(r)} \u043C\xB2 \u2192 ${fp(r*xs/up)}</span>`);for(let[s,r]of n.floors)s!=="\u0421\u0442\u044F\u0436\u043A\u0430"&&e.push(`<span class="rc"><i class="fl"></i>${s==="\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"?"\u041F\u0456\u0434\u043B\u043E\u0433\u0430":s} \xB7 ${ln(r.buy)} \u043C\xB2 \u0456\u0437 \u0437\u0430\u043F\u0430\u0441\u043E\u043C</span>`);e.push(`<span class="rc"><i class="pl"></i>\u041F\u043B\u0456\u043D\u0442\u0443\u0441 \xB7 ${Math.ceil(n.plinth*1.05/2.5)} \xD7 2,5 \u043C</span>`),n.tiles&&e.push(`<span class="rc"><i class="fl"></i>\u041F\u043B\u0438\u0442\u043A\u0430 \u043D\u0430 \u0441\u0442\u0456\u043D\u0438 \xB7 ${ln(n.tiles*1.1)} \u043C\xB2 \u0456\u0437 \u0437\u0430\u043F\u0430\u0441\u043E\u043C</span>`),j("paintRooms").innerHTML=e.join(""),j("calcCoats").addEventListener("click",()=>{xs=xs%3+1,Bt.set("calcCoats",xs),Au()});let i=Hi&&n.rooms.find(s=>s.r.name===Hi);if(i&&!i.bal){let{s}=i,r=s.gross-s.net;j("paintMsg").innerHTML=`<b>${Hi}</b>: \u0441\u0442\u0456\u043D\u0438 ${ln(s.len)} \u043C \u043F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443 \xD7 ${Eu(wt.height)} \u043C = ${ln(s.gross)} \u043C\xB2, \u043C\u0456\u043D\u0443\u0441 \u0432\u0456\u043A\u043D\u0430 \u0439 \u0434\u0432\u0435\u0440\u0456 ${ln(r)} \u043C\xB2 \u2192 <b>${ln(s.net)} \u043C\xB2</b>`}else j("paintMsg").innerHTML=i?`<b>${Hi}</b>: \u043F\u0456\u0434\u043B\u043E\u0433\u0430 ${ln(i.s.floor)} \u043C\xB2`:`\u041F\u0456\u0434 \u0444\u0430\u0440\u0431\u0443 <b>${ln(n.walls)} \u043C\xB2</b> \u0441\u0442\u0456\u043D (\u0431\u0435\u0437 \u0432\u0456\u043A\u043E\u043D \u0456 \u0434\u0432\u0435\u0440\u0435\u0439) \xB7 \u0441\u0442\u0435\u043B\u044F ${ln(n.ceil)} \u043C\xB2 \xB7 \u043F\u0456\u0434\u043B\u043E\u0433\u0430 ${ln(n.floorAll)} \u043C\xB2`}var ab=Cr.map(n=>{let t=document.createElement("div");return t.className="lbl",t.innerHTML=`${n.name}<small>${n.area.toFixed(2).replace(".",",")} \u043C\xB2</small>`,j("labels").appendChild(t),t}),cn=new R;function ob(){let n=Qt!=="walk"&&j("bLabels").classList.contains("on");if(Cr.forEach((t,e)=>{let i=ab[e];if(!n){i.style.display="none";return}if(cn.copy(t.pos).project(se),cn.z>1){i.style.display="none";return}i.style.display="",i.style.transform=`translate(${(cn.x+1)/2*innerWidth}px,${(1-cn.y)/2*innerHeight}px) translate(-50%,-50%)`}),Qt==="walk"){let t=wt.rooms.find(e=>e.rects.some(([i,s,r,a])=>Ct.x>=i&&Ct.x<=r&&Ct.z>=s&&Ct.z<=a));j("where").textContent=t?t.name:""}else j("where").textContent=""}document.querySelectorAll("[data-mode]").forEach(n=>n.addEventListener("click",()=>Il(n.dataset.mode)));j("bWalls").addEventListener("click",()=>{Gi=!Gi,Bt.set("low",Gi),j("bWalls").classList.toggle("on",Gi),Ou(),em()});j("bFinish").addEventListener("click",()=>{j("sunp").hidden=!0,fM()});j("bSun").addEventListener("click",Ea);j("bLight").addEventListener("click",()=>{$n=!$n,Bt.set("evening",$n),bn()});j("bLabels").addEventListener("click",()=>{j("bLabels").classList.toggle("on"),Bt.set("labels",j("bLabels").classList.contains("on"))});function rm(n){Ir=n,Da.visible=n,Bt.set("power",n),j("bPower").classList.toggle("on",n),j("legend").hidden=!n,Nn&&(Nn.visible=!n),Me.visible=!qn&&!n,Pp(),gn(!0)}j("bPower").addEventListener("click",()=>rm(!Ir));j("bDims").addEventListener("click",()=>{Mr=!Mr,Dl.visible=Mr,Bt.set("dims",Mr),j("bDims").classList.toggle("on",Mr)});(Bt.get("power",!1)||Jt.get("power"))&&rm(!0);(Bt.get("dims",!1)||Jt.get("dims"))&&j("bDims").click();j("legend").innerHTML=Object.values(Uu).filter((n,t,e)=>e.findIndex(i=>i.c===n.c&&i.h===n.h)===t).map(n=>`<div><i style="background:#${n.c.toString(16).padStart(6,"0")}"></i>${n.name.replace("\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E","\u0420\u043E\u0437\u0435\u0442\u043A\u0438 \u043A\u0443\u0445\u043D\u0456").replace("\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430","\u0420\u043E\u0437\u0435\u0442\u043A\u0430")}<em>${n.note}</em></div>`).join("");j("bMore").addEventListener("click",()=>j("panel").classList.add("open"));j("close").addEventListener("click",()=>j("panel").classList.remove("open"));j("bWalls").classList.toggle("on",Gi);j("bLabels").classList.toggle("on",Bt.get("labels",!0));function lb(){let n=(window.CHANGELOG||[]).slice().sort((i,s)=>s.day-i.day);j("diary").innerHTML=n.map(i=>`<div class="entry"><span class="d">\u0414\u0415\u041D\u042C ${i.day} \xB7 ${i.date.split("-").reverse().join(".")}</span><b>${i.title}</b><p>${i.text}</p></div>`).join(""),n.length&&(j("dayline").textContent=`\u0414\u0435\u043D\u044C ${n[0].day} \xB7 \u0449\u043E\u0440\u0430\u043D\u043A\u0443 \u0449\u043E\u0441\u044C \u043D\u043E\u0432\u0435`);let t=Zf?Zf.version():"";t&&(j("foot").textContent=`\u0412\u0435\u0440\u0441\u0456\u044F ${t} \xB7 \u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0456\u044F Claude`);let e=Cr.reduce((i,s)=>i+s.area*(s.name==="\u0411\u0430\u043B\u043A\u043E\u043D"?.3:1),0);j("facts").innerHTML=Cr.map(i=>`<div class="row"><span>${i.name}</span><b>${i.area.toFixed(2).replace(".",",")} \u043C\xB2</b></div>`).join("")+`<div class="row sum"><span>\u0420\u0430\u0437\u043E\u043C (\u0431\u0430\u043B\u043A\u043E\u043D \xD7 0,3)</span><b>${e.toFixed(1).replace(".",",")} \u043C\xB2</b></div><div class="row"><span>\u0417\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u043C</span><b>${wt.officialArea} \u043C\xB2</b></div>`}function am(){Ne.setSize(innerWidth,innerHeight,!1),se.aspect=innerWidth/innerHeight,Qt==="doll"&&(ce.dist=Math.max(ce.dist,se.aspect<1?17:13)),gn()}addEventListener("resize",am);Il(Qt);bn();yu();lb();Ei();Jt.get("tapeon")&&Oa(!0);Jt.get("painton")&&(Jt.get("ptab")&&(le=Jt.get("ptab")),Nl(!0));qi==="closet"&&(document.querySelector(".title p").textContent="77,3 \u043C\xB2 \xB7 \u0434\u0432\u0456 \u043A\u0456\u043C\u043D\u0430\u0442\u0438 \xB7 \u0437 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u043E\u044E");Jt.get("dist")&&(ce.dist=+Jt.get("dist"));var pp=performance.now(),Ru=0,_s=16,Cu=0;function cb(n){++Ru<6||(_s+=(Math.min(n,100)-_s)*.08,!(++Cu<45)&&(Cu=0,Yi!=="high"&&(_s>24&&Mn>.6?(hu=Mn*.97,Mn=Math.max(.6,Mn*.87),Bt.set("movePR",Mn),_s=18):_s>30&&Yi==="auto"&&!Es&&++om>=3?(Bt.set("autoLite",!0),Vu("auto")):_s<17.8&&Mn<hu-.02&&(Mn=Math.min(hu,Mn*1.07),Bt.set("movePR",Mn)))))}var om=0;function Vu(n,t){Yi=n,t||(Bt.set("q",n),n!=="auto"&&Bt.set("autoLite",!1)),Es=n==="lite"||n==="auto"&&Bt.get("autoLite",!1),n==="high"?Mn=vl:n==="lite"&&(Mn=Math.min(Mn,1)),om=0,_s=16,Cu=0,document.querySelectorAll("[data-q]").forEach(e=>e.classList.toggle("on",e.dataset.q===n)),j("qNote").textContent=n==="auto"?Es?"\u0410\u0432\u0442\u043E: \u043F\u043B\u0430\u043D\u0448\u0435\u0442\u0443 \u0431\u0443\u043B\u043E \u0432\u0430\u0436\u043A\u043E, \u0442\u043E\u0436 \u0443\u0432\u0456\u043C\u043A\u043D\u0435\u043D\u043E \u043B\u0435\u0433\u0448\u0438\u0439 \u043C\u0430\u043B\u044E\u043D\u043E\u043A.":"\u0410\u0432\u0442\u043E: \u043F\u043E\u043A\u0438 \u0440\u0443\u0445\u0430\u0454\u0448\u0441\u044F \u2014 \u043C\u0430\u043B\u044E\u043D\u043E\u043A \u0442\u0440\u043E\u0445\u0438 \u043F\u0440\u043E\u0441\u0442\u0456\u0448\u0438\u0439, \u0437\u0443\u043F\u0438\u043D\u0438\u0448\u0441\u044F \u2014 \u0441\u0442\u0430\u0454 \u0447\u0456\u0442\u043A\u0438\u043C. \u0421\u0430\u043C\u0435 \u043F\u0456\u0434\u043B\u0430\u0448\u0442\u043E\u0432\u0443\u0454\u0442\u044C\u0441\u044F \u043F\u0456\u0434 \u043F\u043B\u0430\u043D\u0448\u0435\u0442.":n==="lite"?"\u041B\u0435\u0433\u043A\u0430: \u0431\u0435\u0437 \u0432\u0456\u0434\u0431\u043B\u0438\u0441\u043A\u0456\u0432 \u0456 \u043C'\u044F\u043A\u043E\u0433\u043E \u0441\u0432\u0456\u0442\u043B\u0430 \u0437 \u0432\u0456\u043A\u043E\u043D \u2014 \u0434\u043B\u044F \u0441\u043B\u0430\u0431\u043A\u043E\u0433\u043E \u043F\u043B\u0430\u043D\u0448\u0435\u0442\u0430 \u0430\u0431\u043E \u0449\u043E\u0431 \u043C\u0435\u043D\u0448\u0435 \u0433\u0440\u0456\u0432\u0441\u044F.":"\u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0430: \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u0441\u043F\u0440\u043E\u0449\u0443\u0454\u0442\u044C\u0441\u044F \u043D\u0430\u0432\u0456\u0442\u044C \u0443 \u0440\u0443\u0441\u0456.",bn()}document.querySelectorAll("[data-q]").forEach(n=>n.addEventListener("click",()=>Vu(n.dataset.q)));var lm=0;function cm(n){requestAnimationFrame(cm);let t=n-pp,e=Math.min(.05,t/1e3);pp=n;let i=ai.size>0||!!Fn;if(Qt==="walk"){let r=0,a=0;if(Fn&&(r=Fn.x,a=Fn.y),(si.has("w")||si.has("ArrowUp"))&&(a=-1),(si.has("s")||si.has("ArrowDown"))&&(a=1),(si.has("a")||si.has("ArrowLeft"))&&(r=-1),(si.has("d")||si.has("ArrowRight"))&&(r=1),r||a){Ct.goal=null,_l(),i=!0;let o=1.6*e,l=Math.sin(Ct.yaw),c=Math.cos(Ct.yaw);ip((c*r-l*a)*o,(l*r+c*a)*o),Ct.bob+=e*9*Math.min(1,Math.hypot(r,a))}else if(Ct.goal){i=!0;let o=Ct.goal,l=o.x-Ct.x,c=o.z-Ct.z,h=Math.hypot(l,c),d=(Math.atan2(l,-c)-Ct.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(Ct.yaw+=d*Math.min(1,e*5),h<.15)Ct.goal=null,_l();else{let f=Math.min(h,1.4*e)*(Math.abs(d)>1.2?.3:1),g=Ct.x,x=Ct.z;ip(l/h*f,c/h*f),Ct.bob+=e*9,Math.hypot(Ct.x-g,Ct.z-x)<f*.2?++o.stuck>20&&(Ct.goal=null,_l()):o.stuck=0}}}else Qt==="doll"&&!ai.size&&!ji&&!Yn&&Jt.get("still")==null&&hb(n)&&(ce.yaw+=e*.04,i=!0);nM(e)&&(i=!0,ml=!0),i&&(pu=n);let s=n-pu<200?Mn:mp();if(Math.abs(s-yl)>.01&&(yl=s,Ne.setPixelRatio(s),vs=Math.max(vs,1)),!i&&vs<=0){Ru=0;return}vs>0&&vs--,i?cb(t):Ru=0,AM(),ml&&(Ne.shadowMap.needsUpdate=!0,ml=!1),Ne.render(Ue,se),lm++,ob(),FM(!i),YM(),DM()}var hm=0;Ts.addEventListener("pointerdown",()=>hm=performance.now());var hb=n=>n-hm>8e3;Vu(Yi,!0);requestAnimationFrame(cm);setInterval(()=>Bt.set("yaw",ce.yaw),5e3);window.__kv={estimate:sm,vars:()=>Ze,paintSet:()=>ie,survey:im,setTape:Oa,setTapeKind:Kp,tapes:()=>hn,areas:()=>un,areaTap:Jp,setMode:Il,walker:Ct,orbit:ce,solids:Pe,P:wt,openables:Ji,stats:()=>({calls:Ne.info.render.calls,tris:Ne.info.render.triangles,geos:Ne.info.memory.geometries,tex:Ne.info.memory.textures,progs:Ne.info.programs.length,frames:lm,free:(n,t)=>!wr(n,t),pr:yl,movePR:Mn,quality:Yi,lite:Es}),invalidate:gn,renderer:Ne,scene:Ue,sun:Je};})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
