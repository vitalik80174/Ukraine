(()=>{var Zp=0,zu=1,Jp=2;var ef=1,Nh=2,ui=3,jn=0,Ve=1,Ze=2,Li=0,Ws=1,fo=2,ku=3,po=4,Kp=5,es=100,jp=101,Qp=102,tm=103,em=104,nm=200,im=201,sm=202,rm=203,lc=204,cc=205,am=206,om=207,lm=208,cm=209,hm=210,um=211,dm=212,fm=213,pm=214,hc=0,uc=1,dc=2,$s=3,fc=4,pc=5,mc=6,gc=7,nf=0,mm=1,gm=2,Di=0,xm=1,_m=2,vm=3,ym=4,Mm=5,bm=6,Fh=7;var sf=300,Zs=301,Js=302,xc=303,_c=304,qo=306,Ks=1e3,is=1001,vc=1002,cn=1003,Sm=1004;var Ia=1005;var Zn=1006,Al=1007;var ss=1008;var pi=1009,rf=1010,af=1011,Yr=1012,Oh=1013,rs=1014,Jn=1015,ca=1016,Bh=1017,zh=1018,js=1020,of=35902,lf=1021,cf=1022,En=1023,hf=1024,uf=1025,Xs=1026,Qs=1027,kh=1028,Hh=1029,df=1030,Vh=1031;var Gh=1033,oo=33776,lo=33777,co=33778,ho=33779,yc=35840,Mc=35841,bc=35842,Sc=35843,Ec=36196,wc=37492,Tc=37496,Ac=37808,Rc=37809,Cc=37810,Ic=37811,Pc=37812,Lc=37813,Dc=37814,Uc=37815,Nc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,kc=37821,uo=36492,Hc=36494,Vc=36495,ff=36283,Gc=36284,Wc=36285,Xc=36286;var mo=2300,qc=2301,Rl=2302,Hu=2400,Vu=2401,Gu=2402;var Em=3200,wm=3201;var pf=0,Tm=1,Ii="",qe="srgb",lr="srgb-linear",Yo="linear",ge="srgb";var Ss=7680;var Wu=519,Am=512,Rm=513,Cm=514,mf=515,Im=516,Pm=517,Lm=518,Dm=519,Yc=35044;var Xu="300 es",di=2e3,go=2001,Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,Hr=Math.PI/180,tr=180/Math.PI;function Kn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Ye(n,t,e){return Math.max(t,Math.min(e,n))}function Wh(n,t){return(n%t+t)%t}function Um(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Nm(n,t,e){return n!==t?(e-n)/(t-n):0}function Vr(n,t,e){return(1-e)*n+e*t}function Fm(n,t,e,i){return Vr(n,t,1-Math.exp(-e*i))}function Om(n,t=1){return t-Math.abs(Wh(n,t*2)-t)}function Bm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function zm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function km(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Hm(n,t){return n+Math.random()*(t-n)}function Vm(n){return n*(.5-Math.random())}function Gm(n){n!==void 0&&(qu=n);let t=qu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wm(n){return n*Hr}function Xm(n){return n*tr}function qm(n){return(n&n-1)===0&&n!==0}function Ym(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $m(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zm(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var In={DEG2RAD:Hr,RAD2DEG:tr,generateUUID:Kn,clamp:Ye,euclideanModulo:Wh,mapLinear:Um,inverseLerp:Nm,lerp:Vr,damp:Fm,pingpong:Om,smoothstep:Bm,smootherstep:zm,randInt:km,randFloat:Hm,randFloatSpread:Vm,seededRandom:Gm,degToRad:Wm,radToDeg:Xm,isPowerOfTwo:qm,ceilPowerOfTwo:Ym,floorPowerOfTwo:$m,setQuaternionFromProperEuler:Zm,normalize:pe,denormalize:Vn},bt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],S=s[1],_=s[4],v=s[7],D=s[2],C=s[5],I=s[8];return r[0]=a*x+o*S+l*D,r[3]=a*m+o*_+l*C,r[6]=a*p+o*v+l*I,r[1]=c*x+h*S+u*D,r[4]=c*m+h*_+u*C,r[7]=c*p+h*v+u*I,r[2]=d*x+f*S+g*D,r[5]=d*m+f*_+g*C,r[8]=d*p+f*v+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new Yt;function gf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jm(){let n=xo("canvas");return n.style.display="block",n}var Yu={};function zr(n){n in Yu||(Yu[n]=!0,console.warn(n))}function Km(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function jm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(n.r=fi(n.r),n.g=fi(n.g),n.b=fi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(n.r=qs(n.r),n.g=qs(n.g),n.b=qs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ii?Yo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $u=[.64,.33,.3,.6,.15,.06],Zu=[.2126,.7152,.0722],Ju=[.3127,.329],Ku=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[lr]:{primaries:$u,whitePoint:Ju,transfer:Yo,toXYZ:Ku,fromXYZ:ju,luminanceCoefficients:Zu,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:$u,whitePoint:Ju,transfer:ge,toXYZ:Ku,fromXYZ:ju,luminanceCoefficients:Zu,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}});var Es,$c=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=xo("canvas")),Es.width=t.width,Es.height=t.height;let i=Es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t0=0,_o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Il(s[a].image)):r.push(Il(s[a]))}else r=Il(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Il(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?$c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var e0=0,mn=class n extends Ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=is,s=is,r=Zn,a=ss,o=En,l=pi,c=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Kn(),this.name="",this.source=new _o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ks:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ks:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=sf;mn.DEFAULT_ANISOTROPY=1;var he=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,D=(p+1)/2,C=(h+d)/4,I=(u+x)/4,U=(g+m)/4;return _>v&&_>D?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=C/i,r=I/i):v>D?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=C/s,r=U/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=I/r,s=U/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends Ui{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new _o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Zc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},vo=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jc=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,S=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let D=Math.sqrt(_),C=Math.atan2(D,p*S);m=Math.sin(m*C)/D,o=Math.sin(o*C)/D}let v=o*S;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new A,Qu=new Gn,gi=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pa.copy(i.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),La.subVectors(this.max,Rr),ws.subVectors(t.a,Rr),Ts.subVectors(t.b,Rr),As.subVectors(t.c,Rr),Ei.subVectors(Ts,ws),wi.subVectors(As,Ts),$i.subVectors(ws,As);let e=[0,-Ei.z,Ei.y,0,-wi.z,wi.y,0,-$i.z,$i.y,Ei.z,0,-Ei.x,wi.z,0,-wi.x,$i.z,0,-$i.x,-Ei.y,Ei.x,0,-wi.y,wi.x,0,-$i.y,$i.x,0];return!Ll(e,ws,Ts,As,La)||(e=[1,0,0,0,1,0,0,0,1],!Ll(e,ws,Ts,As,La))?!1:(Da.crossVectors(Ei,wi),e=[Da.x,Da.y,Da.z],Ll(e,ws,Ts,As,La))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new A,new A,new A,new A,new A,new A,new A,new A],Bn=new A,Pa=new gi,ws=new A,Ts=new A,As=new A,Ei=new A,wi=new A,$i=new A,Rr=new A,La=new A,Da=new A,Zi=new A;function Ll(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Zi.fromArray(n,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=i.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var n0=new gi,Cr=new A,Dl=new A,Ni=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):n0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Cr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(Dl)),this.expandByPoint(Cr.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},oi=new A,Ul=new A,Ua=new A,Ti=new A,Nl=new A,Na=new A,Fl=new A,$r=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ul.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ua),o=Ti.dot(this.direction),l=-Ti.dot(Ua),c=Ti.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ul).addScaledVector(Ua,d),f}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){Nl.subVectors(e,t),Na.subVectors(i,t),Fl.crossVectors(Nl,Na);let a=this.direction.dot(Fl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,t);let l=o*this.direction.dot(Na.crossVectors(Ti,Na));if(l<0)return null;let c=o*this.direction.dot(Nl.cross(Ti));if(c<0||l+c>a)return null;let h=-o*Ti.dot(Fl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i0,t,s0)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ai.crossVectors(i,bn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ai.crossVectors(i,bn)),Ai.normalize(),Fa.crossVectors(bn,Ai),s[0]=Ai.x,s[4]=Fa.x,s[8]=bn.x,s[1]=Ai.y,s[5]=Fa.y,s[9]=bn.y,s[2]=Ai.z,s[6]=Fa.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],S=i[3],_=i[7],v=i[11],D=i[15],C=s[0],I=s[4],U=s[8],w=s[12],y=s[1],L=s[5],F=s[9],H=s[13],$=s[2],j=s[6],V=s[10],rt=s[14],X=s[3],nt=s[7],ct=s[11],Pt=s[15];return r[0]=a*C+o*y+l*$+c*X,r[4]=a*I+o*L+l*j+c*nt,r[8]=a*U+o*F+l*V+c*ct,r[12]=a*w+o*H+l*rt+c*Pt,r[1]=h*C+u*y+d*$+f*X,r[5]=h*I+u*L+d*j+f*nt,r[9]=h*U+u*F+d*V+f*ct,r[13]=h*w+u*H+d*rt+f*Pt,r[2]=g*C+x*y+m*$+p*X,r[6]=g*I+x*L+m*j+p*nt,r[10]=g*U+x*F+m*V+p*ct,r[14]=g*w+x*H+m*rt+p*Pt,r[3]=S*C+_*y+v*$+D*X,r[7]=S*I+_*L+v*j+D*nt,r[11]=S*U+_*F+v*V+D*ct,r[15]=S*w+_*H+v*rt+D*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,_=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,v=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,D=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,C=e*S+i*_+s*v+r*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return t[0]=S*I,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*I,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*I,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*I,t[4]=_*I,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*I,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*I,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*I,t[8]=v*I,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*I,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*I,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*I,t[12]=D*I,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*I,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*I,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,S=l*c,_=l*h,v=l*u,D=i.x,C=i.y,I=i.z;return s[0]=(1-(x+p))*D,s[1]=(f+v)*D,s[2]=(g-_)*D,s[3]=0,s[4]=(f-v)*C,s[5]=(1-(d+p))*C,s[6]=(m+S)*C,s[7]=0,s[8]=(g+_)*I,s[9]=(m-S)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Rs.set(s[0],s[1],s[2]).length(),a=Rs.set(s[4],s[5],s[6]).length(),o=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let c=1/r,h=1/a,u=1/o;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=di){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(o===di)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===go)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=di){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h,g,x;if(o===di)g=(a+r)*u,x=-2*u;else if(o===go)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rs=new A,zn=new Qt,i0=new A(0,0,0),s0=new A(1,1,1),Ai=new A,Fa=new A,bn=new A,td=new Qt,ed=new Gn,Qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(td,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r0=0,nd=new A,Cs=new Gn,li=new Qt,Oa=new A,Ir=new A,a0=new A,o0=new Gn,id=new A(1,0,0),sd=new A(0,1,0),rd=new A(0,0,1),ad={type:"added"},l0={type:"removed"},Is={type:"childadded",child:null},Ol={type:"childremoved",child:null},Oe=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new A,e=new Qn,i=new Gn,s=new A(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Yt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(sd,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return nd.copy(t).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(sd,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Oa.copy(t):Oa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Ir,Oa,this.up):li.lookAt(Oa,Ir,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(li),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ad),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l0),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ad),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,a0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,o0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Oe.DEFAULT_UP=new A(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new A,ci=new A,Bl=new A,hi=new A,Ps=new A,Ls=new A,od=new A,zl=new A,kl=new A,Hl=new A,Vl=new he,Gl=new he,Wl=new he,Pi=class n{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){kn.subVectors(s,e),ci.subVectors(i,e),Bl.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(ci),l=kn.dot(Bl),c=ci.dot(ci),h=ci.dot(Bl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Vl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(t,e),Gl.fromBufferAttribute(t,i),Wl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Wl,r.z),a}static isFrontFacing(t,e,i,s){return kn.subVectors(i,e),ci.subVectors(t,e),kn.cross(ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),kn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,i),Ls.subVectors(r,i),zl.subVectors(t,i);let l=Ps.dot(zl),c=Ls.dot(zl);if(l<=0&&c<=0)return e.copy(i);kl.subVectors(t,s);let h=Ps.dot(kl),u=Ls.dot(kl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Ps,a);Hl.subVectors(t,r);let f=Ps.dot(Hl),g=Ls.dot(Hl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ls,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return od.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(od,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Xl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Wh(t,1),e=Ye(e,0,1),i=Ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xl(a,r,t+1/3),this.g=Xl(a,r,t),this.b=Xl(a,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=qe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let i=xf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ae.fromWorkingColorSpace(en.copy(this),t),Math.round(Ye(en.r*255,0,255))*65536+Math.round(Ye(en.g*255,0,255))*256+Math.round(Ye(en.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(en.copy(this),e);let i=en.r,s=en.g,r=en.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=qe){ae.fromWorkingColorSpace(en.copy(this),t);let e=en.r,i=en.g,s=en.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Ba);let i=Vr(Ri.h,Ba.h,e),s=Vr(Ri.s,Ba.s,e),r=Vr(Ri.l,Ba.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Vt;Vt.NAMES=xf;var c0=0,xi=class extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Kn(),this.name="",this.blending=Ws,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lc&&(i.blendSrc=this.blendSrc),this.blendDst!==cc&&(i.blendDst=this.blendDst),this.blendEquation!==es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ue=class extends xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new A,za=new bt,Je=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Vn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yc&&(t.usage=this.usage),t}};var yo=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mo=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},h0=0,Rn=new Qt,ql=new Oe,Ds=new A,Sn=new gi,Pr=new gi,He=new A,Ne=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gf(t)?Mo:yo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(Sn.min,Pr.min),Sn.expandByPoint(He),He.addVectors(Sn.max,Pr.max),Sn.expandByPoint(He)):(Sn.expandByPoint(Pr.min),Sn.expandByPoint(Pr.max))}Sn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)He.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),He.add(Ds)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new A,l[U]=new A;let c=new A,h=new A,u=new A,d=new bt,f=new bt,g=new bt,x=new A,m=new A;function p(U,w,y){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[U].add(x),o[w].add(x),o[y].add(x),l[U].add(m),l[w].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let U=0,w=S.length;U<w;++U){let y=S[U],L=y.start,F=y.count;for(let H=L,$=L+F;H<$;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new A,v=new A,D=new A,C=new A;function I(U){D.fromBufferAttribute(s,U),C.copy(D);let w=o[U];_.copy(w),_.sub(D.multiplyScalar(D.dot(w))).normalize(),v.crossVectors(C,w);let L=v.dot(l[U])<0?-1:1;a.setXYZW(U,_.x,_.y,_.z,L)}for(let U=0,w=S.length;U<w;++U){let y=S[U],L=y.start,F=y.count;for(let H=L,$=L+F;H<$;H+=3)I(t.getX(H+0)),I(t.getX(H+1)),I(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ld=new Qt,Ji=new $r,ka=new Ni,cd=new A,Ha=new A,Va=new A,Ga=new A,Yl=new A,Wa=new A,hd=new A,Xa=new A,St=class extends Oe{constructor(t=new Ne,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Yl.fromBufferAttribute(u,t),a?Wa.addScaledVector(Yl,h):Wa.addScaledVector(Yl.sub(e),h))}e.add(Wa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(ka.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(ka,cd)===null||Ji.origin.distanceToSquared(cd)>(t.far-t.near)**2))&&(ld.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(ld),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,D=_;v<D;v+=3){let C=o.getX(v),I=o.getX(v+1),U=o.getX(v+2);s=qa(this,p,t,i,c,h,u,C,I,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=qa(this,a,t,i,c,h,u,S,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,D=_;v<D;v+=3){let C=v,I=v+1,U=v+2;s=qa(this,p,t,i,c,h,u,C,I,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=m,_=m+1,v=m+2;s=qa(this,a,t,i,c,h,u,S,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function u0(n,t,e,i,s,r,a,o){let l;if(t.side===Ve?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===jn,o),l===null)return null;Xa.copy(o),Xa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Xa);return c<e.near||c>e.far?null:{distance:c,point:Xa.clone(),object:n}}function qa(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ha),n.getVertexPosition(l,Va),n.getVertexPosition(c,Ga);let h=u0(n,t,e,i,Ha,Va,Ga,hd);if(h){let u=new A;Pi.getBarycoord(hd,Ha,Va,Ga,u),s&&(h.uv=Pi.getInterpolatedAttribute(s,o,l,c,u,new bt)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,o,l,c,u,new bt)),a&&(h.normal=Pi.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new A,materialIndex:0};Pi.getNormal(Ha,Va,Ga,d.normal),h.face=d,h.barycoord=u}return h}var Ie=class n extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function g(x,m,p,S,_,v,D,C,I,U,w){let y=v/I,L=D/U,F=v/2,H=D/2,$=C/2,j=I+1,V=U+1,rt=0,X=0,nt=new A;for(let ct=0;ct<V;ct++){let Pt=ct*L-H;for(let Ht=0;Ht<j;Ht++){let Kt=Ht*y-F;nt[x]=Kt*S,nt[m]=Pt*_,nt[p]=$,c.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[p]=C>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Ht/I),u.push(1-ct/U),rt+=1}}for(let ct=0;ct<U;ct++)for(let Pt=0;Pt<I;Pt++){let Ht=d+Pt+j*ct,Kt=d+Pt+j*(ct+1),J=d+(Pt+1)+j*(ct+1),lt=d+(Pt+1)+j*ct;l.push(Ht,Kt,lt),l.push(Kt,J,lt),X+=6}o.addGroup(f,X,w),f+=X,d+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=er(n[e]);for(let s in i)t[s]=i[s]}return t}function d0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _f(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var f0={clone:er,merge:ln},p0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p0,this.fragmentShader=m0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=d0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},bo=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new A,ud=new bt,dd=new bt,$e=class extends bo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,ud,dd),e.subVectors(dd,ud)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Ns=1,Kc=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Us,Ns,t,e);s.layers=this.layers,this.add(s);let r=new $e(Us,Ns,t,e);r.layers=this.layers,this.add(r);let a=new $e(Us,Ns,t,e);a.layers=this.layers,this.add(a);let o=new $e(Us,Ns,t,e);o.layers=this.layers,this.add(o);let l=new $e(Us,Ns,t,e);l.layers=this.layers,this.add(l);let c=new $e(Us,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===go)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},So=class extends mn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Zs,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jc=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new So(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:Li});r.uniforms.tEquirect.value=e;let a=new St(s,r),o=e.minFilter;return e.minFilter===ss&&(e.minFilter=Zn),new Kc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},$l=new A,g0=new A,x0=new Yt,Hn=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$l.subVectors(i,e).cross(g0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta($l),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||x0.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Ni,Ya=new A,Jr=class{constructor(t=new Hn,e=new Hn,i=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],S=s[13],_=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-f,v-p).normalize(),i[1].setComponents(l+r,d+c,m+f,v+p).normalize(),i[2].setComponents(l+a,d+h,m+g,v+S).normalize(),i[3].setComponents(l-a,d-h,m-g,v-S).normalize(),i[4].setComponents(l-o,d-u,m-x,v-_).normalize(),e===di)i[5].setComponents(l+o,d+u,m+x,v+_).normalize();else if(e===go)i[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ya.x=s.normal.x>0?t.max.x:t.min.x,Ya.y=s.normal.y>0?t.max.y:t.min.y,Ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hn=class n extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*d-a;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-S,0),x.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let _=S+c*p,v=S+c*(p+1),D=S+1+c*(p+1),C=S+1+c*p;f.push(_,v,C),f.push(v,D,C)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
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
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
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
#endif`,xg=`struct PhysicalMaterial {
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
}`,_g=`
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rg=`#if defined( USE_POINTS_UV )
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
#endif`,Cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hg=`#ifdef USE_NORMALMAP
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
#endif`,Vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ix=`float getShadowMask() {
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
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vx=`uniform sampler2D t2D;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
}`,Tx=`#define DISTANCE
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
}`,Ax=`#define DISTANCE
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ux=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,Fx=`#define MATCAP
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
}`,Ox=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
}`,Wx=`#define TOON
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
}`,Xx=`#define TOON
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
}`,qx=`uniform float size;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,Jx=`uniform float rotation;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:v0,alphahash_pars_fragment:y0,alphamap_fragment:M0,alphamap_pars_fragment:b0,alphatest_fragment:S0,alphatest_pars_fragment:E0,aomap_fragment:w0,aomap_pars_fragment:T0,batching_pars_vertex:A0,batching_vertex:R0,begin_vertex:C0,beginnormal_vertex:I0,bsdfs:P0,iridescence_fragment:L0,bumpmap_pars_fragment:D0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:O0,color_fragment:B0,color_pars_fragment:z0,color_pars_vertex:k0,color_vertex:H0,common:V0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:$0,colorspace_fragment:Z0,colorspace_pars_fragment:J0,envmap_fragment:K0,envmap_common_pars_fragment:j0,envmap_pars_fragment:Q0,envmap_pars_vertex:tg,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:ag,lightmap_pars_fragment:og,lights_lambert_fragment:lg,lights_lambert_pars_fragment:cg,lights_pars_begin:hg,lights_toon_fragment:dg,lights_toon_pars_fragment:fg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:xg,lights_fragment_begin:_g,lights_fragment_maps:vg,lights_fragment_end:yg,logdepthbuf_fragment:Mg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:Eg,map_fragment:wg,map_pars_fragment:Tg,map_particle_fragment:Ag,map_particle_pars_fragment:Rg,metalnessmap_fragment:Cg,metalnessmap_pars_fragment:Ig,morphinstance_vertex:Pg,morphcolor_vertex:Lg,morphnormal_vertex:Dg,morphtarget_pars_vertex:Ug,morphtarget_vertex:Ng,normal_fragment_begin:Fg,normal_fragment_maps:Og,normal_pars_fragment:Bg,normal_pars_vertex:zg,normal_vertex:kg,normalmap_pars_fragment:Hg,clearcoat_normal_fragment_begin:Vg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Xg,opaque_fragment:qg,packing:Yg,premultiplied_alpha_fragment:$g,project_vertex:Zg,dithering_fragment:Jg,dithering_pars_fragment:Kg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:ex,shadowmap_vertex:nx,shadowmask_pars_fragment:ix,skinbase_vertex:sx,skinning_pars_vertex:rx,skinning_vertex:ax,skinnormal_vertex:ox,specularmap_fragment:lx,specularmap_pars_fragment:cx,tonemapping_fragment:hx,tonemapping_pars_fragment:ux,transmission_fragment:dx,transmission_pars_fragment:fx,uv_pars_fragment:px,uv_pars_vertex:mx,uv_vertex:gx,worldpos_vertex:xx,background_vert:_x,background_frag:vx,backgroundCube_vert:yx,backgroundCube_frag:Mx,cube_vert:bx,cube_frag:Sx,depth_vert:Ex,depth_frag:wx,distanceRGBA_vert:Tx,distanceRGBA_frag:Ax,equirect_vert:Rx,equirect_frag:Cx,linedashed_vert:Ix,linedashed_frag:Px,meshbasic_vert:Lx,meshbasic_frag:Dx,meshlambert_vert:Ux,meshlambert_frag:Nx,meshmatcap_vert:Fx,meshmatcap_frag:Ox,meshnormal_vert:Bx,meshnormal_frag:zx,meshphong_vert:kx,meshphong_frag:Hx,meshphysical_vert:Vx,meshphysical_frag:Gx,meshtoon_vert:Wx,meshtoon_frag:Xx,points_vert:qx,points_frag:Yx,shadow_vert:$x,shadow_frag:Zx,sprite_vert:Jx,sprite_frag:Kx},gt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},$n={basic:{uniforms:ln([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ln([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ln([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ln([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ln([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ln([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ln([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ln([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ln([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ln([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ln([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:ln([gt.common,gt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:ln([gt.lights,gt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};$n.physical={uniforms:ln([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var $a={r:0,b:0,g:0},ji=new Qn,jx=new Qt;function Qx(n,t,e,i,s,r,a){let o=new Vt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function x(S){let _=!1,v=g(S);v===null?p(o,l):v&&v.isColor&&(p(v,1),_=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===qo)?(h===void 0&&(h=new St(new Ie(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:er($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ji.copy(_.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(ji)),h.material.toneMapped=ae.getTransfer(v.colorSpace)!==ge,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new St(new hn(2,2),new wn({name:"BackgroundMaterial",uniforms:er($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ae.getTransfer(v.colorSpace)!==ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,_){S.getRGB($a,_f(n)),i.buffers.color.setClear($a.r,$a.g,$a.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:x,addToRenderList:m}}function t_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,L,F,H,$){let j=!1,V=u(H,F,L);r!==V&&(r=V,c(r.object)),j=f(y,H,F,$),j&&g(y,H,F,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(y,L,F,H),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,L,F){let H=F.wireframe===!0,$=i[y.id];$===void 0&&($={},i[y.id]=$);let j=$[L.id];j===void 0&&(j={},$[L.id]=j);let V=j[H];return V===void 0&&(V=d(l()),j[H]=V),V}function d(y){let L=[],F=[],H=[];for(let $=0;$<e;$++)L[$]=0,F[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:H,object:y,attributes:{},index:null}}function f(y,L,F,H){let $=r.attributes,j=L.attributes,V=0,rt=F.getAttributes();for(let X in rt)if(rt[X].location>=0){let ct=$[X],Pt=j[X];if(Pt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(Pt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(Pt=y.instanceColor)),ct===void 0||ct.attribute!==Pt||Pt&&ct.data!==Pt.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function g(y,L,F,H){let $={},j=L.attributes,V=0,rt=F.getAttributes();for(let X in rt)if(rt[X].location>=0){let ct=j[X];ct===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let Pt={};Pt.attribute=ct,ct&&ct.data&&(Pt.data=ct.data),$[X]=Pt,V++}r.attributes=$,r.attributesNum=V,r.index=H}function x(){let y=r.newAttributes;for(let L=0,F=y.length;L<F;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){let F=r.newAttributes,H=r.enabledAttributes,$=r.attributeDivisors;F[y]=1,H[y]===0&&(n.enableVertexAttribArray(y),H[y]=1),$[y]!==L&&(n.vertexAttribDivisor(y,L),$[y]=L)}function S(){let y=r.newAttributes,L=r.enabledAttributes;for(let F=0,H=L.length;F<H;F++)L[F]!==y[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function _(y,L,F,H,$,j,V){V===!0?n.vertexAttribIPointer(y,L,F,$,j):n.vertexAttribPointer(y,L,F,H,$,j)}function v(y,L,F,H){x();let $=H.attributes,j=F.getAttributes(),V=L.defaultAttributeValues;for(let rt in j){let X=j[rt];if(X.location>=0){let nt=$[rt];if(nt===void 0&&(rt==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),rt==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){let ct=nt.normalized,Pt=nt.itemSize,Ht=t.get(nt);if(Ht===void 0)continue;let Kt=Ht.buffer,J=Ht.type,lt=Ht.bytesPerElement,It=J===n.INT||J===n.UNSIGNED_INT||nt.gpuType===Oh;if(nt.isInterleavedBufferAttribute){let mt=nt.data,Ft=mt.stride,Ot=nt.offset;if(mt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<X.locationSize;Gt++)p(X.location+Gt,mt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Gt=0;Gt<X.locationSize;Gt++)m(X.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,Kt);for(let Gt=0;Gt<X.locationSize;Gt++)_(X.location+Gt,Pt/X.locationSize,J,ct,Ft*lt,(Ot+Pt/X.locationSize*Gt)*lt,It)}else{if(nt.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)p(X.location+mt,nt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let mt=0;mt<X.locationSize;mt++)m(X.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Kt);for(let mt=0;mt<X.locationSize;mt++)_(X.location+mt,Pt/X.locationSize,J,ct,Pt*lt,Pt/X.locationSize*mt*lt,It)}}else if(V!==void 0){let ct=V[rt];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(X.location,ct);break;case 3:n.vertexAttrib3fv(X.location,ct);break;case 4:n.vertexAttrib4fv(X.location,ct);break;default:n.vertexAttrib1fv(X.location,ct)}}}}S()}function D(){U();for(let y in i){let L=i[y];for(let F in L){let H=L[F];for(let $ in H)h(H[$].object),delete H[$];delete L[F]}delete i[y]}}function C(y){if(i[y.id]===void 0)return;let L=i[y.id];for(let F in L){let H=L[F];for(let $ in H)h(H[$].object),delete H[$];delete L[F]}delete i[y.id]}function I(y){for(let L in i){let F=i[L];if(F[y.id]===void 0)continue;let H=F[y.id];for(let $ in H)h(H[$].object),delete H[$];delete F[y.id]}}function U(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function e_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function n_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==En&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let U=I===ca&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==pi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Jn&&!U)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:D,maxSamples:C}}function i_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Hn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,_=S*4,v=p.clippingState||null;l.value=v,v=h(g,d,_,f);for(let D=0;D!==_;++D)v[D]=e[D];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(S,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function s_(n){let t=new WeakMap;function e(a,o){return o===xc?a.mapping=Zs:o===_c&&(a.mapping=Js),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===xc||o===_c)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new jc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Eo=class extends bo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vs=4,fd=[.125,.215,.35,.446,.526,.582],ns=20,Zl=new Eo,pd=new Vt,Jl=null,Kl=0,jl=0,Ql=!1,ts=(1+Math.sqrt(5))/2,Fs=1/ts,md=[new A(-ts,Fs,0),new A(ts,Fs,0),new A(-Fs,0,ts),new A(Fs,0,ts),new A(0,ts,-Fs),new A(0,ts,Fs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],nr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jl,Kl,jl),this._renderer.xr.enabled=Ql,t.scissorTest=!1,Za(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zs||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:ca,format:En,colorSpace:lr,depthBuffer:!1},s=gd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r_(r)),this._blurMaterial=a_(r,t,e)}return s}_compileMaterial(t){let e=new St(this._lodPlanes[0],t);this._renderer.compile(e,Zl)}_sceneToCubeUV(t,e,i,s){let o=new $e(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(pd),h.toneMapping=Di,h.autoClear=!1;let f=new Ue({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new St(new Ie,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(pd),x=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Za(s,S*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Zs||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new St(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Za(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Zl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=md[(s-r-1)%md.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new St(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ns-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ns;m>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);let p=[],S=0;for(let I=0;I<ns;++I){let U=I/x,w=Math.exp(-U*U/2);p.push(w),I===0?S+=w:I<m&&(S+=2*w)}for(let I=0;I<p.length;I++)p[I]=p[I]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let v=this._sizeLods[s],D=3*v*(s>_-Vs?s-_+Vs:0),C=4*(this._cubeSize-v);Za(e,D,C,3*v,2*v),l.setRenderTarget(e),l.render(u,Zl)}};function r_(n){let t=[],e=[],i=[],s=n,r=n-Vs+1+fd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Vs?l=fd[a-n+Vs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let C=0;C<f;C++){let I=C%3*2/3-1,U=C>2?0:-1,w=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];S.set(w,x*g*C),_.set(d,m*g*C);let y=[C,C,C,C,C,C];v.set(y,p*g*C)}let D=new Ne;D.setAttribute("position",new Je(S,x)),D.setAttribute("uv",new Je(_,m)),D.setAttribute("faceIndex",new Je(v,p)),t.push(D),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function gd(n,t,e){let i=new mi(n,t,e);return i.texture.mapping=qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Za(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function a_(n,t,e){let i=new Float32Array(ns),s=new A(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function xd(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function _d(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function o_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===xc||l===_c,h=l===Zs||l===Js;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new nr(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new nr(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function l_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function c_(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let _=0,v=S.length;_<v;_+=3){let D=S[_+0],C=S[_+1],I=S[_+2];d.push(D,C,C,I,I,D)}}else if(g!==void 0){let S=g.array;x=g.version;for(let _=0,v=S.length/3-1;_<v;_+=3){let D=_+0,C=_+1,I=_+2;d.push(D,C,C,I,I,D)}}else return;let m=new(gf(d)?Mo:yo)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function h_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function u_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function d_(n,t,e){let i=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*D*4*u),I=new vo(C,v,D,u);I.type=Jn,I.needsUpdate=!0;let U=_*4;for(let y=0;y<u;y++){let L=m[y],F=p[y],H=S[y],$=v*D*4*y;for(let j=0;j<L.count;j++){let V=j*U;f===!0&&(s.fromBufferAttribute(L,j),C[$+V+0]=s.x,C[$+V+1]=s.y,C[$+V+2]=s.z,C[$+V+3]=0),g===!0&&(s.fromBufferAttribute(F,j),C[$+V+4]=s.x,C[$+V+5]=s.y,C[$+V+6]=s.z,C[$+V+7]=0),x===!0&&(s.fromBufferAttribute(H,j),C[$+V+8]=s.x,C[$+V+9]=s.y,C[$+V+10]=s.z,C[$+V+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new bt(v,D)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function f_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var wo=class extends mn{constructor(t,e,i,s,r,a,o,l,c,h=Xs){if(h!==Xs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Xs&&(i=rs),i===void 0&&h===Qs&&(i=js),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yf=new mn,vd=new wo(1,1),Mf=new vo,bf=new Jc,Sf=new So,yd=[],Md=[],bd=new Float32Array(16),Sd=new Float32Array(9),Ed=new Float32Array(4);function cr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=yd[s];if(r===void 0&&(r=new Float32Array(s),yd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $o(n,t){let e=Md[t];e===void 0&&(e=new Int32Array(t),Md[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function p_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function __(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Ed.set(i),n.uniformMatrix2fv(this.addr,!1,Ed),ze(e,i)}}function v_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Sd.set(i),n.uniformMatrix3fv(this.addr,!1,Sd),ze(e,i)}}function y_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;bd.set(i),n.uniformMatrix4fv(this.addr,!1,bd),ze(e,i)}}function M_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function w_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function A_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function C_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(vd.compareFunction=mf,r=vd):r=yf,e.setTexture2D(t||r,s)}function I_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||bf,s)}function P_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Sf,s)}function L_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Mf,s)}function D_(n){switch(n){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return x_;case 35674:return __;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return M_;case 35667:case 35671:return b_;case 35668:case 35672:return S_;case 35669:case 35673:return E_;case 5125:return w_;case 36294:return T_;case 36295:return A_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}function U_(n,t){n.uniform1fv(this.addr,t)}function N_(n,t){let e=cr(t,this.size,2);n.uniform2fv(this.addr,e)}function F_(n,t){let e=cr(t,this.size,3);n.uniform3fv(this.addr,e)}function O_(n,t){let e=cr(t,this.size,4);n.uniform4fv(this.addr,e)}function B_(n,t){let e=cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function z_(n,t){let e=cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function k_(n,t){let e=cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function H_(n,t){n.uniform1iv(this.addr,t)}function V_(n,t){n.uniform2iv(this.addr,t)}function G_(n,t){n.uniform3iv(this.addr,t)}function W_(n,t){n.uniform4iv(this.addr,t)}function X_(n,t){n.uniform1uiv(this.addr,t)}function q_(n,t){n.uniform2uiv(this.addr,t)}function Y_(n,t){n.uniform3uiv(this.addr,t)}function $_(n,t){n.uniform4uiv(this.addr,t)}function Z_(n,t,e){let i=this.cache,s=t.length,r=$o(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||yf,r[a])}function J_(n,t,e){let i=this.cache,s=t.length,r=$o(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bf,r[a])}function K_(n,t,e){let i=this.cache,s=t.length,r=$o(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Sf,r[a])}function j_(n,t,e){let i=this.cache,s=t.length,r=$o(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Mf,r[a])}function Q_(n){switch(n){case 5126:return U_;case 35664:return N_;case 35665:return F_;case 35666:return O_;case 35674:return B_;case 35675:return z_;case 35676:return k_;case 5124:case 35670:return H_;case 35667:case 35671:return V_;case 35668:case 35672:return G_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return j_}}var Qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=D_(e.type)}},th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q_(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},tc=/(\w+)(\])?(\[|\.)?/g;function wd(n,t){n.seq.push(t),n.map[t.id]=t}function tv(n,t,e){let i=n.name,s=i.length;for(tc.lastIndex=0;;){let r=tc.exec(i),a=tc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wd(e,c===void 0?new Qc(o,n,t):new th(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new eh(o),wd(e,u)),e=u}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);tv(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Td(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ev=37297,nv=0;function iv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ad=new Yt;function sv(n){ae._getMatrix(Ad,ae.workingColorSpace,n);let t=`mat3( ${Ad.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case Yo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+iv(n.getShaderSource(t),a)}else return s}function rv(n,t){let e=sv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function av(n,t){let e;switch(t){case xm:e="Linear";break;case _m:e="Reinhard";break;case vm:e="Cineon";break;case ym:e="ACESFilmic";break;case bm:e="AgX";break;case Fh:e="Neutral";break;case Mm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ja=new A;function ov(){ae.getLuminanceCoefficients(Ja);let n=Ja.x.toFixed(4),t=Ja.y.toFixed(4),e=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function cv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function hv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function kr(n){return n!==""}function Cd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Id(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(n){return n.replace(uv,fv)}var dv=new Map;function fv(n,t){let e=Jt[t];if(e===void 0){let i=dv.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nh(e)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(n){return n.replace(pv,mv)}function mv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ld(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function gv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ef?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Nh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function xv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zs:case Js:t="ENVMAP_TYPE_CUBE";break;case qo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _v(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Js&&(t="ENVMAP_MODE_REFRACTION"),t}function vv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nf:t="ENVMAP_BLENDING_MULTIPLY";break;case mm:t="ENVMAP_BLENDING_MIX";break;case gm:t="ENVMAP_BLENDING_ADD";break}return t}function yv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Mv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gv(e),c=xv(e),h=_v(e),u=vv(e),d=yv(e),f=lv(e),g=cv(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(kr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Di?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),a=nh(a),a=Cd(a,e),a=Id(a,e),o=nh(o),o=Cd(o,e),o=Id(o,e),a=Pd(a),o=Pd(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=S+m+a,v=S+p+o,D=Td(s,s.VERTEX_SHADER,_),C=Td(s,s.FRAGMENT_SHADER,v);s.attachShader(x,D),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),H=s.getShaderInfoLog(D).trim(),$=s.getShaderInfoLog(C).trim(),j=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,D,C);else{let rt=Rd(s,D,"vertex"),X=Rd(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+rt+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(H===""||$==="")&&(V=!1);V&&(L.diagnostics={runnable:j,programLog:F,vertexShader:{log:H,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(D),s.deleteShader(C),U=new Ys(s,x),w=hv(s,x)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,ev)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=C,this}var bv=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sh(t),e.set(t,i)),i}},sh=class{constructor(t){this.id=bv++,this.code=t,this.usedTimes=0}};function Sv(n,t,e,i,s,r,a){let o=new Zr,l=new ih,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,L,F,H){let $=F.fog,j=H.geometry,V=w.isMeshStandardMaterial?F.environment:null,rt=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),X=rt&&rt.mapping===qo?rt.image.height:null,nt=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pt=ct!==void 0?ct.length:0,Ht=0;j.morphAttributes.position!==void 0&&(Ht=1),j.morphAttributes.normal!==void 0&&(Ht=2),j.morphAttributes.color!==void 0&&(Ht=3);let Kt,J,lt,It;if(nt){let fe=$n[nt];Kt=fe.vertexShader,J=fe.fragmentShader}else Kt=w.vertexShader,J=w.fragmentShader,l.update(w),lt=l.getVertexShaderID(w),It=l.getFragmentShaderID(w);let mt=n.getRenderTarget(),Ft=n.state.buffers.depth.getReversed(),Ot=H.isInstancedMesh===!0,Gt=H.isBatchedMesh===!0,re=!!w.map,ee=!!w.matcap,xe=!!rt,R=!!w.aoMap,Bt=!!w.lightMap,Tt=!!w.bumpMap,vt=!!w.normalMap,ot=!!w.displacementMap,zt=!!w.emissiveMap,pt=!!w.metalnessMap,T=!!w.roughnessMap,M=w.anisotropy>0,W=w.clearcoat>0,Q=w.dispersion>0,it=w.iridescence>0,b=w.sheen>0,P=w.transmission>0,O=M&&!!w.anisotropyMap,B=W&&!!w.clearcoatMap,st=W&&!!w.clearcoatNormalMap,G=W&&!!w.clearcoatRoughnessMap,K=it&&!!w.iridescenceMap,at=it&&!!w.iridescenceThicknessMap,ft=b&&!!w.sheenColorMap,dt=b&&!!w.sheenRoughnessMap,Wt=!!w.specularMap,At=!!w.specularColorMap,yt=!!w.specularIntensityMap,N=P&&!!w.transmissionMap,ht=P&&!!w.thicknessMap,Z=!!w.gradientMap,tt=!!w.alphaMap,_t=w.alphaTest>0,Mt=!!w.alphaHash,Xt=!!w.extensions,_e=Di;w.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(_e=n.toneMapping);let Qe={shaderID:nt,shaderType:w.type,shaderName:w.name,vertexShader:Kt,fragmentShader:J,defines:w.defines,customVertexShaderID:lt,customFragmentShaderID:It,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&H._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&H.instanceColor!==null,instancingMorph:Ot&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:lr,alphaToCoverage:!!w.alphaToCoverage,map:re,matcap:ee,envMap:xe,envMapMode:xe&&rt.mapping,envMapCubeUVHeight:X,aoMap:R,lightMap:Bt,bumpMap:Tt,normalMap:vt,displacementMap:d&&ot,emissiveMap:zt,normalMapObjectSpace:vt&&w.normalMapType===Tm,normalMapTangentSpace:vt&&w.normalMapType===pf,metalnessMap:pt,roughnessMap:T,anisotropy:M,anisotropyMap:O,clearcoat:W,clearcoatMap:B,clearcoatNormalMap:st,clearcoatRoughnessMap:G,dispersion:Q,iridescence:it,iridescenceMap:K,iridescenceThicknessMap:at,sheen:b,sheenColorMap:ft,sheenRoughnessMap:dt,specularMap:Wt,specularColorMap:At,specularIntensityMap:yt,transmission:P,transmissionMap:N,thicknessMap:ht,gradientMap:Z,opaque:w.transparent===!1&&w.blending===Ws&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:_t,alphaHash:Mt,combine:w.combine,mapUv:re&&x(w.map.channel),aoMapUv:R&&x(w.aoMap.channel),lightMapUv:Bt&&x(w.lightMap.channel),bumpMapUv:Tt&&x(w.bumpMap.channel),normalMapUv:vt&&x(w.normalMap.channel),displacementMapUv:ot&&x(w.displacementMap.channel),emissiveMapUv:zt&&x(w.emissiveMap.channel),metalnessMapUv:pt&&x(w.metalnessMap.channel),roughnessMapUv:T&&x(w.roughnessMap.channel),anisotropyMapUv:O&&x(w.anisotropyMap.channel),clearcoatMapUv:B&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(w.sheenRoughnessMap.channel),specularMapUv:Wt&&x(w.specularMap.channel),specularColorMapUv:At&&x(w.specularColorMap.channel),specularIntensityMapUv:yt&&x(w.specularIntensityMap.channel),transmissionMapUv:N&&x(w.transmissionMap.channel),thicknessMapUv:ht&&x(w.thicknessMap.channel),alphaMapUv:tt&&x(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(vt||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!j.attributes.uv&&(re||tt),fog:!!$,useFog:w.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ft,skinning:H.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Ht,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:re&&w.map.isVideoTexture===!0&&ae.getTransfer(w.map.colorSpace)===ge,decodeVideoTextureEmissive:zt&&w.emissiveMap.isVideoTexture===!0&&ae.getTransfer(w.emissiveMap.colorSpace)===ge,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ze,flipSided:w.side===Ve,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||Gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)y.push(L),y.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(S(y,w),_(y,w),y.push(n.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function S(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function _(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let y=g[w.type],L;if(y){let F=$n[y];L=f0.clone(F.uniforms)}else L=w.uniforms;return L}function D(w,y){let L;for(let F=0,H=h.length;F<H;F++){let $=h[F];if($.cacheKey===y){L=$,++L.usedTimes;break}}return L===void 0&&(L=new Mv(n,y,w,r),h.push(L)),L}function C(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function I(w){l.remove(w)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:D,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:U}}function Ev(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function wv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Dd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ud(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||wv),i.length>1&&i.sort(d||Dd),s.length>1&&s.sort(d||Dd)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Tv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Ud,n.set(i,[a])):s>=r.length?(a=new Ud,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Av(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Vt};break;case"SpotLight":e={position:new A,direction:new A,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new A,halfWidth:new A,halfHeight:new A};break}return n[t.id]=e,e}}}function Rv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Cv=0;function Iv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Pv(n){let t=new Av,e=Rv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let s=new A,r=new Qt,a=new Qt;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,_=0,v=0,D=0,C=0,I=0;c.sort(Iv);for(let w=0,y=c.length;w<y;w++){let L=c[w],F=L.color,H=L.intensity,$=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*H,u+=F.g*H,d+=F.b*H;else if(L.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(L.sh.coefficients[V],H);I++}else if(L.isDirectionalLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let rt=L.shadow,X=e.get(L);X.shadowIntensity=rt.intensity,X.shadowBias=rt.bias,X.shadowNormalBias=rt.normalBias,X.shadowRadius=rt.radius,X.shadowMapSize=rt.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=L.shadow.matrix,S++}i.directional[f]=V,f++}else if(L.isSpotLight){let V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(F).multiplyScalar(H),V.distance=$,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[x]=V;let rt=L.shadow;if(L.map&&(i.spotLightMap[D]=L.map,D++,rt.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[x]=rt.matrix,L.castShadow){let X=e.get(L);X.shadowIntensity=rt.intensity,X.shadowBias=rt.bias,X.shadowNormalBias=rt.normalBias,X.shadowRadius=rt.radius,X.shadowMapSize=rt.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=j,v++}x++}else if(L.isRectAreaLight){let V=t.get(L);V.color.copy(F).multiplyScalar(H),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=V,m++}else if(L.isPointLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let rt=L.shadow,X=e.get(L);X.shadowIntensity=rt.intensity,X.shadowBias=rt.bias,X.shadowNormalBias=rt.normalBias,X.shadowRadius=rt.radius,X.shadowMapSize=rt.mapSize,X.shadowCameraNear=rt.camera.near,X.shadowCameraFar=rt.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=L.shadow.matrix,_++}i.point[g]=V,g++}else if(L.isHemisphereLight){let V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(H),V.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let U=i.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==_||U.numSpotShadows!==v||U.numSpotMaps!==D||U.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+D-C,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=I,U.directionalLength=f,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=_,U.numSpotShadows=v,U.numSpotMaps=D,U.numLightProbes=I,i.version=Cv++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let _=c[p];if(_.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Nd(n){let t=new Pv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Lv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nd(n),t.set(s,[o])):r>=a.length?(o=new Nd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var rh=class extends xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ah=class extends xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
}`;function Nv(n,t,e){let i=new Jr,s=new bt,r=new bt,a=new he,o=new rh({depthPacking:wm}),l=new ah,c={},h=e.maxTextureSize,u={[jn]:Ve,[Ve]:jn,[Ze]:Ze},d=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Dv,fragmentShader:Uv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ne;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ef;let p=this.type;this.render=function(C,I,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let w=n.getRenderTarget(),y=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Li),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=p!==ui&&this.type===ui,$=p===ui&&this.type!==ui;for(let j=0,V=C.length;j<V;j++){let rt=C[j],X=rt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let nt=X.getFrameExtents();if(s.multiply(nt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,X.mapSize.y=r.y)),X.map===null||H===!0||$===!0){let Pt=this.type!==ui?{minFilter:cn,magFilter:cn}:{};X.map!==null&&X.map.dispose(),X.map=new mi(s.x,s.y,Pt),X.map.texture.name=rt.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let ct=X.getViewportCount();for(let Pt=0;Pt<ct;Pt++){let Ht=X.getViewport(Pt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),F.viewport(a),X.updateMatrices(rt,Pt),i=X.getFrustum(),v(I,U,X.camera,rt,this.type)}X.isPointLightShadow!==!0&&this.type===ui&&S(X,U),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,y,L)};function S(C,I){let U=t.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new mi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(I,null,U,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(I,null,U,f,x,null)}function _(C,I,U,w){let y=null,L=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)y=L;else if(y=U.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let F=y.uuid,H=I.uuid,$=c[F];$===void 0&&($={},c[F]=$);let j=$[H];j===void 0&&(j=y.clone(),$[H]=j,I.addEventListener("dispose",D)),y=j}if(y.visible=I.visible,y.wireframe=I.wireframe,w===ui?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=n.properties.get(y);F.light=U}return y}function v(C,I,U,w,y){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===ui)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let H=t.update(C),$=C.material;if(Array.isArray($)){let j=H.groups;for(let V=0,rt=j.length;V<rt;V++){let X=j[V],nt=$[X.materialIndex];if(nt&&nt.visible){let ct=_(C,nt,w,y);C.onBeforeShadow(n,C,I,U,H,ct,X),n.renderBufferDirect(U,null,H,ct,C,X),C.onAfterShadow(n,C,I,U,H,ct,X)}}}else if($.visible){let j=_(C,$,w,y);C.onBeforeShadow(n,C,I,U,H,j,null),n.renderBufferDirect(U,null,H,j,C,null),C.onAfterShadow(n,C,I,U,H,j,null)}}let F=C.children;for(let H=0,$=F.length;H<$;H++)v(F[H],I,U,w,y)}function D(C){C.target.removeEventListener("dispose",D);for(let U in c){let w=c[U],y=C.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var Fv={[hc]:uc,[dc]:mc,[fc]:gc,[$s]:pc,[uc]:hc,[mc]:dc,[gc]:fc,[pc]:$s};function Ov(n,t){function e(){let N=!1,ht=new he,Z=null,tt=new he(0,0,0,0);return{setMask:function(_t){Z!==_t&&!N&&(n.colorMask(_t,_t,_t,_t),Z=_t)},setLocked:function(_t){N=_t},setClear:function(_t,Mt,Xt,_e,Qe){Qe===!0&&(_t*=_e,Mt*=_e,Xt*=_e),ht.set(_t,Mt,Xt,_e),tt.equals(ht)===!1&&(n.clearColor(_t,Mt,Xt,_e),tt.copy(ht))},reset:function(){N=!1,Z=null,tt.set(-1,0,0,0)}}}function i(){let N=!1,ht=!1,Z=null,tt=null,_t=null;return{setReversed:function(Mt){if(ht!==Mt){let Xt=t.get("EXT_clip_control");ht?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let _e=_t;_t=null,this.setClear(_e)}ht=Mt},getReversed:function(){return ht},setTest:function(Mt){Mt?mt(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(Mt){Z!==Mt&&!N&&(n.depthMask(Mt),Z=Mt)},setFunc:function(Mt){if(ht&&(Mt=Fv[Mt]),tt!==Mt){switch(Mt){case hc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){_t!==Mt&&(ht&&(Mt=1-Mt),n.clearDepth(Mt),_t=Mt)},reset:function(){N=!1,Z=null,tt=null,_t=null,ht=!1}}}function s(){let N=!1,ht=null,Z=null,tt=null,_t=null,Mt=null,Xt=null,_e=null,Qe=null;return{setTest:function(fe){N||(fe?mt(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(fe){ht!==fe&&!N&&(n.stencilMask(fe),ht=fe)},setFunc:function(fe,Fn,si){(Z!==fe||tt!==Fn||_t!==si)&&(n.stencilFunc(fe,Fn,si),Z=fe,tt=Fn,_t=si)},setOp:function(fe,Fn,si){(Mt!==fe||Xt!==Fn||_e!==si)&&(n.stencilOp(fe,Fn,si),Mt=fe,Xt=Fn,_e=si)},setLocked:function(fe){N=fe},setClear:function(fe){Qe!==fe&&(n.clearStencil(fe),Qe=fe)},reset:function(){N=!1,ht=null,Z=null,tt=null,_t=null,Mt=null,Xt=null,_e=null,Qe=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,_=null,v=null,D=null,C=null,I=new Vt(0,0,0),U=0,w=!1,y=null,L=null,F=null,H=null,$=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,rt=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=rt>=1):X.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=rt>=2);let nt=null,ct={},Pt=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),Kt=new he().fromArray(Pt),J=new he().fromArray(Ht);function lt(N,ht,Z,tt){let _t=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(N,Mt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<Z;Xt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(ht+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return Mt}let It={};It[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc($s),Tt(!1),vt(zu),mt(n.CULL_FACE),R(Li);function mt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ot(N,ht){return u[N]!==ht?(n.bindFramebuffer(N,ht),u[N]=ht,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function Gt(N,ht){let Z=f,tt=!1;if(N){Z=d.get(ht),Z===void 0&&(Z=[],d.set(ht,Z));let _t=N.textures;if(Z.length!==_t.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Xt=_t.length;Mt<Xt;Mt++)Z[Mt]=n.COLOR_ATTACHMENT0+Mt;Z.length=_t.length,tt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,tt=!0);tt&&n.drawBuffers(Z)}function re(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let ee={[es]:n.FUNC_ADD,[jp]:n.FUNC_SUBTRACT,[Qp]:n.FUNC_REVERSE_SUBTRACT};ee[tm]=n.MIN,ee[em]=n.MAX;let xe={[nm]:n.ZERO,[im]:n.ONE,[sm]:n.SRC_COLOR,[lc]:n.SRC_ALPHA,[hm]:n.SRC_ALPHA_SATURATE,[lm]:n.DST_COLOR,[am]:n.DST_ALPHA,[rm]:n.ONE_MINUS_SRC_COLOR,[cc]:n.ONE_MINUS_SRC_ALPHA,[cm]:n.ONE_MINUS_DST_COLOR,[om]:n.ONE_MINUS_DST_ALPHA,[um]:n.CONSTANT_COLOR,[dm]:n.ONE_MINUS_CONSTANT_COLOR,[fm]:n.CONSTANT_ALPHA,[pm]:n.ONE_MINUS_CONSTANT_ALPHA};function R(N,ht,Z,tt,_t,Mt,Xt,_e,Qe,fe){if(N===Li){x===!0&&(Ft(n.BLEND),x=!1);return}if(x===!1&&(mt(n.BLEND),x=!0),N!==Kp){if(N!==m||fe!==w){if((p!==es||v!==es)&&(n.blendEquation(n.FUNC_ADD),p=es,v=es),fe)switch(N){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fo:n.blendFunc(n.ONE,n.ONE);break;case ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case po:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case po:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,_=null,D=null,C=null,I.set(0,0,0),U=0,m=N,w=fe}return}_t=_t||ht,Mt=Mt||Z,Xt=Xt||tt,(ht!==p||_t!==v)&&(n.blendEquationSeparate(ee[ht],ee[_t]),p=ht,v=_t),(Z!==S||tt!==_||Mt!==D||Xt!==C)&&(n.blendFuncSeparate(xe[Z],xe[tt],xe[Mt],xe[Xt]),S=Z,_=tt,D=Mt,C=Xt),(_e.equals(I)===!1||Qe!==U)&&(n.blendColor(_e.r,_e.g,_e.b,Qe),I.copy(_e),U=Qe),m=N,w=!1}function Bt(N,ht){N.side===Ze?Ft(n.CULL_FACE):mt(n.CULL_FACE);let Z=N.side===Ve;ht&&(Z=!Z),Tt(Z),N.blending===Ws&&N.transparent===!1?R(Li):R(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let tt=N.stencilWrite;o.setTest(tt),tt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),zt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(N){y!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),y=N)}function vt(N){N!==Zp?(mt(n.CULL_FACE),N!==L&&(N===zu?n.cullFace(n.BACK):N===Jp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),L=N}function ot(N){N!==F&&(V&&n.lineWidth(N),F=N)}function zt(N,ht,Z){N?(mt(n.POLYGON_OFFSET_FILL),(H!==ht||$!==Z)&&(n.polygonOffset(ht,Z),H=ht,$=Z)):Ft(n.POLYGON_OFFSET_FILL)}function pt(N){N?mt(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function T(N){N===void 0&&(N=n.TEXTURE0+j-1),nt!==N&&(n.activeTexture(N),nt=N)}function M(N,ht,Z){Z===void 0&&(nt===null?Z=n.TEXTURE0+j-1:Z=nt);let tt=ct[Z];tt===void 0&&(tt={type:void 0,texture:void 0},ct[Z]=tt),(tt.type!==N||tt.texture!==ht)&&(nt!==Z&&(n.activeTexture(Z),nt=Z),n.bindTexture(N,ht||It[N]),tt.type=N,tt.texture=ht)}function W(){let N=ct[nt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function b(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function P(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(N){Kt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Kt.copy(N))}function dt(N){J.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function Wt(N,ht){let Z=c.get(ht);Z===void 0&&(Z=new WeakMap,c.set(ht,Z));let tt=Z.get(N);tt===void 0&&(tt=n.getUniformBlockIndex(ht,N.name),Z.set(N,tt))}function At(N,ht){let tt=c.get(ht).get(N);l.get(ht)!==tt&&(n.uniformBlockBinding(ht,tt,N.__bindingPointIndex),l.set(ht,tt))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,ct={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,_=null,v=null,D=null,C=null,I=new Vt(0,0,0),U=0,w=!1,y=null,L=null,F=null,H=null,$=null,Kt.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ft,bindFramebuffer:Ot,drawBuffers:Gt,useProgram:re,setBlending:R,setMaterial:Bt,setFlipSided:Tt,setCullFace:vt,setLineWidth:ot,setPolygonOffset:zt,setScissorTest:pt,activeTexture:T,bindTexture:M,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:it,texImage2D:K,texImage3D:at,updateUBOMapping:Wt,uniformBlockBinding:At,texStorage2D:st,texStorage3D:G,texSubImage2D:b,texSubImage3D:P,compressedTexSubImage2D:O,compressedTexSubImage3D:B,scissor:ft,viewport:dt,reset:yt}}function Fd(n,t,e,i){let s=Bv(i);switch(e){case lf:return n*t;case hf:return n*t;case uf:return n*t*2;case kh:return n*t/s.components*s.byteLength;case Hh:return n*t/s.components*s.byteLength;case df:return n*t*2/s.components*s.byteLength;case Vh:return n*t*2/s.components*s.byteLength;case cf:return n*t*3/s.components*s.byteLength;case En:return n*t*4/s.components*s.byteLength;case Gh:return n*t*4/s.components*s.byteLength;case oo:case lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:case Sc:return Math.max(n,16)*Math.max(t,8)/4;case yc:case bc:return Math.max(n,8)*Math.max(t,8)/2;case Ec:case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case uo:case Hc:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ff:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bv(n){switch(n){case pi:case rf:return{byteLength:1,components:1};case Yr:case af:case ca:return{byteLength:2,components:1};case Bh:case zh:return{byteLength:2,components:4};case rs:case Oh:case Jn:return{byteLength:4,components:1};case of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function zv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return f?new OffscreenCanvas(T,M):xo("canvas")}function x(T,M,W){let Q=1,it=pt(T);if((it.width>W||it.height>W)&&(Q=W/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let b=Math.floor(Q*it.width),P=Math.floor(Q*it.height);u===void 0&&(u=g(b,P));let O=M?g(b,P):u;return O.width=b,O.height=P,O.getContext("2d").drawImage(T,0,0,b,P),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+b+"x"+P+")."),O}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(T,M,W,Q,it=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let b=M;if(M===n.RED&&(W===n.FLOAT&&(b=n.R32F),W===n.HALF_FLOAT&&(b=n.R16F),W===n.UNSIGNED_BYTE&&(b=n.R8)),M===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(b=n.R8UI),W===n.UNSIGNED_SHORT&&(b=n.R16UI),W===n.UNSIGNED_INT&&(b=n.R32UI),W===n.BYTE&&(b=n.R8I),W===n.SHORT&&(b=n.R16I),W===n.INT&&(b=n.R32I)),M===n.RG&&(W===n.FLOAT&&(b=n.RG32F),W===n.HALF_FLOAT&&(b=n.RG16F),W===n.UNSIGNED_BYTE&&(b=n.RG8)),M===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(b=n.RG8UI),W===n.UNSIGNED_SHORT&&(b=n.RG16UI),W===n.UNSIGNED_INT&&(b=n.RG32UI),W===n.BYTE&&(b=n.RG8I),W===n.SHORT&&(b=n.RG16I),W===n.INT&&(b=n.RG32I)),M===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(b=n.RGB8UI),W===n.UNSIGNED_SHORT&&(b=n.RGB16UI),W===n.UNSIGNED_INT&&(b=n.RGB32UI),W===n.BYTE&&(b=n.RGB8I),W===n.SHORT&&(b=n.RGB16I),W===n.INT&&(b=n.RGB32I)),M===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(b=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(b=n.RGBA16UI),W===n.UNSIGNED_INT&&(b=n.RGBA32UI),W===n.BYTE&&(b=n.RGBA8I),W===n.SHORT&&(b=n.RGBA16I),W===n.INT&&(b=n.RGBA32I)),M===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(b=n.RGB9_E5),M===n.RGBA){let P=it?Yo:ae.getTransfer(Q);W===n.FLOAT&&(b=n.RGBA32F),W===n.HALF_FLOAT&&(b=n.RGBA16F),W===n.UNSIGNED_BYTE&&(b=P===ge?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(b=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(b=n.RGB5_A1)}return(b===n.R16F||b===n.R32F||b===n.RG16F||b===n.RG32F||b===n.RGBA16F||b===n.RGBA32F)&&t.get("EXT_color_buffer_float"),b}function v(T,M){let W;return T?M===null||M===rs||M===js?W=n.DEPTH24_STENCIL8:M===Jn?W=n.DEPTH32F_STENCIL8:M===Yr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===rs||M===js?W=n.DEPTH_COMPONENT24:M===Jn?W=n.DEPTH_COMPONENT32F:M===Yr&&(W=n.DEPTH_COMPONENT16),W}function D(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==cn&&T.minFilter!==Zn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function C(T){let M=T.target;M.removeEventListener("dispose",C),U(M),M.isVideoTexture&&h.delete(M)}function I(T){let M=T.target;M.removeEventListener("dispose",I),y(M)}function U(T){let M=i.get(T);if(M.__webglInit===void 0)return;let W=T.source,Q=d.get(W);if(Q){let it=Q[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(T),Object.keys(Q).length===0&&d.delete(W)}i.remove(T)}function w(T){let M=i.get(T);n.deleteTexture(M.__webglTexture);let W=T.source,Q=d.get(W);delete Q[M.__cacheKey],a.memory.textures--}function y(T){let M=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let it=0;it<M.__webglFramebuffer[Q].length;it++)n.deleteFramebuffer(M.__webglFramebuffer[Q][it]);else n.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=T.textures;for(let Q=0,it=W.length;Q<it;Q++){let b=i.get(W[Q]);b.__webglTexture&&(n.deleteTexture(b.__webglTexture),a.memory.textures--),i.remove(W[Q])}i.remove(T)}let L=0;function F(){L=0}function H(){let T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function $(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function j(T,M){let W=i.get(T);if(T.isVideoTexture&&ot(T),T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){let Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,T,M);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+M)}function V(T,M){let W=i.get(T);if(T.version>0&&W.__version!==T.version){J(W,T,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+M)}function rt(T,M){let W=i.get(T);if(T.version>0&&W.__version!==T.version){J(W,T,M);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+M)}function X(T,M){let W=i.get(T);if(T.version>0&&W.__version!==T.version){lt(W,T,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+M)}let nt={[Ks]:n.REPEAT,[is]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},ct={[cn]:n.NEAREST,[Sm]:n.NEAREST_MIPMAP_NEAREST,[Ia]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[Al]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},Pt={[Am]:n.NEVER,[Dm]:n.ALWAYS,[Rm]:n.LESS,[mf]:n.LEQUAL,[Cm]:n.EQUAL,[Lm]:n.GEQUAL,[Im]:n.GREATER,[Pm]:n.NOTEQUAL};function Ht(T,M){if(M.type===Jn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Zn||M.magFilter===Al||M.magFilter===Ia||M.magFilter===ss||M.minFilter===Zn||M.minFilter===Al||M.minFilter===Ia||M.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,nt[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,nt[M.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,nt[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ct[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ct[M.minFilter]),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===cn||M.minFilter!==Ia&&M.minFilter!==ss||M.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Kt(T,M){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",C));let Q=M.source,it=d.get(Q);it===void 0&&(it={},d.set(Q,it));let b=$(M);if(b!==T.__cacheKey){it[b]===void 0&&(it[b]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[b].usedTimes++;let P=it[T.__cacheKey];P!==void 0&&(it[T.__cacheKey].usedTimes--,P.usedTimes===0&&w(M)),T.__cacheKey=b,T.__webglTexture=it[b].texture}return W}function J(T,M,W){let Q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=n.TEXTURE_3D);let it=Kt(T,M),b=M.source;e.bindTexture(Q,T.__webglTexture,n.TEXTURE0+W);let P=i.get(b);if(b.version!==P.__version||it===!0){e.activeTexture(n.TEXTURE0+W);let O=ae.getPrimaries(ae.workingColorSpace),B=M.colorSpace===Ii?null:ae.getPrimaries(M.colorSpace),st=M.colorSpace===Ii||O===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let G=x(M.image,!1,s.maxTextureSize);G=zt(M,G);let K=r.convert(M.format,M.colorSpace),at=r.convert(M.type),ft=_(M.internalFormat,K,at,M.colorSpace,M.isVideoTexture);Ht(Q,M);let dt,Wt=M.mipmaps,At=M.isVideoTexture!==!0,yt=P.__version===void 0||it===!0,N=b.dataReady,ht=D(M,G);if(M.isDepthTexture)ft=v(M.format===Qs,M.type),yt&&(At?e.texStorage2D(n.TEXTURE_2D,1,ft,G.width,G.height):e.texImage2D(n.TEXTURE_2D,0,ft,G.width,G.height,0,K,at,null));else if(M.isDataTexture)if(Wt.length>0){At&&yt&&e.texStorage2D(n.TEXTURE_2D,ht,ft,Wt[0].width,Wt[0].height);for(let Z=0,tt=Wt.length;Z<tt;Z++)dt=Wt[Z],At?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,dt.width,dt.height,K,at,dt.data):e.texImage2D(n.TEXTURE_2D,Z,ft,dt.width,dt.height,0,K,at,dt.data);M.generateMipmaps=!1}else At?(yt&&e.texStorage2D(n.TEXTURE_2D,ht,ft,G.width,G.height),N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,G.width,G.height,K,at,G.data)):e.texImage2D(n.TEXTURE_2D,0,ft,G.width,G.height,0,K,at,G.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){At&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,ft,Wt[0].width,Wt[0].height,G.depth);for(let Z=0,tt=Wt.length;Z<tt;Z++)if(dt=Wt[Z],M.format!==En)if(K!==null)if(At){if(N)if(M.layerUpdates.size>0){let _t=Fd(dt.width,dt.height,M.format,M.type);for(let Mt of M.layerUpdates){let Xt=dt.data.subarray(Mt*_t/dt.data.BYTES_PER_ELEMENT,(Mt+1)*_t/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,Mt,dt.width,dt.height,1,K,Xt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,dt.width,dt.height,G.depth,K,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,ft,dt.width,dt.height,G.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,dt.width,dt.height,G.depth,K,at,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,ft,dt.width,dt.height,G.depth,0,K,at,dt.data)}else{At&&yt&&e.texStorage2D(n.TEXTURE_2D,ht,ft,Wt[0].width,Wt[0].height);for(let Z=0,tt=Wt.length;Z<tt;Z++)dt=Wt[Z],M.format!==En?K!==null?At?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,dt.width,dt.height,K,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,ft,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,dt.width,dt.height,K,at,dt.data):e.texImage2D(n.TEXTURE_2D,Z,ft,dt.width,dt.height,0,K,at,dt.data)}else if(M.isDataArrayTexture)if(At){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,ft,G.width,G.height,G.depth),N)if(M.layerUpdates.size>0){let Z=Fd(G.width,G.height,M.format,M.type);for(let tt of M.layerUpdates){let _t=G.data.subarray(tt*Z/G.data.BYTES_PER_ELEMENT,(tt+1)*Z/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,G.width,G.height,1,K,at,_t)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,K,at,G.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,G.width,G.height,G.depth,0,K,at,G.data);else if(M.isData3DTexture)At?(yt&&e.texStorage3D(n.TEXTURE_3D,ht,ft,G.width,G.height,G.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,K,at,G.data)):e.texImage3D(n.TEXTURE_3D,0,ft,G.width,G.height,G.depth,0,K,at,G.data);else if(M.isFramebufferTexture){if(yt)if(At)e.texStorage2D(n.TEXTURE_2D,ht,ft,G.width,G.height);else{let Z=G.width,tt=G.height;for(let _t=0;_t<ht;_t++)e.texImage2D(n.TEXTURE_2D,_t,ft,Z,tt,0,K,at,null),Z>>=1,tt>>=1}}else if(Wt.length>0){if(At&&yt){let Z=pt(Wt[0]);e.texStorage2D(n.TEXTURE_2D,ht,ft,Z.width,Z.height)}for(let Z=0,tt=Wt.length;Z<tt;Z++)dt=Wt[Z],At?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,K,at,dt):e.texImage2D(n.TEXTURE_2D,Z,ft,K,at,dt);M.generateMipmaps=!1}else if(At){if(yt){let Z=pt(G);e.texStorage2D(n.TEXTURE_2D,ht,ft,Z.width,Z.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,K,at,G)}else e.texImage2D(n.TEXTURE_2D,0,ft,K,at,G);m(M)&&p(Q),P.__version=b.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function lt(T,M,W){if(M.image.length!==6)return;let Q=Kt(T,M),it=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+W);let b=i.get(it);if(it.version!==b.__version||Q===!0){e.activeTexture(n.TEXTURE0+W);let P=ae.getPrimaries(ae.workingColorSpace),O=M.colorSpace===Ii?null:ae.getPrimaries(M.colorSpace),B=M.colorSpace===Ii||P===O?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let st=M.isCompressedTexture||M.image[0].isCompressedTexture,G=M.image[0]&&M.image[0].isDataTexture,K=[];for(let tt=0;tt<6;tt++)!st&&!G?K[tt]=x(M.image[tt],!0,s.maxCubemapSize):K[tt]=G?M.image[tt].image:M.image[tt],K[tt]=zt(M,K[tt]);let at=K[0],ft=r.convert(M.format,M.colorSpace),dt=r.convert(M.type),Wt=_(M.internalFormat,ft,dt,M.colorSpace),At=M.isVideoTexture!==!0,yt=b.__version===void 0||Q===!0,N=it.dataReady,ht=D(M,at);Ht(n.TEXTURE_CUBE_MAP,M);let Z;if(st){At&&yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Wt,at.width,at.height);for(let tt=0;tt<6;tt++){Z=K[tt].mipmaps;for(let _t=0;_t<Z.length;_t++){let Mt=Z[_t];M.format!==En?ft!==null?At?N&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,Mt.width,Mt.height,ft,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,Wt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,Mt.width,Mt.height,ft,dt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,Wt,Mt.width,Mt.height,0,ft,dt,Mt.data)}}}else{if(Z=M.mipmaps,At&&yt){Z.length>0&&ht++;let tt=pt(K[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Wt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(G){At?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,K[tt].width,K[tt].height,ft,dt,K[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,K[tt].width,K[tt].height,0,ft,dt,K[tt].data);for(let _t=0;_t<Z.length;_t++){let Xt=Z[_t].image[tt].image;At?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,Xt.width,Xt.height,ft,dt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,Wt,Xt.width,Xt.height,0,ft,dt,Xt.data)}}else{At?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ft,dt,K[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,ft,dt,K[tt]);for(let _t=0;_t<Z.length;_t++){let Mt=Z[_t];At?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,ft,dt,Mt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,Wt,ft,dt,Mt.image[tt])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),b.__version=it.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function It(T,M,W,Q,it,b){let P=r.convert(W.format,W.colorSpace),O=r.convert(W.type),B=_(W.internalFormat,P,O,W.colorSpace),st=i.get(M),G=i.get(W);if(G.__renderTarget=M,!st.__hasExternalTextures){let K=Math.max(1,M.width>>b),at=Math.max(1,M.height>>b);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,b,B,K,at,M.depth,0,P,O,null):e.texImage2D(it,b,B,K,at,0,P,O,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),vt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,it,G.__webglTexture,0,Tt(M)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,it,G.__webglTexture,b),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(T,M,W){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer){let Q=M.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,b=v(M.stencilBuffer,it),P=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=Tt(M);vt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O,b,M.width,M.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,O,b,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,b,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,T)}else{let Q=M.textures;for(let it=0;it<Q.length;it++){let b=Q[it],P=r.convert(b.format,b.colorSpace),O=r.convert(b.type),B=_(b.internalFormat,P,O,b.colorSpace),st=Tt(M);W&&vt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,B,M.width,M.height):vt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,B,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,B,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);let it=Q.__webglTexture,b=Tt(M);if(M.depthTexture.format===Xs)vt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,b):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(M.depthTexture.format===Qs)vt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,b):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ot(T){let M=i.get(T),W=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=Q}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ft(M.__webglFramebuffer,T)}else if(W){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=n.createRenderbuffer(),mt(M.__webglDepthbuffer[Q],T,!1);else{let it=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,b=M.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,b),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,b)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),mt(M.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(T,M,W){let Q=i.get(T);M!==void 0&&It(Q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ot(T)}function re(T){let M=T.texture,W=i.get(T),Q=i.get(M);T.addEventListener("dispose",I);let it=T.textures,b=T.isWebGLCubeRenderTarget===!0,P=it.length>1;if(P||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=M.version,a.memory.textures++),b){W.__webglFramebuffer=[];for(let O=0;O<6;O++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[O]=[];for(let B=0;B<M.mipmaps.length;B++)W.__webglFramebuffer[O][B]=n.createFramebuffer()}else W.__webglFramebuffer[O]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let O=0;O<M.mipmaps.length;O++)W.__webglFramebuffer[O]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(P)for(let O=0,B=it.length;O<B;O++){let st=i.get(it[O]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&vt(T)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let O=0;O<it.length;O++){let B=it[O];W.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[O]);let st=r.convert(B.format,B.colorSpace),G=r.convert(B.type),K=_(B.internalFormat,st,G,B.colorSpace,T.isXRRenderTarget===!0),at=Tt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,K,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,W.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(b){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,M);for(let O=0;O<6;O++)if(M.mipmaps&&M.mipmaps.length>0)for(let B=0;B<M.mipmaps.length;B++)It(W.__webglFramebuffer[O][B],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,B);else It(W.__webglFramebuffer[O],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);m(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(P){for(let O=0,B=it.length;O<B;O++){let st=it[O],G=i.get(st);e.bindTexture(n.TEXTURE_2D,G.__webglTexture),Ht(n.TEXTURE_2D,st),It(W.__webglFramebuffer,T,st,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,0),m(st)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let O=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(O=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Q.__webglTexture),Ht(O,M),M.mipmaps&&M.mipmaps.length>0)for(let B=0;B<M.mipmaps.length;B++)It(W.__webglFramebuffer[B],T,M,n.COLOR_ATTACHMENT0,O,B);else It(W.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,O,0);m(M)&&p(O),e.unbindTexture()}T.depthBuffer&&Ot(T)}function ee(T){let M=T.textures;for(let W=0,Q=M.length;W<Q;W++){let it=M[W];if(m(it)){let b=S(T),P=i.get(it).__webglTexture;e.bindTexture(b,P),p(b),e.unbindTexture()}}}let xe=[],R=[];function Bt(T){if(T.samples>0){if(vt(T)===!1){let M=T.textures,W=T.width,Q=T.height,it=n.COLOR_BUFFER_BIT,b=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=i.get(T),O=M.length>1;if(O)for(let B=0;B<M.length;B++)e.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,P.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,P.__webglFramebuffer);for(let B=0;B<M.length;B++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,P.__webglColorRenderbuffer[B]);let st=i.get(M[B]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,W,Q,0,0,W,Q,it,n.NEAREST),l===!0&&(xe.length=0,R.length=0,xe.push(n.COLOR_ATTACHMENT0+B),T.depthBuffer&&T.resolveDepthBuffer===!1&&(xe.push(b),R.push(b),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let B=0;B<M.length;B++){e.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,P.__webglColorRenderbuffer[B]);let st=i.get(M[B]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,P.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Tt(T){return Math.min(s.maxSamples,T.samples)}function vt(T){let M=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ot(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function zt(T,M){let W=T.colorSpace,Q=T.format,it=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==lr&&W!==Ii&&(ae.getTransfer(W)===ge?(Q!==En||it!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function pt(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=j,this.setTexture2DArray=V,this.setTexture3D=rt,this.setTextureCube=X,this.rebindTextures=Gt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=It,this.useMultisampledRTT=vt}function kv(n,t){function e(i,s=Ii){let r,a=ae.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===Bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===of)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rf)return n.BYTE;if(i===af)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===Oh)return n.INT;if(i===rs)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===ca)return n.HALF_FLOAT;if(i===lf)return n.ALPHA;if(i===cf)return n.RGB;if(i===En)return n.RGBA;if(i===hf)return n.LUMINANCE;if(i===uf)return n.LUMINANCE_ALPHA;if(i===Xs)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===kh)return n.RED;if(i===Hh)return n.RED_INTEGER;if(i===df)return n.RG;if(i===Vh)return n.RG_INTEGER;if(i===Gh)return n.RGBA_INTEGER;if(i===oo||i===lo||i===co||i===ho)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===Mc||i===bc||i===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===wc||i===Tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===wc)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===zc||i===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uo||i===Hc||i===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===uo)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ff||i===Gc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var oh=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},oe=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hv={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new wn({vertexShader:Vv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends Ui{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new lh,m=e.getContextAttributes(),p=null,S=null,_=[],v=[],D=new bt,C=null,I=new $e;I.viewport=new he;let U=new $e;U.viewport=new he;let w=[I,U],y=new oh,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let lt=_[J];return lt===void 0&&(lt=new Gr,_[J]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(J){let lt=_[J];return lt===void 0&&(lt=new Gr,_[J]=lt),lt.getGripSpace()},this.getHand=function(J){let lt=_[J];return lt===void 0&&(lt=new Gr,_[J]=lt),lt.getHandSpace()};function H(J){let lt=v.indexOf(J.inputSource);if(lt===-1)return;let It=_[lt];It!==void 0&&(It.update(J.inputSource,J.frame,c||a),It.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",j);for(let J=0;J<_.length;J++){let lt=v[J];lt!==null&&(v[J]=null,_[J].disconnect(lt))}L=null,F=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",$),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new mi(f.framebufferWidth,f.framebufferHeight,{format:En,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,It=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?Qs:Xs,It=m.stencil?js:rs);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new mi(d.textureWidth,d.textureHeight,{format:En,type:pi,depthTexture:new wo(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(J){for(let lt=0;lt<J.removed.length;lt++){let It=J.removed[lt],mt=v.indexOf(It);mt>=0&&(v[mt]=null,_[mt].disconnect(It))}for(let lt=0;lt<J.added.length;lt++){let It=J.added[lt],mt=v.indexOf(It);if(mt===-1){for(let Ot=0;Ot<_.length;Ot++)if(Ot>=v.length){v.push(It),mt=Ot;break}else if(v[Ot]===null){v[Ot]=It,mt=Ot;break}if(mt===-1)break}let Ft=_[mt];Ft&&Ft.connect(It)}}let V=new A,rt=new A;function X(J,lt,It){V.setFromMatrixPosition(lt.matrixWorld),rt.setFromMatrixPosition(It.matrixWorld);let mt=V.distanceTo(rt),Ft=lt.projectionMatrix.elements,Ot=It.projectionMatrix.elements,Gt=Ft[14]/(Ft[10]-1),re=Ft[14]/(Ft[10]+1),ee=(Ft[9]+1)/Ft[5],xe=(Ft[9]-1)/Ft[5],R=(Ft[8]-1)/Ft[0],Bt=(Ot[8]+1)/Ot[0],Tt=Gt*R,vt=Gt*Bt,ot=mt/(-R+Bt),zt=ot*-R;if(lt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(zt),J.translateZ(ot),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ft[10]===-1)J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let pt=Gt+ot,T=re+ot,M=Tt-zt,W=vt+(mt-zt),Q=ee*re/T*pt,it=xe*re/T*pt;J.projectionMatrix.makePerspective(M,W,Q,it,pt,T),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function nt(J,lt){lt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(lt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let lt=J.near,It=J.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(It=x.depthFar)),y.near=U.near=I.near=lt,y.far=U.far=I.far=It,(L!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,F=y.far),I.layers.mask=J.layers.mask|2,U.layers.mask=J.layers.mask|4,y.layers.mask=I.layers.mask|U.layers.mask;let mt=J.parent,Ft=y.cameras;nt(y,mt);for(let Ot=0;Ot<Ft.length;Ot++)nt(Ft[Ot],mt);Ft.length===2?X(y,I,U):y.projectionMatrix.copy(I.projectionMatrix),ct(J,y,mt)};function ct(J,lt,It){It===null?J.matrix.copy(lt.matrixWorld):(J.matrix.copy(It.matrixWorld),J.matrix.invert(),J.matrix.multiply(lt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=tr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Pt=null;function Ht(J,lt){if(h=lt.getViewerPose(c||a),g=lt,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let mt=!1;It.length!==y.cameras.length&&(y.cameras.length=0,mt=!0);for(let Ot=0;Ot<It.length;Ot++){let Gt=It[Ot],re=null;if(f!==null)re=f.getViewport(Gt);else{let xe=u.getViewSubImage(d,Gt);re=xe.viewport,Ot===0&&(t.setRenderTargetTextures(S,xe.colorTexture,d.ignoreDepthValues?void 0:xe.depthStencilTexture),t.setRenderTarget(S))}let ee=w[Ot];ee===void 0&&(ee=new $e,ee.layers.enable(Ot),ee.viewport=new he,w[Ot]=ee),ee.matrix.fromArray(Gt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Gt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(re.x,re.y,re.width,re.height),Ot===0&&(y.matrix.copy(ee.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),mt===!0&&y.cameras.push(ee)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let Ot=u.getDepthInformation(It[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,s.renderState)}}for(let It=0;It<_.length;It++){let mt=v[It],Ft=_[It];mt!==null&&Ft!==void 0&&Ft.update(mt,lt,c||a)}Pt&&Pt(J,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Kt=new vf;Kt.setAnimationLoop(Ht),this.setAnimationLoop=function(J){Pt=J},this.dispose=function(){}}},Qi=new Qn,Wv=new Qt;function Xv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,_f(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),_=S.envMap,v=S.envMapRotation;_&&(m.envMap.value=_,Qi.copy(v),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(Qi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qv(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,_){let v=_.program;i.uniformBlockBinding(S,v)}function c(S,_){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",m));let D=_.program;i.updateUBOMapping(S,D);let C=t.render.frame;r[S.id]!==C&&(d(S),r[S.id]=C)}function h(S){let _=u();S.__bindingPointIndex=_;let v=n.createBuffer(),D=S.__size,C=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,D,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let _=s[S.id],v=S.uniforms,D=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let C=0,I=v.length;C<I;C++){let U=Array.isArray(v[C])?v[C]:[v[C]];for(let w=0,y=U.length;w<y;w++){let L=U[w];if(f(L,C,w,D)===!0){let F=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],$=0;for(let j=0;j<H.length;j++){let V=H[j],rt=x(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,F+$,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,$),$+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,_,v,D){let C=S.value,I=_+"_"+v;if(D[I]===void 0)return typeof C=="number"||typeof C=="boolean"?D[I]=C:D[I]=C.clone(),!0;{let U=D[I];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return D[I]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function g(S){let _=S.uniforms,v=0,D=16;for(let I=0,U=_.length;I<U;I++){let w=Array.isArray(_[I])?_[I]:[_[I]];for(let y=0,L=w.length;y<L;y++){let F=w[y],H=Array.isArray(F.value)?F.value:[F.value];for(let $=0,j=H.length;$<j;$++){let V=H[$],rt=x(V),X=v%D,nt=X%rt.boundary,ct=X+nt;v+=nt,ct!==0&&D-ct<rt.storage&&(v+=D-ct),F.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=rt.storage}}}let C=v%D;return C>0&&(v+=D-C),S.__size=v,S.__cache={},this}function x(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function m(S){let _=S.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var To=class{constructor(t={}){let{canvas:e=Jm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=Di,this.toneMappingExposure=1;let v=this,D=!1,C=0,I=0,U=null,w=-1,y=null,L=new he,F=new he,H=null,$=new Vt(0),j=0,V=e.width,rt=e.height,X=1,nt=null,ct=null,Pt=new he(0,0,V,rt),Ht=new he(0,0,V,rt),Kt=!1,J=new Jr,lt=!1,It=!1,mt=new Qt,Ft=new Qt,Ot=new A,Gt=new he,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function xe(){return U===null?X:1}let R=i;function Bt(E,z){return e.getContext(E,z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),R===null){let z="webgl2";if(R=Bt(z,E),R===null)throw Bt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Tt,vt,ot,zt,pt,T,M,W,Q,it,b,P,O,B,st,G,K,at,ft,dt,Wt,At,yt,N;function ht(){Tt=new l_(R),Tt.init(),At=new kv(R,Tt),vt=new n_(R,Tt,t,At),ot=new Ov(R,Tt),vt.reverseDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),zt=new u_(R),pt=new Ev,T=new zv(R,Tt,ot,pt,vt,At,zt),M=new s_(v),W=new o_(v),Q=new _0(R),yt=new t_(R,Q),it=new c_(R,Q,zt,yt),b=new f_(R,it,Q,zt),ft=new d_(R,vt,T),G=new i_(pt),P=new Sv(v,M,W,Tt,vt,yt,G),O=new Xv(v,pt),B=new Tv,st=new Lv(Tt),at=new Qx(v,M,W,ot,b,f,l),K=new Nv(v,b,vt),N=new qv(R,zt,vt,ot),dt=new e_(R,Tt,zt),Wt=new h_(R,Tt,zt),zt.programs=P.programs,v.capabilities=vt,v.extensions=Tt,v.properties=pt,v.renderLists=B,v.shadowMap=K,v.state=ot,v.info=zt}ht();let Z=new ch(v,R);this.xr=Z,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=Tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(V,rt,!1))},this.getSize=function(E){return E.set(V,rt)},this.setSize=function(E,z,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,rt=z,e.width=Math.floor(E*X),e.height=Math.floor(z*X),q===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(V*X,rt*X).floor()},this.setDrawingBufferSize=function(E,z,q){V=E,rt=z,X=q,e.width=Math.floor(E*q),e.height=Math.floor(z*q),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,z,q,Y){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,z,q,Y),ot.viewport(L.copy(Pt).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,z,q,Y){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,z,q,Y),ot.scissor(F.copy(Ht).multiplyScalar(X).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(E){ot.setScissorTest(Kt=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){ct=E},this.getClearColor=function(E){return E.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(E=!0,z=!0,q=!0){let Y=0;if(E){let k=!1;if(U!==null){let ut=U.texture.format;k=ut===Gh||ut===Vh||ut===Hh}if(k){let ut=U.texture.type,wt=ut===pi||ut===rs||ut===Yr||ut===js||ut===Bh||ut===zh,Lt=at.getClearColor(),Dt=at.getClearAlpha(),qt=Lt.r,$t=Lt.g,Ut=Lt.b;wt?(g[0]=qt,g[1]=$t,g[2]=Ut,g[3]=Dt,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=qt,x[1]=$t,x[2]=Ut,x[3]=Dt,R.clearBufferiv(R.COLOR,0,x))}else Y|=R.COLOR_BUFFER_BIT}z&&(Y|=R.DEPTH_BUFFER_BIT),q&&(Y|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),B.dispose(),st.dispose(),pt.dispose(),M.dispose(),W.dispose(),b.dispose(),yt.dispose(),N.dispose(),P.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Pu),Z.removeEventListener("sessionend",Lu),Yi.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let E=zt.autoReset,z=K.enabled,q=K.autoUpdate,Y=K.needsUpdate,k=K.type;ht(),zt.autoReset=E,K.enabled=z,K.autoUpdate=q,K.needsUpdate=Y,K.type=k}function Mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){let z=E.target;z.removeEventListener("dispose",Xt),_e(z)}function _e(E){Qe(E),pt.remove(E)}function Qe(E){let z=pt.get(E).programs;z!==void 0&&(z.forEach(function(q){P.releaseProgram(q)}),E.isShaderMaterial&&P.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,q,Y,k,ut){z===null&&(z=re);let wt=k.isMesh&&k.matrixWorld.determinant()<0,Lt=qp(E,z,q,Y,k);ot.setMaterial(Y,wt);let Dt=q.index,qt=1;if(Y.wireframe===!0){if(Dt=it.getWireframeAttribute(q),Dt===void 0)return;qt=2}let $t=q.drawRange,Ut=q.attributes.position,ce=$t.start*qt,ve=($t.start+$t.count)*qt;ut!==null&&(ce=Math.max(ce,ut.start*qt),ve=Math.min(ve,(ut.start+ut.count)*qt)),Dt!==null?(ce=Math.max(ce,0),ve=Math.min(ve,Dt.count)):Ut!=null&&(ce=Math.max(ce,0),ve=Math.min(ve,Ut.count));let Me=ve-ce;if(Me<0||Me===1/0)return;yt.setup(k,Y,Lt,q,Dt);let pn,ue=dt;if(Dt!==null&&(pn=Q.get(Dt),ue=Wt,ue.setIndex(pn)),k.isMesh)Y.wireframe===!0?(ot.setLineWidth(Y.wireframeLinewidth*xe()),ue.setMode(R.LINES)):ue.setMode(R.TRIANGLES);else if(k.isLine){let Nt=Y.linewidth;Nt===void 0&&(Nt=1),ot.setLineWidth(Nt*xe()),k.isLineSegments?ue.setMode(R.LINES):k.isLineLoop?ue.setMode(R.LINE_LOOP):ue.setMode(R.LINE_STRIP)}else k.isPoints?ue.setMode(R.POINTS):k.isSprite&&ue.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ue.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))ue.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Nt=k._multiDrawStarts,ri=k._multiDrawCounts,de=k._multiDrawCount,On=Dt?Q.get(Dt).bytesPerElement:1,bs=pt.get(Y).currentProgram.getUniforms();for(let Mn=0;Mn<de;Mn++)bs.setValue(R,"_gl_DrawID",Mn),ue.render(Nt[Mn]/On,ri[Mn])}else if(k.isInstancedMesh)ue.renderInstances(ce,Me,k.count);else if(q.isInstancedBufferGeometry){let Nt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ri=Math.min(q.instanceCount,Nt);ue.renderInstances(ce,Me,ri)}else ue.render(ce,Me)};function fe(E,z,q){E.transparent===!0&&E.side===Ze&&E.forceSinglePass===!1?(E.side=Ve,E.needsUpdate=!0,Ca(E,z,q),E.side=jn,E.needsUpdate=!0,Ca(E,z,q),E.side=Ze):Ca(E,z,q)}this.compile=function(E,z,q=null){q===null&&(q=E),p=st.get(q),p.init(z),_.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==q&&E.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Y=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ut=k.material;if(ut)if(Array.isArray(ut))for(let wt=0;wt<ut.length;wt++){let Lt=ut[wt];fe(Lt,q,k),Y.add(Lt)}else fe(ut,q,k),Y.add(ut)}),_.pop(),p=null,Y},this.compileAsync=function(E,z,q=null){let Y=this.compile(E,z,q);return new Promise(k=>{function ut(){if(Y.forEach(function(wt){pt.get(wt).currentProgram.isReady()&&Y.delete(wt)}),Y.size===0){k(E);return}setTimeout(ut,10)}Tt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Fn=null;function si(E){Fn&&Fn(E)}function Pu(){Yi.stop()}function Lu(){Yi.start()}let Yi=new vf;Yi.setAnimationLoop(si),typeof self!="undefined"&&Yi.setContext(self),this.setAnimationLoop=function(E){Fn=E,Z.setAnimationLoop(E),E===null?Yi.stop():Yi.start()},Z.addEventListener("sessionstart",Pu),Z.addEventListener("sessionend",Lu),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,z,U),p=st.get(E,_.length),p.init(z),_.push(p),Ft.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),J.setFromProjectionMatrix(Ft),It=this.localClippingEnabled,lt=G.init(this.clippingPlanes,It),m=B.get(E,S.length),m.init(),S.push(m),Z.enabled===!0&&Z.isPresenting===!0){let ut=v.xr.getDepthSensingMesh();ut!==null&&Tl(ut,z,-1/0,v.sortObjects)}Tl(E,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(nt,ct),ee=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ee&&at.addToRenderList(m,E),this.info.render.frame++,lt===!0&&G.beginShadows();let q=p.state.shadowsArray;K.render(q,E,z),lt===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ut=z.cameras;if(k.length>0)for(let wt=0,Lt=ut.length;wt<Lt;wt++){let Dt=ut[wt];Uu(Y,k,E,Dt)}ee&&at.render(E);for(let wt=0,Lt=ut.length;wt<Lt;wt++){let Dt=ut[wt];Du(m,E,Dt,Dt.viewport)}}else k.length>0&&Uu(Y,k,E,z),ee&&at.render(E),Du(m,E,z);U!==null&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(v,E,z),yt.resetDefaultState(),w=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],lt===!0&&G.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Tl(E,z,q,Y){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){Y&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ft);let wt=b.update(E),Lt=E.material;Lt.visible&&m.push(E,wt,Lt,q,Gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){let wt=b.update(E),Lt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Gt.copy(wt.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(Ft)),Array.isArray(Lt)){let Dt=wt.groups;for(let qt=0,$t=Dt.length;qt<$t;qt++){let Ut=Dt[qt],ce=Lt[Ut.materialIndex];ce&&ce.visible&&m.push(E,wt,ce,q,Gt.z,Ut)}}else Lt.visible&&m.push(E,wt,Lt,q,Gt.z,null)}}let ut=E.children;for(let wt=0,Lt=ut.length;wt<Lt;wt++)Tl(ut[wt],z,q,Y)}function Du(E,z,q,Y){let k=E.opaque,ut=E.transmissive,wt=E.transparent;p.setupLightsView(q),lt===!0&&G.setGlobalState(v.clippingPlanes,q),Y&&ot.viewport(L.copy(Y)),k.length>0&&Ra(k,z,q),ut.length>0&&Ra(ut,z,q),wt.length>0&&Ra(wt,z,q),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Uu(E,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new mi(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?ca:pi,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ut=p.state.transmissionRenderTarget[Y.id],wt=Y.viewport||L;ut.setSize(wt.z,wt.w);let Lt=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor($),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),ee&&at.render(q);let Dt=v.toneMapping;v.toneMapping=Di;let qt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),lt===!0&&G.setGlobalState(v.clippingPlanes,Y),Ra(E,q,Y),T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Ut=0,ce=z.length;Ut<ce;Ut++){let ve=z[Ut],Me=ve.object,pn=ve.geometry,ue=ve.material,Nt=ve.group;if(ue.side===Ze&&Me.layers.test(Y.layers)){let ri=ue.side;ue.side=Ve,ue.needsUpdate=!0,Nu(Me,q,Y,pn,ue,Nt),ue.side=ri,ue.needsUpdate=!0,$t=!0}}$t===!0&&(T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut))}v.setRenderTarget(Lt),v.setClearColor($,j),qt!==void 0&&(Y.viewport=qt),v.toneMapping=Dt}function Ra(E,z,q){let Y=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ut=E.length;k<ut;k++){let wt=E[k],Lt=wt.object,Dt=wt.geometry,qt=Y===null?wt.material:Y,$t=wt.group;Lt.layers.test(q.layers)&&Nu(Lt,z,q,Dt,qt,$t)}}function Nu(E,z,q,Y,k,ut){E.onBeforeRender(v,z,q,Y,k,ut),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(v,z,q,Y,E,ut),k.transparent===!0&&k.side===Ze&&k.forceSinglePass===!1?(k.side=Ve,k.needsUpdate=!0,v.renderBufferDirect(q,z,Y,k,E,ut),k.side=jn,k.needsUpdate=!0,v.renderBufferDirect(q,z,Y,k,E,ut),k.side=Ze):v.renderBufferDirect(q,z,Y,k,E,ut),E.onAfterRender(v,z,q,Y,k,ut)}function Ca(E,z,q){z.isScene!==!0&&(z=re);let Y=pt.get(E),k=p.state.lights,ut=p.state.shadowsArray,wt=k.state.version,Lt=P.getParameters(E,k.state,ut,z,q),Dt=P.getProgramCacheKey(Lt),qt=Y.programs;Y.environment=E.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(E.isMeshStandardMaterial?W:M).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",Xt),qt=new Map,Y.programs=qt);let $t=qt.get(Dt);if($t!==void 0){if(Y.currentProgram===$t&&Y.lightsStateVersion===wt)return Ou(E,Lt),$t}else Lt.uniforms=P.getUniforms(E),E.onBeforeCompile(Lt,v),$t=P.acquireProgram(Lt,Dt),qt.set(Dt,$t),Y.uniforms=Lt.uniforms;let Ut=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=G.uniform),Ou(E,Lt),Y.needsLights=$p(E),Y.lightsStateVersion=wt,Y.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=$t,Y.uniformsList=null,$t}function Fu(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Ys.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Ou(E,z){let q=pt.get(E);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function qp(E,z,q,Y,k){z.isScene!==!0&&(z=re),T.resetTextureUnits();let ut=z.fog,wt=Y.isMeshStandardMaterial?z.environment:null,Lt=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:lr,Dt=(Y.isMeshStandardMaterial?W:M).get(Y.envMap||wt),qt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,$t=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!q.morphAttributes.position,ce=!!q.morphAttributes.normal,ve=!!q.morphAttributes.color,Me=Di;Y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Me=v.toneMapping);let pn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ue=pn!==void 0?pn.length:0,Nt=pt.get(Y),ri=p.state.lights;if(lt===!0&&(It===!0||E!==y)){let An=E===y&&Y.id===w;G.setState(Y,E,An)}let de=!1;Y.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==ri.state.version||Nt.outputColorSpace!==Lt||k.isBatchedMesh&&Nt.batching===!1||!k.isBatchedMesh&&Nt.batching===!0||k.isBatchedMesh&&Nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Nt.instancing===!1||!k.isInstancedMesh&&Nt.instancing===!0||k.isSkinnedMesh&&Nt.skinning===!1||!k.isSkinnedMesh&&Nt.skinning===!0||k.isInstancedMesh&&Nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Nt.instancingMorph===!1&&k.morphTexture!==null||Nt.envMap!==Dt||Y.fog===!0&&Nt.fog!==ut||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==G.numPlanes||Nt.numIntersection!==G.numIntersection)||Nt.vertexAlphas!==qt||Nt.vertexTangents!==$t||Nt.morphTargets!==Ut||Nt.morphNormals!==ce||Nt.morphColors!==ve||Nt.toneMapping!==Me||Nt.morphTargetsCount!==ue)&&(de=!0):(de=!0,Nt.__version=Y.version);let On=Nt.currentProgram;de===!0&&(On=Ca(Y,z,k));let bs=!1,Mn=!1,Tr=!1,be=On.getUniforms(),Yn=Nt.uniforms;if(ot.useProgram(On.program)&&(bs=!0,Mn=!0,Tr=!0),Y.id!==w&&(w=Y.id,Mn=!0),bs||y!==E){ot.buffers.depth.getReversed()?(mt.copy(E.projectionMatrix),jm(mt),Qm(mt),be.setValue(R,"projectionMatrix",mt)):be.setValue(R,"projectionMatrix",E.projectionMatrix),be.setValue(R,"viewMatrix",E.matrixWorldInverse);let bi=be.map.cameraPosition;bi!==void 0&&bi.setValue(R,Ot.setFromMatrixPosition(E.matrixWorld)),vt.logarithmicDepthBuffer&&be.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&be.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Mn=!0,Tr=!0)}if(k.isSkinnedMesh){be.setOptional(R,k,"bindMatrix"),be.setOptional(R,k,"bindMatrixInverse");let An=k.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),be.setValue(R,"boneTexture",An.boneTexture,T))}k.isBatchedMesh&&(be.setOptional(R,k,"batchingTexture"),be.setValue(R,"batchingTexture",k._matricesTexture,T),be.setOptional(R,k,"batchingIdTexture"),be.setValue(R,"batchingIdTexture",k._indirectTexture,T),be.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&be.setValue(R,"batchingColorTexture",k._colorsTexture,T));let Ar=q.morphAttributes;if((Ar.position!==void 0||Ar.normal!==void 0||Ar.color!==void 0)&&ft.update(k,q,On),(Mn||Nt.receiveShadow!==k.receiveShadow)&&(Nt.receiveShadow=k.receiveShadow,be.setValue(R,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Yn.envMap.value=Dt,Yn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Yn.envMapIntensity.value=z.environmentIntensity),Mn&&(be.setValue(R,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&Yp(Yn,Tr),ut&&Y.fog===!0&&O.refreshFogUniforms(Yn,ut),O.refreshMaterialUniforms(Yn,Y,X,rt,p.state.transmissionRenderTarget[E.id]),Ys.upload(R,Fu(Nt),Yn,T)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ys.upload(R,Fu(Nt),Yn,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&be.setValue(R,"center",k.center),be.setValue(R,"modelViewMatrix",k.modelViewMatrix),be.setValue(R,"normalMatrix",k.normalMatrix),be.setValue(R,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let An=Y.uniformsGroups;for(let bi=0,Si=An.length;bi<Si;bi++){let Bu=An[bi];N.update(Bu,On),N.bind(Bu,On)}}return On}function Yp(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function $p(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,z,q){pt.get(E.texture).__webglTexture=z,pt.get(E.depthTexture).__webglTexture=q;let Y=pt.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){let q=pt.get(E);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,q=0){U=E,C=z,I=q;let Y=!0,k=null,ut=!1,wt=!1;if(E){let Dt=pt.get(E);if(Dt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(R.FRAMEBUFFER,null),Y=!1;else if(Dt.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Dt.__hasExternalTextures)T.rebindTextures(E,pt.get(E.texture).__webglTexture,pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ut=E.depthTexture;if(Dt.__boundDepthTexture!==Ut){if(Ut!==null&&pt.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}let qt=E.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(wt=!0);let $t=pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[z])?k=$t[z][q]:k=$t[z],ut=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?k=pt.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?k=$t[q]:k=$t,L.copy(E.viewport),F.copy(E.scissor),H=E.scissorTest}else L.copy(Pt).multiplyScalar(X).floor(),F.copy(Ht).multiplyScalar(X).floor(),H=Kt;if(ot.bindFramebuffer(R.FRAMEBUFFER,k)&&Y&&ot.drawBuffers(E,k),ot.viewport(L),ot.scissor(F),ot.setScissorTest(H),ut){let Dt=pt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,Dt.__webglTexture,q)}else if(wt){let Dt=pt.get(E.texture),qt=z||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Dt.__webglTexture,q||0,qt)}w=-1},this.readRenderTargetPixels=function(E,z,q,Y,k,ut,wt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){ot.bindFramebuffer(R.FRAMEBUFFER,Lt);try{let Dt=E.texture,qt=Dt.format,$t=Dt.type;if(!vt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Y&&q>=0&&q<=E.height-k&&R.readPixels(z,q,Y,k,At.convert(qt),At.convert($t),ut)}finally{let Dt=U!==null?pt.get(U).__webglFramebuffer:null;ot.bindFramebuffer(R.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,z,q,Y,k,ut,wt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Lt=Lt[wt]),Lt){let Dt=E.texture,qt=Dt.format,$t=Dt.type;if(!vt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-Y&&q>=0&&q<=E.height-k){ot.bindFramebuffer(R.FRAMEBUFFER,Lt);let Ut=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.bufferData(R.PIXEL_PACK_BUFFER,ut.byteLength,R.STREAM_READ),R.readPixels(z,q,Y,k,At.convert(qt),At.convert($t),0);let ce=U!==null?pt.get(U).__webglFramebuffer:null;ot.bindFramebuffer(R.FRAMEBUFFER,ce);let ve=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Km(R,ve,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ut),R.deleteBuffer(Ut),R.deleteSync(ve),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,q=0){E.isTexture!==!0&&(zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);let Y=Math.pow(2,-q),k=Math.floor(E.image.width*Y),ut=Math.floor(E.image.height*Y),wt=z!==null?z.x:0,Lt=z!==null?z.y:0;T.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,q,0,0,wt,Lt,k,ut),ot.unbindTexture()},this.copyTextureToTexture=function(E,z,q=null,Y=null,k=0){E.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],z=arguments[2],k=arguments[3]||0,q=null);let ut,wt,Lt,Dt,qt,$t,Ut,ce,ve,Me=E.isCompressedTexture?E.mipmaps[k]:E.image;q!==null?(ut=q.max.x-q.min.x,wt=q.max.y-q.min.y,Lt=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,qt=q.min.y,$t=q.isBox3?q.min.z:0):(ut=Me.width,wt=Me.height,Lt=Me.depth||1,Dt=0,qt=0,$t=0),Y!==null?(Ut=Y.x,ce=Y.y,ve=Y.z):(Ut=0,ce=0,ve=0);let pn=At.convert(z.format),ue=At.convert(z.type),Nt;z.isData3DTexture?(T.setTexture3D(z,0),Nt=R.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(T.setTexture2DArray(z,0),Nt=R.TEXTURE_2D_ARRAY):(T.setTexture2D(z,0),Nt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);let ri=R.getParameter(R.UNPACK_ROW_LENGTH),de=R.getParameter(R.UNPACK_IMAGE_HEIGHT),On=R.getParameter(R.UNPACK_SKIP_PIXELS),bs=R.getParameter(R.UNPACK_SKIP_ROWS),Mn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Me.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Me.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Dt),R.pixelStorei(R.UNPACK_SKIP_ROWS,qt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,$t);let Tr=E.isDataArrayTexture||E.isData3DTexture,be=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Yn=pt.get(E),Ar=pt.get(z),An=pt.get(Yn.__renderTarget),bi=pt.get(Ar.__renderTarget);ot.bindFramebuffer(R.READ_FRAMEBUFFER,An.__webglFramebuffer),ot.bindFramebuffer(R.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let Si=0;Si<Lt;Si++)Tr&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pt.get(E).__webglTexture,k,$t+Si),E.isDepthTexture?(be&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pt.get(z).__webglTexture,k,ve+Si),R.blitFramebuffer(Dt,qt,ut,wt,Ut,ce,ut,wt,R.DEPTH_BUFFER_BIT,R.NEAREST)):be?R.copyTexSubImage3D(Nt,k,Ut,ce,ve+Si,Dt,qt,ut,wt):R.copyTexSubImage2D(Nt,k,Ut,ce,ve+Si,Dt,qt,ut,wt);ot.bindFramebuffer(R.READ_FRAMEBUFFER,null),ot.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else be?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Nt,k,Ut,ce,ve,ut,wt,Lt,pn,ue,Me.data):z.isCompressedArrayTexture?R.compressedTexSubImage3D(Nt,k,Ut,ce,ve,ut,wt,Lt,pn,Me.data):R.texSubImage3D(Nt,k,Ut,ce,ve,ut,wt,Lt,pn,ue,Me):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,k,Ut,ce,ut,wt,pn,ue,Me.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,k,Ut,ce,Me.width,Me.height,pn,Me.data):R.texSubImage2D(R.TEXTURE_2D,k,Ut,ce,ut,wt,pn,ue,Me);R.pixelStorei(R.UNPACK_ROW_LENGTH,ri),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,de),R.pixelStorei(R.UNPACK_SKIP_PIXELS,On),R.pixelStorei(R.UNPACK_SKIP_ROWS,bs),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Mn),k===0&&z.generateMipmaps&&R.generateMipmap(Nt),ot.unbindTexture()},this.copyTextureToTexture3D=function(E,z,q=null,Y=null,k=0){return E.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],z=arguments[3],k=arguments[4]||0),zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,q,Y,k)},this.initRenderTarget=function(E){pt.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){C=0,I=0,U=null,ot.reset(),yt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Ao=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Kr=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},hh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new A,Ro=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Vn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Vn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},jr=class extends xi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Os,Lr=new A,Bs=new A,zs=new A,ks=new bt,Dr=new bt,Ef=new Qt,Ka=new A,Ur=new A,ja=new A,Od=new bt,ec=new bt,Bd=new bt,Co=class extends Oe{constructor(t=new jr){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new hh(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new Ro(i,3,0,!1)),Os.setAttribute("uv",new Ro(i,2,3,!1))}this.geometry=Os,this.material=t,this.center=new bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Ef.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Qa(Ka.set(-.5,-.5,0),zs,a,Bs,s,r),Qa(Ur.set(.5,-.5,0),zs,a,Bs,s,r),Qa(ja.set(.5,.5,0),zs,a,Bs,s,r),Od.set(0,0),ec.set(1,0),Bd.set(1,1);let o=t.ray.intersectTriangle(Ka,Ur,ja,!1,Lr);if(o===null&&(Qa(Ur.set(-.5,.5,0),zs,a,Bs,s,r),ec.set(0,1),o=t.ray.intersectTriangle(Ka,ja,Ur,!1,Lr),o===null))return;let l=t.ray.origin.distanceTo(Lr);l<t.near||l>t.far||e.push({distance:l,point:Lr.clone(),uv:Pi.getInterpolation(Lr,Ka,Ur,ja,Od,ec,Bd,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Qa(n,t,e,i,s,r){ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Dr.x=r*ks.x-s*ks.y,Dr.y=s*ks.x+r*ks.y):Dr.copy(ks),n.copy(t),n.x+=Dr.x,n.y+=Dr.y,n.applyMatrix4(Ef)}var Qr=class extends mn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=cn,h=cn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Io=class extends Je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new Qt,zd=new Qt,to=[],kd=new gi,Yv=new Qt,Nr=new St,Fr=new Ni,ir=class extends St{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Io(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hs),kd.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(kd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hs),Fr.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(i),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),zd.multiplyMatrices(i,Hs),Nr.matrixWorld=zd,Nr.raycast(t,to);for(let a=0,o=to.length;a<o;a++){let l=to[a];l.instanceId=r,l.object=this,e.push(l)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,kh,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ta=class extends xi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Po=new A,Lo=new A,Hd=new Qt,Or=new $r,eo=new Ni,nc=new A,Vd=new A,uh=class extends Oe{constructor(t=new Ne,e=new ta){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Po.fromBufferAttribute(e,s-1),Lo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Po.distanceTo(Lo);t.setAttribute("lineDistance",new me(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;Hd.copy(s).invert(),Or.copy(t.ray).applyMatrix4(Hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),S=h.getX(x+1),_=no(this,t,Or,l,p,S);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=no(this,t,Or,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=no(this,t,Or,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=no(this,t,Or,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function no(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Po.fromBufferAttribute(a,s),Lo.fromBufferAttribute(a,r),e.distanceSqToSegment(Po,Lo,nc,Vd)>i)return;nc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(nc);if(!(l<t.near||l>t.far))return{distance:l,point:Vd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Gd=new A,Wd=new A,Do=class extends uh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Gd.fromBufferAttribute(e,s),Wd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Gd.distanceTo(Wd);t.setAttribute("lineDistance",new me(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sr=class extends mn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new A,s=[],r=[],a=[],o=new A,l=new Qt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ea=class extends Cn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dh=class extends ea{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var io=new A,ic=new qh,sc=new qh,rc=new qh,fh=class extends Cn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new A){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(io.subVectors(s[0],s[1]).add(s[0]),c=io);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(io.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=io),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ic.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),sc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),rc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),sc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),rc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ic.calc(l),sc.calc(l),rc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function $v(n,t){let e=1-n;return e*e*t}function Zv(n,t){return 2*(1-n)*n*t}function Jv(n,t){return n*n*t}function Wr(n,t,e,i){return $v(n,t)+Zv(n,e)+Jv(n,i)}function Kv(n,t){let e=1-n;return e*e*e*t}function jv(n,t){let e=1-n;return 3*e*e*n*t}function Qv(n,t){return 3*(1-n)*n*n*t}function ty(n,t){return n*n*n*t}function Xr(n,t,e,i,s){return Kv(n,t)+jv(n,e)+Qv(n,i)+ty(n,s)}var Uo=class extends Cn{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ph=class extends Cn{constructor(t=new A,e=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new A){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y),Xr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends Cn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mh=class extends Cn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends Cn{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gh=class extends Cn{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y),Wr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Xd(o,l.x,c.x,h.x,u.x),Xd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},qd=Object.freeze({__proto__:null,ArcCurve:dh,CatmullRomCurve3:fh,CubicBezierCurve:Uo,CubicBezierCurve3:ph,EllipseCurve:ea,LineCurve:No,LineCurve3:mh,QuadraticBezierCurve:Fo,QuadraticBezierCurve3:gh,SplineCurve:Oo}),xh=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new qd[s.type]().fromJSON(s))}return this}},Bo=class extends xh{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new No(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Fo(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Uo(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Oo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ea(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ge=class n extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;S(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function S(){let v=new A,D=new A,C=0,I=(e-t)/i;for(let U=0;U<=r;U++){let w=[],y=U/r,L=y*(e-t)+t;for(let F=0;F<=s;F++){let H=F/s,$=H*l+o,j=Math.sin($),V=Math.cos($);D.x=L*j,D.y=-y*i+m,D.z=L*V,u.push(D.x,D.y,D.z),v.set(j,I,V).normalize(),d.push(v.x,v.y,v.z),f.push(H,1-y),w.push(g++)}x.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){let y=x[w][U],L=x[w+1][U],F=x[w+1][U+1],H=x[w][U+1];(t>0||w!==0)&&(h.push(y,L,H),C+=3),(e>0||w!==r-1)&&(h.push(L,F,H),C+=3)}c.addGroup(p,C,0),p+=C}function _(v){let D=g,C=new bt,I=new A,U=0,w=v===!0?t:e,y=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let $=F/s*l+o,j=Math.cos($),V=Math.sin($);I.x=w*V,I.y=m*y,I.z=w*j,u.push(I.x,I.y,I.z),d.push(0,y,0),C.x=j*.5+.5,C.y=V*.5*y+.5,f.push(C.x,C.y),g++}for(let F=0;F<s;F++){let H=D+F,$=L+F;v===!0?h.push($,$+1,H):h.push($+1,$,H),U+=3}c.addGroup(p,U,v===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rr=class n extends Ge{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_h=class n extends Ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let _=new A,v=new A,D=new A;for(let C=0;C<e.length;C+=3)f(e[C+0],_),f(e[C+1],v),f(e[C+2],D),l(_,v,D,S)}function l(S,_,v,D){let C=D+1,I=[];for(let U=0;U<=C;U++){I[U]=[];let w=S.clone().lerp(v,U/C),y=_.clone().lerp(v,U/C),L=C-U;for(let F=0;F<=L;F++)F===0&&U===C?I[U][F]=w:I[U][F]=w.clone().lerp(y,F/L)}for(let U=0;U<C;U++)for(let w=0;w<2*(C-U)-1;w++){let y=Math.floor(w/2);w%2===0?(d(I[U][y+1]),d(I[U+1][y]),d(I[U][y])):(d(I[U][y+1]),d(I[U+1][y+1]),d(I[U+1][y]))}}function c(S){let _=new A;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(S),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let S=new A;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];let v=m(S)/2/Math.PI+.5,D=p(S)/Math.PI+.5;a.push(v,1-D)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){let _=a[S+0],v=a[S+2],D=a[S+4],C=Math.max(_,v,D),I=Math.min(_,v,D);C>.9&&I<.1&&(_<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),D<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,_){let v=S*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let S=new A,_=new A,v=new A,D=new A,C=new bt,I=new bt,U=new bt;for(let w=0,y=0;w<r.length;w+=9,y+=6){S.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),C.set(a[y+0],a[y+1]),I.set(a[y+2],a[y+3]),U.set(a[y+4],a[y+5]),D.copy(S).add(_).add(v).divideScalar(3);let L=m(D);x(C,y+0,S,L),x(I,y+2,_,L),x(U,y+4,v,L)}}function x(S,_,v,D){D<0&&S.x===1&&(a[_]=S.x-1),v.x===0&&v.z===0&&(a[_]=D/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var na=class extends Bo{constructor(t){super(t),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Bo().fromJSON(s))}return this}},ey={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=wf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=ay(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return ia(r,a,e,o,l,f,0),a}};function wf(n,t,e,i,s){let r,a;if(s===xy(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Yd(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Yd(r,n[r],n[r+1],a);return a&&Zo(a,a.next)&&(ra(a),a=a.next),a}function as(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Zo(e,e.next)||Te(e.prev,e,e.next)===0)){if(ra(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ia(n,t,e,i,s,r,a){if(!n)return;!a&&r&&uy(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?iy(n,i,s,r):ny(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ra(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=sy(as(n),t,e),ia(n,t,e,i,s,r,2)):a===2&&ry(n,t,e,i,s,r):ia(as(n),t,e,i,s,r,1);break}}}function ny(n){let t=n.prev,e=n,i=n.next;if(Te(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Gs(s,o,r,l,a,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function iy(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Te(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=vh(f,g,t,e,i),S=vh(x,m,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=p&&v&&v.z<=S;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Gs(o,h,l,u,c,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Gs(o,h,l,u,c,d,v.x,v.y)&&Te(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Gs(o,h,l,u,c,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Gs(o,h,l,u,c,d,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function sy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Zo(s,r)&&Tf(s,i,i.next,r)&&sa(s,r)&&sa(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ra(i),ra(i.next),i=n=r),i=i.next}while(i!==n);return as(i)}function ry(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&py(a,o)){let l=Af(a,o);a=as(a,a.next),l=as(l,l.next),ia(a,t,e,i,s,r,0),ia(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ay(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=wf(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(fy(c));for(s.sort(oy),r=0;r<s.length;r++)e=ly(s[r],e);return e}function oy(n,t){return n.x-t.x}function ly(n,t){let e=cy(n,t);if(!e)return t;let i=Af(e,n);return as(i,i.next),as(e,e.next)}function cy(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Gs(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),sa(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&hy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function hy(n,t){return Te(n.prev,n,t.prev)<0&&Te(t.next,n,n.next)<0}function uy(n,t,e,i){let s=n;do s.z===0&&(s.z=vh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,dy(s)}function dy(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function vh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function fy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gs(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function py(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!my(n,t)&&(sa(n,t)&&sa(t,n)&&gy(n,t)&&(Te(n.prev,n,t.prev)||Te(n,t.prev,t))||Zo(n,t)&&Te(n.prev,n,n.next)>0&&Te(t.prev,t,t.next)>0)}function Te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Zo(n,t){return n.x===t.x&&n.y===t.y}function Tf(n,t,e,i){let s=ro(Te(n,t,e)),r=ro(Te(n,t,i)),a=ro(Te(e,i,n)),o=ro(Te(e,i,t));return!!(s!==r&&a!==o||s===0&&so(n,e,t)||r===0&&so(n,i,t)||a===0&&so(e,n,i)||o===0&&so(e,t,i))}function so(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ro(n){return n>0?1:n<0?-1:0}function my(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Tf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function sa(n,t){return Te(n.prev,n,n.next)<0?Te(n,t,n.next)>=0&&Te(n,n.prev,t)>=0:Te(n,t,n.prev)<0||Te(n,n.next,t)<0}function gy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Af(n,t){let e=new yh(n.i,n.x,n.y),i=new yh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Yd(n,t,e,i){let s=new yh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ra(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xy(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var qr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];$d(t),Zd(i,t);let a=t.length;e.forEach($d);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Zd(i,e[l]);let o=ey.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function $d(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Zd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var zo=class n extends _h{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ko=class n extends Ne{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new A,g=new bt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let S=p+m,_=S,v=S+i+1,D=S+i+2,C=S+1;o.push(_,v,C),o.push(v,D,C)}}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ho=class n extends Ne{constructor(t=new na([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(r,3)),this.setAttribute("uv",new me(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;qr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let S=g[m];qr.isClockWise(S)===!0&&(g[m]=S.reverse())}let x=qr.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){let S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,p=x.length;m<p;m++){let S=x[m],_=S[0]+u,v=S[1]+u,D=S[2]+u;i.push(_,v,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _y(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function _y(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Tn=class n extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,d=new A,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let S=[],_=p/i,v=0;p===0&&a===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){let C=D/e;u.x=-t*Math.cos(s+C*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+C*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+v,1-_),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){let _=h[p][S+1],v=h[p][S],D=h[p+1][S],C=h[p+1][S+1];(p!==0||a>0)&&f.push(_,v,C),(p!==i-1||l<Math.PI)&&f.push(v,D,C)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fi=class n extends Ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new A,u=new A,d=new A;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;a.push(x,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var te=class extends xi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pf,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ao(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function vy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ar=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mh=class extends ar{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vu:r=t,o=2*e-i;break;case Gu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vu:a=t,l=2*i-e;break;case Gu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let D=0;D!==o;++D)r[D]=p*a[h+D]+S*a[c+D]+_*a[l+D]+v*a[u+D];return r}},bh=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Sh=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case qc:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&vy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=qc;var os=class extends Wn{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=mo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends Wn{};Eh.prototype.ValueTypeName="color";var wh=class extends Wn{};wh.prototype.ValueTypeName="number";var Th=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vo=class extends Wn{InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Wn{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=mo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends Wn{};Ah.prototype.ValueTypeName="vector";var Rh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},yy=new Rh,Ch=class{constructor(t){this.manager=t!==void 0?t:yy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ch.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Go=class extends or{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ac=new Qt,Jd=new A,Kd=new A,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jd),Kd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kd),e.updateMatrixWorld(),ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ih=class extends aa{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=tr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Wo=class extends or{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},jd=new Qt,Br=new A,oc=new A,Ph=class extends aa{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Br.setFromMatrixPosition(t.matrixWorld),i.position.copy(Br),oc.copy(i.position),oc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(oc),i.updateMatrixWorld(),s.makeTranslation(-Br.x,-Br.y,-Br.z),jd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jd)}},Xo=class extends or{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Lh=class extends aa{constructor(){super(new Eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Lh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Yh="\\[\\]\\.:\\/",My=new RegExp("["+Yh+"]","g"),$h="[^"+Yh+"]",by="[^"+Yh.replace("\\.","")+"]",Sy=/((?:WC+[\/:])*)/.source.replace("WC",$h),Ey=/(WCOD+)?/.source.replace("WCOD",by),wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),Ty=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),Ay=new RegExp("^"+Sy+Ey+wy+Ty+"$"),Ry=["material","materials","bones","map"],Dh=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(My,"")}static parseTrackName(t){let e=Ay.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ry.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Dh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var Qd=new Qt,la=class{constructor(t,e,i=0,s=1/0){this.ray=new $r(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(t,e=!0,i=[]){return Uh(t,this,i,e),i.sort(tf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Uh(t[s],this,i,e);return i.sort(tf),i}};function tf(n,t){return n.distance-t.distance}function Uh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Uh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var cs={width:10.29,depth:7.7,depthWithBalcony:8.97,height:2.62,officialArea:"77,3",winSill:.05,winTop:2.42,walls:[{axis:"x",t1:-.3,t2:0,from:-.3,to:10.59,ext:1,holes:[{a:6.2,b:7.2,type:"door"}]},{axis:"x",t1:7.7,t2:8,from:-.3,to:10.59,ext:1,holes:[{a:1.09,b:2.91,type:"win"},{a:4.74,b:6.51,type:"win"},{a:7.85,b:8.65,type:"balcony"},{a:8.65,b:9.66,type:"fixed"}]},{axis:"z",t1:-.3,t2:0,from:0,to:7.7,ext:1},{axis:"z",t1:10.29,t2:10.59,from:0,to:7.7,ext:1},{axis:"z",t1:4.05,t2:4.17,from:2.83,to:7.7},{axis:"z",t1:7.17,t2:7.29,from:2.83,to:7.7},{axis:"x",t1:2.83,t2:2.95,from:4.05,to:10.29,holes:[{a:5.77,b:6.6,type:"door"},{a:7.42,b:8.25,type:"door"}]},{axis:"z",t1:8.47,t2:8.59,from:0,to:2.83,holes:[{a:.26,b:.9,type:"door"},{a:1.75,b:2.43,type:"door"}]},{axis:"x",t1:1,t2:1.12,from:8.59,to:10.29}],doors:[{x:7.2,z:-.15,w:.95,angle:150,entry:1},{x:5.77,z:2.89,w:.8,angle:-35},{x:7.42,z:2.89,w:.8,angle:-35},{x:8.53,z:.26,w:.62,angle:-125},{x:8.53,z:2.43,w:.66,angle:125},{x:7.88,z:7.85,w:.75,angle:35,white:1}],rooms:[{name:"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F",area:31.18,floor:"oak",rects:[[0,0,4.05,7.7]],label:[2,3.9]},{name:"\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439",area:12.62,floor:"stone",rects:[[4.05,0,8.47,2.83]],label:[6.2,1.5]},{name:"\u041A\u0456\u043C\u043D\u0430\u0442\u0430",area:14.2,floor:"light",rects:[[4.17,2.95,7.17,7.7]],label:[5.67,5.3]},{name:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",area:14.25,floor:"walnut",rects:[[7.29,2.95,10.29,7.7]],label:[8.8,5.3]},{name:"\u0412\u0430\u043D\u043D\u0430",area:2.8,floor:"tile",rects:[[8.59,1.12,10.29,2.83]],label:[9.2,2]},{name:"\u0422\u0443\u0430\u043B\u0435\u0442",area:1.65,floor:"tile",rects:[[8.59,0,10.29,1]],label:[9.2,.5]},{name:"\u0411\u0430\u043B\u043A\u043E\u043D",area:2.13,floor:"stone",rects:[[7.79,8,9.89,8.870000000000001]],label:[8.84,8.45]}],balcony:[[7.69,8,7.79,8.97],[9.89,8,9.99,8.97],[7.69,8.870000000000001,9.99,8.97]],fixtures:[{type:"counter",r:[0,0,4.05,.6],sink:[1.32,1.88],hob:[2.52,3.08]},{type:"fridge",r:[0,.6,.6,1.2]},{type:"tall",r:[0,1.2,.6,1.8]},{type:"vent",r:[4.05,0,4.3,.66]},{type:"panel",r:[7.4,0,7.75,.08]},{type:"bath",r:[9.52,1.15,10.29,2.8]},{type:"washer",r:[8.86,1.15,9.3,1.75]},{type:"sink",r:[8.8,2.35,9.43,2.83]},{type:"toilet",r:[9.6,.24,10.29,.68],back:[10.08,.24,10.29,.68]}],power:[{x:2,z:0,f:"S",k:"kitchen"},{x:3.2,z:0,f:"S",k:"kitchen"},{x:2.8,z:0,f:"S",k:"hood"},{x:0,z:3.24,f:"E",k:"socket"},{x:0,z:5.31,f:"E",k:"socket2"},{x:0,z:6.7,f:"E",k:"socket"},{x:4.05,z:3.3,f:"W",k:"switch"},{x:6.05,z:0,f:"S",k:"intercom"},{x:6.05,z:0,f:"S",k:"switch2"},{x:8,z:0,f:"S",k:"net"},{x:4.17,z:4.2,f:"E",k:"socket"},{x:4.17,z:6.33,f:"E",k:"socket2"},{x:7.17,z:5.27,f:"W",k:"socket"},{x:6.75,z:2.95,f:"S",k:"switch"},{x:5.4,z:2.95,f:"S",k:"net"},{x:10.29,z:3.97,f:"W",k:"socket"},{x:10.29,z:6.11,f:"W",k:"socket2"},{x:7.29,z:5.1,f:"E",k:"socket"},{x:8.4,z:2.95,f:"S",k:"switch"},{x:9.2,z:2.95,f:"S",k:"ac"},{x:9.9,z:1.12,f:"S",k:"boiler"},{x:8.59,z:2.6,f:"E",k:"km"},{x:8.47,z:1.3,f:"W",k:"switch2"}],lamps:[[2,1.7],[2,5.3],[6.3,1.4],[5.67,5.3],[8.8,5.3],[9.4,2],[9.4,.5]],start:[6.7,.9,3.7]},Cy={x1:4.17,x2:6.08,z2:1.59,wall:.1,door:[.35,1.15]};function Rf(n){let t=Cy,e=t.x2+t.wall,i=t.z2+t.wall;n.closet=t,n.walls.push({axis:"z",t1:4.05,t2:t.x1,from:.66,to:t.z2},{axis:"x",t1:t.z2,t2:i,from:4.05,to:e},{axis:"z",t1:t.x2,t2:e,from:0,to:t.z2,holes:[{a:t.door[0],b:t.door[1],type:"door"}]}),n.doors.push({x:(t.x2+e)/2,z:t.door[0],w:t.door[1]-t.door[0],angle:-125});let s=n.rooms.find(r=>r.name==="\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439");s.rects=[[e,0,8.47,2.83],[4.05,i,e,2.83]],s.area=0,s.label=[7.25,1.5],n.rooms.splice(n.rooms.indexOf(s)+1,0,{name:"\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430",floor:s.floor,floorAs:"\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439",rects:[[t.x1,0,t.x2,t.z2]],label:[5.25,1.05]});for(let r of[s,n.rooms[n.rooms.indexOf(s)+1]])r.area=r.rects.reduce((a,[o,l,c,h])=>a+(c-o)*(h-l),0);for(let r of n.power)r.x===6.05&&r.z===0&&(r.x=e,r.z=t.door[1]+.25,r.f="E");return n.lamps.push([5.2,1.1]),n}function Iy(n,t,e,i,s=2){let r=s*2+1;i=Math.max(5e-4,Math.min(i,n/2-1e-4,t/2-1e-4,e/2-1e-4));let a=new Ie(1,1,1,r,r,r).toNonIndexed(),o=a.attributes.position.array,l=a.attributes.normal.array,c=new A(n/2-i,t/2-i,e/2-i),h=new A,u=new A,d=.5/r;for(let f=0;f<o.length;f+=3)h.fromArray(o,f),u.copy(h),u.x-=Math.sign(u.x)*d,u.y-=Math.sign(u.y)*d,u.z-=Math.sign(u.z)*d,u.normalize(),o[f]=c.x*Math.sign(h.x)+u.x*i,o[f+1]=c.y*Math.sign(h.y)+u.y*i,o[f+2]=c.z*Math.sign(h.z)+u.z*i,l[f]=u.x,l[f+1]=u.y,l[f+2]=u.z;return a.deleteAttribute("uv"),a.attributes.position.needsUpdate=!0,a}var Cf=new Map;function Jo(n,t,e,i){let s=[n,t,e,i].map(a=>Math.round(a*1e3)).join(":"),r=Cf.get(s);return r||(r=Iy(Math.abs(n),Math.abs(t),Math.abs(e),i,i>.03?3:2),r.userData.cached=!0,Cf.set(s,r)),r}function Ko(n,t,e,i){let s=Math.min(Math.abs(n),Math.abs(t),Math.abs(e));return s<.012?0:i?Math.min(.08,s*.45):Math.min(.018,s*.3)}var ua=[{id:"raw",short:"\u042F\u043A \u0454",name:"\u042F\u043A \u0454",sub:"\u0437\u0430\u0440\u0430\u0437: \u0441\u0442\u044F\u0436\u043A\u0430, \u0431\u0456\u043B\u0456 \u0441\u0442\u0456\u043D\u0438, \u0431\u0435\u0437 \u0434\u0432\u0435\u0440\u0435\u0439"},{id:"base",short:"\u0420\u0435\u043C\u043E\u043D\u0442",name:"\u0420\u0435\u043C\u043E\u043D\u0442",sub:"\u043F\u0435\u0440\u0448\u0438\u0439 \u0432\u0430\u0440\u0456\u0430\u043D\u0442: \u043F\u0456\u0434\u043B\u043E\u0433\u0430, \u043A\u0443\u0445\u043D\u044F, \u0432\u0430\u043D\u043D\u0430"},{id:"scandi",short:"\u0421\u043A\u0430\u043D\u0434\u0456",name:"\u0421\u043A\u0430\u043D\u0434\u0438\u043D\u0430\u0432\u0441\u044C\u043A\u0438\u0439",sub:"\u0441\u0432\u0456\u0442\u043B\u0438\u0439 \u0434\u0443\u0431, \u0431\u0456\u043B\u0435, \u0441\u0456\u0440\u0435 \u0439 \u0433\u0456\u0440\u0447\u0438\u0447\u043D\u0435",wall:16250610,door:15921386,cabinet:16052972,counter:13215612,upper:16052972,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"ash",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"ash",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"ash",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"ash",\u0412\u0430\u043D\u043D\u0430:"tileWhite",\u0422\u0443\u0430\u043B\u0435\u0442:"tileWhite",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:15262680,bedroom:12174527,room:15789024},sofa:12106685,cushion:14263870,wood:13939852,metal:1974050,rug:15328474,rug2:13617339,bed:15855593,duvet:14475232,throw:14263870,textile:15987180,plants:3,shade:16777215,lamp:16769712},{id:"japandi",short:"Japandi",name:"Japandi",sub:"\u0442\u0435\u043F\u043B\u0438\u0439 \u043C\u0456\u043D\u0456\u043C\u0430\u043B\u0456\u0437\u043C: \u0431\u0435\u0436, \u0433\u043E\u0440\u0456\u0445, \u043E\u043B\u0438\u0432\u043A\u0430",wall:15525079,door:12032632,cabinet:8357218,counter:15327956,upper:15327956,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"oakWarm",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"oakWarm",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"oakWarm",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"oakWarm",\u0412\u0430\u043D\u043D\u0430:"tileSand",\u0422\u0443\u0430\u043B\u0435\u0442:"tileSand",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:14273461,bedroom:13350810,room:14931908},sofa:14208184,cushion:11887935,wood:7031346,metal:2762274,rug:13483942,rug2:12167304,bed:7031346,duvet:15196112,throw:9080682,textile:14997958,plants:2,shade:15853263,lamp:16765850,low:!0},{id:"loft",short:"\u041B\u043E\u0444\u0442",name:"\u041B\u043E\u0444\u0442",sub:"\u0433\u0440\u0430\u0444\u0456\u0442, \u0433\u043E\u0440\u0456\u0445, \u043A\u043E\u043D\u044C\u044F\u0447\u043D\u0430 \u0448\u043A\u0456\u0440\u0430 \u0439 \u0447\u043E\u0440\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B",wall:15329509,door:2829616,cabinet:2500651,counter:9267786,upper:2500651,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"walnutDark",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"polished",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"walnutDark",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"walnutDark",\u0412\u0430\u043D\u043D\u0430:"tileDark",\u0422\u0443\u0430\u043B\u0435\u0442:"tileDark",\u0411\u0430\u043B\u043A\u043E\u043D:"polished"},accent:{living:10132638,bedroom:6119524,room:10724775},sofa:9064234,cushion:14209734,wood:5913382,metal:1381912,rug:6053731,rug2:4079684,bed:2829616,duvet:12567236,throw:9064234,textile:9409430,plants:2,shade:1381912,lamp:16760944},{id:"lviv",short:"\u041A\u043B\u0430\u0441\u0438\u043A\u0430",name:"\u041B\u044C\u0432\u0456\u0432\u0441\u044C\u043A\u0430 \u043A\u043B\u0430\u0441\u0438\u043A\u0430",sub:"\u0441\u043C\u0430\u0440\u0430\u0433\u0434, \u044F\u043B\u0438\u043D\u043A\u0430-\u043F\u0430\u0440\u043A\u0435\u0442, \u043B\u0430\u0442\u0443\u043D\u044C \u0456 \u043E\u043A\u0441\u0430\u043C\u0438\u0442",wall:16052198,door:16052198,cabinet:3099199,counter:15525853,upper:16052198,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"herring",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"herring",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"herring",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"herring",\u0412\u0430\u043D\u043D\u0430:"tileGreen",\u0422\u0443\u0430\u043B\u0435\u0442:"tileGreen",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:3099199,bedroom:7027263,room:3030876},sofa:3030876,cushion:13214026,wood:7162415,metal:12095818,rug:9190196,rug2:14271644,bed:7027263,duvet:15920610,throw:13214026,textile:15195336,plants:3,shade:15853263,lamp:16765066,classic:!0},{id:"avtor",short:"\u0410\u0432\u0442\u043E\u0440\u0441\u044C\u043A\u0438\u0439",name:"\u0410\u0432\u0442\u043E\u0440\u0441\u044C\u043A\u0438\u0439",sub:"\u0433\u043B\u0438\u043D\u0430 \u0439 \u0447\u043E\u0440\u043D\u0438\u043B\u044C\u043D\u0430 \u044F\u043B\u0438\u043D\u0430, \u043B\u0430\u0442\u0443\u043D\u044C, \u044F\u043B\u0438\u043D\u043A\u0430-\u043F\u0430\u0440\u043A\u0435\u0442",wall:15722975,door:14933197,cabinet:2766382,counter:14274492,upper:15722975,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"herring",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"herring",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"herring",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"herring",\u0412\u0430\u043D\u043D\u0430:"tileSand",\u0422\u0443\u0430\u043B\u0435\u0442:"tileSand",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:11101247,bedroom:3096903,room:13350805},sofa:15064785,cushion:11753263,wood:6243632,metal:11570519,rug:13221028,rug2:10391154,bed:6243632,duvet:15327956,throw:12618302,textile:15261904,plants:3,shade:15721679,lamp:16767392,low:!0}];function If(n,t,e,i){return{herring:()=>n(512,512,(a,o,l)=>{let c=i(41),h=128,u=32;a.fillStyle="#7a5434",a.fillRect(0,0,o,l);for(let d=-2;d<12;d++)for(let f=-2;f<10;f++)for(let g of[0,1]){a.save(),a.translate(f*2*u*1.414+(g?u*1.414:0),d*h*.707*.7+0),a.rotate(g?-Math.PI/4:Math.PI/4);let x=(c()-.5)*16;a.fillStyle=`hsl(${28+(c()-.5)*6},45%,${36+x}%)`,a.fillRect(0,0,h,u),a.strokeStyle="rgba(30,15,5,.45)",a.lineWidth=1.5,a.strokeRect(0,0,h,u),a.restore()}},.9,.9),polished:()=>n(512,512,(a,o,l)=>{let c=i(9);a.fillStyle="#b4b3ae",a.fillRect(0,0,o,l);for(let h=0;h<6e3;h++){let u=150+c()*60|0;a.fillStyle=`rgba(${u},${u},${u},${.03+c()*.05})`;let d=1+c()*5;a.fillRect(c()*o,c()*l,d,d)}},.4,.4),ash:()=>t([38,30,76],51),oakWarm:()=>t([30,42,60],61),walnutDark:()=>t([24,35,30],71),tileWhite:()=>e("#f2f3f3","#eceeee",3),tileSand:()=>e("#d8ccb6","#d2c5ae",3),tileDark:()=>e("#4a4d51","#45484c",3),tileGreen:()=>e("#5d7d6c","#577665",5)}}function Pf(n,t,e,i={}){let s=new oe,r=new Map,a=(b,P=.7,O=0)=>{let B=b+":"+P+":"+O;return r.has(B)||r.set(B,new te({color:b,roughness:P,metalness:O})),r.get(B)},o=(b,P,O,B,st,G,K,at)=>{let ft=Math.abs(O-b),dt=G-st,Wt=Math.abs(B-P),At=Ko(ft,dt,Wt,K.roughness>=.9&&K.metalness===0),yt=new St(At>0?Jo(ft,dt,Wt,At):new Ie(ft,dt,Wt),K);return yt.position.set((b+O)/2,(st+G)/2,(P+B)/2),yt.castShadow=!0,yt.receiveShadow=!0,yt.userData.y1=st,yt.userData.h=dt,s.add(yt),at&&e.push([Math.min(b,O),Math.min(P,B),Math.max(b,O),Math.max(P,B),2]),yt},l=(b,P,O,B,st,G,K,at=16)=>{let ft=new St(new Ge(O,B,G-st,at),K);return ft.position.set(b,(st+G)/2,P),ft.castShadow=!0,s.add(ft),ft},c=(b,P,O,B,st)=>{let G=new St(new Tn(B,14,10),st);return G.position.set(b,P,O),G.castShadow=!0,s.add(G),G},h=t.width,u=t.depth,d=2.95,f=a(n.wood,.6),g=a(n.metal,.4,.6),x=a(n.sofa,.95),m=a(n.cushion,.95),p=a(n.textile,.95),S=a(16448250,.5),_=n.low?.05:.14,v=(b,P,O,B,st)=>{let G=new te({color:st,roughness:.9});i.addWallAO&&i.addWallAO(G);let K=o(b,P,O,B,0,t.height-.01,G);K.userData.wallLike=!0,K.castShadow=!1};v(.001,2.6,.012,u,n.accent.living),v(h-.012,d+.02,h-.001,u,n.accent.bedroom),v(4.18,d+.02,4.19,u,n.accent.room);let D=4.05,C=.65,I=(D-C)/5,U=i.addDepth?i.addDepth(new te({color:n.upper,roughness:.55})):a(n.upper,.55);U.userData.own=!0,o(C,0,D,.36,1.45,2.25,U),o(C+.02,.36,D-.02,.365,1.47,2.23,a(n.upper,.4));for(let b=C+I;b<D-.05;b+=I)o(b-.004,.362,b+.004,.37,1.47,2.23,a(2236962,.6));let w=a(12172996,.25,.9);for(let b=C+I/2;b<D;b+=I)o(b-.09,.37,b+.09,.39,1.5,1.515,w),o(b-.09,.6,b+.09,.625,.78,.795,w);for(let b=C+I;b<D-.05;b+=I)o(b-.003,.598,b+.003,.606,.12,.84,a(3355443,.6));l(1.6,.1,.022,.026,.9,1.18,w);{let b=new St(new Fi(.11,.016,8,16,Math.PI),w);b.position.set(1.6,1.18,.21),b.rotation.y=Math.PI/2,s.add(b)}for(let[b,P,O]of[[2.65,.18,.09],[2.95,.18,.07],[2.65,.42,.07],[2.95,.42,.09]]){let B=new St(new Fi(O,.006,6,28),a(5592405,.5));B.rotation.x=Math.PI/2,B.position.set(b,.908,P),s.add(B)}{let b=a(1184792,.1,.35),P=a(1776928,.3),O=a(12765132,.22,.85),B=a(2500651,.35),st=.6;o(st,.66,st+.02,.69,.25,2.05,O),o(st,.6,st+.006,1.2,1.28,1.31,a(2042404,.5));let G=1.26,K=1.74;o(st,G,st+.025,K,.82,1.42,b),o(st+.012,G+.03,st+.02,K-.03,.9,1.3,P),o(st+.025,G,st+.035,K,1.34,1.4,B),o(st+.035,G+.05,st+.045,K-.05,1.355,1.37,O),o(st,G,st+.025,K,1.47,1.8,b),o(st+.012,G+.03,st+.02,K-.22,1.52,1.74,P),o(st+.012,K-.2,st+.02,K-.04,1.54,1.76,B),o(st+.035,G+.05,st+.045,K-.05,1.78,1.792,O),o(2.42,0,3.18,.4,1.36,1.5,a(n.upper,.5),!1),o(2.47,.36,3.13,.5,1.28,1.42,b),o(2.5,.05,3.1,.38,1.345,1.36,O),c(2.8,1.375,.3,.028,new Ue({color:16773590}))}let y=((i.layout|0)%8+8)%8,L=(b,P,O)=>{let B=n.id==="scandi"?a(15921386,.6):n.id==="loft"?a(9064234,.8):n.classic?a(n.sofa,.95):f;o(b-.21,P-.21,b+.21,P+.21,.44,.48,B);for(let[G,K]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])o(b+G-.015,P+K-.015,b+G+.015,P+K+.015,0,.44,n.id==="loft"?g:f);let st=b-O*.2;o(st-.02,P-.2,st+.02,P+.2,.48,.9,B)},F=(b,P)=>{if(o(b-1.1,P-.9,b+1.1,P+.9,.001,.011,a(n.rug2,1)),n.classic)l(b,P,.55,.55,.72,.76,f,32),l(b,P,.06,.12,0,.72,f),e.push([b-.55,P-.55,b+.55,P+.55,2]);else{o(b-.7,P-.42,b+.7,P+.42,.72,.76,f,!0);for(let[O,B]of[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]])o(b+O-.025,P+B-.025,b+O+.025,P+B+.025,0,.72,n.id==="loft"?g:f)}L(b-.95,P-.2,1),L(b-.95,P+.25,1),L(b+.95,P-.2,-1),L(b+.95,P+.25,-1),l(b,P,.05,.07,.76,.97,a(10133642,.5));for(let[O,B,st]of[[.06,1.06,.02],[-.05,1.12,-.03],[.01,1.18,.05]])c(b+O,B,P+st,.045,a(6126938,.9));for(let O of n.classic?[0]:[-.4,.4]){o(b+O-.004,P-.004,b+O+.004,P+.004,1.75,2.7,g);let B=new St(new rr(n.classic?.32:.17,.22,24,1,!0),a(n.shade,.6,n.id==="loft"?.5:0));B.material.side=Ze,B.position.set(b+O,1.68,P),s.add(B),c(b+O,1.6,P,.05,new Ue({color:n.lamp}))}},H=(b,P,O,B,st)=>{o(b,P,O,B,_,_+.3,x,!0),o(b,P,b+.24,B,_+.3,_+.78,x),o(b,P,O,P+.18,_+.3,_+.55,x),o(b,B-.18,O,B,_+.3,_+.55,x);let G=Math.max(2,Math.round((B-P-.3)/.8)),K=(B-P-.3)/G;for(let at=0;at<G;at++){let ft=P+.15+K*(at+.5);o(b+.24,ft-K/2+.03,O-.04,ft+K/2-.03,_+.3,_+.42,x)}if(o(b+.24,P+.3,b+.36,P+.75,_+.42,_+.82,m),o(b+.24,B-.75,b+.36,B-.3,_+.42,_+.82,m),o(b+.26,B-.88,O-.05,B-.32,_+.43,_+.475,a(n.throw,.95)),o(O-.05,B-.88,O+.04,B-.32,_+.08,_+.44,a(n.throw,.95)),!n.low)for(let[at,ft]of[[b+.06,P+.06],[O-.06,P+.06],[b+.06,B-.06],[O-.06,B-.06]])o(at-.02,ft-.02,at+.02,ft+.02,0,_,g);st&&(o(b,B-.02,O+.78,B+.9,_,_+.3,x,!0),o(b,B+.72,O+.78,B+.9,_+.3,_+.55,x))},$=(b,P)=>{if(n.low||n.classic)l(b,P,.45,.45,.32,.36,f,32),l(b,P,.36,.36,0,.32,f,32),e.push([b-.4,P-.4,b+.4,P+.4,2]);else{o(b-.4,P-.5,b+.4,P+.5,.36,.4,n.id==="loft"?a(5913382,.5):f,!0);for(let[G,K]of[[b-.37,P-.47],[b+.37,P-.47],[b-.37,P+.47],[b+.37,P+.47]])o(G-.015,K-.015,G+.015,K+.015,0,.36,g)}let O=n.low||n.classic?.365:.405,B=o(b-.3,P-.32,b-.02,P-.1,O,O+.022,a(3030876,.7));B.rotation.y=.16;let st=o(b-.27,P-.3,b-.05,P-.12,O+.022,O+.04,a(13214026,.7));st.rotation.y=-.09,c(b,.45,P,.07,a(n.cushion,.5))},j=(b,P)=>{o(3.62,b,4.04,P,n.low?0:.2,.55,n.id==="loft"?g:f,!0),o(3.99,(b+P)/2-.6,4.04,(b+P)/2+.6,1,1.68,a(789775,.25,.3))},V=null,rt=()=>{if(V)return V;if(!i.canvasTex)return V=a(n.rug,1);let b=O=>"#"+O.toString(16).padStart(6,"0"),P=i.canvasTex(256,256,(O,B,st)=>{O.fillStyle=b(n.rug),O.fillRect(0,0,B,st),O.strokeStyle=b(n.rug2),O.lineWidth=2,O.globalAlpha=.4;for(let G=3;G<st;G+=7)O.beginPath(),O.moveTo(0,G),O.lineTo(B,G),O.stroke();O.globalAlpha=.14;for(let G=3;G<B;G+=7)O.beginPath(),O.moveTo(G,0),O.lineTo(G,st),O.stroke()},1.6,1.6);return V=new te({map:P,roughness:1}),V.userData.own=!0,V},X=(b,P,O,B)=>{o(b,P,O,B,.002,.012,rt()),n.classic&&o(b+.15,P+.15,O-.15,B-.15,.0125,.014,a(n.rug2,1))},nt=(b,P)=>{o(b-.4,P-.4,b+.4,P+.4,_,_+.32,m,!0),o(b-.4,P+.22,b+.4,P+.4,_+.32,_+.8,m)},ct=()=>{let b=a(n.cabinet,.5),P=a(n.counter,.35);o(1.2,1.2,2.8,1.92,0,.86,b,!0),o(1.12,1.12,2.88,2.06,.86,.9,P);for(let O of[1.5,2,2.5])l(O,2.3,.18,.21,.58,.62,a(n.id==="loft"?9064234:n.wood,.6),20),l(O,2.3,.02,.02,0,.58,g);e.push([1.2,1.2,2.8,2.5,2])},Pt=(b,P,O,B)=>{o(b,P,O,B,_,_+.3,x,!0),o(b,P,O,P+.24,_+.3,_+.78,x),o(b,P,b+.18,B,_+.3,_+.55,x),o(O-.18,P,O,B,_+.3,_+.55,x);let st=Math.max(2,Math.round((O-b-.3)/.8)),G=(O-b-.3)/st;for(let K=0;K<st;K++){let at=b+.15+G*(K+.5);o(at-G/2+.03,P+.24,at+G/2-.03,B-.04,_+.3,_+.42,x)}if(o(b+.3,P+.24,b+.75,P+.36,_+.42,_+.82,m),o(O-.75,P+.24,O-.3,P+.36,_+.42,_+.82,m),o(O-.88,P+.26,O-.32,B-.05,_+.43,_+.475,a(n.throw,.95)),o(O-.88,B-.05,O-.32,B+.04,_+.08,_+.44,a(n.throw,.95)),!n.low)for(let[K,at]of[[b+.06,P+.06],[O-.06,P+.06],[b+.06,B-.06],[O-.06,B-.06]])o(K-.02,at-.02,K+.02,at+.02,0,_,g)},Ht=(b,P,O,B)=>{o(b,P,O,B,_,_+.3,x,!0),o(O-.24,P,O,B,_+.3,_+.78,x),o(b,P,O,P+.18,_+.3,_+.55,x),o(b,B-.18,O,B,_+.3,_+.55,x);let st=Math.max(2,Math.round((B-P-.3)/.8)),G=(B-P-.3)/st;for(let K=0;K<st;K++){let at=P+.15+G*(K+.5);o(b+.04,at-G/2+.03,O-.24,at+G/2-.03,_+.3,_+.42,x)}if(o(O-.36,P+.3,O-.24,P+.75,_+.42,_+.82,m),o(O-.36,B-.75,O-.24,B-.3,_+.42,_+.82,m),o(b+.05,B-.88,O-.26,B-.32,_+.43,_+.475,a(n.throw,.95)),o(b-.04,B-.88,b+.05,B-.32,_+.08,_+.44,a(n.throw,.95)),!n.low)for(let[K,at]of[[b+.06,P+.06],[O-.06,P+.06],[b+.06,B-.06],[O-.06,B-.06]])o(K-.02,at-.02,K+.02,at+.02,0,_,g)},Kt=(b,P)=>{o(b-.5,P-.28,b+.5,P+.28,.72,.75,f,!0);for(let[O,B]of[[b-.46,P-.24],[b+.46,P-.24],[b-.46,P+.24],[b+.46,P+.24]])o(O-.02,B-.02,O+.02,B+.02,0,.72,n.id==="loft"?g:f);o(b-.22,P+.22,b+.22,P+.25,.75,1.22,a(789775,.3)),o(b-.06,P+.2,b+.06,P+.24,.75,.9,g),o(b-.22,P-.78,b+.22,P-.36,.44,.48,m),o(b-.22,P-.78,b+.22,P-.74,.48,.86,m),e.push([b-.55,P-.85,b+.55,P+.3,2])};y===0?(X(.6,4,3.2,6.7),H(.02,4.2,.95,6.5,!1),$(1.8,5.35),j(4.4,6.3),nt(3.15,6.75),F(2,2.15)):y===1?(F(2,6.5),X(.6,2.55,3.2,5.05),H(.02,2.7,.95,5,!1),$(1.8,3.85),j(2.95,4.8),nt(3.45,6.95),ct()):y===2?(X(.6,3.9,3.5,6.9),H(.02,4,.95,6.4,!0),$(2.15,5),j(4.4,6.3),F(2,2.15)):y===3?(X(.6,4.4,3.5,7),Pt(.9,4.65,3.3,5.6),$(2.1,6.15),nt(.6,6.55),nt(3.4,6.55),j(3,4.4),F(2,2.15)):y===4?(X(.55,3.6,3.5,6.2),H(.02,3.7,.9,6,!1),Ht(3.15,3.7,4.03,6),$(2,4.85),F(2,2.15)):y===5?(X(.6,4,3.2,6.1),H(.02,4.2,.95,6.5,!1),$(1.8,5.35),j(4.4,6.3),Kt(3.3,7.05),F(2,2.15)):y===6?(ct(),X(.6,4.1,3.4,6.7),Pt(.9,4.3,3,5.2),$(1.95,5.7),j(3.6,5.2)):((()=>{let b=a(n.cabinet,.5),P=a(n.counter,.35);o(0,1.82,.72,3.5,0,.86,b,!0),o(0,1.78,.8,3.56,.86,.9,P);for(let O of[2.35,3.05])l(.98,O,.18,.21,.58,.62,a(n.id==="loft"?9064234:n.wood,.6),20),l(.98,O,.02,.02,0,.58,g);e.push([0,1.82,1.2,3.5,2])})(),X(.7,3.8,3.4,6.3),H(.02,3.75,.9,6,!1),$(1.7,4.85),j(4,5.6),F(2.6,6.4));let lt=[[.45,6.95],[.45,6.95],[3.5,7],[2.05,7.25],[2,6.9],[.45,6.95],[2,6.95],[3.6,6.9]],[It,mt]=lt[y]||[.45,6.95];l(It,mt,.14,.16,0,.03,g),l(It,mt,.012,.012,.03,1.5,g);let Ft=new St(new Ge(.16,.22,.28,24,1,!0),a(n.shade,.8));Ft.material.side=Ze,Ft.position.set(It,1.6,mt),s.add(Ft);let Ot=new te({color:n.textile,roughness:1,side:Ze}),Gt=(b,P,O)=>{let B=t.height-.12,st=new hn(O,B,30,1),G=st.attributes.position,K=Math.max(3,Math.round(O/.085));for(let ft=0;ft<G.count;ft++){let dt=G.getX(ft)/O+.5;G.setZ(ft,Math.sin(dt*Math.PI*2*K)*.03+Math.sin(dt*9.4+b)*.012)}st.computeVertexNormals();let at=new St(st,Ot);at.position.set(b,.02+B/2,P+.05),at.castShadow=!0,at.receiveShadow=!0,at.userData.wallLike=!0,at.userData.y1=.02,at.userData.h=B,s.add(at)},re=(b,P)=>{o(b,u-.225,P,u-.205,t.height-.1,t.height-.08,g).userData.wallLike=!0};Gt(.85,u-.26,.42),Gt(3.15,u-.26,.42),re(.55,3.45),Gt(4.5,u-.26,.34),Gt(6.8,u-.26,.34),re(4.28,7.05),Gt(7.6,u-.26,.34),Gt(9.9,u-.26,.42),re(7.4,10.18),o(C,.001,D,.012,.9,1.45,a(n.id==="loft"?3816512:n.id==="lviv"?15328470:15987180,.18));let ee=o(3.22,.14,3.68,.46,.905,.925,a(9071176,.7));ee.rotation.y=.12,l(1.55,.3,.1,.12,.9,1.08,a(n.id==="loft"?2829616:14209734,.35,.4)),c(1.55,1.1,.3,.04,g),l(2.2,.3,.16,.1,.9,.99,a(n.counter,.5));for(let[b,P]of[[2.13,.26],[2.27,.31],[2.2,.37]])c(b,1,P,.05,a(14257980,.6));let xe=b=>"#"+b.toString(16).padStart(6,"0"),R=(b,P,O,B,st,G,K)=>{if(!i.canvasTex)return;let at=i.canvasTex(256,Math.round(256*st/B),(At,yt,N)=>{let ht=K,Z=()=>(ht=ht*16807%2147483647)/2147483647,tt=[n.cushion,n.sofa,n.wood,n.accent.bedroom,n.throw].map(xe);At.fillStyle=xe(n.id==="loft"?14210768:16052454),At.fillRect(0,0,yt,N);for(let _t=0;_t<5;_t++){At.globalAlpha=.82,At.fillStyle=tt[(_t+K)%tt.length],At.beginPath();let Mt=yt*(.18+Z()*.64),Xt=N*(.3+Z()*.45),_e=N*(.16+Z()*.22);_t%2?At.arc(Mt,Xt,_e,Math.PI,Math.PI*2):At.ellipse(Mt,Xt,_e*1.2,_e*.75,Z()*3,0,7),At.fill()}At.globalAlpha=1,At.strokeStyle="#26282b",At.lineWidth=2,At.beginPath(),At.moveTo(yt*.08,N*.78),At.bezierCurveTo(yt*.35,N*.5,yt*.6,N*.95,yt*.93,N*.62),At.stroke(),At.fillStyle=xe(n.cushion),At.beginPath(),At.arc(yt*.78,N*.24,N*.07,0,7),At.fill()},1,1),ft=new te({map:at,roughness:.85});ft.userData.own=!0;let dt=new St(new hn(B,st),ft);dt.position.set(b+G*.024,P,O),dt.rotation.y=G*Math.PI/2,dt.userData.hideLow=!0,s.add(dt);let Wt=o(Math.min(b,b+G*.022),O-B/2-.025,Math.max(b,b+G*.022),O+B/2+.025,P-st/2-.025,P+st/2+.025,n.classic?a(n.metal,.35,.8):n.id==="loft"?g:f);Wt.userData.hideLow=!0,Wt.castShadow=!1};R(.013,1.62,5.35,1.35,.85,1,5),R(4.192,1.6,5.2,.7,.95,1,9),R(h-.013,1.9,5.6,1.1,.6,-1,13),o(4.19,4.2,5.05,6.2,_,_+.36,p,!0),o(4.19,4.2,4.4,6.2,_+.36,_+.8,p),o(4.42,4.35,4.55,4.85,_+.36,_+.75,m),o(4.42,5.55,4.55,6.05,_+.36,_+.75,m),o(6.45,5.5,7.16,7,.72,.75,f,!0);for(let[b,P]of[[6.48,5.53],[7.13,5.53],[6.48,6.97],[7.13,6.97]])o(b-.02,P-.02,b+.02,P+.02,0,.72,g);o(7.1,5.95,7.14,6.55,.98,1.36,a(789775,.3)),o(7,6.2,7.08,6.3,.75,.98,g),o(6,6,6.4,6.4,.45,.5,a(n.cushion,.8)),o(5.97,6,6,6.4,.5,.95,a(n.cushion,.8)),l(6.2,6.2,.02,.02,0,.45,g),o(4.19,3.15,4.55,3.95,0,2.1,f,!0);let Bt=(()=>{let b=7;return()=>(b=b*16807%2147483647)/2147483647})(),Tt=[9190196,3030876,13214026,6126956,15195336,3815994];for(let b=0;b<5;b++){let P=.05+b*.41;o(4.2,3.17,4.55,3.93,P,P+.02,a(n.wood,.6));let O=3.2;for(;O<3.85;){let B=.03+Bt()*.04,st=.22+Bt()*.1;o(4.25,O,4.5,O+B,P+.02,P+.02+st,a(Tt[Bt()*6|0],.8)),O+=B+.005}}o(4.6,4,6.3,6.4,.002,.012,a(n.rug2,1));let vt=h-.01,ot=vt-2.05,zt=4.8,pt=6.4;o(ot,zt,vt,pt,n.low?0:.12,.34,a(n.bed,.8),!0),o(ot+.04,zt+.04,vt-.05,pt-.04,.34,.56,S),o(ot+.02,zt+.02,vt-.55,pt-.02,.56,.6,a(n.duvet,.95)),o(ot+.02,zt+.02,ot+.5,pt-.02,.6,.63,a(n.throw,.95)),o(vt-.5,zt+.1,vt-.12,zt+.75,.56,.7,S),o(vt-.5,pt-.75,vt-.12,pt-.1,.56,.7,S),o(vt-.1,zt-.1,vt,pt+.1,0,n.classic?1.35:1.1,a(n.classic?n.sofa:n.bed,.9));for(let b of[zt-.5,pt+.05])o(vt-.45,b,vt-.02,b+.45,n.low?0:.12,.5,f,!0),l(vt-.22,b+.22,.07,.09,.5,.75,a(n.shade,.6)),c(vt-.22,.8,b+.22,.03,new Ue({color:n.lamp}));o(7.8,4.3,9.6,7,.002,.012,a(n.rug,1)),o(8.52,2.96,h-.01,3.56,0,2.25,a(n.id==="scandi"?16052972:n.id==="loft"?2500651:n.id==="lviv"?16052198:14273461,.6),!0);for(let b of[9.11,9.7])o(b-.003,3.56,b+.003,3.57,.05,2.2,a(3355443,.6));for(let b of[9,9.22,9.59,9.81])o(b-.008,3.57,b+.008,3.6,.95,1.35,a(12172996,.25,.9));if(t.closet){let b=t.closet,P=a(n.id==="loft"?2500651:n.id==="lviv"?16052198:n.upper,.55),O=a(12172996,.25,.9),B=[n.sofa,n.textile,n.throw,n.cushion,n.duvet,3028032,14275786,8030874].map(yt=>a(yt,.95)),st=3,G=()=>(st=st*16807%2147483647)/2147483647,K=b.x1+.02,at=b.x2-.38,ft=.56;for(let yt of[K,(K+at)/2-.25,(K+at)/2+.25,at-.02])o(yt-.01,.01,yt+.01,ft,0,2.3,P,!0);o(K,.01,at,ft,2.28,2.3,P),o(K,.01,at,ft,0,.06,P);for(let[yt,N]of[[K+.01,(K+at)/2-.26],[(K+at)/2+.26,at-.03]]){o(yt,.01,N,ft,1.9,1.92,P),o(yt,ft/2-.01,N,ft/2+.01,1.78,1.8,O);for(let ht=yt+.05;ht<N-.04;ht+=.045+G()*.03){let Z=.65+G()*.35;o(ht-.012,.07,ht+.012,ft-.05,1.78-Z,1.77,B[G()*B.length|0])}o(yt+.02,.05,N-.02,ft-.05,.12,.14,P);for(let ht=yt+.1;ht<N-.1;ht+=.22)o(ht-.08,.1,ht+.08,.36,.14,.24,B[5])}for(let yt=.4;yt<2.2;yt+=.36)o((K+at)/2-.25,.01,(K+at)/2+.25,ft,yt,yt+.02,P);for(let yt=.42;yt<2.2;yt+=.36)o((K+at)/2-.2,.08,(K+at)/2+.2,ft-.08,yt,yt+.18,B[G()*4|0]);let dt=b.x1+.42,Wt=ft+.02,At=b.z2-.02;o(b.x1+.01,Wt,dt,Wt+.02,0,2.3,P,!0),o(b.x1+.01,At-.02,dt,At,0,2.3,P,!0);for(let yt=.05;yt<2.35;yt+=.45)o(b.x1+.01,Wt,dt,At,yt,yt+.02,P,!0);for(let yt=.07;yt<2.2;yt+=.45)for(let N=Wt+.06;N<At-.3;N+=.36)G()>.25&&o(b.x1+.05,N,dt-.04,N+.3,yt,yt+.2+G()*.12,a([14272680,15262940,n.cushion,10133670][G()*4|0],.85));o(b.x2-.012,b.door[1]+.1,b.x2-.002,b.z2-.05,.3,2,new te({color:13621470,roughness:.05,metalness:.9}))}else{o(4.35,.01,5.95,.6,0,2.5,a(n.id==="loft"?2500651:n.upper,.55),!0);for(let b of[4.75,5.15,5.55])o(b-.003,.6,b+.003,.61,.05,2.45,a(3355443,.6))}o(7.78,.02,8.12,.4,0,.45,f,!0);let T=new St(new Ge(.35,.35,.02,40),new te({color:13621470,roughness:.05,metalness:.9}));T.rotation.x=Math.PI/2,T.position.set(7.95,1.25,.012),T.scale.set(.7,1,.7),s.add(T);let M=new St(new Fi(.36,.015,8,40),g);M.position.copy(T.position),M.position.z+=.005,M.scale.set(.7,.7,1),s.add(M);let W=a(5208650,.9),Q=a(4155965,.9),it=(b,P,O)=>{l(b,P,.16,.12,0,.32,a(n.id==="loft"?2829616:n.classic?12095818:15327956,.7));for(let B=0;B<7;B++){let st=B*.9,G=.08+B%3*.05;c(b+Math.cos(st)*G,.32+O*(.45+B%4*.15),P+Math.sin(st)*G,.14+B%2*.05,B%2?W:Q)}e.push([b-.2,P-.2,b+.2,P+.2,2])};return it(.4,7.35,1),n.plants>1&&it(9.95,7.3,.8),n.plants>2&&it(4.6,7.05,.7),s}var ZM=new Qt,Lf=new Yt,Oi=new A;function Zh(n){let t=0;for(let a of n)t+=a.geo.index?a.geo.index.count:a.geo.attributes.position.count;let e=new Float32Array(t*3),i=new Float32Array(t*3),s=0;for(let{geo:a,matrix:o}of n){let l=a.attributes.position,c=a.attributes.normal,h=a.index;Lf.getNormalMatrix(o);let u=h?h.count:l.count;for(let d=0;d<u;d++){let f=h?h.getX(d):d;Oi.fromBufferAttribute(l,f).applyMatrix4(o),e[s]=Oi.x,e[s+1]=Oi.y,e[s+2]=Oi.z,Oi.fromBufferAttribute(c,f).applyMatrix3(Lf).normalize(),i[s]=Oi.x,i[s+1]=Oi.y,i[s+2]=Oi.z,s+=3}}let r=new Ne;return r.setAttribute("position",new Je(e,3)),r.setAttribute("normal",new Je(i,3)),r}function un(n,t){n.updateWorldMatrix(!0,!0);let e=new Qt().copy(n.matrixWorld).invert(),i=new Map,s=[],r=a=>{for(let o of a.children){let l=o.userData;if(!(!t&&(l.keep||l.wallLike||l.openable||l.hideLow||!o.visible)))if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&!o.material.map&&o.geometry.attributes.normal&&!o.children.length){let c=o.material.uuid+":"+(o.castShadow?1:0)+(o.receiveShadow?1:0)+":"+o.layers.mask+":"+o.renderOrder;i.has(c)||i.set(c,{sample:o,items:[]}),i.get(c).items.push({geo:o.geometry,matrix:new Qt().multiplyMatrices(e,o.matrixWorld)}),s.push(o)}else!o.isMesh&&!o.isLight&&!o.isLine&&!o.isLineSegments&&!o.isSprite&&r(o)}};r(n);for(let a of s)a.parent.remove(a);for(let{sample:a,items:o}of i.values()){let l=new St(Zh(o),a.material);l.castShadow=a.castShadow,l.receiveShadow=a.receiveShadow,l.layers.mask=a.layers.mask,l.renderOrder=a.renderOrder,n.add(l)}return n}var Py=49.84,Ly=24.03,ti=Math.PI/180;function Kh(n,t,e,i){let s=c=>{let h=new Date(Date.UTC(n,c+1,0));return h.getUTCDate()-h.getUTCDay()},r=t*100+e,a=200+s(2),o=900+s(9),l=r>a&&r<o?3:r===a?i>=3?3:2:r===o&&i<4?3:2;return new Date(Date.UTC(n,t,e)+(i-l)*36e5)}function jh(n,t=Py,e=Ly){let i=n.getTime()/864e5-10957.5,s=(357.529+.98560028*i)*ti,a=(280.459+.98564736*i+1.915*Math.sin(s)+.02*Math.sin(2*s))*ti,o=(23.439-36e-8*i)*ti,l=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),c=Math.asin(Math.sin(o)*Math.sin(a)),u=((18.697374558+24.06570982441908*i)%24*15+e)*ti-l,d=t*ti,f=Math.asin(Math.sin(d)*Math.sin(c)+Math.cos(d)*Math.cos(c)*Math.cos(u));return{az:(Math.atan2(Math.sin(u),Math.cos(u)*Math.sin(d)-Math.tan(c)*Math.cos(d))/ti+180+360)%360,el:f/ti}}function Qh(n,t,e){let i=(n-e)*ti,s=Math.cos(t*ti);return new A(-Math.sin(i)*s,Math.sin(t*ti),Math.cos(i)*s)}function jo(n,t,e,i,s){let r=null,a=null,o=null,l=null;for(let c=3;c<=22.5;c+=1/30){let h=jh(Kh(n,t,e,c));h.el>0&&(o==null&&(o=c),l=c);let u=(h.az-i+540)%360-180;h.el>0&&Math.abs(u)<85&&h.el>s(u)&&(r==null&&(r=c),a=c)}return{from:r,to:a,rise:o,set:l}}var Pn=n=>n==null?"\u2014":`${Math.floor(n)}:${String(Math.round(n%1*60)%60).padStart(2,"0")}`,hr=new Ie(1,1,1),ke=class{constructor(t,e=!0){this.mat=t,this.m=[],this.cast=e}add(t,e,i,s,r,a){let o=new Qt().compose(new A((t+s)/2,(e+r)/2,(i+a)/2),new Gn,new A(Math.abs(s-t)||.001,Math.abs(r-e)||.001,Math.abs(a-i)||.001));this.m.push(o)}mesh(){let t=new ir(hr,this.mat,this.m.length);return this.m.forEach((e,i)=>t.setMatrixAt(i,e)),t.castShadow=this.cast,t.receiveShadow=!0,t}},Uf=[],Se=(n,t=.85,e=0)=>{let i=new te({color:n,roughness:t,metalness:e});return Uf.push(i),i},Jh=new Map,Dy=n=>(Jh.has(n)||Jh.set(n,Se(n,.92)),Jh.get(n));function Nf(n){for(let t of Uf)t.userData.keepEmissive||t.emissive.copy(t.color).multiplyScalar(n)}function Df(n,t,e){let{x0:i,x1:s,fz:r,dir:a,y0:o,floors:l,fh:c,seed:h}=e,u=13,d=h,f=()=>(d=d*16807%2147483647)/2147483647,g=[15986922,14468774,11186392,15986922,15195596],x=o+.45+l*c,m=i,p=h%3;for(;m<s-.5;){let S=Math.min(s-m,9+f()*7),_=g[p++%g.length],v=(p%2?0:.18)*a,D=r+v,C=D-a*u,I=new St(hr,Dy(_)),U=x-(e.drop||0);I.scale.set(S,U-o,u),I.position.set(m+S/2,(U+o)/2,(D+C)/2),I.castShadow=!0,I.receiveShadow=!0,n.add(I),e.drop?t.slab.add(m,U,Math.min(D,C),m+S,U+.05,Math.max(D,C)):t.parapet.add(m,x,Math.min(D,C),m+S,x+.12,Math.max(D,C)),t.plinth.add(m,o,D-a*.03,m+S,o+.45,D+a*.02);let w=Math.max(2,Math.round(S/2.9)),y=S/w;for(let L=0;L<w;L++){let F=m+y*(L+.5),H=1.25+L%2*.35,$=(L+p)%3===0&&S>10;for(let j=0;j<l;j++){let V=o+.45+j*c,rt=V+.12,X=V+2.45,nt=D+a*.005;if(j===0&&L===Math.floor(w/2)&&p%3===1){t.glass.add(F-.8,V,nt,F+.8,V+2.4,nt+a*.02),t.frame.add(F-.85,V+2.4,nt,F+.85,V+2.5,nt+a*.06),t.frame.add(F-.02,V,nt,F+.02,V+2.4,nt+a*.06),t.slab.add(F-1.2,V+2.7,nt,F+1.2,V+2.82,nt+a*1.2),t.lamp.add(F-.05,V+2.62,nt+a*.6,F+.05,V+2.68,nt+a*.7);continue}if(t.glass.add(F-H/2,rt,nt,F+H/2,X,nt+a*.01),t.frame.add(F-H/2-.06,rt,nt,F-H/2,X,nt+a*.07),t.frame.add(F+H/2,rt,nt,F+H/2+.06,X,nt+a*.07),t.frame.add(F-H/2-.06,X,nt,F+H/2+.06,X+.06,nt+a*.07),t.frame.add(F-H/2-.06,rt-.05,nt,F+H/2+.06,rt,nt+a*.09),t.frame.add(F-.03+H*.1,rt,nt,F+.03+H*.1,X,nt+a*.06),t.frame.add(F-H/2,rt+.95,nt,F+H/2,rt+1,nt+a*.06),f()<.25&&t.curtain.add(F-H/2+.05,rt+.1,nt-a*.05,F-H/2+.35,X-.05,nt-a*.04),j>0&&$){let ct=H+.5,Pt=1.05,Ht=D,Kt=D+a*Pt;t.slab.add(F-ct/2,V-.05,Ht,F+ct/2,V+.13,Kt),t.bar.add(F-ct/2,V+1.05,Kt-a*.02,F+ct/2,V+1.09,Kt),t.bar.add(F-ct/2,V+1.05,Ht,F-ct/2+.04,V+1.09,Kt),t.bar.add(F+ct/2-.04,V+1.05,Ht,F+ct/2,V+1.09,Kt);for(let J=-ct/2+.05;J<=ct/2-.04;J+=.11)t.bar.add(F+J-.01,V+.13,Kt-a*.02,F+J+.01,V+1.05,Kt-a*0);for(let J=.12;J<Pt-.05;J+=.11)t.bar.add(F-ct/2,V+.13,D+a*J,F-ct/2+.02,V+1.05,D+a*(J+.02)),t.bar.add(F+ct/2-.02,V+.13,D+a*J,F+ct/2,V+1.05,D+a*(J+.02))}else if(j>0&&f()<.18){let ct=F+H/2+.25;t.ac.add(ct,V+.4,D,ct+.75,V+.95,D+a*.3)}}}m+=S}return x}function Ff(n,t){let e=new oe,i=n.width,s=n.depth,r=t.below,a=t.gap,o=t.floors,l=3,c=-r,h=s+.3,u=h+a,d=i/2-38,f=i/2+38,g=()=>({glass:new ke((()=>{let R=Se(3885658,.15,.45);return R.emissive.set(1911352),R.userData.keepEmissive=!0,R})(),!1),frame:new ke(Se(3159098,.5,.3)),slab:new ke(Se(10329499,.9)),bar:new ke(Se(1842721,.5,.5)),ac:new ke(Se(15856111,.6)),parapet:new ke(Se(9409174,.8)),plinth:new ke(Se(7303797,.9)),curtain:new ke(Se(15327956,1),!1),lamp:new ke(new Ue({color:16773584}),!1),curb:new ke(Se(12433840,.9),!1),fence:new ke(Se(1842721,.5,.5)),hedge:new ke(Se(4155957,1)),bench:new ke(Se(13081186,.7)),benchF:new ke(Se(2829875,.5,.5)),pole:new ke(Se(2829875,.5,.5)),line:new ke(Se(15658730,.8),!1)}),x=g(),m=g();m.glass=x.glass,m.glass=new ke(x.glass.mat,!1);let p=new oe;e.add(p),Df(e,x,{x0:d+8,x1:f-8,fz:h,dir:1,y0:c,floors:2,fh:l,seed:11,drop:.08});let _=Df(p,m,{x0:d,x1:f,fz:u,dir:-1,y0:c,floors:o,fh:l,seed:7}),v=Se(7309909,1),D=Se(11052187,.95),C=Se(4079942,.95),I=(R,Bt,Tt,vt,ot,zt=0)=>{let pt=new St(new hn(Tt-R,Math.abs(vt-Bt)),ot);return pt.rotation.x=-Math.PI/2,pt.position.set((R+Tt)/2,c+zt,(Bt+vt)/2),pt.receiveShadow=!0,e.add(pt),pt};I(i/2-90,h-30,i/2+90,u+40,v,-.01);let U=a/18,w=h+3*U,y=w+2*U,L=u-7*U,F=L+2*U;I(d-10,w,f+10,y,D,.02),I(d-10,L,f+10,F,D,.02),I(d-10,y,f+10,L,C,.015);for(let R=d-10;R<f+10;R+=6)x.line.add(R,c+.02,(y+L)/2-.06,R+3,c+.025,(y+L)/2+.06);x.curb.add(d-10,c,y-.08,f+10,c+.15,y+.04),x.curb.add(d-10,c,L-.04,f+10,c+.15,L+.08);for(let[R,Bt]of[[w-.15,w-.75],[F+.15,F+.75]]){x.fence.add(d,c+.95,R-.02,f,c+1,R+.02),x.fence.add(d,c+.1,R-.015,f,c+.14,R+.015);for(let Tt=d;Tt<f;Tt+=.14)x.fence.add(Tt-.008,c,R-.008,Tt+.008,c+1,R+.008);x.hedge.add(d,c,Math.min(Bt,R)-.3,f,c+.85,Math.min(Bt,R)+.3+Math.abs(Bt-R)-.6+.35)}for(let R=d+4;R<f;R+=14){x.pole.add(R-.05,c,F-.4,R+.05,c+4.2,F-.3),x.pole.add(R-.25,c+4.15,F-.45,R+.25,c+4.3,F-.25),x.lamp.add(R-.2,c+4.1,F-.42,R+.2,c+4.15,F-.28);let Bt=R+6,Tt=F-1;for(let vt=0;vt<4;vt++)x.bench.add(Bt-.9,c+.45+(vt<3?0:.2),Tt-.25+vt*.13*(vt<3?1:.6),Bt+.9,c+.48+(vt<3?0:.35),Tt-.15+vt*.13*(vt<3?1:.6));x.benchF.add(Bt-.85,c,Tt-.3,Bt-.8,c+.9,Tt+.2),x.benchF.add(Bt+.8,c,Tt-.3,Bt+.85,c+.9,Tt+.2)}let H=[9051940,14277339,2832981,4540492,10134443],$=5,j=()=>($=$*16807%2147483647)/2147483647,V=Se(1710618,.8),rt=new Ge(.33,.33,.24,14);for(let R=0;R<6;R++){let Bt=d+6+R*11+j()*4,Tt=R%2?L-1.2:y+1.2,vt=Se(H[R%H.length],.35,.5),ot=new oe,zt=new St(hr,vt);zt.scale.set(4.3,.7,1.8),zt.position.y=.55,ot.add(zt);let pt=new St(hr,vt);pt.scale.set(2.3,.55,1.6),pt.position.set(-.2,1.15,0),ot.add(pt);let T=new St(hr,x.glass.mat);T.scale.set(2.2,.45,1.62),T.position.set(-.2,1.15,0),ot.add(T);for(let[M,W]of[[-1.35,-.85],[1.35,-.85],[-1.35,.85],[1.35,.85]]){let Q=new St(rt,V);Q.rotation.x=Math.PI/2,Q.position.set(M,.33,W),ot.add(Q)}ot.position.set(Bt,c,Tt),ot.traverse(M=>{M.isMesh&&(M.castShadow=!0)}),e.add(ot)}let X=[5208650,6130256,6983486].map(R=>Se(R,.9)),nt=Se(5981750,1),ct=Se(3103290,.95),Pt=[],Ht=new oe,Kt=new Ge(.02,.05,1.3,5),J=new zo(1,1);Ht.userData.keep=!0,e.add(Ht);let lt=X.map(R=>{let Bt=new St(new Ne,R);return Bt.castShadow=!0,Bt.userData.keep=!0,Bt.frustumCulled=!1,e.add(Bt),Bt}),It=-1,mt=R=>{R!==It&&(It=R,lt.forEach((Bt,Tt)=>{let vt=Pt.filter(ot=>ot.mi===Tt).map(ot=>({geo:J,matrix:new Qt().compose(new A(ot.c[0]+ot.o[0]*R,ot.c[1]+ot.o[1]*R,ot.c[2]+ot.o[2]*R),new Gn,new A(ot.r*R,ot.r*R,ot.r*R))}));Bt.geometry.dispose(),Bt.geometry=Zh(vt)}))},Ft=3,Ot=()=>(Ft=Ft*16807%2147483647)/2147483647,Gt=(R,Bt,Tt)=>{let vt=new St(new Ge(.08,.14,Tt,7),nt);vt.position.set(R,c+Tt/2,Bt),vt.castShadow=!0,e.add(vt);for(let ot=0;ot<5;ot++){let zt=ot*1.3+Ot(),pt=ot?.55:0,T=.7+Ot()*.4;Pt.push({c:[R,c+Tt,Bt],o:[Math.cos(zt)*pt,.4+(ot?Ot()*.6:.9),Math.sin(zt)*pt],r:T,mi:ot%3})}for(let ot=0;ot<5;ot++){let zt=new St(Kt,nt),pt=ot*1.25+Ot();zt.position.set(R+Math.cos(pt)*.35,c+Tt+.3,Bt+Math.sin(pt)*.35),zt.rotation.set(Math.sin(pt)*.6,0,-Math.cos(pt)*.6),Ht.add(zt)}};for(let R=d+2;R<f;R+=8+Ot()*3)Gt(R,w+.6,2.6+Ot()*1.2),Gt(R+4,F-.6-.9,2.8+Ot()*1.4);for(let R of[i/2-12,i/2+17]){let Bt=new St(new rr(.9,3.2,10),ct);Bt.position.set(R,c+1.9,u+2),Bt.castShadow=!0,e.add(Bt);let Tt=new St(new Ge(.1,.12,.6,6),nt);Tt.position.set(R,c+.3,u+2),e.add(Tt)}let re=new St(hr,Se(16054266,.9));re.scale.set(f-d,.1,12.6),re.position.set((d+f)/2,_+.13,u+6.5),re.userData.keep=!0,p.add(re);for(let R of Object.values(x))R.m.length&&e.add(R.mesh());for(let R of Object.values(m))R.m.length&&p.add(R.mesh());p.userData.keep=!0,un(p),un(Ht),un(e),p.traverse(R=>R.layers.set(1));let ee=[[15331058,null,0,1],[14936298,null,0,1],[9083482,null,0,0],[9286490,[11917706,15910614,10275941],.8,0],[8366421,[8172354,9159498,6987582],1,0],[7314e3,[5208650,6130256,6983486],1,0],[7309909,[4879172,5603144,6588988],1,0],[8030802,[5208650,6983486,8359738],1,0],[8358485,[9411130,14262842,6983486],1,0],[9077845,[14715438,13194798,15119162],.95,0],[8223322,[10511662,9067054,11565626],.55,0],[14673384,null,0,1]];function xe(R){let[Bt,Tt,vt,ot]=ee[R];v.color.set(Bt),D.color.set(ot?14278113:11052187),lt.forEach(zt=>{zt.visible=!!Tt}),Tt&&mt(vt),Tt&&X.forEach((zt,pt)=>zt.color.set(Tt[pt])),Ht.visible=!Tt||vt<.7,re.visible=!!ot}return{group:e,top:_,setSeason:xe}}var et=n=>document.getElementById(n),jt=new URLSearchParams(location.search),Of=window.Kvartyra||null,kt={get(n,t){try{let e=localStorage.getItem("kv."+n);return e==null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem("kv."+n,JSON.stringify(t))}catch{}}},Le=cs.height,xs=jt.get("layout")||kt.get("layout","plan");xs==="closet"&&Rf(cs);var De=new To({antialias:!0,powerPreference:"high-performance"}),xu=window.devicePixelRatio||1,al=Math.min(xu,1.5),Gi=jt.get("q")||kt.get("q","auto"),_s=Gi==="lite"||Gi==="auto"&&kt.get("autoLite",!1),tp=()=>Math.min(xu,_s?1.5:2,Math.sqrt(52e5/Math.max(1,innerWidth*innerHeight))),xn=Gi==="high"?al:Math.max(.6,Math.min(al,kt.get("movePR",Math.min(xu,1.25)))),tu=al,ol=tp();De.setPixelRatio(ol);De.shadowMap.enabled=!0;De.shadowMap.autoUpdate=!1;var ds=3,nl=!0,su=0;function yn(n){ds=Math.max(ds,2),su=performance.now(),n&&(nl=!0)}De.shadowMap.type=Nh;De.toneMapping=Fh;De.toneMappingExposure=1.12;document.body.prepend(De.domElement);var Pe=new Kr,se=new $e(50,1,.05,200),il=new Go(15855854,11050640,1.2);Pe.add(il);var We=new oa(16773596,2.4);We.castShadow=!0;We.shadow.mapSize.set(2048,2048);We.shadow.radius=4;Object.assign(We.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:100});We.shadow.bias=-6e-4;We.shadow.normalBias=.02;We.shadow.camera.layers.enable(1);Pe.add(We,We.target);var Wi=cs.width/2,Ma=cs.depth/2;We.target.position.set(Wi,0,Ma);var _a=new oa(15921386,0);_a.position.set(Wi,2.2,cs.depth+4);_a.target.position.set(Wi,.2,0);Pe.add(_a,_a.target);function wr(n,t,e,i,s){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let a=new sr(r);return a.wrapS=a.wrapT=Ks,a.repeat.set(i,s),a.colorSpace=qe,a.anisotropy=4,a}function fl(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function sl(n,t){return wr(1024,1024,(e,i,s)=>{let r=fl(t),a=128;for(let o=0;o<s;o+=a){let l=-r()*600;for(;l<i;){let c=520+r()*420,h=(r()-.5)*11,u=n[0]+(r()-.5)*5,d=n[1]+(r()-.5)*6;e.save(),e.beginPath(),e.rect(l,o,c,a),e.clip(),e.fillStyle=`hsl(${u},${d}%,${n[2]+h}%)`,e.fillRect(l,o,c,a);for(let g=0;g<26;g++){let x=o+r()*a,m=r()>.35;e.globalAlpha=.03+r()*.07,e.strokeStyle=m?"#3a2412":"#fff3dc",e.lineWidth=.6+r()*1.6,e.beginPath(),e.moveTo(l,x),e.bezierCurveTo(l+c*.3,x+(r()-.5)*10,l+c*.7,x+(r()-.5)*10,l+c,x+(r()-.5)*6),e.stroke()}if(r()>.55){let g=l+c*(.25+r()*.5),x=o+a*(.35+r()*.3);e.strokeStyle="#3a2412",e.lineWidth=1.2;for(let m=1;m<6;m++)e.globalAlpha=.05+.012*m,e.beginPath(),e.ellipse(g,x,m*(26+r()*10),m*5.5,0,0,7),e.stroke()}if(r()>.86){let g=l+c*r(),x=o+a*(.2+r()*.6),m=e.createRadialGradient(g,x,0,g,x,9);m.addColorStop(0,"rgba(50,28,12,.55)"),m.addColorStop(1,"rgba(50,28,12,0)"),e.globalAlpha=1,e.fillStyle=m,e.fillRect(g-10,x-10,20,20)}let f=e.createLinearGradient(0,o,0,o+a);f.addColorStop(0,"rgba(0,0,0,.07)"),f.addColorStop(.5,"rgba(255,255,255,.04)"),f.addColorStop(1,"rgba(0,0,0,.09)"),e.globalAlpha=1,e.fillStyle=f,e.fillRect(l,o,c,a),e.restore(),e.fillStyle="rgba(30,18,8,.42)",e.fillRect(l,o,2,a),l+=c}e.fillStyle="rgba(30,18,8,.42)",e.fillRect(0,o,i,2),e.fillStyle="rgba(255,255,255,.07)",e.fillRect(0,o+2,i,1)}},.7,.7)}function ru(n,t,e){return wr(512,512,(i,s,r)=>{let a=s/e,o=fl(7);for(let l=0;l<e;l++)for(let c=0;c<e;c++){i.fillStyle=(l+c)%2?n:t,i.fillRect(l*a,c*a,a,a),i.globalAlpha=.03+o()*.05,i.fillStyle=o()>.5?"#fff":"#000",i.fillRect(l*a,c*a,a,a),i.globalAlpha=1;for(let h=0;h<3;h++){let u=i.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,o()>.5?"rgba(255,255,255,.07)":"rgba(0,0,0,.05)"),u.addColorStop(1,"rgba(0,0,0,0)"),i.save(),i.beginPath(),i.rect(l*a,c*a,a,a),i.clip(),i.translate(l*a+o()*a,c*a+o()*a),i.scale(a*.6,a*.35),i.fillStyle=u,i.fillRect(-1,-1,2,2),i.restore()}}i.strokeStyle="rgba(70,70,68,.35)",i.lineWidth=3;for(let l=0;l<=e;l++)i.beginPath(),i.moveTo(l*a,0),i.lineTo(l*a,r),i.moveTo(0,l*a),i.lineTo(s,l*a),i.stroke();i.strokeStyle="rgba(255,255,255,.25)",i.lineWidth=1;for(let l=0;l<=e;l++)i.beginPath(),i.moveTo(l*a+2.5,0),i.lineTo(l*a+2.5,r),i.moveTo(0,l*a+2.5),i.lineTo(s,l*a+2.5),i.stroke()},1.6,1.6)}function Uy(){return wr(512,512,(n,t,e)=>{let i=fl(5);n.fillStyle="#a3a29d",n.fillRect(0,0,t,e);for(let s=0;s<9e3;s++){let r=140+i()*50|0;n.fillStyle=`rgba(${r},${r},${r-3},${.04+i()*.06})`;let a=1+i()*7;n.fillRect(i()*t,i()*e,a,a)}for(let s=0;s<40;s++){let r=120+i()*70|0,a=n.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,`rgba(${r},${r},${r},.10)`),a.addColorStop(1,"rgba(0,0,0,0)"),n.save(),n.translate(i()*t,i()*e),n.scale(40+i()*90,40+i()*90),n.fillStyle=a,n.fillRect(-1,-1,2,2),n.restore()}},.4,.4)}var ll={concrete:Uy,oak:()=>sl([32,45,58],11),light:()=>sl([36,40,70],23),walnut:()=>sl([26,38,44],37),tile:()=>ru("#d9dde0","#cfd4d8",4),stone:()=>ru("#bfb6aa","#b5ab9e",3)};Object.assign(ll,If(wr,sl,ru,fl));var Bf={},ep=n=>Bf[n]||(Bf[n]=(ll[n]||ll.oak)()),Et={wall:new te({color:16316404,roughness:.92}),wallTop:new te({color:3882826,roughness:.8}),ext:new te({color:15130064,roughness:.95}),glass:new te({color:13625077,transparent:!0,opacity:.2,roughness:.03,metalness:0,depthWrite:!1,envMapIntensity:2.2}),base:new te({color:15987438,roughness:.55}),frame:new te({color:16448250,roughness:.5}),door:new te({color:9071180,roughness:.6}),entry:new te({color:4869976,roughness:.5,metalness:.3}),white:new te({color:16777215,roughness:.25}),counter:new te({color:14209736,roughness:.4}),cabinet:new te({color:7305836,roughness:.6}),steel:new te({color:10133670,roughness:.3,metalness:.7}),ground:new te({color:6253397,roughness:1})},fn=new oe;Pe.add(fn);var Nn=new oe;fn.add(Nn);var Re=[],_u=[];function Zt(n,t,e,i,s,r,a,o,l={}){let c=e-n,h=i-t,u=r-s,d=l.round||o&&o.userData.round?Ko(c,u,h,!1):0,f=new St(d>0?Jo(c,u,h,d):new Ie(c,u,h),a);return f.position.set((n+e)/2,(s+r)/2,(t+i)/2),f.castShadow=l.cast!==!1,f.receiveShadow=!0,(o||Nn).add(f),f}function Ny(n,t,e,i,s,r,a){r=(r||[]).slice().sort((h,u)=>h.a-u.a);let o=(h,u,d,f,g)=>n==="x"?Zt(h,t,u,e,d,f,g):Zt(t,h,e,u,d,f,g),l=(h,u,d)=>{let f=n==="x"?[h,t,u,e]:[t,h,e,u];Re.push(f),d&&_u.push(f)},c=i;for(let h of r){h.a>c&&(o(c,h.a,0,Le,a),l(c,h.a,!0));let u=h.type==="win"||h.type==="balcony"||h.type==="fixed"?Rt.winTop:2.1,d=Rt.winSill;if(o(h.a,h.b,u,Le,a),h.type==="fixed"){o(h.a,h.b,0,d,a),l(h.a,h.b);let f=(t+e)/2,g=d+.95;Zt(h.a,f-.01,h.b,f+.01,d,u,Et.glass).castShadow=!1,Zt(h.a,t-.02,h.b,e+.02,d-.03,d,Et.frame),Zt(h.a,f-.04,h.b,f+.04,g-.03,g+.03,Et.frame),Zt(h.a,f-.04,h.b,f+.04,u-.04,u,Et.frame),Zt(h.b-.05,f-.04,h.b,f+.04,d,u,Et.frame)}if(h.type==="win"){o(h.a,h.b,0,d,a),l(h.a,h.b);let f=(t+e)/2,g=h.b-(h.b-h.a)*.6,x=d+.95;if(n==="x"){Zt(g,f-.01,h.b,f+.01,d,u,Et.glass).castShadow=!1,Zt(h.a,f-.01,g,f+.01,d,x,Et.glass).castShadow=!1;let m=g-h.a-.05,p=u-x-.03,S=new oe;S.position.set(h.a+.02,x+.03,t+.03);let _=new St(new Ie(m,p-.06,.02),Et.glass);_.position.set(m/2,p/2,0);let v=new oe;for(let[C,I,U,w]of[[m,.05,m/2,.025],[m,.05,m/2,p-.025],[.05,p,.025,p/2],[.05,p,m-.025,p/2]]){let y=new St(new Ie(C,I,.06),Et.frame);y.position.set(U,w,0),y.castShadow=!0,v.add(y)}let D=new St(new Ie(.14,.03,.05),Et.steel);D.position.set(m/2,p-.12,-.05),S.add(_,v,D),Nn.add(S),S.traverse(C=>{C.userData.openable=S}),Xi.push({g:S,kind:"win",axis:"x",a0:0,a1:-.14,open:!1,cur:0}),Zt(h.a,t-.02,h.b,e+.02,d-.03,d,Et.frame),Zt(g-.035,f-.04,g+.035,f+.04,d,u,Et.frame),Zt(h.a,f-.04,h.b,f+.04,x-.03,x+.03,Et.frame),Zt(h.a,f-.04,h.b,f+.04,u-.04,u,Et.frame)}else Zt(f-.01,h.a,f+.01,h.b,d,u,Et.glass).castShadow=!1;n!=="x"&&Zt(t-.02,h.a,e+.02,h.b,d-.03,d,Et.frame)}c=h.b}s>c&&(o(c,s,0,Le,a),l(c,s,!0))}var Xi=[];function Fy(n,t,e,i,s,r,a){let o=new oe,l;if(a){l=new oe;let h=Rt.winTop-.03;for(let[d,f,g,x]of[[e,.08,e/2,.04],[e,.08,e/2,h-.04],[.08,h,.04,h/2],[.08,h,e-.04,h/2],[e,.06,e/2,Rt.winSill+.95]]){let m=new St(new Ie(d,f,.06),Et.frame);m.position.set(g,x,0),m.castShadow=!0,l.add(m)}let u=new St(new Ie(e-.12,h-.12,.02),Et.glass);u.position.set(e/2,h/2,0),l.add(u)}else l=new St(new Ie(e,2.05,r||.04),s||Et.door),l.position.set(e/2,1.025,0),l.castShadow=!0,l.receiveShadow=!0;let c=new St(new Tn(.03,10,8),Et.steel);return c.position.set(e-.08,1,.04),o.add(l,c),o.position.set(n,0,t),o.rotation.y=i,Nn.add(o),o}var Rt=cs;for(let n of Rt.walls)Ny(n.axis,n.t1,n.t2,n.from,n.to,n.holes,n.ext?Et.ext:Et.wall);var np=[];for(let n of Rt.doors){let t=n.angle*Math.PI/180,e=Math.round(t/(Math.PI/2))*(Math.PI/2)||0,i=!n.entry,s=Fy(n.x,n.z,n.w,i?t:e,n.entry?Et.entry:n.white?Et.frame:Et.door,n.entry?.07:.04,!!n.white);!n.entry&&!n.white&&np.push(s);let r=n.x+Math.cos(e)*n.w,a=n.z-Math.sin(e)*n.w,o=[Math.min(n.x,r)-.03,Math.min(n.z,a)-.03,Math.max(n.x,r)+.03,Math.max(n.z,a)+.03,3],l={g:s,kind:"door",a0:e,a1:t,open:i,cur:i?1:0,block:o,inner:!n.entry&&!n.white};i||Re.push(o),s.traverse(c=>{c.userData.openable=s}),Xi.push(l)}function ip(n){if(n.open=!n.open,n.block){let t=Re.indexOf(n.block);n.open&&t>=0&&Re.splice(t,1),!n.open&&t<0&&Re.push(n.block)}}function Oy(n){let t=!1;for(let e of Xi){let i=e.open?1:0;if(e.cur===i)continue;t=!0,e.cur+=Math.sign(i-e.cur)*Math.min(Math.abs(i-e.cur),n*1.6);let s=e.cur*e.cur*(3-2*e.cur);e.g.rotation[e.axis||"y"]=e.a0+(e.a1-e.a0)*s}return t}function By(n,t){Un.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Xe.setFromCamera(Un,se);let e=Xi.filter(r=>r.g.visible&&r.g.parent&&r.g.parent.visible).map(r=>r.g),i=Xe.intersectObjects(e,!0)[0];if(!i||ie==="walk"&&i.distance>5)return!1;let s=Xi.find(r=>r.g===i.object.userData.openable);return!s||s.inner&&qn?!1:(ip(s),!0)}var Mr=[],sp=[];for(let n of Rt.rooms){for(let[e,i,s,r]of n.rects){let a=new St(new hn(s-e,r-i),Et.wall);sp.push({m:a,room:n.name,as:n.floorAs,w:s-e,h:r-i,key:n.floor}),a.rotation.x=-Math.PI/2,a.position.set((e+s)/2,.001,(i+r)/2),a.receiveShadow=!0,fn.add(a)}let t=n.area||n.rects.reduce((e,[i,s,r,a])=>e+(r-i)*(a-s),0);Mr.push({name:n.name,area:t,pos:new A(n.label[0],.05,n.label[1])})}var zf=new te({color:2040358,roughness:.5,metalness:.4}),zy=new te({color:16185076,roughness:.45}),au=[],va=new oe;va.userData.round=!0;fn.add(va);for(let n of Rt.balcony){let[t,e,i,s]=n,r=i-t>s-e,a=(t+i)/2,o=(e+s)/2,l=r?i-t:s-e,c=.02,h=(d,f,g,x,m)=>r?Zt(d,o-m,f,o+m,g,x,zf,Nn,{cast:!1}):Zt(a-m,d,a+m,f,g,x,zf,Nn,{cast:!1}),u=r?t:e;h(u,u+l,1,1.05,.025),h(u,u+l,.1,.13,c);for(let d=u+.06;d<u+l-.03;d+=.12)h(d-.009,d+.009,0,1,.009);Re.push(n)}for(let n of Rt.walls)for(let t of n.holes||[]){if(t.type!=="win"&&t.type!=="fixed"||n.axis!=="x"||n.t1<1)continue;let e=t.type==="fixed"?(t.a+t.b)/2+.05:t.b-(t.b-t.a)*.3,i=Math.min(1,t.type==="fixed"?t.b-t.a-.25:(t.b-t.a)*.6-.15);Zt(e-i/2,n.t1-.17,e+i/2,n.t1-.07,.12,.62,zy,va);for(let s=e-i/2+.03;s<e+i/2-.02;s+=.05)au.push([s,n.t1-.175]);Zt(e-.015,n.t1-.12,e+.015,n.t1-.07,0,.12,Et.steel,va),Re.push([e-i/2,n.t1-.17,e+i/2,n.t1-.07])}{let n=new ir(new Ie(.012,.44,.008),new te({color:14606046,roughness:.5}),au.length),t=new Qt;au.forEach(([e,i],s)=>{t.makeTranslation(e,.37,i),n.setMatrixAt(s,t)}),fn.add(n)}var br=new oe;Nn.add(br);for(let n of Rt.walls)if(!n.ext){for(let t of n.holes||[])if(t.type==="door")for(let[e,i]of[[n.t1-.014,n.t1],[n.t2,n.t2+.014]]){let s=(r,a,o,l)=>n.axis==="x"?Zt(r,e,a,i,o,l,Et.frame,br,{round:!0}):Zt(e,r,i,a,o,l,Et.frame,br,{round:!0});s(t.a-.07,t.a,0,2.17),s(t.b,t.b+.07,0,2.17),s(t.a-.07,t.b+.07,2.1,2.17)}}var ye=new oe;ye.userData.round=!0;fn.add(ye);for(let n of Rt.fixtures){let[t,e,i,s]=n.r;if(n.type==="kitchen"){Zt(t,e,i,s,0,.86,Et.cabinet,ye),Zt(t-.02,e,i+.02,s+.02,.86,.9,Et.counter,ye);let r=e+(s-e)*.7,a=e+(s-e)*.25;Zt((t+i)/2-.2,r-.2,(t+i)/2+.2,r+.2,.9,.91,Et.steel,ye,{cast:!1}),Zt((t+i)/2-.25,a-.25,(t+i)/2+.25,a+.25,.9,.905,new te({color:1382170,roughness:.2}),ye,{cast:!1}),Re.push([t,e,i,s,1])}else if(n.type==="counter")Zt(t,e,i,s,.1,.86,Et.cabinet,ye),Zt(t,e+.04,i,s-.04,0,.1,Et.wallTop,ye,{cast:!1}),Zt(t,e,i,s+.02,.86,.9,Et.counter,ye),n.sink&&Zt(n.sink[0],e+.08,n.sink[1],s-.1,.9,.905,Et.steel,ye,{cast:!1}),n.hob&&Zt(n.hob[0],e+.06,n.hob[1],s-.06,.9,.906,new te({color:1382170,roughness:.2}),ye,{cast:!1}),Re.push([t,e,i,s,1]);else if(n.type==="tall"||n.type==="fridge")Zt(t,e,i,s,0,2.25,Et.cabinet,ye),Re.push([t,e,i,s,1]);else if(n.type==="washer")Zt(t,e,i,s,0,.85,Et.white,ye),Re.push([t,e,i,s,1]);else if(n.type==="vent")Zt(t,e,i,s,0,Le,Et.wall),Re.push([t,e,i,s]),_u.push([t,e,i,s]);else if(n.type==="bath")Zt(t,e,i,s,0,.56,Et.white,ye),Zt(t+.08,e+.08,i-.08,s-.08,.4,.565,new te({color:13625071,roughness:.1}),ye,{cast:!1}),Re.push([t,e,i,s,1]);else if(n.type==="toilet"){let r=(t+i)/2-.05,a=(e+s)/2,o=new St(new Tn(.2,24,16),Et.white);o.scale.set(1.35,.95,.95),o.position.set(r,.32,a),o.castShadow=!0,ye.add(o);let l=new St(new Fi(.17,.035,10,28),Et.white);l.rotation.x=Math.PI/2,l.scale.set(1.3,1,1),l.position.set(r,.43,a),ye.add(l);let c=n.back;Zt(c[0],c[1],c[2],c[3],.2,1.15,Et.white,ye),Zt(c[0]-.012,a-.12,c[0],a+.12,.95,1.1,Et.steel,ye),Re.push([t,e,i,s,1])}else if(n.type==="sink"){Zt(t,e,i,s,.15,.8,Et.cabinet,ye),Zt(t,e,i,s,.8,.86,Et.white,ye);let r=new St(new Tn(.17,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),new te({color:15331056,roughness:.15,side:Ze}));r.scale.set(1.1,.5,.9),r.position.set((t+i)/2,.865,(e+s)/2),ye.add(r);let a=Math.abs(s-e)<Math.abs(i-t)?s>2?s-.05:e+.05:(e+s)/2,o=new St(new Ge(.015,.02,.2,10),Et.steel);o.position.set((t+i)/2,.96,a),ye.add(o),Re.push([t,e,i,s,1])}else n.type==="panel"&&Zt(t,e,i,s,1.35,1.85,Et.frame,Nn)}var vu=[],ou=new Ue({color:9211020}),ky=new te({color:16053232,roughness:.5}),pl=new oe,ml=new oe,gl=new oe;fn.add(pl,ml,gl);var Hy=wr(128,128,(n,t)=>{let e=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255,236,200,1)"),e.addColorStop(.25,"rgba(255,214,160,.45)"),e.addColorStop(1,"rgba(255,200,140,0)"),n.fillStyle=e,n.fillRect(0,0,t,t)},1,1),Vy=new jr({map:Hy,blending:fo,depthWrite:!1,transparent:!0,opacity:.85,fog:!1});for(let[n,t]of Rt.lamps){let e=new Xo(16765594,0,6,1.6);e.position.set(n,Le-.3,t),fn.add(e);let i=new St(new Ge(.19,.2,.012,32),ou);i.position.set(n,Le-.062,t);let s=new St(new Ge(.2,.2,.055,32,1,!0),ky);s.position.set(n,Le-.03,t),pl.add(i,s);let r=new St(new Tn(.045,12,8),ou);r.position.set(n,Le-.3,t);let a=new St(new Ge(.004,.004,.26,5),Et.entry);a.position.set(n,Le-.13,t),ml.add(r,a);let o=new Co(Vy);o.scale.setScalar(1.1),o.position.set(n,Le-.16,t),gl.add(o),vu.push({l:e})}un(pl);un(ml);var yu={socket:{h:.3,c:16777215,name:"\u0420\u043E\u0437\u0435\u0442\u043A\u0430",note:"30 \u0441\u043C"},socket2:{h:.3,c:16777215,name:"\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430",note:"30 \u0441\u043C"},kitchen:{h:1,c:15905884,name:"\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E",note:"100 \u0441\u043C"},net:{h:.3,c:6080744,name:"\u0406\u043D\u0442\u0435\u0440\u043D\u0435\u0442",note:"30 \u0441\u043C"},intercom:{h:1.3,c:10189808,name:"\u0414\u043E\u043C\u043E\u0444\u043E\u043D",note:"130 \u0441\u043C"},hood:{h:2.1,c:15235676,name:"\u0412\u0438\u0442\u044F\u0436\u043A\u0430",note:"210 \u0441\u043C"},boiler:{h:2.1,c:15228042,name:"\u0411\u043E\u0439\u043B\u0435\u0440",note:"210 \u0441\u043C"},ac:{h:2.4,c:6088880,name:"\u041A\u043E\u043D\u0434\u0438\u0446\u0456\u043E\u043D\u0435\u0440",note:"240 \u0441\u043C"},switch:{h:.9,c:13202234,name:"\u0412\u0438\u043C\u0438\u043A\u0430\u0447",note:"90 \u0441\u043C"},switch2:{h:.9,c:13202234,name:"\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0438\u0439 \u0432\u0438\u043C\u0438\u043A\u0430\u0447",note:"90 \u0441\u043C"},km:{h:.3,c:10133670,name:"\u041C\u043E\u043D\u0442\u0430\u0436\u043D\u0430 \u043A\u043E\u0440\u043E\u0431\u043A\u0430",note:"30 \u0441\u043C"},panel:{h:1.6,c:7831434,name:"\u0429\u0438\u0442\u043E\u043A \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u043D\u0438\u0439",note:"160 \u0441\u043C"}},ba=new oe;ba.visible=!1;fn.add(ba);var Sr=!1,ur=!1,rp={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]},Gy=new Ie(.09,.09,.015),Wy=new Tn(.032,12,8),Xy=new te({color:16777215,roughness:.4}),kf={};for(let n of Rt.power){let t=yu[n.k],[e,i]=rp[n.f],s=new St(Gy,Xy);(n.k==="socket2"||n.k==="kitchen"||n.k==="switch2")&&(s.scale.x=1.9),s.position.set(n.x+e*.008,t.h,n.z+i*.008),e&&(s.rotation.y=Math.PI/2);let a=new St(Wy,kf[t.c]||(kf[t.c]=new Ue({color:t.c})));a.position.set(n.x+e*.06,t.h,n.z+i*.06),ba.add(s,a)}var ap=[],op=null;for(let n of Rt.walls)if(n.ext&&n.axis==="x"&&n.t1>1){for(let t of n.holes||[])if(t.type!=="door"){let e=(t.a+t.b)/2,i=new Wo(15987180,0,5.5,1.15,1,2.1);i.position.set(e,1.5,n.t1-.12),i.target.position.set(e,.4,n.t1-4),fn.add(i,i.target),ap.push({L:i,w:t.b-t.a})}}{let n=new Ue({colorWrite:!1,depthWrite:!1}),t=(e,i,s,r,a,o)=>{let l=new St(new Ie(s-e,o-a,r-i),n);return l.position.set((e+s)/2,(a+o)/2,(i+r)/2),l.castShadow=!0,l.layers.set(2),Pe.add(l),l};op=t(-40,-16,Rt.width+40,Rt.depth+.3,Le+.001,Le+3.6),t(-40,-16,-.3,Rt.depth+.3,0,Le+.001),t(Rt.width+.3,-16,Rt.width+40,Rt.depth+.3,0,Le+.001),t(-.3,-16,Rt.width+.3,-.3,0,Le+.001),We.shadow.camera.layers.enable(2)}var Sa=new St(new hn(Rt.width+.6,Rt.depth+.6),new te({color:16513783,roughness:1,envMapIntensity:1.7}));Sa.rotation.x=Math.PI/2;Sa.position.set(Wi,Le,Ma);Sa.visible=!1;fn.add(Sa);var Ea=new St(new hn(80,80),Et.ground);Ea.rotation.x=-Math.PI/2;Ea.position.set(Wi,-.02,Ma);Ea.receiveShadow=!0;Ea.visible=!1;Pe.add(Ea);var xl=new oe;fn.add(xl);{let n=(a,o)=>_u.some(([l,c,h,u])=>a>l&&a<h&&o>c&&o<u),s=(a,o,l,c)=>Zt(Math.min(a,l),Math.min(o,c),Math.max(a,l),Math.max(o,c),0,.07,Et.base,xl,{cast:!1}),r=(a,o,l,c,h)=>{let u=null;for(let d=o;d<=l+.02;d+=.02){let f=d+.01,g=f<l&&(c?n(f,a+h*.04):n(a+h*.04,f));g&&u==null&&(u=d),!g&&u!=null&&(d-u>.06&&(c?s(u,a,Math.min(d,l),a-h*.012):s(a,u,a-h*.012,Math.min(d,l))),u=null)}};for(let a of Rt.rooms)if(a.name!=="\u0411\u0430\u043B\u043A\u043E\u043D")for(let[o,l,c,h]of a.rects)r(l,o,c,!0,-1),r(h,o,c,!0,1),r(o,l,h,!1,-1),r(c,l,h,!1,1);for(let a of Rt.fixtures)if(a.type==="vent"){let[o,l,c,h]=a.r;s(c,l,c+.012,h+.012),s(o,h,c,h+.012)}}for(let n of Xi)un(n.g,!0),n.g.traverse(t=>{t.userData.openable=n.g});un(xl);un(va);un(br);br.userData.keep=!0;un(ye);un(ba);un(Nn);var lp={value:0},Mu={value:0},Hf=Rt.depth,cp=`diffuseColor.rgb *= 1.0 - uDepth * 0.42 * clamp((${Hf.toFixed(2)} - vKvZ) / ${Hf.toFixed(2)}, 0.0, 1.0);`,vn={x0:-.3,z0:-.3,x1:Rt.width+.3,z1:Rt.depthWithBalcony+.3},fr=30,cl=Math.ceil((vn.x1-vn.x0)*fr),bu=Math.ceil((vn.z1-vn.z0)*fr),dr=new Uint8Array(cl*bu*4),vs=new Qr(dr,cl,bu,En);vs.colorSpace=qe;vs.magFilter=vs.minFilter=cn;vs.generateMipmaps=!1;vs.needsUpdate=!0;var Vf={tex:{value:vs},box:{value:new he(vn.x0,vn.z0,1/(vn.x1-vn.x0),1/(vn.z1-vn.z0))}},ms=8,gr={a:{value:Array.from({length:ms},()=>new he)},b:{value:Array.from({length:ms},()=>new he)},n:{value:0}};function hp(n){n.uniforms.uPaint=Vf.tex,n.uniforms.uPaintBox=Vf.box,n.uniforms.uAccA=gr.a,n.uniforms.uAccB=gr.b,n.uniforms.uAccN=gr.n,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vKpW;
varying vec3 vKpN;`).replace("#include <project_vertex>",`#include <project_vertex>
vKpW = (modelMatrix * vec4(transformed, 1.0)).xyz;
vKpN = mat3(modelMatrix) * objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vKpW;
varying vec3 vKpN;
uniform sampler2D uPaint;
uniform vec4 uPaintBox;
uniform vec4 uAccA[${ms}];
uniform vec4 uAccB[${ms}];
uniform float uAccN;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec2 kq = (vKpW.xz + normalize(vKpN).xz * 0.06 - uPaintBox.xy) * uPaintBox.zw;
  if (kq.x > 0.0 && kq.x < 1.0 && kq.y > 0.0 && kq.y < 1.0) { vec4 kc = texture2D(uPaint, kq); diffuseColor.rgb = mix(diffuseColor.rgb, kc.rgb, kc.a); }
  vec3 kn = normalize(vKpN);
  for (int i = 0; i < ${ms}; i++) { if (float(i) >= uAccN) break; vec4 A = uAccA[i]; vec4 B = uAccB[i];
    float pc = A.x > 0.5 ? vKpW.x : vKpW.z, al = A.x > 0.5 ? vKpW.z : vKpW.x, nc = A.x > 0.5 ? kn.x : kn.z;
    if (abs(pc - A.y) < 0.025 && nc * B.w > 0.7 && al > A.z - 0.01 && al < A.w + 0.01) diffuseColor.rgb = B.rgb; } }`)}Et.ext.onBeforeCompile=hp;Et.ext.customProgramCacheKey=()=>"kv-ext-paint";function up(n){return n.customProgramCacheKey=()=>"kv-wall-ao-paint",n.onBeforeCompile=t=>{t.uniforms.uCeil=lp,t.uniforms.uDepth=Mu,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vKvY;
varying float vKvZ;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 _kvW = modelMatrix * vec4(transformed, 1.0);
vKvY = _kvW.y;
vKvZ = _kvW.z;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vKvY;
varying float vKvZ;
uniform float uCeil;
uniform float uDepth;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= 1.0 - 0.16 * exp(-max(vKvY, 0.0) * 6.0) - uCeil * 0.24 * exp(-max(${Le.toFixed(2)} - vKvY, 0.0) * 5.0);
${cp}`),hp(t)},n}up(Et.wall);function _l(n){return n.onBeforeCompile=t=>{t.uniforms.uDepth=Mu,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vKvZ;`).replace("#include <project_vertex>",`#include <project_vertex>
vKvZ = (modelMatrix * vec4(transformed, 1.0)).z;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vKvZ;
uniform float uDepth;`).replace("#include <color_fragment>",`#include <color_fragment>
${cp}`)},n}_l(Et.cabinet);_l(Et.counter);_l(Et.white);var pr=48,gn={x0:-.3,z0:-.3,x1:Rt.width+.3,z1:Rt.depth+.3};function dp(n,t){let e=n.getContext("2d"),i=4e3;e.shadowColor="transparent",e.fillStyle="#fff",e.fillRect(0,0,n.width,n.height);let s=(r,a,o,l,c,h,u)=>{e.shadowColor=`rgba(0,0,0,${h})`,e.shadowBlur=c,e.shadowOffsetX=i,e.fillStyle="#000",e.fillRect((r-u-gn.x0)*pr-i,(a-u-gn.z0)*pr,(o-r+u*2)*pr,(l-a+u*2)*pr)};for(let r of Re)r[4]!==3&&(r[4]?t&&!Sr&&!(r[4]===1&&qn)&&s(r[0],r[1],r[2],r[3],13,.42,.01):s(r[0],r[1],r[2],r[3],24,.5,.03))}function fp(n,t){let e=document.createElement("canvas");e.width=Math.round((gn.x1-gn.x0)*pr),e.height=Math.round((gn.z1-gn.z0)*pr);let i=new sr(e);i.colorSpace=qe;let s=new St(new hn(gn.x1-gn.x0,gn.z1-gn.z0),new Ue({map:i,blending:po,premultipliedAlpha:!0,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,side:t}));return s.rotation.x=-Math.PI/2,s.position.set((gn.x0+gn.x1)/2,n,(gn.z0+gn.z1)/2),s.renderOrder=2,fn.add(s),{c:e,t:i,m:s}}var Gf=fp(.004,jn),vl=fp(Le-.003,Ve);dp(vl.c,!1);vl.t.needsUpdate=!0;vl.m.visible=!1;function pp(){dp(Gf.c,!0),Gf.t.needsUpdate=!0}var fa={top:{value:new Vt},hor:{value:new Vt},sunDir:{value:new A(0,1,0)},sunK:{value:0}},wa=new St(new Tn(150,32,16),new wn({uniforms:fa,side:Ve,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform float sunK; varying vec3 vDir;
    void main(){ vec3 d = normalize(vDir); float h = d.y;
      vec3 c = mix(hor, top, pow(clamp(h, 0.0, 1.0), 0.55)); c = mix(c, hor * 0.92, smoothstep(0.0, -0.3, h));
      float s = max(dot(d, sunDir), 0.0);
      c += vec3(1.0, 0.86, 0.66) * sunK * (pow(s, 600.0) * 4.0 + pow(s, 24.0) * 0.28 + pow(s, 4.0) * 0.08);
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));wa.renderOrder=10;wa.frustumCulled=!1;Pe.add(wa);var mp=!1,lu=null;try{if(!De.capabilities.isWebGL2||!(De.extensions.has("EXT_color_buffer_float")||De.extensions.has("EXT_color_buffer_half_float")))throw new Error("no float targets");let n=new nr(De),t=new Kr;t.add(new St(new Tn(20,24,12),new wn({side:Ve,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; void main(){ vec3 d = normalize(vDir);
      vec3 c = mix(vec3(0.5, 0.47, 0.43), vec3(0.78, 0.77, 0.75), smoothstep(-0.5, 0.2, d.y)); c = mix(c, vec3(0.98, 0.97, 0.95), smoothstep(0.35, 0.9, d.y));
      c *= 0.75 + 0.35 * smoothstep(-0.6, 0.8, d.z);
      gl_FragColor = vec4(c, 1.0); }`})));let e=new St(new hn(8,3.4),new Ue({color:new Vt().setRGB(4.6,4.8,5.1),side:Ze}));e.position.set(0,1.2,9),t.add(e),lu=n.fromScene(t,.03).texture,n.dispose(),mp=!0}catch{}var xt={orient:kt.get("orient",150),gap:kt.get("gap",18),live:!0,y:0,m:0,d:0,h:12};kt.get("sunV",0)<2&&(xt.orient=150,xt.gap=18,kt.set("orient",150),kt.set("gap",18),kt.set("sunV",2));var fs=null;function gp(){fs&&(Pe.remove(fs.group),fs.group.traverse(n=>{n.geometry&&n.geometry.dispose()})),fs=Ff(Rt,{below:6.45,gap:xt.gap,floors:4}),Pe.add(fs.group),yn(!0)}gp();function pa(){let n=new Date,t=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Kyiv",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"});try{let e=Object.fromEntries(t.formatToParts(n).map(i=>[i.type,i.value]));return{y:+e.year,m:+e.month-1,d:+e.day,h:+e.hour+ +e.minute/60}}catch{return{y:n.getFullYear(),m:n.getMonth(),d:n.getDate(),h:n.getHours()+n.getMinutes()/60}}}Object.assign(xt,pa());if(jt.get("date")){let[n,t,e]=jt.get("date").split("-").map(Number);Object.assign(xt,{y:n,m:t-1,d:e,live:!1})}jt.get("hour")&&(xt.h=+jt.get("hour"),xt.live=!1);jt.get("orient")&&(xt.orient=+jt.get("orient"));var Su=n=>Math.atan2(fs.top-1.2,xt.gap/Math.max(.2,Math.cos(n*Math.PI/180)))*180/Math.PI,ie=jt.get("mode")||kt.get("mode","doll"),zi=kt.get("low",!1),Xn=jt.get("night")?!0:kt.get("evening",!1),le={yaw:kt.get("yaw",-.5),pitch:.95,dist:15,tx:Wi,tz:Ma+.3},Ct={x:Rt.start[0],z:Rt.start[1],yaw:Rt.start[2],pitch:-.05,bob:0,goal:null};jt.get("yaw")&&(le.yaw=+jt.get("yaw"));jt.get("wx")&&(Ct.x=+jt.get("wx"),Ct.z=+jt.get("wz"),Ct.yaw=+(jt.get("wyaw")||0));function Eu(){let n=ie==="walk"?1:zi?.42:1;Nn.scale.y=n,Sa.visible=vl.m.visible=ie==="walk",lp.value=Mu.value=ie==="walk"?1:0;let t=ie==="walk"||!zi;op.visible=ie!=="plan"&&t,Ln&&Ln.traverse(e=>{e.userData.wallLike&&(e.scale.y=n,e.position.y=(e.userData.y1+e.userData.h/2)*n),e.userData.hideLow&&(e.visible=t)}),pl.visible=t&&!qn,ml.visible=t&&qn,gl.visible=t&&_p,yn(!0)}var xp="paint."+xs,ne=kt.get(xp,null);if(jt.get("paint"))try{ne=JSON.parse(jt.get("paint"))}catch{ne=null}(!ne||typeof ne!="object")&&(ne={});(!ne.walls||typeof ne.walls!="object")&&(ne.walls={});(!ne.floors||typeof ne.floors!="object")&&(ne.floors={});Array.isArray(ne.acc)||(ne.acc=[]);ne.acc=ne.acc.filter(n=>n&&(n.ax==="x"||n.ax==="z")&&[n.c,n.s,n.a,n.b,n.col].every(Number.isFinite)).slice(-ms);var dn=jt.get("look")||(jt.get("raw")==="0"?"base":jt.get("raw")==="1"?"raw":null)||kt.get("look",kt.get("raw",!0)?"raw":"base");ua.some(n=>n.id===dn)||(dn="raw");var gs=jt.get("arr")!=null?+jt.get("arr"):+kt.get("arr",0);gs>=0&&gs<=7||(gs=0);var qy=[["\u0412\u0437\u0434\u043E\u0432\u0436 \u0441\u0442\u0456\u043D\u0438","\u0434\u0438\u0432\u0430\u043D \u043F\u0456\u0434 \u0441\u0442\u0456\u043D\u043E\u044E, \u0422\u0412 \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438"],["\u0407\u0434\u0430\u043B\u044C\u043D\u044F \u0431\u0456\u043B\u044F \u0432\u0456\u043A\u043D\u0430","\u043E\u0431\u0456\u0434 \u0443 \u0441\u0432\u0456\u0442\u043B\u0456 + \u043A\u0443\u0445\u043D\u044F-\u043E\u0441\u0442\u0440\u0456\u0432 (\u041F)"],["\u041A\u0443\u0442\u043E\u0432\u0438\u0439 \u0434\u0438\u0432\u0430\u043D","\u0413-\u043F\u043E\u0434\u0456\u0431\u043D\u0438\u0439 \u043B\u0430\u0443\u043D\u0436 \u0443 \u043A\u0443\u0442\u043A\u0443"],["\u0414\u0438\u0432\u0430\u043D \u0434\u043E \u0432\u0456\u043A\u043D\u0430","\u043B\u0430\u0443\u043D\u0436 \u043D\u0430 \u043A\u0440\u0430\u0454\u0432\u0438\u0434, \u0434\u0432\u0430 \u043A\u0440\u0456\u0441\u043B\u0430"],["\u0414\u0432\u0430 \u0434\u0438\u0432\u0430\u043D\u0438","\u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438 \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u043E\u043B\u0438\u043A, \u0432\u0456\u043A\u043D\u043E \u044F\u043A \u0444\u043E\u043A\u0443\u0441"],["\u0420\u043E\u0431\u043E\u0447\u0438\u0439 \u043A\u0443\u0442","\u0434\u0438\u0432\u0430\u043D \u043F\u0456\u0434 \u0441\u0442\u0456\u043D\u043E\u044E + \u0441\u0442\u0456\u043B-\u043E\u0444\u0456\u0441 \u0431\u0456\u043B\u044F \u0432\u0456\u043A\u043D\u0430"],["\u041E\u0441\u0442\u0440\u0456\u0432 \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443","\u0457\u043C\u043E \u0437\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u043E\u043C, \u043B\u0430\u0443\u043D\u0436 \u0434\u043E \u0432\u0456\u043A\u043E\u043D"],["\u0413-\u043A\u0443\u0445\u043D\u044F, \u043F\u0456\u0432\u043E\u0441\u0442\u0440\u0456\u0432","\u0441\u0442\u0456\u0439\u043A\u0430 \u0437\u0430\u0432\u0435\u0440\u0442\u0430\u0454 \u0432\u043D\u0438\u0437, \u043E\u0431\u0456\u0434 \u0431\u0456\u043B\u044F \u0432\u0456\u043A\u043D\u0430"]],qn=dn==="raw",Ln=null,_p=!1,Qo={wall:Et.wall.color.getHex(),door:Et.door.color.getHex(),cabinet:Et.cabinet.color.getHex(),counter:Et.counter.color.getHex()},eu=new Map;function Yy(n,t){let e=t+":"+n.w.toFixed(2)+":"+n.h.toFixed(2);if(!eu.has(e)){let i=t==="polished"||t==="concrete",s=ep(t).clone();s.repeat.set(n.w*(i?.4:.7),n.h*(i?.4:.7)),s.needsUpdate=!0,eu.set(e,new te({map:s,roughness:t.startsWith("tile")?.22:t==="polished"?.32:t==="concrete"?.95:t==="stone"?.6:.5,envMapIntensity:t==="concrete"?.6:1}))}return eu.get(e)}function vp(n){let t=ne.floors[n.room];if(t&&ll[t])return t;let e=ua.find(i=>i.id===dn);return dn==="raw"?"concrete":e.wall?e.floors[n.room]||e.floors[n.as]||"oak":n.key}function wu(){for(let n of sp)n.m.material=Yy(n,vp(n));yn()}function cu(){let n=ua.find(e=>e.id===dn);qn=dn==="raw";let t=!!n.wall;wu(),ye.visible=!qn&&!Sr,br.visible=xl.visible=!qn;for(let e of np)e.visible=!qn;if(qn)for(let e of Xi)e.inner&&!e.open&&ip(e);Et.wall.color.set(t?n.wall:Qo.wall),Et.door.color.set(t?n.door:Qo.door),Et.cabinet.color.set(t?n.cabinet:Qo.cabinet),Et.counter.color.set(t?n.counter:Qo.counter),Ln&&(fn.remove(Ln),Ln.traverse(e=>{e.geometry&&!e.geometry.userData.cached&&e.geometry.dispose(),e.material&&e.material.userData.own&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),Ln=null);for(let e=Re.length-1;e>=0;e--)Re[e][4]===2&&Re.splice(e,1);t&&(Ln=Pf(n,Rt,Re,{canvasTex:wr,addWallAO:up,addDepth:_l,layout:gs}),un(Ln),Ln.visible=!Sr,fn.add(Ln)),pp();for(let e of vu)e.l.color.set(t?n.lamp:16765594);et("vFinish").textContent=n.short,et("bFinish").classList.toggle("on",dn!=="raw"),Eu()}function $y(){let n=et("styles");if(!n.hidden){n.hidden=!0;return}let t=[["plan","\u042F\u043A \u0443 \u0437\u0430\u0431\u0443\u0434\u043E\u0432\u043D\u0438\u043A\u0430","\u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438\u0439 \u043F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439"],["closet","\u0417 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u043E\u044E","\u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430 \u0431\u0456\u043B\u044F \u043A\u0443\u0445\u043D\u0456, \u043F\u0440\u043E\u0445\u0456\u0434 114 \u0441\u043C"]];n.innerHTML='<div class="sec">\u041F\u043B\u0430\u043D\u0443\u0432\u0430\u043D\u043D\u044F</div>'+t.map(([e,i,s])=>`<button class="chip${e===xs?" on":""}" data-layout="${e}"><b>${i}</b><span>${s}</span></button>`).join("")+`<div class="sec">\u0406\u043D\u0442\u0435\u0440'\u0454\u0440</div>`+ua.map(e=>`<button class="chip${e.id===dn?" on":""}" data-id="${e.id}"><b>${e.name}</b><span>${e.sub}</span></button>`).join("")+'<div class="sec">\u0420\u043E\u0437\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043C\u0435\u0431\u043B\u0456\u0432</div>'+qy.map(([e,i],s)=>`<button class="chip${s===gs?" on":""}" data-arr="${s}"><b>${e}</b><span>${i}</span></button>`).join(""),n.querySelectorAll("[data-layout]").forEach(e=>e.addEventListener("click",()=>{if(e.dataset.layout===xs){n.hidden=!0;return}kt.set("layout",e.dataset.layout),location.reload()})),n.querySelectorAll(".chip[data-id]").forEach(e=>e.addEventListener("click",()=>{dn=e.dataset.id,kt.set("look",dn),cu(),n.hidden=!0})),n.querySelectorAll("[data-arr]").forEach(e=>e.addEventListener("click",()=>{gs=+e.dataset.arr,kt.set("arr",gs),(dn==="raw"||dn==="base")&&(dn="scandi",kt.set("look",dn)),cu(),n.hidden=!0})),n.hidden=!1}var Zy=new Vt(13623534),Jy=new Vt(15250570),Ky=new Vt(922146),jy=new Vt(5214168),Qy=new Vt(6123422),tM=new Vt(263694);function _n(){let n=jh(Kh(xt.y,xt.m,xt.d,xt.h)),t=Xn?-20:n.el,e=In.smoothstep(t,-6,12),i=Ky.clone().lerp(Jy,In.smoothstep(t,-8,2)).lerp(Zy,In.smoothstep(t,2,18));Pe.background=i,Pe.fog?Pe.fog.color.copy(i):Pe.fog=new Ao(i,60,160);let s=In.smoothstep(t,-8,2),r=In.smoothstep(t,2,18);fa.hor.value.copy(i),fa.top.value.copy(tM).lerp(Qy,s).lerp(jy,r),fa.sunDir.value.copy(Qh(n.az,n.el,xt.orient)),fa.sunK.value=Xn?0:In.smoothstep(n.el,-3,5);let a=ie==="walk",o=mp&&!_s;Pe.environment!==(o?lu:null)&&(Pe.environment=o?lu:null),il.intensity=a?.05+.08*e:.1+.5*e,Pe.environmentIntensity=a?.05+.12*e:.08+.3*e,_a.intensity=Xn?0:(a?1.35:.45)*e,o||(il.intensity=a?.1+.6*e:.2+.8*e),il.groundColor.set(o?11050640:14078150);for(let{L:h,w:u}of ap)h.intensity=Xn?0:(a?4:3)*u*e,h.visible=!_s&&h.intensity>.02;Nf(a?.22*e:.04*e);let l=Xn||t<-4;document.body.classList.toggle("night",l),We.intensity=t>0?2.8*In.smoothstep(t,0,10):0,We.visible=We.intensity>.02,We.color.setHSL(.09,.9,.55+.4*In.smoothstep(t,0,25)),We.position.copy(Qh(n.az,Math.max(t,1),xt.orient).multiplyScalar(45)).add(We.target.position);let c=Xn||t<2;_p=c;for(let{l:h}of vu)h.intensity=c?3.2:0,h.visible=c;ou.color.set(c?16773846:12171444),gl.visible=c&&(a||!zi),et("bLight").classList.toggle("on",Xn),et("vLight").textContent=Xn?"\u0412\u0435\u0447\u0456\u0440":"\u0414\u0435\u043D\u044C",et("vSun").textContent=Pn(xt.h),et("bSun").title=xt.d+" "+hu[xt.m],fs.setSeason(xt.m),et("sunp").hidden||(iM(n),et("sunYear")&&(et("sunYear").innerHTML=aM(),et("sunYear").querySelectorAll("[data-m]").forEach(h=>h.onclick=()=>{xt.m=+h.dataset.m,xt.d=21,xt.live=!1,oM(),_n(),ma()}))),et("sunFacts")&&(et("sunFacts").innerHTML=sM()),yn(!0)}var Tu=[["\u041F\u043D",0],["\u041F\u043D\u0421\u0445",45],["\u0421\u0445",90],["\u041F\u0434\u0421\u0445",135],["\u041F\u0434",180],["\u041F\u0434\u0417\u0445",225],["\u0417\u0445",270],["\u041F\u043D\u0417\u0445",315]],Wf=[["\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456",null],["\u0412\u0435\u0441\u043D\u0430",[3,20]],["\u041B\u0456\u0442\u043E",[6,15]],["\u041E\u0441\u0456\u043D\u044C",[9,15]],["\u0417\u0438\u043C\u0430",[0,20]]],hu=["\u0441\u0456\u0447\u043D\u044F","\u043B\u044E\u0442\u043E\u0433\u043E","\u0431\u0435\u0440\u0435\u0437\u043D\u044F","\u043A\u0432\u0456\u0442\u043D\u044F","\u0442\u0440\u0430\u0432\u043D\u044F","\u0447\u0435\u0440\u0432\u043D\u044F","\u043B\u0438\u043F\u043D\u044F","\u0441\u0435\u0440\u043F\u043D\u044F","\u0432\u0435\u0440\u0435\u0441\u043D\u044F","\u0436\u043E\u0432\u0442\u043D\u044F","\u043B\u0438\u0441\u0442\u043E\u043F\u0430\u0434\u0430","\u0433\u0440\u0443\u0434\u043D\u044F"],eM=(n,t)=>Math.round((Date.UTC(2026,n,t)-Date.UTC(2026,0,1))/864e5)+1,nM=n=>{let t=new Date(Date.UTC(2026,0,n));return[t.getUTCMonth(),t.getUTCDate()]};function iM(n){let t=jo(xt.y,xt.m,xt.d,xt.orient,Su),e=Tu.reduce((i,s)=>Math.abs((xt.orient-s[1]+540)%360-180)<Math.abs((xt.orient-i[1]+540)%360-180)?s:i)[0];et("sunInfo").innerHTML=`\u0421\u0445\u0456\u0434 ${Pn(t.rise)} \xB7 \u0437\u0430\u0445\u0456\u0434 ${Pn(t.set)}<br>`+(t.from!=null?`\u041F\u0440\u044F\u043C\u0435 \u0441\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430\u0445: <b>${Pn(t.from)}\u2013${Pn(t.to)}</b>`:"\u0426\u044C\u043E\u0433\u043E \u0434\u043D\u044F \u043F\u0440\u044F\u043C\u0435 \u0441\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430 \u043D\u0435 \u043F\u043E\u0442\u0440\u0430\u043F\u043B\u044F\u0454")+`<br><small>\u0412\u0456\u043A\u043D\u0430 \u0434\u0438\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u043D\u0430 ${xt.orient}\xB0 (${e}); \u0431\u0443\u0434\u0438\u043D\u043E\u043A \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438 \u2014 4 \u043F\u043E\u0432\u0435\u0440\u0445\u0438, ${xt.gap} \u043C. \u0417\u0430\u0440\u0430\u0437 \u0441\u043E\u043D\u0446\u0435: \u0432\u0438\u0441\u043E\u0442\u0430 ${n.el.toFixed(0)}\xB0, \u0430\u0437\u0438\u043C\u0443\u0442 ${n.az.toFixed(0)}\xB0.</small>`}function sM(){let n=Tu.reduce((i,s)=>Math.abs((xt.orient-s[1]+540)%360-180)<Math.abs((xt.orient-i[1]+540)%360-180)?s:i)[0],t=(i,s)=>`<div class="row"><span>${i}</span><b>${s}</b></div>`,e=(i,s)=>{let r=jo(xt.y,i,s,xt.orient,Su);return r.from!=null?Pn(r.from)+"\u2013"+Pn(r.to):"\u043D\u0435\u043C\u0430\u0454"};return t("\u0412\u0456\u043A\u043D\u0430 \u0434\u0438\u0432\u043B\u044F\u0442\u044C\u0441\u044F",`${n}, ${xt.orient}\xB0`)+t("\u041F\u043E\u0432\u0435\u0440\u0445","3-\u0439, \u22486,4 \u043C \u043D\u0430\u0434 \u0437\u0435\u043C\u043B\u0435\u044E")+t("\u0411\u0443\u0434\u0438\u043D\u043E\u043A \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438",`4 \u043F\u043E\u0432\u0435\u0440\u0445\u0438, \u2248${xt.gap} \u043C`)+t("\u0421\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430\u0445 21 \u0447\u0435\u0440\u0432\u043D\u044F",e(5,21))+t("21 \u0431\u0435\u0440\u0435\u0437\u043D\u044F / 23 \u0432\u0435\u0440\u0435\u0441\u043D\u044F",e(2,21)+" / "+e(8,23))+t("21 \u0433\u0440\u0443\u0434\u043D\u044F",e(11,21))}var rM=["\u0421\u0456\u0447","\u041B\u044E\u0442","\u0411\u0435\u0440","\u041A\u0432\u0456","\u0422\u0440\u0430","\u0427\u0435\u0440","\u041B\u0438\u043F","\u0421\u0435\u0440","\u0412\u0435\u0440","\u0416\u043E\u0432","\u041B\u0438\u0441","\u0413\u0440\u0443"];function aM(){return rM.map((n,t)=>{let e=jo(xt.y,t,21,xt.orient,Su),i=e.from!=null?e.to-e.from:0;return`<div data-m="${t}" class="${t===xt.m?"on":""}"><span>${n}</span><i style="width:${Math.round(i/11*100)}%"></i><b>${e.from!=null?Pn(e.from)+"\u2013"+Pn(e.to):"\u043D\u0435\u043C\u0430\u0454"}</b></div>`}).join("")}function oM(){et("sunp").hidden=!0}function ma(){let n=et("sunp");if(!n.hidden){n.hidden=!0;return}et("styles").hidden=!0;let t=pa();n.innerHTML=`<b class="ttl">\u0421\u043E\u043D\u0446\u0435 \u043D\u0430\u0434 \u041B\u044C\u0432\u043E\u0432\u043E\u043C</b>
    <div class="row2">${Wf.map(([e,i],s)=>`<button class="mini${(i?i[0]===xt.m&&i[1]===xt.d:xt.m===t.m&&xt.d===t.d)?" on":""}" data-date="${s}">${e}</button>`).join("")}</div>
    <label class="lab">\u0414\u0430\u0442\u0430: <b id="sunD">${xt.d} ${hu[xt.m]}</b></label>
    <input type="range" id="sunDay" min="1" max="365" step="1" value="${eM(xt.m,xt.d)}">
    <label class="lab">\u0427\u0430\u0441: <b id="sunT">${Pn(xt.h)}</b> <button class="mini" id="sunNow">\u0417\u0430\u0440\u0430\u0437</button></label>
    <input type="range" id="sunH" min="4" max="22" step="0.0833" value="${xt.h}">
    <label class="lab">\u041A\u0443\u0434\u0438 \u0434\u0438\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u0432\u0456\u043A\u043D\u0430</label>
    <div class="row2">${Tu.map(([e,i])=>`<button class="mini${Math.abs(xt.orient-i)<23?" on":""}" data-or="${i}">${e}</button>`).join("")}</div>
    <input type="range" id="sunO" min="0" max="359" step="1" value="${xt.orient}">
    <label class="lab">\u0414\u043E \u0431\u0443\u0434\u0438\u043D\u043A\u0443 \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438: <b id="sunGv">${xt.gap} \u043C</b></label>
    <input type="range" id="sunG" min="12" max="50" step="1" value="${xt.gap}">
    <div id="sunInfo" class="info"></div>
    <label class="lab">\u0421\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430\u0445 \u043F\u0440\u043E\u0442\u044F\u0433\u043E\u043C \u0440\u043E\u043A\u0443</label>
    <div id="sunYear" class="year"></div>`,n.hidden=!1,n.querySelectorAll("[data-date]").forEach(e=>e.onclick=()=>{let i=Wf[+e.dataset.date][1],s=pa();xt.y=s.y,i?(xt.m=i[0],xt.d=i[1]):(xt.m=s.m,xt.d=s.d),xt.live=!1,n.hidden=!0,_n(),ma()}),n.querySelectorAll("[data-or]").forEach(e=>e.onclick=()=>{xt.orient=+e.dataset.or,kt.set("orient",xt.orient),n.hidden=!0,_n(),ma()}),et("sunDay").oninput=e=>{let[i,s]=nM(+e.target.value);xt.m=i,xt.d=s,xt.live=!1,et("sunD").textContent=s+" "+hu[i],_n()},et("sunH").oninput=e=>{xt.h=+e.target.value,xt.live=!1,et("sunT").textContent=Pn(xt.h),_n()},et("sunO").oninput=e=>{xt.orient=+e.target.value,kt.set("orient",xt.orient),_n()},et("sunG").oninput=e=>{xt.gap=+e.target.value,kt.set("gap",xt.gap),et("sunGv").textContent=xt.gap+" \u043C",gp(),_n()},et("sunNow").onclick=()=>{Object.assign(xt,pa(),{live:!0}),n.hidden=!0,_n(),ma()},_n()}setInterval(()=>{xt.live&&(Object.assign(xt,pa()),_n())},6e4);function yl(n){ie=n,kt.set("mode",n),document.body.classList.toggle("walking",n==="walk"),document.querySelectorAll("[data-mode]").forEach(t=>t.classList.toggle("on",t.dataset.mode===n)),et("joy").hidden=n!=="walk",et("bWalls").hidden=n==="walk",n==="plan"?(le.tx=Wi+.6,le.tz=Rt.depthWithBalcony/2-.3):n==="doll"&&(le.tx=Wi,le.tz=Ma+.3),Eu(),Hp(),_n(),_M&&Mi()}function lM(){if(ie==="walk"?se.layers.enable(1):se.layers.disable(1),ie==="walk"){se.fov=70;let n=1.6+Math.sin(Ct.bob)*.025;se.position.set(Ct.x,n,Ct.z);let t=Math.cos(Ct.pitch);se.lookAt(Ct.x+Math.sin(Ct.yaw)*t,n+Math.sin(Ct.pitch),Ct.z-Math.cos(Ct.yaw)*t)}else{let n=ie==="plan"?Math.PI/2-.001:le.pitch,t=ie==="plan"?0:le.yaw;se.fov=ie==="plan"?30:45;let e=ie==="plan"?yp():le.dist;se.position.set(le.tx+Math.sin(t)*Math.cos(n)*e,Math.sin(n)*e,le.tz+Math.cos(t)*Math.cos(n)*e),se.lookAt(le.tx,0,le.tz)}se.updateProjectionMatrix(),wa.position.copy(se.position)}function yp(){let n=se.aspect,t=Math.tan(In.degToRad(30/2));return Math.max((Rt.depthWithBalcony+2.4)/2/t,(Rt.width+3.2)/2/t/n)+Le}var Xf=.22;function xr(n,t){if(n<-.05||t<-.05||n>Rt.width+.05||t>Rt.depthWithBalcony)return!0;for(let[e,i,s,r,a]of Re){if(a&&qn)continue;let o=Math.max(e,Math.min(n,s)),l=Math.max(i,Math.min(t,r));if((n-o)**2+(t-l)**2<Xf*Xf)return!0}return!1}function qf(n,t){let e=Ct.x+n,i=Ct.z+t;xr(e,i)?xr(e,Ct.z)?xr(Ct.x,i)||(Ct.z=i):Ct.x=e:(Ct.x=e,Ct.z=i)}var ys=De.domElement,ii=new Map,Dn=null;ys.addEventListener("pointerdown",n=>{ys.setPointerCapture(n.pointerId),ii.set(n.pointerId,{x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,t:performance.now()}),Ml()});ys.addEventListener("pointermove",n=>{let t=ii.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(ii.size===1)ie==="walk"?(Ct.yaw+=e*.005,Ct.pitch=Math.max(-1.1,Math.min(1.1,Ct.pitch-i*.004))):ie==="doll"?(le.yaw-=e*.006,le.pitch=Math.max(.25,Math.min(1.45,le.pitch+i*.004))):Yf(e,i);else if(ii.size===2&&ie!=="walk"){let[s,r]=[...ii.values()],a=Math.hypot(s.x-r.x,s.y-r.y);t.x=n.clientX,t.y=n.clientY;let o=Math.hypot(s.x-r.x,s.y-r.y);ie==="doll"&&(le.dist=Math.max(4,Math.min(28,le.dist*a/Math.max(1,o)))),Yf(e/2,i/2);return}t.x=n.clientX,t.y=n.clientY});function Yf(n,t){let e=(ie==="plan"?yp():le.dist)*.0016,i=ie==="plan"?0:le.yaw,s=Math.sin(i),r=Math.cos(i);le.tx-=(r*n+s*t)*e,le.tz-=(-s*n+r*t)*e,le.tx=Math.max(-2,Math.min(Rt.width+2,le.tx)),le.tz=Math.max(-2,Math.min(Rt.depthWithBalcony+2,le.tz))}function cM(n){let t=ii.get(n.pointerId);ii.delete(n.pointerId),t&&performance.now()-t.t<300&&Math.hypot(n.clientX-t.sx,n.clientY-t.sy)<8&&hM(n.clientX,n.clientY),yn()}ys.addEventListener("pointerup",cM);ys.addEventListener("pointercancel",n=>ii.delete(n.pointerId));ys.addEventListener("wheel",n=>{le.dist=Math.max(4,Math.min(28,le.dist*(1+n.deltaY*.001))),yn()},{passive:!0});for(let n of["click","input","keydown","keyup"])addEventListener(n,()=>yn(!0),!0);window.resumeAll=()=>yn(!0);var _r=et("joy"),Mp=et("knob");_r.addEventListener("pointerdown",n=>{n.stopPropagation(),_r.setPointerCapture(n.pointerId);let t=_r.getBoundingClientRect();Dn={id:n.pointerId,cx:t.left+t.width/2,cy:t.top+t.height/2,x:0,y:0},Sp(n)});_r.addEventListener("pointermove",n=>{Dn&&Dn.id===n.pointerId&&Sp(n)});var bp=()=>{Dn=null,Mp.style.transform=""};_r.addEventListener("pointerup",bp);_r.addEventListener("pointercancel",bp);function Sp(n){let t=n.clientX-Dn.cx,e=n.clientY-Dn.cy,i=Math.hypot(t,e),s=46;i>s&&(t*=s/i,e*=s/i),Dn.x=t/s,Dn.y=e/s,Mp.style.transform=`translate(${t}px,${e}px)`}var ei=new Set;addEventListener("keydown",n=>ei.add(n.key));addEventListener("keyup",n=>ei.delete(n.key));var Xe=new la,Un=new bt,ya=new Hn(new A(0,1,0),0);function hM(n,t){if(vi){NM(n,t);return}if(qi){RM(n,t);return}if(By(n,t))return;if(ie==="walk"){Un.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Xe.setFromCamera(Un,se);let s=new A;if(!Xe.ray.intersectPlane(ya,s)||s.distanceTo(se.position)>14)return;Ct.goal={x:s.x,z:s.z,stuck:0},fM(s.x,s.z);return}Un.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Xe.setFromCamera(Un,se);let e=new A;if(!Xe.ray.intersectPlane(ya,e))return;let i=Rt.rooms.find(s=>s.rects.some(([r,a,o,l])=>e.x>=r&&e.x<=o&&e.z>=a&&e.z<=l));i&&dM(n,t,i,e)}var uM=null,da=null;function dM(n,t,e,i){let s=et("tip");uM=e,da=i.clone();let r=Mr.find(a=>a.name===e.name);s.innerHTML=`<b>${e.name}</b><span>${r.area.toFixed(2).replace(".",",")} \u043C\xB2</span><button id="goIn">\u0417\u0430\u0439\u0442\u0438 \u0441\u044E\u0434\u0438</button>`,s.hidden=!1,s.style.left=Math.min(innerWidth-190,n+10)+"px",s.style.top=Math.max(10,t-90)+"px",et("goIn").onclick=()=>{xr(da.x,da.z)?(Ct.x=e.label[0],Ct.z=e.label[1]):(Ct.x=da.x,Ct.z=da.z),Ct.yaw=Math.PI,Ct.pitch=-.05,Ml(),yl("walk")}}function Ml(){et("tip").hidden=!0}var Ms=new St(new ko(.16,.22,32),new Ue({color:13202234,transparent:!0,opacity:.85,depthWrite:!1}));Ms.rotation.x=-Math.PI/2;Ms.visible=!1;Pe.add(Ms);function fM(n,t){Ms.position.set(n,.02,t),Ms.visible=!0}function rl(){Ms.visible=!1}var ki=et("minimap"),Ae=ki.getContext("2d"),Er=8;function Ep(){let n=ki.getBoundingClientRect();return{w:n.width,h:n.height,k:Math.min((n.width-Er*2)/(Rt.width+.6),(n.height-Er*2)/(Rt.depthWithBalcony+.6))}}function pM(){let n=ie==="walk";if(ki.hidden=!n,!n)return;let{w:t,h:e,k:i}=Ep(),s=Math.min(2,devicePixelRatio||1);ki.width!==Math.round(t*s)&&(ki.width=Math.round(t*s),ki.height=Math.round(e*s)),Ae.setTransform(s,0,0,s,0,0),Ae.clearRect(0,0,t,e);let r=Er+.3*i,a=Er+.3*i,o=d=>r+d*i,l=d=>a+d*i;for(let d of Rt.rooms)for(let[f,g,x,m]of d.rects){let p=Ct.x>=f&&Ct.x<=x&&Ct.z>=g&&Ct.z<=m;Ae.fillStyle=p?"rgba(201,115,58,.28)":"rgba(255,255,255,.55)",Ae.fillRect(o(f),l(g),(x-f)*i,(m-g)*i)}Ae.fillStyle="#3a3f4a";for(let[d,f,g,x,m]of Re)m||Ae.fillRect(o(d),l(f),Math.max(1,(g-d)*i),Math.max(1,(x-f)*i));let c=o(Ct.x),h=l(Ct.z),u=Ct.yaw;Ae.fillStyle="rgba(201,115,58,.35)",Ae.beginPath(),Ae.moveTo(c,h),Ae.arc(c,h,26,u-Math.PI/2-.6,u-Math.PI/2+.6),Ae.closePath(),Ae.fill(),Ae.fillStyle="#c9733a",Ae.beginPath(),Ae.arc(c,h,5,0,7),Ae.fill(),Ae.strokeStyle="#fff",Ae.lineWidth=2,Ae.stroke(),Ct.goal&&(Ae.strokeStyle="#c9733a",Ae.beginPath(),Ae.arc(o(Ct.goal.x),l(Ct.goal.z),4,0,7),Ae.stroke())}ki.addEventListener("pointerdown",n=>{n.stopPropagation();let t=ki.getBoundingClientRect(),{k:e}=Ep(),i=(n.clientX-t.left-Er)/e-.3,s=(n.clientY-t.top-Er)/e-.3;for(let r=0;r<1;r+=.05)for(let a=0;a<12;a++){let o=i+Math.cos(a*.52)*r,l=s+Math.sin(a*.52)*r;if(!xr(o,l)){Ct.x=o,Ct.z=l,Ct.goal=null,rl(),yn();return}}});var ga=n=>n.toFixed(2).replace(".",","),wp=[],bl=new oe;bl.visible=!1;Pe.add(bl);var mM=new ta({color:13202234});function xa(n,t,e){let i=[n,t];if(e)for(let r of[n,t])i.push(r.clone().add(e),r.clone().sub(e));let s=new Ne().setFromPoints(i.length>2?[n,t,i[2],i[3],i[4],i[5]]:i);bl.add(new Do(s,mM))}function vr(n,t,e){let i=document.createElement("div");i.className="tag "+e,i.innerHTML=t,et("tags").appendChild(i),wp.push({pos:n,el:i,kind:e})}for(let n of Rt.rooms){let[t,e,i,s]=n.rects[0],r=.03;if(xa(new A(t+.05,r,e+.25),new A(i-.05,r,e+.25),new A(0,0,.08)),vr(new A((t+i)/2,r,e+.25),ga(i-t)+" \u043C","dims"),xa(new A(t+.25,r,e+.05),new A(t+.25,r,s-.05),new A(.08,0,0)),vr(new A(t+.25,r,(e+s)/2),ga(s-e)+" \u043C","dims"),n.name!=="\u0411\u0430\u043B\u043A\u043E\u043D"){let a=i-.3,o=s-.3;xa(new A(a,0,o),new A(a,Le,o),new A(.08,0,0)),vr(new A(a,Le/2,o),"\u0441\u0442\u0435\u043B\u044F "+ga(Le)+" \u043C","dims")}}for(let n of Rt.walls)for(let t of n.holes||[]){let e=t.type==="win"||t.type==="fixed",i=e||t.type==="balcony"?Rt.winTop:2.1,s=e?Rt.winSill:0,r=(n.t1+n.t2)/2,a=n.ext?n.t1>1?-.1:.1:0,o=(c,h)=>n.axis==="x"?new A(c,h,r+a*1.5):new A(r+a*1.5,h,c);xa(o(t.a+.02,i+.06),o(t.b-.02,i+.06),new A(0,.05,0)),xa(o(t.a+.12,s),o(t.a+.12,i),n.axis==="x"?new A(.05,0,0):new A(0,0,.05));let l=t.type==="door"?n.ext?"\u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0432\u0435\u0440\u0456":"\u0434\u0432\u0435\u0440\u0456":t.type==="balcony"?"\u0431\u0430\u043B\u043A\u043E\u043D\u043D\u0456 \u0434\u0432\u0435\u0440\u0456":"\u0432\u0456\u043A\u043D\u043E";vr(o((t.a+t.b)/2,i+.14),`${l} ${ga(t.b-t.a)} \xD7 ${ga(i-s)} \u043C`,"dims")}for(let n of Rt.power){let t=yu[n.k],[e,i]=rp[n.f];vr(new A(n.x+e*.12,t.h+.08,n.z+i*.12),`${t.name.replace("\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E","\u0420\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E")} \xB7 <b>${t.note}</b>`,"elec")}vr(new A(7.57,1.95,.15),"\u0429\u0438\u0442\u043E\u043A \xB7 <b>160 \u0441\u043C</b>","elec");var yr=new la,gM=0,Hi=null;function xM(n){let t=ie==="walk"&&(n||gM++%8===0);t&&!Hi&&(Hi=[],Nn.traverse(e=>{e.isMesh&&e.material!==Et.glass&&Hi.push(e)}));for(let e of wp){if(!(e.kind==="dims"?ur:Sr)){e.el.style.display="none";continue}let s=e.pos.distanceTo(se.position);if(ie==="walk"&&s>7){e.el.style.display="none";continue}if(t&&(yr.set(se.position,e.pos.clone().sub(se.position).normalize()),yr.far=s-.2,e.hid=yr.intersectObjects(Hi,!1).length>0),ie==="walk"&&e.hid){e.el.style.display="none";continue}if(sn.copy(e.pos).project(se),sn.z>1||Math.abs(sn.x)>1.1||Math.abs(sn.y)>1.1){e.el.style.display="none";continue}e.el.style.display="",e.el.style.transform=`translate(${(sn.x+1)/2*innerWidth}px,${(1-sn.y)/2*innerHeight}px) translate(-50%,-50%)`}}var Tp="tape."+xs,_M=!0,_i=new oe;Pe.add(_i);var vM=(()=>{let n=document.createElement("canvas");n.width=64,n.height=16;let t=n.getContext("2d");t.fillStyle="#f3c623",t.fillRect(0,0,64,16),t.fillStyle="#1e2128",t.fillRect(0,0,3,16),t.fillRect(32,0,2,7);let e=new sr(n);return e.wrapS=Ks,e.colorSpace=qe,e.anisotropy=4,e})(),Ap=new Ue({color:13202234}),Rp=new Ue({color:13202234,transparent:!0,opacity:.35,depthTest:!1}),Cp=new Tn(1,16,10),Ip=new Ge(1,1,1,10,1,!0),qi=!1,je=null,rn=[],Pp="area."+xs,Vi=jt.get("tmode")||kt.get("tapeKind","line"),an=[],Ce=[],Lp=new Ue({color:15975971,transparent:!0,opacity:.32,depthWrite:!1,side:Ze,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ni=[],ps=n=>Math.round(n*100);function Dp(){let n=[],t=e=>{for(let i=e;i;i=i.parent)if(!i.visible)return!1;return!0};return Pe.traverse(e=>{if(!e.isMesh||e===wa||e===Ms||e.parent===_i||_i.children.includes(e.parent))return;let i=e.material;!i||Array.isArray(i)||i.isShaderMaterial||i.depthWrite===!1||i.transparent&&i.opacity<.2&&i!==Et.glass||!e.layers.test(se.layers)||!t(e)||n.push(e)}),n}function yM(n,t){Un.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Xe.setFromCamera(Un,se),Xe.layers.mask=se.layers.mask;let e=Xe.intersectObjects(Dp(),!1).find(s=>s.distance>.05&&s.distance<60);if(Xe.layers.set(0),!e){let s=new A;return Xe.ray.intersectPlane(ya,s)?s:null}let i=e.point.clone();return e.face&&i.add(e.face.normal.clone().transformDirection(e.object.matrixWorld).multiplyScalar(.012)),i}function MM(n,t){let e=t.clone().sub(n),i=e.length();if(i<.001)return t;for(let s of["x","y","z"])if(Math.abs(e[s])/i>Math.cos(In.degToRad(7))){let r=n.clone();return r[s]=t[s],r}return t}function bM(n,t){let e=t.clone().sub(n),i=e.length(),s=[],r=`<b>${ps(i)} \u0441\u043C</b>`,a=Math.hypot(e.x,e.z),o=Math.abs(e.y);return a>.03&&o>.03?s.push(`\u2194 ${ps(a)}`,`\u2195 ${ps(o)}`):Math.abs(e.x)>.03&&Math.abs(e.z)>.03&&s.push(`${ps(Math.abs(e.x))} \xD7 ${ps(Math.abs(e.z))}`),r+(s.length?`<small>${s.join(" \xB7 ")}</small>`:"")}function hl(n,t,e){let i=new oe,s=n.distanceTo(t),r=ie==="walk"?.008:.018;if(s>.005){let a=e?Rp:new Ue({map:vM.clone()});e||(a.map.needsUpdate=!0,a.map.repeat.set(1,s/.1),a.map.rotation=Math.PI/2,a.map.center.set(.5,.5));let o=new St(Ip,a);o.scale.set(r,s,r),o.position.copy(n).lerp(t,.5),o.quaternion.setFromUnitVectors(new A(0,1,0),t.clone().sub(n).normalize()),o.renderOrder=20,i.add(o)}for(let a of s>.005?[n,t]:[n]){let o=new St(Cp,Ap);o.scale.setScalar(r*2.4),o.position.copy(a),o.renderOrder=21,i.add(o)}return i}function SM(n){n.g.traverse(t=>{t.geometry&&t.geometry!==Cp&&t.geometry!==Ip&&t.geometry.dispose(),t.material&&t.material!==Ap&&t.material!==Rp&&t.material!==Lp&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),_i.remove(n.g),n.el&&n.el.remove()}var uu=n=>n.toFixed(2).replace(".",","),EM=n=>(Math.round(n*100)/100).toFixed(2).replace(".",",");function ul(n){let t=0;for(let e=0;e<n.length;e++){let[i,s]=n[e],[r,a]=n[(e+1)%n.length];t+=i*a-r*s}return Math.abs(t)/2}function wM(n,t){let e=0;for(let i=0;i<n.length-(t?0:1);i++){let[s,r]=n[i],[a,o]=n[(i+1)%n.length];e+=Math.hypot(a-s,o-r)}return e}function TM(n){let t=0,e=0,i=0;for(let s=0;s<n.length;s++){let[r,a]=n[s],[o,l]=n[(s+1)%n.length],c=r*l-o*a;t+=c,e+=(r+o)*c,i+=(a+l)*c}return Math.abs(t)<1e-4?n.reduce((s,r)=>[s[0]+r[0]/n.length,s[1]+r[1]/n.length],[0,0]):[e/(3*t),i/(3*t)]}var du=.03,tl=([n,t])=>new A(n,du,t);function $f(n,t){let e=new oe,i=[];if(t&&n.length>=3){let l=new na(n.map(([h,u])=>new bt(h,-u))),c=new St(new Ho(l),Lp);c.rotation.x=-Math.PI/2,c.position.y=du-.008,c.renderOrder=19,e.add(c)}let s=t?n.length:n.length-1;for(let l=0;l<s;l++){let c=tl(n[l]),h=tl(n[(l+1)%n.length]);if(e.add(hl(c,h,!t)),t&&c.distanceTo(h)>.3){let u=document.createElement("div");u.className="tag tape edge",u.textContent=`${ps(c.distanceTo(h))}`,et("tags").appendChild(u),i.push({g:new oe,el:u,mid:c.clone().lerp(h,.5)})}}if(!t)for(let l of n)e.add(hl(tl(l),tl(l),!0));let r=null;t&&(r=document.createElement("div"),r.className="tag tape area",r.innerHTML=`<b>${uu(ul(n))} \u043C\xB2</b><small>\u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440 ${EM(wM(n,!0))} \u043C</small>`,et("tags").appendChild(r));let[a,o]=t?TM(n):n[n.length-1];return i.unshift({g:e,el:r,mid:new A(a,du+.05,o)}),i}var el=null;function AM(n,t,e){if(!el){el=[];for(let a of Rt.rooms)for(let[o,l,c,h]of a.rects)el.push([o,l],[c,l],[o,h],[c,h])}let i=ie==="walk"?.12:.2,s=null,r=i;for(let a of el){let o=Math.hypot(a[0]-n,a[1]-t);o<r&&(r=o,s=a)}if(s)return[s[0],s[1]];if(e){let a=n-e[0],o=t-e[1],l=Math.hypot(a,o),c=Math.cos(In.degToRad(7));if(l>.01&&Math.abs(a)/l>c)return[n,e[1]];if(l>.01&&Math.abs(o)/l>c)return[e[0],t]}return[n,t]}function Up(n,t){Un.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Xe.setFromCamera(Un,se);let e=new A;if(!Xe.ray.intersectPlane(ya,e)||e.distanceTo(se.position)>40)return;let i=Ce[0];if(Ce.length>=3&&Math.hypot(e.x-i[0],e.z-i[1])<(ie==="walk"?.2:.3)){Au();return}let s=AM(e.x,e.z,Ce[Ce.length-1]).map(a=>+a.toFixed(3)),r=Ce[Ce.length-1];r&&Math.hypot(s[0]-r[0],s[1]-r[1])<.03||(Ce.push(s),Mi())}function Au(){Ce.length>=3&&ul(Ce)>.01&&(an.push(Ce),an.length>8&&an.shift()),Ce=[],Mi()}function Np(n){Vi=n,je=null,Ce=[],kt.set("tapeKind",n),Mi()}function Mi(){for(;ni.length;)SM(ni.pop());for(let n of rn){let t=new A(...n.a),e=new A(...n.b),i=document.createElement("div");i.className="tag tape",i.innerHTML=bM(t,e),et("tags").appendChild(i),ni.push({g:hl(t,e),el:i,mid:t.clone().lerp(e,.5)}),_i.add(ni[ni.length-1].g)}for(let n of an)for(let t of $f(n,!0))_i.add(t.g),ni.push(t);if(Ce.length)for(let n of $f(Ce,!1))_i.add(n.g),ni.push(n);if(je){let n={g:hl(je,je,!0),el:null,mid:je};_i.add(n.g),ni.push(n)}kt.set(Tp,rn),kt.set(Pp,an),CM(),yn()}function RM(n,t){if(Vi==="area"){Up(n,t);return}let e=yM(n,t);if(e){if(ie==="plan"&&(e.y=.015),!je)je=e;else{let i=MM(je,e);i.distanceTo(je)>.02&&(rn.push({a:je.toArray().map(s=>+s.toFixed(3)),b:i.toArray().map(s=>+s.toFixed(3))}),rn.length>12&&rn.shift()),je=null}Mi()}}function CM(){let n=et("tapebar");if(n.hidden=!qi,!qi)return;if(et("tapebar").querySelectorAll("[data-tk]").forEach(e=>e.classList.toggle("on",e.dataset.tk===Vi)),et("tapeClear").hidden=rn.length+an.length<2,et("tapeClose").hidden=!(Vi==="area"&&Ce.length>=3),Vi==="area"){let e=an[an.length-1],i=Ce.length;et("tapeMsg").innerHTML=i>=3?`\u0423\u0436\u0435 <b>${uu(ul(Ce))} \u043C\xB2</b> \xB7 \u0442\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043F\u0435\u0440\u0448\u043E\u0457 \u0442\u043E\u0447\u043A\u0438, \u0449\u043E\u0431 \u0437\u0430\u043C\u043A\u043D\u0443\u0442\u0438`:i?`\u0422\u043E\u0447\u043E\u043A: ${i} \xB7 \u0442\u043E\u0440\u043A\u0430\u0439\u0442\u0435\u0441\u044F <b>\u043D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0445 \u043A\u0443\u0442\u0456\u0432</b>`:e?`\u041E\u0441\u0442\u0430\u043D\u043D\u044F \u043F\u043B\u043E\u0449\u0430: <b>${uu(ul(e))} \u043C\xB2</b> \xB7 \u043E\u0431\u0432\u0435\u0434\u0456\u0442\u044C \u0449\u0435`:"\u0422\u043E\u0440\u043A\u0430\u0439\u0442\u0435\u0441\u044F <b>\u043A\u0443\u0442\u0456\u0432</b> \u043D\u0430 \u043F\u0456\u0434\u043B\u043E\u0437\u0456 \u2014 \u043E\u0431\u0432\u0435\u0434\u0456\u0442\u044C \u0434\u0456\u043B\u044F\u043D\u043A\u0443",et("tapeUndo").hidden=!an.length&&!i;return}let t=rn[rn.length-1];et("tapeMsg").innerHTML=je?"\u0422\u0435\u043F\u0435\u0440 \u0442\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F <b>\u0434\u0440\u0443\u0433\u043E\u0457 \u0442\u043E\u0447\u043A\u0438</b>":t?`\u041E\u0441\u0442\u0430\u043D\u043D\u0456\u0439 \u0432\u0438\u043C\u0456\u0440: <b>${ps(new A(...t.a).distanceTo(new A(...t.b)))} \u0441\u043C</b> \xB7 \u0442\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F, \u0449\u043E\u0431 \u043C\u0456\u0440\u044F\u0442\u0438 \u0449\u0435`:"\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F <b>\u043F\u0435\u0440\u0448\u043E\u0457 \u0442\u043E\u0447\u043A\u0438</b> \u2014 \u0441\u0442\u0456\u043D\u0438, \u043F\u0456\u0434\u043B\u043E\u0433\u0438 \u0447\u0438 \u043C\u0435\u0431\u043B\u0456\u0432",et("tapeUndo").hidden=!rn.length&&!je}function Ta(n){n&&vi&&wl(!1),qi=n,et("bTape").classList.toggle("on",n),n||(je=null,Ce.length>=3&&Au(),Ce=[]),Ml(),Mi(),document.body.classList.toggle("taping",n)}function IM(){let n=qi||rn.length||an.length;_i.visible=!!n;let t=[];for(let e=ni.length-1;e>=0;e--){let i=ni[e];if(!i.el)continue;if(!n){i.el.style.display="none";continue}if(ie==="walk"){Hi||(Hi=[],Nn.traverse(c=>{c.isMesh&&c.material!==Et.glass&&Hi.push(c)}));let l=i.mid.distanceTo(se.position);if(yr.set(se.position,i.mid.clone().sub(se.position).normalize()),yr.far=l-.05,l>10||yr.intersectObjects(Hi,!1).length){i.el.style.display="none";continue}}if(sn.copy(i.mid).project(se),sn.z>1||Math.abs(sn.x)>1.1||Math.abs(sn.y)>1.1){i.el.style.display="none";continue}i.el.style.display="";let s=i.el.offsetWidth||70,r=i.el.offsetHeight||34,a=(sn.x+1)/2*innerWidth,o=(1-sn.y)/2*innerHeight-r*1.3;for(let l=0;l<8;l++){let c=t.find(h=>Math.abs(h.x-a)<(h.w+s)/2+4&&Math.abs(h.y-o)<(h.h+r)/2+3);if(!c)break;o=c.y+(c.h+r)/2+4}t.push({x:a,y:o,w:s,h:r}),i.el.style.transform=`translate(${a-s/2}px,${o-r/2}px)`}}et("bTape").addEventListener("click",()=>Ta(!qi));et("tapeUndo").addEventListener("click",()=>{Vi==="area"?Ce.length?Ce.pop():an.pop():je?je=null:rn.pop(),Mi()});et("tapeClose").addEventListener("click",Au);et("tapebar").querySelectorAll("[data-tk]").forEach(n=>n.addEventListener("click",()=>Np(n.dataset.tk)));et("tapeClear").addEventListener("click",()=>{rn=[],je=null,an=[],Ce=[],Mi()});et("tapeDone").addEventListener("click",()=>Ta(!1));try{rn=(kt.get(Tp,[])||[]).filter(n=>n&&n.a&&n.b&&n.a.length===3&&n.b.length===3)}catch{rn=[]}var Fp=n=>Array.isArray(n)&&n.length>=3&&n.every(t=>Array.isArray(t)&&t.length===2&&t.every(isFinite));try{an=(kt.get(Pp,[])||[]).filter(Fp)}catch{an=[]}jt.get("area")&&(an=jt.get("area").split(";").map(n=>{let t=n.split(",").map(Number),e=[];for(let i=0;i+1<t.length;i+=2)e.push([t[i],t[i+1]]);return e}).filter(Fp));if(jt.get("apts")){let n=jt.get("apts").split(",").map(Number);for(let t=0;t+1<n.length;t+=2)isFinite(n[t])&&isFinite(n[t+1])&&Ce.push([n[t],n[t+1]])}Vi!=="area"&&(Vi="line");jt.get("tape")&&(rn=jt.get("tape").split(";").map(n=>n.split(",").map(Number)).filter(n=>n.length===6&&n.every(isFinite)).map(n=>({a:n.slice(0,3),b:n.slice(3)})));var Sl=[["\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456",null],["\u041C\u043E\u043B\u043E\u043A\u043E",16052454],["\u041B\u044C\u043E\u043D",15129284],["\u041F\u0456\u0441\u043E\u043A",14205084],["\u041F\u0443\u0434\u0440\u0430",15124413],["\u0422\u0435\u0440\u0430\u043A\u043E\u0442\u0430",12546128],["\u0413\u0456\u0440\u0447\u0438\u0446\u044F",13804611],["\u0428\u0430\u0432\u043B\u0456\u044F",11780003],["\u041E\u043B\u0438\u0432\u043A\u0430",8883299],["\u0421\u043C\u0430\u0440\u0430\u0433\u0434",3103308],["\u041C\u2019\u044F\u0442\u0430",13492436],["\u041D\u0435\u0431\u043E",13031397],["\u0406\u043D\u0434\u0438\u0433\u043E",4020344],["\u041B\u0430\u0432\u0430\u043D\u0434\u0430",13156312],["\u0413\u0440\u0430\u0444\u0456\u0442",4869458]],Ru=[["\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456",null],["\u0414\u0443\u0431","oak"],["\u0421\u0432\u0456\u0442\u043B\u0438\u0439 \u0434\u0443\u0431","light"],["\u042F\u0441\u0435\u043D","ash"],["\u0422\u0435\u043F\u043B\u0438\u0439 \u0434\u0443\u0431","oakWarm"],["\u0413\u043E\u0440\u0456\u0445","walnut"],["\u0422\u0435\u043C\u043D\u0438\u0439 \u0433\u043E\u0440\u0456\u0445","walnutDark"],["\u042F\u043B\u0438\u043D\u043A\u0430","herring"],["\u041C\u0456\u043A\u0440\u043E\u0446\u0435\u043C\u0435\u043D\u0442","polished"],["\u0421\u0442\u044F\u0436\u043A\u0430","concrete"],["\u041A\u0430\u043C\u0456\u043D\u044C","stone"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0431\u0456\u043B\u0430","tileWhite"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0441\u0456\u0440\u0430","tile"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u043F\u0456\u0441\u043E\u043A","tileSand"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0437\u0435\u043B\u0435\u043D\u0430","tileGreen"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0433\u0440\u0430\u0444\u0456\u0442","tileDark"]],vi=!1,we="walls",mr={walls:7,floors:7,acc:5},Ke=null,Cu=n=>"#"+n.toString(16).padStart(6,"0"),dl=(n,t)=>Rt.rooms.find(e=>e.rects.some(([i,s,r,a])=>n>=i&&n<=r&&t>=s&&t<=a));function Aa(){dr.fill(0);for(let t of Rt.rooms){let e=ne.walls[t.name];if(typeof e!="number")continue;let i=e>>16&255,s=e>>8&255,r=e&255;for(let[a,o,l,c]of t.rects){let h=Math.max(0,Math.floor((a-vn.x0)*fr)),u=Math.min(cl,Math.ceil((l-vn.x0)*fr)),d=Math.max(0,Math.floor((o-vn.z0)*fr)),f=Math.min(bu,Math.ceil((c-vn.z0)*fr));for(let g=d;g<f;g++)for(let x=h;x<u;x++){let m=(g*cl+x)*4;dr[m]=i,dr[m+1]=s,dr[m+2]=r,dr[m+3]=255}}}vs.needsUpdate=!0;let n=new Vt;ne.acc.forEach((t,e)=>{n.setHex(t.col),gr.a.value[e].set(t.ax==="x"?1:0,t.c,t.a,t.b),gr.b.value[e].set(n.r,n.g,n.b,t.s)}),gr.n.value=ne.acc.length,yn()}var fu=n=>n.toFixed(2).replace(".",",");function PM(n){if(!n||!n.face||n.object.material!==Et.wall&&n.object.material!==Et.ext)return null;let t=n.face.normal.clone().transformDirection(n.object.matrixWorld);if(Math.abs(t.y)>.3)return null;let e=Math.abs(t.x)>Math.abs(t.z)?"x":"z",i=Math.sign(e==="x"?t.x:t.z)||1,s=e==="x"?n.point.x:n.point.z,r=s+i*.08,a=e==="x"?n.point.z:n.point.x,o=u=>e==="x"?dl(r,u):dl(u,r),l=o(a);if(!l||l.name==="\u0411\u0430\u043B\u043A\u043E\u043D")return null;let c=a,h=a;for(;c>-.4&&o(c-.02)===l;)c-=.02;for(;h<11.5&&o(h+.02)===l;)h+=.02;return{ax:e,c:+s.toFixed(3),s:i,a:+(c-.03).toFixed(3),b:+(h+.03).toFixed(3),room:l.name}}var LM=(n,t)=>n.ax===t.ax&&n.s===t.s&&Math.abs(n.c-t.c)<.03&&n.a<t.b&&t.a<n.b;function DM(n){let t=PM(n);if(!t){Ke={tab:"acc",miss:!0},yi();return}let[e,i]=Sl[mr.acc];ne.acc=ne.acc.filter(s=>!LM(s,t)),i!=null&&(t.col=i,ne.acc.push(t),ne.acc.length>ms&&ne.acc.shift()),Ke={room:t.room,tab:"acc",name:i==null?"\u044F\u043A \u0443 \u043A\u0456\u043C\u043D\u0430\u0442\u0456":e,len:t.b-t.a-.06},El(),Aa(),yi()}function El(){kt.set(xp,ne)}function Op(n){if(!n)return;let t=we==="walls"?Sl:Ru,[e,i]=t[mr[we]],s=ne[we];i==null?delete s[n.name]:s[n.name]=i,Ke={room:n.name,tab:we,name:e},El(),we==="walls"?Aa():wu(),yi()}var nu={};function UM(n){if(nu[n])return nu[n];let t=ep(n).image,e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=Math.min(t.width,t.height)*(n.startsWith("tile")||n==="stone"?.75:.32);return i.drawImage(t,0,0,s,s,0,0,64,64),nu[n]=e.toDataURL()}function Zf(n,t){return t==null?"background:repeating-linear-gradient(135deg,#fff 0 6px,#e9e6e0 6px 12px)":n==="walls"?"background:"+Cu(t):`background:url(${UM(t)}) center/cover`}function yi(){let n=et("paintbar");if(n.hidden=!vi,!vi)return;if(n.querySelectorAll("[data-pt]").forEach(l=>l.classList.toggle("on",l.dataset.pt===we)),n.classList.toggle("calc",we==="calc"),et("bPaint").classList.toggle("on",vi),we==="calc"){et("paintReset").hidden=!0,pu();return}let t=we==="acc",e=we==="floors"?Ru:Sl,i=t?"walls":we;et("paintSw").innerHTML=e.map(([l,c],h)=>`<button class="sw${h===mr[we]?" on":""}" data-b="${h}"><i style="${Zf(i,c)}"></i><span>${t&&c==null?"\u041F\u0440\u0438\u0431\u0440\u0430\u0442\u0438":l}</span></button>`).join(""),et("paintSw").querySelectorAll("[data-b]").forEach(l=>l.addEventListener("click",()=>{mr[we]=+l.dataset.b,Ke=null,yi()}));let s=Object.keys(ne.walls).length+Object.keys(ne.floors).length+ne.acc.length;if(et("paintReset").hidden=!s,et("bPaint").classList.toggle("on",vi),t){et("paintRooms").innerHTML=ne.acc.length?ne.acc.map((h,u)=>`<button class="rc" data-acc="${u}"><i style="background:${Cu(h.col)}"></i>${h.room} \xB7 ${fu(h.b-h.a-.06)} \u043C<b class="x">\xD7</b></button>`).join(""):'<span class="rnote">\u0410\u043A\u0446\u0435\u043D\u0442\u043D\u0438\u0445 \u0441\u0442\u0456\u043D \u0449\u0435 \u043D\u0435\u043C\u0430\u0454 \u2014 \u043E\u0434\u043D\u0430 \u044F\u0441\u043A\u0440\u0430\u0432\u0430 \u0441\u0442\u0456\u043D\u0430 \u043E\u0436\u0438\u0432\u043B\u044F\u0454 \u043A\u0456\u043C\u043D\u0430\u0442\u0443, \u0440\u0435\u0448\u0442\u0430 \u043B\u0438\u0448\u0430\u044E\u0442\u044C\u0441\u044F \u0441\u043F\u043E\u043A\u0456\u0439\u043D\u0438\u043C\u0438</span>',et("paintRooms").querySelectorAll("[data-acc]").forEach(h=>h.addEventListener("click",()=>{let u=ne.acc.splice(+h.dataset.acc,1)[0];Ke={room:u.room,tab:"acc",name:"\u044F\u043A \u0443 \u043A\u0456\u043C\u043D\u0430\u0442\u0456",len:u.b-u.a-.06},El(),Aa(),yi()}));let[l,c]=e[mr.acc];et("paintMsg").innerHTML=Ke&&Ke.tab==="acc"?Ke.miss?ie==="plan"?"\u0423 \xAB\u041F\u043B\u0430\u043D\u0456\xBB \u0441\u0442\u0456\u043D \u043D\u0435 \u0432\u0438\u0434\u043D\u043E \u2014 \u043F\u0435\u0440\u0435\u0439\u0434\u0456\u0442\u044C \u0443 \xAB\u0411\u0443\u0434\u0438\u043D\u043E\u0447\u043E\u043A\xBB \u0447\u0438 \xAB\u041F\u0440\u043E\u0433\u0443\u043B\u044F\u043D\u043A\u0443\xBB":"\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u0441\u0430\u043C\u0435 \u0441\u0442\u0456\u043D\u0438 \u043A\u0456\u043C\u043D\u0430\u0442\u0438":`<b>${Ke.room}</b> \u2014 \u0441\u0442\u0456\u043D\u0430 ${fu(Ke.len)} \u043C: ${Ke.name.toLowerCase()}`:c==null?"\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u043E\u0457 \u0441\u0442\u0456\u043D\u0438 \u2014 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u0457\u0439 \u043A\u043E\u043B\u0456\u0440 \u043A\u0456\u043C\u043D\u0430\u0442\u0438":`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043E\u0434\u043D\u0456\u0454\u0457 \u0441\u0442\u0456\u043D\u0438, \u0449\u043E\u0431 \u0437\u0440\u043E\u0431\u0438\u0442\u0438 \u043B\u0438\u0448\u0435 \u0457\u0457 \xAB${l}\xBB`;return}let r=Rt.rooms.filter(l=>we==="walls"?l.name!=="\u0411\u0430\u043B\u043A\u043E\u043D":!0);et("paintRooms").innerHTML=r.map(l=>{let c=ne[we][l.name];return`<button class="rc" data-room="${l.name}"><i style="${Zf(we,c==null?null:c)}"></i>${l.name}</button>`}).join(""),et("paintRooms").querySelectorAll("[data-room]").forEach(l=>l.addEventListener("click",()=>Op(Rt.rooms.find(c=>c.name===l.dataset.room))));let[a]=e[mr[we]],o=we==="walls"?"\u0441\u0442\u0456\u043D\u0438":"\u043F\u0456\u0434\u043B\u043E\u0433\u0443";et("paintMsg").innerHTML=Ke&&Ke.tab===we?`<b>${Ke.room}</b> \u2014 ${we==="walls"?"\u0441\u0442\u0456\u043D\u0438":"\u043F\u0456\u0434\u043B\u043E\u0433\u0430"}: ${Ke.name.toLowerCase()}`:a==="\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"?`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043A\u0456\u043C\u043D\u0430\u0442\u0438 \u2014 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 ${o} \u044F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456`:`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043A\u0456\u043C\u043D\u0430\u0442\u0438, \u0449\u043E\u0431 \u0437\u0440\u043E\u0431\u0438\u0442\u0438 ${o} \xAB${a}\xBB`}function NM(n,t){Un.set(n/innerWidth*2-1,-(t/innerHeight)*2+1),Xe.setFromCamera(Un,se),Xe.layers.mask=se.layers.mask;let e=Xe.intersectObjects(Dp(),!1).find(s=>s.distance>.05&&s.distance<60);Xe.layers.set(0);let i=null;if(e)i=e.point.clone(),e.face&&i.add(e.face.normal.clone().transformDirection(e.object.matrixWorld).multiplyScalar(.08));else{let s=new A;Xe.ray.intersectPlane(ya,s)&&(i=s)}if(we==="acc"){DM(e);return}if(we==="calc"){let s=i&&dl(i.x,i.z);Bi=s?s.name:null,yi();let r=s&&et("paintSw").querySelector(`[data-room="${s.name}"]`);r&&r.scrollIntoView({inline:"center",block:"nearest"});return}i&&Op(dl(i.x,i.z))}function wl(n){vi=n,n&&qi&&Ta(!1),Ml(),document.body.classList.toggle("painting",n),et("bPaint").classList.toggle("on",n),yi()}et("bPaint").addEventListener("click",()=>wl(!vi));et("paintDone").addEventListener("click",()=>wl(!1));et("paintReset").addEventListener("click",()=>{ne={walls:{},floors:{},acc:[]},Ke=null,El(),Aa(),wu(),yi()});et("paintbar").querySelectorAll("[data-pt]").forEach(n=>n.addEventListener("click",()=>{we=n.dataset.pt,Ke=null,yi()}));Aa();var FM=new Set(["\u0412\u0430\u043D\u043D\u0430","\u0422\u0443\u0430\u043B\u0435\u0442"]),Jf=9,OM=n=>n.type==="door"?[0,2.1]:n.type==="balcony"?[0,Rt.winTop]:[Rt.winSill,Rt.winTop];function Kf(n,t){for(let e of Rt.walls){let i=e.axis==="x"?t:n,s=e.axis==="x"?n:t;if(i>e.t1-1e-4&&i<e.t2+1e-4&&s>e.from&&s<e.to)return{hole:(e.holes||[]).find(r=>s>r.a&&s<r.b)||null}}for(let e of Rt.fixtures)if(e.type==="vent"){let[i,s,r,a]=e.r;if(n>i&&n<r&&t>s&&t<a)return{hole:null}}return null}var iu=new Map;function Bp(n){if(iu.has(n))return iu.get(n);let t=Rt.height,e=.01,i={len:0,net:0,gross:0,plinth:0,pts:[]},s=(a,o)=>n.rects.some(([l,c,h,u])=>a>l&&a<h&&o>c&&o<u),r=[];for(let[a,o,l,c]of n.rects)r.push([a,o,a,c,-1,0],[l,o,l,c,1,0],[a,o,l,o,0,-1],[a,c,l,c,0,1]);for(let a of Rt.fixtures)if(a.type==="vent"){let[o,l,c,h]=a.r;r.push([o,l,o,h,1,0,1],[c,l,c,h,-1,0,1],[o,l,c,l,0,1,1],[o,h,c,h,0,-1,1])}for(let[a,o,l,c,h,u,d]of r){let f=Math.hypot(l-a,c-o),g=Math.round(f/e);for(let x=0;x<g;x++){let m=(x+.5)/g,p=a+(l-a)*m,S=o+(c-o)*m;if(!s(p-h*.01,S-u*.01)||s(p+h*.01,S+u*.01)!==!!d||Kf(p-h*.01,S-u*.01))continue;let _=Kf(p+h*.06,S+u*.06);if(!_)continue;let[v,D]=_.hole?OM(_.hole):[0,0],C=t-(D-v),I=f/g;i.len+=I,i.gross+=t*I,i.net+=C*I,_.hole||(i.plinth+=I),i.pts.push(h?["x",p,-h,S,C*I]:["z",S,-u,p,C*I])}}return i.floor=n.area||n.rects.reduce((a,[o,l,c,h])=>a+(c-o)*(h-l),0),iu.set(n,i),i}var Bi=null,hs=+kt.get("calcCoats",2)||2,nn=n=>n.toFixed(1).replace(".",","),BM=n=>{let t=Sl.find(([,e])=>e===n);return t?t[0]:"\u0421\u0432\u0456\u0439"};function jf(n){let t=Math.floor(n/9),e=Math.ceil(Math.max(0,n-t*9)/2.5-1e-6);return e>=3&&(t++,e=0),[t&&`${t} \xD7 9 \u043B`,e&&`${e} \xD7 2,5 \u043B`].filter(Boolean).join(" + ")||"\u2014"}function zp(){let n=Et.wall.color.getHex(),t=new Map,e=new Map,i=0,s=0,r=0,a=0,o=0;return{rooms:Rt.rooms.map(c=>{let h=Bp(c),u=c.name==="\u0411\u0430\u043B\u043A\u043E\u043D",d=FM.has(c.name),f=ne.walls[c.name],g=typeof f=="number"?f:n,x=vp({room:c.name,as:c.floorAs,key:c.floor}),m=(Ru.find(([,D])=>D===x)||["\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"])[0],p=x==="herring"?.12:/^tile|stone/.test(x)?.1:.07,S=e.get(m)||{area:0,buy:0};S.area+=h.floor,S.buy+=h.floor*(1+p),e.set(m,S),o+=h.floor;let _={r:c,s:h,bal:u,wet:d,base:g,own:typeof f=="number",fname:m,acc:[]};if(u)return _;if(s+=h.floor,d)return a+=h.net,_;i+=h.net,r+=h.plinth;let v=0;for(let D of ne.acc){if(D.room!==c.name)continue;let C=h.pts.reduce((I,[U,w,y,L,F])=>U===D.ax&&y===D.s&&Math.abs(w-D.c)<.1&&L>D.a&&L<D.b?I+F:I,0);C>0&&(_.acc.push([D.col,C]),v+=C,t.set(D.col,(t.get(D.col)||0)+C))}return t.set(g,(t.get(g)||0)+h.net-v),_}),colours:t,floors:e,walls:i,ceil:s,plinth:r,tiles:a,floorAll:o,styleWall:n}}function pu(){let n=zp(),t=s=>`<i style="background:${Cu(s)}"></i>`;et("paintSw").innerHTML=n.rooms.map(({r:s,s:r,bal:a,wet:o,base:l,fname:c,acc:h})=>`<button class="card${Bi===s.name?" on":""}" data-room="${s.name}">
    <b>${a?"":t(l)}${s.name}</b>
    ${a?"":`<span>${o?"\u041F\u043B\u0438\u0442\u043A\u0430":"\u0421\u0442\u0456\u043D\u0438"} <em>${nn(r.net)} \u043C\xB2</em></span>`}
    ${h.length?`<span>${h.map(([u])=>t(u)).join("")}\u0430\u043A\u0446\u0435\u043D\u0442 <em>${nn(h.reduce((u,[,d])=>u+d,0))} \u043C\xB2</em></span>`:""}
    <span>${c==="\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"?"\u041F\u0456\u0434\u043B\u043E\u0433\u0430":c} <em>${nn(r.floor)} \u043C\xB2</em></span>
    ${a||o?"":`<span>\u041F\u043B\u0456\u043D\u0442\u0443\u0441 <em>${nn(r.plinth)} \u043C</em></span>`}
  </button>`).join(""),et("paintSw").querySelectorAll("[data-room]").forEach(s=>s.addEventListener("click",()=>{Bi=Bi===s.dataset.room?null:s.dataset.room,pu()}));let e=[`<button class="rc" id="calcCoats"><b>${hs}</b>&nbsp;${hs===1?"\u0448\u0430\u0440":"\u0448\u0430\u0440\u0438"} \u27F3</button>`];for(let[s,r]of[...n.colours].sort((a,o)=>o[1]-a[1]))r>.05&&e.push(`<span class="rc">${t(s)}${s===n.styleWall&&!Object.values(ne.walls).includes(s)?"\u041A\u043E\u043B\u0456\u0440 \u0441\u0442\u0438\u043B\u044E":BM(s)} \xB7 ${nn(r)} \u043C\xB2 \u2192 ${jf(r*hs/Jf)}</span>`);e.push(`<span class="rc"><i style="background:#fff"></i>\u0421\u0442\u0435\u043B\u044F \u0431\u0456\u043B\u0430 \xB7 ${nn(n.ceil)} \u043C\xB2 \u2192 ${jf(n.ceil*hs/Jf)}</span>`);for(let[s,r]of n.floors)s!=="\u0421\u0442\u044F\u0436\u043A\u0430"&&e.push(`<span class="rc"><i class="fl"></i>${s==="\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"?"\u041F\u0456\u0434\u043B\u043E\u0433\u0430":s} \xB7 ${nn(r.buy)} \u043C\xB2 \u0456\u0437 \u0437\u0430\u043F\u0430\u0441\u043E\u043C</span>`);e.push(`<span class="rc"><i class="pl"></i>\u041F\u043B\u0456\u043D\u0442\u0443\u0441 \xB7 ${Math.ceil(n.plinth*1.05/2.5)} \xD7 2,5 \u043C</span>`),n.tiles&&e.push(`<span class="rc"><i class="fl"></i>\u041F\u043B\u0438\u0442\u043A\u0430 \u043D\u0430 \u0441\u0442\u0456\u043D\u0438 \xB7 ${nn(n.tiles*1.1)} \u043C\xB2 \u0456\u0437 \u0437\u0430\u043F\u0430\u0441\u043E\u043C</span>`),et("paintRooms").innerHTML=e.join(""),et("calcCoats").addEventListener("click",()=>{hs=hs%3+1,kt.set("calcCoats",hs),pu()});let i=Bi&&n.rooms.find(s=>s.r.name===Bi);if(i&&!i.bal){let{s}=i,r=s.gross-s.net;et("paintMsg").innerHTML=`<b>${Bi}</b>: \u0441\u0442\u0456\u043D\u0438 ${nn(s.len)} \u043C \u043F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443 \xD7 ${fu(Rt.height)} \u043C = ${nn(s.gross)} \u043C\xB2, \u043C\u0456\u043D\u0443\u0441 \u0432\u0456\u043A\u043D\u0430 \u0439 \u0434\u0432\u0435\u0440\u0456 ${nn(r)} \u043C\xB2 \u2192 <b>${nn(s.net)} \u043C\xB2</b>`}else et("paintMsg").innerHTML=i?`<b>${Bi}</b>: \u043F\u0456\u0434\u043B\u043E\u0433\u0430 ${nn(i.s.floor)} \u043C\xB2`:`\u041F\u0456\u0434 \u0444\u0430\u0440\u0431\u0443 <b>${nn(n.walls)} \u043C\xB2</b> \u0441\u0442\u0456\u043D (\u0431\u0435\u0437 \u0432\u0456\u043A\u043E\u043D \u0456 \u0434\u0432\u0435\u0440\u0435\u0439) \xB7 \u0441\u0442\u0435\u043B\u044F ${nn(n.ceil)} \u043C\xB2 \xB7 \u043F\u0456\u0434\u043B\u043E\u0433\u0430 ${nn(n.floorAll)} \u043C\xB2`}var zM=Mr.map(n=>{let t=document.createElement("div");return t.className="lbl",t.innerHTML=`${n.name}<small>${n.area.toFixed(2).replace(".",",")} \u043C\xB2</small>`,et("labels").appendChild(t),t}),sn=new A;function kM(){let n=ie!=="walk"&&et("bLabels").classList.contains("on");if(Mr.forEach((t,e)=>{let i=zM[e];if(!n){i.style.display="none";return}if(sn.copy(t.pos).project(se),sn.z>1){i.style.display="none";return}i.style.display="",i.style.transform=`translate(${(sn.x+1)/2*innerWidth}px,${(1-sn.y)/2*innerHeight}px) translate(-50%,-50%)`}),ie==="walk"){let t=Rt.rooms.find(e=>e.rects.some(([i,s,r,a])=>Ct.x>=i&&Ct.x<=r&&Ct.z>=s&&Ct.z<=a));et("where").textContent=t?t.name:""}else et("where").textContent=""}document.querySelectorAll("[data-mode]").forEach(n=>n.addEventListener("click",()=>yl(n.dataset.mode)));et("bWalls").addEventListener("click",()=>{zi=!zi,kt.set("low",zi),et("bWalls").classList.toggle("on",zi),Eu()});et("bFinish").addEventListener("click",()=>{et("sunp").hidden=!0,$y()});et("bSun").addEventListener("click",ma);et("bLight").addEventListener("click",()=>{Xn=!Xn,kt.set("evening",Xn),_n()});et("bLabels").addEventListener("click",()=>{et("bLabels").classList.toggle("on"),kt.set("labels",et("bLabels").classList.contains("on"))});function kp(n){Sr=n,ba.visible=n,kt.set("power",n),et("bPower").classList.toggle("on",n),et("legend").hidden=!n,Ln&&(Ln.visible=!n),ye.visible=!qn&&!n,pp(),yn(!0)}et("bPower").addEventListener("click",()=>kp(!Sr));et("bDims").addEventListener("click",()=>{ur=!ur,bl.visible=ur,kt.set("dims",ur),et("bDims").classList.toggle("on",ur)});(kt.get("power",!1)||jt.get("power"))&&kp(!0);(kt.get("dims",!1)||jt.get("dims"))&&et("bDims").click();et("legend").innerHTML=Object.values(yu).filter((n,t,e)=>e.findIndex(i=>i.c===n.c&&i.h===n.h)===t).map(n=>`<div><i style="background:#${n.c.toString(16).padStart(6,"0")}"></i>${n.name.replace("\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E","\u0420\u043E\u0437\u0435\u0442\u043A\u0438 \u043A\u0443\u0445\u043D\u0456").replace("\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430","\u0420\u043E\u0437\u0435\u0442\u043A\u0430")}<em>${n.note}</em></div>`).join("");et("bMore").addEventListener("click",()=>et("panel").classList.add("open"));et("close").addEventListener("click",()=>et("panel").classList.remove("open"));et("bWalls").classList.toggle("on",zi);et("bLabels").classList.toggle("on",kt.get("labels",!0));function HM(){let n=(window.CHANGELOG||[]).slice().sort((i,s)=>s.day-i.day);et("diary").innerHTML=n.map(i=>`<div class="entry"><span class="d">\u0414\u0415\u041D\u042C ${i.day} \xB7 ${i.date.split("-").reverse().join(".")}</span><b>${i.title}</b><p>${i.text}</p></div>`).join(""),n.length&&(et("dayline").textContent=`\u0414\u0435\u043D\u044C ${n[0].day} \xB7 \u0449\u043E\u0440\u0430\u043D\u043A\u0443 \u0449\u043E\u0441\u044C \u043D\u043E\u0432\u0435`);let t=Of?Of.version():"";t&&(et("foot").textContent=`\u0412\u0435\u0440\u0441\u0456\u044F ${t} \xB7 \u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0456\u044F Claude`);let e=Mr.reduce((i,s)=>i+s.area*(s.name==="\u0411\u0430\u043B\u043A\u043E\u043D"?.3:1),0);et("facts").innerHTML=Mr.map(i=>`<div class="row"><span>${i.name}</span><b>${i.area.toFixed(2).replace(".",",")} \u043C\xB2</b></div>`).join("")+`<div class="row sum"><span>\u0420\u0430\u0437\u043E\u043C (\u0431\u0430\u043B\u043A\u043E\u043D \xD7 0,3)</span><b>${e.toFixed(1).replace(".",",")} \u043C\xB2</b></div><div class="row"><span>\u0417\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u043C</span><b>${Rt.officialArea} \u043C\xB2</b></div>`}function Hp(){De.setSize(innerWidth,innerHeight,!1),se.aspect=innerWidth/innerHeight,ie==="doll"&&(le.dist=Math.max(le.dist,se.aspect<1?17:13)),yn()}addEventListener("resize",Hp);yl(ie);_n();cu();HM();Mi();jt.get("tapeon")&&Ta(!0);jt.get("painton")&&(jt.get("ptab")&&(we=jt.get("ptab")),wl(!0));xs==="closet"&&(document.querySelector(".title p").textContent="77,3 \u043C\xB2 \xB7 \u0434\u0432\u0456 \u043A\u0456\u043C\u043D\u0430\u0442\u0438 \xB7 \u0437 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u043E\u044E");jt.get("dist")&&(le.dist=+jt.get("dist"));var Qf=performance.now(),mu=0,us=16,gu=0;function VM(n){++mu<6||(us+=(Math.min(n,100)-us)*.08,!(++gu<45)&&(gu=0,Gi!=="high"&&(us>24&&xn>.6?(tu=xn*.97,xn=Math.max(.6,xn*.87),kt.set("movePR",xn),us=18):us>30&&Gi==="auto"&&!_s&&++Vp>=3?(kt.set("autoLite",!0),Iu("auto")):us<17.8&&xn<tu-.02&&(xn=Math.min(tu,xn*1.07),kt.set("movePR",xn)))))}var Vp=0;function Iu(n,t){Gi=n,t||(kt.set("q",n),n!=="auto"&&kt.set("autoLite",!1)),_s=n==="lite"||n==="auto"&&kt.get("autoLite",!1),n==="high"?xn=al:n==="lite"&&(xn=Math.min(xn,1)),Vp=0,us=16,gu=0,document.querySelectorAll("[data-q]").forEach(e=>e.classList.toggle("on",e.dataset.q===n)),et("qNote").textContent=n==="auto"?_s?"\u0410\u0432\u0442\u043E: \u043F\u043B\u0430\u043D\u0448\u0435\u0442\u0443 \u0431\u0443\u043B\u043E \u0432\u0430\u0436\u043A\u043E, \u0442\u043E\u0436 \u0443\u0432\u0456\u043C\u043A\u043D\u0435\u043D\u043E \u043B\u0435\u0433\u0448\u0438\u0439 \u043C\u0430\u043B\u044E\u043D\u043E\u043A.":"\u0410\u0432\u0442\u043E: \u043F\u043E\u043A\u0438 \u0440\u0443\u0445\u0430\u0454\u0448\u0441\u044F \u2014 \u043C\u0430\u043B\u044E\u043D\u043E\u043A \u0442\u0440\u043E\u0445\u0438 \u043F\u0440\u043E\u0441\u0442\u0456\u0448\u0438\u0439, \u0437\u0443\u043F\u0438\u043D\u0438\u0448\u0441\u044F \u2014 \u0441\u0442\u0430\u0454 \u0447\u0456\u0442\u043A\u0438\u043C. \u0421\u0430\u043C\u0435 \u043F\u0456\u0434\u043B\u0430\u0448\u0442\u043E\u0432\u0443\u0454\u0442\u044C\u0441\u044F \u043F\u0456\u0434 \u043F\u043B\u0430\u043D\u0448\u0435\u0442.":n==="lite"?"\u041B\u0435\u0433\u043A\u0430: \u0431\u0435\u0437 \u0432\u0456\u0434\u0431\u043B\u0438\u0441\u043A\u0456\u0432 \u0456 \u043C'\u044F\u043A\u043E\u0433\u043E \u0441\u0432\u0456\u0442\u043B\u0430 \u0437 \u0432\u0456\u043A\u043E\u043D \u2014 \u0434\u043B\u044F \u0441\u043B\u0430\u0431\u043A\u043E\u0433\u043E \u043F\u043B\u0430\u043D\u0448\u0435\u0442\u0430 \u0430\u0431\u043E \u0449\u043E\u0431 \u043C\u0435\u043D\u0448\u0435 \u0433\u0440\u0456\u0432\u0441\u044F.":"\u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0430: \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u0441\u043F\u0440\u043E\u0449\u0443\u0454\u0442\u044C\u0441\u044F \u043D\u0430\u0432\u0456\u0442\u044C \u0443 \u0440\u0443\u0441\u0456.",_n()}document.querySelectorAll("[data-q]").forEach(n=>n.addEventListener("click",()=>Iu(n.dataset.q)));var Gp=0;function Wp(n){requestAnimationFrame(Wp);let t=n-Qf,e=Math.min(.05,t/1e3);Qf=n;let i=ii.size>0||!!Dn;if(ie==="walk"){let r=0,a=0;if(Dn&&(r=Dn.x,a=Dn.y),(ei.has("w")||ei.has("ArrowUp"))&&(a=-1),(ei.has("s")||ei.has("ArrowDown"))&&(a=1),(ei.has("a")||ei.has("ArrowLeft"))&&(r=-1),(ei.has("d")||ei.has("ArrowRight"))&&(r=1),r||a){Ct.goal=null,rl(),i=!0;let o=1.6*e,l=Math.sin(Ct.yaw),c=Math.cos(Ct.yaw);qf((c*r-l*a)*o,(l*r+c*a)*o),Ct.bob+=e*9*Math.min(1,Math.hypot(r,a))}else if(Ct.goal){i=!0;let o=Ct.goal,l=o.x-Ct.x,c=o.z-Ct.z,h=Math.hypot(l,c),d=(Math.atan2(l,-c)-Ct.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(Ct.yaw+=d*Math.min(1,e*5),h<.15)Ct.goal=null,rl();else{let f=Math.min(h,1.4*e)*(Math.abs(d)>1.2?.3:1),g=Ct.x,x=Ct.z;qf(l/h*f,c/h*f),Ct.bob+=e*9,Math.hypot(Ct.x-g,Ct.z-x)<f*.2?++o.stuck>20&&(Ct.goal=null,rl()):o.stuck=0}}}else ie==="doll"&&!ii.size&&!qi&&!vi&&jt.get("still")==null&&GM(n)&&(le.yaw+=e*.04,i=!0);Oy(e)&&(i=!0,nl=!0),i&&(su=n);let s=n-su<200?xn:tp();if(Math.abs(s-ol)>.01&&(ol=s,De.setPixelRatio(s),ds=Math.max(ds,1)),!i&&ds<=0){mu=0;return}ds>0&&ds--,i?VM(t):mu=0,lM(),nl&&(De.shadowMap.needsUpdate=!0,nl=!1),De.render(Pe,se),Gp++,kM(),xM(!i),IM(),pM()}var Xp=0;ys.addEventListener("pointerdown",()=>Xp=performance.now());var GM=n=>n-Xp>8e3;Iu(Gi,!0);requestAnimationFrame(Wp);setInterval(()=>kt.set("yaw",le.yaw),5e3);window.__kv={estimate:zp,survey:Bp,setTape:Ta,setTapeKind:Np,tapes:()=>rn,areas:()=>an,areaTap:Up,setMode:yl,walker:Ct,orbit:le,solids:Re,P:Rt,openables:Xi,stats:()=>({calls:De.info.render.calls,tris:De.info.render.triangles,geos:De.info.memory.geometries,tex:De.info.memory.textures,progs:De.info.programs.length,frames:Gp,free:(n,t)=>!xr(n,t),pr:ol,movePR:xn,quality:Gi,lite:_s}),invalidate:yn,renderer:De,scene:Pe,sun:We};})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
