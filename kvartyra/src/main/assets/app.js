(()=>{var I1=Object.defineProperty;var D1=(n,e)=>{for(var t in e)I1(n,t,{get:e[t],enumerable:!0})};var L1=0,lg=1,F1=2;var Tx=1,l0=2,Os=3,hi=0,bn=1,yt=2,Vt=0,ds=1,Zo=2,cg=3,pu=4,c0=5,zi=100,N1=101,U1=102,B1=103,O1=104,ua=200,k1=201,z1=202,H1=203,Nd=204,Ud=205,Yu=206,V1=207,Zu=208,G1=209,W1=210,X1=211,q1=212,$1=213,Y1=214,Bd=0,Od=1,kd=2,Ko=3,zd=4,Hd=5,Vd=6,Gd=7,Ex=0,Z1=1,K1=2,ps=0,u0=1,h0=2,f0=3,d0=4,j1=5,Nl=6,Ul=7;var Ax=300,jo=301,Jo=302,Vs=303,Wd=304,Ku=306,qt=1e3,Ln=1001,Xd=1002,rt=1003,J1=1004;var Ic=1005;var Ht=1006,ed=1007;var qr=1008,Rx=1008,ii=1009,Bl=1010,ju=1011,$r=1012,Jr=1013,mi=1014,wt=1015,$t=1016,p0=1017,m0=1018,lr=1020,Cx=35902,Px=1021,Ix=1022,nt=1023,Dx=1024,Lx=1025,qo=1026,cr=1027,_s=1028,Ol=1029,ha=1030,Qr=1031;var eo=1033,cu=33776,uu=33777,hu=33778,fu=33779,qd=35840,$d=35841,Yd=35842,Zd=35843,Kd=36196,jd=37492,Jd=37496,Qd=37808,ep=37809,tp=37810,np=37811,ip=37812,sp=37813,rp=37814,op=37815,ap=37816,lp=37817,cp=37818,up=37819,hp=37820,fp=37821,du=36492,dp=36494,pp=36495,Fx=36283,mp=36284,gp=36285,xp=36286;var mu=2300,vp=2301,td=2302,ug=2400,hg=2401,fg=2402;var Q1=3200,eb=3201;var g0=0,tb=1,fs="",_n="srgb",fa="srgb-linear",Ju="linear",zt="srgb";var To=7680;var dg=519,nb=512,ib=513,sb=514,Nx=515,rb=516,ob=517,ab=518,lb=519,yp=35044;var pg="300 es",zs=2e3,gu=2001,ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mg=1234567,vl=Math.PI/180,Qo=180/Math.PI;function ms(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[t&63|128]+ei[t>>8&255]+"-"+ei[t>>16&255]+ei[t>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function An(n,e,t){return Math.max(e,Math.min(t,n))}function x0(n,e){return(n%e+e)%e}function cb(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ub(n,e,t){return n!==e?(t-n)/(e-n):0}function yl(n,e,t){return(1-t)*n+t*e}function hb(n,e,t,i){return yl(n,e,1-Math.exp(-t*i))}function fb(n,e=1){return e-Math.abs(x0(n,e*2)-e)}function db(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function pb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function mb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gb(n,e){return n+Math.random()*(e-n)}function xb(n){return n*(.5-Math.random())}function vb(n){n!==void 0&&(mg=n);let e=mg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yb(n){return n*vl}function _b(n){return n*Qo}function bb(n){return(n&n-1)===0&&n!==0}function Mb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function wb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sb(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),f=r((e-i)/2),h=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function is(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var vi={DEG2RAD:vl,RAD2DEG:Qo,generateUUID:ms,clamp:An,euclideanModulo:x0,mapLinear:cb,inverseLerp:ub,lerp:yl,damp:hb,pingpong:fb,smoothstep:db,smootherstep:pb,randInt:mb,randFloat:gb,randFloatSpread:xb,seededRandom:vb,degToRad:yb,radToDeg:_b,isPowerOfTwo:bb,ceilPowerOfTwo:Mb,floorPowerOfTwo:wb,setQuaternionFromProperEuler:Sb,normalize:Xt,denormalize:is},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(An(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],g=i[8],x=s[0],p=s[3],m=s[6],_=s[1],v=s[4],y=s[7],w=s[2],S=s[5],T=s[8];return r[0]=o*x+a*_+l*w,r[3]=o*p+a*v+l*S,r[6]=o*m+a*y+l*T,r[1]=c*x+u*_+f*w,r[4]=c*p+u*v+f*S,r[7]=c*m+u*y+f*T,r[2]=h*x+d*_+g*w,r[5]=h*p+d*v+g*S,r[8]=h*m+d*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,g=t*f+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nd.makeScale(e,t)),this}rotate(e){return this.premultiply(nd.makeRotation(-e)),this}translate(e,t){return this.premultiply(nd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nd=new ht;function Ux(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tb(){let n=xu("canvas");return n.style.display="block",n}var gg={};function gl(n){n in gg||(gg[n]=!0,console.warn(n))}function Eb(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Ab(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Rb(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Pt={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===zt&&(n.r=Hs(n.r),n.g=Hs(n.g),n.b=Hs(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===zt&&(n.r=$o(n.r),n.g=$o(n.g),n.b=$o(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===fs?Ju:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $o(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xg=[.64,.33,.3,.6,.15,.06],vg=[.2126,.7152,.0722],yg=[.3127,.329],_g=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bg=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pt.define({[fa]:{primaries:xg,whitePoint:yg,transfer:Ju,toXYZ:_g,fromXYZ:bg,luminanceCoefficients:vg,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:xg,whitePoint:yg,transfer:zt,toXYZ:_g,fromXYZ:bg,luminanceCoefficients:vg,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}});var Eo,_p=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Eo===void 0&&(Eo=xu("canvas")),Eo.width=e.width,Eo.height=e.height;let i=Eo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Eo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xu("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hs(t[i]/255)*255):t[i]=Hs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cb=0,ea=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cb++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(id(s[o].image)):r.push(id(s[o]))}else r=id(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function id(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_p.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pb=0,gi=class n extends ur{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ln,s=Ln,r=Ht,o=qr,a=nt,l=ii,c=n.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=ms(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ax)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qt:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case Xd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qt:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case Xd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=Ax;gi.DEFAULT_ANISOTROPY=1;var mt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(d+1)/2,w=(m+1)/2,S=(u+h)/4,T=(f+x)/4,A=(g+p)/4;return v>y&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=T/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=A/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=A/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(f-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bp=class extends ur{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new gi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ea(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends bp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},gs=class extends gi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rt,this.minFilter=rt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},vu=class extends Jt{constructor(e=1,t=1,i=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new gs(null,e,t,i),this.texture.isRenderTargetTexture=!0}},Mp=class extends gi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rt,this.minFilter=rt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==h||c!==d||u!==g){let p=1-a,m=l*h+c*d+u*g+f*x,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let w=Math.sqrt(v),S=Math.atan2(w,m*_);p=Math.sin(p*S)/w,a=Math.sin(a*S)/w}let y=a*_;if(l=l*p+h*y,c=c*p+d*y,u=u*p+g*y,f=f*p+x*y,p===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=w,c*=w,u*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-a*d,e[t+2]=c*g+u*d+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(An(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sd.copy(this).projectOnVector(e),this.sub(sd)}reflect(e){return this.sub(sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(An(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sd=new I,Mg=new Di,pn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(es.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(es.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=es.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,es):es.fromBufferAttribute(r,o),es.applyMatrix4(e.matrixWorld),this.expandByPoint(es);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dc.copy(i.boundingBox)),Dc.applyMatrix4(e.matrixWorld),this.union(Dc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,es),es.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rl),Lc.subVectors(this.max,rl),Ao.subVectors(e.a,rl),Ro.subVectors(e.b,rl),Co.subVectors(e.c,rl),tr.subVectors(Ro,Ao),nr.subVectors(Co,Ro),Or.subVectors(Ao,Co);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-Or.z,Or.y,tr.z,0,-tr.x,nr.z,0,-nr.x,Or.z,0,-Or.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-Or.y,Or.x,0];return!rd(t,Ao,Ro,Co,Lc)||(t=[1,0,0,0,1,0,0,0,1],!rd(t,Ao,Ro,Co,Lc))?!1:(Fc.crossVectors(tr,nr),t=[Fc.x,Fc.y,Fc.z],rd(t,Ao,Ro,Co,Lc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,es).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(es).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ls=[new I,new I,new I,new I,new I,new I,new I,new I],es=new I,Dc=new pn,Ao=new I,Ro=new I,Co=new I,tr=new I,nr=new I,Or=new I,rl=new I,Lc=new I,Fc=new I,kr=new I;function rd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){kr.fromArray(n,r);let a=s.x*Math.abs(kr.x)+s.y*Math.abs(kr.y)+s.z*Math.abs(kr.z),l=e.dot(kr),c=t.dot(kr),u=i.dot(kr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ib=new pn,ol=new I,od=new I,xs=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ib.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ol.subVectors(e,this.center);let t=ol.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ol,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(od.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ol.copy(e.center).add(od)),this.expandByPoint(ol.copy(e.center).sub(od))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fs=new I,ad=new I,Nc=new I,ir=new I,ld=new I,Uc=new I,cd=new I,wl=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fs.copy(this.origin).addScaledVector(this.direction,t),Fs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ad.copy(e).add(t).multiplyScalar(.5),Nc.copy(t).sub(e).normalize(),ir.copy(this.origin).sub(ad);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Nc),a=ir.dot(this.direction),l=-ir.dot(Nc),c=ir.lengthSq(),u=Math.abs(1-o*o),f,h,d,g;if(u>0)if(f=o*l-a,h=o*a-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ad).addScaledVector(Nc,h),d}intersectSphere(e,t){Fs.subVectors(e.center,this.origin);let i=Fs.dot(this.direction),s=Fs.dot(Fs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fs)!==null}intersectTriangle(e,t,i,s,r){ld.subVectors(t,e),Uc.subVectors(i,e),cd.crossVectors(ld,Uc);let o=this.direction.dot(cd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ir.subVectors(this.origin,e);let l=a*this.direction.dot(Uc.crossVectors(ir,Uc));if(l<0)return null;let c=a*this.direction.dot(ld.cross(ir));if(c<0||l+c>o)return null;let u=-a*ir.dot(cd);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(e,t,i,s,r,o,a,l,c,u,f,h,d,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,f,h,d,g,x,p)}set(e,t,i,s,r,o,a,l,c,u,f,h,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Po.setFromMatrixColumn(e,0).length(),r=1/Po.setFromMatrixColumn(e,1).length(),o=1/Po.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,g=c*u,x=c*f;t[0]=h+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,g=c*u,x=c*f;t[0]=h-x*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-h*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Db,e,Lb)}lookAt(e,t,i){let s=this.elements;return Pi.subVectors(e,t),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),sr.crossVectors(i,Pi),sr.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),sr.crossVectors(i,Pi)),sr.normalize(),Bc.crossVectors(Pi,sr),s[0]=sr.x,s[4]=Bc.x,s[8]=Pi.x,s[1]=sr.y,s[5]=Bc.y,s[9]=Pi.y,s[2]=sr.z,s[6]=Bc.z,s[10]=Pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],_=i[3],v=i[7],y=i[11],w=i[15],S=s[0],T=s[4],A=s[8],b=s[12],M=s[1],R=s[5],C=s[9],U=s[13],O=s[2],Y=s[6],k=s[10],W=s[14],z=s[3],X=s[7],ne=s[11],de=s[15];return r[0]=o*S+a*M+l*O+c*z,r[4]=o*T+a*R+l*Y+c*X,r[8]=o*A+a*C+l*k+c*ne,r[12]=o*b+a*U+l*W+c*de,r[1]=u*S+f*M+h*O+d*z,r[5]=u*T+f*R+h*Y+d*X,r[9]=u*A+f*C+h*k+d*ne,r[13]=u*b+f*U+h*W+d*de,r[2]=g*S+x*M+p*O+m*z,r[6]=g*T+x*R+p*Y+m*X,r[10]=g*A+x*C+p*k+m*ne,r[14]=g*b+x*U+p*W+m*de,r[3]=_*S+v*M+y*O+w*z,r[7]=_*T+v*R+y*Y+w*X,r[11]=_*A+v*C+y*k+w*ne,r[15]=_*b+v*U+y*W+w*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*l*f-s*c*f-r*a*h+i*c*h+s*a*d-i*l*d)+x*(+t*l*d-t*c*h+r*o*h-s*o*d+s*c*u-r*l*u)+p*(+t*c*f-t*a*d-r*o*f+i*o*d+r*a*u-i*c*u)+m*(-s*a*u-t*l*f+t*a*h+s*o*f-i*o*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],_=f*p*c-x*h*c+x*l*d-a*p*d-f*l*m+a*h*m,v=g*h*c-u*p*c-g*l*d+o*p*d+u*l*m-o*h*m,y=u*x*c-g*f*c+g*a*d-o*x*d-u*a*m+o*f*m,w=g*f*l-u*x*l-g*a*h+o*x*h+u*a*p-o*f*p,S=t*_+i*v+s*y+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=_*T,e[1]=(x*h*r-f*p*r-x*s*d+i*p*d+f*s*m-i*h*m)*T,e[2]=(a*p*r-x*l*r+x*s*c-i*p*c-a*s*m+i*l*m)*T,e[3]=(f*l*r-a*h*r-f*s*c+i*h*c+a*s*d-i*l*d)*T,e[4]=v*T,e[5]=(u*p*r-g*h*r+g*s*d-t*p*d-u*s*m+t*h*m)*T,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*T,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*d+t*l*d)*T,e[8]=y*T,e[9]=(g*f*r-u*x*r-g*i*d+t*x*d+u*i*m-t*f*m)*T,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*m+t*a*m)*T,e[11]=(u*a*r-o*f*r-u*i*c+t*f*c+o*i*d-t*a*d)*T,e[12]=w*T,e[13]=(u*x*s-g*f*s+g*i*h-t*x*h-u*i*p+t*f*p)*T,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*p-t*a*p)*T,e[15]=(o*f*s-u*a*s+u*i*l-t*f*l-o*i*h+t*a*h)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,g=r*f,x=o*u,p=o*f,m=a*f,_=l*c,v=l*u,y=l*f,w=i.x,S=i.y,T=i.z;return s[0]=(1-(x+m))*w,s[1]=(d+y)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(h+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+v)*T,s[9]=(p-_)*T,s[10]=(1-(h+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Po.set(s[0],s[1],s[2]).length(),o=Po.set(s[4],s[5],s[6]).length(),a=Po.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ts.copy(this);let c=1/r,u=1/o,f=1/a;return ts.elements[0]*=c,ts.elements[1]*=c,ts.elements[2]*=c,ts.elements[4]*=u,ts.elements[5]*=u,ts.elements[6]*=u,ts.elements[8]*=f,ts.elements[9]*=f,ts.elements[10]*=f,t.setFromRotationMatrix(ts),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=zs){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),h=(i+s)/(i-s),d,g;if(a===zs)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===gu)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=zs){let l=this.elements,c=1/(t-e),u=1/(i-s),f=1/(o-r),h=(t+e)*c,d=(i+s)*u,g,x;if(a===zs)g=(o+r)*f,x=-2*f;else if(a===gu)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Po=new I,ts=new Ue,Db=new I(0,0,0),Lb=new I(1,1,1),sr=new I,Bc=new I,Pi=new I,wg=new Ue,Sg=new Di,vs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(An(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-An(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(An(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-An(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(An(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-An(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sg.setFromEuler(this),this.setFromQuaternion(Sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vs.DEFAULT_ORDER="XYZ";var Sl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fb=0,Tg=new I,Io=new Di,Ns=new Ue,Oc=new I,al=new I,Nb=new I,Ub=new Di,Eg=new I(1,0,0),Ag=new I(0,1,0),Rg=new I(0,0,1),Cg={type:"added"},Bb={type:"removed"},Do={type:"childadded",child:null},ud={type:"childremoved",child:null},On=class n extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new vs,i=new Di,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ht}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.multiply(Io),this}rotateOnWorldAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.premultiply(Io),this}rotateX(e){return this.rotateOnAxis(Eg,e)}rotateY(e){return this.rotateOnAxis(Ag,e)}rotateZ(e){return this.rotateOnAxis(Rg,e)}translateOnAxis(e,t){return Tg.copy(e).applyQuaternion(this.quaternion),this.position.add(Tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eg,e)}translateY(e){return this.translateOnAxis(Ag,e)}translateZ(e){return this.translateOnAxis(Rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ns.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oc.copy(e):Oc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ns.lookAt(al,Oc,this.up):Ns.lookAt(Oc,al,this.up),this.quaternion.setFromRotationMatrix(Ns),s&&(Ns.extractRotation(s.matrixWorld),Io.setFromRotationMatrix(Ns),this.quaternion.premultiply(Io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cg),Do.child=e,this.dispatchEvent(Do),Do.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bb),ud.child=e,this.dispatchEvent(ud),ud.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cg),Do.child=e,this.dispatchEvent(Do),Do.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(al,e,Nb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(al,Ub,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};On.DEFAULT_UP=new I(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ns=new I,Us=new I,hd=new I,Bs=new I,Lo=new I,Fo=new I,Pg=new I,fd=new I,dd=new I,pd=new I,md=new mt,gd=new mt,xd=new mt,ui=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ns.subVectors(e,t),s.cross(ns);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ns.subVectors(s,t),Us.subVectors(i,t),hd.subVectors(e,t);let o=ns.dot(ns),a=ns.dot(Us),l=ns.dot(hd),c=Us.dot(Us),u=Us.dot(hd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bs.x),l.addScaledVector(o,Bs.y),l.addScaledVector(a,Bs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return md.setScalar(0),gd.setScalar(0),xd.setScalar(0),md.fromBufferAttribute(e,t),gd.fromBufferAttribute(e,i),xd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(md,r.x),o.addScaledVector(gd,r.y),o.addScaledVector(xd,r.z),o}static isFrontFacing(e,t,i,s){return ns.subVectors(i,t),Us.subVectors(e,t),ns.cross(Us).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ns.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),ns.cross(Us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Lo.subVectors(s,i),Fo.subVectors(r,i),fd.subVectors(e,i);let l=Lo.dot(fd),c=Fo.dot(fd);if(l<=0&&c<=0)return t.copy(i);dd.subVectors(e,s);let u=Lo.dot(dd),f=Fo.dot(dd);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Lo,o);pd.subVectors(e,r);let d=Lo.dot(pd),g=Fo.dot(pd);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Fo,a);let p=u*g-d*f;if(p<=0&&f-u>=0&&d-g>=0)return Pg.subVectors(r,s),a=(f-u)/(f-u+(d-g)),t.copy(s).addScaledVector(Pg,a);let m=1/(p+x+h);return o=x*m,a=h*m,t.copy(i).addScaledVector(Lo,o).addScaledVector(Fo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},kc={h:0,s:0,l:0};function vd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Pt.workingColorSpace){if(e=x0(e,1),t=An(t,0,1),i=An(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=vd(o,r,e+1/3),this.g=vd(o,r,e),this.b=vd(o,r,e-1/3)}return Pt.toWorkingColorSpace(this,s),this}setStyle(e,t=_n){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let i=Bx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=$o(e.r),this.g=$o(e.g),this.b=$o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return Pt.fromWorkingColorSpace(ti.copy(this),e),Math.round(An(ti.r*255,0,255))*65536+Math.round(An(ti.g*255,0,255))*256+Math.round(An(ti.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(ti.copy(this),t);let i=ti.r,s=ti.g,r=ti.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(ti.copy(this),t),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=_n){Pt.fromWorkingColorSpace(ti.copy(this),e);let t=ti.r,i=ti.g,s=ti.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(kc);let i=yl(rr.h,kc.h,t),s=yl(rr.s,kc.s,t),r=yl(rr.l,kc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Pe;Pe.NAMES=Bx;var Ob=0,ys=class extends ur{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ob++}),this.uuid=ms(),this.name="",this.blending=ds,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nd,this.blendDst=Ud,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nd&&(i.blendSrc=this.blendSrc),this.blendDst!==Ud&&(i.blendDst=this.blendDst),this.blendEquation!==zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ko&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(i.stencilFail=this.stencilFail),this.stencilZFail!==To&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},sn=class extends ys{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=Ex,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ks=kb();function kb(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function zb(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=An(n,-65504,65504),ks.floatView[0]=n;let e=ks.uint32View[0],t=e>>23&511;return ks.baseTable[t]+((e&8388607)>>ks.shiftTable[t])}function Hb(n){let e=n>>10;return ks.uint32View[0]=ks.mantissaTable[ks.offsetTable[e]+(n&1023)]+ks.exponentTable[e],ks.floatView[0]}var yi={toHalfFloat:zb,fromHalfFloat:Hb},Dn=new I,zc=new oe,At=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yp,this.updateRanges=[],this.gpuType=wt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zc.fromBufferAttribute(this,t),zc.applyMatrix3(e),this.setXY(t,zc.x,zc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix3(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=is(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=is(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=is(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=is(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yp&&(e.usage=this.usage),e}};var yu=class extends At{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var _u=class extends At{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends At{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vb=0,ki=new Ue,yd=new On,No=new I,Ii=new pn,ll=new pn,$n=new I,St=class n extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ux(e)?_u:yu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,t,i){return ki.makeTranslation(e,t,i),this.applyMatrix4(ki),this}scale(e,t,i){return ki.makeScale(e,t,i),this.applyMatrix4(ki),this}lookAt(e){return yd.lookAt(e),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?($n.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint($n),$n.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint($n)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ll.setFromBufferAttribute(a),this.morphTargetsRelative?($n.addVectors(Ii.min,ll.min),Ii.expandByPoint($n),$n.addVectors(Ii.max,ll.max),Ii.expandByPoint($n)):(Ii.expandByPoint(ll.min),Ii.expandByPoint(ll.max))}Ii.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)$n.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($n));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$n.fromBufferAttribute(a,c),l&&(No.fromBufferAttribute(e,c),$n.add(No)),s=Math.max(s,i.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new I,l[A]=new I;let c=new I,u=new I,f=new I,h=new oe,d=new oe,g=new oe,x=new I,p=new I;function m(A,b,M){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),h.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(c),f.sub(c),d.sub(h),g.sub(h);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),p.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[A].add(x),a[b].add(x),a[M].add(x),l[A].add(p),l[b].add(p),l[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,b=_.length;A<b;++A){let M=_[A],R=M.start,C=M.count;for(let U=R,O=R+C;U<O;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new I,y=new I,w=new I,S=new I;function T(A){w.fromBufferAttribute(s,A),S.copy(w);let b=a[A];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(S,b);let R=y.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,R)}for(let A=0,b=_.length;A<b;++A){let M=_[A],R=M.start,C=M.count;for(let U=R,O=R+C;U<O;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,f=new I;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)h[g++]=c[d++]}return new At(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ig=new Ue,zr=new wl,Hc=new xs,Dg=new I,Vc=new I,Gc=new I,Wc=new I,_d=new I,Xc=new I,Lg=new I,qc=new I,_e=class extends On{constructor(e=new St,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(_d.fromBufferAttribute(f,e),o?Xc.addScaledVector(_d,u):Xc.addScaledVector(_d.sub(t),u))}t.add(Xc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(r),zr.copy(e.ray).recast(e.near),!(Hc.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Hc,Dg)===null||zr.origin.distanceToSquared(Dg)>(e.far-e.near)**2))&&(Ig.copy(r).invert(),zr.copy(e.ray).applyMatrix4(Ig),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){let S=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);s=$c(this,m,e,i,c,u,f,S,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=a.getX(p),v=a.getX(p+1),y=a.getX(p+2);s=$c(this,o,e,i,c,u,f,_,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){let S=y,T=y+1,A=y+2;s=$c(this,m,e,i,c,u,f,S,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,v=p+1,y=p+2;s=$c(this,o,e,i,c,u,f,_,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Gb(n,e,t,i,s,r,o,a){let l;if(e.side===bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===hi,a),l===null)return null;qc.copy(a),qc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(qc);return c<t.near||c>t.far?null:{distance:c,point:qc.clone(),object:n}}function $c(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Vc),n.getVertexPosition(l,Gc),n.getVertexPosition(c,Wc);let u=Gb(n,e,t,i,Vc,Gc,Wc,Lg);if(u){let f=new I;ui.getBarycoord(Lg,Vc,Gc,Wc,f),s&&(u.uv=ui.getInterpolatedAttribute(s,a,l,c,f,new oe)),r&&(u.uv1=ui.getInterpolatedAttribute(r,a,l,c,f,new oe)),o&&(u.normal=ui.getInterpolatedAttribute(o,a,l,c,f,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new I,materialIndex:0};ui.getNormal(Vc,Gc,Wc,h.normal),u.face=h,u.barycoord=f}return u}var mn=class n extends St{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(f,2));function g(x,p,m,_,v,y,w,S,T,A,b){let M=y/T,R=w/A,C=y/2,U=w/2,O=S/2,Y=T+1,k=A+1,W=0,z=0,X=new I;for(let ne=0;ne<k;ne++){let de=ne*R-U;for(let Ie=0;Ie<Y;Ie++){let We=Ie*M-C;X[x]=We*_,X[p]=de*v,X[m]=O,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[m]=S>0?1:-1,u.push(X.x,X.y,X.z),f.push(Ie/T),f.push(1-ne/A),W+=1}}for(let ne=0;ne<A;ne++)for(let de=0;de<T;de++){let Ie=h+de+Y*ne,We=h+de+Y*(ne+1),te=h+(de+1)+Y*(ne+1),fe=h+(de+1)+Y*ne;l.push(Ie,We,fe),l.push(We,te,fe),z+=6}a.addGroup(d,z,b),d+=z,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ta(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ci(n){let e={};for(let t=0;t<n.length;t++){let i=ta(n[t]);for(let s in i)e[s]=i[s]}return e}function Wb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ox(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var rs={clone:ta,merge:ci},Xb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends ys{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xb,this.fragmentShader=qb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=Wb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},bu=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=zs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},or=new I,Fg=new oe,Ng=new oe,Rn=class extends bu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,Fg,Ng),t.subVectors(Ng,Fg)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uo=-90,Bo=1,wp=class extends On{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Uo,Bo,e,t);s.layers=this.layers,this.add(s);let r=new Rn(Uo,Bo,e,t);r.layers=this.layers,this.add(r);let o=new Rn(Uo,Bo,e,t);o.layers=this.layers,this.add(o);let a=new Rn(Uo,Bo,e,t);a.layers=this.layers,this.add(a);let l=new Rn(Uo,Bo,e,t);l.layers=this.layers,this.add(l);let c=new Rn(Uo,Bo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gu)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Mu=class extends gi{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:jo,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sp=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Mu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ht}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:ta(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Vt});r.uniforms.tEquirect.value=t;let o=new _e(s,r),a=t.minFilter;return t.minFilter===qr&&(t.minFilter=Ht),new wp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},bd=new I,$b=new I,Yb=new ht,ni=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=bd.subVectors(i,t).cross($b.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(bd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Yb.getNormalMatrix(e),s=this.coplanarPoint(bd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hr=new xs,Yc=new I,Tl=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zs){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],_=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,h-c,p-d,y-m).normalize(),i[1].setComponents(l+r,h+c,p+d,y+m).normalize(),i[2].setComponents(l+o,h+u,p+g,y+_).normalize(),i[3].setComponents(l-o,h-u,p-g,y-_).normalize(),i[4].setComponents(l-a,h-f,p-x,y-v).normalize(),t===zs)i[5].setComponents(l+a,h+f,p+x,y+v).normalize();else if(t===gu)i[5].setComponents(a,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Yc.x=s.normal.x>0?e.max.x:e.min.x,Yc.y=s.normal.y>0?e.max.y:e.min.y,Yc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kx(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zb(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var kn=class n extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let _=m*h-o;for(let v=0;v<c;v++){let y=v*f-r;g.push(y,-_,0),x.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let v=_+c*m,y=_+c*(m+1),w=_+1+c*(m+1),S=_+1+c*m;d.push(v,y,S),d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Kb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jb=`#ifdef USE_ALPHAHASH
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
#endif`,Jb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nM=`#ifdef USE_AOMAP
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
#endif`,iM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sM=`#ifdef USE_BATCHING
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
#endif`,rM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cM=`#ifdef USE_IRIDESCENCE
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
#endif`,uM=`#ifdef USE_BUMPMAP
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
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yM=`#define PI 3.141592653589793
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
} // validated`,_M=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bM=`vec3 transformedNormal = objectNormal;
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
#endif`,MM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,TM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,EM="gl_FragColor = linearToOutputTexel( gl_FragColor );",AM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RM=`#ifdef USE_ENVMAP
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
#endif`,CM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,PM=`#ifdef USE_ENVMAP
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
#endif`,IM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DM=`#ifdef USE_ENVMAP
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
#endif`,LM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BM=`#ifdef USE_GRADIENTMAP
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
}`,OM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,HM=`uniform bool receiveShadow;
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
#endif`,VM=`#ifdef USE_ENVMAP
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
#endif`,GM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,WM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,XM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$M=`PhysicalMaterial material;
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
#endif`,YM=`struct PhysicalMaterial {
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
}`,ZM=`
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
#endif`,KM=`#if defined( RE_IndirectDiffuse )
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
#endif`,jM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ew=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tw=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rw=`#if defined( USE_POINTS_UV )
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
#endif`,ow=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hw=`#ifdef USE_MORPHTARGETS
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
#endif`,fw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vw=`#ifdef USE_NORMALMAP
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
#endif`,yw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_w=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ww=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ew=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Aw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fw=`float getShadowMask() {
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
}`,Nw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uw=`#ifdef USE_SKINNING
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
#endif`,Bw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ow=`#ifdef USE_SKINNING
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
#endif`,kw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gw=`#ifdef USE_TRANSMISSION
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
#endif`,Ww=`#ifdef USE_TRANSMISSION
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
#endif`,Xw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$w=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kw=`uniform sampler2D t2D;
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
}`,jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t2=`#include <common>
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
}`,n2=`#if DEPTH_PACKING == 3200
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
}`,i2=`#define DISTANCE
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
}`,s2=`#define DISTANCE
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`uniform float scale;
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
}`,l2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,u2=`uniform vec3 diffuse;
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
}`,h2=`#define LAMBERT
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
}`,f2=`#define LAMBERT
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
}`,d2=`#define MATCAP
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
}`,p2=`#define MATCAP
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
}`,m2=`#define NORMAL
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
}`,g2=`#define NORMAL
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
}`,x2=`#define PHONG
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
}`,v2=`#define PHONG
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
}`,y2=`#define STANDARD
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
}`,_2=`#define STANDARD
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
}`,b2=`#define TOON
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
}`,M2=`#define TOON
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
}`,w2=`uniform float size;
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
}`,S2=`uniform vec3 diffuse;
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
}`,T2=`#include <common>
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
}`,E2=`uniform vec3 color;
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
}`,A2=`uniform float rotation;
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
}`,R2=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Kb,alphahash_pars_fragment:jb,alphamap_fragment:Jb,alphamap_pars_fragment:Qb,alphatest_fragment:eM,alphatest_pars_fragment:tM,aomap_fragment:nM,aomap_pars_fragment:iM,batching_pars_vertex:sM,batching_vertex:rM,begin_vertex:oM,beginnormal_vertex:aM,bsdfs:lM,iridescence_fragment:cM,bumpmap_pars_fragment:uM,clipping_planes_fragment:hM,clipping_planes_pars_fragment:fM,clipping_planes_pars_vertex:dM,clipping_planes_vertex:pM,color_fragment:mM,color_pars_fragment:gM,color_pars_vertex:xM,color_vertex:vM,common:yM,cube_uv_reflection_fragment:_M,defaultnormal_vertex:bM,displacementmap_pars_vertex:MM,displacementmap_vertex:wM,emissivemap_fragment:SM,emissivemap_pars_fragment:TM,colorspace_fragment:EM,colorspace_pars_fragment:AM,envmap_fragment:RM,envmap_common_pars_fragment:CM,envmap_pars_fragment:PM,envmap_pars_vertex:IM,envmap_physical_pars_fragment:VM,envmap_vertex:DM,fog_vertex:LM,fog_pars_vertex:FM,fog_fragment:NM,fog_pars_fragment:UM,gradientmap_pars_fragment:BM,lightmap_pars_fragment:OM,lights_lambert_fragment:kM,lights_lambert_pars_fragment:zM,lights_pars_begin:HM,lights_toon_fragment:GM,lights_toon_pars_fragment:WM,lights_phong_fragment:XM,lights_phong_pars_fragment:qM,lights_physical_fragment:$M,lights_physical_pars_fragment:YM,lights_fragment_begin:ZM,lights_fragment_maps:KM,lights_fragment_end:jM,logdepthbuf_fragment:JM,logdepthbuf_pars_fragment:QM,logdepthbuf_pars_vertex:ew,logdepthbuf_vertex:tw,map_fragment:nw,map_pars_fragment:iw,map_particle_fragment:sw,map_particle_pars_fragment:rw,metalnessmap_fragment:ow,metalnessmap_pars_fragment:aw,morphinstance_vertex:lw,morphcolor_vertex:cw,morphnormal_vertex:uw,morphtarget_pars_vertex:hw,morphtarget_vertex:fw,normal_fragment_begin:dw,normal_fragment_maps:pw,normal_pars_fragment:mw,normal_pars_vertex:gw,normal_vertex:xw,normalmap_pars_fragment:vw,clearcoat_normal_fragment_begin:yw,clearcoat_normal_fragment_maps:_w,clearcoat_pars_fragment:bw,iridescence_pars_fragment:Mw,opaque_fragment:ww,packing:Sw,premultiplied_alpha_fragment:Tw,project_vertex:Ew,dithering_fragment:Aw,dithering_pars_fragment:Rw,roughnessmap_fragment:Cw,roughnessmap_pars_fragment:Pw,shadowmap_pars_fragment:Iw,shadowmap_pars_vertex:Dw,shadowmap_vertex:Lw,shadowmask_pars_fragment:Fw,skinbase_vertex:Nw,skinning_pars_vertex:Uw,skinning_vertex:Bw,skinnormal_vertex:Ow,specularmap_fragment:kw,specularmap_pars_fragment:zw,tonemapping_fragment:Hw,tonemapping_pars_fragment:Vw,transmission_fragment:Gw,transmission_pars_fragment:Ww,uv_pars_fragment:Xw,uv_pars_vertex:qw,uv_vertex:$w,worldpos_vertex:Yw,background_vert:Zw,background_frag:Kw,backgroundCube_vert:jw,backgroundCube_frag:Jw,cube_vert:Qw,cube_frag:e2,depth_vert:t2,depth_frag:n2,distanceRGBA_vert:i2,distanceRGBA_frag:s2,equirect_vert:r2,equirect_frag:o2,linedashed_vert:a2,linedashed_frag:l2,meshbasic_vert:c2,meshbasic_frag:u2,meshlambert_vert:h2,meshlambert_frag:f2,meshmatcap_vert:d2,meshmatcap_frag:p2,meshnormal_vert:m2,meshnormal_frag:g2,meshphong_vert:x2,meshphong_frag:v2,meshphysical_vert:y2,meshphysical_frag:_2,meshtoon_vert:b2,meshtoon_frag:M2,points_vert:w2,points_frag:S2,shadow_vert:T2,shadow_frag:E2,sprite_vert:A2,sprite_frag:R2},Fe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},hs={basic:{uniforms:ci([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:ci([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:ci([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:ci([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:ci([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:ci([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:ci([Fe.points,Fe.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:ci([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:ci([Fe.common,Fe.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:ci([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:ci([Fe.sprite,Fe.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:ci([Fe.common,Fe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:ci([Fe.lights,Fe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};hs.physical={uniforms:ci([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Zc={r:0,b:0,g:0},Vr=new vs,C2=new Ue;function P2(n,e,t,i,s,r,o){let a=new Pe(0),l=r===!0?0:1,c,u,f=null,h=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,y=g(_);y===null?m(a,l):y&&y.isColor&&(m(y,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===Ku)?(u===void 0&&(u=new _e(new mn(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:ta(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Vr.copy(v.backgroundRotation),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(C2.makeRotationFromEuler(Vr)),u.material.toneMapped=Pt.getTransfer(y.colorSpace)!==zt,(f!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new _e(new kn(2,2),new Lt({name:"BackgroundMaterial",uniforms:ta(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(y.colorSpace)!==zt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,v){_.getRGB(Zc,Ox(n)),i.buffers.color.setClear(Zc.r,Zc.g,Zc.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:p}}function I2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(M,R,C,U,O){let Y=!1,k=f(U,C,R);r!==k&&(r=k,c(r.object)),Y=d(M,U,C,O),Y&&g(M,U,C,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(M,R,C,U),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,R,C){let U=C.wireframe===!0,O=i[M.id];O===void 0&&(O={},i[M.id]=O);let Y=O[R.id];Y===void 0&&(Y={},O[R.id]=Y);let k=Y[U];return k===void 0&&(k=h(l()),Y[U]=k),k}function h(M){let R=[],C=[],U=[];for(let O=0;O<t;O++)R[O]=0,C[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,R,C,U){let O=r.attributes,Y=R.attributes,k=0,W=C.getAttributes();for(let z in W)if(W[z].location>=0){let ne=O[z],de=Y[z];if(de===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),ne===void 0||ne.attribute!==de||de&&ne.data!==de.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function g(M,R,C,U){let O={},Y=R.attributes,k=0,W=C.getAttributes();for(let z in W)if(W[z].location>=0){let ne=Y[z];ne===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor));let de={};de.attribute=ne,ne&&ne.data&&(de.data=ne.data),O[z]=de,k++}r.attributes=O,r.attributesNum=k,r.index=U}function x(){let M=r.newAttributes;for(let R=0,C=M.length;R<C;R++)M[R]=0}function p(M){m(M,0)}function m(M,R){let C=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;C[M]=1,U[M]===0&&(n.enableVertexAttribArray(M),U[M]=1),O[M]!==R&&(n.vertexAttribDivisor(M,R),O[M]=R)}function _(){let M=r.newAttributes,R=r.enabledAttributes;for(let C=0,U=R.length;C<U;C++)R[C]!==M[C]&&(n.disableVertexAttribArray(C),R[C]=0)}function v(M,R,C,U,O,Y,k){k===!0?n.vertexAttribIPointer(M,R,C,O,Y):n.vertexAttribPointer(M,R,C,U,O,Y)}function y(M,R,C,U){x();let O=U.attributes,Y=C.getAttributes(),k=R.defaultAttributeValues;for(let W in Y){let z=Y[W];if(z.location>=0){let X=O[W];if(X===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){let ne=X.normalized,de=X.itemSize,Ie=e.get(X);if(Ie===void 0)continue;let We=Ie.buffer,te=Ie.type,fe=Ie.bytesPerElement,Me=te===n.INT||te===n.UNSIGNED_INT||X.gpuType===Jr;if(X.isInterleavedBufferAttribute){let ue=X.data,Ne=ue.stride,Se=X.offset;if(ue.isInstancedInterleavedBuffer){for(let ze=0;ze<z.locationSize;ze++)m(z.location+ze,ue.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ze=0;ze<z.locationSize;ze++)p(z.location+ze);n.bindBuffer(n.ARRAY_BUFFER,We);for(let ze=0;ze<z.locationSize;ze++)v(z.location+ze,de/z.locationSize,te,ne,Ne*fe,(Se+de/z.locationSize*ze)*fe,Me)}else{if(X.isInstancedBufferAttribute){for(let ue=0;ue<z.locationSize;ue++)m(z.location+ue,X.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ue=0;ue<z.locationSize;ue++)p(z.location+ue);n.bindBuffer(n.ARRAY_BUFFER,We);for(let ue=0;ue<z.locationSize;ue++)v(z.location+ue,de/z.locationSize,te,ne,de*fe,de/z.locationSize*ue*fe,Me)}}else if(k!==void 0){let ne=k[W];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(z.location,ne);break;case 3:n.vertexAttrib3fv(z.location,ne);break;case 4:n.vertexAttrib4fv(z.location,ne);break;default:n.vertexAttrib1fv(z.location,ne)}}}}_()}function w(){A();for(let M in i){let R=i[M];for(let C in R){let U=R[C];for(let O in U)u(U[O].object),delete U[O];delete R[C]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let C in R){let U=R[C];for(let O in U)u(U[O].object),delete U[O];delete R[C]}delete i[M.id]}function T(M){for(let R in i){let C=i[R];if(C[M.id]===void 0)continue;let U=C[M.id];for(let O in U)u(U[O].object),delete U[O];delete C[M.id]}}function A(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function D2(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,i,1)}function l(c,u,f,h){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*h[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function L2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==nt&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ii&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wt&&!A)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function F2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ni,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let _=r?0:i,v=_*4,y=m.clippingState||null;l.value=y,y=u(g,h,v,d);for(let w=0;w!==v;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(f[v]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function N2(n){let e=new WeakMap;function t(o,a){return a===Vs?o.mapping=jo:a===Wd&&(o.mapping=Jo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vs||a===Wd)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Sp(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var na=class extends bu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wo=4,Ug=[.125,.215,.35,.446,.526,.582],Xr=20,Md=new na,Bg=new Pe,wd=null,Sd=0,Td=0,Ed=!1,Wr=(1+Math.sqrt(5))/2,Oo=1/Wr,Og=[new I(-Wr,Oo,0),new I(Wr,Oo,0),new I(-Oo,0,Wr),new I(Oo,0,Wr),new I(0,Wr,-Oo),new I(0,Wr,Oo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ia=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){wd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wd,Sd,Td),this._renderer.xr.enabled=Ed,e.scissorTest=!1,Kc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===jo||e.mapping===Jo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:$t,format:nt,colorSpace:fa,depthBuffer:!1},s=kg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U2(r)),this._blurMaterial=B2(r,e,t)}return s}_compileMaterial(e){let t=new _e(this._lodPlanes[0],e);this._renderer.compile(t,Md)}_sceneToCubeUV(e,t,i,s){let a=new Rn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Bg),u.toneMapping=ps,u.autoClear=!1;let d=new sn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),g=new _e(new mn,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(Bg),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;Kc(s,_*v,m>2?v:0,v,v),u.setRenderTarget(s),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===jo||e.mapping===Jo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Kc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Md)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Og[(s-r-1)%Og.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new _e(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xr-1),x=r/g,p=isFinite(r)?1+Math.floor(u*x):Xr;p>Xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xr}`);let m=[],_=0;for(let T=0;T<Xr;++T){let A=T/x,b=Math.exp(-A*A/2);m.push(b),T===0?_+=b:T<p&&(_+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-i;let y=this._sizeLods[s],w=3*y*(s>v-Wo?s-v+Wo:0),S=4*(this._cubeSize-y);Kc(t,w,S,3*y,2*y),l.setRenderTarget(t),l.render(f,Md)}};function U2(n){let e=[],t=[],i=[],s=n,r=n-Wo+1+Ug.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Wo?l=Ug[o-n+Wo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,x=3,p=2,m=1,_=new Float32Array(x*g*d),v=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,A=S>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(b,x*g*S),v.set(h,p*g*S);let M=[S,S,S,S,S,S];y.set(M,m*g*S)}let w=new St;w.setAttribute("position",new At(_,x)),w.setAttribute("uv",new At(v,p)),w.setAttribute("faceIndex",new At(y,m)),e.push(w),s>Wo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function kg(n,e,t){let i=new Jt(n,e,t);return i.texture.mapping=Ku,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function B2(n,e,t){let i=new Float32Array(Xr),s=new I(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:v0(),fragmentShader:`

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
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function zg(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:v0(),fragmentShader:`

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
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function Hg(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:v0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function v0(){return`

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
	`}function O2(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Vs||l===Wd,u=l===jo||l===Jo;if(c||u){let f=e.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new ia(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new ia(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function k2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&gl("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function z2(n,e,t,i){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let x=h.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}h.removeEventListener("dispose",o),delete s[h.id];let d=r.get(h);d&&(e.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let g in h)e.update(h[g],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(f){let h=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let w=_[v+0],S=_[v+1],T=_[v+2];h.push(w,S,S,T,T,w)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let w=v+0,S=v+1,T=v+2;h.push(w,S,S,T,T,w)}}else return;let p=new(Ux(h)?_u:yu)(h,1);p.version=x;let m=r.get(f);m&&e.remove(m),r.set(f,p)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function H2(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function c(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,h*o,g),t.update(d,i,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,i,1)}function f(h,d,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)c(h[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,x,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_]*x[_];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function V2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function G2(n,e,t){let i=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let b=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*f),T=new gs(S,y,w,f);T.type=wt,T.needsUpdate=!0;let A=v*4;for(let M=0;M<f;M++){let R=p[M],C=m[M],U=_[M],O=y*w*4*M;for(let Y=0;Y<R.count;Y++){let k=Y*A;d===!0&&(s.fromBufferAttribute(R,Y),S[O+k+0]=s.x,S[O+k+1]=s.y,S[O+k+2]=s.z,S[O+k+3]=0),g===!0&&(s.fromBufferAttribute(C,Y),S[O+k+4]=s.x,S[O+k+5]=s.y,S[O+k+6]=s.z,S[O+k+7]=0),x===!0&&(s.fromBufferAttribute(U,Y),S[O+k+8]=s.x,S[O+k+9]=s.y,S[O+k+10]=s.z,S[O+k+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:T,size:new oe(y,w)},i.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function W2(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var sa=class extends gi{constructor(e,t,i,s,r,o,a,l,c,u=qo){if(u!==qo&&u!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===qo&&(i=mi),i===void 0&&u===cr&&(i=lr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:rt,this.minFilter=l!==void 0?l:rt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zx=new gi,Vg=new sa(1,1),Hx=new gs,Vx=new Mp,Gx=new Mu,Gg=[],Wg=[],Xg=new Float32Array(16),qg=new Float32Array(9),$g=new Float32Array(4);function da(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gg[s];if(r===void 0&&(r=new Float32Array(s),Gg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function zn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qu(n,e){let t=Wg[e];t===void 0&&(t=new Int32Array(e),Wg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function X2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2fv(this.addr,e),Hn(t,e)}}function $2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zn(t,e))return;n.uniform3fv(this.addr,e),Hn(t,e)}}function Y2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4fv(this.addr,e),Hn(t,e)}}function Z2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Hn(t,e)}else{if(zn(t,i))return;$g.set(i),n.uniformMatrix2fv(this.addr,!1,$g),Hn(t,i)}}function K2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Hn(t,e)}else{if(zn(t,i))return;qg.set(i),n.uniformMatrix3fv(this.addr,!1,qg),Hn(t,i)}}function j2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Hn(t,e)}else{if(zn(t,i))return;Xg.set(i),n.uniformMatrix4fv(this.addr,!1,Xg),Hn(t,i)}}function J2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2iv(this.addr,e),Hn(t,e)}}function eS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3iv(this.addr,e),Hn(t,e)}}function tS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4iv(this.addr,e),Hn(t,e)}}function nS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function iS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2uiv(this.addr,e),Hn(t,e)}}function sS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3uiv(this.addr,e),Hn(t,e)}}function rS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4uiv(this.addr,e),Hn(t,e)}}function oS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Vg.compareFunction=Nx,r=Vg):r=zx,t.setTexture2D(e||r,s)}function aS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vx,s)}function lS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Gx,s)}function cS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Hx,s)}function uS(n){switch(n){case 5126:return X2;case 35664:return q2;case 35665:return $2;case 35666:return Y2;case 35674:return Z2;case 35675:return K2;case 35676:return j2;case 5124:case 35670:return J2;case 35667:case 35671:return Q2;case 35668:case 35672:return eS;case 35669:case 35673:return tS;case 5125:return nS;case 36294:return iS;case 36295:return sS;case 36296:return rS;case 35678:case 36198:case 36298:case 36306:case 35682:return oS;case 35679:case 36299:case 36307:return aS;case 35680:case 36300:case 36308:case 36293:return lS;case 36289:case 36303:case 36311:case 36292:return cS}}function hS(n,e){n.uniform1fv(this.addr,e)}function fS(n,e){let t=da(e,this.size,2);n.uniform2fv(this.addr,t)}function dS(n,e){let t=da(e,this.size,3);n.uniform3fv(this.addr,t)}function pS(n,e){let t=da(e,this.size,4);n.uniform4fv(this.addr,t)}function mS(n,e){let t=da(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gS(n,e){let t=da(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xS(n,e){let t=da(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function vS(n,e){n.uniform1iv(this.addr,e)}function yS(n,e){n.uniform2iv(this.addr,e)}function _S(n,e){n.uniform3iv(this.addr,e)}function bS(n,e){n.uniform4iv(this.addr,e)}function MS(n,e){n.uniform1uiv(this.addr,e)}function wS(n,e){n.uniform2uiv(this.addr,e)}function SS(n,e){n.uniform3uiv(this.addr,e)}function TS(n,e){n.uniform4uiv(this.addr,e)}function ES(n,e,t){let i=this.cache,s=e.length,r=Qu(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||zx,r[o])}function AS(n,e,t){let i=this.cache,s=e.length,r=Qu(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vx,r[o])}function RS(n,e,t){let i=this.cache,s=e.length,r=Qu(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gx,r[o])}function CS(n,e,t){let i=this.cache,s=e.length,r=Qu(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hx,r[o])}function PS(n){switch(n){case 5126:return hS;case 35664:return fS;case 35665:return dS;case 35666:return pS;case 35674:return mS;case 35675:return gS;case 35676:return xS;case 5124:case 35670:return vS;case 35667:case 35671:return yS;case 35668:case 35672:return _S;case 35669:case 35673:return bS;case 5125:return MS;case 36294:return wS;case 36295:return SS;case 36296:return TS;case 35678:case 36198:case 36298:case 36306:case 35682:return ES;case 35679:case 36299:case 36307:return AS;case 35680:case 36300:case 36308:case 36293:return RS;case 36289:case 36303:case 36311:case 36292:return CS}}var Tp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=uS(t.type)}},Ep=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PS(t.type)}},Ap=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ad=/(\w+)(\])?(\[|\.)?/g;function Yg(n,e){n.seq.push(e),n.map[e.id]=e}function IS(n,e,t){let i=n.name,s=i.length;for(Ad.lastIndex=0;;){let r=Ad.exec(i),o=Ad.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yg(t,c===void 0?new Tp(a,n,e):new Ep(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Ap(a),Yg(t,f)),t=f}}}var Yo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);IS(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Zg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var DS=37297,LS=0;function FS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Kg=new ht;function NS(n){Pt._getMatrix(Kg,Pt.workingColorSpace,n);let e=`mat3( ${Kg.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(n)){case Ju:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+FS(n.getShaderSource(e),o)}else return s}function US(n,e){let t=NS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function BS(n,e){let t;switch(e){case u0:t="Linear";break;case h0:t="Reinhard";break;case f0:t="Cineon";break;case d0:t="ACESFilmic";break;case Nl:t="AgX";break;case Ul:t="Neutral";break;case j1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jc=new I;function OS(){Pt.getLuminanceCoefficients(jc);let n=jc.x.toFixed(4),e=jc.y.toFixed(4),t=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function zS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function HS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xl(n){return n!==""}function Jg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var VS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rp(n){return n.replace(VS,WS)}var GS=new Map;function WS(n,e){let t=vt[e];if(t===void 0){let i=GS.get(e);if(i!==void 0)t=vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Rp(t)}var XS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ex(n){return n.replace(XS,qS)}function qS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tx(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $S(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tx?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===l0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Os&&(e="SHADOWMAP_TYPE_VSM"),e}function YS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case jo:case Jo:e="ENVMAP_TYPE_CUBE";break;case Ku:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ZS(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Jo&&(e="ENVMAP_MODE_REFRACTION"),e}function KS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ex:e="ENVMAP_BLENDING_MULTIPLY";break;case Z1:e="ENVMAP_BLENDING_MIX";break;case K1:e="ENVMAP_BLENDING_ADD";break}return e}function jS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function JS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$S(t),c=YS(t),u=ZS(t),f=KS(t),h=jS(t),d=kS(t),g=zS(r),x=s.createProgram(),p,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xl).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xl).join(`
`),m.length>0&&(m+=`
`)):(p=[tx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),m=[tx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ps?"#define TONE_MAPPING":"",t.toneMapping!==ps?vt.tonemapping_pars_fragment:"",t.toneMapping!==ps?BS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,US("linearToOutputTexel",t.outputColorSpace),OS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xl).join(`
`)),o=Rp(o),o=Jg(o,t),o=Qg(o,t),a=Rp(a),a=Jg(a,t),a=Qg(a,t),o=ex(o),a=ex(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===pg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+p+o,y=_+m+a,w=Zg(s,s.VERTEX_SHADER,v),S=Zg(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(R){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(w).trim(),O=s.getShaderInfoLog(S).trim(),Y=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,S);else{let W=jg(s,w,"vertex"),z=jg(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+W+`
`+z)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(U===""||O==="")&&(k=!1);k&&(R.diagnostics={runnable:Y,programLog:C,vertexShader:{log:U,prefix:p},fragmentShader:{log:O,prefix:m}})}s.deleteShader(w),s.deleteShader(S),A=new Yo(s,x),b=HS(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,DS)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=LS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}var QS=0,Cp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pp(e),t.set(e,i)),i}},Pp=class{constructor(e){this.id=QS++,this.code=e,this.usedTimes=0}};function eT(n,e,t,i,s,r,o){let a=new Sl,l=new Cp,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,R,C,U){let O=C.fog,Y=U.geometry,k=b.isMeshStandardMaterial?C.environment:null,W=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),z=W&&W.mapping===Ku?W.image.height:null,X=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ne=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,de=ne!==void 0?ne.length:0,Ie=0;Y.morphAttributes.position!==void 0&&(Ie=1),Y.morphAttributes.normal!==void 0&&(Ie=2),Y.morphAttributes.color!==void 0&&(Ie=3);let We,te,fe,Me;if(X){let Q=hs[X];We=Q.vertexShader,te=Q.fragmentShader}else We=b.vertexShader,te=b.fragmentShader,l.update(b),fe=l.getVertexShaderID(b),Me=l.getFragmentShaderID(b);let ue=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),Se=U.isInstancedMesh===!0,ze=U.isBatchedMesh===!0,st=!!b.map,ce=!!b.matcap,ge=!!W,F=!!b.aoMap,pe=!!b.lightMap,se=!!b.bumpMap,xe=!!b.normalMap,le=!!b.displacementMap,Oe=!!b.emissiveMap,ve=!!b.metalnessMap,N=!!b.roughnessMap,P=b.anisotropy>0,K=b.clearcoat>0,re=b.dispersion>0,he=b.iridescence>0,ae=b.sheen>0,Xe=b.transmission>0,Ae=P&&!!b.anisotropyMap,De=K&&!!b.clearcoatMap,ut=K&&!!b.clearcoatNormalMap,me=K&&!!b.clearcoatRoughnessMap,Ve=he&&!!b.iridescenceMap,He=he&&!!b.iridescenceThicknessMap,Je=ae&&!!b.sheenColorMap,Le=ae&&!!b.sheenRoughnessMap,lt=!!b.specularMap,et=!!b.specularColorMap,Rt=!!b.specularIntensityMap,V=Xe&&!!b.transmissionMap,Ce=Xe&&!!b.thicknessMap,ie=!!b.gradientMap,E=!!b.alphaMap,D=b.alphaTest>0,B=!!b.alphaHash,H=!!b.extensions,G=ps;b.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(G=n.toneMapping);let Z={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:We,fragmentShader:te,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:Me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ze,batchingColor:ze&&U._colorsTexture!==null,instancing:Se,instancingColor:Se&&U.instanceColor!==null,instancingMorph:Se&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:fa,alphaToCoverage:!!b.alphaToCoverage,map:st,matcap:ce,envMap:ge,envMapMode:ge&&W.mapping,envMapCubeUVHeight:z,aoMap:F,lightMap:pe,bumpMap:se,normalMap:xe,displacementMap:h&&le,emissiveMap:Oe,normalMapObjectSpace:xe&&b.normalMapType===tb,normalMapTangentSpace:xe&&b.normalMapType===g0,metalnessMap:ve,roughnessMap:N,anisotropy:P,anisotropyMap:Ae,clearcoat:K,clearcoatMap:De,clearcoatNormalMap:ut,clearcoatRoughnessMap:me,dispersion:re,iridescence:he,iridescenceMap:Ve,iridescenceThicknessMap:He,sheen:ae,sheenColorMap:Je,sheenRoughnessMap:Le,specularMap:lt,specularColorMap:et,specularIntensityMap:Rt,transmission:Xe,transmissionMap:V,thicknessMap:Ce,gradientMap:ie,opaque:b.transparent===!1&&b.blending===ds&&b.alphaToCoverage===!1,alphaMap:E,alphaTest:D,alphaHash:B,combine:b.combine,mapUv:st&&x(b.map.channel),aoMapUv:F&&x(b.aoMap.channel),lightMapUv:pe&&x(b.lightMap.channel),bumpMapUv:se&&x(b.bumpMap.channel),normalMapUv:xe&&x(b.normalMap.channel),displacementMapUv:le&&x(b.displacementMap.channel),emissiveMapUv:Oe&&x(b.emissiveMap.channel),metalnessMapUv:ve&&x(b.metalnessMap.channel),roughnessMapUv:N&&x(b.roughnessMap.channel),anisotropyMapUv:Ae&&x(b.anisotropyMap.channel),clearcoatMapUv:De&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:He&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Le&&x(b.sheenRoughnessMap.channel),specularMapUv:lt&&x(b.specularMap.channel),specularColorMapUv:et&&x(b.specularColorMap.channel),specularIntensityMapUv:Rt&&x(b.specularIntensityMap.channel),transmissionMapUv:V&&x(b.transmissionMap.channel),thicknessMapUv:Ce&&x(b.thicknessMap.channel),alphaMapUv:E&&x(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(xe||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(st||E),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ne,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:G,decodeVideoTexture:st&&b.map.isVideoTexture===!0&&Pt.getTransfer(b.map.colorSpace)===zt,decodeVideoTextureEmissive:Oe&&b.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(b.emissiveMap.colorSpace)===zt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yt,flipSided:b.side===bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:H&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&b.extensions.multiDraw===!0||ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Z.vertexUv1s=c.has(1),Z.vertexUv2s=c.has(2),Z.vertexUv3s=c.has(3),c.clear(),Z}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],R;if(M){let C=hs[M];R=rs.clone(C.uniforms)}else R=b.uniforms;return R}function w(b,M){let R;for(let C=0,U=u.length;C<U;C++){let O=u[C];if(O.cacheKey===M){R=O,++R.usedTimes;break}}return R===void 0&&(R=new JS(n,M,b,r),u.push(R)),R}function S(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function T(b){l.remove(b)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:A}}function tT(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function nT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function nx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ix(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,h,d,g,x,p){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},n[e]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=d,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=x,m.group=p),e++,m}function a(f,h,d,g,x,p){let m=o(f,h,d,g,x,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(f,h,d,g,x,p){let m=o(f,h,d,g,x,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,h){t.length>1&&t.sort(f||nT),i.length>1&&i.sort(h||nx),s.length>1&&s.sort(h||nx)}function u(){for(let f=e,h=n.length;f<h;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function iT(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ix,n.set(i,[o])):s>=r.length?(o=new ix,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function sT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Pe};break;case"SpotLight":t={position:new I,direction:new I,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function rT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var oT=0;function aT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lT(n){let e=new sT,t=rT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new Ue,o=new Ue;function a(c){let u=0,f=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,_=0,v=0,y=0,w=0,S=0,T=0;c.sort(aT);for(let b=0,M=c.length;b<M;b++){let R=c[b],C=R.color,U=R.intensity,O=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=C.r*U,f+=C.g*U,h+=C.b*U;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],U);T++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,z=t.get(R);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=k,d++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(C).multiplyScalar(U),k.distance=O,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[x]=k;let W=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,W.updateMatrices(R),R.castShadow&&S++),i.spotLightMatrix[x]=W.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=Y,y++}x++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(C).multiplyScalar(U),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=k,p++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let W=R.shadow,z=t.get(R);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=R.shadow.matrix,v++}i.point[g]=k,g++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(U),k.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[m]=k,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==w||A.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+w-S,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=w,A.numLightProbes=T,i.version=oT++)}function l(c,u){let f=0,h=0,d=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let v=c[m];if(v.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),h++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function sx(n){let e=new lT(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function cT(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new sx(n),e.set(s,[a])):r>=o.length?(a=new sx(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ip=class extends ys{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Q1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dp=class extends ys{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},uT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hT=`uniform sampler2D shadow_pass;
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
}`;function fT(n,e,t){let i=new Tl,s=new oe,r=new oe,o=new mt,a=new Ip({depthPacking:eb}),l=new Dp,c={},u=t.maxTextureSize,f={[hi]:bn,[bn]:hi,[yt]:yt},h=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:uT,fragmentShader:hT}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _e(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tx;let m=this.type;this.render=function(S,T,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Vt),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let U=m!==Os&&this.type===Os,O=m===Os&&this.type!==Os;for(let Y=0,k=S.length;Y<k;Y++){let W=S[Y],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let X=z.getFrameExtents();if(s.multiply(X),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,z.mapSize.y=r.y)),z.map===null||U===!0||O===!0){let de=this.type!==Os?{minFilter:rt,magFilter:rt}:{};z.map!==null&&z.map.dispose(),z.map=new Jt(s.x,s.y,de),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let ne=z.getViewportCount();for(let de=0;de<ne;de++){let Ie=z.getViewport(de);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),C.viewport(o),z.updateMatrices(W,de),i=z.getFrustum(),y(T,A,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===Os&&_(z,A),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(b,M,R)};function _(S,T){let A=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Jt(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,A,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,A,d,x,null)}function v(S,T,A,b){let M=null,R=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=A.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let C=M.uuid,U=T.uuid,O=c[C];O===void 0&&(O={},c[C]=O);let Y=O[U];Y===void 0&&(Y=M.clone(),O[U]=Y,T.addEventListener("dispose",w)),M=Y}if(M.visible=T.visible,M.wireframe=T.wireframe,b===Os?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=n.properties.get(M);C.light=A}return M}function y(S,T,A,b,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Os)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let U=e.update(S),O=S.material;if(Array.isArray(O)){let Y=U.groups;for(let k=0,W=Y.length;k<W;k++){let z=Y[k],X=O[z.materialIndex];if(X&&X.visible){let ne=v(S,X,b,M);S.onBeforeShadow(n,S,T,A,U,ne,z),n.renderBufferDirect(A,null,U,ne,S,z),S.onAfterShadow(n,S,T,A,U,ne,z)}}}else if(O.visible){let Y=v(S,O,b,M);S.onBeforeShadow(n,S,T,A,U,Y,null),n.renderBufferDirect(A,null,U,Y,S,null),S.onAfterShadow(n,S,T,A,U,Y,null)}}let C=S.children;for(let U=0,O=C.length;U<O;U++)y(C[U],T,A,b,M)}function w(S){S.target.removeEventListener("dispose",w);for(let A in c){let b=c[A],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var dT={[Bd]:Od,[kd]:Vd,[zd]:Gd,[Ko]:Hd,[Od]:Bd,[Vd]:kd,[Gd]:zd,[Hd]:Ko};function pT(n,e){function t(){let V=!1,Ce=new mt,ie=null,E=new mt(0,0,0,0);return{setMask:function(D){ie!==D&&!V&&(n.colorMask(D,D,D,D),ie=D)},setLocked:function(D){V=D},setClear:function(D,B,H,G,Z){Z===!0&&(D*=G,B*=G,H*=G),Ce.set(D,B,H,G),E.equals(Ce)===!1&&(n.clearColor(D,B,H,G),E.copy(Ce))},reset:function(){V=!1,ie=null,E.set(-1,0,0,0)}}}function i(){let V=!1,Ce=!1,ie=null,E=null,D=null;return{setReversed:function(B){if(Ce!==B){let H=e.get("EXT_clip_control");Ce?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT);let G=D;D=null,this.setClear(G)}Ce=B},getReversed:function(){return Ce},setTest:function(B){B?ue(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(B){ie!==B&&!V&&(n.depthMask(B),ie=B)},setFunc:function(B){if(Ce&&(B=dT[B]),E!==B){switch(B){case Bd:n.depthFunc(n.NEVER);break;case Od:n.depthFunc(n.ALWAYS);break;case kd:n.depthFunc(n.LESS);break;case Ko:n.depthFunc(n.LEQUAL);break;case zd:n.depthFunc(n.EQUAL);break;case Hd:n.depthFunc(n.GEQUAL);break;case Vd:n.depthFunc(n.GREATER);break;case Gd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}E=B}},setLocked:function(B){V=B},setClear:function(B){D!==B&&(Ce&&(B=1-B),n.clearDepth(B),D=B)},reset:function(){V=!1,ie=null,E=null,D=null,Ce=!1}}}function s(){let V=!1,Ce=null,ie=null,E=null,D=null,B=null,H=null,G=null,Z=null;return{setTest:function(Q){V||(Q?ue(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(Q){Ce!==Q&&!V&&(n.stencilMask(Q),Ce=Q)},setFunc:function(Q,Te,ye){(ie!==Q||E!==Te||D!==ye)&&(n.stencilFunc(Q,Te,ye),ie=Q,E=Te,D=ye)},setOp:function(Q,Te,ye){(B!==Q||H!==Te||G!==ye)&&(n.stencilOp(Q,Te,ye),B=Q,H=Te,G=ye)},setLocked:function(Q){V=Q},setClear:function(Q){Z!==Q&&(n.clearStencil(Q),Z=Q)},reset:function(){V=!1,Ce=null,ie=null,E=null,D=null,B=null,H=null,G=null,Z=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,d=[],g=null,x=!1,p=null,m=null,_=null,v=null,y=null,w=null,S=null,T=new Pe(0,0,0),A=0,b=!1,M=null,R=null,C=null,U=null,O=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,W=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=W>=2);let X=null,ne={},de=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),We=new mt().fromArray(de),te=new mt().fromArray(Ie);function fe(V,Ce,ie,E){let D=new Uint8Array(4),B=n.createTexture();n.bindTexture(V,B),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let H=0;H<ie;H++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(Ce,0,n.RGBA,1,1,E,0,n.RGBA,n.UNSIGNED_BYTE,D):n.texImage2D(Ce+H,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,D);return B}let Me={};Me[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(Ko),se(!1),xe(lg),ue(n.CULL_FACE),F(Vt);function ue(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function Ne(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function Se(V,Ce){return f[V]!==Ce?(n.bindFramebuffer(V,Ce),f[V]=Ce,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ce),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ce),!0):!1}function ze(V,Ce){let ie=d,E=!1;if(V){ie=h.get(Ce),ie===void 0&&(ie=[],h.set(Ce,ie));let D=V.textures;if(ie.length!==D.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let B=0,H=D.length;B<H;B++)ie[B]=n.COLOR_ATTACHMENT0+B;ie.length=D.length,E=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,E=!0);E&&n.drawBuffers(ie)}function st(V){return g!==V?(n.useProgram(V),g=V,!0):!1}let ce={[zi]:n.FUNC_ADD,[N1]:n.FUNC_SUBTRACT,[U1]:n.FUNC_REVERSE_SUBTRACT};ce[B1]=n.MIN,ce[O1]=n.MAX;let ge={[ua]:n.ZERO,[k1]:n.ONE,[z1]:n.SRC_COLOR,[Nd]:n.SRC_ALPHA,[W1]:n.SRC_ALPHA_SATURATE,[Zu]:n.DST_COLOR,[Yu]:n.DST_ALPHA,[H1]:n.ONE_MINUS_SRC_COLOR,[Ud]:n.ONE_MINUS_SRC_ALPHA,[G1]:n.ONE_MINUS_DST_COLOR,[V1]:n.ONE_MINUS_DST_ALPHA,[X1]:n.CONSTANT_COLOR,[q1]:n.ONE_MINUS_CONSTANT_COLOR,[$1]:n.CONSTANT_ALPHA,[Y1]:n.ONE_MINUS_CONSTANT_ALPHA};function F(V,Ce,ie,E,D,B,H,G,Z,Q){if(V===Vt){x===!0&&(Ne(n.BLEND),x=!1);return}if(x===!1&&(ue(n.BLEND),x=!0),V!==c0){if(V!==p||Q!==b){if((m!==zi||y!==zi)&&(n.blendEquation(n.FUNC_ADD),m=zi,y=zi),Q)switch(V){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFunc(n.ONE,n.ONE);break;case cg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}_=null,v=null,w=null,S=null,T.set(0,0,0),A=0,p=V,b=Q}return}D=D||Ce,B=B||ie,H=H||E,(Ce!==m||D!==y)&&(n.blendEquationSeparate(ce[Ce],ce[D]),m=Ce,y=D),(ie!==_||E!==v||B!==w||H!==S)&&(n.blendFuncSeparate(ge[ie],ge[E],ge[B],ge[H]),_=ie,v=E,w=B,S=H),(G.equals(T)===!1||Z!==A)&&(n.blendColor(G.r,G.g,G.b,Z),T.copy(G),A=Z),p=V,b=!1}function pe(V,Ce){V.side===yt?Ne(n.CULL_FACE):ue(n.CULL_FACE);let ie=V.side===bn;Ce&&(ie=!ie),se(ie),V.blending===ds&&V.transparent===!1?F(Vt):F(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let E=V.stencilWrite;a.setTest(E),E&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Oe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(V){M!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),M=V)}function xe(V){V!==L1?(ue(n.CULL_FACE),V!==R&&(V===lg?n.cullFace(n.BACK):V===F1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),R=V}function le(V){V!==C&&(k&&n.lineWidth(V),C=V)}function Oe(V,Ce,ie){V?(ue(n.POLYGON_OFFSET_FILL),(U!==Ce||O!==ie)&&(n.polygonOffset(Ce,ie),U=Ce,O=ie)):Ne(n.POLYGON_OFFSET_FILL)}function ve(V){V?ue(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function N(V){V===void 0&&(V=n.TEXTURE0+Y-1),X!==V&&(n.activeTexture(V),X=V)}function P(V,Ce,ie){ie===void 0&&(X===null?ie=n.TEXTURE0+Y-1:ie=X);let E=ne[ie];E===void 0&&(E={type:void 0,texture:void 0},ne[ie]=E),(E.type!==V||E.texture!==Ce)&&(X!==ie&&(n.activeTexture(ie),X=ie),n.bindTexture(V,Ce||Me[V]),E.type=V,E.texture=Ce)}function K(){let V=ne[X];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function re(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xe(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ve(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function He(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Je(V){We.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),We.copy(V))}function Le(V){te.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),te.copy(V))}function lt(V,Ce){let ie=c.get(Ce);ie===void 0&&(ie=new WeakMap,c.set(Ce,ie));let E=ie.get(V);E===void 0&&(E=n.getUniformBlockIndex(Ce,V.name),ie.set(V,E))}function et(V,Ce){let E=c.get(Ce).get(V);l.get(Ce)!==E&&(n.uniformBlockBinding(Ce,E,V.__bindingPointIndex),l.set(Ce,E))}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},X=null,ne={},f={},h=new WeakMap,d=[],g=null,x=!1,p=null,m=null,_=null,v=null,y=null,w=null,S=null,T=new Pe(0,0,0),A=0,b=!1,M=null,R=null,C=null,U=null,O=null,We.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Ne,bindFramebuffer:Se,drawBuffers:ze,useProgram:st,setBlending:F,setMaterial:pe,setFlipSided:se,setCullFace:xe,setLineWidth:le,setPolygonOffset:Oe,setScissorTest:ve,activeTexture:N,bindTexture:P,unbindTexture:K,compressedTexImage2D:re,compressedTexImage3D:he,texImage2D:Ve,texImage3D:He,updateUBOMapping:lt,uniformBlockBinding:et,texStorage2D:ut,texStorage3D:me,texSubImage2D:ae,texSubImage3D:Xe,compressedTexSubImage2D:Ae,compressedTexSubImage3D:De,scissor:Je,viewport:Le,reset:Rt}}function rx(n,e,t,i){let s=mT(i);switch(t){case Px:return n*e;case Dx:return n*e;case Lx:return n*e*2;case _s:return n*e/s.components*s.byteLength;case Ol:return n*e/s.components*s.byteLength;case ha:return n*e*2/s.components*s.byteLength;case Qr:return n*e*2/s.components*s.byteLength;case Ix:return n*e*3/s.components*s.byteLength;case nt:return n*e*4/s.components*s.byteLength;case eo:return n*e*4/s.components*s.byteLength;case cu:case uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hu:case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $d:case Zd:return Math.max(n,16)*Math.max(e,8)/4;case qd:case Yd:return Math.max(n,8)*Math.max(e,8)/2;case Kd:case jd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ep:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case np:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ip:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case op:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ap:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case up:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case du:case dp:case pp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fx:case mp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case gp:case xp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mT(n){switch(n){case ii:case Bl:return{byteLength:1,components:1};case $r:case ju:case $t:return{byteLength:2,components:1};case p0:case m0:return{byteLength:2,components:4};case mi:case Jr:case wt:return{byteLength:4,components:1};case Cx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function gT(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,P){return d?new OffscreenCanvas(N,P):xu("canvas")}function x(N,P,K){let re=1,he=ve(N);if((he.width>K||he.height>K)&&(re=K/Math.max(he.width,he.height)),re<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ae=Math.floor(re*he.width),Xe=Math.floor(re*he.height);f===void 0&&(f=g(ae,Xe));let Ae=P?g(ae,Xe):f;return Ae.width=ae,Ae.height=Xe,Ae.getContext("2d").drawImage(N,0,0,ae,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ae+"x"+Xe+")."),Ae}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),N;return N}function p(N){return N.generateMipmaps}function m(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(N,P,K,re,he=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ae=P;if(P===n.RED&&(K===n.FLOAT&&(ae=n.R32F),K===n.HALF_FLOAT&&(ae=n.R16F),K===n.UNSIGNED_BYTE&&(ae=n.R8)),P===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.R8UI),K===n.UNSIGNED_SHORT&&(ae=n.R16UI),K===n.UNSIGNED_INT&&(ae=n.R32UI),K===n.BYTE&&(ae=n.R8I),K===n.SHORT&&(ae=n.R16I),K===n.INT&&(ae=n.R32I)),P===n.RG&&(K===n.FLOAT&&(ae=n.RG32F),K===n.HALF_FLOAT&&(ae=n.RG16F),K===n.UNSIGNED_BYTE&&(ae=n.RG8)),P===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RG8UI),K===n.UNSIGNED_SHORT&&(ae=n.RG16UI),K===n.UNSIGNED_INT&&(ae=n.RG32UI),K===n.BYTE&&(ae=n.RG8I),K===n.SHORT&&(ae=n.RG16I),K===n.INT&&(ae=n.RG32I)),P===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),K===n.UNSIGNED_INT&&(ae=n.RGB32UI),K===n.BYTE&&(ae=n.RGB8I),K===n.SHORT&&(ae=n.RGB16I),K===n.INT&&(ae=n.RGB32I)),P===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),K===n.UNSIGNED_INT&&(ae=n.RGBA32UI),K===n.BYTE&&(ae=n.RGBA8I),K===n.SHORT&&(ae=n.RGBA16I),K===n.INT&&(ae=n.RGBA32I)),P===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),P===n.RGBA){let Xe=he?Ju:Pt.getTransfer(re);K===n.FLOAT&&(ae=n.RGBA32F),K===n.HALF_FLOAT&&(ae=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ae=Xe===zt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function y(N,P){let K;return N?P===null||P===mi||P===lr?K=n.DEPTH24_STENCIL8:P===wt?K=n.DEPTH32F_STENCIL8:P===$r&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===mi||P===lr?K=n.DEPTH_COMPONENT24:P===wt?K=n.DEPTH_COMPONENT32F:P===$r&&(K=n.DEPTH_COMPONENT16),K}function w(N,P){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==rt&&N.minFilter!==Ht?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function S(N){let P=N.target;P.removeEventListener("dispose",S),A(P),P.isVideoTexture&&u.delete(P)}function T(N){let P=N.target;P.removeEventListener("dispose",T),M(P)}function A(N){let P=i.get(N);if(P.__webglInit===void 0)return;let K=N.source,re=h.get(K);if(re){let he=re[P.__cacheKey];he.usedTimes--,he.usedTimes===0&&b(N),Object.keys(re).length===0&&h.delete(K)}i.remove(N)}function b(N){let P=i.get(N);n.deleteTexture(P.__webglTexture);let K=N.source,re=h.get(K);delete re[P.__cacheKey],o.memory.textures--}function M(N){let P=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(P.__webglFramebuffer[re]))for(let he=0;he<P.__webglFramebuffer[re].length;he++)n.deleteFramebuffer(P.__webglFramebuffer[re][he]);else n.deleteFramebuffer(P.__webglFramebuffer[re]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[re])}else{if(Array.isArray(P.__webglFramebuffer))for(let re=0;re<P.__webglFramebuffer.length;re++)n.deleteFramebuffer(P.__webglFramebuffer[re]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let re=0;re<P.__webglColorRenderbuffer.length;re++)P.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[re]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let K=N.textures;for(let re=0,he=K.length;re<he;re++){let ae=i.get(K[re]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove(K[re])}i.remove(N)}let R=0;function C(){R=0}function U(){let N=R;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),R+=1,N}function O(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function Y(N,P){let K=i.get(N);if(N.isVideoTexture&&le(N),N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){let re=N.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(K,N,P);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+P)}function k(N,P){let K=i.get(N);if(N.version>0&&K.__version!==N.version){te(K,N,P);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+P)}function W(N,P){let K=i.get(N);if(N.version>0&&K.__version!==N.version){te(K,N,P);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+P)}function z(N,P){let K=i.get(N);if(N.version>0&&K.__version!==N.version){fe(K,N,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+P)}let X={[qt]:n.REPEAT,[Ln]:n.CLAMP_TO_EDGE,[Xd]:n.MIRRORED_REPEAT},ne={[rt]:n.NEAREST,[J1]:n.NEAREST_MIPMAP_NEAREST,[Ic]:n.NEAREST_MIPMAP_LINEAR,[Ht]:n.LINEAR,[ed]:n.LINEAR_MIPMAP_NEAREST,[qr]:n.LINEAR_MIPMAP_LINEAR},de={[nb]:n.NEVER,[lb]:n.ALWAYS,[ib]:n.LESS,[Nx]:n.LEQUAL,[sb]:n.EQUAL,[ab]:n.GEQUAL,[rb]:n.GREATER,[ob]:n.NOTEQUAL};function Ie(N,P){if(P.type===wt&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Ht||P.magFilter===ed||P.magFilter===Ic||P.magFilter===qr||P.minFilter===Ht||P.minFilter===ed||P.minFilter===Ic||P.minFilter===qr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,X[P.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,X[P.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,X[P.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,ne[P.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,ne[P.minFilter]),P.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,de[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===rt||P.minFilter!==Ic&&P.minFilter!==qr||P.type===wt&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function We(N,P){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",S));let re=P.source,he=h.get(re);he===void 0&&(he={},h.set(re,he));let ae=O(P);if(ae!==N.__cacheKey){he[ae]===void 0&&(he[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),he[ae].usedTimes++;let Xe=he[N.__cacheKey];Xe!==void 0&&(he[N.__cacheKey].usedTimes--,Xe.usedTimes===0&&b(P)),N.__cacheKey=ae,N.__webglTexture=he[ae].texture}return K}function te(N,P,K){let re=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(re=n.TEXTURE_3D);let he=We(N,P),ae=P.source;t.bindTexture(re,N.__webglTexture,n.TEXTURE0+K);let Xe=i.get(ae);if(ae.version!==Xe.__version||he===!0){t.activeTexture(n.TEXTURE0+K);let Ae=Pt.getPrimaries(Pt.workingColorSpace),De=P.colorSpace===fs?null:Pt.getPrimaries(P.colorSpace),ut=P.colorSpace===fs||Ae===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let me=x(P.image,!1,s.maxTextureSize);me=Oe(P,me);let Ve=r.convert(P.format,P.colorSpace),He=r.convert(P.type),Je=v(P.internalFormat,Ve,He,P.colorSpace,P.isVideoTexture);Ie(re,P);let Le,lt=P.mipmaps,et=P.isVideoTexture!==!0,Rt=Xe.__version===void 0||he===!0,V=ae.dataReady,Ce=w(P,me);if(P.isDepthTexture)Je=y(P.format===cr,P.type),Rt&&(et?t.texStorage2D(n.TEXTURE_2D,1,Je,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Je,me.width,me.height,0,Ve,He,null));else if(P.isDataTexture)if(lt.length>0){et&&Rt&&t.texStorage2D(n.TEXTURE_2D,Ce,Je,lt[0].width,lt[0].height);for(let ie=0,E=lt.length;ie<E;ie++)Le=lt[ie],et?V&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ve,He,Le.data):t.texImage2D(n.TEXTURE_2D,ie,Je,Le.width,Le.height,0,Ve,He,Le.data);P.generateMipmaps=!1}else et?(Rt&&t.texStorage2D(n.TEXTURE_2D,Ce,Je,me.width,me.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me.width,me.height,Ve,He,me.data)):t.texImage2D(n.TEXTURE_2D,0,Je,me.width,me.height,0,Ve,He,me.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){et&&Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Je,lt[0].width,lt[0].height,me.depth);for(let ie=0,E=lt.length;ie<E;ie++)if(Le=lt[ie],P.format!==nt)if(Ve!==null)if(et){if(V)if(P.layerUpdates.size>0){let D=rx(Le.width,Le.height,P.format,P.type);for(let B of P.layerUpdates){let H=Le.data.subarray(B*D/Le.data.BYTES_PER_ELEMENT,(B+1)*D/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,B,Le.width,Le.height,1,Ve,H)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Le.width,Le.height,me.depth,Ve,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Je,Le.width,Le.height,me.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Le.width,Le.height,me.depth,Ve,He,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Je,Le.width,Le.height,me.depth,0,Ve,He,Le.data)}else{et&&Rt&&t.texStorage2D(n.TEXTURE_2D,Ce,Je,lt[0].width,lt[0].height);for(let ie=0,E=lt.length;ie<E;ie++)Le=lt[ie],P.format!==nt?Ve!==null?et?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ve,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Je,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?V&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Le.width,Le.height,Ve,He,Le.data):t.texImage2D(n.TEXTURE_2D,ie,Je,Le.width,Le.height,0,Ve,He,Le.data)}else if(P.isDataArrayTexture)if(et){if(Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Je,me.width,me.height,me.depth),V)if(P.layerUpdates.size>0){let ie=rx(me.width,me.height,P.format,P.type);for(let E of P.layerUpdates){let D=me.data.subarray(E*ie/me.data.BYTES_PER_ELEMENT,(E+1)*ie/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,E,me.width,me.height,1,Ve,He,D)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ve,He,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Je,me.width,me.height,me.depth,0,Ve,He,me.data);else if(P.isData3DTexture)et?(Rt&&t.texStorage3D(n.TEXTURE_3D,Ce,Je,me.width,me.height,me.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ve,He,me.data)):t.texImage3D(n.TEXTURE_3D,0,Je,me.width,me.height,me.depth,0,Ve,He,me.data);else if(P.isFramebufferTexture){if(Rt)if(et)t.texStorage2D(n.TEXTURE_2D,Ce,Je,me.width,me.height);else{let ie=me.width,E=me.height;for(let D=0;D<Ce;D++)t.texImage2D(n.TEXTURE_2D,D,Je,ie,E,0,Ve,He,null),ie>>=1,E>>=1}}else if(lt.length>0){if(et&&Rt){let ie=ve(lt[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Je,ie.width,ie.height)}for(let ie=0,E=lt.length;ie<E;ie++)Le=lt[ie],et?V&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ve,He,Le):t.texImage2D(n.TEXTURE_2D,ie,Je,Ve,He,Le);P.generateMipmaps=!1}else if(et){if(Rt){let ie=ve(me);t.texStorage2D(n.TEXTURE_2D,Ce,Je,ie.width,ie.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ve,He,me)}else t.texImage2D(n.TEXTURE_2D,0,Je,Ve,He,me);p(P)&&m(re),Xe.__version=ae.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function fe(N,P,K){if(P.image.length!==6)return;let re=We(N,P),he=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+K);let ae=i.get(he);if(he.version!==ae.__version||re===!0){t.activeTexture(n.TEXTURE0+K);let Xe=Pt.getPrimaries(Pt.workingColorSpace),Ae=P.colorSpace===fs?null:Pt.getPrimaries(P.colorSpace),De=P.colorSpace===fs||Xe===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ut=P.isCompressedTexture||P.image[0].isCompressedTexture,me=P.image[0]&&P.image[0].isDataTexture,Ve=[];for(let E=0;E<6;E++)!ut&&!me?Ve[E]=x(P.image[E],!0,s.maxCubemapSize):Ve[E]=me?P.image[E].image:P.image[E],Ve[E]=Oe(P,Ve[E]);let He=Ve[0],Je=r.convert(P.format,P.colorSpace),Le=r.convert(P.type),lt=v(P.internalFormat,Je,Le,P.colorSpace),et=P.isVideoTexture!==!0,Rt=ae.__version===void 0||re===!0,V=he.dataReady,Ce=w(P,He);Ie(n.TEXTURE_CUBE_MAP,P);let ie;if(ut){et&&Rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,lt,He.width,He.height);for(let E=0;E<6;E++){ie=Ve[E].mipmaps;for(let D=0;D<ie.length;D++){let B=ie[D];P.format!==nt?Je!==null?et?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,D,0,0,B.width,B.height,Je,B.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,D,lt,B.width,B.height,0,B.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,D,0,0,B.width,B.height,Je,Le,B.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,D,lt,B.width,B.height,0,Je,Le,B.data)}}}else{if(ie=P.mipmaps,et&&Rt){ie.length>0&&Ce++;let E=ve(Ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,lt,E.width,E.height)}for(let E=0;E<6;E++)if(me){et?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,Ve[E].width,Ve[E].height,Je,Le,Ve[E].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,lt,Ve[E].width,Ve[E].height,0,Je,Le,Ve[E].data);for(let D=0;D<ie.length;D++){let H=ie[D].image[E].image;et?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,D+1,0,0,H.width,H.height,Je,Le,H.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,D+1,lt,H.width,H.height,0,Je,Le,H.data)}}else{et?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,Je,Le,Ve[E]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,lt,Je,Le,Ve[E]);for(let D=0;D<ie.length;D++){let B=ie[D];et?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,D+1,0,0,Je,Le,B.image[E]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,D+1,lt,Je,Le,B.image[E])}}}p(P)&&m(n.TEXTURE_CUBE_MAP),ae.__version=he.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function Me(N,P,K,re,he,ae){let Xe=r.convert(K.format,K.colorSpace),Ae=r.convert(K.type),De=v(K.internalFormat,Xe,Ae,K.colorSpace),ut=i.get(P),me=i.get(K);if(me.__renderTarget=P,!ut.__hasExternalTextures){let Ve=Math.max(1,P.width>>ae),He=Math.max(1,P.height>>ae);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,ae,De,Ve,He,P.depth,0,Xe,Ae,null):t.texImage2D(he,ae,De,Ve,He,0,Xe,Ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),xe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,he,me.__webglTexture,0,se(P)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,he,me.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(N,P,K){if(n.bindRenderbuffer(n.RENDERBUFFER,N),P.depthBuffer){let re=P.depthTexture,he=re&&re.isDepthTexture?re.type:null,ae=y(P.stencilBuffer,he),Xe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=se(P);xe(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,ae,P.width,P.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,ae,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ae,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Xe,n.RENDERBUFFER,N)}else{let re=P.textures;for(let he=0;he<re.length;he++){let ae=re[he],Xe=r.convert(ae.format,ae.colorSpace),Ae=r.convert(ae.type),De=v(ae.internalFormat,Xe,Ae,ae.colorSpace),ut=se(P);K&&xe(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,De,P.width,P.height):xe(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,De,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,De,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(P.depthTexture);re.__renderTarget=P,(!re.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),Y(P.depthTexture,0);let he=re.__webglTexture,ae=se(P);if(P.depthTexture.format===qo)xe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(P.depthTexture.format===cr)xe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Se(N){let P=i.get(N),K=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let re=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),re){let he=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,re.removeEventListener("dispose",he)};re.addEventListener("dispose",he),P.__depthDisposeCallback=he}P.__boundDepthTexture=re}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Ne(P.__webglFramebuffer,N)}else if(K){P.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[re]),P.__webglDepthbuffer[re]===void 0)P.__webglDepthbuffer[re]=n.createRenderbuffer(),ue(P.__webglDepthbuffer[re],N,!1);else{let he=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=P.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ue(P.__webglDepthbuffer,N,!1);else{let re=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(N,P,K){let re=i.get(N);P!==void 0&&Me(re.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Se(N)}function st(N){let P=N.texture,K=i.get(N),re=i.get(P);N.addEventListener("dispose",T);let he=N.textures,ae=N.isWebGLCubeRenderTarget===!0,Xe=he.length>1;if(Xe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=P.version,o.memory.textures++),ae){K.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer[Ae]=[];for(let De=0;De<P.mipmaps.length;De++)K.__webglFramebuffer[Ae][De]=n.createFramebuffer()}else K.__webglFramebuffer[Ae]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ae=0;Ae<P.mipmaps.length;Ae++)K.__webglFramebuffer[Ae]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Xe)for(let Ae=0,De=he.length;Ae<De;Ae++){let ut=i.get(he[Ae]);ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&xe(N)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ae=0;Ae<he.length;Ae++){let De=he[Ae];K.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Ae]);let ut=r.convert(De.format,De.colorSpace),me=r.convert(De.type),Ve=v(De.internalFormat,ut,me,De.colorSpace,N.isXRRenderTarget===!0),He=se(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Ve,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,K.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(K.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,P);for(let Ae=0;Ae<6;Ae++)if(P.mipmaps&&P.mipmaps.length>0)for(let De=0;De<P.mipmaps.length;De++)Me(K.__webglFramebuffer[Ae][De],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De);else Me(K.__webglFramebuffer[Ae],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);p(P)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let Ae=0,De=he.length;Ae<De;Ae++){let ut=he[Ae],me=i.get(ut);t.bindTexture(n.TEXTURE_2D,me.__webglTexture),Ie(n.TEXTURE_2D,ut),Me(K.__webglFramebuffer,N,ut,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,0),p(ut)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Ae=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ae=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,re.__webglTexture),Ie(Ae,P),P.mipmaps&&P.mipmaps.length>0)for(let De=0;De<P.mipmaps.length;De++)Me(K.__webglFramebuffer[De],N,P,n.COLOR_ATTACHMENT0,Ae,De);else Me(K.__webglFramebuffer,N,P,n.COLOR_ATTACHMENT0,Ae,0);p(P)&&m(Ae),t.unbindTexture()}N.depthBuffer&&Se(N)}function ce(N){let P=N.textures;for(let K=0,re=P.length;K<re;K++){let he=P[K];if(p(he)){let ae=_(N),Xe=i.get(he).__webglTexture;t.bindTexture(ae,Xe),m(ae),t.unbindTexture()}}}let ge=[],F=[];function pe(N){if(N.samples>0){if(xe(N)===!1){let P=N.textures,K=N.width,re=N.height,he=n.COLOR_BUFFER_BIT,ae=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xe=i.get(N),Ae=P.length>1;if(Ae)for(let De=0;De<P.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let De=0;De<P.length;De++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Xe.__webglColorRenderbuffer[De]);let ut=i.get(P[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,K,re,0,0,K,re,he,n.NEAREST),l===!0&&(ge.length=0,F.length=0,ge.push(n.COLOR_ATTACHMENT0+De),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ge.push(ae),F.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let De=0;De<P.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Xe.__webglColorRenderbuffer[De]);let ut=i.get(P[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,ut,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let P=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function se(N){return Math.min(s.maxSamples,N.samples)}function xe(N){let P=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function le(N){let P=o.render.frame;u.get(N)!==P&&(u.set(N,P),N.update())}function Oe(N,P){let K=N.colorSpace,re=N.format,he=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==fa&&K!==fs&&(Pt.getTransfer(K)===zt?(re!==nt||he!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),P}function ve(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=C,this.setTexture2D=Y,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=ze,this.setupRenderTarget=st,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=xe}function xT(n,e){function t(i,s=fs){let r,o=Pt.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===p0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===m0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bl)return n.BYTE;if(i===ju)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===Jr)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===wt)return n.FLOAT;if(i===$t)return n.HALF_FLOAT;if(i===Px)return n.ALPHA;if(i===Ix)return n.RGB;if(i===nt)return n.RGBA;if(i===Dx)return n.LUMINANCE;if(i===Lx)return n.LUMINANCE_ALPHA;if(i===qo)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===_s)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===ha)return n.RG;if(i===Qr)return n.RG_INTEGER;if(i===eo)return n.RGBA_INTEGER;if(i===cu||i===uu||i===hu||i===fu)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qd||i===$d||i===Yd||i===Zd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$d)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kd||i===jd||i===Jd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kd||i===jd)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jd)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qd||i===ep||i===tp||i===np||i===ip||i===sp||i===rp||i===op||i===ap||i===lp||i===cp||i===up||i===hp||i===fp)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qd)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ep)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tp)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===np)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ip)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sp)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rp)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===op)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ap)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lp)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cp)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===up)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hp)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fp)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===du||i===dp||i===pp)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===du)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fx||i===mp||i===gp||i===xp)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===du)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gp)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xp)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Lp=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},gt=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},vT={type:"move"},_l=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vT)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_T=`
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

}`,Fp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new gi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Lt({vertexShader:yT,fragmentShader:_T,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _e(new kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Np=class extends ur{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,x=new Fp,p=t.getContextAttributes(),m=null,_=null,v=[],y=[],w=new oe,S=null,T=new Rn;T.viewport=new mt;let A=new Rn;A.viewport=new mt;let b=[T,A],M=new Lp,R=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let fe=v[te];return fe===void 0&&(fe=new _l,v[te]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(te){let fe=v[te];return fe===void 0&&(fe=new _l,v[te]=fe),fe.getGripSpace()},this.getHand=function(te){let fe=v[te];return fe===void 0&&(fe=new _l,v[te]=fe),fe.getHandSpace()};function U(te){let fe=y.indexOf(te.inputSource);if(fe===-1)return;let Me=v[fe];Me!==void 0&&(Me.update(te.inputSource,te.frame,c||o),Me.dispatchEvent({type:te.type,data:te.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let te=0;te<v.length;te++){let fe=y[te];fe!==null&&(y[te]=null,v[te].disconnect(fe))}R=null,C=null,x.reset(),e.setRenderTarget(m),d=null,h=null,f=null,s=null,_=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0){let fe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Jt(d.framebufferWidth,d.framebufferHeight,{format:nt,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let fe=null,Me=null,ue=null;p.depth&&(ue=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=p.stencil?cr:qo,Me=p.stencil?lr:mi);let Ne={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=new XRWebGLBinding(s,t),h=f.createProjectionLayer(Ne),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Jt(h.textureWidth,h.textureHeight,{format:nt,type:ii,depthTexture:new sa(h.textureWidth,h.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(te){for(let fe=0;fe<te.removed.length;fe++){let Me=te.removed[fe],ue=y.indexOf(Me);ue>=0&&(y[ue]=null,v[ue].disconnect(Me))}for(let fe=0;fe<te.added.length;fe++){let Me=te.added[fe],ue=y.indexOf(Me);if(ue===-1){for(let Se=0;Se<v.length;Se++)if(Se>=y.length){y.push(Me),ue=Se;break}else if(y[Se]===null){y[Se]=Me,ue=Se;break}if(ue===-1)break}let Ne=v[ue];Ne&&Ne.connect(Me)}}let k=new I,W=new I;function z(te,fe,Me){k.setFromMatrixPosition(fe.matrixWorld),W.setFromMatrixPosition(Me.matrixWorld);let ue=k.distanceTo(W),Ne=fe.projectionMatrix.elements,Se=Me.projectionMatrix.elements,ze=Ne[14]/(Ne[10]-1),st=Ne[14]/(Ne[10]+1),ce=(Ne[9]+1)/Ne[5],ge=(Ne[9]-1)/Ne[5],F=(Ne[8]-1)/Ne[0],pe=(Se[8]+1)/Se[0],se=ze*F,xe=ze*pe,le=ue/(-F+pe),Oe=le*-F;if(fe.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Oe),te.translateZ(le),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Ne[10]===-1)te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let ve=ze+le,N=st+le,P=se-Oe,K=xe+(ue-Oe),re=ce*st/N*ve,he=ge*st/N*ve;te.projectionMatrix.makePerspective(P,K,re,he,ve,N),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function X(te,fe){fe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(fe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let fe=te.near,Me=te.far;x.texture!==null&&(x.depthNear>0&&(fe=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),M.near=A.near=T.near=fe,M.far=A.far=T.far=Me,(R!==M.near||C!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,C=M.far),T.layers.mask=te.layers.mask|2,A.layers.mask=te.layers.mask|4,M.layers.mask=T.layers.mask|A.layers.mask;let ue=te.parent,Ne=M.cameras;X(M,ue);for(let Se=0;Se<Ne.length;Se++)X(Ne[Se],ue);Ne.length===2?z(M,T,A):M.projectionMatrix.copy(T.projectionMatrix),ne(te,M,ue)};function ne(te,fe,Me){Me===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(Me.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Qo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let de=null;function Ie(te,fe){if(u=fe.getViewerPose(c||o),g=fe,u!==null){let Me=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ue=!1;Me.length!==M.cameras.length&&(M.cameras.length=0,ue=!0);for(let Se=0;Se<Me.length;Se++){let ze=Me[Se],st=null;if(d!==null)st=d.getViewport(ze);else{let ge=f.getViewSubImage(h,ze);st=ge.viewport,Se===0&&(e.setRenderTargetTextures(_,ge.colorTexture,h.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(_))}let ce=b[Se];ce===void 0&&(ce=new Rn,ce.layers.enable(Se),ce.viewport=new mt,b[Se]=ce),ce.matrix.fromArray(ze.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(ze.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(st.x,st.y,st.width,st.height),Se===0&&(M.matrix.copy(ce.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ue===!0&&M.cameras.push(ce)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let Se=f.getDepthInformation(Me[0]);Se&&Se.isValid&&Se.texture&&x.init(e,Se,s.renderState)}}for(let Me=0;Me<v.length;Me++){let ue=y[Me],Ne=v[Me];ue!==null&&Ne!==void 0&&Ne.update(ue,fe,c||o)}de&&de(te,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),g=null}let We=new kx;We.setAnimationLoop(Ie),this.setAnimationLoop=function(te){de=te},this.dispose=function(){}}},Gr=new vs,bT=new Ue;function MT(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Ox(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===bn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===bn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,y=_.envMapRotation;v&&(p.envMap.value=v,Gr.copy(y),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),p.envMapRotation.value.setFromMatrix4(bT.makeRotationFromEuler(Gr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wT(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function c(_,v){let y=s[_.id];y===void 0&&(g(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",p));let w=v.program;i.updateUBOMapping(_,w);let S=e.render.frame;r[_.id]!==S&&(h(_),r[_.id]=S)}function u(_){let v=f();_.__bindingPointIndex=v;let y=n.createBuffer(),w=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let v=s[_.id],y=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,T=y.length;S<T;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=A.length;b<M;b++){let R=A[b];if(d(R,S,b,w)===!0){let C=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],O=0;for(let Y=0;Y<U.length;Y++){let k=U[Y],W=x(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,C+O,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,O),O+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,w){let S=_.value,T=v+"_"+y;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{let A=w[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return w[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(_){let v=_.uniforms,y=0,w=16;for(let T=0,A=v.length;T<A;T++){let b=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,R=b.length;M<R;M++){let C=b[M],U=Array.isArray(C.value)?C.value:[C.value];for(let O=0,Y=U.length;O<Y;O++){let k=U[O],W=x(k),z=y%w,X=z%W.boundary,ne=z+X;y+=X,ne!==0&&w-ne<W.storage&&(y+=w-ne),C.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=W.storage}}}let S=y%w;return S>0&&(y+=w-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var wu=class{constructor(e={}){let{canvas:t=Tb(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this.toneMapping=ps,this.toneMappingExposure=1;let y=this,w=!1,S=0,T=0,A=null,b=-1,M=null,R=new mt,C=new mt,U=null,O=new Pe(0),Y=0,k=t.width,W=t.height,z=1,X=null,ne=null,de=new mt(0,0,k,W),Ie=new mt(0,0,k,W),We=!1,te=new Tl,fe=!1,Me=!1,ue=new Ue,Ne=new Ue,Se=new I,ze=new mt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function ge(){return A===null?z:1}let F=i;function pe(L,q){return t.getContext(L,q)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",E,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",B,!1),F===null){let q="webgl2";if(F=pe(q,L),F===null)throw pe(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let se,xe,le,Oe,ve,N,P,K,re,he,ae,Xe,Ae,De,ut,me,Ve,He,Je,Le,lt,et,Rt,V;function Ce(){se=new k2(F),se.init(),et=new xT(F,se),xe=new L2(F,se,e,et),le=new pT(F,se),xe.reverseDepthBuffer&&h&&le.buffers.depth.setReversed(!0),Oe=new V2(F),ve=new tT,N=new gT(F,se,le,ve,xe,et,Oe),P=new N2(y),K=new O2(y),re=new Zb(F),Rt=new I2(F,re),he=new z2(F,re,Oe,Rt),ae=new W2(F,he,re,Oe),Je=new G2(F,xe,N),me=new F2(ve),Xe=new eT(y,P,K,se,xe,Rt,me),Ae=new MT(y,ve),De=new iT,ut=new cT(se),He=new P2(y,P,K,le,ae,d,l),Ve=new fT(y,ae,xe),V=new wT(F,Oe,xe,le),Le=new D2(F,se,Oe),lt=new H2(F,se,Oe),Oe.programs=Xe.programs,y.capabilities=xe,y.extensions=se,y.properties=ve,y.renderLists=De,y.shadowMap=Ve,y.state=le,y.info=Oe}Ce();let ie=new Np(y,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let L=se.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=se.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(L){L!==void 0&&(z=L,this.setSize(k,W,!1))},this.getSize=function(L){return L.set(k,W)},this.setSize=function(L,q,j=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=L,W=q,t.width=Math.floor(L*z),t.height=Math.floor(q*z),j===!0&&(t.style.width=L+"px",t.style.height=q+"px"),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(k*z,W*z).floor()},this.setDrawingBufferSize=function(L,q,j){k=L,W=q,z=j,t.width=Math.floor(L*j),t.height=Math.floor(q*j),this.setViewport(0,0,L,q)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(de)},this.setViewport=function(L,q,j,J){L.isVector4?de.set(L.x,L.y,L.z,L.w):de.set(L,q,j,J),le.viewport(R.copy(de).multiplyScalar(z).round())},this.getScissor=function(L){return L.copy(Ie)},this.setScissor=function(L,q,j,J){L.isVector4?Ie.set(L.x,L.y,L.z,L.w):Ie.set(L,q,j,J),le.scissor(C.copy(Ie).multiplyScalar(z).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(L){le.setScissorTest(We=L)},this.setOpaqueSort=function(L){X=L},this.setTransparentSort=function(L){ne=L},this.getClearColor=function(L){return L.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(L=!0,q=!0,j=!0){let J=0;if(L){let $=!1;if(A!==null){let Ee=A.texture.format;$=Ee===eo||Ee===Qr||Ee===Ol}if($){let Ee=A.texture.type,ke=Ee===ii||Ee===mi||Ee===$r||Ee===lr||Ee===p0||Ee===m0,Ye=He.getClearColor(),Ze=He.getClearAlpha(),pt=Ye.r,Mt=Ye.g,Ke=Ye.b;ke?(g[0]=pt,g[1]=Mt,g[2]=Ke,g[3]=Ze,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=pt,x[1]=Mt,x[2]=Ke,x[3]=Ze,F.clearBufferiv(F.COLOR,0,x))}else J|=F.COLOR_BUFFER_BIT}q&&(J|=F.DEPTH_BUFFER_BIT),j&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",E,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",B,!1),De.dispose(),ut.dispose(),ve.dispose(),P.dispose(),K.dispose(),ae.dispose(),Rt.dispose(),V.dispose(),Xe.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",$e),ie.removeEventListener("sessionend",Et),tt.stop()};function E(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let L=Oe.autoReset,q=Ve.enabled,j=Ve.autoUpdate,J=Ve.needsUpdate,$=Ve.type;Ce(),Oe.autoReset=L,Ve.enabled=q,Ve.autoUpdate=j,Ve.needsUpdate=J,Ve.type=$}function B(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function H(L){let q=L.target;q.removeEventListener("dispose",H),G(q)}function G(L){Z(L),ve.remove(L)}function Z(L){let q=ve.get(L).programs;q!==void 0&&(q.forEach(function(j){Xe.releaseProgram(j)}),L.isShaderMaterial&&Xe.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,j,J,$,Ee){q===null&&(q=st);let ke=$.isMesh&&$.matrixWorld.determinant()<0,Ye=Bn(L,q,j,J,$);le.setMaterial(J,ke);let Ze=j.index,pt=1;if(J.wireframe===!0){if(Ze=he.getWireframeAttribute(j),Ze===void 0)return;pt=2}let Mt=j.drawRange,Ke=j.attributes.position,Bt=Mt.start*pt,nn=(Mt.start+Mt.count)*pt;Ee!==null&&(Bt=Math.max(Bt,Ee.start*pt),nn=Math.min(nn,(Ee.start+Ee.count)*pt)),Ze!==null?(Bt=Math.max(Bt,0),nn=Math.min(nn,Ze.count)):Ke!=null&&(Bt=Math.max(Bt,0),nn=Math.min(nn,Ke.count));let on=nn-Bt;if(on<0||on===1/0)return;Rt.setup($,J,Ye,j,Ze);let pi,Ot=Le;if(Ze!==null&&(pi=re.get(Ze),Ot=lt,Ot.setIndex(pi)),$.isMesh)J.wireframe===!0?(le.setLineWidth(J.wireframeLinewidth*ge()),Ot.setMode(F.LINES)):Ot.setMode(F.TRIANGLES);else if($.isLine){let je=J.linewidth;je===void 0&&(je=1),le.setLineWidth(je*ge()),$.isLineSegments?Ot.setMode(F.LINES):$.isLineLoop?Ot.setMode(F.LINE_LOOP):Ot.setMode(F.LINE_STRIP)}else $.isPoints?Ot.setMode(F.POINTS):$.isSprite&&Ot.setMode(F.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ot.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Ot.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let je=$._multiDrawStarts,Ds=$._multiDrawCounts,kt=$._multiDrawCount,Qi=Ze?re.get(Ze).bytesPerElement:1,So=ve.get(J).currentProgram.getUniforms();for(let Ci=0;Ci<kt;Ci++)So.setValue(F,"_gl_DrawID",Ci),Ot.render(je[Ci]/Qi,Ds[Ci])}else if($.isInstancedMesh)Ot.renderInstances(Bt,on,$.count);else if(j.isInstancedBufferGeometry){let je=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ds=Math.min(j.instanceCount,je);Ot.renderInstances(Bt,on,Ds)}else Ot.render(Bt,on)};function Q(L,q,j){L.transparent===!0&&L.side===yt&&L.forceSinglePass===!1?(L.side=bn,L.needsUpdate=!0,dt(L,q,j),L.side=hi,L.needsUpdate=!0,dt(L,q,j),L.side=yt):dt(L,q,j)}this.compile=function(L,q,j=null){j===null&&(j=L),m=ut.get(j),m.init(q),v.push(m),j.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),L!==j&&L.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let J=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ee=$.material;if(Ee)if(Array.isArray(Ee))for(let ke=0;ke<Ee.length;ke++){let Ye=Ee[ke];Q(Ye,j,$),J.add(Ye)}else Q(Ee,j,$),J.add(Ee)}),v.pop(),m=null,J},this.compileAsync=function(L,q,j=null){let J=this.compile(L,q,j);return new Promise($=>{function Ee(){if(J.forEach(function(ke){ve.get(ke).currentProgram.isReady()&&J.delete(ke)}),J.size===0){$(L);return}setTimeout(Ee,10)}se.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Te=null;function ye(L){Te&&Te(L)}function $e(){tt.stop()}function Et(){tt.start()}let tt=new kx;tt.setAnimationLoop(ye),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(L){Te=L,ie.setAnimationLoop(L),L===null?tt.stop():tt.start()},ie.addEventListener("sessionstart",$e),ie.addEventListener("sessionend",Et),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(q),q=ie.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,q,A),m=ut.get(L,v.length),m.init(q),v.push(m),Ne.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),te.setFromProjectionMatrix(Ne),Me=this.localClippingEnabled,fe=me.init(this.clippingPlanes,Me),p=De.get(L,_.length),p.init(),_.push(p),ie.enabled===!0&&ie.isPresenting===!0){let Ee=y.xr.getDepthSensingMesh();Ee!==null&&Ge(Ee,q,-1/0,y.sortObjects)}Ge(L,q,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(X,ne),ce=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ce&&He.addToRenderList(p,L),this.info.render.frame++,fe===!0&&me.beginShadows();let j=m.state.shadowsArray;Ve.render(j,L,q),fe===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,$=p.transmissive;if(m.setupLights(),q.isArrayCamera){let Ee=q.cameras;if($.length>0)for(let ke=0,Ye=Ee.length;ke<Ye;ke++){let Ze=Ee[ke];Zt(J,$,L,Ze)}ce&&He.render(L);for(let ke=0,Ye=Ee.length;ke<Ye;ke++){let Ze=Ee[ke];ft(p,L,Ze,Ze.viewport)}}else $.length>0&&Zt(J,$,L,q),ce&&He.render(L),ft(p,L,q);A!==null&&(N.updateMultisampleRenderTarget(A),N.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(y,L,q),Rt.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],fe===!0&&me.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Ge(L,q,j,J){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||te.intersectsSprite(L)){J&&ze.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ne);let ke=ae.update(L),Ye=L.material;Ye.visible&&p.push(L,ke,Ye,j,ze.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||te.intersectsObject(L))){let ke=ae.update(L),Ye=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ze.copy(L.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ze.copy(ke.boundingSphere.center)),ze.applyMatrix4(L.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ye)){let Ze=ke.groups;for(let pt=0,Mt=Ze.length;pt<Mt;pt++){let Ke=Ze[pt],Bt=Ye[Ke.materialIndex];Bt&&Bt.visible&&p.push(L,ke,Bt,j,ze.z,Ke)}}else Ye.visible&&p.push(L,ke,Ye,j,ze.z,null)}}let Ee=L.children;for(let ke=0,Ye=Ee.length;ke<Ye;ke++)Ge(Ee[ke],q,j,J)}function ft(L,q,j,J){let $=L.opaque,Ee=L.transmissive,ke=L.transparent;m.setupLightsView(j),fe===!0&&me.setGlobalState(y.clippingPlanes,j),J&&le.viewport(R.copy(J)),$.length>0&&Kt($,q,j),Ee.length>0&&Kt(Ee,q,j),ke.length>0&&Kt(ke,q,j),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Zt(L,q,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Jt(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?$t:ii,minFilter:qr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let Ee=m.state.transmissionRenderTarget[J.id],ke=J.viewport||R;Ee.setSize(ke.z,ke.w);let Ye=y.getRenderTarget();y.setRenderTarget(Ee),y.getClearColor(O),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),ce&&He.render(j);let Ze=y.toneMapping;y.toneMapping=ps;let pt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),fe===!0&&me.setGlobalState(y.clippingPlanes,J),Kt(L,j,J),N.updateMultisampleRenderTarget(Ee),N.updateRenderTargetMipmap(Ee),se.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Ke=0,Bt=q.length;Ke<Bt;Ke++){let nn=q[Ke],on=nn.object,pi=nn.geometry,Ot=nn.material,je=nn.group;if(Ot.side===yt&&on.layers.test(J.layers)){let Ds=Ot.side;Ot.side=bn,Ot.needsUpdate=!0,jn(on,j,J,pi,Ot,je),Ot.side=Ds,Ot.needsUpdate=!0,Mt=!0}}Mt===!0&&(N.updateMultisampleRenderTarget(Ee),N.updateRenderTargetMipmap(Ee))}y.setRenderTarget(Ye),y.setClearColor(O,Y),pt!==void 0&&(J.viewport=pt),y.toneMapping=Ze}function Kt(L,q,j){let J=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Ee=L.length;$<Ee;$++){let ke=L[$],Ye=ke.object,Ze=ke.geometry,pt=J===null?ke.material:J,Mt=ke.group;Ye.layers.test(j.layers)&&jn(Ye,q,j,Ze,pt,Mt)}}function jn(L,q,j,J,$,Ee){L.onBeforeRender(y,q,j,J,$,Ee),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(y,q,j,J,L,Ee),$.transparent===!0&&$.side===yt&&$.forceSinglePass===!1?($.side=bn,$.needsUpdate=!0,y.renderBufferDirect(j,q,J,$,L,Ee),$.side=hi,$.needsUpdate=!0,y.renderBufferDirect(j,q,J,$,L,Ee),$.side=yt):y.renderBufferDirect(j,q,J,$,L,Ee),L.onAfterRender(y,q,j,J,$,Ee)}function dt(L,q,j){q.isScene!==!0&&(q=st);let J=ve.get(L),$=m.state.lights,Ee=m.state.shadowsArray,ke=$.state.version,Ye=Xe.getParameters(L,$.state,Ee,q,j),Ze=Xe.getProgramCacheKey(Ye),pt=J.programs;J.environment=L.isMeshStandardMaterial?q.environment:null,J.fog=q.fog,J.envMap=(L.isMeshStandardMaterial?K:P).get(L.envMap||J.environment),J.envMapRotation=J.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,pt===void 0&&(L.addEventListener("dispose",H),pt=new Map,J.programs=pt);let Mt=pt.get(Ze);if(Mt!==void 0){if(J.currentProgram===Mt&&J.lightsStateVersion===ke)return fn(L,Ye),Mt}else Ye.uniforms=Xe.getUniforms(L),L.onBeforeCompile(Ye,y),Mt=Xe.acquireProgram(Ye,Ze),pt.set(Ze,Mt),J.uniforms=Ye.uniforms;let Ke=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ke.clippingPlanes=me.uniform),fn(L,Ye),J.needsLights=nl(L),J.lightsStateVersion=ke,J.needsLights&&(Ke.ambientLightColor.value=$.state.ambient,Ke.lightProbe.value=$.state.probe,Ke.directionalLights.value=$.state.directional,Ke.directionalLightShadows.value=$.state.directionalShadow,Ke.spotLights.value=$.state.spot,Ke.spotLightShadows.value=$.state.spotShadow,Ke.rectAreaLights.value=$.state.rectArea,Ke.ltc_1.value=$.state.rectAreaLTC1,Ke.ltc_2.value=$.state.rectAreaLTC2,Ke.pointLights.value=$.state.point,Ke.pointLightShadows.value=$.state.pointShadow,Ke.hemisphereLights.value=$.state.hemi,Ke.directionalShadowMap.value=$.state.directionalShadowMap,Ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ke.spotShadowMap.value=$.state.spotShadowMap,Ke.spotLightMatrix.value=$.state.spotLightMatrix,Ke.spotLightMap.value=$.state.spotLightMap,Ke.pointShadowMap.value=$.state.pointShadowMap,Ke.pointShadowMatrix.value=$.state.pointShadowMatrix),J.currentProgram=Mt,J.uniformsList=null,Mt}function jt(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=Yo.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function fn(L,q){let j=ve.get(L);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function Bn(L,q,j,J,$){q.isScene!==!0&&(q=st),N.resetTextureUnits();let Ee=q.fog,ke=J.isMeshStandardMaterial?q.environment:null,Ye=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:fa,Ze=(J.isMeshStandardMaterial?K:P).get(J.envMap||ke),pt=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Mt=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ke=!!j.morphAttributes.position,Bt=!!j.morphAttributes.normal,nn=!!j.morphAttributes.color,on=ps;J.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(on=y.toneMapping);let pi=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ot=pi!==void 0?pi.length:0,je=ve.get(J),Ds=m.state.lights;if(fe===!0&&(Me===!0||L!==M)){let Oi=L===M&&J.id===b;me.setState(J,L,Oi)}let kt=!1;J.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Ds.state.version||je.outputColorSpace!==Ye||$.isBatchedMesh&&je.batching===!1||!$.isBatchedMesh&&je.batching===!0||$.isBatchedMesh&&je.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&je.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&je.instancing===!1||!$.isInstancedMesh&&je.instancing===!0||$.isSkinnedMesh&&je.skinning===!1||!$.isSkinnedMesh&&je.skinning===!0||$.isInstancedMesh&&je.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&je.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&je.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&je.instancingMorph===!1&&$.morphTexture!==null||je.envMap!==Ze||J.fog===!0&&je.fog!==Ee||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==me.numPlanes||je.numIntersection!==me.numIntersection)||je.vertexAlphas!==pt||je.vertexTangents!==Mt||je.morphTargets!==Ke||je.morphNormals!==Bt||je.morphColors!==nn||je.toneMapping!==on||je.morphTargetsCount!==Ot)&&(kt=!0):(kt=!0,je.__version=J.version);let Qi=je.currentProgram;kt===!0&&(Qi=dt(J,q,$));let So=!1,Ci=!1,il=!1,an=Qi.getUniforms(),us=je.uniforms;if(le.useProgram(Qi.program)&&(So=!0,Ci=!0,il=!0),J.id!==b&&(b=J.id,Ci=!0),So||M!==L){le.buffers.depth.getReversed()?(ue.copy(L.projectionMatrix),Ab(ue),Rb(ue),an.setValue(F,"projectionMatrix",ue)):an.setValue(F,"projectionMatrix",L.projectionMatrix),an.setValue(F,"viewMatrix",L.matrixWorldInverse);let Qs=an.map.cameraPosition;Qs!==void 0&&Qs.setValue(F,Se.setFromMatrixPosition(L.matrixWorld)),xe.logarithmicDepthBuffer&&an.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&an.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),M!==L&&(M=L,Ci=!0,il=!0)}if($.isSkinnedMesh){an.setOptional(F,$,"bindMatrix"),an.setOptional(F,$,"bindMatrixInverse");let Oi=$.skeleton;Oi&&(Oi.boneTexture===null&&Oi.computeBoneTexture(),an.setValue(F,"boneTexture",Oi.boneTexture,N))}$.isBatchedMesh&&(an.setOptional(F,$,"batchingTexture"),an.setValue(F,"batchingTexture",$._matricesTexture,N),an.setOptional(F,$,"batchingIdTexture"),an.setValue(F,"batchingIdTexture",$._indirectTexture,N),an.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&an.setValue(F,"batchingColorTexture",$._colorsTexture,N));let sl=j.morphAttributes;if((sl.position!==void 0||sl.normal!==void 0||sl.color!==void 0)&&Je.update($,j,Qi),(Ci||je.receiveShadow!==$.receiveShadow)&&(je.receiveShadow=$.receiveShadow,an.setValue(F,"receiveShadow",$.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(us.envMap.value=Ze,us.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&q.environment!==null&&(us.envMapIntensity.value=q.environmentIntensity),Ci&&(an.setValue(F,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&cs(us,il),Ee&&J.fog===!0&&Ae.refreshFogUniforms(us,Ee),Ae.refreshMaterialUniforms(us,J,z,W,m.state.transmissionRenderTarget[L.id]),Yo.upload(F,jt(je),us,N)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Yo.upload(F,jt(je),us,N),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&an.setValue(F,"center",$.center),an.setValue(F,"modelViewMatrix",$.modelViewMatrix),an.setValue(F,"normalMatrix",$.normalMatrix),an.setValue(F,"modelMatrix",$.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Oi=J.uniformsGroups;for(let Qs=0,er=Oi.length;Qs<er;Qs++){let ag=Oi[Qs];V.update(ag,Qi),V.bind(ag,Qi)}}return Qi}function cs(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function nl(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,q,j){ve.get(L.texture).__webglTexture=q,ve.get(L.depthTexture).__webglTexture=j;let J=ve.get(L);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,q){let j=ve.get(L);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,j=0){A=L,S=q,T=j;let J=!0,$=null,Ee=!1,ke=!1;if(L){let Ze=ve.get(L);if(Ze.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(F.FRAMEBUFFER,null),J=!1;else if(Ze.__webglFramebuffer===void 0)N.setupRenderTarget(L);else if(Ze.__hasExternalTextures)N.rebindTextures(L,ve.get(L.texture).__webglTexture,ve.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ke=L.depthTexture;if(Ze.__boundDepthTexture!==Ke){if(Ke!==null&&ve.has(Ke)&&(L.width!==Ke.image.width||L.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(L)}}let pt=L.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(ke=!0);let Mt=ve.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Mt[q])?$=Mt[q][j]:$=Mt[q],Ee=!0):L.samples>0&&N.useMultisampledRTT(L)===!1?$=ve.get(L).__webglMultisampledFramebuffer:Array.isArray(Mt)?$=Mt[j]:$=Mt,R.copy(L.viewport),C.copy(L.scissor),U=L.scissorTest}else R.copy(de).multiplyScalar(z).floor(),C.copy(Ie).multiplyScalar(z).floor(),U=We;if(le.bindFramebuffer(F.FRAMEBUFFER,$)&&J&&le.drawBuffers(L,$),le.viewport(R),le.scissor(C),le.setScissorTest(U),Ee){let Ze=ve.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ze.__webglTexture,j)}else if(ke){let Ze=ve.get(L.texture),pt=q||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.__webglTexture,j||0,pt)}b=-1},this.readRenderTargetPixels=function(L,q,j,J,$,Ee,ke){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(Ye=Ye[ke]),Ye){le.bindFramebuffer(F.FRAMEBUFFER,Ye);try{let Ze=L.texture,pt=Ze.format,Mt=Ze.type;if(!xe.textureFormatReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-J&&j>=0&&j<=L.height-$&&F.readPixels(q,j,J,$,et.convert(pt),et.convert(Mt),Ee)}finally{let Ze=A!==null?ve.get(A).__webglFramebuffer:null;le.bindFramebuffer(F.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,q,j,J,$,Ee,ke){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(Ye=Ye[ke]),Ye){let Ze=L.texture,pt=Ze.format,Mt=Ze.type;if(!xe.textureFormatReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=L.width-J&&j>=0&&j<=L.height-$){le.bindFramebuffer(F.FRAMEBUFFER,Ye);let Ke=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ke),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),F.readPixels(q,j,J,$,et.convert(pt),et.convert(Mt),0);let Bt=A!==null?ve.get(A).__webglFramebuffer:null;le.bindFramebuffer(F.FRAMEBUFFER,Bt);let nn=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Eb(F,nn,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ke),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.deleteBuffer(Ke),F.deleteSync(nn),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,q=null,j=0){L.isTexture!==!0&&(gl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,L=arguments[1]);let J=Math.pow(2,-j),$=Math.floor(L.image.width*J),Ee=Math.floor(L.image.height*J),ke=q!==null?q.x:0,Ye=q!==null?q.y:0;N.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,ke,Ye,$,Ee),le.unbindTexture()},this.copyTextureToTexture=function(L,q,j=null,J=null,$=0){L.isTexture!==!0&&(gl("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,L=arguments[1],q=arguments[2],$=arguments[3]||0,j=null);let Ee,ke,Ye,Ze,pt,Mt,Ke,Bt,nn,on=L.isCompressedTexture?L.mipmaps[$]:L.image;j!==null?(Ee=j.max.x-j.min.x,ke=j.max.y-j.min.y,Ye=j.isBox3?j.max.z-j.min.z:1,Ze=j.min.x,pt=j.min.y,Mt=j.isBox3?j.min.z:0):(Ee=on.width,ke=on.height,Ye=on.depth||1,Ze=0,pt=0,Mt=0),J!==null?(Ke=J.x,Bt=J.y,nn=J.z):(Ke=0,Bt=0,nn=0);let pi=et.convert(q.format),Ot=et.convert(q.type),je;q.isData3DTexture?(N.setTexture3D(q,0),je=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(N.setTexture2DArray(q,0),je=F.TEXTURE_2D_ARRAY):(N.setTexture2D(q,0),je=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);let Ds=F.getParameter(F.UNPACK_ROW_LENGTH),kt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Qi=F.getParameter(F.UNPACK_SKIP_PIXELS),So=F.getParameter(F.UNPACK_SKIP_ROWS),Ci=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,on.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,on.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,pt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Mt);let il=L.isDataArrayTexture||L.isData3DTexture,an=q.isDataArrayTexture||q.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let us=ve.get(L),sl=ve.get(q),Oi=ve.get(us.__renderTarget),Qs=ve.get(sl.__renderTarget);le.bindFramebuffer(F.READ_FRAMEBUFFER,Oi.__webglFramebuffer),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,Qs.__webglFramebuffer);for(let er=0;er<Ye;er++)il&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.get(L).__webglTexture,$,Mt+er),L.isDepthTexture?(an&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.get(q).__webglTexture,$,nn+er),F.blitFramebuffer(Ze,pt,Ee,ke,Ke,Bt,Ee,ke,F.DEPTH_BUFFER_BIT,F.NEAREST)):an?F.copyTexSubImage3D(je,$,Ke,Bt,nn+er,Ze,pt,Ee,ke):F.copyTexSubImage2D(je,$,Ke,Bt,nn+er,Ze,pt,Ee,ke);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else an?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(je,$,Ke,Bt,nn,Ee,ke,Ye,pi,Ot,on.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(je,$,Ke,Bt,nn,Ee,ke,Ye,pi,on.data):F.texSubImage3D(je,$,Ke,Bt,nn,Ee,ke,Ye,pi,Ot,on):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,$,Ke,Bt,Ee,ke,pi,Ot,on.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,$,Ke,Bt,on.width,on.height,pi,on.data):F.texSubImage2D(F.TEXTURE_2D,$,Ke,Bt,Ee,ke,pi,Ot,on);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ds),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,kt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Qi),F.pixelStorei(F.UNPACK_SKIP_ROWS,So),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ci),$===0&&q.generateMipmaps&&F.generateMipmap(je),le.unbindTexture()},this.copyTextureToTexture3D=function(L,q,j=null,J=null,$=0){return L.isTexture!==!0&&(gl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,J=arguments[1]||null,L=arguments[2],q=arguments[3],$=arguments[4]||0),gl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,q,j,J,$)},this.initRenderTarget=function(L){ve.get(L).__webglFramebuffer===void 0&&N.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?N.setTextureCube(L,0):L.isData3DTexture?N.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?N.setTexture2DArray(L,0):N.setTexture2D(L,0),le.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,le.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var Su=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gs=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vs,this.environmentIntensity=1,this.environmentRotation=new vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Up=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yp,this.updateRanges=[],this.version=0,this.uuid=ms()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},li=new I,Tu=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=is(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=is(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=is(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=is(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=is(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},El=class extends ys{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ko,cl=new I,zo=new I,Ho=new I,Vo=new oe,ul=new oe,Wx=new Ue,Jc=new I,hl=new I,Qc=new I,ox=new oe,Rd=new oe,ax=new oe,Eu=class extends On{constructor(e=new El){if(super(),this.isSprite=!0,this.type="Sprite",ko===void 0){ko=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Up(t,5);ko.setIndex([0,1,2,0,2,3]),ko.setAttribute("position",new Tu(i,3,0,!1)),ko.setAttribute("uv",new Tu(i,2,3,!1))}this.geometry=ko,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zo.setFromMatrixScale(this.matrixWorld),Wx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ho.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zo.multiplyScalar(-Ho.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;eu(Jc.set(-.5,-.5,0),Ho,o,zo,s,r),eu(hl.set(.5,-.5,0),Ho,o,zo,s,r),eu(Qc.set(.5,.5,0),Ho,o,zo,s,r),ox.set(0,0),Rd.set(1,0),ax.set(1,1);let a=e.ray.intersectTriangle(Jc,hl,Qc,!1,cl);if(a===null&&(eu(hl.set(-.5,.5,0),Ho,o,zo,s,r),Rd.set(0,1),a=e.ray.intersectTriangle(Jc,Qc,hl,!1,cl),a===null))return;let l=e.ray.origin.distanceTo(cl);l<e.near||l>e.far||t.push({distance:l,point:cl.clone(),uv:ui.getInterpolation(cl,Jc,hl,Qc,ox,Rd,ax,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function eu(n,e,t,i,s,r){Vo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ul.x=r*Vo.x-s*Vo.y,ul.y=s*Vo.x+r*Vo.y):ul.copy(Vo),n.copy(e),n.x+=ul.x,n.y+=ul.y,n.applyMatrix4(Wx)}var Ct=class extends gi{constructor(e=null,t=1,i=1,s,r,o,a,l,c=rt,u=rt,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Au=class extends At{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Go=new Ue,lx=new Ue,tu=[],cx=new pn,ST=new Ue,fl=new _e,dl=new xs,ra=class extends _e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Au(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ST)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Go),cx.copy(e.boundingBox).applyMatrix4(Go),this.boundingBox.union(cx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Go),dl.copy(e.boundingSphere).applyMatrix4(Go),this.boundingSphere.union(dl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(fl.geometry=this.geometry,fl.material=this.material,fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dl.copy(this.boundingSphere),dl.applyMatrix4(i),e.ray.intersectsSphere(dl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Go),lx.multiplyMatrices(i,Go),fl.matrixWorld=lx,fl.raycast(e,tu);for(let o=0,a=tu.length;o<a;o++){let l=tu[o];l.instanceId=r,l.object=this,t.push(l)}tu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Au(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ct(new Float32Array(s*this.count),s,this.count,_s,wt));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Al=class extends ys{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ru=new I,Cu=new I,ux=new Ue,pl=new wl,nu=new xs,Cd=new I,hx=new I,Bp=class extends On{constructor(e=new St,t=new Al){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ru.fromBufferAttribute(t,s-1),Cu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ru.distanceTo(Cu);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nu.copy(i.boundingSphere),nu.applyMatrix4(s),nu.radius+=r,e.ray.intersectsSphere(nu)===!1)return;ux.copy(s).invert(),pl.copy(e.ray).applyMatrix4(ux);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=u.getX(x),_=u.getX(x+1),v=iu(this,e,pl,l,m,_);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(d),m=iu(this,e,pl,l,x,p);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=iu(this,e,pl,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=iu(this,e,pl,l,g-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function iu(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Ru.fromBufferAttribute(o,s),Cu.fromBufferAttribute(o,r),t.distanceSqToSegment(Ru,Cu,Cd,hx)>i)return;Cd.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Cd);if(!(l<e.near||l>e.far))return{distance:l,point:hx.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var fx=new I,dx=new I,Pu=class extends Bp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)fx.fromBufferAttribute(t,s),dx.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+fx.distanceTo(dx);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ws=class extends gi{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new oe:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],r=[],o=[],a=new I,l=new Ue;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(An(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(An(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rl=class extends Hi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Op=class extends Rl{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function y0(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var su=new I,Pd=new y0,Id=new y0,Dd=new y0,kp=class extends Hi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(su.subVectors(s[0],s[1]).add(s[0]),c=su);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(su.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=su),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Pd.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,x,p),Id.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,x,p),Dd.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Pd.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Id.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Dd.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Pd.calc(l),Id.calc(l),Dd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function px(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function TT(n,e){let t=1-n;return t*t*e}function ET(n,e){return 2*(1-n)*n*e}function AT(n,e){return n*n*e}function bl(n,e,t,i){return TT(n,e)+ET(n,t)+AT(n,i)}function RT(n,e){let t=1-n;return t*t*t*e}function CT(n,e){let t=1-n;return 3*t*t*n*e}function PT(n,e){return 3*(1-n)*n*n*e}function IT(n,e){return n*n*n*e}function Ml(n,e,t,i,s){return RT(n,e)+CT(n,t)+PT(n,i)+IT(n,s)}var Iu=class extends Hi{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ml(e,s.x,r.x,o.x,a.x),Ml(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zp=class extends Hi{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ml(e,s.x,r.x,o.x,a.x),Ml(e,s.y,r.y,o.y,a.y),Ml(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Du=class extends Hi{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hp=class extends Hi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lu=class extends Hi{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(bl(e,s.x,r.x,o.x),bl(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vp=class extends Hi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(bl(e,s.x,r.x,o.x),bl(e,s.y,r.y,o.y),bl(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fu=class extends Hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(px(a,l.x,c.x,u.x,f.x),px(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},Gp=Object.freeze({__proto__:null,ArcCurve:Op,CatmullRomCurve3:kp,CubicBezierCurve:Iu,CubicBezierCurve3:zp,EllipseCurve:Rl,LineCurve:Du,LineCurve3:Hp,QuadraticBezierCurve:Lu,QuadraticBezierCurve3:Vp,SplineCurve:Fu}),Wp=class extends Hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gp[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Gp[s.type]().fromJSON(s))}return this}},Nu=class extends Wp{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Du(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Lu(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Iu(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Fu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Rl(e,t,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var _t=class n extends St{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],g=0,x=[],p=i/2,m=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2));function _(){let y=new I,w=new I,S=0,T=(t-e)/i;for(let A=0;A<=r;A++){let b=[],M=A/r,R=M*(t-e)+e;for(let C=0;C<=s;C++){let U=C/s,O=U*l+a,Y=Math.sin(O),k=Math.cos(O);w.x=R*Y,w.y=-M*i+p,w.z=R*k,f.push(w.x,w.y,w.z),y.set(Y,T,k).normalize(),h.push(y.x,y.y,y.z),d.push(U,1-M),b.push(g++)}x.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let M=x[b][A],R=x[b+1][A],C=x[b+1][A+1],U=x[b][A+1];(e>0||b!==0)&&(u.push(M,R,U),S+=3),(t>0||b!==r-1)&&(u.push(R,C,U),S+=3)}c.addGroup(m,S,0),m+=S}function v(y){let w=g,S=new oe,T=new I,A=0,b=y===!0?e:t,M=y===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,p*M,0),h.push(0,M,0),d.push(.5,.5),g++;let R=g;for(let C=0;C<=s;C++){let O=C/s*l+a,Y=Math.cos(O),k=Math.sin(O);T.x=b*k,T.y=p*M,T.z=b*Y,f.push(T.x,T.y,T.z),h.push(0,M,0),S.x=Y*.5+.5,S.y=k*.5*M+.5,d.push(S.x,S.y),g++}for(let C=0;C<s;C++){let U=w+C,O=R+C;y===!0?u.push(O,O+1,U):u.push(O+1,O,U),A+=3}c.addGroup(m,A,y===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oa=class n extends _t{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xp=class n extends St{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new I,y=new I,w=new I;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],y),d(t[S+2],w),l(v,y,w,_)}function l(_,v,y,w){let S=w+1,T=[];for(let A=0;A<=S;A++){T[A]=[];let b=_.clone().lerp(y,A/S),M=v.clone().lerp(y,A/S),R=S-A;for(let C=0;C<=R;C++)C===0&&A===S?T[A][C]=b:T[A][C]=b.clone().lerp(M,C/R)}for(let A=0;A<S;A++)for(let b=0;b<2*(S-A)-1;b++){let M=Math.floor(b/2);b%2===0?(h(T[A][M+1]),h(T[A+1][M]),h(T[A][M])):(h(T[A][M+1]),h(T[A+1][M+1]),h(T[A+1][M]))}}function c(_){let v=new I;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function u(){let _=new I;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=p(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;o.push(y,1-w)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],w=o[_+4],S=Math.max(v,y,w),T=Math.min(v,y,w);S>.9&&T<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let _=new I,v=new I,y=new I,w=new I,S=new oe,T=new oe,A=new oe;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),w.copy(_).add(v).add(y).divideScalar(3);let R=p(w);x(S,M+0,_,R),x(T,M+2,v,R),x(A,M+4,y,R)}}function x(_,v,y,w){w<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=w/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var hr=class extends Nu{constructor(e){super(e),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Nu().fromJSON(s))}return this}},DT={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Xx(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,f,h,d;if(i&&(r=BT(n,e,r,t)),n.length>80*t){a=c=n[0],l=u=n[1];for(let g=t;g<s;g+=t)f=n[g],h=n[g+1],f<a&&(a=f),h<l&&(l=h),f>c&&(c=f),h>u&&(u=h);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return Cl(r,o,t,a,l,d,0),o}};function Xx(n,e,t,i,s){let r,o;if(s===YT(n,e,t,i)>0)for(r=e;r<t;r+=i)o=mx(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=mx(r,n[r],n[r+1],o);return o&&eh(o,o.next)&&(Il(o),o=o.next),o}function Yr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(eh(t,t.next)||gn(t.prev,t,t.next)===0)){if(Il(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Cl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&VT(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?FT(n,i,s,r):LT(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Il(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=NT(Yr(n),e,t),Cl(n,e,t,i,s,r,2)):o===2&&UT(n,e,t,i,s,r):Cl(Yr(n),e,t,i,s,r,1);break}}}function LT(n){let e=n.prev,t=n,i=n.next;if(gn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,h=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&Xo(s,a,r,l,o,c,g.x,g.y)&&gn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function FT(n,e,t,i){let s=n.prev,r=n,o=n.next;if(gn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=a<l?a<c?a:c:l<c?l:c,g=u<f?u<h?u:h:f<h?f:h,x=a>l?a>c?a:c:l>c?l:c,p=u>f?u>h?u:h:f>h?f:h,m=qp(d,g,e,t,i),_=qp(x,p,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Xo(a,u,l,f,c,h,v.x,v.y)&&gn(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Xo(a,u,l,f,c,h,y.x,y.y)&&gn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Xo(a,u,l,f,c,h,v.x,v.y)&&gn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Xo(a,u,l,f,c,h,y.x,y.y)&&gn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function NT(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!eh(s,r)&&qx(s,i,i.next,r)&&Pl(s,r)&&Pl(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Il(i),Il(i.next),i=n=r),i=i.next}while(i!==n);return Yr(i)}function UT(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&XT(o,a)){let l=$x(o,a);o=Yr(o,o.next),l=Yr(l,l.next),Cl(o,e,t,i,s,r,0),Cl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function BT(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Xx(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(WT(c));for(s.sort(OT),r=0;r<s.length;r++)t=kT(s[r],t);return t}function OT(n,e){return n.x-e.x}function kT(n,e){let t=zT(n,e);if(!t)return e;let i=$x(t,n);return Yr(i,i.next),Yr(t,t.next)}function zT(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>i&&(i=h,s=t.x<t.next.x?t:t.next,h===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,f;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Xo(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Pl(t,n)&&(f<u||f===u&&(t.x>s.x||t.x===s.x&&HT(s,t)))&&(s=t,u=f)),t=t.next;while(t!==a);return s}function HT(n,e){return gn(n.prev,n,e.prev)<0&&gn(e.next,n,n.next)<0}function VT(n,e,t,i){let s=n;do s.z===0&&(s.z=qp(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,GT(s)}function GT(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function qp(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function WT(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Xo(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function XT(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!qT(n,e)&&(Pl(n,e)&&Pl(e,n)&&$T(n,e)&&(gn(n.prev,n,e.prev)||gn(n,e.prev,e))||eh(n,e)&&gn(n.prev,n,n.next)>0&&gn(e.prev,e,e.next)>0)}function gn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function eh(n,e){return n.x===e.x&&n.y===e.y}function qx(n,e,t,i){let s=ou(gn(n,e,t)),r=ou(gn(n,e,i)),o=ou(gn(t,i,n)),a=ou(gn(t,i,e));return!!(s!==r&&o!==a||s===0&&ru(n,t,e)||r===0&&ru(n,i,e)||o===0&&ru(t,n,i)||a===0&&ru(t,e,i))}function ru(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ou(n){return n>0?1:n<0?-1:0}function qT(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&qx(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Pl(n,e){return gn(n.prev,n,n.next)<0?gn(n,e,n.next)>=0&&gn(n,n.prev,e)>=0:gn(n,e,n.prev)<0||gn(n,n.next,e)<0}function $T(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function $x(n,e){let t=new $p(n.i,n.x,n.y),i=new $p(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function mx(n,e,t,i){let s=new $p(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $p(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function YT(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ar=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];gx(e),xx(i,e);let o=e.length;t.forEach(gx);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,xx(i,t[l]);let a=DT.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function gx(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function xx(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Uu=class n extends St{constructor(e=new hr([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:ZT,v,y=!1,w,S,T,A;m&&(v=m.getSpacedPoints(u),y=!0,h=!1,w=m.computeFrenetFrames(u,!1),S=new I,T=new I,A=new I),h||(p=0,d=0,g=0,x=0);let b=a.extractPoints(c),M=b.shape,R=b.holes;if(!ar.isClockWise(M)){M=M.reverse();for(let ce=0,ge=R.length;ce<ge;ce++){let F=R[ce];ar.isClockWise(F)&&(R[ce]=F.reverse())}}let U=ar.triangulateShape(M,R),O=M;for(let ce=0,ge=R.length;ce<ge;ce++){let F=R[ce];M=M.concat(F)}function Y(ce,ge,F){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ge,F)}let k=M.length,W=U.length;function z(ce,ge,F){let pe,se,xe,le=ce.x-ge.x,Oe=ce.y-ge.y,ve=F.x-ce.x,N=F.y-ce.y,P=le*le+Oe*Oe,K=le*N-Oe*ve;if(Math.abs(K)>Number.EPSILON){let re=Math.sqrt(P),he=Math.sqrt(ve*ve+N*N),ae=ge.x-Oe/re,Xe=ge.y+le/re,Ae=F.x-N/he,De=F.y+ve/he,ut=((Ae-ae)*N-(De-Xe)*ve)/(le*N-Oe*ve);pe=ae+le*ut-ce.x,se=Xe+Oe*ut-ce.y;let me=pe*pe+se*se;if(me<=2)return new oe(pe,se);xe=Math.sqrt(me/2)}else{let re=!1;le>Number.EPSILON?ve>Number.EPSILON&&(re=!0):le<-Number.EPSILON?ve<-Number.EPSILON&&(re=!0):Math.sign(Oe)===Math.sign(N)&&(re=!0),re?(pe=-Oe,se=le,xe=Math.sqrt(P)):(pe=le,se=Oe,xe=Math.sqrt(P/2))}return new oe(pe/xe,se/xe)}let X=[];for(let ce=0,ge=O.length,F=ge-1,pe=ce+1;ce<ge;ce++,F++,pe++)F===ge&&(F=0),pe===ge&&(pe=0),X[ce]=z(O[ce],O[F],O[pe]);let ne=[],de,Ie=X.concat();for(let ce=0,ge=R.length;ce<ge;ce++){let F=R[ce];de=[];for(let pe=0,se=F.length,xe=se-1,le=pe+1;pe<se;pe++,xe++,le++)xe===se&&(xe=0),le===se&&(le=0),de[pe]=z(F[pe],F[xe],F[le]);ne.push(de),Ie=Ie.concat(de)}for(let ce=0;ce<p;ce++){let ge=ce/p,F=d*Math.cos(ge*Math.PI/2),pe=g*Math.sin(ge*Math.PI/2)+x;for(let se=0,xe=O.length;se<xe;se++){let le=Y(O[se],X[se],pe);ue(le.x,le.y,-F)}for(let se=0,xe=R.length;se<xe;se++){let le=R[se];de=ne[se];for(let Oe=0,ve=le.length;Oe<ve;Oe++){let N=Y(le[Oe],de[Oe],pe);ue(N.x,N.y,-F)}}}let We=g+x;for(let ce=0;ce<k;ce++){let ge=h?Y(M[ce],Ie[ce],We):M[ce];y?(T.copy(w.normals[0]).multiplyScalar(ge.x),S.copy(w.binormals[0]).multiplyScalar(ge.y),A.copy(v[0]).add(T).add(S),ue(A.x,A.y,A.z)):ue(ge.x,ge.y,0)}for(let ce=1;ce<=u;ce++)for(let ge=0;ge<k;ge++){let F=h?Y(M[ge],Ie[ge],We):M[ge];y?(T.copy(w.normals[ce]).multiplyScalar(F.x),S.copy(w.binormals[ce]).multiplyScalar(F.y),A.copy(v[ce]).add(T).add(S),ue(A.x,A.y,A.z)):ue(F.x,F.y,f/u*ce)}for(let ce=p-1;ce>=0;ce--){let ge=ce/p,F=d*Math.cos(ge*Math.PI/2),pe=g*Math.sin(ge*Math.PI/2)+x;for(let se=0,xe=O.length;se<xe;se++){let le=Y(O[se],X[se],pe);ue(le.x,le.y,f+F)}for(let se=0,xe=R.length;se<xe;se++){let le=R[se];de=ne[se];for(let Oe=0,ve=le.length;Oe<ve;Oe++){let N=Y(le[Oe],de[Oe],pe);y?ue(N.x,N.y+v[u-1].y,v[u-1].x+F):ue(N.x,N.y,f+F)}}}te(),fe();function te(){let ce=s.length/3;if(h){let ge=0,F=k*ge;for(let pe=0;pe<W;pe++){let se=U[pe];Ne(se[2]+F,se[1]+F,se[0]+F)}ge=u+p*2,F=k*ge;for(let pe=0;pe<W;pe++){let se=U[pe];Ne(se[0]+F,se[1]+F,se[2]+F)}}else{for(let ge=0;ge<W;ge++){let F=U[ge];Ne(F[2],F[1],F[0])}for(let ge=0;ge<W;ge++){let F=U[ge];Ne(F[0]+k*u,F[1]+k*u,F[2]+k*u)}}i.addGroup(ce,s.length/3-ce,0)}function fe(){let ce=s.length/3,ge=0;Me(O,ge),ge+=O.length;for(let F=0,pe=R.length;F<pe;F++){let se=R[F];Me(se,ge),ge+=se.length}i.addGroup(ce,s.length/3-ce,1)}function Me(ce,ge){let F=ce.length;for(;--F>=0;){let pe=F,se=F-1;se<0&&(se=ce.length-1);for(let xe=0,le=u+p*2;xe<le;xe++){let Oe=k*xe,ve=k*(xe+1),N=ge+pe+Oe,P=ge+se+Oe,K=ge+se+ve,re=ge+pe+ve;Se(N,P,K,re)}}}function ue(ce,ge,F){l.push(ce),l.push(ge),l.push(F)}function Ne(ce,ge,F){ze(ce),ze(ge),ze(F);let pe=s.length/3,se=_.generateTopUV(i,s,pe-3,pe-2,pe-1);st(se[0]),st(se[1]),st(se[2])}function Se(ce,ge,F,pe){ze(ce),ze(ge),ze(pe),ze(ge),ze(F),ze(pe);let se=s.length/3,xe=_.generateSideWallUV(i,s,se-6,se-3,se-2,se-1);st(xe[0]),st(xe[1]),st(xe[3]),st(xe[1]),st(xe[2]),st(xe[3])}function ze(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function st(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return KT(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gp[s.type]().fromJSON(s)),new n(i,e.options)}},ZT={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new oe(r,o),new oe(a,l),new oe(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new oe(o,1-l),new oe(c,1-f),new oe(h,1-g),new oe(x,1-m)]:[new oe(a,1-l),new oe(u,1-f),new oe(d,1-g),new oe(p,1-m)]}};function KT(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bu=class n extends Xp{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ou=class n extends St{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=e,h=(t-e)/s,d=new I,g=new oe;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let m=r+p/i*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}f+=h}for(let x=0;x<s;x++){let p=x*(i+1);for(let m=0;m<i;m++){let _=m+p,v=_,y=_+i+1,w=_+i+2,S=_+1;a.push(v,y,S),a.push(y,w,S)}}this.setIndex(a),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ku=class n extends St{constructor(e=new hr([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(r,3)),this.setAttribute("uv",new xt(o,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,g=h.holes;ar.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];ar.isClockWise(_)===!0&&(g[p]=_.reverse())}let x=ar.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=x.length;p<m;p++){let _=x[p],v=_[0]+f,y=_[1]+f,w=_[2]+f;i.push(v,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return jT(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function jT(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var si=class n extends St{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new I,h=new I,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let _=[],v=m/i,y=0;m===0&&o===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let S=w/t;f.x=-e*Math.cos(s+S*r)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(s+S*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),p.push(S+y,1-v),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let v=u[m][_+1],y=u[m][_],w=u[m+1][_],S=u[m+1][_+1];(m!==0||o>0)&&d.push(v,y,S),(m!==i-1||l<Math.PI)&&d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Li=class n extends St{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new I,f=new I,h=new I;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/i*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(x),f.y=(e+t*Math.cos(p))*Math.sin(x),f.z=t*Math.sin(p),a.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zu=class extends Lt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},it=class extends ys{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=g0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hu=class extends it{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return An(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Vu=class extends ys{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=g0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};function au(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function JT(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var aa=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yp=class extends aa{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ug,endingEnd:ug}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hg:r=e,a=2*t-i;break;case fg:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hg:o=e,l=2*i-t;break;case fg:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,p=x*g,m=-h*p+2*h*x-h*g,_=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,v=(-1-d)*p+(1.5+d)*x+.5*g,y=d*p-d*x;for(let w=0;w!==a;++w)r[w]=m*o[u+w]+_*o[c+w]+v*o[l+w]+y*o[f+w];return r}},Zp=class extends aa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Kp=class extends aa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ss=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=au(t,this.TimeBufferType),this.values=au(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:au(e.times,Array),values:au(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mu:t=this.InterpolantFactoryMethodDiscrete;break;case vp:t=this.InterpolantFactoryMethodLinear;break;case td:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mu;case this.InterpolantFactoryMethodLinear:return vp;case this.InterpolantFactoryMethodSmooth:return td}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&JT(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===td,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,h=f-i,d=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[h+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ss.prototype.TimeBufferType=Float32Array;ss.prototype.ValueBufferType=Float32Array;ss.prototype.DefaultInterpolation=vp;var Zr=class extends ss{constructor(e,t,i){super(e,t,i)}};Zr.prototype.ValueTypeName="bool";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=mu;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var jp=class extends ss{};jp.prototype.ValueTypeName="color";var Jp=class extends ss{};Jp.prototype.ValueTypeName="number";var Qp=class extends aa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Di.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gu=class extends ss{InterpolantFactoryMethodLinear(e){return new Qp(this.times,this.values,this.getValueSize(),e)}};Gu.prototype.ValueTypeName="quaternion";Gu.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends ss{constructor(e,t,i){super(e,t,i)}};Kr.prototype.ValueTypeName="string";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=mu;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var e0=class extends ss{};e0.prototype.ValueTypeName="vector";var t0=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},QT=new t0,n0=class{constructor(e){this.manager=e!==void 0?e:QT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};n0.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends On{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wu=class extends jr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ld=new Ue,vx=new I,yx=new I,Dl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tl,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;vx.setFromMatrixPosition(e.matrixWorld),t.position.copy(vx),yx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yx),t.updateMatrixWorld(),Ld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},i0=class extends Dl{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Qo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xu=class extends jr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new i0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_x=new Ue,ml=new I,Fd=new I,s0=class extends Dl{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ml.setFromMatrixPosition(e.matrixWorld),i.position.copy(ml),Fd.copy(i.position),Fd.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Fd),i.updateMatrixWorld(),s.makeTranslation(-ml.x,-ml.y,-ml.z),_x.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_x)}},Ll=class extends jr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new s0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},r0=class extends Dl{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fl=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new r0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qu=class extends jr{constructor(e,t,i=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}};var la=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=bx(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=bx();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function bx(){return performance.now()}var _0="\\[\\]\\.:\\/",eE=new RegExp("["+_0+"]","g"),b0="[^"+_0+"]",tE="[^"+_0.replace("\\.","")+"]",nE=/((?:WC+[\/:])*)/.source.replace("WC",b0),iE=/(WCOD+)?/.source.replace("WCOD",tE),sE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",b0),rE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",b0),oE=new RegExp("^"+nE+iE+sE+rE+"$"),aE=["material","materials","bones","map"],o0=class{constructor(e,t,i){let s=i||dn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},dn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eE,"")}static parseTrackName(e){let t=oE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);aE.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=o0;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q3=new Float32Array(1);var Mx=new Ue,ca=class{constructor(e,t,i=0,s=1/0){this.ray=new wl(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mx),this}intersectObject(e,t=!0,i=[]){return a0(e,this,i,t),i.sort(wx),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)a0(e[s],this,i,t);return i.sort(wx),i}};function wx(n,e){return n.distance-e.distance}function a0(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)a0(r[o],e,t,!0)}}var $u=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(An(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Sx=new I,lu=new I,xi=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Sx.subVectors(e,this.start),lu.subVectors(this.end,this.start);let i=lu.dot(lu),r=lu.dot(Sx)/i;return t&&(r=An(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var to={width:10.29,depth:7.7,depthWithBalcony:8.97,height:2.62,officialArea:"77,3",winSill:.05,winTop:2.42,walls:[{axis:"x",t1:-.3,t2:0,from:-.3,to:10.59,ext:1,holes:[{a:6.2,b:7.2,type:"door"}]},{axis:"x",t1:7.7,t2:8,from:-.3,to:10.59,ext:1,holes:[{a:1.09,b:2.91,type:"win"},{a:4.74,b:6.51,type:"win"},{a:7.85,b:8.65,type:"balcony"},{a:8.65,b:9.66,type:"fixed"}]},{axis:"z",t1:-.3,t2:0,from:0,to:7.7,ext:1},{axis:"z",t1:10.29,t2:10.59,from:0,to:7.7,ext:1},{axis:"z",t1:4.05,t2:4.17,from:2.83,to:7.7},{axis:"z",t1:7.17,t2:7.29,from:2.83,to:7.7},{axis:"x",t1:2.83,t2:2.95,from:4.05,to:10.29,holes:[{a:5.77,b:6.6,type:"door"},{a:7.42,b:8.25,type:"door"}]},{axis:"z",t1:8.47,t2:8.59,from:0,to:2.83,holes:[{a:.26,b:.9,type:"door"},{a:1.75,b:2.43,type:"door"}]},{axis:"x",t1:1,t2:1.12,from:8.59,to:10.29}],doors:[{x:7.2,z:-.15,w:.95,angle:88,closed:180,entry:1},{x:5.77,z:2.89,w:.8,angle:-92,closed:0},{x:7.42,z:2.89,w:.8,angle:-92,closed:0},{x:8.53,z:.26,w:.62,angle:-180,closed:-90},{x:8.53,z:2.43,w:.66,angle:180,closed:90},{x:7.88,z:7.85,w:.75,angle:90,closed:0,white:1}],rooms:[{name:"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F",area:31.18,floor:"oak",rects:[[0,0,4.05,7.7]],label:[2,3.9]},{name:"\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439",area:12.62,floor:"stone",rects:[[4.05,0,8.47,2.83]],label:[6.2,1.5]},{name:"\u041A\u0456\u043C\u043D\u0430\u0442\u0430",area:14.2,floor:"light",rects:[[4.17,2.95,7.17,7.7]],label:[5.67,5.3]},{name:"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",area:14.25,floor:"walnut",rects:[[7.29,2.95,10.29,7.7]],label:[8.8,5.3]},{name:"\u0412\u0430\u043D\u043D\u0430",area:2.8,floor:"tile",rects:[[8.59,1.12,10.29,2.83]],label:[9.2,2]},{name:"\u0422\u0443\u0430\u043B\u0435\u0442",area:1.65,floor:"tile",rects:[[8.59,0,10.29,1]],label:[9.2,.5]},{name:"\u0411\u0430\u043B\u043A\u043E\u043D",area:2.13,floor:"stone",rects:[[7.79,8,9.89,8.870000000000001]],label:[8.84,8.45]}],balcony:[[7.69,8,7.79,8.97],[9.89,8,9.99,8.97],[7.69,8.870000000000001,9.99,8.97]],fixtures:[{type:"counter",r:[0,0,4.05,.6],sink:[1.32,1.88],hob:[2.52,3.08]},{type:"fridge",r:[0,.6,.6,1.2]},{type:"tall",r:[0,1.2,.6,1.8]},{type:"vent",r:[4.05,0,4.3,.66]},{type:"panel",r:[7.4,0,7.75,.08]},{type:"bath",r:[9.52,1.15,10.29,2.8]},{type:"washer",r:[8.86,1.15,9.3,1.75]},{type:"sink",r:[8.8,2.35,9.43,2.83]},{type:"toilet",r:[9.6,.24,10.29,.68],back:[10.08,.24,10.29,.68]}],power:[{x:2,z:0,f:"S",k:"kitchen"},{x:3.2,z:0,f:"S",k:"kitchen"},{x:2.8,z:0,f:"S",k:"hood"},{x:0,z:3.24,f:"E",k:"socket"},{x:0,z:5.31,f:"E",k:"socket2"},{x:0,z:6.7,f:"E",k:"socket"},{x:4.05,z:3.3,f:"W",k:"switch"},{x:6.05,z:0,f:"S",k:"intercom"},{x:6.05,z:0,f:"S",k:"switch2"},{x:8,z:0,f:"S",k:"net"},{x:4.17,z:4.2,f:"E",k:"socket"},{x:4.17,z:6.33,f:"E",k:"socket2"},{x:7.17,z:5.27,f:"W",k:"socket"},{x:6.75,z:2.95,f:"S",k:"switch"},{x:5.4,z:2.95,f:"S",k:"net"},{x:10.29,z:3.97,f:"W",k:"socket"},{x:10.29,z:6.11,f:"W",k:"socket2"},{x:7.29,z:5.1,f:"E",k:"socket"},{x:8.4,z:2.95,f:"S",k:"switch"},{x:9.2,z:2.95,f:"S",k:"ac"},{x:9.9,z:1.12,f:"S",k:"boiler"},{x:8.59,z:2.6,f:"E",k:"km"},{x:8.47,z:1.3,f:"W",k:"switch2"}],lamps:[[2,1.7],[2,5.3],[6.3,1.4],[5.67,5.3],[8.8,5.3],[9.4,2],[9.4,.5]],start:[6.7,.9,3.7]},lE={x1:4.17,x2:6.08,z2:1.59,wall:.1,door:[.35,1.15]};function Yx(n){let e=lE,t=e.x2+e.wall,i=e.z2+e.wall;n.closet=e,n.walls.push({axis:"z",t1:4.05,t2:e.x1,from:.66,to:e.z2},{axis:"x",t1:e.z2,t2:i,from:4.05,to:t},{axis:"z",t1:e.x2,t2:t,from:0,to:e.z2,holes:[{a:e.door[0],b:e.door[1],type:"door"}]}),n.doors.push({x:(e.x2+t)/2,z:e.door[1],w:e.door[1]-e.door[0],angle:201,closed:90});let s=n.rooms.find(r=>r.name==="\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439");s.rects=[[t,0,8.47,2.83],[4.05,i,t,2.83]],s.area=0,s.label=[7.25,1.5],n.rooms.splice(n.rooms.indexOf(s)+1,0,{name:"\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430",floor:s.floor,floorAs:"\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439",rects:[[e.x1,0,e.x2,e.z2]],label:[5.25,1.05]});for(let r of[s,n.rooms[n.rooms.indexOf(s)+1]])r.area=r.rects.reduce((o,[a,l,c,u])=>o+(c-a)*(u-l),0);for(let r of n.power)r.x===6.05&&r.z===0&&(r.x=t,r.z=e.door[1]+.25,r.f="E");return n.lamps[2]=[7.3,1.45],n.lamps.push([5,1.08],[5.1,2.26]),n}function cE(n,e,t,i,s=2){let r=s*2+1;i=Math.max(5e-4,Math.min(i,n/2-1e-4,e/2-1e-4,t/2-1e-4));let o=new mn(1,1,1,r,r,r).toNonIndexed(),a=o.attributes.position.array,l=o.attributes.normal.array,c=new I(n/2-i,e/2-i,t/2-i),u=new I,f=new I,h=.5/r;for(let d=0;d<a.length;d+=3)u.fromArray(a,d),f.copy(u),f.x-=Math.sign(f.x)*h,f.y-=Math.sign(f.y)*h,f.z-=Math.sign(f.z)*h,f.normalize(),a[d]=c.x*Math.sign(u.x)+f.x*i,a[d+1]=c.y*Math.sign(u.y)+f.y*i,a[d+2]=c.z*Math.sign(u.z)+f.z*i,l[d]=f.x,l[d+1]=f.y,l[d+2]=f.z;return o.deleteAttribute("uv"),o.attributes.position.needsUpdate=!0,o}var Zx=new Map;function Ft(n,e,t,i){let s=[n,e,t,i].map(o=>Math.round(o*1e3)).join(":"),r=Zx.get(s);return r||(r=cE(Math.abs(n),Math.abs(e),Math.abs(t),i,i>.03?3:2),r.userData.cached=!0,Zx.set(s,r)),r}function th(n,e,t,i){let s=Math.min(Math.abs(n),Math.abs(e),Math.abs(t));return s<.012?0:i?Math.min(.08,s*.45):Math.min(.018,s*.3)}var kl=n=>{let e=n;return()=>(e=e*16807%2147483647)/2147483647},dr=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t};function fr(n,e,t,i){let s=new Ws(n);return s.wrapS=s.wrapT=qt,s.repeat.set(t,i),s.anisotropy=8,s.colorSpace=e?_n:fs,s}function no(n,e){let t=n.width,i=n.height,s=n.getContext("2d").getImageData(0,0,t,i).data,r=dr(t,i),o=r.getContext("2d"),a=o.createImageData(t,i),l=new Float32Array(t*i);for(let c=0;c<t*i;c++)l[c]=(s[c*4]*.3+s[c*4+1]*.6+s[c*4+2]*.1)/255;for(let c=0;c<i;c++)for(let u=0;u<t;u++){let f=(l[c*t+(u+t-1)%t]-l[c*t+(u+1)%t])*e,h=(l[(c+1)%i*t+u]-l[(c+i-1)%i*t+u])*e,d=Math.hypot(f,h,1),g=(c*t+u)*4;a.data[g]=(f/d*.5+.5)*255,a.data[g+1]=(h/d*.5+.5)*255,a.data[g+2]=(1/d*.5+.5)*255,a.data[g+3]=255}return o.putImageData(a,0,0),r}var uE={cloth(){let e=dr(512,512),t=e.getContext("2d"),i=t.createImageData(512,512),s=kl(17),r=32,o=512/r,a=Array.from({length:r},()=>.86+s()*.14),l=Array.from({length:r},()=>.86+s()*.14);for(let f=0;f<512;f++)for(let h=0;h<512;h++){let d=h/o|0,g=f/o|0,x=h/o-d-.5,p=f/o-g-.5,m=(d+g)%2,_=m?x:p,v=m?p:x,y=Math.sqrt(Math.max(0,1-_*_*3.6))*(.78+.22*Math.cos(v*Math.PI)),w=.93+.07*Math.sin((m?f:h)*1.9+(m?h:f)*.9),S=255*Math.min(1,(.5+.5*y)*(m?a[d]:l[g])*w+(s()-.5)*.05),T=(f*512+h)*4;i.data[T]=i.data[T+1]=i.data[T+2]=S,i.data[T+3]=255}t.putImageData(i,0,0);let c=dr(512,512),u=c.getContext("2d");return u.drawImage(e,0,0),u.globalAlpha=.55,u.fillStyle="#fff",u.fillRect(0,0,512,512),{map:fr(c,!0,6.25,6.25),normalMap:fr(no(e,2.6),!1,6.25,6.25)}},cotton(){let e=dr(512,512),t=e.getContext("2d"),i=kl(29);t.fillStyle="#999",t.fillRect(0,0,512,512);for(let s=0;s<46;s++){let r=i()*512,o=i()*512,a=i()*6.3,l=50+i()*130,c=i()>.5;for(let u of[-512,0,512])for(let f of[-512,0,512]){t.save(),t.translate(r+u,o+f),t.rotate(a);let h=t.createLinearGradient(0,-16,0,16),d=c?"255,255,255":"0,0,0";h.addColorStop(0,`rgba(${d},0)`),h.addColorStop(.5,`rgba(${d},.10)`),h.addColorStop(1,`rgba(${d},0)`),t.fillStyle=h,t.beginPath(),t.ellipse(0,0,l,16,0,0,7),t.fill(),t.restore()}}return{normalMap:fr(no(e,9),!1,1.43,1.43)}},wood(){let t=dr(2048,512),i=t.getContext("2d"),s=kl(31);i.fillStyle="#f4efe8",i.fillRect(0,0,2048,512);let r=(o,a,l,c,u,f)=>{i.globalAlpha=a,i.strokeStyle=c,i.lineWidth=l;for(let h of[-512,0,512]){i.beginPath();for(let d=0;d<=2048;d+=32){let g=o+h+Math.sin(d/2048*Math.PI*2+f)*u+Math.sin(d/2048*Math.PI*6+f*2)*u*.3;d?i.lineTo(d,g):i.moveTo(d,g)}i.stroke()}};for(let o=0;o<26;o++)r(s()*512,.05+s()*.07,6+s()*18,s()>.4?"#7a5534":"#fff",5+s()*9,s()*6);for(let o=0;o<230;o++)r(s()*512,.06+s()*.16,.7+s()*1.5,"#5d3b1f",5+s()*9,s()*6);i.fillStyle="#4a2d16";for(let o=0;o<5200;o++)i.globalAlpha=.12+s()*.26,i.fillRect(s()*2048,s()*512,6+s()*26,1);return i.globalAlpha=1,{map:fr(t,!0,.625,2.5),normalMap:fr(no(t,1.5),!1,.625,2.5)}},plaster(){let e=dr(512,512),t=e.getContext("2d"),i=kl(43);t.fillStyle="#808080",t.fillRect(0,0,512,512);for(let s=0;s<8200;s++){let r=i()*512,o=i()*512,a=1.2+i()*3;t.globalAlpha=.12,t.fillStyle=i()>.5?"#fff":"#000";for(let l of[-512,0,512])for(let c of[-512,0,512])r+l<-9||r+l>521||o+c<-9||o+c>521||(t.beginPath(),t.ellipse(r+l,o+c,a,a*.8,i()*3,0,7),t.fill())}return t.globalAlpha=1,{normalMap:fr(no(e,.9),!1,2.2,2.2)}}},M0={};function S0(n,e){let t=n+e;if(M0[t])return M0[t];let i=1024,s=n==="slab"?1.2:.32,r=dr(i,i),o=r.getContext("2d"),a=dr(i,i),l=a.getContext("2d"),c=kl(n==="slab"?77:91),u=new Pe(e),f=d=>{let g=u.clone();return g.offsetHSL(0,0,d),"#"+g.getHexString()};if(n==="slab"){l.fillStyle=f(0),l.fillRect(0,0,i,i);for(let d=0;d<2;d++){l.save(),l.beginPath(),l.rect(0,d*i/2,i,i/2),l.clip(),l.fillStyle=f((c()-.5)*.02),l.fillRect(0,d*i/2,i,i/2);for(let g=0;g<40;g++){let x=c()*i,p=d*i/2+c()*i/2,m=60+c()*220,_=l.createRadialGradient(x,p,0,x,p,m),v=c()>.5;_.addColorStop(0,v?"rgba(255,255,255,.06)":"rgba(110,102,90,.035)"),_.addColorStop(1,v?"rgba(255,255,255,0)":"rgba(110,102,90,0)"),l.fillStyle=_,l.fillRect(x-m,p-m,m*2,m*2)}for(let g=0;g<9;g++){l.strokeStyle=`rgba(110,100,86,${.04+c()*.06})`,l.lineWidth=.8+c()*1.8;let x=c()*i,p=d*i/2+c()*i/2;l.beginPath(),l.moveTo(x,p);for(let m=0;m<14;m++)x+=26+c()*46,p+=(c()-.45)*34,l.lineTo(x,p);l.stroke()}l.restore()}o.fillStyle="#fff",o.fillRect(0,0,i,i),o.fillStyle="#555",l.fillStyle="rgba(120,114,104,.55)";for(let d of[o,l])d.fillRect(0,0,2,i),d.fillRect(0,0,i,2),d.fillRect(0,i/2,i,2)}else{let g=i/16,x=2,p=i/x;o.fillStyle="#444",o.fillRect(0,0,i,i),l.fillStyle=f(.16),l.fillRect(0,0,i,i);for(let m=0;m<16;m++)for(let _=0;_<x;_++){l.fillStyle=f((c()-.5)*.09),l.fillRect(m*g+2.5,_*p+2.5,g-5,p-5);let v=o.createLinearGradient(m*g,0,(m+1)*g,0);v.addColorStop(.03,"#777"),v.addColorStop(.25,"#eee"),v.addColorStop(.75,"#eee"),v.addColorStop(.97,"#777"),o.fillStyle=v,o.fillRect(m*g+2.5,_*p+2.5,g-5,p-5)}}let h=new it({map:fr(a,!0,1/s,1/s),normalMap:fr(no(r,n==="slab"?1:1.6),!1,1/s,1/s),normalScale:new oe(.7,.7),roughness:n==="slab"?.32:.14});return M0[t]=h}var Kx={};function Vi(n,e,t=1){let i=Kx[e]||(Kx[e]=uE[e]());return i.map&&(n.map=i.map),n.normalMap=i.normalMap,n.normalScale=new oe(t,t),n.userData.tri=!0,n.userData.kind=e,n}function T0(n,e,t,i,s,r){let o=1/0,a=1/0,l=1/0,c=-1/0,u=-1/0,f=-1/0;for(let d=i;d<i+s;d++){let g=n[d*3],x=n[d*3+1],p=n[d*3+2];g<o&&(o=g),g>c&&(c=g),x<a&&(a=x),x>u&&(u=x),p<l&&(l=p),p>f&&(f=p)}let h=[c-o,u-a,f-l];for(let d=i;d<i+s;d++){let g=d-(d-i)%3,x=0,p=0,m=0;for(let y=g;y<g+3&&y<i+s;y++)x+=e[y*3],p+=e[y*3+1],m+=e[y*3+2];x=Math.abs(x),p=Math.abs(p),m=Math.abs(m);let _,v;if(x>=p&&x>=m?(_=2,v=1):p>=m?(_=0,v=2):(_=0,v=1),h[v]>h[_]){let y=_;_=v,v=y}t[d*2]=n[d*3+_]+r,t[d*2+1]=n[d*3+v]+r*.37}}function E0(n){n.updateWorldMatrix(!0,!0),n.traverse(e=>{if(!e.isMesh||!e.material||!e.material.userData||!e.material.userData.tri||e.geometry.userData.triUV)return;let t=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),i=t.attributes.position.count,s=new Float32Array(i*2);T0(t.attributes.position.array,t.attributes.normal.array,s,0,i,0),t.setAttribute("uv",new At(s,2)),t.userData={triUV:!0},e.geometry=t})}function A0(n,e,t){let i=[],s=[];for(let o=0;o<=e;o++)for(let a=0;a<=n;a++)i.push(...t(a/n,o/e));for(let o=0;o<e;o++)for(let a=0;a<n;a++){let l=o*(n+1)+a,c=l+1,u=l+n+1,f=u+1;s.push(l,u,c,c,u,f)}let r=new St;return r.setAttribute("position",new xt(i,3)),r.setIndex(s),r.computeVertexNormals(),r}var w0=(n,e,t)=>Math.sin(n*3.1+t)*Math.cos(e*2.7-t*1.3)+.5*Math.sin(n*7.3-e*5.1+t*2.1);function io(n,e,t,i=1){let s=r=>A0(22,22,(o,a)=>{let l=r>0?o*2-1:1-o*2,c=a*2-1,u=Math.pow(Math.max(0,(1-l**4)*(1-c**4)),.42),f=1-.075*(1-Math.abs(c)**2)*Math.abs(l)**3,h=1-.075*(1-Math.abs(l)**2)*Math.abs(c)**3;return[l*n/2*f,r*t/2*u*(1+.07*w0(l*1.6,c*1.6,i)),c*e/2*h]});return[s(1),s(-1)]}function R0(n,e,t,i,s,r,o,a,l={x0:1,z0:1,z1:1}){let c=l.x0?r:0,u=l.z0?r:0,f=l.z1?r:0,h=t-n+c,d=i-e+u+f,g=.05;return A0(Math.min(90,Math.ceil(h/.03)),Math.min(110,Math.ceil(d/.03)),(x,p)=>{let m=n-c+p*0+x*h,_=e-u+(1-p)*d,v=s,y=0,w=0,S=W=>W>0?[Math.min(W,g)*.45,Math.max(0,W-g*.35)]:[0,0],[T,A]=S(n-m),[b,M]=S(e-_),[R,C]=S(_-i),U=Math.max(A,M,C);m<n&&(m=n-T,y=1),_<e&&(_=e-b,w=1),_>i&&(_=i+R,w=-1);let O=w0(m*2.2,_*2.2,a)*.5+.5*w0(m*5+_*2,_*4-m,a+3),Y=Math.min(1,(m-n)/.18+.15),k=Math.min(1,Math.min(_-e,i-_)/.18+.15);if(U>0){let W=(Math.sin((y?_:m)*26+a)*.5+Math.sin((y?_:m)*41+a*2)*.3)*.022*Math.min(1,U/.18);m-=y*(.012+W),_-=w*(.012+W),v-=U}else v+=o*(.55+.32*O)*Math.max(.15,Math.min(Y,k));return[m,v,_]})}function _i(n,e,t){return A0(7,4,(i,s)=>{let r=s*2-1,o=e/2*Math.pow(Math.sin(Math.PI*Math.min(1,.04+i*.96)),.75);return[n*i*(1-t*i*.25),-t*n*i*i*.6+Math.abs(r)*o*.35,r*o]})}var pa=[{id:"raw",short:"\u042F\u043A \u0454",name:"\u042F\u043A \u0454",sub:"\u0437\u0430\u0440\u0430\u0437: \u0441\u0442\u044F\u0436\u043A\u0430, \u0431\u0456\u043B\u0456 \u0441\u0442\u0456\u043D\u0438, \u0431\u0435\u0437 \u0434\u0432\u0435\u0440\u0435\u0439"},{id:"base",short:"\u0420\u0435\u043C\u043E\u043D\u0442",name:"\u0420\u0435\u043C\u043E\u043D\u0442",sub:"\u043F\u0435\u0440\u0448\u0438\u0439 \u0432\u0430\u0440\u0456\u0430\u043D\u0442: \u043F\u0456\u0434\u043B\u043E\u0433\u0430, \u043A\u0443\u0445\u043D\u044F, \u0432\u0430\u043D\u043D\u0430"},{id:"scandi",short:"\u0421\u043A\u0430\u043D\u0434\u0456",name:"\u0421\u043A\u0430\u043D\u0434\u0438\u043D\u0430\u0432\u0441\u044C\u043A\u0438\u0439",sub:"\u0441\u0432\u0456\u0442\u043B\u0438\u0439 \u0434\u0443\u0431, \u0431\u0456\u043B\u0435, \u0441\u0456\u0440\u0435 \u0439 \u0433\u0456\u0440\u0447\u0438\u0447\u043D\u0435",wall:16250610,door:15921386,cabinet:16052972,counter:13215612,upper:16052972,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"ash",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"ash",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"ash",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"ash",\u0412\u0430\u043D\u043D\u0430:"tileWhite",\u0422\u0443\u0430\u043B\u0435\u0442:"tileWhite",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:15262680,bedroom:12174527,room:15789024},sofa:12106685,cushion:14263870,wood:13939852,metal:1974050,rug:15328474,rug2:13617339,bed:15855593,duvet:14475232,throw:14263870,textile:15987180,plants:3,shade:16777215,lamp:16769712},{id:"japandi",short:"Japandi",name:"Japandi",sub:"\u0442\u0435\u043F\u043B\u0438\u0439 \u043C\u0456\u043D\u0456\u043C\u0430\u043B\u0456\u0437\u043C: \u0431\u0435\u0436, \u0433\u043E\u0440\u0456\u0445, \u043E\u043B\u0438\u0432\u043A\u0430",wall:15525079,door:12032632,cabinet:8357218,counter:15327956,upper:15327956,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"oakWarm",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"oakWarm",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"oakWarm",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"oakWarm",\u0412\u0430\u043D\u043D\u0430:"tileSand",\u0422\u0443\u0430\u043B\u0435\u0442:"tileSand",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:14273461,bedroom:13350810,room:14931908},sofa:14208184,cushion:11887935,wood:7031346,metal:2762274,rug:13483942,rug2:12167304,bed:7031346,duvet:15196112,throw:9080682,textile:14997958,plants:2,shade:15853263,lamp:16765850,low:!0},{id:"loft",short:"\u041B\u043E\u0444\u0442",name:"\u041B\u043E\u0444\u0442",sub:"\u0433\u0440\u0430\u0444\u0456\u0442, \u0433\u043E\u0440\u0456\u0445, \u043A\u043E\u043D\u044C\u044F\u0447\u043D\u0430 \u0448\u043A\u0456\u0440\u0430 \u0439 \u0447\u043E\u0440\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B",wall:15329509,door:2829616,cabinet:2500651,counter:9267786,upper:2500651,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"walnutDark",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"polished",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"walnutDark",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"walnutDark",\u0412\u0430\u043D\u043D\u0430:"tileDark",\u0422\u0443\u0430\u043B\u0435\u0442:"tileDark",\u0411\u0430\u043B\u043A\u043E\u043D:"polished"},accent:{living:10132638,bedroom:6119524,room:10724775},sofa:9064234,cushion:14209734,wood:5913382,metal:1381912,rug:6053731,rug2:4079684,bed:2829616,duvet:12567236,throw:9064234,textile:9409430,plants:2,shade:1381912,lamp:16760944},{id:"lviv",short:"\u041A\u043B\u0430\u0441\u0438\u043A\u0430",name:"\u041B\u044C\u0432\u0456\u0432\u0441\u044C\u043A\u0430 \u043A\u043B\u0430\u0441\u0438\u043A\u0430",sub:"\u0441\u043C\u0430\u0440\u0430\u0433\u0434, \u044F\u043B\u0438\u043D\u043A\u0430-\u043F\u0430\u0440\u043A\u0435\u0442, \u043B\u0430\u0442\u0443\u043D\u044C \u0456 \u043E\u043A\u0441\u0430\u043C\u0438\u0442",wall:16052198,door:16052198,cabinet:3099199,counter:15525853,upper:16052198,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"herring",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"herring",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"herring",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"herring",\u0412\u0430\u043D\u043D\u0430:"tileGreen",\u0422\u0443\u0430\u043B\u0435\u0442:"tileGreen",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:3099199,bedroom:7027263,room:3030876},sofa:3030876,cushion:13214026,wood:7162415,metal:12095818,rug:9190196,rug2:14271644,bed:7027263,duvet:15920610,throw:13214026,textile:15195336,plants:3,shade:15853263,lamp:16765066,classic:!0},{id:"avtor",short:"\u0410\u0432\u0442\u043E\u0440\u0441\u044C\u043A\u0438\u0439",name:"\u0410\u0432\u0442\u043E\u0440\u0441\u044C\u043A\u0438\u0439",sub:"\u0433\u043B\u0438\u043D\u0430 \u0439 \u0447\u043E\u0440\u043D\u0438\u043B\u044C\u043D\u0430 \u044F\u043B\u0438\u043D\u0430, \u043B\u0430\u0442\u0443\u043D\u044C, \u044F\u043B\u0438\u043D\u043A\u0430-\u043F\u0430\u0440\u043A\u0435\u0442",wall:15722975,door:14933197,cabinet:2766382,counter:14274492,upper:15722975,floors:{"\u041A\u0443\u0445\u043D\u044F-\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F":"herring",\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439:"herring",\u041A\u0456\u043C\u043D\u0430\u0442\u0430:"herring",\u0421\u043F\u0430\u043B\u044C\u043D\u044F:"herring",\u0412\u0430\u043D\u043D\u0430:"tileSand",\u0422\u0443\u0430\u043B\u0435\u0442:"tileSand",\u0411\u0430\u043B\u043A\u043E\u043D:"stone"},accent:{living:11101247,bedroom:3096903,room:13350805},sofa:15064785,cushion:11753263,wood:6243632,metal:11570519,rug:13221028,rug2:10391154,bed:6243632,duvet:15327956,throw:12618302,textile:15261904,plants:3,shade:15721679,lamp:16767392,low:!0}];function jx(n,e,t,i){return{herring:()=>{let o=n(2048,2048,(a,l)=>{let c=l/4,u=c/5,f=i(41),h=(g,x,p)=>{let m=29+(f()-.5)*7,_=43+(f()-.5)*13,v=Math.floor(f()*1e6)+1;for(let y of[-l,0,l])for(let w of[-l,0,l]){let S=g+y,T=x+w,A=p?u:c,b=p?c:u;if(S>l||T>l||S+A<0||T+b<0)continue;a.save(),a.translate(S,T),p&&(a.translate(u,0),a.rotate(Math.PI/2)),a.beginPath(),a.rect(0,0,c,u),a.clip(),a.fillStyle=`hsl(${m},42%,${_}%)`,a.fillRect(0,0,c,u);let M=i(v);for(let R=0;R<34;R++){let C=M()*u;a.globalAlpha=.05+M()*.13,a.strokeStyle=M()>.3?"#3a200c":"#f6dcb8",a.lineWidth=.6+M()*1.8,a.beginPath(),a.moveTo(0,C),a.bezierCurveTo(c*.3,C+(M()-.5)*12,c*.7,C+(M()-.5)*12,c,C+(M()-.5)*8),a.stroke()}a.globalAlpha=1,a.strokeStyle="rgba(28,14,5,.75)",a.lineWidth=3,a.strokeRect(0,0,c,u),a.restore()}},d=Math.round(l/u);for(let g=0;g<d;g++)for(let x=0;x<2;x++){let p=(g*u+x*2*c)%l,m=g*u;h(p,m,!1),h((p+c)%l,(m+u-c+l)%l,!0)}},.7,.7);return o.rotation=Math.PI/4,o},polished:()=>n(512,512,(o,a,l)=>{let c=i(9);o.fillStyle="#b4b3ae",o.fillRect(0,0,a,l);for(let u=0;u<6e3;u++){let f=150+c()*60|0;o.fillStyle=`rgba(${f},${f},${f},${.03+c()*.05})`;let h=1+c()*5;o.fillRect(c()*a,c()*l,h,h)}},.4,.4),ash:()=>e([38,30,76],51),oakWarm:()=>e([30,42,60],61),walnutDark:()=>e([24,35,30],71),tileWhite:()=>t("#f2f3f3","#eceeee",3),tileSand:()=>t("#d8ccb6","#d2c5ae",3),tileDark:()=>t("#4a4d51","#45484c",3),tileGreen:()=>t("#5d7d6c","#577665",5)}}function Jx(n,e,t,i={}){let s=new gt,r=s.userData.spots=[],o=(E,D,B,H,G,Z,Q={})=>{let Te=new sn({color:14210508});return r.push(Object.assign({id:E,name:D,x:B,y:H,z:G,power:Z,bm:Te,lit:16773327,dark:14210508,size:.12},Q)),Te},a=new Map,l=[5208650,4155965,6126938],c=(E,D=.7,B=0)=>{let H=E+":"+D+":"+B;if(!a.has(H)){let G=new it({color:E,roughness:D,metalness:B});a.set(H,G),!B&&D>=.5&&D<.9&&(E===n.wood||E===9071176||E===n.counter&&E!==16052972)?Vi(G,"wood",.5):!B&&D>=.9&&!l.includes(E)&&Vi(G,"cloth",D>=1?1.1:.8)}return a.get(H)},u=(E,D,B,H,G,Z,Q,Te)=>{let ye=Math.abs(B-E),$e=Z-G,Et=Math.abs(H-D),tt=th(ye,$e,Et,Q.roughness>=.9&&Q.metalness===0),Ge=new _e(tt>0?Ft(ye,$e,Et,tt):new mn(ye,$e,Et),Q);return Ge.position.set((E+B)/2,(G+Z)/2,(D+H)/2),Ge.castShadow=!0,Ge.receiveShadow=!0,Ge.userData.y1=G,Ge.userData.h=$e,s.add(Ge),Te&&t.push([Math.min(E,B),Math.min(D,H),Math.max(E,B),Math.max(D,H),2]),Ge},f=(E,D,B,H,G,Z,Q,Te=16)=>{let ye=new _e(new _t(B,H,Z-G,Te),Q);return ye.position.set(E,(G+Z)/2,D),ye.castShadow=!0,s.add(ye),ye},h=(E,D,B,H,G)=>{let Z=new _e(new si(H,14,10),G);return Z.position.set(E,D,B),Z.castShadow=!0,s.add(Z),Z},d=(E,D,B=0,H=0,G=0,Z=0,Q=0,Te=0)=>{let ye=new _e(E,D);return ye.position.set(B,H,G),ye.rotation.set(Z,Q,Te),ye.castShadow=ye.receiveShadow=!0,s.add(ye),ye},g=(E,D,B,H,G,Z,Q,Te=0,ye=0,$e=0,Et=1)=>{for(let tt of io(H,G,Z,Et))d(tt,Q,E,D,B,Te,$e,ye)},x=E=>{let D="cotton"+E;return a.has(D)||a.set(D,Vi(new it({color:E,roughness:.95,side:yt}),"cotton",.9)),a.get(D)},p=e.width,m=e.depth,_=2.95,v=c(n.wood,.6),y=c(n.metal,.4,.6),w=c(n.sofa,.95),S=c(n.cushion,.95),T=c(n.textile,.95),A=c(16448250,.5),b=n.low?.05:.14,M=(E,D,B,H,G)=>{let Z=Vi(new it({color:G,roughness:.9}),"plaster",.35);i.addWallAO&&i.addWallAO(Z);let Q=u(E,D,B,H,0,e.height-.01,Z);Q.userData.wallLike=!0,Q.castShadow=!1};M(.001,2.6,.012,m,n.accent.living),M(p-.012,_+.02,p-.001,m,n.accent.bedroom),M(4.18,_+.02,4.19,m,n.accent.room);let R=4.05,C=.65,U=(R-C)/5,O=()=>c(12172996,.25,.9),Y=i.addDepth?i.addDepth(new it({color:n.upper,roughness:.55})):c(n.upper,.55);Y.userData.own=!0;let k=e.height-.004,W=2.16;u(0,0,R,.36,1.45,k,Y),u(.004,.36,R-.004,.378,1.452,W-.003,c(n.upper,.4)),u(.004,.36,R-.004,.378,W+.003,k-.03,c(n.upper,.4));{let E=c(n.upper,.4),D=c(3355962,.7);u(0,.36,.36,.6,1.45,k,Y),u(.36,.384,.378,.597,1.452,W-.003,E),u(.36,.384,.378,.597,W+.003,k-.03,E),u(.36,.38,.379,.598,W-.003,W+.003,D),u(.376,.376,.382,.384,1.452,k-.03,D),u(.378,.5,.398,.512,1.5,1.68,O())}for(let E of[W-.003])u(.004,.3605,R-.004,.379,E,E+.006,c(3355962,.7));{let E=c(n.id==="loft"||n.id==="lviv"?2500651:3816769,.35,.2),D=c(12765132,.25,.85),B=c(15328474,.3);u(.12,.08,.36,.44,.9,.935,E),u(.12,.08,.36,.22,.935,1.24,E),u(.12,.08,.36,.42,1.16,1.26,E),u(.135,.24,.345,.43,.935,.942,D),f(.24,.33,.012,.016,1.1,1.16,D,20),f(.24,.33,.036,.03,.942,1.01,B,28),u(.17,.42,.31,.424,1.185,1.235,c(789775,.15,.2));for(let[H,G]of[[.5,.2],[.62,.16]])f(H,.14,.048,.048,.9,.9+G,B,30),f(H,.14,.05,.05,.9+G,.92+G,v,30);u(.002,.002,.012,.6,.9,1.45,c(n.id==="loft"?3816512:n.id==="lviv"?15328470:15987180,.18))}for(let E=C;E<R-.05;E+=U)u(E-.002,.362,E+.002,.3795,1.452,k-.03,c(3355962,.7));let z=O();for(let E=C+U/2;E<R;E+=U)u(E-.09,.378,E+.09,.398,1.5,1.512,z),u(E-.09,.6,E+.09,.625,.78,.795,z);for(let E=C+U;E<R-.05;E+=U)u(E-.003,.598,E+.003,.606,.12,.84,c(3355443,.6));f(1.6,.1,.022,.026,.9,1.18,z);{let E=new _e(new Li(.11,.016,8,16,Math.PI),z);E.position.set(1.6,1.18,.21),E.rotation.y=Math.PI/2,s.add(E)}for(let[E,D,B]of[[2.65,.18,.09],[2.95,.18,.07],[2.65,.42,.07],[2.95,.42,.09]]){let H=new _e(new Li(B,.006,6,28),c(5592405,.5));H.rotation.x=Math.PI/2,H.position.set(E,.908,D),s.add(H)}{let E=c(1184792,.1,.35),D=c(1776928,.3),B=c(12765132,.22,.85),H=c(2500651,.35),G=.6;u(G,.66,G+.02,.69,.25,2.05,B),u(G,.6,G+.006,1.2,1.28,1.31,c(2042404,.5));let Z=1.26,Q=1.74;u(G,Z,G+.025,Q,.82,1.42,E),u(G+.012,Z+.03,G+.02,Q-.03,.9,1.3,D),u(G+.025,Z,G+.035,Q,1.34,1.4,H),u(G+.035,Z+.05,G+.045,Q-.05,1.355,1.37,B),u(G,Z,G+.025,Q,1.47,1.8,E),u(G+.012,Z+.03,G+.02,Q-.22,1.52,1.74,D),u(G+.012,Q-.2,G+.02,Q-.04,1.54,1.76,H),u(G+.035,Z+.05,G+.045,Q-.05,1.78,1.792,B),u(2.42,0,3.18,.4,1.36,1.5,c(n.upper,.5),!1),u(2.47,.36,3.13,.5,1.28,1.42,E),u(2.5,.05,3.1,.38,1.345,1.36,B),h(2.8,1.375,.3,.028,new sn({color:16773590}))}let X=((i.layout|0)%8+8)%8,ne=(E,D,B)=>{let H=n.id==="scandi"?c(15921386,.6):n.id==="loft"?c(9064234,.8):n.classic?c(n.sofa,.95):v;u(E-.21,D-.21,E+.21,D+.21,.44,.48,H);for(let[Z,Q]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])u(E+Z-.015,D+Q-.015,E+Z+.015,D+Q+.015,0,.44,n.id==="loft"?y:v);let G=E-B*.2;u(G-.02,D-.2,G+.02,D+.2,.48,.9,H)},de=(E,D)=>{if(u(E-1.1,D-.9,E+1.1,D+.9,.001,.011,c(n.rug2,1)),n.classic)f(E,D,.55,.55,.72,.76,v,32),f(E,D,.06,.12,0,.72,v),t.push([E-.55,D-.55,E+.55,D+.55,2]);else{u(E-.7,D-.42,E+.7,D+.42,.72,.76,v,!0);for(let[G,Z]of[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]])u(E+G-.025,D+Z-.025,E+G+.025,D+Z+.025,0,.72,n.id==="loft"?y:v)}ne(E-.95,D-.2,1),ne(E-.95,D+.25,1),ne(E+.95,D-.2,-1),ne(E+.95,D+.25,-1),f(E,D,.05,.07,.76,.97,c(10133642,.5));let B=c(6126938,.75);B.side=yt;for(let G=0;G<22;G++){let Z=G*2.4,Q=.98+G%11*.026;d(_i(.085+G%3*.02,.04,.5),B,E+Math.cos(Z)*.02*(G%4),Q,D+Math.sin(Z)*.02*(G%4),0,Z,.55)}for(let[G,Z]of[[.02,0],[-.015,.015],[0,-.02]])f(E+G,D+Z,.002,.003,.95,1.25,c(4872762,.8),6);let H=o("table","\u041D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C",E,1.52,D,2.2,{up:.42});for(let G of n.classic?[0]:[-.4,.4]){u(E+G-.004,D-.004,E+G+.004,D+.004,1.75,2.7,y);let Z=new _e(new oa(n.classic?.32:.17,.22,24,1,!0),c(n.shade,.6,n.id==="loft"?.5:0));Z.material.side=yt,Z.position.set(E+G,1.68,D),s.add(Z),h(E+G,1.6,D,.05,H)}},Ie=(E,D,B,H,G)=>{u(E,D,B,H,b,b+.24,w,!0),u(E,D,E+.24,H,b+.24,b+.71,w),u(E,D,B,D+.18,b+.24,b+.49,w),u(E,H-.18,B,H,b+.24,b+.49,w);let Z=Math.max(2,Math.round((H-D-.3)/.8)),Q=(H-D-.3)/Z;for(let Te=0;Te<Z;Te++){let ye=D+.15+Q*(Te+.5);u(E+.24,ye-Q/2+.03,B-.04,ye+Q/2-.03,b+.24,b+.36,w)}if(g(E+.35,b+.57,D+.48,.46,.46,.17,S,0,-1.25,0,2),g(E+.36,b+.57,H-.5,.46,.46,.17,S,0,-1.2,0,5),g(E+.46,b+.53,D+.82,.38,.38,.15,T,.12,-1.05,0,8),u(E+.26,H-.88,B-.05,H-.32,b+.37,b+.415,c(n.throw,.95)),u(B-.05,H-.88,B+.04,H-.32,b+.08,b+.38,c(n.throw,.95)),!n.low)for(let[Te,ye]of[[E+.06,D+.06],[B-.06,D+.06],[E+.06,H-.06],[B-.06,H-.06]])u(Te-.02,ye-.02,Te+.02,ye+.02,0,b,y);G&&(u(E,H-.02,B+.78,H+.9,b,b+.24,w,!0),u(E,H+.72,B+.78,H+.9,b+.24,b+.49,w))},We=(E,D)=>{if(n.low||n.classic)f(E,D,.45,.45,.32,.36,v,32),f(E,D,.36,.36,0,.32,v,32),t.push([E-.4,D-.4,E+.4,D+.4,2]);else{u(E-.4,D-.5,E+.4,D+.5,.36,.4,n.id==="loft"?c(5913382,.5):v,!0);for(let[Z,Q]of[[E-.37,D-.47],[E+.37,D-.47],[E-.37,D+.47],[E+.37,D+.47]])u(Z-.015,Q-.015,Z+.015,Q+.015,0,.36,y)}let B=n.low||n.classic?.365:.405,H=u(E-.3,D-.32,E-.02,D-.1,B,B+.022,c(3030876,.7));H.rotation.y=.16;let G=u(E-.27,D-.3,E-.05,D-.12,B+.022,B+.04,c(13214026,.7));G.rotation.y=-.09,h(E,.45,D,.07,c(n.cushion,.5))},te=(E,D)=>{u(E-.3,D-.55,E+.3,D+.55,.425,.45,v,!0),u(E-.27,D-.5,E+.27,D+.5,.15,.168,v);for(let G of[E-.28,E+.28])for(let Z of[D-.53,D+.53])u(G-.012,Z-.012,G+.012,Z+.012,0,.425,y);let B=u(E-.2,D-.38,E+.06,D-.18,.451,.473,c(3030876,.7));B.rotation.y=.16;let H=u(E-.17,D-.36,E+.03,D-.19,.473,.49,c(13214026,.7));H.rotation.y=-.09,f(E+.05,D+.2,.13,.13,.451,.463,c(2500651,.5),40),f(E+.02,D+.18,.035,.032,.463,.55,c(15723748,.3),28),f(E+.1,D+.24,.028,.028,.463,.53,c(15260868,.5),28),u(E-.18,D-.3,E+.12,D-.05,.168,.2,c(15195336,.8))},fe=(E,D)=>{let G=(E+D)/2,Z=c(789775,.18,.25);u(3.64+.02,E,4.04,D,.1,.5,v,!0);for(let Q of[E+.08,D-.08])for(let Te of[3.64+.05,4.04-.05])u(Te-.012,Q-.012,Te+.012,Q+.012,0,.1,y);u(3.64,E+.012,3.64+.02,E+.6,.112,.478,v),u(3.64,D-.6,3.64+.02,D-.012,.112,.478,v),u(3.64+.012,E+.62,3.64+.03,D-.62,.112,.478,c(1776671,.8)),u(3.64,E+.62,3.64+.035,D-.62,.285,.305,v),u(3.995,G-.615,4.035,G+.615,.86,1.56,c(1513499,.45,.2)),u(3.992,G-.608,3.996,G+.608,.868,1.552,Z),u(3.8,G-.42,3.9,G+.42,.5,.56,c(2303273,.92)),f(3.84,D-.18,.05,.065,.5,.7,c(10133642,.45),30)},Me=(E,D)=>{u(3.62,E,4.04,D,n.low?0:.2,.55,n.id==="loft"?y:v,!0),u(3.99,(E+D)/2-.6,4.04,(E+D)/2+.6,1,1.68,c(789775,.25,.3))},ue=null,Ne=()=>{if(ue)return ue;if(!i.canvasTex)return ue=c(n.rug,1);let E=B=>"#"+B.toString(16).padStart(6,"0"),D=i.canvasTex(256,256,(B,H,G)=>{B.fillStyle=E(n.rug),B.fillRect(0,0,H,G),B.strokeStyle=E(n.rug2),B.lineWidth=2,B.globalAlpha=.4;for(let Z=3;Z<G;Z+=7)B.beginPath(),B.moveTo(0,Z),B.lineTo(H,Z),B.stroke();B.globalAlpha=.14;for(let Z=3;Z<H;Z+=7)B.beginPath(),B.moveTo(Z,0),B.lineTo(Z,G),B.stroke()},1.6,1.6);return ue=new it({map:D,roughness:1}),ue.userData.own=!0,ue},Se=(E,D,B,H)=>{u(E,D,B,H,.002,.012,Ne()),n.classic&&u(E+.15,D+.15,B-.15,H-.15,.0125,.014,c(n.rug2,1))},ze=(E,D)=>{u(E-.4,D-.4,E+.4,D+.4,b,b+.32,S,!0),u(E-.4,D+.22,E+.4,D+.4,b+.32,b+.8,S)},st=()=>{let E=c(n.cabinet,.5),D=c(n.counter,.35);u(1.2,1.2,2.8,1.92,0,.86,E,!0),u(1.12,1.12,2.88,2.06,.86,.9,D);for(let B of[1.5,2,2.5])f(B,2.3,.18,.21,.58,.62,c(n.id==="loft"?9064234:n.wood,.6),20),f(B,2.3,.02,.02,0,.58,y);t.push([1.2,1.2,2.8,2.5,2])},ce=(E,D,B,H)=>{u(E,D,B,H,b,b+.3,w,!0),u(E,D,B,D+.24,b+.3,b+.78,w),u(E,D,E+.18,H,b+.3,b+.55,w),u(B-.18,D,B,H,b+.3,b+.55,w);let G=Math.max(2,Math.round((B-E-.3)/.8)),Z=(B-E-.3)/G;for(let Q=0;Q<G;Q++){let Te=E+.15+Z*(Q+.5);u(Te-Z/2+.03,D+.24,Te+Z/2-.03,H-.04,b+.3,b+.42,w)}if(g(E+.5,b+.63,D+.35,.46,.46,.17,S,1.25,0,0,2),g(B-.5,b+.63,D+.36,.46,.46,.17,S,1.2,0,0,5),u(B-.88,D+.26,B-.32,H-.05,b+.43,b+.475,c(n.throw,.95)),u(B-.88,H-.05,B-.32,H+.04,b+.08,b+.44,c(n.throw,.95)),!n.low)for(let[Q,Te]of[[E+.06,D+.06],[B-.06,D+.06],[E+.06,H-.06],[B-.06,H-.06]])u(Q-.02,Te-.02,Q+.02,Te+.02,0,b,y)},ge=(E,D,B,H)=>{u(E,D,B,H,b,b+.3,w,!0),u(B-.24,D,B,H,b+.3,b+.78,w),u(E,D,B,D+.18,b+.3,b+.55,w),u(E,H-.18,B,H,b+.3,b+.55,w);let G=Math.max(2,Math.round((H-D-.3)/.8)),Z=(H-D-.3)/G;for(let Q=0;Q<G;Q++){let Te=D+.15+Z*(Q+.5);u(E+.04,Te-Z/2+.03,B-.24,Te+Z/2-.03,b+.3,b+.42,w)}if(g(B-.35,b+.63,D+.48,.46,.46,.17,S,0,1.25,0,2),g(B-.36,b+.63,H-.5,.46,.46,.17,S,0,1.2,0,5),u(E+.05,H-.88,B-.26,H-.32,b+.43,b+.475,c(n.throw,.95)),u(E-.04,H-.88,E+.05,H-.32,b+.08,b+.44,c(n.throw,.95)),!n.low)for(let[Q,Te]of[[E+.06,D+.06],[B-.06,D+.06],[E+.06,H-.06],[B-.06,H-.06]])u(Q-.02,Te-.02,Q+.02,Te+.02,0,b,y)},F=(E,D)=>{u(E-.5,D-.28,E+.5,D+.28,.72,.75,v,!0);for(let[B,H]of[[E-.46,D-.24],[E+.46,D-.24],[E-.46,D+.24],[E+.46,D+.24]])u(B-.02,H-.02,B+.02,H+.02,0,.72,n.id==="loft"?y:v);u(E-.22,D+.22,E+.22,D+.25,.75,1.22,c(789775,.3)),u(E-.06,D+.2,E+.06,D+.24,.75,.9,y),u(E-.22,D-.78,E+.22,D-.36,.44,.48,S),u(E-.22,D-.78,E+.22,D-.74,.48,.86,S),t.push([E-.55,D-.85,E+.55,D+.3,2])},pe=(E,D,B)=>{let H=new gt;H.position.set(E,0,D),H.rotation.y=B,s.add(H);let G=($e,Et,tt,Ge,ft,Zt=0,Kt=0)=>{let jn=new _e($e,Et);jn.position.set(tt,Ge,ft),jn.rotation.set(Zt,0,Kt),jn.castShadow=jn.receiveShadow=!0,H.add(jn)},Z=n.id==="loft"?c(9064234,.6):n.classic?w:T,Q=n.id==="loft"?y:v;G(Ft(.44,.055,.42,.024),Z,0,.455,0),G(Ft(.4,.025,.38,.008),Q,0,.418,0);for(let[$e,Et]of[[-1,-1],[1,-1],[-1,1],[1,1]])G(new _t(.016,.011,.425,14),Q,$e*.19,.21,Et*.175,Et*-.09,$e*.09);let Te=new mn(.45,.3,.03,14,6,1),ye=Te.attributes.position;for(let $e=0;$e<ye.count;$e++)ye.setZ($e,ye.getZ($e)+ye.getX($e)**2*1.5-(ye.getY($e)+.15)*.16);Te.computeVertexNormals(),G(Te,Z,0,.72,-.2);for(let $e of[-1,1])G(new _t(.011,.013,.3,12),Q,$e*.15,.55,-.175,-.1);t.push([E-.2,D-.2,E+.2,D+.2,2])},se=E=>{u(.03,E-.4,1.43,E+.4,.728,.76,v,!0);for(let G of[.12,1.34])for(let Z of[E-.34,E+.34])u(G-.022,Z-.022,G+.022,Z+.022,0,.72,n.id==="loft"?y:v);u(.12,E-.35,1.34,E-.33,.65,.72,v),u(.12,E+.33,1.34,E+.35,.65,.72,v);for(let G of[.42,1.04])pe(G,E-.62,0),pe(G,E+.62,Math.PI);f(.32,E,.045,.06,.752,.95,c(10133642,.5),28);let D=c(6126938,.75);D.side=yt;for(let G=0;G<24;G++){let Z=G*2.4,Q=.96+G%12*.026;d(_i(.085+G%3*.02,.04,.5),D,.32+Math.cos(Z)*.02*(G%4),Q,E+Math.sin(Z)*.02*(G%4),0,Z,.55)}let B=c(15921128,.25);for(let G of[.62,1.1])for(let Z of[-1,1])f(G,E+Z*.25,.125,.085,.753,.767,B,40),f(G,E+Z*.25,.09,.09,.767,.769,c(15131352,.3),36);let H=o("table","\u041D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C",.735,1.5,E,2.2,{up:.42});for(let G of[.45,1.02]){f(G,E,.003,.003,1.68,e.height,y,8),f(G,E,.05,.05,e.height-.025,e.height-.001,y,28);let Z=d(new _t(.035,.17,.17,40,1,!0),c(n.shade,.55,n.id==="loft"?.5:0),G,1.6,E);Z.material.side=yt,h(G,1.56,E,.04,H)}},xe=(E,D,B,H)=>{u(E,D,B,D+.02,0,2.1,v,!1),u(E,H-.02,B,H,0,2.1,v),u(B-.012,D,B,H,0,2.1,v),u(E,D,B,H,2.1,2.1+.02,v),u(E+.02,D+.02,B,H-.02,.05,.75,v);for(let ye of[0,1]){let $e=D+.02+ye*(H-D-.04)/2;u(E,$e+.002,E+.018,$e+(H-D-.04)/2-.002,.06,.74,c(n.upper,.5)),u(E-.014,$e+(ye?.05:(H-D-.04)/2-.062),E,$e+(ye?.062:(H-D-.04)/2-.05),.5,.66,y)}let Z=23,Q=()=>(Z=Z*16807%2147483647)/2147483647,Te=[9190196,3030876,13214026,6126956,15195336,3815994,12104358,14208443];for(let ye=0;ye<4;ye++){let $e=.75+ye*.338;u(E+.01,D+.02,B-.012,H-.02,$e,$e+.02,v);let Et=D+.05,tt=D+(ye%2?.45:.62);for(;Et<tt;){let Ge=.018+Q()*.03,ft=.19+Q()*.09,Zt=.14+Q()*.05;u(E+.05,Et,E+.05+Zt,Et+Ge,$e+.02,$e+.02+ft,c(Te[Q()*8|0],.75)),Et+=Ge+.0015}if(ye===0)f((E+B)/2,H-.2,.05,.07,$e+.02,$e+.2,c(10133642,.45),30);else if(ye===1)h((E+B)/2,$e+.09,H-.3,.07,c(n.cushion,.4));else if(ye===2)u(E+.08,H-.34,E+.1,H-.1,$e+.02,$e+.26,y);else{f((E+B)/2,H-.22,.06,.05,$e+.02,$e+.12,c(15327956,.6),28);for(let Ge=0;Ge<14;Ge++)d(_i(.15,.04,.9),le(),(E+B)/2,$e+.12,H-.22,0,Ge*2.4,.6+Ge%3*.25)}}t.push([E,D,B,H,2])},le=()=>{let E=c(5208650,.42);return E.side=yt,E};X===0?(Se(.6,4.3,3.1,6.7),Ie(.02,4.4,.86,6.5,!1),te(1.75,5.45),fe(4.55,6.35),se(2.95),xe(3.61,3.46,4.04,4.35)):X===1?(de(2,6.5),Se(.6,2.55,3.2,5.05),Ie(.02,2.7,.95,5,!1),We(1.8,3.85),Me(2.95,4.8),st()):X===2?(Se(.6,3.9,3.5,6.9),Ie(.02,4,.95,6.4,!0),We(2.15,5),Me(4.4,6.3),de(2,2.15)):X===3?(Se(.6,4.4,3.5,7),ce(.9,4.65,3.3,5.6),We(2.1,6.15),ze(.6,6.55),ze(3.4,6.55),Me(3,4.4),de(2,2.15)):X===4?(Se(.55,3.6,3.5,6.2),Ie(.02,3.7,.9,6,!1),ge(3.15,3.7,4.03,6),We(2,4.85),de(2,2.15)):X===5?(Se(.6,4,3.2,6.1),Ie(.02,4.2,.95,6.5,!1),We(1.8,5.35),Me(4.4,6.3),F(3.3,7.05),de(2,2.15)):X===6?(st(),Se(.6,4.1,3.4,6.7),ce(.9,4.3,3,5.2),We(1.95,5.7),Me(3.6,5.2)):((()=>{let E=c(n.cabinet,.5),D=c(n.counter,.35);u(0,1.82,.72,3.5,0,.86,E,!0),u(0,1.78,.8,3.56,.86,.9,D);for(let B of[2.35,3.05])f(.98,B,.18,.21,.58,.62,c(n.id==="loft"?9064234:n.wood,.6),20),f(.98,B,.02,.02,0,.58,y);t.push([0,1.82,1.2,3.5,2])})(),Se(.7,3.8,3.4,6.3),Ie(.02,3.75,.9,6,!1),We(1.7,4.85),Me(4,5.6),de(2.6,6.4));let ve=[[.3,6.78],[.45,6.95],[3.5,7],[2.05,7.25],[2,6.9],[.45,6.95],[2,6.95],[3.6,6.9]],[N,P]=ve[X]||[.45,6.95];f(N,P,.14,.16,0,.03,y),f(N,P,.012,.012,.03,1.5,y);let K=new _e(new _t(.16,.22,.28,24,1,!0),c(n.shade,.8));K.material.side=yt,K.position.set(N,1.6,P),s.add(K),h(N,1.6,P,.045,o("floor","\u0422\u043E\u0440\u0448\u0435\u0440",N,1.62,P,1.7,{up:.3}));let re=Vi(new it({color:n.textile,roughness:1,side:yt}),"cloth",.5),he=(E,D,B)=>{let H=e.height-.12,G=new kn(B,H,72,1),Z=G.attributes.position,Q=Math.max(3,Math.round(B/.085));for(let ye=0;ye<Z.count;ye++){let $e=Z.getX(ye)/B+.5;Z.setZ(ye,Math.sin($e*Math.PI*2*Q)*.03+Math.sin($e*9.4+E)*.012)}G.computeVertexNormals();let Te=new _e(G,re);Te.position.set(E,.02+H/2,D+.05),Te.castShadow=!0,Te.receiveShadow=!0,Te.userData.wallLike=!0,Te.userData.y1=.02,Te.userData.h=H,s.add(Te)},ae=(E,D)=>{u(E,m-.225,D,m-.205,e.height-.1,e.height-.08,y).userData.wallLike=!0};he(.85,m-.26,.42),he(3.15,m-.26,.42),ae(.55,3.45),he(4.5,m-.26,.34),he(6.8,m-.26,.34),ae(4.28,7.05),he(7.6,m-.26,.34),he(9.9,m-.26,.42),ae(7.4,10.18),u(0,.001,R,.012,.9,1.45,c(n.id==="loft"?3816512:n.id==="lviv"?15328470:15987180,.18));let Xe=u(3.22,.14,3.68,.46,.905,.925,c(9071176,.7));Xe.rotation.y=.12,f(1.55,.3,.1,.12,.9,1.08,c(n.id==="loft"?2829616:14209734,.35,.4)),h(1.55,1.1,.3,.04,y),f(2.2,.3,.16,.1,.9,.99,c(n.counter,.5));for(let[E,D]of[[2.13,.26],[2.27,.31],[2.2,.37]])h(E,1,D,.05,c(14257980,.6));let Ae=E=>"#"+E.toString(16).padStart(6,"0"),De=(E,D,B,H,G,Z,Q)=>{if(!i.canvasTex)return;let Te=i.canvasTex(256,Math.round(256*G/H),(tt,Ge,ft)=>{let Zt=Q,Kt=()=>(Zt=Zt*16807%2147483647)/2147483647,jn=[n.cushion,n.sofa,n.wood,n.accent.bedroom,n.throw].map(Ae);tt.fillStyle=Ae(n.id==="loft"?14210768:16052454),tt.fillRect(0,0,Ge,ft);for(let dt=0;dt<5;dt++){tt.globalAlpha=.82,tt.fillStyle=jn[(dt+Q)%jn.length],tt.beginPath();let jt=Ge*(.18+Kt()*.64),fn=ft*(.3+Kt()*.45),Bn=ft*(.16+Kt()*.22);dt%2?tt.arc(jt,fn,Bn,Math.PI,Math.PI*2):tt.ellipse(jt,fn,Bn*1.2,Bn*.75,Kt()*3,0,7),tt.fill()}tt.globalAlpha=1,tt.strokeStyle="#26282b",tt.lineWidth=2,tt.beginPath(),tt.moveTo(Ge*.08,ft*.78),tt.bezierCurveTo(Ge*.35,ft*.5,Ge*.6,ft*.95,Ge*.93,ft*.62),tt.stroke(),tt.fillStyle=Ae(n.cushion),tt.beginPath(),tt.arc(Ge*.78,ft*.24,ft*.07,0,7),tt.fill()},1,1),ye=new it({map:Te,roughness:.85});ye.userData.own=!0;let $e=new _e(new kn(H,G),ye);$e.position.set(E+Z*.024,D,B),$e.rotation.y=Z*Math.PI/2,$e.userData.hideLow=!0,s.add($e);let Et=u(Math.min(E,E+Z*.022),B-H/2-.025,Math.max(E,E+Z*.022),B+H/2+.025,D-G/2-.025,D+G/2+.025,n.classic?c(n.metal,.35,.8):n.id==="loft"?y:v);Et.userData.hideLow=!0,Et.castShadow=!1};De(.013,1.62,5.35,1.35,.85,1,5),De(4.192,1.6,5.2,.7,.95,1,9),De(p-.013,1.9,5.6,1.1,.6,-1,13);{let G=T;u(4.2,4.25,5.03,6.17,.05,.27,G,!0);for(let[Z,Q]of[[4.25+.11,(4.25+6.17)/2-.004],[(4.25+6.17)/2+.004,6.17-.11]])u(4.2+.2,Z,5.03+.005,Q,.27,.41,G),u(4.2+.08,Z,4.2+.27,Q,.4,.83,G);u(4.2,4.25,4.2+.1,6.17,.05,.76,G),u(4.2,4.25,5.03-.02,4.25+.11,.05,.58,G),u(4.2,6.17-.11,5.03-.02,6.17,.05,.58,G)}g(4.57,.62,4.62,.46,.46,.17,S,0,-1.2,0,3),g(4.57,.62,5.8,.46,.46,.17,S,0,-1.2,0,6);let ut=(E,D,B)=>{let Z=(E+D)/2,Q=c(1513499,.45,.1),Te=c(723983,.12,.2),ye=c(12172996,.3,.8),$e=Z,Et=6.24;u(6.56,E,7.16,D,.715,.745,v,!0);for(let dt of[E+.1,D-.1])u(6.56+.08,dt-.03,7.16-.06,dt+.03,0,.03,y),u(6.76,dt-.035,6.86,dt+.035,.03,.69,y),u(6.56+.1,dt-.025,7.16-.08,dt+.025,.685,.715,y);u(7.09,E+.14,7.11,D-.14,.5,.69,y),u(6.985,Z-.305,7.01,Z+.305,.9,1.26,Q),u(6.981,Z-.297,6.986,Z+.297,.912,1.252,Te),u(7.01,Z-.03,7.03,Z+.03,.76,1.1,ye),u(6.9,Z-.11,7.08,Z+.11,.745,.753,ye),u(6.575,Z-.36,6.845,Z+.36,.745,.748,c(n.id==="loft"?3816512:9407104,.9)),u(6.62,Z-.3,6.74,Z+.06,.748,.76,c(14277340,.5));let tt=c(16053490,.6);for(let dt=0;dt<4;dt++)for(let jt=0;jt<13;jt++)u(6.63+dt*.026,Z-.29+jt*.0262,6.652+dt*.026,Z-.268+jt*.0262,.76,.765,tt);h(6.68,.752,Z+.19,.03,c(16053490,.4)).scale.set(1.75,.9,1),f(6.76,E+.16,.04,.035,.745,.835,c(B?n.cushion:15328991,.35),24);let Ge=u(6.64,D-.29,6.84,D-.15,.745,.758,c(B?3030876:3815994,.7));Ge.rotation.y=.12;let ft=B?D-.12:E+.12;f(7.03,ft,.075,.08,.745,.765,y,28),f(7.03,ft,.007,.007,.76,1.15,y,10);{let dt=d(new _t(.007,.007,.34,10),y,6.875,1.19,ft,0,0,1.33);dt.castShadow=!0}{let dt=d(new _t(.03,.075,.09,28,1,!0),y,6.71,1.2,ft);dt.material.side=yt,h(6.71,1.175,ft,.026,o(B?"desk2":"desk1",B?"\u041B\u0430\u043C\u043F\u0430, \u0441\u0442\u0456\u043B 2":"\u041B\u0430\u043C\u043F\u0430, \u0441\u0442\u0456\u043B 1",6.71,1.13,ft,.9,{up:.24,size:.1}))}let Zt=new gt;Zt.position.set(Et,0,$e+(B?.04:-.05)),Zt.rotation.y=B?.35:-.2,s.add(Zt);let Kt=(dt,jt,fn,Bn,cs,nl=0,L=0,q=0)=>{let j=new _e(dt,jt);j.position.set(fn,Bn,cs),j.rotation.set(nl,L,q),j.castShadow=j.receiveShadow=!0,Zt.add(j)};for(let dt=0;dt<5;dt++){let jt=dt*Math.PI*.4+.3,fn=Math.cos(jt),Bn=Math.sin(jt);Kt(Ft(.29,.028,.045,.01),Q,fn*.15,.085,Bn*.15,0,-jt,.09),Kt(new _t(.027,.027,.04,16),Q,fn*.29,.027,Bn*.29,Math.PI/2,0,jt)}Kt(new _t(.024,.03,.32,18),ye,0,.26,0),Kt(Ft(.24,.04,.2,.01),Q,0,.425,0);let jn=B?S:w;Kt(Ft(.49,.085,.5,.038),jn,.01,.485,0);{let dt=new kn(.46,.6,16,12),jt=dt.attributes.position;for(let fn=0;fn<jt.count;fn++){let Bn=jt.getX(fn),cs=jt.getY(fn);jt.setX(fn,Bn*(1-.16*Math.max(0,cs/.3)**2)),jt.setZ(fn,Bn*Bn*.55+Math.sin((cs+.3)*5.2)*.028)}dt.computeVertexNormals();for(let[fn,Bn]of[[0,jn],[-.022,Q]])Bn.side=yt,Kt(dt,Bn,-.235+fn,.86,0,0,Math.PI/2,0)}Kt(Ft(.03,.36,.06,.01),Q,-.262,.6,0);for(let dt of[-1,1])Kt(Ft(.035,.2,.03,.01),Q,-.02,.57,dt*.275),Kt(Ft(.25,.03,.075,.012),Q,.02,.68,dt*.275);t.push([Et-.24,$e-.24,Et+.24,$e+.24,2])};ut(4,5.2,0),ut(5.4,6.6,1),u(4.19,3.15,4.55,3.95,0,2.1,v,!0);let me=(()=>{let E=7;return()=>(E=E*16807%2147483647)/2147483647})(),Ve=[9190196,3030876,13214026,6126956,15195336,3815994];for(let E=0;E<5;E++){let D=.05+E*.41;u(4.2,3.17,4.55,3.93,D,D+.02,c(n.wood,.6));let B=3.2;for(;B<3.85;){let H=.03+me()*.04,G=.22+me()*.1;u(4.25,B,4.5,B+H,D+.02,D+.02+G,c(Ve[me()*6|0],.8)),B+=H+.005}}u(4.6,4,6.3,6.4,.002,.012,c(n.rug2,1));let He=p-.01,Je=He-2.05,Le=4.775,lt=6.425;u(Je,Le,He,lt,0,.36,n.id==="loft"?c(n.bed,.8):v,!0);for(let E of[Le+.42,lt-.42])u(Je-.004,E-.36,Je+.012,E+.36,.05,.27,v);u(Je+.04,Le+.04,He-.05,lt-.04,.34,.56,A),d(R0(Je+.03,Le+.03,He-.62,lt-.03,.57,.3,.075,4),x(n.duvet));{let E=c(n.throw,.95);E.side=yt,d(R0(Je+.12,Le+.01,Je+.62,lt-.01,.648,.26,.02,9,{z0:1,z1:1}),E)}for(let[E,D]of[[Le+.42,2],[lt-.42,7]])g(He-.3,.72,E,.48,.68,.19,x(16448250),0,-.45,0,D),g(He-.5,.67,E,.46,.66,.17,x(n.duvet),0,-.25,0,D+3);u(He-.05,Le,He,lt,0,.91,n.id==="loft"?c(n.bed,.8):v),u(He-.12,Le+.04,He-.045,lt-.04,.5,1.02,c(n.classic?n.sofa:n.textile,.95));for(let[E,D,B]of[[Le-.44,"bedL","\u041B\u0430\u043C\u043F\u0430 \u0431\u0456\u043B\u044F \u043B\u0456\u0436\u043A\u0430"],[lt+.03,"bedR","\u041B\u0430\u043C\u043F\u0430 \u0431\u0456\u043B\u044F \u043B\u0456\u0436\u043A\u0430"]]){u(He-.48,E,He-.005,E+.41,0,.56,v,!0);for(let Q of[.05,.3])u(He-.494,E+.012,He-.48,E+.398,Q,Q+.235,v),u(He-.508,E+.14,He-.494,E+.27,Q+.17,Q+.18,y);let H=He-.24,G=E+.2;f(H,G,.055,.06,.56,.575,y,28),f(H,G,.009,.009,.575,.8,y,10);let Z=d(new _t(.085,.115,.15,40,1,!0),c(n.shade,.6),H,.85,G);Z.material.side=yt,h(H,.85,G,.03,o(D,B,H,.87,G,1,{up:.22})),u(H-.16,G+.09,H-.02,G+.18,.56,.58,c(6126956,.7))}u(7.8,4.3,9.6,7,.002,.012,c(n.rug,1)),u(8.52,2.96,p-.01,3.56,0,2.25,c(n.id==="scandi"?16052972:n.id==="loft"?2500651:n.id==="lviv"?16052198:14273461,.6),!0);for(let E of[9.11,9.7])u(E-.003,3.56,E+.003,3.57,.05,2.2,c(3355443,.6));for(let E of[9,9.22,9.59,9.81])u(E-.008,3.57,E+.008,3.6,.95,1.35,c(12172996,.25,.9));if(e.closet){let E=e.closet,D=c(n.id==="loft"?2500651:n.id==="lviv"?16052198:n.upper,.55),B=c(12172996,.25,.9),H=[n.sofa,n.textile,n.throw,n.cushion,n.duvet,3028032,14275786,8030874].map(Ge=>c(Ge,.95)),G=3,Z=()=>(G=G*16807%2147483647)/2147483647,Q=E.x1+.02,Te=E.x2-.62,ye=.56;for(let Ge of[Q,(Q+Te)/2-.25,(Q+Te)/2+.25,Te-.02])u(Ge-.01,.01,Ge+.01,ye,0,2.3,D,!0);u(Q,.01,Te,ye,2.28,2.3,D),u(Q,.01,Te,ye,0,.06,D);for(let[Ge,ft]of[[Q+.01,(Q+Te)/2-.26],[(Q+Te)/2+.26,Te-.03]]){u(Ge,.01,ft,ye,1.9,1.92,D),u(Ge,ye/2-.01,ft,ye/2+.01,1.78,1.8,B);for(let Zt=Ge+.05;Zt<ft-.04;Zt+=.045+Z()*.03){let Kt=.65+Z()*.35;u(Zt-.012,.07,Zt+.012,ye-.05,1.78-Kt,1.77,H[Z()*H.length|0])}u(Ge+.02,.05,ft-.02,ye-.05,.12,.14,D);for(let Zt=Ge+.1;Zt<ft-.1;Zt+=.22)u(Zt-.08,.1,Zt+.08,.36,.14,.24,H[5])}for(let Ge=.4;Ge<2.2;Ge+=.36)u((Q+Te)/2-.25,.01,(Q+Te)/2+.25,ye,Ge,Ge+.02,D);for(let Ge=.42;Ge<2.2;Ge+=.36)u((Q+Te)/2-.2,.08,(Q+Te)/2+.2,ye-.08,Ge,Ge+.18,H[Z()*4|0]);let $e=E.x1+.42,Et=ye+.02,tt=E.z2-.02;u(E.x1+.01,Et,$e,Et+.02,0,2.3,D,!0),u(E.x1+.01,tt-.02,$e,tt,0,2.3,D,!0);for(let Ge=.05;Ge<2.35;Ge+=.45)u(E.x1+.01,Et,$e,tt,Ge,Ge+.02,D,!0);for(let Ge=.07;Ge<2.2;Ge+=.45)for(let ft=Et+.06;ft<tt-.3;ft+=.36)Z()>.25&&u(E.x1+.05,ft,$e-.04,ft+.3,Ge,Ge+.2+Z()*.12,c([14272680,15262940,n.cushion,10133670][Z()*4|0],.85));u(E.x2-.5,.002,E.x2-.08,.02,1.62,1.7,v);for(let Ge of[E.x2-.44,E.x2-.29,E.x2-.14])u(Ge-.008,.02,Ge+.008,.07,1.64,1.66,y)}else{u(4.35,.01,5.95,.6,0,2.5,c(n.id==="loft"?2500651:n.upper,.55),!0);for(let E of[4.75,5.15,5.55])u(E-.003,.6,E+.003,.61,.05,2.45,c(3355443,.6))}u(7.32,.02,7.74,.36,0,.42,v,!0),u(7.33,.03,7.73,.35,.42,.47,T);let et=new _e(new _t(.35,.35,.02,40),new it({color:13621470,roughness:.05,metalness:.9}));et.rotation.x=Math.PI/2,et.position.set(7.95,1.25,.012),et.scale.set(.7,1,.7),s.add(et);let Rt=new _e(new Li(.36,.015,8,40),y);Rt.position.copy(et.position),Rt.position.z+=.005,Rt.scale.set(.7,.7,1),s.add(Rt);{let E={scandi:[15000026,8822932],japandi:[14536891,8357218],loft:[9145743,3093046],lviv:[15394006,3103304],avtor:[15129803,10246198]}[n.id]||[15000026,8822932],D=S0("slab",E[0]),B=S0("stick",E[1]),H=e.height,G=.004,Z=(ft,Zt,Kt,jn,dt,jt,fn,Bn)=>{let cs=new kn(jn-Kt,jt-dt),nl=cs.attributes.uv,L=cs.attributes.position,q=(Kt+jn)/2,j=(dt+jt)/2;for(let $=0;$<L.count;$++)nl.setXY($,L.getX($)+q-Kt,L.getY($)+j);let J=new _e(cs,Bn);ft==="x"?(J.position.set(q,j,Zt+fn*G),J.rotation.y=fn>0?0:Math.PI):(J.position.set(Zt+fn*G,j,q),J.rotation.y=fn*Math.PI/2),J.receiveShadow=!0,J.userData.wallLike=!0,J.userData.y1=dt,J.userData.h=jt-dt,s.add(J)},Q=8.59,Te=p;Z("x",1.12,Q,Te,0,H,1,D),Z("x",2.83,Q,Te,0,H,-1,B),Z("z",Te,1.12,2.83,0,H,-1,D),Z("z",Q,1.12,1.68,0,H,1,D),Z("z",Q,2.5,2.83,0,H,1,D),Z("z",Q,1.68,2.5,2.17,H,1,D),Z("x",0,Q,Te,0,H,1,D),Z("x",1,Q,Te,0,H,-1,D),Z("z",Te,0,1,0,H,-1,B),Z("z",Q,0,.19,0,H,1,D),Z("z",Q,.19,.97,2.17,H,1,D);let ye=n.id==="loft"?c(1513499,.4,.5):n.classic||n.id==="avtor"?c(12095818,.28,.85):c(12896717,.14,.95),$e=new it({color:13950176,roughness:.03,metalness:.95});d(Ft(.6,.8,.02,.008),$e,9.12,1.5,2.812),d(Ft(.62,.82,.012,.006),ye,9.12,1.5,2.82);let Et=9.9,tt=1.13;f(Et,tt+.05,.011,.011,1.02,2.12,ye,16),d(new _t(.011,.011,.36,16),ye,Et,2.12,tt+.22,Math.PI/2),f(Et,tt+.4,.125,.125,2.085,2.095,ye,48),f(Et,tt+.4,.012,.02,2.095,2.125,ye,16),d(new _t(.02,.02,.27,20),ye,Et,1.02,tt+.06,0,0,Math.PI/2),d(new _t(.011,.011,.13,14),ye,Et,.985,tt+.13,1.25),d(new _t(.035,.022,.03,28),ye,Et+.09,1.55,tt+.09,1.1),d(new _t(.01,.01,.2,12),ye,Et+.09,1.46,tt+.075,.12);let Ge=new it({color:14675694,transparent:!0,opacity:.2,roughness:.03,depthWrite:!1});{let ft=d(new mn(.008,1.45,.82),Ge,9.54,1.285,1.545);ft.castShadow=!1}f(9.54,1.955,.008,.008,.56,2.01,ye,12);for(let ft of[1.3,1.62])f(Q+.07,ft,.011,.011,1,1.75,ye,14);for(let ft=0;ft<7;ft++)d(new _t(.008,.008,.32,12),ye,Q+.07,1.05+ft*.105,1.46,Math.PI/2);d(Ft(.035,.42,.24,.012),c(n.cushion,.95),Q+.085,1.48,1.46),d(new _t(.05,.05,.1,28),c(16184817,.92),9.55,.72,.945,0,0,Math.PI/2),d(new _t(.007,.007,.15,10),ye,9.55,.72,.945,0,0,Math.PI/2)}let V=c(5208650,.42),Ce=c(4155965,.42),ie=(E,D,B)=>{f(E,D,.16,.12,0,.32,c(n.id==="loft"?2829616:n.classic?12095818:15327956,.7)),f(E,D,.145,.145,.27,.3,c(3877406,.89),24),V.side=Ce.side=yt;let H=Math.round(30*B)+8;for(let G=0;G<3;G++){let Z=G*2.1+E,Q=d(new _t(.007,.012,B*.95,8),c(5916210,.85),E+Math.cos(Z)*.05,.28+B*.46,D+Math.sin(Z)*.05,Math.sin(Z)*.12,0,-Math.cos(Z)*.12);Q.receiveShadow=!0}for(let G=0;G<H;G++){let Z=G*2.39996,Q=(G+.5)/H,Te=.03+.09*Q;d(_i(.2+.09*Math.sin(G*1.7)+.05*(1-Q),.105,.55+.3*(1-Q)),G%2?V:Ce,E+Math.cos(Z)*Te,.42+B*.85*Q,D-Math.sin(Z)*Te,0,Z,.25+.75*Q)}t.push([E-.2,D-.2,E+.2,D+.2,2])};return X===0?ie(.42,7.32,1.1):ie(.4,7.35,1),n.plants>1&&ie(9.95,7.3,.8),n.plants>2&&ie(4.6,7.05,.7),s}var tR=new Ue,Qx=new ht,pr=new I;function C0(n){let e=0;for(let l of n)e+=l.geo.index?l.geo.index.count:l.geo.attributes.position.count;let t=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*2),r=0,o=0;for(let{geo:l,matrix:c}of n){let u=l.attributes.position,f=l.attributes.normal,h=l.index;Qx.getNormalMatrix(c);let d=h?h.count:u.count,g=r/3;for(let x=0;x<d;x++){let p=h?h.getX(x):x;pr.fromBufferAttribute(u,p).applyMatrix4(c),t[r]=pr.x,t[r+1]=pr.y,t[r+2]=pr.z,pr.fromBufferAttribute(f,p).applyMatrix3(Qx).normalize(),i[r]=pr.x,i[r+1]=pr.y,i[r+2]=pr.z,r+=3}T0(t,i,s,g,d,o++*.731%5)}let a=new St;return a.setAttribute("position",new At(t,3)),a.setAttribute("normal",new At(i,3)),a.setAttribute("uv",new At(s,2)),a.userData.triUV=!0,a}function Vn(n,e){n.updateWorldMatrix(!0,!0);let t=new Ue().copy(n.matrixWorld).invert(),i=new Map,s=[],r=o=>{for(let a of o.children){let l=a.userData;if(!(!e&&(l.keep||l.wallLike||l.openable||l.hideLow||!a.visible)))if(a.isMesh&&!a.isInstancedMesh&&!Array.isArray(a.material)&&(!a.material.map||a.material.userData.tri)&&a.geometry.attributes.normal&&!a.children.length){let c=a.material.uuid+":"+(a.castShadow?1:0)+(a.receiveShadow?1:0)+":"+a.layers.mask+":"+a.renderOrder;i.has(c)||i.set(c,{sample:a,items:[]}),i.get(c).items.push({geo:a.geometry,matrix:new Ue().multiplyMatrices(t,a.matrixWorld)}),s.push(a)}else!a.isMesh&&!a.isLight&&!a.isLine&&!a.isLineSegments&&!a.isSprite&&r(a)}};r(n);for(let o of s)o.parent.remove(o);for(let{sample:o,items:a}of i.values()){let l=new _e(C0(a),o.material);l.castShadow=o.castShadow,l.receiveShadow=o.receiveShadow,l.layers.mask=o.layers.mask,l.renderOrder=o.renderOrder,n.add(l)}return n}var ev=Math.pow(2,-24),nh=Symbol("SKIP_GENERATION");function P0(n){return n.index?n.index.count:n.attributes.position.count}function Ms(n){return P0(n)/3}function I0(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function tv(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=I0(t,i);n.setIndex(new At(s,1));for(let r=0;r<t;r++)s[r]=r}}function D0(n,e){let t=Ms(n),i=e||n.drawRange,s=i.start/3,r=(i.start+i.count)/3,o=Math.max(0,s),a=Math.min(t,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function L0(n,e){if(!n.groups||!n.groups.length)return D0(n,e);let t=[],i=new Set,s=e||n.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let l of n.groups){let c=l.start/3,u=(l.start+l.count)/3;i.add(Math.max(r,c)),i.add(Math.min(o,u))}let a=Array.from(i.values()).sort((l,c)=>l-c);for(let l=0;l<a.length-1;l++){let c=a[l],u=a[l+1];t.push({offset:Math.floor(c),count:Math.floor(u-c)})}return t}function nv(n,e){let t=Ms(n),i=L0(n,e).sort((o,a)=>o.offset-a.offset),s=i[i.length-1];s.count=Math.min(t-s.offset,s.count);let r=0;return i.forEach(({count:o})=>r+=o),t!==r}function ih(n,e,t,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,f=1/0,h=1/0,d=1/0,g=-1/0,x=-1/0,p=-1/0;for(let m=e*6,_=(e+t)*6;m<_;m+=6){let v=n[m+0],y=n[m+1],w=v-y,S=v+y;w<r&&(r=w),S>l&&(l=S),v<f&&(f=v),v>g&&(g=v);let T=n[m+2],A=n[m+3],b=T-A,M=T+A;b<o&&(o=b),M>c&&(c=M),T<h&&(h=T),T>x&&(x=T);let R=n[m+4],C=n[m+5],U=R-C,O=R+C;U<a&&(a=U),O>u&&(u=O),R<d&&(d=R),R>p&&(p=R)}i[0]=r,i[1]=o,i[2]=a,i[3]=l,i[4]=c,i[5]=u,s[0]=f,s[1]=h,s[2]=d,s[3]=g,s[4]=x,s[5]=p}function iv(n,e=null,t=null,i=null){let s=n.attributes.position,r=n.index?n.index.array:null,o=Ms(n),a=s.normalized,l;e===null?(l=new Float32Array(o*6*4),t=0,i=o):(l=e,t=t||0,i=i||o);let c=s.array,u=s.offset||0,f=3;s.isInterleavedBufferAttribute&&(f=s.data.stride);let h=["getX","getY","getZ"];for(let d=t;d<t+i;d++){let g=d*3,x=d*6,p=g+0,m=g+1,_=g+2;r&&(p=r[p],m=r[m],_=r[_]),a||(p=p*f+u,m=m*f+u,_=_*f+u);for(let v=0;v<3;v++){let y,w,S;a?(y=s[h[v]](p),w=s[h[v]](m),S=s[h[v]](_)):(y=c[p+v],w=c[m+v],S=c[_+v]);let T=y;w<T&&(T=w),S<T&&(T=S);let A=y;w>A&&(A=w),S>A&&(A=S);let b=(A-T)/2,M=v*2;l[x+M+0]=T+b,l[x+M+1]=b+(Math.abs(T)+b)*ev}}return l}function Qt(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function F0(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let s=n[i+3]-n[i];s>t&&(t=s,e=i)}return e}function N0(n,e){e.set(n)}function U0(n,e,t){let i,s;for(let r=0;r<3;r++){let o=r+3;i=n[r],s=e[r],t[r]=i<s?i:s,i=n[o],s=e[o],t[o]=i>s?i:s}}function zl(n,e,t){for(let i=0;i<3;i++){let s=e[n+2*i],r=e[n+2*i+1],o=s-r,a=s+r;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function ma(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}var Xs=32,fE=(n,e)=>n.candidate-e.candidate,mr=new Array(Xs).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),sh=new Float32Array(6);function av(n,e,t,i,s,r){let o=-1,a=0;if(r===0)o=F0(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=F0(n),o!==-1&&(a=dE(t,i,s,o));else if(r===2){let l=ma(n),c=1.25*s,u=i*6,f=(i+s)*6;for(let h=0;h<3;h++){let d=e[h],p=(e[h+3]-d)/Xs;if(s<Xs/4){let m=[...mr];m.length=s;let _=0;for(let y=u;y<f;y+=6,_++){let w=m[_];w.candidate=t[y+2*h],w.count=0;let{bounds:S,leftCacheBounds:T,rightCacheBounds:A}=w;for(let b=0;b<3;b++)A[b]=1/0,A[b+3]=-1/0,T[b]=1/0,T[b+3]=-1/0,S[b]=1/0,S[b+3]=-1/0;zl(y,t,S)}m.sort(fE);let v=s;for(let y=0;y<v;y++){let w=m[y];for(;y+1<v&&m[y+1].candidate===w.candidate;)m.splice(y+1,1),v--}for(let y=u;y<f;y+=6){let w=t[y+2*h];for(let S=0;S<v;S++){let T=m[S];w>=T.candidate?zl(y,t,T.rightCacheBounds):(zl(y,t,T.leftCacheBounds),T.count++)}}for(let y=0;y<v;y++){let w=m[y],S=w.count,T=s-w.count,A=w.leftCacheBounds,b=w.rightCacheBounds,M=0;S!==0&&(M=ma(A)/l);let R=0;T!==0&&(R=ma(b)/l);let C=1+1.25*(M*S+R*T);C<c&&(o=h,c=C,a=w.candidate)}}else{for(let v=0;v<Xs;v++){let y=mr[v];y.count=0,y.candidate=d+p+v*p;let w=y.bounds;for(let S=0;S<3;S++)w[S]=1/0,w[S+3]=-1/0}for(let v=u;v<f;v+=6){let S=~~((t[v+2*h]-d)/p);S>=Xs&&(S=Xs-1);let T=mr[S];T.count++,zl(v,t,T.bounds)}let m=mr[Xs-1];N0(m.bounds,m.rightCacheBounds);for(let v=Xs-2;v>=0;v--){let y=mr[v],w=mr[v+1];U0(y.bounds,w.rightCacheBounds,y.rightCacheBounds)}let _=0;for(let v=0;v<Xs-1;v++){let y=mr[v],w=y.count,S=y.bounds,A=mr[v+1].rightCacheBounds;w!==0&&(_===0?N0(S,sh):U0(S,sh,sh)),_+=w;let b=0,M=0;_!==0&&(b=ma(sh)/l);let R=s-_;R!==0&&(M=ma(A)/l);let C=1+1.25*(b*_+M*R);C<c&&(o=h,c=C,a=y.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function dE(n,e,t,i){let s=0;for(let r=e,o=e+t;r<o;r++)s+=n[r*6+i*2];return s/t}var ga=class{constructor(){this.boundingData=new Float32Array(6)}};function lv(n,e,t,i,s,r){let o=i,a=i+s-1,l=r.pos,c=r.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){for(let u=0;u<3;u++){let f=e[o*3+u];e[o*3+u]=e[a*3+u],e[a*3+u]=f}for(let u=0;u<6;u++){let f=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=f}o++,a--}else return o}}function cv(n,e,t,i,s,r){let o=i,a=i+s-1,l=r.pos,c=r.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){let u=n[o];n[o]=n[a],n[a]=u;for(let f=0;f<6;f++){let h=t[o*6+f];t[o*6+f]=t[a*6+f],t[a*6+f]=h}o++,a--}else return o}}function ln(n,e){return e[n+15]===65535}function xn(n,e){return e[n+6]}function Mn(n,e){return e[n+14]}function Yn(n){return n+8}function Fn(n,e){return e[n+6]}function xa(n,e){return e[n+7]}var uv,Hl,rh,hv,pE=Math.pow(2,32);function oh(n){return"count"in n?1:1+oh(n.left)+oh(n.right)}function fv(n,e,t){return uv=new Float32Array(t),Hl=new Uint32Array(t),rh=new Uint16Array(t),hv=new Uint8Array(t),B0(n,e)}function B0(n,e){let t=n/4,i=n/2,s="count"in e,r=e.boundingData;for(let o=0;o<6;o++)uv[t+o]=r[o];if(s)if(e.buffer){let o=e.buffer;hv.set(new Uint8Array(o),n);for(let a=n,l=n+o.byteLength;a<l;a+=32){let c=a/2;ln(c,rh)||(Hl[a/4+6]+=t)}return n+o.byteLength}else{let o=e.offset,a=e.count;return Hl[t+6]=o,rh[i+14]=a,rh[i+15]=65535,n+32}else{let o=e.left,a=e.right,l=e.splitAxis,c;if(c=B0(n+32,o),c/4>pE)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Hl[t+6]=c/4,c=B0(c,a),Hl[t+7]=l,c}}function mE(n,e){let t=(n.index?n.index.count:n.attributes.position.count)/3,i=t>2**16,s=i?4:2,r=e?new SharedArrayBuffer(t*s):new ArrayBuffer(t*s),o=i?new Uint32Array(r):new Uint16Array(r);for(let a=0,l=o.length;a<l;a++)o[a]=a;return o}function gE(n,e,t,i,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:l,onProgress:c,indirect:u}=s,f=n._indirectBuffer,h=n.geometry,d=h.index?h.index.array:null,g=u?cv:lv,x=Ms(h),p=new Float32Array(6),m=!1,_=new ga;return ih(e,t,i,_.boundingData,p),y(_,t,i,p),_;function v(w){c&&c(w/x)}function y(w,S,T,A=null,b=0){if(!m&&b>=r&&(m=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(h))),T<=a||b>=r)return v(S+T),w.offset=S,w.count=T,w;let M=av(w.boundingData,A,e,S,T,l);if(M.axis===-1)return v(S+T),w.offset=S,w.count=T,w;let R=g(f,d,e,S,T,M);if(R===S||R===S+T)v(S+T),w.offset=S,w.count=T;else{w.splitAxis=M.axis;let C=new ga,U=S,O=R-S;w.left=C,ih(e,U,O,C.boundingData,p),y(C,U,O,p,b+1);let Y=new ga,k=R,W=T-O;w.right=Y,ih(e,k,W,Y.boundingData,p),y(Y,k,W,p,b+1)}return w}}function dv(n,e){let t=n.geometry;e.indirect&&(n._indirectBuffer=mE(t,e.useSharedArrayBuffer),nv(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),n._indirectBuffer||tv(t,e);let i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=iv(t),r=e.indirect?D0(t,e.range):L0(t,e.range);n._roots=r.map(o=>{let a=gE(n,s,o.offset,o.count,e),l=oh(a),c=new i(32*l);return fv(0,a,c),c})}var bi=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}setFromPoints(e,t){let i=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};bi.prototype.setFromBox=(function(){let n=new I;return function(t,i){let s=i.min,r=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){n.x=s.x*l+r.x*(1-l),n.y=s.y*c+r.y*(1-c),n.z=s.z*u+r.z*(1-u);let f=t.dot(n);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var RR=(function(){let n=new bi;return function(t,i){let s=t.points,r=t.satAxes,o=t.satBounds,a=i.points,l=i.satAxes,c=i.satBounds;for(let u=0;u<3;u++){let f=o[u],h=r[u];if(n.setFromPoints(h,a),f.isSeparated(n))return!1}for(let u=0;u<3;u++){let f=c[u],h=l[u];if(n.setFromPoints(h,s),f.isSeparated(n))return!1}}})();var xE=(function(){let n=new I,e=new I,t=new I;return function(s,r,o){let a=s.start,l=n,c=r.start,u=e;t.subVectors(a,c),n.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let f=t.dot(u),h=u.dot(l),d=u.dot(u),g=t.dot(l),p=l.dot(l)*d-h*h,m,_;p!==0?m=(f*h-g*d)/p:m=0,_=(f+m*h)/d,o.x=m,o.y=_}})(),Vl=(function(){let n=new oe,e=new I,t=new I;return function(s,r,o,a){xE(s,r,n);let l=n.x,c=n.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=s.start:u=s.end;let f;c<0?f=r.start:f=r.end;let h=e,d=t;if(s.closestPointToPoint(f,!0,e),r.closestPointToPoint(u,!0,t),h.distanceToSquared(f)<=d.distanceToSquared(u)){o.copy(h),a.copy(f);return}else{o.copy(u),a.copy(d);return}}}})(),pv=(function(){let n=new I,e=new I,t=new ni,i=new xi;return function(r,o){let{radius:a,center:l}=r,{a:c,b:u,c:f}=o;if(i.start=c,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a||(i.start=c,i.end=f,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a)||(i.start=u,i.end=f,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let m=x.projectPoint(l,e);if(o.containsPoint(m))return!0}return!1}})();var vE=1e-15;function O0(n){return Math.abs(n)<vE}var Jn=class extends ui{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new I),this.satBounds=new Array(4).fill().map(()=>new bi),this.points=[this.a,this.b,this.c],this.sphere=new xs,this.plane=new ni,this.needsUpdate=!0}intersectsSphere(e){return pv(e,this)}update(){let e=this.a,t=this.b,i=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],u=o[1];c.subVectors(e,t),u.setFromPoints(c,s);let f=r[2],h=o[2];f.subVectors(t,i),h.setFromPoints(f,s);let d=r[3],g=o[3];d.subVectors(i,e),g.setFromPoints(d,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};Jn.prototype.closestPointToSegment=(function(){let n=new I,e=new I,t=new xi;return function(s,r=null,o=null){let{start:a,end:l}=s,c=this.points,u,f=1/0;for(let h=0;h<3;h++){let d=(h+1)%3;t.start.copy(c[h]),t.end.copy(c[d]),Vl(t,s,n,e),u=n.distanceToSquared(e),u<f&&(f=u,r&&r.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),u=a.distanceToSquared(n),u<f&&(f=u,r&&r.copy(n),o&&o.copy(a)),this.closestPointToPoint(l,n),u=l.distanceToSquared(n),u<f&&(f=u,r&&r.copy(n),o&&o.copy(l)),Math.sqrt(f)}})();Jn.prototype.intersectsTriangle=(function(){let n=new Jn,e=new Array(3),t=new Array(3),i=new bi,s=new bi,r=new I,o=new I,a=new I,l=new I,c=new I,u=new xi,f=new xi,h=new xi,d=new I;function g(x,p,m){let _=x.points,v=0,y=-1;for(let w=0;w<3;w++){let{start:S,end:T}=u;S.copy(_[w]),T.copy(_[(w+1)%3]),u.delta(o);let A=O0(p.distanceToPoint(S));if(O0(p.normal.dot(o))&&A){m.copy(u),v=2;break}let b=p.intersectLine(u,d);if(!b&&A&&d.copy(S),(b||A)&&!O0(d.distanceTo(T))){if(v<=1)(v===1?m.start:m.end).copy(d),A&&(y=v);else if(v>=2){(y===1?m.start:m.end).copy(d),v=2;break}if(v++,v===2&&y===-1)break}}return v}return function(p,m=null,_=!1){this.needsUpdate&&this.update(),p.isExtendedTriangle?p.needsUpdate&&p.update():(n.copy(p),n.update(),p=n);let v=this.plane,y=p.plane;if(Math.abs(v.normal.dot(y.normal))>1-1e-10){let w=this.satBounds,S=this.satAxes;t[0]=p.a,t[1]=p.b,t[2]=p.c;for(let b=0;b<4;b++){let M=w[b],R=S[b];if(i.setFromPoints(R,t),M.isSeparated(i))return!1}let T=p.satBounds,A=p.satAxes;e[0]=this.a,e[1]=this.b,e[2]=this.c;for(let b=0;b<4;b++){let M=T[b],R=A[b];if(i.setFromPoints(R,e),M.isSeparated(i))return!1}for(let b=0;b<4;b++){let M=S[b];for(let R=0;R<4;R++){let C=A[R];if(r.crossVectors(M,C),i.setFromPoints(r,e),s.setFromPoints(r,t),i.isSeparated(s))return!1}}return m&&(_||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),m.start.set(0,0,0),m.end.set(0,0,0)),!0}else{let w=g(this,y,f);if(w===1&&p.containsPoint(f.end))return m&&(m.start.copy(f.end),m.end.copy(f.end)),!0;if(w!==2)return!1;let S=g(p,v,h);if(S===1&&this.containsPoint(h.end))return m&&(m.start.copy(h.end),m.end.copy(h.end)),!0;if(S!==2)return!1;if(f.delta(a),h.delta(l),a.dot(l)<0){let U=h.start;h.start=h.end,h.end=U}let T=f.start.dot(a),A=f.end.dot(a),b=h.start.dot(a),M=h.end.dot(a),R=A<b,C=T<M;return T!==M&&b!==A&&R===C?!1:(m&&(c.subVectors(f.start,h.start),c.dot(a)>0?m.start.copy(f.start):m.start.copy(h.start),c.subVectors(f.end,h.end),c.dot(a)<0?m.end.copy(f.end):m.end.copy(h.end)),!0)}}})();Jn.prototype.distanceToPoint=(function(){let n=new I;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Jn.prototype.distanceToTriangle=(function(){let n=new I,e=new I,t=["a","b","c"],i=new xi,s=new xi;return function(o,a=null,l=null){let c=a||l?i:null;if(this.intersectsTriangle(o,c))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let f=0;f<3;f++){let h,d=t[f],g=o[d];this.closestPointToPoint(g,n),h=g.distanceToSquared(n),h<u&&(u=h,a&&a.copy(n),l&&l.copy(g));let x=this[d];o.closestPointToPoint(x,n),h=x.distanceToSquared(n),h<u&&(u=h,a&&a.copy(x),l&&l.copy(n))}for(let f=0;f<3;f++){let h=t[f],d=t[(f+1)%3];i.set(this[h],this[d]);for(let g=0;g<3;g++){let x=t[g],p=t[(g+1)%3];s.set(o[x],o[p]),Vl(i,s,n,e);let m=n.distanceToSquared(e);m<u&&(u=m,a&&a.copy(n),l&&l.copy(e))}}return Math.sqrt(u)}})();var wn=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new I,this.max=new I,this.matrix=new Ue,this.invMatrix=new Ue,this.points=new Array(8).fill().map(()=>new I),this.satAxes=new Array(3).fill().map(()=>new I),this.satBounds=new Array(3).fill().map(()=>new bi),this.alignedSatBounds=new Array(3).fill().map(()=>new bi),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};wn.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,s=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let h=1*c|2*u|4*f,d=s[h];d.x=c?i.x:t.x,d.y=u?i.y:t.y,d.z=f?i.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let u=o[c],f=r[c],h=1<<c,d=s[h];u.subVectors(a,d),f.setFromPoints(u,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();wn.prototype.intersectsBox=(function(){let n=new bi;return function(t){this.needsUpdate&&this.update();let i=t.min,s=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,a[0].isSeparated(n)||(n.min=i.y,n.max=s.y,a[1].isSeparated(n))||(n.min=i.z,n.max=s.z,a[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let c=o[l],u=r[l];if(n.setFromBox(c,t),u.isSeparated(n))return!1}return!0}})();wn.prototype.intersectsTriangle=(function(){let n=new Jn,e=new Array(3),t=new bi,i=new bi,s=new I;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let h=0;h<3;h++){let d=a[h],g=l[h];if(t.setFromPoints(g,e),d.isSeparated(t))return!1}let c=o.satBounds,u=o.satAxes,f=this.points;for(let h=0;h<3;h++){let d=c[h],g=u[h];if(t.setFromPoints(g,f),d.isSeparated(t))return!1}for(let h=0;h<3;h++){let d=l[h];for(let g=0;g<4;g++){let x=u[g];if(s.crossVectors(d,x),t.setFromPoints(s,e),i.setFromPoints(s,f),t.isSeparated(i))return!1}}return!0}})();wn.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();wn.prototype.distanceToPoint=(function(){let n=new I;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();wn.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new xi),t=new Array(12).fill().map(()=>new xi),i=new I,s=new I;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,i),o.closestPointToPoint(i,s),l&&l.copy(i),c&&c.copy(s)),0;let u=a*a,f=o.min,h=o.max,d=this.points,g=1/0;for(let p=0;p<8;p++){let m=d[p];s.copy(m).clamp(f,h);let _=m.distanceToSquared(s);if(_<g&&(g=_,l&&l.copy(m),c&&c.copy(s),_<u))return Math.sqrt(_)}let x=0;for(let p=0;p<3;p++)for(let m=0;m<=1;m++)for(let _=0;_<=1;_++){let v=(p+1)%3,y=(p+2)%3,w=m<<v|_<<y,S=1<<p|m<<v|_<<y,T=d[w],A=d[S];e[x].set(T,A);let M=n[p],R=n[v],C=n[y],U=t[x],O=U.start,Y=U.end;O[M]=f[M],O[R]=m?f[R]:h[R],O[C]=_?f[C]:h[R],Y[M]=h[M],Y[R]=m?f[R]:h[R],Y[C]=_?f[C]:h[R],x++}for(let p=0;p<=1;p++)for(let m=0;m<=1;m++)for(let _=0;_<=1;_++){s.x=p?h.x:f.x,s.y=m?h.y:f.y,s.z=_?h.z:f.z,this.closestPointToPoint(s,i);let v=s.distanceToSquared(i);if(v<g&&(g=v,l&&l.copy(i),c&&c.copy(s),v<u))return Math.sqrt(v)}for(let p=0;p<12;p++){let m=e[p];for(let _=0;_<12;_++){let v=t[_];Vl(m,v,i,s);let y=i.distanceToSquared(s);if(y<g&&(g=y,l&&l.copy(i),c&&c.copy(s),y<u))return Math.sqrt(y)}}return Math.sqrt(g)}})();var xr=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var k0=class extends xr{constructor(){super(()=>new Jn)}},fi=new k0;var z0=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Nt=new z0;var vr,ya,va=[],lh=new xr(()=>new pn);function mv(n,e,t,i,s,r){vr=lh.getPrimitive(),ya=lh.getPrimitive(),va.push(vr,ya),Nt.setBuffer(n._roots[e]);let o=H0(0,n.geometry,t,i,s,r);Nt.clearBuffer(),lh.releasePrimitive(vr),lh.releasePrimitive(ya),va.pop(),va.pop();let a=va.length;return a>0&&(ya=va[a-1],vr=va[a-2]),o}function H0(n,e,t,i,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=Nt,u=n*2;if(ln(u,l)){let h=xn(n,c),d=Mn(u,l);return Qt(n,a,vr),i(h,d,!1,o,r+n,vr)}else{let M=function(C){let{uint16Array:U,uint32Array:O}=Nt,Y=C*2;for(;!ln(Y,U);)C=Yn(C),Y=C*2;return xn(C,O)},R=function(C){let{uint16Array:U,uint32Array:O}=Nt,Y=C*2;for(;!ln(Y,U);)C=Fn(C,O),Y=C*2;return xn(C,O)+Mn(Y,U)},h=Yn(n),d=Fn(n,c),g=h,x=d,p,m,_,v;if(s&&(_=vr,v=ya,Qt(g,a,_),Qt(x,a,v),p=s(_),m=s(v),m<p)){g=d,x=h;let C=p;p=m,m=C,_=v}_||(_=vr,Qt(g,a,_));let y=ln(g*2,l),w=t(_,y,p,o+1,r+g),S;if(w===2){let C=M(g),O=R(g)-C;S=i(C,O,!0,o+1,r+g,_)}else S=w&&H0(g,e,t,i,s,r,o+1);if(S)return!0;v=ya,Qt(x,a,v);let T=ln(x*2,l),A=t(v,T,m,o+1,r+x),b;if(A===2){let C=M(x),O=R(x)-C;b=i(C,O,!0,o+1,r+x,v)}else b=A&&H0(x,e,t,i,s,r,o+1);return!!b}}var Gl=new I,V0=new I;function gv(n,e,t={},i=0,s=1/0){let r=i*i,o=s*s,a=1/0,l=null;if(n.shapecast({boundsTraverseOrder:u=>(Gl.copy(e).clamp(u.min,u.max),Gl.distanceToSquared(e)),intersectsBounds:(u,f,h)=>h<a&&h<o,intersectsTriangle:(u,f)=>{u.closestPointToPoint(e,Gl);let h=e.distanceToSquared(Gl);return h<a&&(V0.copy(Gl),a=h,l=f),h<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(V0):t.point=V0.clone(),t.distance=c,t.faceIndex=l,t}var _a=new I,ba=new I,Ma=new I,uh=new oe,hh=new oe,fh=new oe,xv=new I,vv=new I,yv=new I,dh=new I;function _E(n,e,t,i,s,r,o,a){let l;if(r===bn?l=n.intersectTriangle(i,t,e,!0,s):l=n.intersectTriangle(e,t,i,r!==yt,s),l===null)return null;let c=n.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function bE(n,e,t,i,s,r,o,a,l,c,u){_a.fromBufferAttribute(e,r),ba.fromBufferAttribute(e,o),Ma.fromBufferAttribute(e,a);let f=_E(n,_a,ba,Ma,dh,l,c,u);if(f){i&&(uh.fromBufferAttribute(i,r),hh.fromBufferAttribute(i,o),fh.fromBufferAttribute(i,a),f.uv=ui.getInterpolation(dh,_a,ba,Ma,uh,hh,fh,new oe)),s&&(uh.fromBufferAttribute(s,r),hh.fromBufferAttribute(s,o),fh.fromBufferAttribute(s,a),f.uv1=ui.getInterpolation(dh,_a,ba,Ma,uh,hh,fh,new oe)),t&&(xv.fromBufferAttribute(t,r),vv.fromBufferAttribute(t,o),yv.fromBufferAttribute(t,a),f.normal=ui.getInterpolation(dh,_a,ba,Ma,xv,vv,yv,new I),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:r,b:o,c:a,normal:new I,materialIndex:0};ui.getNormal(_a,ba,Ma,h.normal),f.face=h,f.faceIndex=r}return f}function wa(n,e,t,i,s,r,o){let a=i*3,l=a+0,c=a+1,u=a+2,f=n.index;n.index&&(l=f.getX(l),c=f.getX(c),u=f.getX(u));let{position:h,normal:d,uv:g,uv1:x}=n.attributes,p=bE(t,h,d,g,x,l,c,u,e,r,o);return p?(p.faceIndex=i,s&&s.push(p),p):null}function en(n,e,t,i){let s=n.a,r=n.b,o=n.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),s.x=i.getX(a),s.y=i.getY(a),s.z=i.getZ(a),r.x=i.getX(l),r.y=i.getY(l),r.z=i.getZ(l),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c)}function _v(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,f=i+s;u<f;u++)wa(l,e,t,u,r,o,a)}function bv(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let f=i,h=i+s;f<h;f++){let d;d=wa(a,e,t,f,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function Mv(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,f=e+n;u<f;u++){let h;if(h=u,en(o,h*3,l,c),o.needsUpdate=!0,i(o,h,s,r))return!0}return!1}function wv(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,u=n._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,c),c+=r.byteLength;function f(h,d,g=!1){let x=h*2;if(a[x+15]===65535){let m=o[h+6],_=a[x+14],v=1/0,y=1/0,w=1/0,S=-1/0,T=-1/0,A=-1/0;for(let b=3*m,M=3*(m+_);b<M;b++){let R=i[b],C=s.getX(R),U=s.getY(R),O=s.getZ(R);C<v&&(v=C),C>S&&(S=C),U<y&&(y=U),U>T&&(T=U),O<w&&(w=O),O>A&&(A=O)}return l[h+0]!==v||l[h+1]!==y||l[h+2]!==w||l[h+3]!==S||l[h+4]!==T||l[h+5]!==A?(l[h+0]=v,l[h+1]=y,l[h+2]=w,l[h+3]=S,l[h+4]=T,l[h+5]=A,!0):!1}else{let m=h+8,_=o[h+6],v=m+d,y=_+d,w=g,S=!1,T=!1;e?w||(S=e.has(v),T=e.has(y),w=!S&&!T):(S=!0,T=!0);let A=w||S,b=w||T,M=!1;A&&(M=f(m,d,w));let R=!1;b&&(R=f(_,d,w));let C=M||R;if(C)for(let U=0;U<3;U++){let O=m+U,Y=_+U,k=l[O],W=l[O+3],z=l[Y],X=l[Y+3];l[h+U]=k<z?k:z,l[h+U+3]=W>X?W:X}return C}}}function Gi(n,e,t,i,s){let r,o,a,l,c,u,f=1/t.direction.x,h=1/t.direction.y,d=1/t.direction.z,g=t.origin.x,x=t.origin.y,p=t.origin.z,m=e[n],_=e[n+3],v=e[n+1],y=e[n+3+1],w=e[n+2],S=e[n+3+2];return f>=0?(r=(m-g)*f,o=(_-g)*f):(r=(_-g)*f,o=(m-g)*f),h>=0?(a=(v-x)*h,l=(y-x)*h):(a=(y-x)*h,l=(v-x)*h),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(w-p)*d,u=(S-p)*d):(c=(S-p)*d,u=(w-p)*d),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=s&&o>=i)}function Sv(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,f=i+s;u<f;u++){let h=c?c[u]:u;wa(l,e,t,h,r,o,a)}}function Tv(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let f=i,h=i+s;f<h;f++){let d;d=wa(a,e,t,l?l[f]:f,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function Ev(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,f=e+n;u<f;u++){let h;if(h=t.resolveTriangleIndex(u),en(o,h*3,l,c),o.needsUpdate=!0,i(o,h,s,r))return!0}return!1}function Av(n,e,t,i,s,r,o){Nt.setBuffer(n._roots[e]),G0(0,n,t,i,s,r,o),Nt.clearBuffer()}function G0(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Nt,u=n*2;if(ln(u,l)){let h=xn(n,c),d=Mn(u,l);_v(e,t,i,h,d,s,r,o)}else{let h=Yn(n);Gi(h,a,i,r,o)&&G0(h,e,t,i,s,r,o);let d=Fn(n,c);Gi(d,a,i,r,o)&&G0(d,e,t,i,s,r,o)}}var ME=["x","y","z"];function Rv(n,e,t,i,s,r){Nt.setBuffer(n._roots[e]);let o=W0(0,n,t,i,s,r);return Nt.clearBuffer(),o}function W0(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Nt,c=n*2;if(ln(c,a)){let f=xn(n,l),h=Mn(c,a);return bv(e,t,i,f,h,s,r)}else{let f=xa(n,l),h=ME[f],g=i.direction[h]>=0,x,p;g?(x=Yn(n),p=Fn(n,l)):(x=Fn(n,l),p=Yn(n));let _=Gi(x,o,i,s,r)?W0(x,e,t,i,s,r):null;if(_){let w=_.point[h];if(g?w<=o[p+f]:w>=o[p+f+3])return _}let y=Gi(p,o,i,s,r)?W0(p,e,t,i,s,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var ph=new pn,Sa=new Jn,Ta=new Jn,Wl=new Ue,Cv=new wn,mh=new wn;function Pv(n,e,t,i){Nt.setBuffer(n._roots[e]);let s=X0(0,n,t,i);return Nt.clearBuffer(),s}function X0(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Nt,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),Cv.set(t.boundingBox.min,t.boundingBox.max,i),s=Cv),ln(l,o)){let u=e.geometry,f=u.index,h=u.attributes.position,d=t.index,g=t.attributes.position,x=xn(n,a),p=Mn(l,o);if(Wl.copy(i).invert(),t.boundsTree)return Qt(n,r,mh),mh.matrix.copy(Wl),mh.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>mh.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let v=x*3,y=(p+x)*3;v<y;v+=3)if(en(Ta,v,f,h),Ta.needsUpdate=!0,_.intersectsTriangle(Ta))return!0;return!1}});for(let m=x*3,_=(p+x)*3;m<_;m+=3){en(Sa,m,f,h),Sa.a.applyMatrix4(Wl),Sa.b.applyMatrix4(Wl),Sa.c.applyMatrix4(Wl),Sa.needsUpdate=!0;for(let v=0,y=d.count;v<y;v+=3)if(en(Ta,v,d,g),Ta.needsUpdate=!0,Sa.intersectsTriangle(Ta))return!0}}else{let u=n+8,f=a[n+6];return Qt(u,r,ph),!!(s.intersectsBox(ph)&&X0(u,e,t,i,s)||(Qt(f,r,ph),s.intersectsBox(ph)&&X0(f,e,t,i,s)))}}var gh=new Ue,q0=new wn,Xl=new wn,wE=new I,SE=new I,TE=new I,EE=new I;function Iv(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),q0.set(e.boundingBox.min,e.boundingBox.max,t),q0.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,f=e.index,h=fi.getPrimitive(),d=fi.getPrimitive(),g=wE,x=SE,p=null,m=null;s&&(p=TE,m=EE);let _=1/0,v=null,y=null;return gh.copy(t).invert(),Xl.matrix.copy(gh),n.shapecast({boundsTraverseOrder:w=>q0.distanceToBox(w),intersectsBounds:(w,S,T)=>T<_&&T<o?(S&&(Xl.min.copy(w.min),Xl.max.copy(w.max),Xl.needsUpdate=!0),!0):!1,intersectsRange:(w,S)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:A=>Xl.distanceToBox(A),intersectsBounds:(A,b,M)=>M<_&&M<o,intersectsRange:(A,b)=>{for(let M=A,R=A+b;M<R;M++){en(d,3*M,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let C=w,U=w+S;C<U;C++){en(h,3*C,c,l),h.needsUpdate=!0;let O=h.distanceToTriangle(d,g,p);if(O<_&&(x.copy(g),m&&m.copy(p),_=O,v=C,y=M),O<r)return!0}}}});{let T=Ms(e);for(let A=0,b=T;A<b;A++){en(d,3*A,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let M=w,R=w+S;M<R;M++){en(h,3*M,c,l),h.needsUpdate=!0;let C=h.distanceToTriangle(d,g,p);if(C<_&&(x.copy(g),m&&m.copy(p),_=C,v=M,y=A),C<r)return!0}}}}}),fi.releasePrimitive(h),fi.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=_,i.faceIndex=v,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(gh),x.applyMatrix4(gh),s.distance=x.sub(s.point).length(),s.faceIndex=y),i)}function Dv(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,u=n._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,c),c+=r.byteLength;function f(h,d,g=!1){let x=h*2;if(a[x+15]===65535){let m=o[h+6],_=a[x+14],v=1/0,y=1/0,w=1/0,S=-1/0,T=-1/0,A=-1/0;for(let b=m,M=m+_;b<M;b++){let R=3*n.resolveTriangleIndex(b);for(let C=0;C<3;C++){let U=R+C;U=i?i[U]:U;let O=s.getX(U),Y=s.getY(U),k=s.getZ(U);O<v&&(v=O),O>S&&(S=O),Y<y&&(y=Y),Y>T&&(T=Y),k<w&&(w=k),k>A&&(A=k)}}return l[h+0]!==v||l[h+1]!==y||l[h+2]!==w||l[h+3]!==S||l[h+4]!==T||l[h+5]!==A?(l[h+0]=v,l[h+1]=y,l[h+2]=w,l[h+3]=S,l[h+4]=T,l[h+5]=A,!0):!1}else{let m=h+8,_=o[h+6],v=m+d,y=_+d,w=g,S=!1,T=!1;e?w||(S=e.has(v),T=e.has(y),w=!S&&!T):(S=!0,T=!0);let A=w||S,b=w||T,M=!1;A&&(M=f(m,d,w));let R=!1;b&&(R=f(_,d,w));let C=M||R;if(C)for(let U=0;U<3;U++){let O=m+U,Y=_+U,k=l[O],W=l[O+3],z=l[Y],X=l[Y+3];l[h+U]=k<z?k:z,l[h+U+3]=W>X?W:X}return C}}}function Lv(n,e,t,i,s,r,o){Nt.setBuffer(n._roots[e]),$0(0,n,t,i,s,r,o),Nt.clearBuffer()}function $0(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Nt,u=n*2;if(ln(u,l)){let h=xn(n,c),d=Mn(u,l);Sv(e,t,i,h,d,s,r,o)}else{let h=Yn(n);Gi(h,a,i,r,o)&&$0(h,e,t,i,s,r,o);let d=Fn(n,c);Gi(d,a,i,r,o)&&$0(d,e,t,i,s,r,o)}}var AE=["x","y","z"];function Fv(n,e,t,i,s,r){Nt.setBuffer(n._roots[e]);let o=Y0(0,n,t,i,s,r);return Nt.clearBuffer(),o}function Y0(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Nt,c=n*2;if(ln(c,a)){let f=xn(n,l),h=Mn(c,a);return Tv(e,t,i,f,h,s,r)}else{let f=xa(n,l),h=AE[f],g=i.direction[h]>=0,x,p;g?(x=Yn(n),p=Fn(n,l)):(x=Fn(n,l),p=Yn(n));let _=Gi(x,o,i,s,r)?Y0(x,e,t,i,s,r):null;if(_){let w=_.point[h];if(g?w<=o[p+f]:w>=o[p+f+3])return _}let y=Gi(p,o,i,s,r)?Y0(p,e,t,i,s,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var xh=new pn,Ea=new Jn,Aa=new Jn,ql=new Ue,Nv=new wn,vh=new wn;function Uv(n,e,t,i){Nt.setBuffer(n._roots[e]);let s=Z0(0,n,t,i);return Nt.clearBuffer(),s}function Z0(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Nt,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),Nv.set(t.boundingBox.min,t.boundingBox.max,i),s=Nv),ln(l,o)){let u=e.geometry,f=u.index,h=u.attributes.position,d=t.index,g=t.attributes.position,x=xn(n,a),p=Mn(l,o);if(ql.copy(i).invert(),t.boundsTree)return Qt(n,r,vh),vh.matrix.copy(ql),vh.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>vh.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let v=x,y=p+x;v<y;v++)if(en(Aa,3*e.resolveTriangleIndex(v),f,h),Aa.needsUpdate=!0,_.intersectsTriangle(Aa))return!0;return!1}});for(let m=x,_=p+x;m<_;m++){let v=e.resolveTriangleIndex(m);en(Ea,3*v,f,h),Ea.a.applyMatrix4(ql),Ea.b.applyMatrix4(ql),Ea.c.applyMatrix4(ql),Ea.needsUpdate=!0;for(let y=0,w=d.count;y<w;y+=3)if(en(Aa,y,d,g),Aa.needsUpdate=!0,Ea.intersectsTriangle(Aa))return!0}}else{let u=n+8,f=a[n+6];return Qt(u,r,xh),!!(s.intersectsBox(xh)&&Z0(u,e,t,i,s)||(Qt(f,r,xh),s.intersectsBox(xh)&&Z0(f,e,t,i,s)))}}var yh=new Ue,K0=new wn,$l=new wn,RE=new I,CE=new I,PE=new I,IE=new I;function Bv(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),K0.set(e.boundingBox.min,e.boundingBox.max,t),K0.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,f=e.index,h=fi.getPrimitive(),d=fi.getPrimitive(),g=RE,x=CE,p=null,m=null;s&&(p=PE,m=IE);let _=1/0,v=null,y=null;return yh.copy(t).invert(),$l.matrix.copy(yh),n.shapecast({boundsTraverseOrder:w=>K0.distanceToBox(w),intersectsBounds:(w,S,T)=>T<_&&T<o?(S&&($l.min.copy(w.min),$l.max.copy(w.max),$l.needsUpdate=!0),!0):!1,intersectsRange:(w,S)=>{if(e.boundsTree){let T=e.boundsTree;return T.shapecast({boundsTraverseOrder:A=>$l.distanceToBox(A),intersectsBounds:(A,b,M)=>M<_&&M<o,intersectsRange:(A,b)=>{for(let M=A,R=A+b;M<R;M++){let C=T.resolveTriangleIndex(M);en(d,3*C,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let U=w,O=w+S;U<O;U++){let Y=n.resolveTriangleIndex(U);en(h,3*Y,c,l),h.needsUpdate=!0;let k=h.distanceToTriangle(d,g,p);if(k<_&&(x.copy(g),m&&m.copy(p),_=k,v=U,y=M),k<r)return!0}}}})}else{let T=Ms(e);for(let A=0,b=T;A<b;A++){en(d,3*A,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let M=w,R=w+S;M<R;M++){let C=n.resolveTriangleIndex(M);en(h,3*C,c,l),h.needsUpdate=!0;let U=h.distanceToTriangle(d,g,p);if(U<_&&(x.copy(g),m&&m.copy(p),_=U,v=M,y=A),U<r)return!0}}}}}),fi.releasePrimitive(h),fi.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=_,i.faceIndex=v,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(yh),x.applyMatrix4(yh),s.distance=x.sub(s.point).length(),s.faceIndex=y),i)}function Ov(){return typeof SharedArrayBuffer<"u"}var Yl=new Nt.constructor,_h=new Nt.constructor,yr=new xr(()=>new pn),Ra=new pn,Ca=new pn,j0=new pn,J0=new pn,Q0=!1;function kv(n,e,t,i){if(Q0)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Q0=!0;let s=n._roots,r=e._roots,o,a=0,l=0,c=new Ue().copy(t).invert();for(let u=0,f=s.length;u<f;u++){Yl.setBuffer(s[u]),l=0;let h=yr.getPrimitive();Qt(0,Yl.float32Array,h),h.applyMatrix4(c);for(let d=0,g=r.length;d<g&&(_h.setBuffer(r[d]),o=os(0,0,t,c,i,a,l,0,0,h),_h.clearBuffer(),l+=r[d].length,!o);d++);if(yr.releasePrimitive(h),Yl.clearBuffer(),a+=s[u].length,o)break}return Q0=!1,o}function os(n,e,t,i,s,r=0,o=0,a=0,l=0,c=null,u=!1){let f,h;u?(f=_h,h=Yl):(f=Yl,h=_h);let d=f.float32Array,g=f.uint32Array,x=f.uint16Array,p=h.float32Array,m=h.uint32Array,_=h.uint16Array,v=n*2,y=e*2,w=ln(v,x),S=ln(y,_),T=!1;if(S&&w)u?T=s(xn(e,m),Mn(e*2,_),xn(n,g),Mn(n*2,x),l,o+e,a,r+n):T=s(xn(n,g),Mn(n*2,x),xn(e,m),Mn(e*2,_),a,r+n,l,o+e);else if(S){let A=yr.getPrimitive();Qt(e,p,A),A.applyMatrix4(t);let b=Yn(n),M=Fn(n,g);Qt(b,d,Ra),Qt(M,d,Ca);let R=A.intersectsBox(Ra),C=A.intersectsBox(Ca);T=R&&os(e,b,i,t,s,o,r,l,a+1,A,!u)||C&&os(e,M,i,t,s,o,r,l,a+1,A,!u),yr.releasePrimitive(A)}else{let A=Yn(e),b=Fn(e,m);Qt(A,p,j0),Qt(b,p,J0);let M=c.intersectsBox(j0),R=c.intersectsBox(J0);if(M&&R)T=os(n,A,t,i,s,r,o,a,l+1,c,u)||os(n,b,t,i,s,r,o,a,l+1,c,u);else if(M)if(w)T=os(n,A,t,i,s,r,o,a,l+1,c,u);else{let C=yr.getPrimitive();C.copy(j0).applyMatrix4(t);let U=Yn(n),O=Fn(n,g);Qt(U,d,Ra),Qt(O,d,Ca);let Y=C.intersectsBox(Ra),k=C.intersectsBox(Ca);T=Y&&os(A,U,i,t,s,o,r,l,a+1,C,!u)||k&&os(A,O,i,t,s,o,r,l,a+1,C,!u),yr.releasePrimitive(C)}else if(R)if(w)T=os(n,b,t,i,s,r,o,a,l+1,c,u);else{let C=yr.getPrimitive();C.copy(J0).applyMatrix4(t);let U=Yn(n),O=Fn(n,g);Qt(U,d,Ra),Qt(O,d,Ca);let Y=C.intersectsBox(Ra),k=C.intersectsBox(Ca);T=Y&&os(b,U,i,t,s,o,r,l,a+1,C,!u)||k&&os(b,O,i,t,s,o,r,l,a+1,C,!u),yr.releasePrimitive(C)}}return T}var bh=new wn,zv=new pn,DE={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},Zl=class n{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,s=e._roots,r=e._indirectBuffer,o=i.getIndex(),a;return t.cloneBuffers?a={roots:s.map(l=>l.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:s,roots:r,indirectBuffer:o}=e,a=new n(t,{...i,[nh]:!0});if(a._roots=r,a._indirectBuffer=o||null,i.setIndex){let l=t.getIndex();if(l===null){let c=new At(e.index,1,!1);t.setIndex(c)}else l.array!==s&&(l.array.set(s),l.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...DE,[nh]:!1},t),t.useSharedArrayBuffer&&!Ov())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[nh]||(dv(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new pn))),this.resolveTriangleIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i}refit(e=null){return(this.indirect?Dv:wv)(this,e)}traverse(e,t=0){let i=this._roots[t],s=new Uint32Array(i),r=new Uint16Array(i);o(0);function o(a,l=0){let c=a*2,u=r[c+15]===65535;if(u){let f=s[a+6],h=r[c+14];e(l,u,new Float32Array(i,a*4,6),f,h)}else{let f=a+32/4,h=s[a+6],d=s[a+7];e(l,u,new Float32Array(i,a*4,6),d)||(o(f,l+1),o(h,l+1))}}}raycast(e,t=hi,i=0,s=1/0){let r=this._roots,o=this.geometry,a=[],l=t.isMaterial,c=Array.isArray(t),u=o.groups,f=l?t.side:t,h=this.indirect?Lv:Av;for(let d=0,g=r.length;d<g;d++){let x=c?t[u[d].materialIndex].side:f,p=a.length;if(h(this,d,x,e,a,i,s),c){let m=u[d].materialIndex;for(let _=p,v=a.length;_<v;_++)a[_].face.materialIndex=m}}return a}raycastFirst(e,t=hi,i=0,s=1/0){let r=this._roots,o=this.geometry,a=t.isMaterial,l=Array.isArray(t),c=null,u=o.groups,f=a?t.side:t,h=this.indirect?Fv:Rv;for(let d=0,g=r.length;d<g;d++){let x=l?t[u[d].materialIndex].side:f,p=h(this,d,x,e,i,s);p!=null&&(c==null||p.distance<c.distance)&&(c=p,l&&(p.face.materialIndex=u[d].materialIndex))}return c}intersectsGeometry(e,t){let i=!1,s=this._roots,r=this.indirect?Uv:Pv;for(let o=0,a=s.length;o<a&&(i=r(this,o,e,t),!i);o++);return i}shapecast(e){let t=fi.getPrimitive(),i=this.indirect?Ev:Mv,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let f=o;o=(h,d,g,x,p)=>f(h,d,g,x,p)?!0:i(h,d,this,a,g,x,t)}else o||(a?o=(f,h,d,g)=>i(f,h,this,a,d,g,t):o=(f,h,d)=>d);let l=!1,c=0,u=this._roots;for(let f=0,h=u.length;f<h;f++){let d=u[f];if(l=mv(this,f,r,o,s,c),l)break;c+=d.byteLength}return fi.releasePrimitive(t),l}bvhcast(e,t,i){let{intersectsRanges:s,intersectsTriangles:r}=i,o=fi.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let x=this.resolveTriangleIndex(g);en(o,x*3,a,l)}:g=>{en(o,g*3,a,l)},u=fi.getPrimitive(),f=e.geometry.index,h=e.geometry.attributes.position,d=e.indirect?g=>{let x=e.resolveTriangleIndex(g);en(u,x*3,f,h)}:g=>{en(u,g*3,f,h)};if(r){let g=(x,p,m,_,v,y,w,S)=>{for(let T=m,A=m+_;T<A;T++){d(T),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let b=x,M=x+p;b<M;b++)if(c(b),o.needsUpdate=!0,r(o,u,b,T,v,y,w,S))return!0}return!1};if(s){let x=s;s=function(p,m,_,v,y,w,S,T){return x(p,m,_,v,y,w,S,T)?!0:g(p,m,_,v,y,w,S,T)}}else s=g}return kv(this,e,t,s)}intersectsBox(e,t){return bh.set(e.min,e.max,t),bh.needsUpdate=!0,this.shapecast({intersectsBounds:i=>bh.intersectsBox(i),intersectsTriangle:i=>bh.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},s={},r=0,o=1/0){return(this.indirect?Bv:Iv)(this,e,t,i,s,r,o)}closestPointToPoint(e,t={},i=0,s=1/0){return gv(this,e,t,i,s)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{Qt(0,new Float32Array(i),zv),e.union(zv)}),e}};function LE(n){switch(n){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function FE(n){switch(n){case 1:return _s;case 2:return ha;case 3:return nt;case 4:return nt}}function Hv(n){switch(n){case 1:return Ol;case 2:return Qr;case 3:return eo;case 4:return eo}}var Mh=class extends Ct{constructor(){super(),this.minFilter=rt,this.magFilter=rt,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,i=e.itemSize,s=e.count;if(t!==null){if(i*s%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=s*i/t}let r=e.itemSize,o=e.count,a=e.normalized,l=e.array.constructor,c=l.BYTES_PER_ELEMENT,u=this._forcedType,f=r;if(u===null)switch(l){case Float32Array:u=wt;break;case Uint8Array:case Uint16Array:case Uint32Array:u=mi;break;case Int8Array:case Int16Array:case Int32Array:u=Jr;break}let h,d,g,x,p=LE(r);switch(u){case wt:g=1,d=FE(r),a&&c===1?(x=l,p+="8",l===Uint8Array?h=ii:(h=Bl,p+="_SNORM")):(x=Float32Array,p+="32F",h=wt);break;case Jr:p+=c*8+"I",g=a?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,d=Hv(r),c===1?(x=Int8Array,h=Bl):c===2?(x=Int16Array,h=ju):(x=Int32Array,h=Jr);break;case mi:p+=c*8+"UI",g=a?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,d=Hv(r),c===1?(x=Uint8Array,h=ii):c===2?(x=Uint16Array,h=$r):(x=Uint32Array,h=mi);break}f===3&&(d===nt||d===eo)&&(f=4);let m=Math.ceil(Math.sqrt(o))||1,_=f*m*m,v=new x(_),y=e.normalized;e.normalized=!1;for(let w=0;w<o;w++){let S=f*w;v[S]=e.getX(w)/g,r>=2&&(v[S+1]=e.getY(w)/g),r>=3&&(v[S+2]=e.getZ(w)/g,f===4&&(v[S+3]=1)),r>=4&&(v[S+3]=e.getW(w)/g)}e.normalized=y,this.internalFormat=p,this.format=d,this.type=h,this.image.width=m,this.image.height=m,this.image.data=v,this.needsUpdate=!0,this.dispose(),e.itemSize=i,e.count=s}},Pa=class extends Mh{constructor(){super(),this._forcedType=mi}};var Ia=class extends Mh{constructor(){super(),this._forcedType=wt}};var wh=class{constructor(){this.index=new Pa,this.position=new Ia,this.bvhBounds=new Ct,this.bvhContents=new Ct,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(UE(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let i=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==i.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{let s=I0(P0(t));this._cachedIndexAttr=new At(s,1,!1)}NE(t,i,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:i,bvhContents:s}=this;e&&e.dispose(),t&&t.dispose(),i&&i.dispose(),s&&s.dispose()}};function NE(n,e,t){let i=t.array,s=n.index?n.index.array:null;for(let r=0,o=e.length;r<o;r++){let a=3*r,l=3*e[r];for(let c=0;c<3;c++)i[a+c]=s?s[l+c]:l+c}}function UE(n,e,t){let i=n._roots;if(i.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let s=i[0],r=new Uint16Array(s),o=new Uint32Array(s),a=new Float32Array(s),l=s.byteLength/32,c=2*Math.ceil(Math.sqrt(l/2)),u=new Float32Array(4*c*c),f=Math.ceil(Math.sqrt(l)),h=new Uint32Array(2*f*f);for(let d=0;d<l;d++){let g=d*32/4,x=g*2,p=g;for(let m=0;m<3;m++)u[8*d+0+m]=a[p+0+m],u[8*d+4+m]=a[p+3+m];if(ln(x,r)){let m=Mn(x,r),_=xn(g,o),v=4294901760|m;h[d*2+0]=v,h[d*2+1]=_}else{let m=4*Fn(g,o)/32,_=xa(g,o);h[d*2+0]=_,h[d*2+1]=m}}e.image.data=u,e.image.width=c,e.image.height=c,e.format=nt,e.type=wt,e.internalFormat="RGBA32F",e.minFilter=rt,e.magFilter=rt,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose(),t.image.data=h,t.image.width=f,t.image.height=f,t.format=Qr,t.type=mi,t.internalFormat="RG32UI",t.minFilter=rt,t.magFilter=rt,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose()}var so={};D1(so,{bvh_distance_functions:()=>Vv,bvh_ray_functions:()=>tm,bvh_struct_definitions:()=>Gv,common_functions:()=>em});var em=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Vv=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// https://www.shadertoy.com/view/ttfGWl
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0-v;

	}

	barycoord = vec3( u, v, w );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = pow( 100000.0, 2.0 );
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;
			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`;var tm=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var Gv=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var JP=`
	${em}
	${tm}
`;function Sh(n,e,t=0){if(n.isInterleavedBufferAttribute){let i=n.itemSize;for(let s=0,r=n.count;s<r;s++){let o=s+t;e.setX(o,n.getX(s)),i>=2&&e.setY(o,n.getY(s)),i>=3&&e.setZ(o,n.getZ(s)),i>=4&&e.setW(o,n.getW(s))}}else{let i=e.array,s=i.constructor,r=i.BYTES_PER_ELEMENT*n.itemSize*t;new s(i.buffer,r,n.array.length).set(n.array)}}function ro(n,e=null){let t=n.array.constructor,i=n.normalized,s=n.itemSize,r=e===null?n.count:e;return new At(new t(s*r),s,i)}function _r(n,e){if(!n&&!e)return!0;if(!!n!=!!e)return!1;let t=n.count===e.count,i=n.normalized===e.normalized,s=n.array.constructor===e.array.constructor,r=n.itemSize===e.itemSize;return!(!t||!i||!s||!r)}function BE(n){let e=n[0].index!==null,t=new Set(Object.keys(n[0].attributes));if(!n[0].getAttribute("position"))throw new Error("StaticGeometryGenerator: position attribute is required.");for(let i=0;i<n.length;++i){let s=n[i],r=0;if(e!==(s.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let o in s.attributes){if(!t.has(o))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+o+'" attribute exists among all geometries, or in none of them.');r++}if(r!==t.size)throw new Error("StaticGeometryGenerator: All geometries must have the same number of attributes.")}}function OE(n){let e=0;for(let t=0,i=n.length;t<i;t++)e+=n[t].getIndex().count;return e}function kE(n){let e=0;for(let t=0,i=n.length;t<i;t++)e+=n[t].getAttribute("position").count;return e}function zE(n,e,t){n.index&&n.index.count!==e&&n.setIndex(null);let i=n.attributes;for(let s in i)i[s].count!==t&&n.deleteAttribute(s)}function Wv(n,e={},t=new St){let{useGroups:i=!1,forceUpdate:s=!1,skipAssigningAttributes:r=[],overwriteIndex:o=!0}=e;BE(n);let a=n[0].index!==null,l=a?OE(n):-1,c=kE(n);if(zE(t,l,c),i){let f=0;for(let h=0,d=n.length;h<d;h++){let g=n[h],x;a?x=g.getIndex().count:x=g.getAttribute("position").count,t.addGroup(f,x,h),f+=x}}if(a){let f=!1;if(t.index||(t.setIndex(new At(new Uint32Array(l),1,!1)),f=!0),f||o){let h=0,d=0,g=t.getIndex();for(let x=0,p=n.length;x<p;x++){let m=n[x],_=m.getIndex();if(!(!s&&!f&&r[x]))for(let y=0;y<_.count;++y)g.setX(h+y,_.getX(y)+d);h+=_.count,d+=m.getAttribute("position").count}}}let u=Object.keys(n[0].attributes);for(let f=0,h=u.length;f<h;f++){let d=!1,g=u[f];if(!t.getAttribute(g)){let m=n[0].getAttribute(g);t.setAttribute(g,ro(m,c)),d=!0}let x=0,p=t.getAttribute(g);for(let m=0,_=n.length;m<_;m++){let v=n[m],y=!s&&!d&&r[m],w=v.getAttribute(g);y||Sh(w,p,x),x+=w.count}}}function Xv(n,e,t){let i=n.index,r=n.attributes.position.count,o=i?i.count:r,a=n.groups;a.length===0&&(a=[{count:o,start:0,materialIndex:0}]);let l=n.getAttribute("materialIndex");if(!l||l.count!==r){let u;t.length<=255?u=new Uint8Array(r):u=new Uint16Array(r),l=new At(u,1,!1),n.deleteAttribute("materialIndex"),n.setAttribute("materialIndex",l)}let c=l.array;for(let u=0;u<a.length;u++){let f=a[u],h=f.start,d=f.count,g=Math.min(d,o-h),x=Array.isArray(e)?e[f.materialIndex]:e,p=t.indexOf(x);for(let m=0;m<g;m++){let _=h+m;i&&(_=i.getX(_)),c[_]=p}}}function qv(n,e){if(!n.index){let t=n.attributes.position.count,i=new Array(t);for(let s=0;s<t;s++)i[s]=s;n.setIndex(i)}if(!n.attributes.normal&&e&&e.includes("normal")&&n.computeVertexNormals(),!n.attributes.uv&&e&&e.includes("uv")){let t=n.attributes.position.count;n.setAttribute("uv",new At(new Float32Array(t*2),2,!1))}if(!n.attributes.uv2&&e&&e.includes("uv2")){let t=n.attributes.position.count;n.setAttribute("uv2",new At(new Float32Array(t*2),2,!1))}if(!n.attributes.tangent&&e&&e.includes("tangent"))if(n.attributes.uv&&n.attributes.normal)n.computeTangents();else{let t=n.attributes.position.count;n.setAttribute("tangent",new At(new Float32Array(t*4),4,!1))}if(!n.attributes.color&&e&&e.includes("color")){let t=n.attributes.position.count,i=new Float32Array(t*4);i.fill(1),n.setAttribute("color",new At(i,4))}}function Da(n){let e=0;if(n.byteLength!==0){let t=new Uint8Array(n);for(let i=0;i<n.byteLength;i++){let s=t[i];e=(e<<5)-e+s,e|=0}}return e}function $v(n){let e=n.uuid,t=Object.values(n.attributes);n.index&&(t.push(n.index),e+=`index|${n.index.version}`);let i=Object.keys(t).sort();for(let s of i){let r=t[s];e+=`${s}_${r.version}|`}return e}function Yv(n){let e=n.skeleton;return e?(e.boneTexture||e.computeBoneTexture(),`${Da(e.boneTexture.image.data.buffer)}_${e.boneTexture.uuid}`):null}var Th=class{constructor(e=null){this.matrixWorld=new Ue,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,i=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=$v(t),this.primitiveCount=i,this.skeletonHash=Yv(e)}didChange(e){let t=e.geometry,i=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===$v(t)&&this.skeletonHash===Yv(e)&&this.primitiveCount===i)}};var oo=new I,ao=new I,lo=new I,Zv=new mt,Eh=new I,nm=new I,Kv=new mt,jv=new mt,Ah=new Ue,Jv=new Ue;function Qv(n,e,t){let i=n.skeleton,s=n.geometry,r=i.bones,o=i.boneInverses;Kv.fromBufferAttribute(s.attributes.skinIndex,e),jv.fromBufferAttribute(s.attributes.skinWeight,e),Ah.elements.fill(0);for(let a=0;a<4;a++){let l=jv.getComponent(a);if(l!==0){let c=Kv.getComponent(a);Jv.multiplyMatrices(r[c].matrixWorld,o[c]),HE(Ah,Jv,l)}}return Ah.multiply(n.bindMatrix).premultiply(n.bindMatrixInverse),t.transformDirection(Ah),t}function im(n,e,t,i,s){Eh.set(0,0,0);for(let r=0,o=n.length;r<o;r++){let a=e[r],l=n[r];a!==0&&(nm.fromBufferAttribute(l,i),t?Eh.addScaledVector(nm,a):Eh.addScaledVector(nm.sub(s),a))}s.add(Eh)}function HE(n,e,t){let i=n.elements,s=e.elements;for(let r=0,o=s.length;r<o;r++)i[r]+=s[r]*t}function VE(n){let{index:e,attributes:t}=n;if(e)for(let i=0,s=e.count;i<s;i+=3){let r=e.getX(i),o=e.getX(i+2);e.setX(i,o),e.setX(i+2,r)}else for(let i in t){let s=t[i],r=s.itemSize;for(let o=0,a=s.count;o<a;o+=3)for(let l=0;l<r;l++){let c=s.getComponent(o,l),u=s.getComponent(o+2,l);s.setComponent(o,l,u),s.setComponent(o+2,l,c)}}return n}function ey(n,e={},t=new St){e={applyWorldTransforms:!0,attributes:[],...e};let i=n.geometry,s=e.applyWorldTransforms,r=e.attributes.includes("normal"),o=e.attributes.includes("tangent"),a=i.attributes,l=t.attributes;for(let _ in t.attributes)(!e.attributes.includes(_)||!(_ in i.attributes))&&t.deleteAttribute(_);!t.index&&i.index&&(t.index=i.index.clone()),l.position||t.setAttribute("position",ro(a.position)),r&&!l.normal&&a.normal&&t.setAttribute("normal",ro(a.normal)),o&&!l.tangent&&a.tangent&&t.setAttribute("tangent",ro(a.tangent)),_r(i.index,t.index),_r(a.position,l.position),r&&_r(a.normal,l.normal),o&&_r(a.tangent,l.tangent);let c=a.position,u=r?a.normal:null,f=o?a.tangent:null,h=i.morphAttributes.position,d=i.morphAttributes.normal,g=i.morphAttributes.tangent,x=i.morphTargetsRelative,p=n.morphTargetInfluences,m=new ht;m.getNormalMatrix(n.matrixWorld),i.index&&t.index.array.set(i.index.array);for(let _=0,v=a.position.count;_<v;_++)oo.fromBufferAttribute(c,_),u&&ao.fromBufferAttribute(u,_),f&&(Zv.fromBufferAttribute(f,_),lo.fromBufferAttribute(f,_)),p&&(h&&im(h,p,x,_,oo),d&&im(d,p,x,_,ao),g&&im(g,p,x,_,lo)),n.isSkinnedMesh&&(n.applyBoneTransform(_,oo),u&&Qv(n,_,ao),f&&Qv(n,_,lo)),s&&oo.applyMatrix4(n.matrixWorld),l.position.setXYZ(_,oo.x,oo.y,oo.z),u&&(s&&ao.applyNormalMatrix(m),l.normal.setXYZ(_,ao.x,ao.y,ao.z)),f&&(s&&lo.transformDirection(n.matrixWorld),l.tangent.setXYZW(_,lo.x,lo.y,lo.z,Zv.w));for(let _ in e.attributes){let v=e.attributes[_];v==="position"||v==="tangent"||v==="normal"||!(v in a)||(l[v]||t.setAttribute(v,ro(a[v])),_r(a[v],l[v]),Sh(a[v],l[v]))}return n.matrixWorld.determinant()<0&&VE(t),t}var Rh=class extends St{constructor(){super(),this.version=0,this.hash=null,this._diff=new Th}isCompatible(e,t){let i=e.geometry;for(let s=0;s<t.length;s++){let r=t[s],o=i.attributes[r],a=this.attributes[r];if(o&&!_r(o,a))return!1}return!0}updateFrom(e,t){let i=this._diff;return i.didChange(e)?(ey(e,t,this),i.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};var Ph=0,sm=1,rm=2;function GE(n,e){for(let t=0,i=n.length;t<i;t++)n[t].traverseVisible(r=>{r.isMesh&&e(r)})}function WE(n){let e=[];for(let t=0,i=n.length;t<i;t++){let s=n[t];Array.isArray(s.material)?e.push(...s.material):e.push(s.material)}return e}function XE(n,e,t){if(n.length===0){e.setIndex(null);let i=e.attributes;for(let s in i)e.deleteAttribute(s);for(let s in t.attributes)e.setAttribute(t.attributes[s],new At(new Float32Array(0),4,!1))}else Wv(n,t,e);for(let i in e.attributes)e.attributes[i].needsUpdate=!0}var Ch=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new sn,t=new St;t.setAttribute("position",new At(new Float32Array(9),3)),this._dummyMesh=new _e(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return GE(this.objects,t=>{e.push(t)}),e.sort((t,i)=>t.uuid>i.uuid?1:t.uuid<i.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),i=new Set(e.keys()),s={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let r=0,o=t.length;r<o;r++){let a=t[r],l=a.uuid;i.delete(l);let c=e.get(l);(!c||!c.isCompatible(a,this.attributes))&&(c&&c.dispose(),c=new Rh,e.set(l,c)),c.updateFrom(a,s)&&this.generateMissingAttributes&&qv(c,this.attributes)}i.forEach(r=>{e.delete(r)})}setObjects(e){Array.isArray(e)?this.objects=[...e]:this.objects=[e]}generate(e=new St){let{useGroups:t,overwriteIndex:i,_intermediateGeometry:s,_geometryMergeSets:r}=this,o=this._getMeshes(),a=[],l=[],c=r.get(e)||[];this._updateIntermediateGeometries();let u=!1;o.length!==c.length&&(u=!0);for(let h=0,d=o.length;h<d;h++){let g=o[h],x=s.get(g.uuid);l.push(x);let p=c[h];!p||p.uuid!==x.uuid?(a.push(!1),u=!0):p.version!==x.version?a.push(!1):a.push(!0)}XE(l,e,{useGroups:t,forceUpdate:u,skipAssigningAttributes:a,overwriteIndex:i}),u&&e.dispose(),r.set(e,l.map(h=>({version:h.version,uuid:h.uuid})));let f=Ph;return u?f=rm:a.includes(!1)&&(f=sm),{changeType:f,materials:WE(o),geometry:e}}};function qE(n){let e=new Set;for(let t=0,i=n.length;t<i;t++){let s=n[t];for(let r in s){let o=s[r];o&&o.isTexture&&e.add(o)}}return Array.from(e)}function $E(n){let e=[],t=new Set;for(let s=0,r=n.length;s<r;s++)n[s].traverse(o=>{o.visible&&(o.isRectAreaLight||o.isSpotLight||o.isPointLight||o.isDirectionalLight)&&(e.push(o),o.iesMap&&t.add(o.iesMap))});let i=Array.from(t).sort((s,r)=>s.uuid<r.uuid?1:s.uuid>r.uuid?-1:0);return{lights:e,iesTextures:i}}var Ih=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=["position","normal","tangent","color","uv","uv2"],this.generateBVH=!0,this.bvh=null,this.geometry=new St,this.staticGeometryGenerator=new Ch(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw new Error('PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.');if(this.bvh instanceof Promise)return this._pendingGenerate||(this._pendingGenerate=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e)))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:i,attributes:s}=this,r=t.objects;t.attributes=s,r.forEach(f=>{f.traverse(h=>{h.isSkinnedMesh&&h.skeleton&&h.skeleton.update()})});let o=t.generate(i),a=o.materials,l=qE(a),{lights:c,iesTextures:u}=$E(r);if(o.changeType!==Ph&&Xv(i,a,a),this.generateBVH){if(this.bvh instanceof Promise)throw new Error("PathTracingSceneGenerator: BVH is already building asynchronously.");if(o.changeType===rm){let f={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this._buildAsync?this.bvh=this._bvhWorker.generate(i,f):this.bvh=new Zl(i,f)}else o.changeType===sm&&this.bvh.refit()}return{bvhChanged:o.changeType!==Ph,bvh:this.bvh,lights:c,iesTextures:u,geometry:i,materials:a,textures:l,objects:r}}};var Fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},YE=new na(-1,1,1,-1,0,1),om=class extends St{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}},ZE=new om,Sn=class{constructor(e){this._mesh=new _e(ZE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,YE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ws=class extends Lt{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:"recompilation"})}constructor(e){super(e);for(let t in this.uniforms)Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(i){this.uniforms[t].value=i}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}};var Dh=class extends ws{constructor(e){super({blending:Vt,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				uniform float opacity;

				uniform sampler2D target1;
				uniform sampler2D target2;

				varying vec2 vUv;

				void main() {

					vec4 color1 = texture2D( target1, vUv );
					vec4 color2 = texture2D( target2, vUv );

					float invOpacity = 1.0 - opacity;
					float totalAlpha = color1.a * invOpacity + color2.a * opacity;

					if ( color1.a != 0.0 || color2.a != 0.0 ) {

						gl_FragColor.rgb = color1.rgb * ( invOpacity * color1.a / totalAlpha ) + color2.rgb * ( opacity * color2.a / totalAlpha );
						gl_FragColor.a = totalAlpha;

					} else {

						gl_FragColor = vec4( 0.0 );

					}

				}`}),this.setValues(e)}};function Lh(n=1){let e="uint";return n>1&&(e="uvec"+n),`
		${e} sobolReverseBits( ${e} x ) {

			x = ( ( ( x & 0xaaaaaaaau ) >> 1 ) | ( ( x & 0x55555555u ) << 1 ) );
			x = ( ( ( x & 0xccccccccu ) >> 2 ) | ( ( x & 0x33333333u ) << 2 ) );
			x = ( ( ( x & 0xf0f0f0f0u ) >> 4 ) | ( ( x & 0x0f0f0f0fu ) << 4 ) );
			x = ( ( ( x & 0xff00ff00u ) >> 8 ) | ( ( x & 0x00ff00ffu ) << 8 ) );
			return ( ( x >> 16 ) | ( x << 16 ) );

		}

		${e} sobolHashCombine( uint seed, ${e} v ) {

			return seed ^ ( v + ${e}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}

		${e} sobolLaineKarrasPermutation( ${e} x, ${e} seed ) {

			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}

		${e} nestedUniformScrambleBase2( ${e} x, ${e} seed ) {

			x = sobolLaineKarrasPermutation( x, seed );
			x = sobolReverseBits( x );
			return x;

		}
	`}function Fh(n=1){let e="uint",t="float",i="",s=".r",r="1u";return n>1&&(e="uvec"+n,t="vec"+n,i=n+"",n===2?(s=".rg",r="uvec2( 1u, 2u )"):n===3?(s=".rgb",r="uvec3( 1u, 2u, 3u )"):(s="",r="uvec4( 1u, 2u, 3u, 4u )")),`

		${t} sobol${i}( int effect ) {

			uint seed = sobolGetSeed( sobolBounceIndex, uint( effect ) );
			uint index = sobolPathIndex;

			uint shuffle_seed = sobolHashCombine( seed, 0u );
			uint shuffled_index = nestedUniformScrambleBase2( sobolReverseBits( index ), shuffle_seed );
			${t} sobol_pt = sobolGetTexturePoint( shuffled_index )${s};
			${e} result = ${e}( sobol_pt * 16777216.0 );

			${e} seed2 = sobolHashCombine( seed, ${r} );
			result = nestedUniformScrambleBase2( result, seed2 );

			return SOBOL_FACTOR * ${t}( result >> 8 );

		}
	`}var Nh=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${Lh(1)}
	${Lh(2)}
	${Lh(3)}
	${Lh(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,ty=`

	const uint SOBOL_DIRECTIONS_1[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const uint SOBOL_DIRECTIONS_2[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const uint SOBOL_DIRECTIONS_3[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const uint SOBOL_DIRECTIONS_4[ 32 ] = uint[ 32 ](
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

	uint getMaskedSobol( uint index, uint directions[ 32 ] ) {

		uint X = 0u;
		for ( int bit = 0; bit < 32; bit ++ ) {

			uint mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}

	vec4 generateSobolPoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			return vec4( 0.0 );

		}

		// NOTE: this sobol "direction" is also available but we can't write out 5 components
		// uint x = index & 0x00ffffffu;
		uint x = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_1 ) ) & 0x00ffffffu;
		uint y = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_2 ) ) & 0x00ffffffu;
		uint z = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_3 ) ) & 0x00ffffffu;
		uint w = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_4 ) ) & 0x00ffffffu;

		return vec4( x, y, z, w ) * SOBOL_FACTOR;

	}

`,ny=`

	// Seeds
	uniform sampler2D sobolTexture;
	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;

	uint sobolGetSeed( uint bounce, uint effect ) {

		return sobolHash(
			sobolHashCombine(
				sobolHashCombine(
					sobolHash( bounce ),
					sobolPixelIndex
				),
				effect
			)
		);

	}

	vec4 sobolGetTexturePoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			index = index % SOBOL_MAX_POINTS;

		}

		uvec2 dim = uvec2( textureSize( sobolTexture, 0 ).xy );
		uint y = index / dim.x;
		uint x = index - y * dim.x;
		vec2 uv = vec2( x, y ) / vec2( dim );
		return texture( sobolTexture, uv );

	}

	${Fh(1)}
	${Fh(2)}
	${Fh(3)}
	${Fh(4)}

`;var am=class extends ws{constructor(){super({blending:Vt,uniforms:{resolution:{value:new oe}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${Nh}
				${ty}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},Uh=class{generate(e,t=256){let i=new Jt(t,t,{type:wt,format:nt,minFilter:rt,magFilter:rt,generateMipmaps:!1}),s=e.getRenderTarget();e.setRenderTarget(i);let r=new Sn(new am);return r.material.resolution.set(t,t),r.render(e),e.setRenderTarget(s),r.dispose(),i}};var Bh=class extends Rn{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}};var Oh=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Bh?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function kh(n){let e=new Uint16Array(n.length);for(let t=0,i=n.length;t<i;++t)e[t]=yi.toHalfFloat(n[t]);return e}function iy(n,e,t=0,i=n.length){let s=t,r=t+i-1;for(;s<r;){let o=s+r>>1;n[o]<e?s=o+1:r=o}return s-t}function KE(n,e,t){return .2126*n+.7152*e+.0722*t}function jE(n,e=$t){let t=n.clone();t.source=new ea({...t.image});let{width:i,height:s,data:r}=t.image,o=r;if(t.type!==e){e===$t?o=new Uint16Array(r.length):o=new Float32Array(r.length);let a;r instanceof Int8Array||r instanceof Int16Array||r instanceof Int32Array?a=2**(8*r.BYTES_PER_ELEMENT-1)-1:a=2**(8*r.BYTES_PER_ELEMENT)-1;for(let l=0,c=r.length;l<c;l++){let u=r[l];t.type===$t&&(u=yi.fromHalfFloat(r[l])),t.type!==wt&&t.type!==$t&&(u/=a),e===$t&&(o[l]=yi.toHalfFloat(u))}t.image.data=o,t.type=e}if(t.flipY){let a=o;o=o.slice();for(let l=0;l<s;l++)for(let c=0;c<i;c++){let u=s-l-1,f=4*(l*i+c),h=4*(u*i+c);o[h+0]=a[f+0],o[h+1]=a[f+1],o[h+2]=a[f+2],o[h+3]=a[f+3]}t.flipY=!1,t.image.data=o}return t}var zh=class{constructor(){let e=new Ct(kh(new Float32Array([0,0,0,0])),1,1);e.type=$t,e.format=nt,e.minFilter=Ht,e.magFilter=Ht,e.wrapS=qt,e.wrapT=qt,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new Ct(kh(new Float32Array([0,1])),1,2);t.type=$t,t.format=_s,t.minFilter=Ht,t.magFilter=Ht,t.generateMipmaps=!1,t.needsUpdate=!0;let i=new Ct(kh(new Float32Array([0,0,1,1])),2,2);i.type=$t,i.format=_s,i.minFilter=Ht,i.magFilter=Ht,i.generateMipmaps=!1,i.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=i,this.totalSum=0}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=jE(e);t.wrapS=qt,t.wrapT=Ln;let{width:i,height:s,data:r}=t.image,o=new Float32Array(i*s),a=new Float32Array(i*s),l=new Float32Array(s),c=new Float32Array(s),u=0,f=0;for(let p=0;p<s;p++){let m=0;for(let _=0;_<i;_++){let v=p*i+_,y=yi.fromHalfFloat(r[4*v+0]),w=yi.fromHalfFloat(r[4*v+1]),S=yi.fromHalfFloat(r[4*v+2]),T=KE(y,w,S);m+=T,u+=T,o[v]=T,a[v]=m}if(m!==0)for(let _=p*i,v=p*i+i;_<v;_++)o[_]/=m,a[_]/=m;f+=m,l[p]=m,c[p]=f}if(f!==0)for(let p=0,m=l.length;p<m;p++)l[p]/=f,c[p]/=f;let h=new Uint16Array(s),d=new Uint16Array(i*s);for(let p=0;p<s;p++){let m=(p+1)/s,_=iy(c,m);h[p]=yi.toHalfFloat((_+.5)/s)}for(let p=0;p<s;p++)for(let m=0;m<i;m++){let _=p*i+m,v=(m+1)/i,y=iy(a,v,p*i,i);d[_]=yi.toHalfFloat((y+.5)/i)}this.dispose();let{marginalWeights:g,conditionalWeights:x}=this;g.image={width:s,height:1,data:h},g.needsUpdate=!0,x.image={width:i,height:s,data:d},x.needsUpdate=!0,this.totalSum=u,this.map=t}};var lm=6,JE=0,QE=1,eA=2,tA=3,nA=4,as=new I,Mi=new I,sy=new Ue,La=new Di,ry=new I,Fa=new I,iA=new I(0,1,0),Hh=class{constructor(){let e=new Ct(new Float32Array(4),1,1);e.format=nt,e.type=wt,e.wrapS=Ln,e.wrapT=Ln,e.generateMipmaps=!1,e.minFilter=rt,e.magFilter=rt,this.tex=e,this.count=0}updateFrom(e,t=[]){let i=this.tex,s=Math.max(e.length*lm,1),r=Math.ceil(Math.sqrt(s));i.image.width!==r&&(i.dispose(),i.image.data=new Float32Array(r*r*4),i.image.width=r,i.image.height=r);let o=i.image.data;for(let l=0,c=e.length;l<c;l++){let u=e[l],f=l*lm*4,h=0;for(let g=0;g<lm*4;g++)o[f+g]=0;u.getWorldPosition(Mi),o[f+h++]=Mi.x,o[f+h++]=Mi.y,o[f+h++]=Mi.z;let d=JE;if(u.isRectAreaLight&&u.isCircular?d=QE:u.isSpotLight?d=eA:u.isDirectionalLight?d=tA:u.isPointLight&&(d=nA),o[f+h++]=d,o[f+h++]=u.color.r,o[f+h++]=u.color.g,o[f+h++]=u.color.b,o[f+h++]=u.intensity,u.getWorldQuaternion(La),u.isRectAreaLight)as.set(u.width,0,0).applyQuaternion(La),o[f+h++]=as.x,o[f+h++]=as.y,o[f+h++]=as.z,h++,Mi.set(0,u.height,0).applyQuaternion(La),o[f+h++]=Mi.x,o[f+h++]=Mi.y,o[f+h++]=Mi.z,o[f+h++]=as.cross(Mi).length()*(u.isCircular?Math.PI/4:1);else if(u.isSpotLight){let g=u.radius||0;ry.setFromMatrixPosition(u.matrixWorld),Fa.setFromMatrixPosition(u.target.matrixWorld),sy.lookAt(ry,Fa,iA),La.setFromRotationMatrix(sy),as.set(1,0,0).applyQuaternion(La),o[f+h++]=as.x,o[f+h++]=as.y,o[f+h++]=as.z,h++,Mi.set(0,1,0).applyQuaternion(La),o[f+h++]=Mi.x,o[f+h++]=Mi.y,o[f+h++]=Mi.z,o[f+h++]=Math.PI*g*g,o[f+h++]=g,o[f+h++]=u.decay,o[f+h++]=u.distance,o[f+h++]=Math.cos(u.angle),o[f+h++]=Math.cos(u.angle*(1-u.penumbra)),o[f+h++]=u.iesMap?t.indexOf(u.iesMap):-1}else if(u.isPointLight){let g=as.setFromMatrixPosition(u.matrixWorld);o[f+h++]=g.x,o[f+h++]=g.y,o[f+h++]=g.z,h++,h+=4,h+=1,o[f+h++]=u.decay,o[f+h++]=u.distance}else if(u.isDirectionalLight){let g=as.setFromMatrixPosition(u.matrixWorld),x=Mi.setFromMatrixPosition(u.target.matrixWorld);Fa.subVectors(g,x).normalize(),o[f+h++]=Fa.x,o[f+h++]=Fa.y,o[f+h++]=Fa.z}}this.count=e.length;let a=Da(o.buffer);return this.hash!==a?(this.hash=a,i.needsUpdate=!0,!0):!1}};function oy(n,e,t,i,s){if(e>i)throw new Error;let r=n.length/e,o=n.constructor.BYTES_PER_ELEMENT*8,a=1;switch(n.constructor){case Uint8Array:case Uint16Array:case Uint32Array:a=2**o-1;break;case Int8Array:case Int16Array:case Int32Array:a=2**(o-1)-1;break}for(let l=0;l<r;l++){let c=4*l,u=e*l;for(let f=0;f<i;f++)t[s+c+f]=e>=f+1?n[u+f]/a:0}}var Vh=class extends gs{constructor(){super(),this._textures=[],this.type=wt,this.format=nt,this.internalFormat="RGBA32F"}updateAttribute(e,t){let i=this._textures[e];i.updateFrom(t);let s=i.image,r=this.image;if(s.width!==r.width||s.height!==r.height)throw new Error("FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.");let{width:o,height:a,data:l}=r,u=o*a*4*e,f=t.itemSize;f===3&&(f=4),oy(i.image.data,f,l,4,u),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,i=e.length;for(let f=0,h=i;f<h;f++)if(e[f].count!==t)throw new Error("FloatAttributeTextureArray: All attributes must have the same item count.");let s=this._textures;for(;s.length<i;){let f=new Ia;s.push(f)}for(;s.length>i;)s.pop();for(let f=0,h=i;f<h;f++)s[f].updateFrom(e[f]);let o=s[0].image,a=this.image;(o.width!==a.width||o.height!==a.height||o.depth!==i)&&(a.width=o.width,a.height=o.height,a.depth=i,a.data=new Float32Array(a.width*a.height*a.depth*4));let{data:l,width:c,height:u}=a;for(let f=0,h=i;f<h;f++){let d=s[f],x=c*u*4*f,p=e[f].itemSize;p===3&&(p=4),oy(d.image.data,p,l,4,x)}this.dispose(),this.needsUpdate=!0}};var Gh=class extends Vh{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,i,s){this.setAttributes([e,t,i,s])}};function cm(n,e){return n.uuid<e.uuid?1:n.uuid>e.uuid?-1:0}function Wh(n){return`${n.source.uuid}:${n.colorSpace}`}function sA(n){let e=new Set,t=[];for(let i=0,s=n.length;i<s;i++){let r=n[i],o=Wh(r);e.has(o)||(e.add(o),t.push(r))}return t}function ay(n){let e=n.map(i=>i.iesMap||null).filter(i=>i),t=new Set(e);return Array.from(t).sort(cm)}function ly(n){let e=new Set;for(let i=0,s=n.length;i<s;i++){let r=n[i];for(let o in r){let a=r[o];a&&a.isTexture&&e.add(a)}}let t=Array.from(e);return sA(t).sort(cm)}function cy(n){let e=[];return n.traverse(t=>{t.visible&&(t.isRectAreaLight||t.isSpotLight||t.isPointLight||t.isDirectionalLight)&&e.push(t)}),e.sort(cm)}var hy=45,uy=hy*4,um=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},Xh=class extends Ct{constructor(){super(new Float32Array(4),1,1),this.format=nt,this.type=wt,this.wrapS=Ln,this.wrapT=Ln,this.minFilter=rt,this.magFilter=rt,this.generateMipmaps=!1,this.features=new um}updateFrom(e,t){function i(g,x,p=-1){if(x in g&&g[x]){let m=Wh(g[x]);return f[m]}else return p}function s(g,x,p){return x in g?g[x]:p}function r(g,x,p,m){let _=g[x]&&g[x].isTexture?g[x]:null;if(_){_.matrixAutoUpdate&&_.updateMatrix();let v=_.matrix.elements,y=0;p[m+y++]=v[0],p[m+y++]=v[3],p[m+y++]=v[6],y++,p[m+y++]=v[1],p[m+y++]=v[4],p[m+y++]=v[7],y++}return 8}let o=0,a=e.length*hy,l=Math.ceil(Math.sqrt(a))||1,{image:c,features:u}=this,f={};for(let g=0,x=t.length;g<x;g++)f[Wh(t[g])]=g;c.width!==l&&(this.dispose(),c.data=new Float32Array(l*l*4),c.width=l,c.height=l);let h=c.data;u.reset();for(let g=0,x=e.length;g<x;g++){let p=e[g];if(p.isFogVolumeMaterial){u.setUsed("FOG");for(let v=0;v<uy;v++)h[o+v]=0;h[o+0+0]=p.color.r,h[o+0+1]=p.color.g,h[o+0+2]=p.color.b,h[o+8+3]=s(p,"emissiveIntensity",0),h[o+12+0]=p.emissive.r,h[o+12+1]=p.emissive.g,h[o+12+2]=p.emissive.b,h[o+52+1]=p.density,h[o+52+3]=0,h[o+56+2]=4,o+=uy;continue}h[o++]=p.color.r,h[o++]=p.color.g,h[o++]=p.color.b,h[o++]=i(p,"map"),h[o++]=s(p,"metalness",0),h[o++]=i(p,"metalnessMap"),h[o++]=s(p,"roughness",0),h[o++]=i(p,"roughnessMap"),h[o++]=s(p,"ior",1.5),h[o++]=s(p,"transmission",0),h[o++]=i(p,"transmissionMap"),h[o++]=s(p,"emissiveIntensity",0),"emissive"in p?(h[o++]=p.emissive.r,h[o++]=p.emissive.g,h[o++]=p.emissive.b):(h[o++]=0,h[o++]=0,h[o++]=0),h[o++]=i(p,"emissiveMap"),h[o++]=i(p,"normalMap"),"normalScale"in p?(h[o++]=p.normalScale.x,h[o++]=p.normalScale.y):(h[o++]=1,h[o++]=1),h[o++]=s(p,"clearcoat",0),h[o++]=i(p,"clearcoatMap"),h[o++]=s(p,"clearcoatRoughness",0),h[o++]=i(p,"clearcoatRoughnessMap"),h[o++]=i(p,"clearcoatNormalMap"),"clearcoatNormalScale"in p?(h[o++]=p.clearcoatNormalScale.x,h[o++]=p.clearcoatNormalScale.y):(h[o++]=1,h[o++]=1),o++,h[o++]=s(p,"sheen",0),"sheenColor"in p?(h[o++]=p.sheenColor.r,h[o++]=p.sheenColor.g,h[o++]=p.sheenColor.b):(h[o++]=0,h[o++]=0,h[o++]=0),h[o++]=i(p,"sheenColorMap"),h[o++]=s(p,"sheenRoughness",0),h[o++]=i(p,"sheenRoughnessMap"),h[o++]=i(p,"iridescenceMap"),h[o++]=i(p,"iridescenceThicknessMap"),h[o++]=s(p,"iridescence",0),h[o++]=s(p,"iridescenceIOR",1.3);let m=s(p,"iridescenceThicknessRange",[100,400]);h[o++]=m[0],h[o++]=m[1],"specularColor"in p?(h[o++]=p.specularColor.r,h[o++]=p.specularColor.g,h[o++]=p.specularColor.b):(h[o++]=1,h[o++]=1,h[o++]=1),h[o++]=i(p,"specularColorMap"),h[o++]=s(p,"specularIntensity",1),h[o++]=i(p,"specularIntensityMap");let _=s(p,"thickness",0)===0&&s(p,"attenuationDistance",1/0)===1/0;if(h[o++]=Number(_),o++,"attenuationColor"in p?(h[o++]=p.attenuationColor.r,h[o++]=p.attenuationColor.g,h[o++]=p.attenuationColor.b):(h[o++]=1,h[o++]=1,h[o++]=1),h[o++]=s(p,"attenuationDistance",1/0),h[o++]=i(p,"alphaMap"),h[o++]=p.opacity,h[o++]=p.alphaTest,!_&&p.transmission>0)h[o++]=0;else switch(p.side){case hi:h[o++]=1;break;case bn:h[o++]=-1;break;case yt:h[o++]=0;break}h[o++]=Number(s(p,"matte",!1)),h[o++]=Number(s(p,"castShadow",!0)),h[o++]=Number(p.vertexColors)|Number(p.flatShading)<<1,h[o++]=Number(p.transparent),o+=r(p,"map",h,o),o+=r(p,"metalnessMap",h,o),o+=r(p,"roughnessMap",h,o),o+=r(p,"transmissionMap",h,o),o+=r(p,"emissiveMap",h,o),o+=r(p,"normalMap",h,o),o+=r(p,"clearcoatMap",h,o),o+=r(p,"clearcoatNormalMap",h,o),o+=r(p,"clearcoatRoughnessMap",h,o),o+=r(p,"sheenColorMap",h,o),o+=r(p,"sheenRoughnessMap",h,o),o+=r(p,"iridescenceMap",h,o),o+=r(p,"iridescenceThicknessMap",h,o),o+=r(p,"specularColorMap",h,o),o+=r(p,"specularIntensityMap",h,o)}let d=Da(h.buffer);return this.hash!==d?(this.hash=d,this.needsUpdate=!0,!0):!1}};var fy=new Pe;function rA(n){return n?`${n.uuid}:${n.version}`:null}function oA(n,e){for(let t in e)t in n&&(n[t]=e[t])}var Kl=class extends vu{constructor(e,t,i){let s={format:nt,type:ii,minFilter:Ht,magFilter:Ht,wrapS:qt,wrapT:qt,generateMipmaps:!1,...i};super(e,t,1,s),oA(this.texture,s),this.texture.setTextures=(...o)=>{this.setTextures(...o)},this.hashes=[null];let r=new Sn(new hm);this.fsQuad=r}setTextures(e,t,i=this.width,s=this.height){let r=e.getRenderTarget(),o=e.toneMapping,a=e.getClearAlpha();e.getClearColor(fy);let l=t.length||1;(i!==this.width||s!==this.height||this.depth!==l)&&(this.setSize(i,s,l),this.hashes=new Array(l).fill(null)),e.setClearColor(0,0),e.toneMapping=ps;let c=this.fsQuad,u=this.hashes,f=!1;for(let h=0,d=l;h<d;h++){let g=t[h],x=rA(g);g&&(u[h]!==x||g.isWebGLRenderTarget)&&(g.matrixAutoUpdate=!1,g.matrix.identity(),c.material.map=g,e.setRenderTarget(this,h),c.render(e),g.updateMatrix(),g.matrixAutoUpdate=!0,u[h]=x,f=!0)}return c.material.map=null,e.setClearColor(fy,a),e.setRenderTarget(r),e.toneMapping=o,f}dispose(){super.dispose(),this.fsQuad.dispose()}},hm=class extends Lt{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				varying vec2 vUv;
				void main() {

					gl_FragColor = texture2D( map, vUv );

				}
			`})}};function aA(n,e=Math.random()){for(let t=n.length-1;t>0;t--){let i=Math.floor(e()*(t+1)),s=n[t];n[t]=n[i],n[i]=s}return n}var qh=class{constructor(e,t,i=Math.random){let s=e**t,r=new Uint16Array(s),o=s;for(let a=0;a<s;a++)r[a]=a;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let a=0;a<s;a++)r[a]=a;o=0},this.reshuffle=function(){o=0},this.next=function(){let{samples:a}=this;o>=r.length&&(aA(r,i),this.reshuffle());let l=r[o++];for(let c=0;c<t;c++)a[c]=(l%e+i())/e,l=Math.floor(l/e);return a}}};var $h=class{constructor(e,t,i=Math.random){let s=0;for(let l of t)s+=l;let r=new Float32Array(s),o=[],a=0;for(let l of t){let c=new qh(e,l,i);c.samples=new Float32Array(r.buffer,a,c.samples.length),a+=c.samples.length*4,o.push(c)}this.samples=r,this.strataCount=e,this.next=function(){for(let l of o)l.next();return r},this.reshuffle=function(){for(let l of o)l.reshuffle()},this.reset=function(){for(let l of o)l.reset()}}};var fm=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},Yh=class extends Ct{constructor(e=1,t=1,i=8){super(new Float32Array(1),1,1,nt,wt),this.minFilter=rt,this.magFilter=rt,this.strata=i,this.sampler=null,this.generator=new fm,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,i)}init(e=this.image.height,t=this.image.width,i=this.strata){let{image:s}=this;if(s.width===t&&s.height===e&&this.sampler!==null)return;let r=new Array(e*t).fill(4),o=new $h(i,r,this.random);s.width=t,s.height=e,s.data=o.samples,this.sampler=o,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function dy(n,e=Math.random){for(let t=n.length-1;t>0;t--){let i=~~((e()-1e-6)*t),s=n[t];n[t]=n[i],n[i]=s}}function py(n,e){n.fill(0);for(let t=0;t<e;t++)n[t]=1}var jl=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,i=1/0,s=-1;for(let r=0,o=t.length;r<o;r++){if(t[r]!==0)continue;let a=e[r];a<i&&(i=a,s=r)}return s}findCluster(){let{score:e,binaryPattern:t}=this,i=-1/0,s=-1;for(let r=0,o=t.length;r<o;r++){if(t[r]!==1)continue;let a=e[r];a>i&&(i=a,s=r)}return s}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),i=2*t+1,s=new Float32Array(i*i),r=e*e;for(let o=-t;o<=t;o++)for(let a=-t;a<=t;a++){let l=(t+a)*i+o+t,c=o*o+a*a;s[l]=Math.E**(-c/(2*r))}this.lookupTable=s,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:i}=this;t.fill(0);for(let s=0,r=e.length;s<r;s++)if(e[s]===0){let o=~~(s/i),a=s-o*i;this.updateScore(a,o,1),e[s]=1}else e[s]=0}updateScore(e,t,i){let{size:s,score:r,lookupTable:o}=this,a=this.radius,l=2*a+1;for(let c=-a;c<=a;c++)for(let u=-a;u<=a;u++){let f=(a+u)*l+c+a,h=o[f],d=e+c;d=d<0?s+d:d%s;let g=t+u;g=g<0?s+g:g%s;let x=g*s+d;r[x]+=i*h}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,i=~~(e/t),s=e-i*t;this.updateScore(s,i,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,i=~~(e/t),s=e-i*t;this.updateScore(s,i,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}};var Zh=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new jl(1),this.savedSamples=new jl(1)}generate(){let{samples:e,savedSamples:t,sigma:i,majorityPointsRatio:s,size:r}=this;e.resize(r),e.setSigma(i);let o=Math.floor(r*r*s),a=e.binaryPattern;py(a,o),dy(a,this.random);for(let f=0,h=a.length;f<h;f++)a[f]===1&&e.addPointIndex(f);for(;;){let f=e.findCluster();e.removePointIndex(f);let h=e.findVoid();if(f===h){e.addPointIndex(f);break}e.addPointIndex(h)}let l=new Uint32Array(r*r);t.copy(e);let c;for(c=e.count-1;c>=0;){let f=e.findCluster();e.removePointIndex(f),l[f]=c,c--}let u=r*r;for(c=t.count;c<u/2;){let f=t.findVoid();t.addPointIndex(f),l[f]=c,c++}for(t.invert();c<u;){let f=t.findCluster();t.removePointIndex(f),l[f]=c,c++}return{data:l,maxValue:u}}};function lA(n){return n>=3?4:n}function cA(n){switch(n){case 1:return _s;case 2:return ha;default:return nt}}var Kh=class extends Ct{constructor(e=64,t=1){super(new Float32Array(4),1,1,nt,wt),this.minFilter=rt,this.magFilter=rt,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,i=new Zh;i.channels=e,i.size=t;let s=lA(e),r=cA(s);(this.image.width!==t||r!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*s),this.format=r,this.dispose());let o=this.image.data;for(let a=0,l=e;a<l;a++){let c=i.generate(),u=c.data,f=c.maxValue;for(let h=0,d=u.length;h<d;h++){let g=u[h]/f;o[h*s+a]=g}}this.needsUpdate=!0}};var my=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`;var gy=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`;var xy=`

	#define RECT_AREA_LIGHT_TYPE 0
	#define CIRC_AREA_LIGHT_TYPE 1
	#define SPOT_LIGHT_TYPE 2
	#define DIR_LIGHT_TYPE 3
	#define POINT_LIGHT_TYPE 4

	struct LightsInfo {

		sampler2D tex;
		uint count;

	};

	struct Light {

		vec3 position;
		int type;

		vec3 color;
		float intensity;

		vec3 u;
		vec3 v;
		float area;

		// spot light fields
		float radius;
		float near;
		float decay;
		float distance;
		float coneCos;
		float penumbraCos;
		int iesProfile;

	};

	Light readLightInfo( sampler2D tex, uint index ) {

		uint i = index * 6u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );

		Light l;
		l.position = s0.rgb;
		l.type = int( round( s0.a ) );

		l.color = s1.rgb;
		l.intensity = s1.a;

		l.u = s2.rgb;
		l.v = s3.rgb;
		l.area = s3.a;

		if ( l.type == SPOT_LIGHT_TYPE || l.type == POINT_LIGHT_TYPE ) {

			vec4 s4 = texelFetch1D( tex, i + 4u );
			vec4 s5 = texelFetch1D( tex, i + 5u );
			l.radius = s4.r;
			l.decay = s4.g;
			l.distance = s4.b;
			l.coneCos = s4.a;

			l.penumbraCos = s5.r;
			l.iesProfile = int( round( s5.g ) );

		} else {

			l.radius = 0.0;
			l.decay = 0.0;
			l.distance = 0.0;

			l.coneCos = 0.0;
			l.penumbraCos = 0.0;
			l.iesProfile = - 1;

		}

		return l;

	}

`;var vy=`

	struct Material {

		vec3 color;
		int map;

		float metalness;
		int metalnessMap;

		float roughness;
		int roughnessMap;

		float ior;
		float transmission;
		int transmissionMap;

		float emissiveIntensity;
		vec3 emissive;
		int emissiveMap;

		int normalMap;
		vec2 normalScale;

		float clearcoat;
		int clearcoatMap;
		int clearcoatNormalMap;
		vec2 clearcoatNormalScale;
		float clearcoatRoughness;
		int clearcoatRoughnessMap;

		int iridescenceMap;
		int iridescenceThicknessMap;
		float iridescence;
		float iridescenceIor;
		float iridescenceThicknessMinimum;
		float iridescenceThicknessMaximum;

		vec3 specularColor;
		int specularColorMap;

		float specularIntensity;
		int specularIntensityMap;
		bool thinFilm;

		vec3 attenuationColor;
		float attenuationDistance;

		int alphaMap;

		bool castShadow;
		float opacity;
		float alphaTest;

		float side;
		bool matte;

		float sheen;
		vec3 sheenColor;
		int sheenColorMap;
		float sheenRoughness;
		int sheenRoughnessMap;

		bool vertexColors;
		bool flatShading;
		bool transparent;
		bool fogVolume;

		mat3 mapTransform;
		mat3 metalnessMapTransform;
		mat3 roughnessMapTransform;
		mat3 transmissionMapTransform;
		mat3 emissiveMapTransform;
		mat3 normalMapTransform;
		mat3 clearcoatMapTransform;
		mat3 clearcoatNormalMapTransform;
		mat3 clearcoatRoughnessMapTransform;
		mat3 sheenColorMapTransform;
		mat3 sheenRoughnessMapTransform;
		mat3 iridescenceMapTransform;
		mat3 iridescenceThicknessMapTransform;
		mat3 specularColorMapTransform;
		mat3 specularIntensityMapTransform;

	};

	mat3 readTextureTransform( sampler2D tex, uint index ) {

		mat3 textureTransform;

		vec4 row1 = texelFetch1D( tex, index );
		vec4 row2 = texelFetch1D( tex, index + 1u );

		textureTransform[0] = vec3(row1.r, row2.r, 0.0);
		textureTransform[1] = vec3(row1.g, row2.g, 0.0);
		textureTransform[2] = vec3(row1.b, row2.b, 1.0);

		return textureTransform;

	}

	Material readMaterialInfo( sampler2D tex, uint index ) {

		uint i = index * 45u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );
		vec4 s4 = texelFetch1D( tex, i + 4u );
		vec4 s5 = texelFetch1D( tex, i + 5u );
		vec4 s6 = texelFetch1D( tex, i + 6u );
		vec4 s7 = texelFetch1D( tex, i + 7u );
		vec4 s8 = texelFetch1D( tex, i + 8u );
		vec4 s9 = texelFetch1D( tex, i + 9u );
		vec4 s10 = texelFetch1D( tex, i + 10u );
		vec4 s11 = texelFetch1D( tex, i + 11u );
		vec4 s12 = texelFetch1D( tex, i + 12u );
		vec4 s13 = texelFetch1D( tex, i + 13u );
		vec4 s14 = texelFetch1D( tex, i + 14u );

		Material m;
		m.color = s0.rgb;
		m.map = int( round( s0.a ) );

		m.metalness = s1.r;
		m.metalnessMap = int( round( s1.g ) );
		m.roughness = s1.b;
		m.roughnessMap = int( round( s1.a ) );

		m.ior = s2.r;
		m.transmission = s2.g;
		m.transmissionMap = int( round( s2.b ) );
		m.emissiveIntensity = s2.a;

		m.emissive = s3.rgb;
		m.emissiveMap = int( round( s3.a ) );

		m.normalMap = int( round( s4.r ) );
		m.normalScale = s4.gb;

		m.clearcoat = s4.a;
		m.clearcoatMap = int( round( s5.r ) );
		m.clearcoatRoughness = s5.g;
		m.clearcoatRoughnessMap = int( round( s5.b ) );
		m.clearcoatNormalMap = int( round( s5.a ) );
		m.clearcoatNormalScale = s6.rg;

		m.sheen = s6.a;
		m.sheenColor = s7.rgb;
		m.sheenColorMap = int( round( s7.a ) );
		m.sheenRoughness = s8.r;
		m.sheenRoughnessMap = int( round( s8.g ) );

		m.iridescenceMap = int( round( s8.b ) );
		m.iridescenceThicknessMap = int( round( s8.a ) );
		m.iridescence = s9.r;
		m.iridescenceIor = s9.g;
		m.iridescenceThicknessMinimum = s9.b;
		m.iridescenceThicknessMaximum = s9.a;

		m.specularColor = s10.rgb;
		m.specularColorMap = int( round( s10.a ) );

		m.specularIntensity = s11.r;
		m.specularIntensityMap = int( round( s11.g ) );
		m.thinFilm = bool( s11.b );

		m.attenuationColor = s12.rgb;
		m.attenuationDistance = s12.a;

		m.alphaMap = int( round( s13.r ) );

		m.opacity = s13.g;
		m.alphaTest = s13.b;
		m.side = s13.a;

		m.matte = bool( s14.r );
		m.castShadow = bool( s14.g );
		m.vertexColors = bool( int( s14.b ) & 1 );
		m.flatShading = bool( int( s14.b ) & 2 );
		m.fogVolume = bool( int( s14.b ) & 4 );
		m.transparent = bool( s14.a );

		uint firstTextureTransformIdx = i + 15u;

		// mat3( 1.0 ) is an identity matrix
		m.mapTransform = m.map == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx );
		m.metalnessMapTransform = m.metalnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 2u );
		m.roughnessMapTransform = m.roughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 4u );
		m.transmissionMapTransform = m.transmissionMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 6u );
		m.emissiveMapTransform = m.emissiveMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 8u );
		m.normalMapTransform = m.normalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 10u );
		m.clearcoatMapTransform = m.clearcoatMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 12u );
		m.clearcoatNormalMapTransform = m.clearcoatNormalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 14u );
		m.clearcoatRoughnessMapTransform = m.clearcoatRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 16u );
		m.sheenColorMapTransform = m.sheenColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 18u );
		m.sheenRoughnessMapTransform = m.sheenRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 20u );
		m.iridescenceMapTransform = m.iridescenceMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 22u );
		m.iridescenceThicknessMapTransform = m.iridescenceThicknessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 24u );
		m.specularColorMapTransform = m.specularColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 26u );
		m.specularIntensityMapTransform = m.specularIntensityMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 28u );

		return m;

	}

`;var yy=`

	struct SurfaceRecord {

		// surface type
		bool volumeParticle;

		// geometry
		vec3 faceNormal;
		bool frontFace;
		vec3 normal;
		mat3 normalBasis;
		mat3 normalInvBasis;

		// cached properties
		float eta;
		float f0;

		// material
		float roughness;
		float filteredRoughness;
		float metalness;
		vec3 color;
		vec3 emission;

		// transmission
		float ior;
		float transmission;
		bool thinFilm;
		vec3 attenuationColor;
		float attenuationDistance;

		// clearcoat
		vec3 clearcoatNormal;
		mat3 clearcoatBasis;
		mat3 clearcoatInvBasis;
		float clearcoat;
		float clearcoatRoughness;
		float filteredClearcoatRoughness;

		// sheen
		float sheen;
		vec3 sheenColor;
		float sheenRoughness;

		// iridescence
		float iridescence;
		float iridescenceIor;
		float iridescenceThickness;

		// specular
		vec3 specularColor;
		float specularIntensity;
	};

	struct ScatterRecord {
		float specularPdf;
		float pdf;
		vec3 direction;
		vec3 color;
	};

`;var _y=`

	// samples the the given environment map in the given direction
	vec3 sampleEquirectColor( sampler2D envMap, vec3 direction ) {

		return texture2D( envMap, equirectDirectionToUv( direction ) ).rgb;

	}

	// gets the pdf of the given direction to sample
	float equirectDirectionPdf( vec3 direction ) {

		vec2 uv = equirectDirectionToUv( direction );
		float theta = uv.y * PI;
		float sinTheta = sin( theta );
		if ( sinTheta == 0.0 ) {

			return 0.0;

		}

		return 1.0 / ( 2.0 * PI * PI * sinTheta );

	}

	// samples the color given env map with CDF and returns the pdf of the direction
	float sampleEquirect( vec3 direction, inout vec3 color ) {

		float totalSum = envMapInfo.totalSum;
		if ( totalSum == 0.0 ) {

			color = vec3( 0.0 );
			return 1.0;

		}

		vec2 uv = equirectDirectionToUv( direction );
		color = texture2D( envMapInfo.map, uv ).rgb;

		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}

	// samples a direction of the envmap with color and retrieves pdf
	float sampleEquirectProbability( vec2 r, inout vec3 color, inout vec3 direction ) {

		// sample env map cdf
		float v = texture2D( envMapInfo.marginalWeights, vec2( r.x, 0.0 ) ).x;
		float u = texture2D( envMapInfo.conditionalWeights, vec2( r.y, v ) ).x;
		vec2 uv = vec2( u, v );

		vec3 derivedDirection = equirectUvToDirection( uv );
		direction = derivedDirection;
		color = texture2D( envMapInfo.map, uv ).rgb;

		float totalSum = envMapInfo.totalSum;
		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}
`;var by=`

	float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

		return smoothstep( coneCosine, penumbraCosine, angleCosine );

	}

	float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// page 32, equation 26: E[window1]
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );

		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

		}

		return distanceFalloff;

	}

	float getPhotometricAttenuation( sampler2DArray iesProfiles, int iesProfile, vec3 posToLight, vec3 lightDir, vec3 u, vec3 v ) {

		float cosTheta = dot( posToLight, lightDir );
		float angle = acos( cosTheta ) / PI;

		return texture2D( iesProfiles, vec3( angle, 0.0, iesProfile ) ).r;

	}

	struct LightRecord {

		float dist;
		vec3 direction;
		float pdf;
		vec3 emission;
		int type;

	};

	bool intersectLightAtIndex( sampler2D lights, vec3 rayOrigin, vec3 rayDirection, uint l, inout LightRecord lightRec ) {

		bool didHit = false;
		Light light = readLightInfo( lights, l );

		vec3 u = light.u;
		vec3 v = light.v;

		// check for backface
		vec3 normal = normalize( cross( u, v ) );
		if ( dot( normal, rayDirection ) > 0.0 ) {

			u *= 1.0 / dot( u, u );
			v *= 1.0 / dot( v, v );

			float dist;

			// MIS / light intersection is not supported for punctual lights.
			if(
				( light.type == RECT_AREA_LIGHT_TYPE && intersectsRectangle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) ) ||
				( light.type == CIRC_AREA_LIGHT_TYPE && intersectsCircle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) )
			) {

				float cosTheta = dot( rayDirection, normal );
				didHit = true;
				lightRec.dist = dist;
				lightRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
				lightRec.emission = light.color * light.intensity;
				lightRec.direction = rayDirection;
				lightRec.type = light.type;

			}

		}

		return didHit;

	}

	LightRecord randomAreaLightSample( Light light, vec3 rayOrigin, vec2 ruv ) {

		vec3 randomPos;
		if( light.type == RECT_AREA_LIGHT_TYPE ) {

			// rectangular area light
			randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

		} else if( light.type == CIRC_AREA_LIGHT_TYPE ) {

			// circular area light
			float r = 0.5 * sqrt( ruv.x );
			float theta = ruv.y * 2.0 * PI;
			float x = r * cos( theta );
			float y = r * sin( theta );

			randomPos = light.position + light.u * x + light.v * y;

		}

		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );
		vec3 direction = toLight / dist;
		vec3 lightNormal = normalize( cross( light.u, light.v ) );

		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.emission = light.color * light.intensity;
		lightRec.dist = dist;
		lightRec.direction = direction;

		// TODO: the denominator is potentially zero
		lightRec.pdf = lightDistSq / ( light.area * dot( direction, lightNormal ) );

		return lightRec;

	}

	LightRecord randomSpotLightSample( Light light, sampler2DArray iesProfiles, vec3 rayOrigin, vec2 ruv ) {

		float radius = light.radius * sqrt( ruv.x );
		float theta = ruv.y * 2.0 * PI;
		float x = radius * cos( theta );
		float y = radius * sin( theta );

		vec3 u = light.u;
		vec3 v = light.v;
		vec3 normal = normalize( cross( u, v ) );

		float angle = acos( light.coneCos );
		float angleTan = tan( angle );
		float startDistance = light.radius / max( angleTan, EPSILON );

		vec3 randomPos = light.position - normal * startDistance + u * x + v * y;
		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );

		vec3 direction = toLight / max( dist, EPSILON );
		float cosTheta = dot( direction, normal );

		float spotAttenuation = light.iesProfile != - 1 ?
			getPhotometricAttenuation( iesProfiles, light.iesProfile, direction, normal, u, v ) :
			getSpotAttenuation( light.coneCos, light.penumbraCos, cosTheta );

		float distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );
		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.dist = dist;
		lightRec.direction = direction;
		lightRec.emission = light.color * light.intensity * distanceAttenuation * spotAttenuation;
		lightRec.pdf = 1.0;

		return lightRec;

	}

	LightRecord randomLightSample( sampler2D lights, sampler2DArray iesProfiles, uint lightCount, vec3 rayOrigin, vec3 ruv ) {

		LightRecord result;

		// pick a random light
		uint l = uint( ruv.x * float( lightCount ) );
		Light light = readLightInfo( lights, l );

		if ( light.type == SPOT_LIGHT_TYPE ) {

			result = randomSpotLightSample( light, iesProfiles, rayOrigin, ruv.yz );

		} else if ( light.type == POINT_LIGHT_TYPE ) {

			vec3 lightRay = light.u - rayOrigin;
			float lightDist = length( lightRay );
			float cutoffDistance = light.distance;
			float distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
			if ( cutoffDistance > 0.0 ) {

				distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDist / cutoffDistance ) ) );

			}

			LightRecord rec;
			rec.direction = normalize( lightRay );
			rec.dist = length( lightRay );
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity * distanceFalloff;
			rec.type = light.type;
			result = rec;

		} else if ( light.type == DIR_LIGHT_TYPE ) {

			LightRecord rec;
			rec.dist = 1e10;
			rec.direction = light.u;
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity;
			rec.type = light.type;

			result = rec;

		} else {

			// sample the light
			result = randomAreaLightSample( light, rayOrigin, ruv.yz );

		}

		return result;

	}

`;var My=`

	vec3 sampleHemisphere( vec3 n, vec2 uv ) {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		float sign = n.z == 0.0 ? 1.0 : sign( n.z );
		float a = - 1.0 / ( sign + n.z );
		float b = n.x * n.y * a;
		vec3 b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		vec3 b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		float r = sqrt( uv.x );
		float theta = 2.0 * PI * uv.y;
		float x = r * cos( theta );
		float y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

	vec2 sampleTriangle( vec2 a, vec2 b, vec2 c, vec2 r ) {

		// get the edges of the triangle and the diagonal across the
		// center of the parallelogram
		vec2 e1 = a - b;
		vec2 e2 = c - b;
		vec2 diag = normalize( e1 + e2 );

		// pick the point in the parallelogram
		if ( r.x + r.y > 1.0 ) {

			r = vec2( 1.0 ) - r;

		}

		return e1 * r.x + e2 * r.y;

	}

	vec2 sampleCircle( vec2 uv ) {

		float angle = 2.0 * PI * uv.x;
		float radius = sqrt( uv.y );
		return vec2( cos( angle ), sin( angle ) ) * radius;

	}

	vec3 sampleSphere( vec2 uv ) {

		float u = ( uv.x - 0.5 ) * 2.0;
		float t = uv.y * PI * 2.0;
		float f = sqrt( 1.0 - u * u );

		return vec3( f * cos( t ), f * sin( t ), u );

	}

	vec2 sampleRegularPolygon( int sides, vec3 uvw ) {

		sides = max( sides, 3 );

		vec3 r = uvw;
		float anglePerSegment = 2.0 * PI / float( sides );
		float segment = floor( float( sides ) * r.x );

		float angle1 = anglePerSegment * segment;
		float angle2 = angle1 + anglePerSegment;
		vec2 a = vec2( sin( angle1 ), cos( angle1 ) );
		vec2 b = vec2( 0.0, 0.0 );
		vec2 c = vec2( sin( angle2 ), cos( angle2 ) );

		return sampleTriangle( a, b, c, r.yz );

	}

	// samples an aperture shape with the given number of sides. 0 means circle
	vec2 sampleAperture( int blades, vec3 uvw ) {

		return blades == 0 ?
			sampleCircle( uvw.xy ) :
			sampleRegularPolygon( blades, uvw );

	}


`;var wy=`

	bool totalInternalReflection( float cosTheta, float eta ) {

		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > 1.0;

	}

	// https://google.github.io/filament/Filament.md.html#materialsystem/diffusebrdf
	float schlickFresnel( float cosine, float f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0, vec3 f90 ) {

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	float dielectricFresnel( float cosThetaI, float eta ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float ni = eta;
		float nt = 1.0;

		// Check for total internal reflection
		float sinThetaISq = 1.0f - cosThetaI * cosThetaI;
		float sinThetaTSq = eta * eta * sinThetaISq;
		if( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		float sinThetaT = sqrt( sinThetaTSq );

		float cosThetaT = sqrt( max( 0.0, 1.0f - sinThetaT * sinThetaT ) );
		float rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		float rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

	// https://raytracing.github.io/books/RayTracingInOneWeekend.html#dielectrics/schlickapproximation
	float iorRatioToF0( float eta ) {

		return pow( ( 1.0 - eta ) / ( 1.0 + eta ), 2.0 );

	}

	vec3 evaluateFresnel( float cosTheta, float eta, vec3 f0, vec3 f90 ) {

		if ( totalInternalReflection( cosTheta, eta ) ) {

			return f90;

		}

		return schlickFresnel( cosTheta, f0, f90 );

	}

	// TODO: disney fresnel was removed and replaced with this fresnel function to better align with
	// the glTF but is causing blown out pixels. Should be revisited
	// float evaluateFresnelWeight( float cosTheta, float eta, float f0 ) {

	// 	if ( totalInternalReflection( cosTheta, eta ) ) {

	// 		return 1.0;

	// 	}

	// 	return schlickFresnel( cosTheta, f0 );

	// }

	// https://schuttejoe.github.io/post/disneybsdf/
	float disneyFresnel( vec3 wo, vec3 wi, vec3 wh, float f0, float eta, float metalness ) {

		float dotHV = dot( wo, wh );
		if ( totalInternalReflection( dotHV, eta ) ) {

			return 1.0;

		}

		float dotHL = dot( wi, wh );
		float dielectricFresnel = dielectricFresnel( abs( dotHV ), eta );
		float metallicFresnel = schlickFresnel( dotHL, f0 );

		return mix( dielectricFresnel, metallicFresnel, metalness );

	}

`;var Sy=`

	// Fast arccos approximation used to remove banding artifacts caused by numerical errors in acos.
	// This is a cubic Lagrange interpolating polynomial for x = [-1, -1/2, 0, 1/2, 1].
	// For more information see: https://github.com/gkjohnson/three-gpu-pathtracer/pull/171#issuecomment-1152275248
	float acosApprox( float x ) {

		x = clamp( x, -1.0, 1.0 );
		return ( - 0.69813170079773212 * x * x - 0.87266462599716477 ) * x + 1.5707963267948966;

	}

	// An acos with input values bound to the range [-1, 1].
	float acosSafe( float x ) {

		return acos( clamp( x, -1.0, 1.0 ) );

	}

	float saturateCos( float val ) {

		return clamp( val, 0.001, 1.0 );

	}

	float square( float t ) {

		return t * t;

	}

	vec2 square( vec2 t ) {

		return t * t;

	}

	vec3 square( vec3 t ) {

		return t * t;

	}

	vec4 square( vec4 t ) {

		return t * t;

	}

	vec2 rotateVector( vec2 v, float t ) {

		float ac = cos( t );
		float as = sin( t );
		return vec2(
			v.x * ac - v.y * as,
			v.x * as + v.y * ac
		);

	}

	// forms a basis with the normal vector as Z
	mat3 getBasisFromNormal( vec3 normal ) {

		vec3 other;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3( 0.0, 1.0, 0.0 );

		} else {

			other = vec3( 1.0, 0.0, 0.0 );

		}

		vec3 ortho = normalize( cross( normal, other ) );
		vec3 ortho2 = normalize( cross( normal, ortho ) );
		return mat3( ortho2, ortho, normal );

	}

`;var Ty=`

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the rectangle on that same plane.
	// Plane intersection: https://lousodrome.net/blog/light/2020/07/03/intersection-of-a-ray-and-a-plane/
	bool intersectsRectangle( vec3 center, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 p = rayOrigin + rayDirection * t;
			vec3 vi = p - center;

			// check if p falls inside the rectangle
			float a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				float a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					dist = t;
					return true;

				}

			}

		}

		return false;

	}

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the circle on that same plane. See above URL for a description of the plane intersection algorithm.
	bool intersectsCircle( vec3 position, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 hit = rayOrigin + rayDirection * t;
			vec3 vi = hit - position;

			float a1 = dot( u, vi );
			float a2 = dot( v, vi );

			if( length( vec2( a1, a2 ) ) <= 0.5 ) {

				dist = t;
				return true;

			}

		}

		return false;

	}

`;var Ey=`

	// add texel fetch functions for texture arrays
	vec4 texelFetch1D( sampler2DArray tex, int layer, uint index ) {

		uint width = uint( textureSize( tex, 0 ).x );
		uvec2 uv;
		uv.x = index % width;
		uv.y = index / width;

		return texelFetch( tex, ivec3( uv, layer ), 0 );

	}

	vec4 textureSampleBarycoord( sampler2DArray tex, int layer, vec3 barycoord, uvec3 faceIndices ) {

		return
			barycoord.x * texelFetch1D( tex, layer, faceIndices.x ) +
			barycoord.y * texelFetch1D( tex, layer, faceIndices.y ) +
			barycoord.z * texelFetch1D( tex, layer, faceIndices.z );

	}

`;var jh=`

	// TODO: possibly this should be renamed something related to material or path tracing logic

	#ifndef RAY_OFFSET
	#define RAY_OFFSET 1e-4
	#endif

	// adjust the hit point by the surface normal by a factor of some offset and the
	// maximum component-wise value of the current point to accommodate floating point
	// error as values increase.
	vec3 stepRayOrigin( vec3 rayOrigin, vec3 rayDirection, vec3 offset, float dist ) {

		vec3 point = rayOrigin + rayDirection * dist;
		vec3 absPoint = abs( point );
		float maxPoint = max( absPoint.x, max( absPoint.y, absPoint.z ) );
		return point + offset * ( maxPoint + 1.0 ) * RAY_OFFSET;

	}

	// https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_volume/README.md#attenuation
	vec3 transmissionAttenuation( float dist, vec3 attColor, float attDist ) {

		vec3 ot = - log( attColor ) / attDist;
		return exp( - ot * dist );

	}

	vec3 getHalfVector( vec3 wi, vec3 wo, float eta ) {

		// get the half vector - assuming if the light incident vector is on the other side
		// of the that it's transmissive.
		vec3 h;
		if ( wi.z > 0.0 ) {

			h = normalize( wi + wo );

		} else {

			// Scale by the ior ratio to retrieve the appropriate half vector
			// From Section 2.2 on computing the transmission half vector:
			// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
			h = normalize( wi + wo * eta );

		}

		h *= sign( h.z );
		return h;

	}

	vec3 getHalfVector( vec3 a, vec3 b ) {

		return normalize( a + b );

	}

	// The discrepancy between interpolated surface normal and geometry normal can cause issues when a ray
	// is cast that is on the top side of the geometry normal plane but below the surface normal plane. If
	// we find a ray like that we ignore it to avoid artifacts.
	// This function returns if the direction is on the same side of both planes.
	bool isDirectionValid( vec3 direction, vec3 surfaceNormal, vec3 geometryNormal ) {

		bool aboveSurfaceNormal = dot( direction, surfaceNormal ) > 0.0;
		bool aboveGeometryNormal = dot( direction, geometryNormal ) > 0.0;
		return aboveSurfaceNormal == aboveGeometryNormal;

	}

	// ray sampling x and z are swapped to align with expected background view
	vec2 equirectDirectionToUv( vec3 direction ) {

		// from Spherical.setFromCartesianCoords
		vec2 uv = vec2( atan( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

	vec3 equirectUvToDirection( vec2 uv ) {

		// undo above adjustments
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		// from Vector3.setFromSphericalCoords
		float theta = uv.x * 2.0 * PI;
		float phi = uv.y * PI;

		float sinPhi = sin( phi );

		return vec3( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

	// power heuristic for multiple importance sampling
	float misHeuristic( float a, float b ) {

		float aa = a * a;
		float bb = b * b;
		return aa / ( aa + bb );

	}

	// tentFilter from Peter Shirley's 'Realistic Ray Tracing (2nd Edition)' book, pg. 60
	// erichlof/THREE.js-PathTracing-Renderer/
	float tentFilter( float x ) {

		return x < 0.5 ? sqrt( 2.0 * x ) - 1.0 : 1.0 - sqrt( 2.0 - ( 2.0 * x ) );

	}
`;var dm=`

	// https://www.shadertoy.com/view/wltcRS
	uvec4 WHITE_NOISE_SEED;

	void rng_initialize( vec2 p, int frame ) {

		// white noise seed
		WHITE_NOISE_SEED = uvec4( p, uint( frame ), uint( p.x ) + uint( p.y ) );

	}

	// https://www.pcg-random.org/
	void pcg4d( inout uvec4 v ) {

		v = v * 1664525u + 1013904223u;
		v.x += v.y * v.w;
		v.y += v.z * v.x;
		v.z += v.x * v.y;
		v.w += v.y * v.z;
		v = v ^ ( v >> 16u );
		v.x += v.y*v.w;
		v.y += v.z*v.x;
		v.z += v.x*v.y;
		v.w += v.y*v.z;

	}

	// returns [ 0, 1 ]
	float pcgRand() {

		pcg4d( WHITE_NOISE_SEED );
		return float( WHITE_NOISE_SEED.x ) / float( 0xffffffffu );

	}

	vec2 pcgRand2() {

		pcg4d( WHITE_NOISE_SEED );
		return vec2( WHITE_NOISE_SEED.xy ) / float(0xffffffffu);

	}

	vec3 pcgRand3() {

		pcg4d( WHITE_NOISE_SEED );
		return vec3( WHITE_NOISE_SEED.xyz ) / float( 0xffffffffu );

	}

	vec4 pcgRand4() {

		pcg4d( WHITE_NOISE_SEED );
		return vec4( WHITE_NOISE_SEED ) / float( 0xffffffffu );

	}
`;var Ay=`

	uniform sampler2D stratifiedTexture;
	uniform sampler2D stratifiedOffsetTexture;

	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;
	vec4 pixelSeed = vec4( 0 );

	vec4 rand4( int v ) {

		ivec2 uv = ivec2( v, sobolBounceIndex );
		vec4 stratifiedSample = texelFetch( stratifiedTexture, uv, 0 );
		return fract( stratifiedSample + pixelSeed.r ); // blue noise + stratified samples

	}

	vec3 rand3( int v ) {

		return rand4( v ).xyz;

	}

	vec2 rand2( int v ) {

		return rand4( v ).xy;

	}

	float rand( int v ) {

		return rand4( v ).x;

	}

	void rng_initialize( vec2 screenCoord, int frame ) {

		// tile the small noise texture across the entire screen
		ivec2 noiseSize = ivec2( textureSize( stratifiedOffsetTexture, 0 ) );
		ivec2 pixel = ivec2( screenCoord.xy ) % noiseSize;
		vec2 pixelWidth = 1.0 / vec2( noiseSize );
		vec2 uv = vec2( pixel ) * pixelWidth + pixelWidth * 0.5;

		// note that using "texelFetch" here seems to break Android for some reason
		pixelSeed = texture( stratifiedOffsetTexture, uv );

	}

`;var Ry=`

	// diffuse
	float diffuseEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float fl = schlickFresnel( wi.z, 0.0 );
		float fv = schlickFresnel( wo.z, 0.0 );

		float metalFactor = ( 1.0 - surf.metalness );
		float transFactor = ( 1.0 - surf.transmission );
		float rr = 0.5 + 2.0 * surf.roughness * fl * fl;
		float retro = rr * ( fl + fv + fl * fv * ( rr - 1.0f ) );
		float lambert = ( 1.0f - 0.5f * fl ) * ( 1.0f - 0.5f * fv );

		// TODO: subsurface approx?

		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		color = ( 1.0 - F ) * transFactor * metalFactor * wi.z * surf.color * ( retro + lambert ) / PI;

		return wi.z / PI;

	}

	vec3 diffuseDirection( vec3 wo, SurfaceRecord surf ) {

		vec3 lightDirection = sampleSphere( rand2( 11 ) );
		lightDirection.z += 1.0;
		lightDirection = normalize( lightDirection );

		return lightDirection;

	}

	// specular
	float specularEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// if roughness is set to 0 then D === NaN which results in black pixels
		float metalness = surf.metalness;
		float roughness = surf.filteredRoughness;

		float eta = surf.eta;
		float f0 = surf.f0;

		vec3 f0Color = mix( f0 * surf.specularColor * surf.specularIntensity, surf.color, surf.metalness );
		vec3 f90Color = vec3( mix( surf.specularIntensity, 1.0, surf.metalness ) );
		vec3 F = evaluateFresnel( dot( wo, wh ), eta, f0Color, f90Color );

		vec3 iridescenceF = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, f0Color );
		F = mix( F, iridescenceF,  surf.iridescence );

		// PDF
		// See 14.1.1 Microfacet BxDFs in https://www.pbr-book.org/
		float incidentTheta = acos( wo.z );
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );
		float ggxPdf = D * G1 * max( 0.0, abs( dot( wo, wh ) ) ) / abs ( wo.z );

		color = wi.z * F * G * D / ( 4.0 * abs( wi.z * wo.z ) );
		return ggxPdf / ( 4.0 * dot( wo, wh ) );

	}

	vec3 specularDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 12 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}


	// transmission
	/*
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// See section 4.2 in https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;
		bool thinFilm = surf.thinFilm;

		color = surf.transmission * surf.color;

		float denom = pow( eta * dot( wi, wh ) + dot( wo, wh ), 2.0 );
		return ggxPDF( wo, wh, filteredRoughness ) / denom;

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;

		// sample ggx vndf distribution which gives a new normal
		vec3 halfVector = ggxDirection(
			wo,
			vec2( filteredRoughness ),
			rand2( 13 )
		);

		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );
		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}

		return normalize( lightDirection );

	}
	*/

	// TODO: This is just using a basic cosine-weighted specular distribution with an
	// incorrect PDF value at the moment. Update it to correctly use a GGX distribution
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		color = surf.transmission * surf.color;

		// PDF
		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		// float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		// if ( F >= 1.0 ) {

		// 	return 0.0;

		// }

		// return 1.0 / ( 1.0 - F );

		// reverted to previous to transmission. The above was causing black pixels
		float eta = surf.eta;
		float f0 = surf.f0;
		float cosTheta = min( wo.z, 1.0 );
		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		float reflectance = schlickFresnel( cosTheta, f0 );
		bool cannotRefract = eta * sinTheta > 1.0;
		if ( cannotRefract ) {

			return 0.0;

		}

		return 1.0 / ( 1.0 - reflectance );

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float roughness = surf.filteredRoughness;
		float eta = surf.eta;
		vec3 halfVector = normalize( vec3( 0.0, 0.0, 1.0 ) + sampleSphere( rand2( 13 ) ) * roughness );
		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );

		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}
		return normalize( lightDirection );

	}

	// clearcoat
	float clearcoatEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		float ior = 1.5;
		float f0 = iorRatioToF0( ior );
		bool frontFace = surf.frontFace;
		float roughness = surf.filteredClearcoatRoughness;

		float eta = frontFace ? 1.0 / ior : ior;
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float F = schlickFresnel( dot( wi, wh ), f0 );

		float fClearcoat = F * D * G / ( 4.0 * abs( wi.z * wo.z ) );
		color = color * ( 1.0 - surf.clearcoat * F ) + fClearcoat * surf.clearcoat * wi.z;

		// PDF
		// See equation (27) in http://jcgt.org/published/0003/02/03/
		return ggxPDF( wo, wh, roughness ) / ( 4.0 * dot( wi, wh ) );

	}

	vec3 clearcoatDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredClearcoatRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 14 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}

	// sheen
	vec3 sheenColor( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf ) {

		float cosThetaO = saturateCos( wo.z );
		float cosThetaI = saturateCos( wi.z );
		float cosThetaH = wh.z;

		float D = velvetD( cosThetaH, surf.sheenRoughness );
		float G = velvetG( cosThetaO, cosThetaI, surf.sheenRoughness );

		// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
		vec3 color = surf.sheenColor;
		color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );
		color *= wi.z;

		return color;

	}

	// bsdf
	void getLobeWeights(
		vec3 wo, vec3 wi, vec3 wh, vec3 clearcoatWo, SurfaceRecord surf,
		inout float diffuseWeight, inout float specularWeight, inout float transmissionWeight, inout float clearcoatWeight
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;
		// float fEstimate = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float fEstimate = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );

		float transSpecularProb = mix( max( 0.25, fEstimate ), 1.0, metalness );
		float diffSpecularProb = 0.5 + 0.5 * metalness;

		diffuseWeight = ( 1.0 - transmission ) * ( 1.0 - diffSpecularProb );
		specularWeight = transmission * transSpecularProb + ( 1.0 - transmission ) * diffSpecularProb;
		transmissionWeight = transmission * ( 1.0 - transSpecularProb );
		clearcoatWeight = surf.clearcoat * schlickFresnel( clearcoatWo.z, 0.04 );

		float totalWeight = diffuseWeight + specularWeight + transmissionWeight + clearcoatWeight;
		diffuseWeight /= totalWeight;
		specularWeight /= totalWeight;
		transmissionWeight /= totalWeight;
		clearcoatWeight /= totalWeight;
	}

	float bsdfEval(
		vec3 wo, vec3 clearcoatWo, vec3 wi, vec3 clearcoatWi, SurfaceRecord surf,
		float diffuseWeight, float specularWeight, float transmissionWeight, float clearcoatWeight, inout float specularPdf, inout vec3 color
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;

		float spdf = 0.0;
		float dpdf = 0.0;
		float tpdf = 0.0;
		float cpdf = 0.0;
		color = vec3( 0.0 );

		vec3 halfVector = getHalfVector( wi, wo, surf.eta );

		// diffuse
		if ( diffuseWeight > 0.0 && wi.z > 0.0 ) {

			dpdf = diffuseEval( wo, wi, halfVector, surf, color );
			color *= 1.0 - surf.transmission;

		}

		// ggx specular
		if ( specularWeight > 0.0 && wi.z > 0.0 ) {

			vec3 outColor;
			spdf = specularEval( wo, wi, getHalfVector( wi, wo ), surf, outColor );
			color += outColor;

		}

		// transmission
		if ( transmissionWeight > 0.0 && wi.z < 0.0 ) {

			tpdf = transmissionEval( wo, wi, halfVector, surf, color );

		}

		// sheen
		color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );
		color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;

		// clearcoat
		if ( clearcoatWi.z >= 0.0 && clearcoatWeight > 0.0 ) {

			vec3 clearcoatHalfVector = getHalfVector( clearcoatWo, clearcoatWi );
			cpdf = clearcoatEval( clearcoatWo, clearcoatWi, clearcoatHalfVector, surf, color );

		}

		float pdf =
			dpdf * diffuseWeight
			+ spdf * specularWeight
			+ tpdf * transmissionWeight
			+ cpdf * clearcoatWeight;

		// retrieve specular rays for the shadows flag
		specularPdf = spdf * specularWeight + cpdf * clearcoatWeight;

		return pdf;

	}

	float bsdfResult( vec3 worldWo, vec3 worldWi, SurfaceRecord surf, inout vec3 color ) {

		if ( surf.volumeParticle ) {

			color = surf.color / ( 4.0 * PI );
			return 1.0 / ( 4.0 * PI );

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 wi = normalize( surf.normalInvBasis * worldWi );

		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		vec3 clearcoatWi = normalize( surf.clearcoatInvBasis * worldWi );

		vec3 wh = getHalfVector( wo, wi, surf.eta );
		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		getLobeWeights( wo, wi, wh, clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float specularPdf;
		return bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, specularPdf, color );

	}

	ScatterRecord bsdfSample( vec3 worldWo, SurfaceRecord surf ) {

		if ( surf.volumeParticle ) {

			ScatterRecord sampleRec;
			sampleRec.specularPdf = 0.0;
			sampleRec.pdf = 1.0 / ( 4.0 * PI );
			sampleRec.direction = sampleSphere( rand2( 16 ) );
			sampleRec.color = surf.color / ( 4.0 * PI );
			return sampleRec;

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		mat3 normalBasis = surf.normalBasis;
		mat3 invBasis = surf.normalInvBasis;
		mat3 clearcoatNormalBasis = surf.clearcoatBasis;
		mat3 clearcoatInvBasis = surf.clearcoatInvBasis;

		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		// using normal and basically-reflected ray since we don't have proper half vector here
		getLobeWeights( wo, wo, vec3( 0, 0, 1 ), clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float pdf[4];
		pdf[0] = diffuseWeight;
		pdf[1] = specularWeight;
		pdf[2] = transmissionWeight;
		pdf[3] = clearcoatWeight;

		float cdf[4];
		cdf[0] = pdf[0];
		cdf[1] = pdf[1] + cdf[0];
		cdf[2] = pdf[2] + cdf[1];
		cdf[3] = pdf[3] + cdf[2];

		if( cdf[3] != 0.0 ) {

			float invMaxCdf = 1.0 / cdf[3];
			cdf[0] *= invMaxCdf;
			cdf[1] *= invMaxCdf;
			cdf[2] *= invMaxCdf;
			cdf[3] *= invMaxCdf;

		} else {

			cdf[0] = 1.0;
			cdf[1] = 0.0;
			cdf[2] = 0.0;
			cdf[3] = 0.0;

		}

		vec3 wi;
		vec3 clearcoatWi;

		float r = rand( 15 );
		if ( r <= cdf[0] ) { // diffuse

			wi = diffuseDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[1] ) { // specular

			wi = specularDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[2] ) { // transmission / refraction

			wi = transmissionDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[3] ) { // clearcoat

			clearcoatWi = clearcoatDirection( clearcoatWo, surf );
			wi = normalize( invBasis * normalize( clearcoatNormalBasis * clearcoatWi ) );

		}

		ScatterRecord result;
		result.pdf = bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, result.specularPdf, result.color );
		result.direction = normalize( surf.normalBasis * wi );

		return result;

	}

`;var Cy=`

	// returns the hit distance given the material density
	float intersectFogVolume( Material material, float u ) {

		// https://raytracing.github.io/books/RayTracingTheNextWeek.html#volumes/constantdensitymediums
		return material.opacity == 0.0 ? INFINITY : ( - 1.0 / material.opacity ) * log( u );

	}

	ScatterRecord sampleFogVolume( SurfaceRecord surf, vec2 uv ) {

		ScatterRecord sampleRec;
		sampleRec.specularPdf = 0.0;
		sampleRec.pdf = 1.0 / ( 2.0 * PI );
		sampleRec.direction = sampleSphere( uv );
		sampleRec.color = surf.color;
		return sampleRec;

	}

`;var Py=`

	// The GGX functions provide sampling and distribution information for normals as output so
	// in order to get probability of scatter direction the half vector must be computed and provided.
	// [0] https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf
	// [1] https://hal.archives-ouvertes.fr/hal-01509746/document
	// [2] http://jcgt.org/published/0007/04/01/
	// [4] http://jcgt.org/published/0003/02/03/

	// trowbridge-reitz === GGX === GTR

	vec3 ggxDirection( vec3 incidentDir, vec2 roughness, vec2 uv ) {

		// TODO: try GGXVNDF implementation from reference [2], here. Needs to update ggxDistribution
		// function below, as well

		// Implementation from reference [1]
		// stretch view
		vec3 V = normalize( vec3( roughness * incidentDir.xy, incidentDir.z ) );

		// orthonormal basis
		vec3 T1 = ( V.z < 0.9999 ) ? normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) ) : vec3( 1.0, 0.0, 0.0 );
		vec3 T2 = cross( T1, V );

		// sample point with polar coordinates (r, phi)
		float a = 1.0 / ( 1.0 + V.z );
		float r = sqrt( uv.x );
		float phi = ( uv.y < a ) ? uv.y / a * PI : PI + ( uv.y - a ) / ( 1.0 - a ) * PI;
		float P1 = r * cos( phi );
		float P2 = r * sin( phi ) * ( ( uv.y < a ) ? 1.0 : V.z );

		// compute normal
		vec3 N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

		// unstretch
		N = normalize( vec3( roughness * N.xy, max( 0.0, N.z ) ) );

		return N;

	}

	// Below are PDF and related functions for use in a Monte Carlo path tracer
	// as specified in Appendix B of the following paper
	// See equation (34) from reference [0]
	float ggxLamda( float theta, float roughness ) {

		float tanTheta = tan( theta );
		float tanTheta2 = tanTheta * tanTheta;
		float alpha2 = roughness * roughness;

		float numerator = - 1.0 + sqrt( 1.0 + alpha2 * tanTheta2 );
		return numerator / 2.0;

	}

	// See equation (34) from reference [0]
	float ggxShadowMaskG1( float theta, float roughness ) {

		return 1.0 / ( 1.0 + ggxLamda( theta, roughness ) );

	}

	// See equation (125) from reference [4]
	float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) {

		float incidentTheta = acos( wi.z );
		float scatterTheta = acos( wo.z );
		return 1.0 / ( 1.0 + ggxLamda( incidentTheta, roughness ) + ggxLamda( scatterTheta, roughness ) );

	}

	// See equation (33) from reference [0]
	float ggxDistribution( vec3 halfVector, float roughness ) {

		float a2 = roughness * roughness;
		a2 = max( EPSILON, a2 );
		float cosTheta = halfVector.z;
		float cosTheta4 = pow( cosTheta, 4.0 );

		if ( cosTheta == 0.0 ) return 0.0;

		float theta = acosSafe( halfVector.z );
		float tanTheta = tan( theta );
		float tanTheta2 = pow( tanTheta, 2.0 );

		float denom = PI * cosTheta4 * pow( a2 + tanTheta2, 2.0 );
		return ( a2 / denom );

	}

	// See equation (3) from reference [2]
	float ggxPDF( vec3 wi, vec3 halfVector, float roughness ) {

		float incidentTheta = acos( wi.z );
		float D = ggxDistribution( halfVector, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );

		return D * G1 * max( 0.0, dot( wi, halfVector ) ) / wi.z;

	}

`;var Iy=`

	// XYZ to sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	vec3 fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 iorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float iorToFresnel0( float transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ) );

	}

	// Fresnel equations for dielectric/dielectric interfaces. See https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;

		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - square( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * square( phase ) );
		xyz /= 1.0685e-7;

		vec3 srgb = XYZ_TO_REC709 * xyz;
		return srgb;

	}

	// See Section 4. Analytic Spectral Integration, A Practical Extension to Microfacet Theory for the Modeling of Varying Iridescence, https://hal.archives-ouvertes.fr/hal-01518344/document
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIor -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIor = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );

		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = square( outsideIOR / iridescenceIor ) * ( 1.0 - square( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = iorToFresnel0( iridescenceIor, outsideIOR );
		float R12 = schlickFresnel( cosTheta1, R0 );
		float R21 = R12;
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIor < outsideIOR ) {

			phi12 = PI;

		}

		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = iorToFresnel0( baseIOR, iridescenceIor );
		vec3 R23 = schlickFresnel( cosTheta2, R1 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[0] < iridescenceIor ) {

			phi23[ 0 ] = PI;

		}

		if ( baseIOR[1] < iridescenceIor ) {

			phi23[ 1 ] = PI;

		}

		if ( baseIOR[2] < iridescenceIor ) {

			phi23[ 2 ] = PI;

		}

		// Phase shift
		float OPD = 2.0 * iridescenceIor * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = square( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

`;var Dy=`

	// See equation (2) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetD( float cosThetaH, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		float invAlpha = 1.0 / alpha;

		float sqrCosThetaH = cosThetaH * cosThetaH;
		float sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

		return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

	}

	float velvetParamsInterpolate( int i, float oneMinusAlphaSquared ) {

		const float p0[5] = float[5]( 25.3245, 3.32435, 0.16801, -1.27393, -4.85967 );
		const float p1[5] = float[5]( 21.5473, 3.82987, 0.19823, -1.97760, -4.32054 );

		return mix( p1[i], p0[i], oneMinusAlphaSquared );

	}

	float velvetL( float x, float alpha ) {

		float oneMinusAlpha = 1.0 - alpha;
		float oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

		float a = velvetParamsInterpolate( 0, oneMinusAlphaSquared );
		float b = velvetParamsInterpolate( 1, oneMinusAlphaSquared );
		float c = velvetParamsInterpolate( 2, oneMinusAlphaSquared );
		float d = velvetParamsInterpolate( 3, oneMinusAlphaSquared );
		float e = velvetParamsInterpolate( 4, oneMinusAlphaSquared );

		return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

	}

	// See equation (3) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetLambda( float cosTheta, float alpha ) {

		return abs( cosTheta ) < 0.5 ? exp( velvetL( cosTheta, alpha ) ) : exp( 2.0 * velvetL( 0.5, alpha ) - velvetL( 1.0 - cosTheta, alpha ) );

	}

	// See Section 3, Shadowing Term, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetG( float cosThetaO, float cosThetaI, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		return 1.0 / ( 1.0 + velvetLambda( cosThetaO, alpha ) + velvetLambda( cosThetaI, alpha ) );

	}

	float directionalAlbedoSheen( float cosTheta, float alpha ) {

		cosTheta = saturate( cosTheta );

		float c = 1.0 - cosTheta;
		float c3 = c * c * c;

		return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

	}

	float sheenAlbedoScaling( vec3 wo, vec3 wi, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );
		float eWi = directionalAlbedoSheen( saturateCos( wi.z ), alpha );

		return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

	}

	// See Section 5, Layering, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float sheenAlbedoScaling( vec3 wo, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );

		return 1.0 - maxSheenColor * eWo;

	}

`;var Ly=`

#ifndef FOG_CHECK_ITERATIONS
#define FOG_CHECK_ITERATIONS 30
#endif

// returns whether the given material is a fog material or not
bool isMaterialFogVolume( sampler2D materials, uint materialIndex ) {

	uint i = materialIndex * 45u;
	vec4 s14 = texelFetch1D( materials, i + 14u );
	return bool( int( s14.b ) & 4 );

}

// returns true if we're within the first fog volume we hit
bool bvhIntersectFogVolumeHit(
	vec3 rayOrigin, vec3 rayDirection,
	usampler2D materialIndexAttribute, sampler2D materials,
	inout Material material
) {

	material.fogVolume = false;

	for ( int i = 0; i < FOG_CHECK_ITERATIONS; i ++ ) {

		// find nearest hit
		uvec4 faceIndices = uvec4( 0u );
		vec3 faceNormal = vec3( 0.0, 0.0, 1.0 );
		vec3 barycoord = vec3( 0.0 );
		float side = 1.0;
		float dist = 0.0;
		bool hit = bvhIntersectFirstHit( bvh, rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist );
		if ( hit ) {

			// if it's a fog volume return whether we hit the front or back face
			uint materialIndex = uTexelFetch1D( materialIndexAttribute, faceIndices.x ).r;
			if ( isMaterialFogVolume( materials, materialIndex ) ) {

				material = readMaterialInfo( materials, materialIndex );
				return side == - 1.0;

			} else {

				// move the ray forward
				rayOrigin = stepRayOrigin( rayOrigin, rayDirection, - faceNormal, dist );

			}

		} else {

			return false;

		}

	}

	return false;

}

`;var Fy=`

	// step through multiple surface hits and accumulate color attenuation based on transmissive surfaces
	// returns true if a solid surface was hit
	bool attenuateHit(
		RenderState state,
		Ray ray, float rayDist,
		out vec3 color
	) {

		// store the original bounce index so we can reset it after
		uint originalBounceIndex = sobolBounceIndex;

		int traversals = state.traversals;
		int transmissiveTraversals = state.transmissiveTraversals;
		bool isShadowRay = state.isShadowRay;
		Material fogMaterial = state.fogMaterial;

		vec3 startPoint = ray.origin;

		// hit results
		SurfaceHit surfaceHit;

		color = vec3( 1.0 );

		bool result = true;
		for ( int i = 0; i < traversals; i ++ ) {

			sobolBounceIndex ++;

			int hitType = traceScene( ray, fogMaterial, surfaceHit );

			if ( hitType == FOG_HIT ) {

				result = true;
				break;

			} else if ( hitType == SURFACE_HIT ) {

				float totalDist = distance( startPoint, ray.origin + ray.direction * surfaceHit.dist );
				if ( totalDist > rayDist ) {

					result = false;
					break;

				}

				// TODO: attenuate the contribution based on the PDF of the resulting ray including refraction values
				// Should be able to work using the material BSDF functions which will take into account specularity, etc.
				// TODO: should we account for emissive surfaces here?

				uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
				Material material = readMaterialInfo( materials, materialIndex );

				// adjust the ray to the new surface
				bool isEntering = surfaceHit.side == 1.0;
				ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

				#if FEATURE_FOG

				if ( material.fogVolume ) {

					fogMaterial = material;
					fogMaterial.fogVolume = surfaceHit.side == 1.0;
					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;
					continue;

				}

				#endif

				if ( ! material.castShadow && isShadowRay ) {

					continue;

				}

				vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
				vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

				// albedo
				vec4 albedo = vec4( material.color, material.opacity );
				if ( material.map != - 1 ) {

					vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
					albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

				}

				if ( material.vertexColors ) {

					albedo *= vertexColor;

				}

				// alphaMap
				if ( material.alphaMap != - 1 ) {

					albedo.a *= texture2D( textures, vec3( uv, material.alphaMap ) ).x;

				}

				// transmission
				float transmission = material.transmission;
				if ( material.transmissionMap != - 1 ) {

					vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
					transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

				}

				// metalness
				float metalness = material.metalness;
				if ( material.metalnessMap != - 1 ) {

					vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
					metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

				}

				float alphaTest = material.alphaTest;
				bool useAlphaTest = alphaTest != 0.0;
				float transmissionFactor = ( 1.0 - metalness ) * transmission;
				if (
					transmissionFactor < rand( 9 ) && ! (
						// material sidedness
						material.side != 0.0 && surfaceHit.side == material.side

						// alpha test
						|| useAlphaTest && albedo.a < alphaTest

						// opacity
						|| material.transparent && ! useAlphaTest && albedo.a < rand( 10 )
					)
				) {

					result = true;
					break;

				}

				if ( surfaceHit.side == 1.0 && isEntering ) {

					// only attenuate by surface color on the way in
					color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );

				} else if ( surfaceHit.side == - 1.0 ) {

					// attenuate by medium once we hit the opposite side of the model
					color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );

				}

				bool isTransmissiveRay = dot( ray.direction, surfaceHit.faceNormal * surfaceHit.side ) < 0.0;
				if ( ( isTransmissiveRay || isEntering ) && transmissiveTraversals > 0 ) {

					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;

				}

			} else {

				result = false;
				break;

			}

		}

		// reset the bounce index
		sobolBounceIndex = originalBounceIndex;
		return result;

	}

`;var Ny=`

	vec3 ndcToRayOrigin( vec2 coord ) {

		vec4 rayOrigin4 = cameraWorldMatrix * invProjectionMatrix * vec4( coord, - 1.0, 1.0 );
		return rayOrigin4.xyz / rayOrigin4.w;
	}

	Ray getCameraRay() {

		vec2 ssd = vec2( 1.0 ) / resolution;

		// Jitter the camera ray by finding a uv coordinate at a random sample
		// around this pixel's UV coordinate for AA
		vec2 ruv = rand2( 0 );
		vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );
		Ray ray;

		#if CAMERA_TYPE == 2

			// Equirectangular projection
			vec4 rayDirection4 = vec4( equirectUvToDirection( jitteredUv ), 0.0 );
			vec4 rayOrigin4 = vec4( 0.0, 0.0, 0.0, 1.0 );

			rayDirection4 = cameraWorldMatrix * rayDirection4;
			rayOrigin4 = cameraWorldMatrix * rayOrigin4;

			ray.direction = normalize( rayDirection4.xyz );
			ray.origin = rayOrigin4.xyz / rayOrigin4.w;

		#else

			// get [- 1, 1] normalized device coordinates
			vec2 ndc = 2.0 * jitteredUv - vec2( 1.0 );
			ray.origin = ndcToRayOrigin( ndc );

			#if CAMERA_TYPE == 1

				// Orthographic projection
				ray.direction = ( cameraWorldMatrix * vec4( 0.0, 0.0, - 1.0, 0.0 ) ).xyz;
				ray.direction = normalize( ray.direction );

			#else

				// Perspective projection
				ray.direction = normalize( mat3( cameraWorldMatrix ) * ( invProjectionMatrix * vec4( ndc, 0.0, 1.0 ) ).xyz );

			#endif

		#endif

		#if FEATURE_DOF
		{

			// depth of field
			vec3 focalPoint = ray.origin + normalize( ray.direction ) * physicalCamera.focusDistance;

			// get the aperture sample
			// if blades === 0 then we assume a circle
			vec3 shapeUVW= rand3( 1 );
			int blades = physicalCamera.apertureBlades;
			float anamorphicRatio = physicalCamera.anamorphicRatio;
			vec2 apertureSample = blades == 0 ? sampleCircle( shapeUVW.xy ) : sampleRegularPolygon( blades, shapeUVW );
			apertureSample *= physicalCamera.bokehSize * 0.5 * 1e-3;

			// rotate the aperture shape
			apertureSample =
				rotateVector( apertureSample, physicalCamera.apertureRotation ) *
				saturate( vec2( anamorphicRatio, 1.0 / anamorphicRatio ) );

			// create the new ray
			ray.origin += ( cameraWorldMatrix * vec4( apertureSample, 0.0, 0.0 ) ).xyz;
			ray.direction = focalPoint - ray.origin;

		}
		#endif

		ray.direction = normalize( ray.direction );

		return ray;

	}

`;var Uy=`

	vec3 directLightContribution( vec3 worldWo, SurfaceRecord surf, RenderState state, vec3 rayOrigin ) {

		vec3 result = vec3( 0.0 );

		// uniformly pick a light or environment map
		if( lightsDenom != 0.0 && rand( 5 ) < float( lights.count ) / lightsDenom ) {

			// sample a light or environment
			LightRecord lightRec = randomLightSample( lights.tex, iesProfiles, lights.count, rayOrigin, rand3( 6 ) );

			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, lightRec.direction ) < 0.0;
			if ( isSampleBelowSurface ) {

				lightRec.pdf = 0.0;

			}

			// check if a ray could even reach the light area
			Ray lightRay;
			lightRay.origin = rayOrigin;
			lightRay.direction = lightRec.direction;
			vec3 attenuatedColor;
			if (
				lightRec.pdf > 0.0 &&
				isDirectionValid( lightRec.direction, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, lightRay, lightRec.dist, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float lightMaterialPdf = bsdfResult( worldWo, lightRec.direction, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( lightMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					float lightPdf = lightRec.pdf / lightsDenom;
					float misWeight = lightRec.type == SPOT_LIGHT_TYPE || lightRec.type == DIR_LIGHT_TYPE || lightRec.type == POINT_LIGHT_TYPE ? 1.0 : misHeuristic( lightPdf, lightMaterialPdf );
					result = attenuatedColor * lightRec.emission * state.throughputColor * sampleColor * misWeight / lightPdf;

				}

			}

		} else if ( envMapInfo.totalSum != 0.0 && environmentIntensity != 0.0 ) {

			// find a sample in the environment map to include in the contribution
			vec3 envColor, envDirection;
			float envPdf = sampleEquirectProbability( rand2( 7 ), envColor, envDirection );
			envDirection = invEnvRotation3x3 * envDirection;

			// this env sampling is not set up for transmissive sampling and yields overly bright
			// results so we ignore the sample in this case.
			// TODO: this should be improved but how? The env samples could traverse a few layers?
			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, envDirection ) < 0.0;
			if ( isSampleBelowSurface ) {

				envPdf = 0.0;

			}

			// check if a ray could even reach the surface
			Ray envRay;
			envRay.origin = rayOrigin;
			envRay.direction = envDirection;
			vec3 attenuatedColor;
			if (
				envPdf > 0.0 &&
				isDirectionValid( envDirection, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, envRay, INFINITY, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float envMaterialPdf = bsdfResult( worldWo, envDirection, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( envMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					envPdf /= lightsDenom;
					float misWeight = misHeuristic( envPdf, envMaterialPdf );
					result = attenuatedColor * environmentIntensity * envColor * state.throughputColor * sampleColor * misWeight / envPdf;

				}

			}

		}

		// Function changed to have a single return statement to potentially help with crashes on Mac OS.
		// See issue #470
		return result;

	}

`;var By=`

	#define SKIP_SURFACE 0
	#define HIT_SURFACE 1
	int getSurfaceRecord(
		Material material, SurfaceHit surfaceHit, sampler2DArray attributesArray,
		float accumulatedRoughness,
		inout SurfaceRecord surf
	) {

		if ( material.fogVolume ) {

			vec3 normal = vec3( 0, 0, 1 );

			SurfaceRecord fogSurface;
			fogSurface.volumeParticle = true;
			fogSurface.color = material.color;
			fogSurface.emission = material.emissiveIntensity * material.emissive;
			fogSurface.normal = normal;
			fogSurface.faceNormal = normal;
			fogSurface.clearcoatNormal = normal;

			surf = fogSurface;
			return HIT_SURFACE;

		}

		// uv coord for textures
		vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
		vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

		// albedo
		vec4 albedo = vec4( material.color, material.opacity );
		if ( material.map != - 1 ) {

			vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
			albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

		}

		if ( material.vertexColors ) {

			albedo *= vertexColor;

		}

		// alphaMap
		if ( material.alphaMap != - 1 ) {

			albedo.a *= texture2D( textures, vec3( uv, material.alphaMap ) ).x;

		}

		// possibly skip this sample if it's transparent, alpha test is enabled, or we hit the wrong material side
		// and it's single sided.
		// - alpha test is disabled when it === 0
		// - the material sidedness test is complicated because we want light to pass through the back side but still
		// be able to see the front side. This boolean checks if the side we hit is the front side on the first ray
		// and we're rendering the other then we skip it. Do the opposite on subsequent bounces to get incoming light.
		float alphaTest = material.alphaTest;
		bool useAlphaTest = alphaTest != 0.0;
		if (
			// material sidedness
			material.side != 0.0 && surfaceHit.side != material.side

			// alpha test
			|| useAlphaTest && albedo.a < alphaTest

			// opacity
			|| material.transparent && ! useAlphaTest && albedo.a < rand( 3 )
		) {

			return SKIP_SURFACE;

		}

		// fetch the interpolated smooth normal
		vec3 normal = normalize( textureSampleBarycoord(
			attributesArray,
			ATTR_NORMAL,
			surfaceHit.barycoord,
			surfaceHit.faceIndices.xyz
		).xyz );

		// roughness
		float roughness = material.roughness;
		if ( material.roughnessMap != - 1 ) {

			vec3 uvPrime = material.roughnessMapTransform * vec3( uv, 1 );
			roughness *= texture2D( textures, vec3( uvPrime.xy, material.roughnessMap ) ).g;

		}

		// metalness
		float metalness = material.metalness;
		if ( material.metalnessMap != - 1 ) {

			vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
			metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

		}

		// emission
		vec3 emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != - 1 ) {

			vec3 uvPrime = material.emissiveMapTransform * vec3( uv, 1 );
			emission *= texture2D( textures, vec3( uvPrime.xy, material.emissiveMap ) ).xyz;

		}

		// transmission
		float transmission = material.transmission;
		if ( material.transmissionMap != - 1 ) {

			vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
			transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

		}

		// normal
		if ( material.flatShading ) {

			// if we're rendering a flat shaded object then use the face normals - the face normal
			// is provided based on the side the ray hits the mesh so flip it to align with the
			// interpolated vertex normals.
			normal = surfaceHit.faceNormal * surfaceHit.side;

		}

		vec3 baseNormal = normal;
		if ( material.normalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( normal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, normal );

				vec3 uvPrime = material.normalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.normalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.normalScale;
				normal = vTBN * texNormal;

			}

		}

		normal *= surfaceHit.side;

		// clearcoat
		float clearcoat = material.clearcoat;
		if ( material.clearcoatMap != - 1 ) {

			vec3 uvPrime = material.clearcoatMapTransform * vec3( uv, 1 );
			clearcoat *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatMap ) ).r;

		}

		// clearcoatRoughness
		float clearcoatRoughness = material.clearcoatRoughness;
		if ( material.clearcoatRoughnessMap != - 1 ) {

			vec3 uvPrime = material.clearcoatRoughnessMapTransform * vec3( uv, 1 );
			clearcoatRoughness *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatRoughnessMap ) ).g;

		}

		// clearcoatNormal
		vec3 clearcoatNormal = baseNormal;
		if ( material.clearcoatNormalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( clearcoatNormal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, clearcoatNormal );

				vec3 uvPrime = material.clearcoatNormalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.clearcoatNormalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.clearcoatNormalScale;
				clearcoatNormal = vTBN * texNormal;

			}

		}

		clearcoatNormal *= surfaceHit.side;

		// sheenColor
		vec3 sheenColor = material.sheenColor;
		if ( material.sheenColorMap != - 1 ) {

			vec3 uvPrime = material.sheenColorMapTransform * vec3( uv, 1 );
			sheenColor *= texture2D( textures, vec3( uvPrime.xy, material.sheenColorMap ) ).rgb;

		}

		// sheenRoughness
		float sheenRoughness = material.sheenRoughness;
		if ( material.sheenRoughnessMap != - 1 ) {

			vec3 uvPrime = material.sheenRoughnessMapTransform * vec3( uv, 1 );
			sheenRoughness *= texture2D( textures, vec3( uvPrime.xy, material.sheenRoughnessMap ) ).a;

		}

		// iridescence
		float iridescence = material.iridescence;
		if ( material.iridescenceMap != - 1 ) {

			vec3 uvPrime = material.iridescenceMapTransform * vec3( uv, 1 );
			iridescence *= texture2D( textures, vec3( uvPrime.xy, material.iridescenceMap ) ).r;

		}

		// iridescence thickness
		float iridescenceThickness = material.iridescenceThicknessMaximum;
		if ( material.iridescenceThicknessMap != - 1 ) {

			vec3 uvPrime = material.iridescenceThicknessMapTransform * vec3( uv, 1 );
			float iridescenceThicknessSampled = texture2D( textures, vec3( uvPrime.xy, material.iridescenceThicknessMap ) ).g;
			iridescenceThickness = mix( material.iridescenceThicknessMinimum, material.iridescenceThicknessMaximum, iridescenceThicknessSampled );

		}

		iridescence = iridescenceThickness == 0.0 ? 0.0 : iridescence;

		// specular color
		vec3 specularColor = material.specularColor;
		if ( material.specularColorMap != - 1 ) {

			vec3 uvPrime = material.specularColorMapTransform * vec3( uv, 1 );
			specularColor *= texture2D( textures, vec3( uvPrime.xy, material.specularColorMap ) ).rgb;

		}

		// specular intensity
		float specularIntensity = material.specularIntensity;
		if ( material.specularIntensityMap != - 1 ) {

			vec3 uvPrime = material.specularIntensityMapTransform * vec3( uv, 1 );
			specularIntensity *= texture2D( textures, vec3( uvPrime.xy, material.specularIntensityMap ) ).a;

		}

		surf.volumeParticle = false;

		surf.faceNormal = surfaceHit.faceNormal;
		surf.normal = normal;

		surf.metalness = metalness;
		surf.color = albedo.rgb;
		surf.emission = emission;

		surf.ior = material.ior;
		surf.transmission = transmission;
		surf.thinFilm = material.thinFilm;
		surf.attenuationColor = material.attenuationColor;
		surf.attenuationDistance = material.attenuationDistance;

		surf.clearcoatNormal = clearcoatNormal;
		surf.clearcoat = clearcoat;

		surf.sheen = material.sheen;
		surf.sheenColor = sheenColor;

		surf.iridescence = iridescence;
		surf.iridescenceIor = material.iridescenceIor;
		surf.iridescenceThickness = iridescenceThickness;

		surf.specularColor = specularColor;
		surf.specularIntensity = specularIntensity;

		// apply perceptual roughness factor from gltf. sheen perceptual roughness is
		// applied by its brdf function
		// https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#microfacet-surfaces
		surf.roughness = roughness * roughness;
		surf.clearcoatRoughness = clearcoatRoughness * clearcoatRoughness;
		surf.sheenRoughness = sheenRoughness;

		// frontFace is used to determine transmissive properties and PDF. If no transmission is used
		// then we can just always assume this is a front face.
		surf.frontFace = surfaceHit.side == 1.0 || transmission == 0.0;
		surf.eta = material.thinFilm || surf.frontFace ? 1.0 / material.ior : material.ior;
		surf.f0 = iorRatioToF0( surf.eta );

		// Compute the filtered roughness value to use during specular reflection computations.
		// The accumulated roughness value is scaled by a user setting and a "magic value" of 5.0.
		// If we're exiting something transmissive then scale the factor down significantly so we can retain
		// sharp internal reflections
		surf.filteredRoughness = applyFilteredGlossy( surf.roughness, accumulatedRoughness );
		surf.filteredClearcoatRoughness = applyFilteredGlossy( surf.clearcoatRoughness, accumulatedRoughness );

		// get the normal frames
		surf.normalBasis = getBasisFromNormal( surf.normal );
		surf.normalInvBasis = inverse( surf.normalBasis );

		surf.clearcoatBasis = getBasisFromNormal( surf.clearcoatNormal );
		surf.clearcoatInvBasis = inverse( surf.clearcoatBasis );

		return HIT_SURFACE;

	}
`;var Oy=`

	struct Ray {

		vec3 origin;
		vec3 direction;

	};

	struct SurfaceHit {

		uvec4 faceIndices;
		vec3 barycoord;
		vec3 faceNormal;
		float side;
		float dist;

	};

	struct RenderState {

		bool firstRay;
		bool transmissiveRay;
		bool isShadowRay;
		float accumulatedRoughness;
		int transmissiveTraversals;
		int traversals;
		uint depth;
		vec3 throughputColor;
		Material fogMaterial;

	};

	RenderState initRenderState() {

		RenderState result;
		result.firstRay = true;
		result.transmissiveRay = true;
		result.isShadowRay = false;
		result.accumulatedRoughness = 0.0;
		result.transmissiveTraversals = 0;
		result.traversals = 0;
		result.throughputColor = vec3( 1.0 );
		result.depth = 0u;
		result.fogMaterial.fogVolume = false;
		return result;

	}

`;var ky=`

	#define NO_HIT 0
	#define SURFACE_HIT 1
	#define LIGHT_HIT 2
	#define FOG_HIT 3

	// Passing the global variable 'lights' into this function caused shader program errors.
	// So global variables like 'lights' and 'bvh' were moved out of the function parameters.
	// For more information, refer to: https://github.com/gkjohnson/three-gpu-pathtracer/pull/457
	int traceScene(
		Ray ray, Material fogMaterial, inout SurfaceHit surfaceHit
	) {

		int result = NO_HIT;
		bool hit = bvhIntersectFirstHit( bvh, ray.origin, ray.direction, surfaceHit.faceIndices, surfaceHit.faceNormal, surfaceHit.barycoord, surfaceHit.side, surfaceHit.dist );

		#if FEATURE_FOG

		if ( fogMaterial.fogVolume ) {

			// offset the distance so we don't run into issues with particles on the same surface
			// as other objects
			float particleDist = intersectFogVolume( fogMaterial, rand( 1 ) );
			if ( particleDist + RAY_OFFSET < surfaceHit.dist ) {

				surfaceHit.side = 1.0;
				surfaceHit.faceNormal = normalize( - ray.direction );
				surfaceHit.dist = particleDist;
				return FOG_HIT;

			}

		}

		#endif

		if ( hit ) {

			result = SURFACE_HIT;

		}

		return result;

	}

`;var Jh=class extends ws{onBeforeRender(){this.setDefine("FEATURE_DOF",this.physicalCamera.bokehSize===0?0:1),this.setDefine("FEATURE_BACKGROUND_MAP",this.backgroundMap?1:0),this.setDefine("FEATURE_FOG",this.materials.features.isUsed("FOG")?1:0)}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3},uniforms:{resolution:{value:new oe},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new Oh},cameraWorldMatrix:{value:new Ue},invProjectionMatrix:{value:new Ue},bvh:{value:new wh},attributesArray:{value:new Gh},materialIndexAttribute:{value:new Pa},materials:{value:new Xh},textures:{value:new Kl().texture},lights:{value:new Hh},iesProfiles:{value:new Kl(360,180,{type:$t,wrapS:Ln,wrapT:Ln}).texture},environmentIntensity:{value:1},environmentRotation:{value:new Ue},envMapInfo:{value:new zh},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new Yh},stratifiedOffsetTexture:{value:new Kh(64,1)}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vec4 mvPosition = vec4( position, 1.0 );
					mvPosition = modelViewMatrix * mvPosition;
					gl_Position = projectionMatrix * mvPosition;

					vUv = uv;

				}

			`,fragmentShader:`
				#define RAY_OFFSET 1e-4
				#define INFINITY 1e20

				precision highp isampler2D;
				precision highp usampler2D;
				precision highp sampler2DArray;
				vec4 envMapTexelToLinear( vec4 a ) { return a; }
				#include <common>

				// bvh intersection
				${so.common_functions}
				${so.bvh_struct_definitions}
				${so.bvh_ray_functions}

				// uniform structs
				${my}
				${xy}
				${gy}
				${vy}
				${yy}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${Ay}

				#elif RANDOM_TYPE == 1 	// Sobol

					${dm}
					${Nh}
					${ny}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${dm}

					// Using the sobol functions seems to break the the compiler on MacOS
					// - specifically the "sobolReverseBits" function.
					uint sobolPixelIndex = 0u;
					uint sobolPathIndex = 0u;
					uint sobolBounceIndex = 0u;

					#define rand(v) pcgRand()
					#define rand2(v) pcgRand2()
					#define rand3(v) pcgRand3()
					#define rand4(v) pcgRand4()

				#endif

				// common
				${Ey}
				${wy}
				${jh}
				${Sy}
				${Ty}

				// environment
				uniform EquirectHdrInfo envMapInfo;
				uniform mat4 environmentRotation;
				uniform float environmentIntensity;

				// lighting
				uniform sampler2DArray iesProfiles;
				uniform LightsInfo lights;

				// background
				uniform float backgroundBlur;
				uniform float backgroundAlpha;
				#if FEATURE_BACKGROUND_MAP

				uniform sampler2D backgroundMap;
				uniform mat4 backgroundRotation;
				uniform float backgroundIntensity;

				#endif

				// camera
				uniform mat4 cameraWorldMatrix;
				uniform mat4 invProjectionMatrix;
				#if FEATURE_DOF

				uniform PhysicalCamera physicalCamera;

				#endif

				// geometry
				uniform sampler2DArray attributesArray;
				uniform usampler2D materialIndexAttribute;
				uniform sampler2D materials;
				uniform sampler2DArray textures;
				uniform BVH bvh;

				// path tracer
				uniform int bounces;
				uniform int transmissiveBounces;
				uniform float filterGlossyFactor;
				uniform int seed;

				// image
				uniform vec2 resolution;
				uniform float opacity;

				varying vec2 vUv;

				// globals
				mat3 envRotation3x3;
				mat3 invEnvRotation3x3;
				float lightsDenom;

				// sampling
				${My}
				${_y}
				${by}

				${Ly}
				${Py}
				${Dy}
				${Iy}
				${Cy}
				${Ry}

				float applyFilteredGlossy( float roughness, float accumulatedRoughness ) {

					return clamp(
						max(
							roughness,
							accumulatedRoughness * filterGlossyFactor * 5.0 ),
						0.0,
						1.0
					);

				}

				vec3 sampleBackground( vec3 direction, vec2 uv ) {

					vec3 sampleDir = sampleHemisphere( direction, uv ) * 0.5 * backgroundBlur;

					#if FEATURE_BACKGROUND_MAP

					sampleDir = normalize( mat3( backgroundRotation ) * direction + sampleDir );
					return backgroundIntensity * sampleEquirectColor( backgroundMap, sampleDir );

					#else

					sampleDir = normalize( envRotation3x3 * direction + sampleDir );
					return environmentIntensity * sampleEquirectColor( envMapInfo.map, sampleDir );

					#endif

				}

				${Oy}
				${Ny}
				${ky}
				${Fy}
				${Uy}
				${By}

				void main() {

					// init
					rng_initialize( gl_FragCoord.xy, seed );
					sobolPixelIndex = ( uint( gl_FragCoord.x ) << 16 ) | uint( gl_FragCoord.y );
					sobolPathIndex = uint( seed );

					// get camera ray
					Ray ray = getCameraRay();

					// inverse environment rotation
					envRotation3x3 = mat3( environmentRotation );
					invEnvRotation3x3 = inverse( envRotation3x3 );
					lightsDenom =
						( environmentIntensity == 0.0 || envMapInfo.totalSum == 0.0 ) && lights.count != 0u ?
							float( lights.count ) :
							float( lights.count + 1u );

					// final color
					gl_FragColor = vec4( 0, 0, 0, 1 );

					// surface results
					SurfaceHit surfaceHit;
					ScatterRecord scatterRec;

					// path tracing state
					RenderState state = initRenderState();
					state.transmissiveTraversals = transmissiveBounces;
					#if FEATURE_FOG

					state.fogMaterial.fogVolume = bvhIntersectFogVolumeHit(
						ray.origin, - ray.direction,
						materialIndexAttribute, materials,
						state.fogMaterial
					);

					#endif

					for ( int i = 0; i < bounces; i ++ ) {

						sobolBounceIndex ++;

						state.depth ++;
						state.traversals = bounces - i;
						state.firstRay = i == 0 && state.transmissiveTraversals == transmissiveBounces;

						int hitType = traceScene( ray, state.fogMaterial, surfaceHit );

						// check if we intersect any lights and accumulate the light contribution
						// TODO: we can add support for light surface rendering in the else condition if we
						// add the ability to toggle visibility of the the light
						if ( ! state.firstRay && ! state.transmissiveRay ) {

							LightRecord lightRec;
							float lightDist = hitType == NO_HIT ? INFINITY : surfaceHit.dist;
							for ( uint i = 0u; i < lights.count; i ++ ) {

								if (
									intersectLightAtIndex( lights.tex, ray.origin, ray.direction, i, lightRec ) &&
									lightRec.dist < lightDist
								) {

									#if FEATURE_MIS

									// weight the contribution
									// NOTE: Only area lights are supported for forward sampling and can be hit
									float misWeight = misHeuristic( scatterRec.pdf, lightRec.pdf / lightsDenom );
									gl_FragColor.rgb += lightRec.emission * state.throughputColor * misWeight;

									#else

									gl_FragColor.rgb += lightRec.emission * state.throughputColor;

									#endif

								}

							}

						}

						if ( hitType == NO_HIT ) {

							if ( state.firstRay || state.transmissiveRay ) {

								gl_FragColor.rgb += sampleBackground( ray.direction, rand2( 2 ) ) * state.throughputColor;
								gl_FragColor.a = backgroundAlpha;

							} else {

								#if FEATURE_MIS

								// get the PDF of the hit envmap point
								vec3 envColor;
								float envPdf = sampleEquirect( envRotation3x3 * ray.direction, envColor );
								envPdf /= lightsDenom;

								// and weight the contribution
								float misWeight = misHeuristic( scatterRec.pdf, envPdf );
								gl_FragColor.rgb += environmentIntensity * envColor * state.throughputColor * misWeight;

								#else

								gl_FragColor.rgb +=
									environmentIntensity *
									sampleEquirectColor( envMapInfo.map, envRotation3x3 * ray.direction ) *
									state.throughputColor;

								#endif

							}
							break;

						}

						uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
						Material material = readMaterialInfo( materials, materialIndex );

						#if FEATURE_FOG

						if ( hitType == FOG_HIT ) {

							material = state.fogMaterial;
							state.accumulatedRoughness += 0.2;

						} else if ( material.fogVolume ) {

							state.fogMaterial = material;
							state.fogMaterial.fogVolume = surfaceHit.side == 1.0;

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );
							continue;

						}

						#endif

						// early out if this is a matte material
						if ( material.matte && state.firstRay ) {

							gl_FragColor = vec4( 0.0 );
							break;

						}

						// if we've determined that this is a shadow ray and we've hit an item with no shadow casting
						// then skip it
						if ( ! material.castShadow && state.isShadowRay ) {

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						SurfaceRecord surf;
						if (
							getSurfaceRecord(
								material, surfaceHit, attributesArray, state.accumulatedRoughness,
								surf
							) == SKIP_SURFACE
						) {

							// only allow a limited number of transparency discards otherwise we could
							// crash the context with too long a loop.
							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						scatterRec = bsdfSample( - ray.direction, surf );
						state.isShadowRay = scatterRec.specularPdf < rand( 4 );

						bool isBelowSurface = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal ) < 0.0;
						vec3 hitPoint = stepRayOrigin( ray.origin, ray.direction, isBelowSurface ? - surf.faceNormal : surf.faceNormal, surfaceHit.dist );

						// next event estimation
						#if FEATURE_MIS

						gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint );

						#endif

						// accumulate a roughness value to offset diffuse, specular, diffuse rays that have high contribution
						// to a single pixel resulting in fireflies
						// TODO: handle transmissive surfaces
						if ( ! surf.volumeParticle && ! isBelowSurface ) {

							// determine if this is a rough normal or not by checking how far off straight up it is
							vec3 halfVector = normalize( - ray.direction + scatterRec.direction );
							state.accumulatedRoughness += max(
								sin( acosApprox( dot( halfVector, surf.normal ) ) ),
								sin( acosApprox( dot( halfVector, surf.clearcoatNormal ) ) )
							);

							state.transmissiveRay = false;

						}

						// accumulate emissive color
						gl_FragColor.rgb += ( surf.emission * state.throughputColor );

						// skip the sample if our PDF or ray is impossible
						if ( scatterRec.pdf <= 0.0 || ! isDirectionValid( scatterRec.direction, surf.normal, surf.faceNormal ) ) {

							break;

						}

						// if we're bouncing around the inside a transmissive material then decrement
						// perform this separate from a bounce
						bool isTransmissiveRay = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal * surfaceHit.side ) < 0.0;
						if ( ( isTransmissiveRay || isBelowSurface ) && state.transmissiveTraversals > 0 ) {

							state.transmissiveTraversals --;
							i --;

						}

						//

						// handle throughput color transformation
						// attenuate the throughput color by the medium color
						if ( ! surf.frontFace ) {

							state.throughputColor *= transmissionAttenuation( surfaceHit.dist, surf.attenuationColor, surf.attenuationDistance );

						}

						#if FEATURE_RUSSIAN_ROULETTE

						// russian roulette path termination
						// https://www.arnoldrenderer.com/research/physically_based_shader_design_in_arnold.pdf
						uint minBounces = 3u;
						float depthProb = float( state.depth < minBounces );

						float rrProb = luminance( state.throughputColor * scatterRec.color / scatterRec.pdf );
						rrProb /= luminance( state.throughputColor );
						rrProb = sqrt( rrProb );
						rrProb = max( rrProb, depthProb );
						rrProb = min( rrProb, 1.0 );
						if ( rand( 8 ) > rrProb ) {

							break;

						}

						// perform sample clamping here to avoid bright pixels
						state.throughputColor *= min( 1.0 / rrProb, 20.0 );

						#endif

						// adjust the throughput and discard and exit if we find discard the sample if there are any NaNs
						state.throughputColor *= scatterRec.color / scatterRec.pdf;
						if ( any( isnan( state.throughputColor ) ) || any( isinf( state.throughputColor ) ) ) {

							break;

						}

						//

						// prepare for next ray
						ray.direction = scatterRec.direction;
						ray.origin = hitPoint;

					}

					gl_FragColor.a *= opacity;

					#if DEBUG_MODE == 1

					// output the number of rays checked in the path and number of
					// transmissive rays encountered.
					gl_FragColor.rgb = vec3(
						float( state.depth ),
						transmissiveBounces - state.transmissiveTraversals,
						0.0
					);
					gl_FragColor.a = 1.0;

					#endif

				}

			`}),this.setValues(e)}};function*hA(){let{_renderer:n,_fsQuad:e,_blendQuad:t,_primaryTarget:i,_blendTargets:s,_sobolTarget:r,_subframe:o,alpha:a,material:l}=this,c=new mt,u=new mt,f=t.material,[h,d]=s;for(;;){a?(f.opacity=this._opacityFactor/(this.samples+1),l.blending=Vt,l.opacity=1):(l.opacity=this._opacityFactor/(this.samples+1),l.blending=ds);let[g,x,p,m]=o,_=i.width,v=i.height;l.resolution.set(_*p,v*m),l.sobolTexture=r.texture,l.stratifiedTexture.init(20,l.bounces+l.transmissiveBounces+5),l.stratifiedTexture.next(),l.seed++;let y=this.tiles.x||1,w=this.tiles.y||1,S=y*w,T=Math.ceil(_*p),A=Math.ceil(v*m),b=Math.floor(g*_),M=Math.floor(x*v),R=Math.ceil(T/y),C=Math.ceil(A/w);for(let U=0;U<w;U++)for(let O=0;O<y;O++){let Y=n.getRenderTarget(),k=n.autoClear,W=n.getScissorTest();n.getScissor(c),n.getViewport(u);let z=O,X=U;if(!this.stableTiles){let de=this._currentTile%(y*w);z=de%y,X=~~(de/y),this._currentTile=de+1}let ne=w-X-1;i.scissor.set(b+z*R,M+ne*C,Math.min(R,T-z*R),Math.min(C,A-ne*C)),i.viewport.set(b,M,T,A),n.setRenderTarget(i),n.setScissorTest(!0),n.autoClear=!1,e.render(n),n.setViewport(u),n.setScissor(c),n.setScissorTest(W),n.setRenderTarget(Y),n.autoClear=k,a&&(f.target1=h.texture,f.target2=i.texture,n.setRenderTarget(d),t.render(n),n.setRenderTarget(Y)),this.samples+=1/S,O===y-1&&U===w-1&&(this.samples=Math.round(this.samples)),yield}[h,d]=[d,h]}}var zy=new Pe,Jl=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener("recompilation",this._compileFunction),e.addEventListener("recompilation",this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new oe(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new mt(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Sn(new Jh),this._blendQuad=new Sn(new Dh),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new Uh().generate(e),this._primaryTarget=new Jt(1,1,{format:nt,type:wt,magFilter:rt,minFilter:rt}),this._blendTargets=[new Jt(1,1,{format:nt,type:wt,magFilter:rt,minFilter:rt}),new Jt(1,1,{format:nt,type:wt,magFilter:rt,minFilter:rt})],this._compileFunction=()=>{let t=this.compileMaterial(this._fsQuad._mesh);t.then(()=>{this._compilePromise===t&&(this._compilePromise=null)}),this._compilePromise=t},this.material.addEventListener("recompilation",this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let i=0;e.projectionMatrix.elements[15]>0&&(i=1),e.isEquirectCamera&&(i=2),t.setDefine("CAMERA_TYPE",i),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),!(this._primaryTarget.width===e&&this._primaryTarget.height===t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:i}=this,s=e.getRenderTarget(),r=e.getClearAlpha();e.getClearColor(zy),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(i[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(i[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(zy,r),e.setRenderTarget(s),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),!this.isCompiling&&(this._task||(this._task=hA.call(this)),this._task.next())}};var co=new oe,Hy=new oe,Qh=new $u,ef=new Pe,tf=class extends Ct{constructor(e=512,t=512){super(new Float32Array(e*t*4),e,t,nt,wt,Vs,qt,Ln,Ht,Ht),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:i}=this.image;for(let s=0;s<t;s++)for(let r=0;r<i;r++){Hy.set(t,i),co.set(s/t,r/i),co.x-=.5,co.y=1-co.y,Qh.theta=co.x*2*Math.PI,Qh.phi=co.y*Math.PI,Qh.radius=1,this.generationCallback(Qh,co,Hy,ef);let a=4*(r*t+s);e[a+0]=ef.r,e[a+1]=ef.g,e[a+2]=ef.b,e[a+3]=1}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}};var Vy=new I,nf=class extends tf{constructor(e=512){super(e,e),this.topColor=new Pe().set(16777215),this.bottomColor=new Pe().set(0),this.exponent=2,this.generationCallback=(t,i,s,r)=>{Vy.setFromSpherical(t);let o=Vy.y*.5+.5;r.lerpColors(this.bottomColor,this.topColor,o**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}};var sf=class extends Lt{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				uniform float opacity;
				varying vec2 vUv;

				vec4 clampedTexelFatch( sampler2D map, ivec2 px, int lod ) {

					vec4 res = texelFetch( map, ivec2( px.x, px.y ), 0 );

					#if defined( TONE_MAPPING )

					res.xyz = toneMapping( res.xyz );

					#endif

			  		return linearToOutputTexel( res );

				}

				void main() {

					vec2 size = vec2( textureSize( map, 0 ) );
					vec2 pxUv = vUv * size;
					vec2 pxCurr = floor( pxUv );
					vec2 pxFrac = fract( pxUv ) - 0.5;
					vec2 pxOffset;
					pxOffset.x = pxFrac.x > 0.0 ? 1.0 : - 1.0;
					pxOffset.y = pxFrac.y > 0.0 ? 1.0 : - 1.0;

					vec2 pxNext = clamp( pxOffset + pxCurr, vec2( 0.0 ), size - 1.0 );
					vec2 alpha = abs( pxFrac );

					vec4 p1 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxCurr.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxCurr.y ), 0 ),
						alpha.x
					);

					vec4 p2 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxNext.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxNext.y ), 0 ),
						alpha.x
					);

					gl_FragColor = mix( p1, p2, alpha.y );
					gl_FragColor.a *= opacity;
					#include <premultiplied_alpha_fragment>

				}
			`}),this.setValues(e)}};var pm=class extends Lt{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`
				#define ENVMAP_TYPE_CUBE_UV

				uniform samplerCube envMap;
				uniform float flipEnvMap;
				varying vec2 vUv;

				#include <common>
				#include <cube_uv_reflection_fragment>

				${jh}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},Ql=class{constructor(e){this._renderer=e,this._quad=new Sn(new pm)}generate(e,t=null,i=null){if(!e.isCubeTexture)throw new Error("CubeToEquirectMaterial: Source can only be cube textures.");let s=e.images[0],r=this._renderer,o=this._quad;t===null&&(t=4*s.height),i===null&&(i=2*s.height);let a=new Jt(t,i,{type:wt,colorSpace:s.colorSpace}),l=s.height,c=Math.log2(l)-2,u=1/l,f=1/(3*Math.max(Math.pow(2,c),112));o.material.defines.CUBEUV_MAX_MIP=`${c}.0`,o.material.defines.CUBEUV_TEXEL_WIDTH=f,o.material.defines.CUBEUV_TEXEL_HEIGHT=u,o.material.uniforms.envMap.value=e,o.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,o.material.needsUpdate=!0;let h=r.getRenderTarget(),d=r.autoClear;r.autoClear=!0,r.setRenderTarget(a),o.render(r),r.setRenderTarget(h),r.autoClear=d;let g=new Uint16Array(t*i*4),x=new Float32Array(t*i*4);r.readRenderTargetPixels(a,0,0,t,i,x),a.dispose();for(let m=0,_=x.length;m<_;m++)g[m]=yi.toHalfFloat(x[m]);let p=new Ct(g,t,i,nt,$t);return p.minFilter=Rx,p.magFilter=Ht,p.wrapS=qt,p.wrapT=qt,p.mapping=Vs,p.needsUpdate=!0,p}dispose(){this._quad.dispose()}};function fA(n){return n.extensions.get("EXT_float_blend")}var Na=new oe,rf=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine("FEATURE_MIS",e?1:0)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){this._renderer=e,this._generator=new Ih,this._pathTracer=new Jl(e),this._queueReset=!1,this._clock=new la,this._compilePromise=null,this._lowResPathTracer=new Jl(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new Sn(new sf({map:null,transparent:!0,blending:Vt,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new oe(1024,1024),this.rasterizeSceneCallback=(t,i)=>{this._renderer.render(t,i)},this.renderToCanvasCallback=(t,i,s)=>{let r=i.autoClear;i.autoClear=!1,s.render(i),i.autoClear=r},this.setScene(new Gs,new Rn)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,i={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let s=this._generator;if(s.setObjects(e),this._buildAsync)return s.generateAsync(i.onProgress).then(r=>this._updateFromResults(e,t,r));{let r=s.generate();return this._updateFromResults(e,t,r)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,i=this._materials,s=this.textureSize,r=ly(i);e.textures.setTextures(t,r,s.x,s.y),e.materials.updateFrom(i,r),this.reset()}updateLights(){let e=this.scene,t=this._renderer,i=this._pathTracer.material,s=cy(e),r=ay(s);i.lights.updateFrom(s,r),i.iesProfiles.setTextures(t,r),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&(this._internalBackground.dispose(),this._internalBackground=null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new nf(16);let i=this._colorBackground;i.topColor.equals(e.background)||(i.topColor.set(e.background),i.bottomColor.set(e.background),i.update()),t.backgroundMap=i,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let i=new Ql(this._renderer).generate(e.background);this._internalBackground=i,t.backgroundMap=i,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environmentIntensity??1,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment)if(e.environment!==null)if(e.environment.isCubeTexture){let i=new Ql(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(i)}else t.envMapInfo.updateFrom(e.environment);else t.environmentIntensity=0;this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,i){let{materials:s,geometry:r,bvh:o,bvhChanged:a}=i;this._materials=s;let c=this._pathTracer.material;return a&&(c.bvh.updateFrom(o),c.attributesArray.updateFrom(r.attributes.normal,r.attributes.tangent,r.attributes.uv,r.attributes.color),c.materialIndexAttribute.updateFrom(r.attributes.materialIndex)),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),i}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,i=this._renderer,s=this._clock,r=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,r.material.opacity=0,s.start());let o=s.getDelta()*1e3,a=s.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=a&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!fA(i),e.alpha=t.alpha,this.renderToCanvas){let l=this._renderer,c=this.minSamples;if(a>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration!==0?r.material.opacity=Math.min(r.material.opacity+o/this.fadeDuration,1):r.material.opacity=1),!this.enablePathTracing||this.samples<c||r.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let u=r.material.opacity;r.material.opacity=1-r.material.opacity,r.material.map=e.target.texture,r.render(l),r.material.opacity=u}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&r.material.opacity>0&&(r.material.opacity<1&&(r.material.blending=this.dynamicLowRes?Zo:ds),r.material.map=t.target.texture,this.renderToCanvasCallback(t.target,l,r),r.material.blending=Vt)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._renderQuad.dispose(),this._renderQuad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(Na);let e=Math.floor(this.renderScale*Na.x),t=Math.floor(this.renderScale*Na.y);if(this._pathTracer.getSize(Na),Na.x!==e||Na.y!==t){let i=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*i),Math.floor(t*i))}}}};var of=class extends ws{constructor(e){super({blending:Vt,transparent:!1,depthWrite:!1,depthTest:!1,defines:{USE_SLIDER:0},uniforms:{sigma:{value:5},threshold:{value:.03},kSigma:{value:1},map:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}

			`,fragmentShader:`

				//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
				//  Copyright (c) 2018-2019 Michele Morrone
				//  All rights reserved.
				//
				//  https://michelemorrone.eu - https://BrutPitt.com
				//
				//  me@michelemorrone.eu - brutpitt@gmail.com
				//  twitter: @BrutPitt - github: BrutPitt
				//
				//  https://github.com/BrutPitt/glslSmartDeNoise/
				//
				//  This software is distributed under the terms of the BSD 2-Clause license
				//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

				uniform sampler2D map;

				uniform float sigma;
				uniform float threshold;
				uniform float kSigma;
				uniform float opacity;

				varying vec2 vUv;

				#define INV_SQRT_OF_2PI 0.39894228040143267793994605993439
				#define INV_PI 0.31830988618379067153776752674503

				// Parameters:
				//	 sampler2D tex	 - sampler image / texture
				//	 vec2 uv		   - actual fragment coord
				//	 float sigma  >  0 - sigma Standard Deviation
				//	 float kSigma >= 0 - sigma coefficient
				//		 kSigma * sigma  -->  radius of the circular kernel
				//	 float threshold   - edge sharpening threshold
				vec4 smartDeNoise( sampler2D tex, vec2 uv, float sigma, float kSigma, float threshold ) {

					float radius = round( kSigma * sigma );
					float radQ = radius * radius;

					float invSigmaQx2 = 0.5 / ( sigma * sigma );
					float invSigmaQx2PI = INV_PI * invSigmaQx2;

					float invThresholdSqx2 = 0.5 / ( threshold * threshold );
					float invThresholdSqrt2PI = INV_SQRT_OF_2PI / threshold;

					vec4 centrPx = texture2D( tex, uv );
					centrPx.rgb *= centrPx.a;

					float zBuff = 0.0;
					vec4 aBuff = vec4( 0.0 );
					vec2 size = vec2( textureSize( tex, 0 ) );

					vec2 d;
					for ( d.x = - radius; d.x <= radius; d.x ++ ) {

						float pt = sqrt( radQ - d.x * d.x );

						for ( d.y = - pt; d.y <= pt; d.y ++ ) {

							float blurFactor = exp( - dot( d, d ) * invSigmaQx2 ) * invSigmaQx2PI;

							vec4 walkPx = texture2D( tex, uv + d / size );
							walkPx.rgb *= walkPx.a;

							vec4 dC = walkPx - centrPx;
							float deltaFactor = exp( - dot( dC.rgba, dC.rgba ) * invThresholdSqx2 ) * invThresholdSqrt2PI * blurFactor;

							zBuff += deltaFactor;
							aBuff += deltaFactor * walkPx;

						}

					}

					return aBuff / zBuff;

				}

				void main() {

					gl_FragColor = smartDeNoise( map, vec2( vUv.x, vUv.y ), sigma, kSigma, threshold );
					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <premultiplied_alpha_fragment>

					gl_FragColor.a *= opacity;

				}

			`}),this.setValues(e)}};var Gy=new Pe(1,1,1),Tn=null,mm=null,af=null,lf=null,dA=()=>new Lt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D map; varying vec2 vUv; float l(vec3 c){ return dot(c, vec3(0.21, 0.72, 0.07)); }
    void main(){ ivec2 p = ivec2(gl_FragCoord.xy), s = textureSize(map, 0) - 1; vec4 c = texelFetch(map, p, 0); float a = 0.0, b = 0.0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { if (x == 0 && y == 0) continue; float v = l(texelFetch(map, clamp(p + ivec2(x, y), ivec2(0), s), 0).rgb); if (v > a) { b = a; a = v; } else if (v > b) b = v; }
      float m = l(c.rgb); if (m > b && m > 0.0) c.rgb *= b / m; gl_FragColor = vec4(c.rgb, 1.0); }`});function gm(n){let i=new Float32Array(2097152),s=new I,r=n.sunDir.clone().normalize(),o=new Pe,a=.0095,l=0,c=[];for(let f=0;f<512;f++){let h=((f+.5)/512-.5)*Math.PI,d=Math.sin(h),g=Math.cos(h);for(let x=0;x<1024;x++){let p=((x+.5)/1024-.5)*Math.PI*2;s.set(Math.cos(p)*g,d,Math.sin(p)*g),d>=0?o.copy(n.hor).lerp(n.top,Math.pow(d,.55)):o.copy(n.ground);let m=Math.max(0,s.dot(r)),_=d>=0?n.glow*(Math.pow(m,60)*1.6+Math.pow(m,6)*.35):0,v=(f*1024+x)*4;if(i[v]=o.r*n.sky+_,i[v+1]=o.g*n.sky+_*.9,i[v+2]=o.b*n.sky+_*.72,i[v+3]=1,n.sun>0&&Math.acos(Math.min(1,m))<a){let y=Math.PI*2/1024*(Math.PI/512)*g;c.push(v),l+=y}}}if(n.sun>0&&c.length)for(let f of c){let h=Math.min(6e4,n.sun/l);i[f]+=h*n.sunCol.r,i[f+1]+=h*n.sunCol.g,i[f+2]+=h*n.sunCol.b}let u=new Ct(i,1024,512,nt,wt);return u.mapping=Vs,u.minFilter=u.magFilter=Ht,u.wrapS=qt,u.needsUpdate=!0,u}function pA(n,e,t,i){let s=n.geometry.index?n.geometry.toNonIndexed():n.geometry,r=s.attributes.position,o=s.attributes.uv,a=n.matrixWorld,l=new I,c=new I,u=new I,f=[],h=[],d=[],g=[],x=new Pe,p=(v,y,w)=>{let S=[],T=[];for(let A=0;A<v.length;A++){let b=v[A],M=v[(A+1)%v.length],R=b[y]-w,C=M[y]-w;if(R<=0&&S.push(b),R>=0&&T.push(b),R<0&&C>0||R>0&&C<0){let U=R/(R-C),O=b.map((Y,k)=>Y+(M[k]-Y)*U);S.push(O),T.push(O)}}return[S,T].filter(A=>A.length>2)},m=new I;for(let v=0;v<r.count;v+=3){let y=[[0,1,2].map(A=>(m.fromBufferAttribute(r,v+A).applyMatrix4(a),[m.x,m.y,m.z,o?o.getX(v+A):0,o?o.getY(v+A):0]))],[w,S,T]=y[0];if(l.set(S[0]-w[0],S[1]-w[1],S[2]-w[2]),c.set(T[0]-w[0],T[1]-w[1],T[2]-w[2]),u.crossVectors(l,c).normalize(),!(!isFinite(u.x)||u.lengthSq()<.5)){for(let A of t)y=y.flatMap(b=>p(b,0,A));for(let A of i)y=y.flatMap(b=>p(b,2,A));for(let A of y){let b=0,M=0;for(let R of A)b+=R[0]/A.length,M+=R[2]/A.length;e(b,M,u,x)||x.setRGB(1,1,1);for(let R=1;R<A.length-1;R++)for(let C of[A[0],A[R],A[R+1]])f.push(C[0],C[1],C[2]),h.push(u.x,u.y,u.z),d.push(C[3],C[4]),g.push(x.r,x.g,x.b)}}}let _=new St;return _.setAttribute("position",new xt(f,3)),_.setAttribute("normal",new xt(h,3)),_.setAttribute("uv",new xt(d,2)),_.setAttribute("color",new xt(g,3)),_}function mA(n){let e=new Gs,t=new Map,i=new Ue,s=0,r=(u,f,h)=>{let d=u.uuid+(f?"p":"")+(h?"o":"");if(t.has(d))return t.get(d);let g=null;return u===n.glass||u.transparent&&u.opacity<.5||u.isShaderMaterial||u.isSpriteMaterial||u.colorWrite===!1?g=null:u.isMeshBasicMaterial?g=u.transparent?null:new it({color:0,emissive:u.color.clone(),emissiveIntensity:u.userData.lit?5:.25,roughness:1}):(g=new Hu({color:f?16777215:u.color.clone(),roughness:Math.max(.04,u.roughness),metalness:u.metalness,map:u.map,normalMap:u.normalMap,vertexColors:!!f}),u.normalMap&&g.normalScale.copy(u.normalScale),u.userData.keepEmissive&&(g.metalness=0,g.roughness=.06,g.color.set(1317408)),u.userData.kind==="cloth"&&(g.sheen=.35,g.sheenRoughness=.6,g.sheenColor=new Pe().copy(u.color).lerp(Gy,.4))),g&&h&&n.inside&&!u.isMeshBasicMaterial&&(g.emissive.copy(u.color),g.emissiveIntensity=n.sky.sky*.38),g&&(g.side=yt),t.set(d,g),g},o=u=>{for(;u;){if(u===n.outside)return!0;u=u.parent}return!1},a=(u,f)=>n.room&&n.room.some(([h,d,g,x])=>u>h&&u<g&&f>d-.1&&f<x+.5),l=(u,f,h,d,g,x)=>{let p=a(g[0],g[2])?5:1;for(let m=0;m<p;m++){let _=new qu(u,f/p,h,d);_.position.set(...g),_.lookAt(...x),e.add(_)}},c=u=>{if(u.visible){if(u.isMesh&&!Array.isArray(u.material)&&u.layers.test(n.camera.layers)){let f=n.paint&&n.paint(u),h=r(u.material,f,o(u));if(h){let d=(g,x)=>{let p=new _e(g,h);p.matrixAutoUpdate=!1,p.matrix.copy(x),e.add(p),s+=(g.index?g.index.count:g.attributes.position.count)/3};if(f)d(pA(u,f,n.xs,n.zs),i.identity());else if(u.isInstancedMesh){let g=new Ue,x=new Ue;for(let p=0;p<u.count;p++)u.getMatrixAt(p,g),d(u.geometry,x.multiplyMatrices(u.matrixWorld,g))}else d(u.geometry,u.matrixWorld)}}for(let f of u.children)c(f)}};n.scene.updateMatrixWorld(!0),c(n.scene);for(let u of n.lamps){let[f,h,d]=u.p,g=u.size>.3;l(u.col?new Pe(u.col):n.lampColor,17*u.k*(.34/u.size)**2*(g?1:.6),u.size,u.size,[f,h-(g?0:.06),d],[f,h-1,d])}if(e.background=gm(Object.assign({},n.sky,{sun:0})),n.inside){let u=n.sky.hor.clone().lerp(n.sky.top,.2).lerp(Gy,.72);if(u.b*=.96,n.sky.sky>.1)for(let[f,h,d]of n.windows){let g=(f+h)/2,x=(n.winY[0]+n.winY[1])/2;l(u,n.sky.sky*1.15,h-f,n.winY[1]-n.winY[0],[g,x,d],[g,x,d-1])}e.environment=gm(Object.assign({},n.sky,{sky:0,glow:0}))}else e.environment=gm(Object.assign({},n.sky,{sun:0}));return e.userData.tris=s,e}async function Wy(n,e){if(!Tn){Tn=new rf(n),Tn.renderToCanvas=!1,Tn.rasterizeScene=!1,Tn.renderDelay=0,Tn.minSamples=1,Tn.dynamicLowRes=!1;{let c=Tn._pathTracer.material,u="// accumulate a roughness value to offset diffuse",f=c.fragmentShader;c.fragmentShader=f.replace("for ( int i = 0; i < bounces; i ++ ) {",`vec3 kvBefore = vec3( 0.0 );
for ( int i = 0; i < bounces; i ++ ) {
if ( i > 0 ) { vec3 kvAdd = gl_FragColor.rgb - kvBefore; float kvM = max( kvAdd.r, max( kvAdd.g, kvAdd.b ) ); if ( i > 1 && kvM > uKvCap ) gl_FragColor.rgb = kvBefore + kvAdd * uKvCap / kvM; } kvBefore = gl_FragColor.rgb;`).replace(/void main\(\)/,`uniform float uKvCap;
void main()`),c.uniforms.uKvCap={value:.14},c.fragmentShader===f&&console.warn("photo: cap not applied")}Tn.filterGlossyFactor=.5,mm=new Sn(new of({}))}Tn.bounces=e.bounces,Tn.tiles.set(e.tiles,e.tiles),Tn.textureSize.set(e.tex,e.tex);let t=mA(e),i=e.camera.clone();i.layers.enableAll(),i.updateMatrixWorld(),Tn.setScene(t,i);let s=1,r=0,o=!0,a=new oe,l=()=>{let c=Tn.target,u=c.width,f=c.height,h=24,d=new Float32Array(u*4),g=0,x=0;for(let p=0;p<h;p++){n.readRenderTargetPixels(c,0,Math.floor((p+.5)/h*f),u,1,d);for(let m=0;m<u;m+=5){let _=d[m*4]*.21+d[m*4+1]*.72+d[m*4+2]*.07;_>0&&isFinite(_)&&(g+=Math.log(Math.min(_,50)+1e-4),x++)}}x&&(s=Math.min(60,e.key/Math.exp(g/x)))};return{tris:t.userData.tris,get samples(){return Math.floor(Tn.samples)},get compiling(){return Tn.isCompiling},get exposure(){return s},step(){o&&Tn.renderSample()},show(c){let u=Tn.samples;if(u<1)return!1;(r<1&&u>=1||r<6&&u>=6||r<40&&u>=40)&&(l(),r=u);let f=mm.material,h=n.toneMapping,d=n.toneMappingExposure,g=f.uniforms||f;af||(af=new Sn(dA()),lf=new Jt(4,4,{type:$t,depthBuffer:!1})),lf.setSize(Tn.target.width,Tn.target.height),af.material.uniforms.map.value=Tn.target.texture,n.setRenderTarget(lf),af.render(n),g.map.value=lf.texture;let x=Math.min(1,u/c);return g.sigma.value=5-3*x,g.threshold.value=(.22-.13*x)/s,g.kSigma.value=1,n.toneMapping=Nl,n.toneMappingExposure=s,n.setRenderTarget(null),mm.render(n),n.toneMapping=h,n.toneMappingExposure=d,!0},raw(){let c=Tn.target,u=new Float32Array(c.width*c.height*4);return n.readRenderTargetPixels(c,0,0,c.width,c.height,u),u},stop(){o=!1,t.environment.dispose(),t.background.dispose(),t.traverse(c=>{c.material&&c.material.dispose(),c.geometry&&c.geometry.attributes.color&&c.geometry.dispose()})}}}var xm=[["\u041A\u0443\u0445\u043D\u044F",[{x:.32,z:0,f:"S",h:1.05,n:2,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0432 \u043A\u0443\u0442\u0456",t:"\u043A\u0430\u0432\u043E\u043C\u0430\u0448\u0438\u043D\u0430, \u0442\u043E\u0441\u0442\u0435\u0440"},{x:3.86,z:0,f:"S",h:1.05,n:2,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u043A\u0440\u0430\u0439 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0456",t:"\u0447\u0430\u0439\u043D\u0438\u043A, \u0431\u043B\u0435\u043D\u0434\u0435\u0440; \u043E\u0434\u043D\u0430 \u0437 USB-C"},{x:1.6,z:0,f:"S",h:.45,n:2,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u043F\u0456\u0434 \u043C\u0438\u0439\u043A\u043E\u044E",t:"\u043F\u043E\u0441\u0443\u0434\u043E\u043C\u0438\u0439\u043A\u0430 (\u043E\u043A\u0440\u0435\u043C\u0430 \u043B\u0456\u043D\u0456\u044F), \u043F\u043E\u0434\u0440\u0456\u0431\u043D\u044E\u0432\u0430\u0447 \u0430\u0431\u043E \u0444\u0456\u043B\u044C\u0442\u0440"},{x:2.8,z:0,f:"S",h:.45,n:1,name:"\u0412\u0438\u0432\u0456\u0434 \u0432\u0430\u0440\u0438\u043B\u044C\u043D\u043E\u0457 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u0456",t:"\u043E\u043A\u0440\u0435\u043C\u0430 \u043B\u0456\u043D\u0456\u044F, \u043F\u0435\u0440\u0435\u0440\u0456\u0437 \u0456 \u0430\u0432\u0442\u043E\u043C\u0430\u0442 \u0437\u0430 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u043E\u043C \u043F\u043B\u0438\u0442\u0438"},{x:0,z:.9,f:"E",h:2.4,n:1,name:"\u0425\u043E\u043B\u043E\u0434\u0438\u043B\u044C\u043D\u0438\u043A",t:"\u043D\u0430\u0434 \u0445\u043E\u043B\u043E\u0434\u0438\u043B\u044C\u043D\u0438\u043A\u043E\u043C, \u043E\u043A\u0440\u0435\u043C\u0430 \u043B\u0456\u043D\u0456\u044F"},{x:0,z:1.5,f:"E",h:2.4,n:2,name:"\u0414\u0443\u0445\u043E\u0432\u043A\u0430 \u0439 \u043C\u0456\u043A\u0440\u043E\u0445\u0432\u0438\u043B\u044C\u043E\u0432\u043A\u0430",t:"\u043D\u0430\u0434 \u043F\u0435\u043D\u0430\u043B\u043E\u043C, \u0434\u0443\u0445\u043E\u0432\u043A\u0430 \u043E\u043A\u0440\u0435\u043C\u043E\u044E \u043B\u0456\u043D\u0456\u0454\u044E"},{x:1,z:0,f:"S",h:1.42,n:0,k:"led",name:"\u0412\u0438\u0432\u0456\u0434 \u043F\u0456\u0434\u0441\u0432\u0456\u0442\u043A\u0438 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0456",t:"\u0431\u043B\u043E\u043A \u0436\u0438\u0432\u043B\u0435\u043D\u043D\u044F LED \u043F\u0456\u0434 \u0448\u0430\u0444\u043A\u0430\u043C\u0438"}]],["\u0412\u0456\u0442\u0430\u043B\u044C\u043D\u044F",[{x:0,z:2.9,f:"E",h:.95,n:2,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0431\u0456\u043B\u044F \u0441\u0442\u043E\u043B\u0443",t:"\u043D\u043E\u0443\u0442\u0431\u0443\u043A, \u0433\u0440\u0438\u043B\u044C \u0447\u0438 \u0444\u043E\u043D\u0434\u044E"},{x:0,z:4.22,f:"E",h:.6,n:2,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 + USB \u0431\u0456\u043B\u044F \u0434\u0438\u0432\u0430\u043D\u0430",t:"\u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0438, \u0442\u043E\u0440\u0448\u0435\u0440"},{x:0,z:6.78,f:"E",h:.6,n:2,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 + USB \u0437 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0431\u043E\u043A\u0443",t:"\u0442\u043E\u0440\u0448\u0435\u0440, \u0437\u0432\u043E\u043B\u043E\u0436\u0443\u0432\u0430\u0447"},{x:4.05,z:5.5,f:"W",h:1.25,n:4,net:1,name:"3 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 + \u0456\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0437\u0430 \u0422\u0412",t:"\u0441\u0445\u043E\u0432\u0430\u043D\u0456 \u0437\u0430 \u0435\u043A\u0440\u0430\u043D\u043E\u043C"},{x:4.05,z:4.75,f:"W",h:.35,n:3,net:1,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 + \u0456\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0443 \u0442\u0443\u043C\u0431\u0456",t:"\u043F\u0440\u0438\u0441\u0442\u0430\u0432\u043A\u0430, \u0440\u043E\u0443\u0442\u0435\u0440, \u0441\u0430\u0443\u043D\u0434\u0431\u0430\u0440"},{x:4.05,z:6.75,f:"W",h:.3,n:2,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0431\u0456\u043B\u044F \u0432\u0456\u043A\u043D\u0430",t:"\u0432\u0437\u0438\u043C\u043A\u0443 \u0433\u0456\u0440\u043B\u044F\u043D\u0434\u0430 \u043D\u0430 \u044F\u043B\u0438\u043D\u0446\u0456, \u0432\u043B\u0456\u0442\u043A\u0443 \u0432\u0435\u043D\u0442\u0438\u043B\u044F\u0442\u043E\u0440"},{x:3.3,z:7.7,f:"N",h:2.5,n:1,name:"\u0415\u043B\u0435\u043A\u0442\u0440\u043E\u043A\u0430\u0440\u043D\u0438\u0437",t:"\u0437\u0430 \u0448\u0442\u043E\u0440\u043E\u044E \u043F\u0456\u0434 \u0441\u0442\u0435\u043B\u0435\u044E"}]],["\u041A\u0456\u043C\u043D\u0430\u0442\u0430, \u0434\u0432\u0430 \u0440\u043E\u0431\u043E\u0447\u0438\u0445 \u043C\u0456\u0441\u0446\u044F",[{x:7.17,z:4.94,f:"W",h:.92,n:4,name:"4 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u043D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C 1",t:"\u043D\u043E\u0443\u0442\u0431\u0443\u043A, \u0437\u0430\u0440\u044F\u0434\u043A\u0438, \u043B\u0430\u043C\u043F\u0430; \u043E\u0434\u043D\u0430 \u0437 USB-C"},{x:7.17,z:4.3,f:"W",h:.36,n:3,net:1,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 + \u0456\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u043F\u0456\u0434 \u0441\u0442\u043E\u043B\u043E\u043C 1",t:"\u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440, \u043C\u043E\u043D\u0456\u0442\u043E\u0440"},{x:7.17,z:6.34,f:"W",h:.92,n:4,name:"4 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u043D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C 2",t:"\u043D\u043E\u0443\u0442\u0431\u0443\u043A, \u0437\u0430\u0440\u044F\u0434\u043A\u0438, \u043B\u0430\u043C\u043F\u0430; \u043E\u0434\u043D\u0430 \u0437 USB-C"},{x:7.17,z:5.7,f:"W",h:.35,n:3,net:1,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 + \u0456\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u043F\u0456\u0434 \u0441\u0442\u043E\u043B\u043E\u043C 2",t:"\u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440, \u043C\u043E\u043D\u0456\u0442\u043E\u0440"},{x:4.17,z:4.1,f:"E",h:.6,n:2,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 + USB \u0431\u0456\u043B\u044F \u0434\u0438\u0432\u0430\u043D\u0430",t:"\u0437\u0430\u0440\u044F\u0434\u043A\u0430, \u043B\u0430\u043C\u043F\u0430"},{x:7,z:7.7,f:"N",h:2.5,n:1,name:"\u0415\u043B\u0435\u043A\u0442\u0440\u043E\u043A\u0430\u0440\u043D\u0438\u0437",t:"\u0437\u0430 \u0448\u0442\u043E\u0440\u043E\u044E \u043F\u0456\u0434 \u0441\u0442\u0435\u043B\u0435\u044E"}]],["\u0421\u043F\u0430\u043B\u044C\u043D\u044F",[{x:10.29,z:4.57,f:"W",h:.68,n:3,sw:1,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 + \u0432\u0438\u043C\u0438\u043A\u0430\u0447 \u0431\u0456\u043B\u044F \u043B\u0456\u0436\u043A\u0430",t:"\u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u043B\u0430\u043C\u043F\u0430; \u043F\u0440\u043E\u0445\u0456\u0434\u043D\u0438\u0439 \u0432\u0438\u043C\u0438\u043A\u0430\u0447 \u0441\u0432\u0456\u0442\u043B\u0430"},{x:10.29,z:6.79,f:"W",h:.68,n:3,sw:1,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 + \u0432\u0438\u043C\u0438\u043A\u0430\u0447 \u0437 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0431\u043E\u043A\u0443",t:"\u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u043B\u0430\u043C\u043F\u0430; \u043F\u0440\u043E\u0445\u0456\u0434\u043D\u0438\u0439 \u0432\u0438\u043C\u0438\u043A\u0430\u0447 \u0441\u0432\u0456\u0442\u043B\u0430"},{x:7.29,z:6.6,f:"E",h:.3,n:2,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0431\u0456\u043B\u044F \u0431\u0430\u043B\u043A\u043E\u043D\u0430",t:"\u043E\u0431\u0456\u0433\u0440\u0456\u0432\u0430\u0447, \u043F\u0438\u043B\u043E\u0441\u043E\u0441"},{x:10.05,z:7.7,f:"N",h:2.5,n:1,name:"\u0415\u043B\u0435\u043A\u0442\u0440\u043E\u043A\u0430\u0440\u043D\u0438\u0437",t:"\u0437\u0430 \u0448\u0442\u043E\u0440\u043E\u044E \u043F\u0456\u0434 \u0441\u0442\u0435\u043B\u0435\u044E"}]],["\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439 \u0456 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430",[{x:7,z:2.83,f:"N",h:.3,n:2,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438",t:"\u0440\u043E\u0431\u043E\u0442-\u043F\u0438\u043B\u043E\u0441\u043E\u0441, \u043F\u0438\u043B\u043E\u0441\u043E\u0441"},{x:7.86,z:0,f:"S",h:.3,n:2,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0431\u0456\u043B\u044F \u0449\u0438\u0442\u043A\u0430",t:"\u0440\u043E\u0443\u0442\u0435\u0440 \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430, \u0441\u0443\u0448\u0430\u0440\u043A\u0430 \u0434\u043B\u044F \u0432\u0437\u0443\u0442\u0442\u044F"},{x:4.17,z:1.45,f:"E",h:1.1,n:2,only:"closet",name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0432 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0456\u0439",t:"\u0432\u0456\u0434\u043F\u0430\u0440\u044E\u0432\u0430\u0447, \u0437\u0430\u0440\u044F\u0434\u043A\u0430 \u043F\u0438\u043B\u043E\u0441\u043E\u0441\u0430"}]],["\u0412\u0430\u043D\u043D\u0430 \u0439 \u0442\u0443\u0430\u043B\u0435\u0442",[{x:8.76,z:1.12,f:"S",h:.95,n:1,ip:1,name:"\u041F\u0440\u0430\u043B\u044C\u043D\u0430 \u043C\u0430\u0448\u0438\u043D\u0430, IP44",t:"\u043E\u043A\u0440\u0435\u043C\u0430 \u043B\u0456\u043D\u0456\u044F \u0437 \u041F\u0417\u0412"},{x:8.76,z:2.83,f:"N",h:1.15,n:2,ip:1,name:"2 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0431\u0456\u043B\u044F \u0434\u0437\u0435\u0440\u043A\u0430\u043B\u0430, IP44",t:"\u0444\u0435\u043D, \u0449\u0456\u0442\u043A\u0430; \u0434\u0430\u043B\u0456 60 \u0441\u043C \u0432\u0456\u0434 \u0432\u0430\u043D\u043D\u0438"},{x:8.59,z:1.55,f:"E",h:.6,n:1,ip:1,name:"\u0420\u0443\u0448\u043D\u0438\u043A\u043E\u0441\u0443\u0448\u043A\u0430, IP44",t:"\u0435\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u043D\u0430, \u0437 \u041F\u0417\u0412"},{x:10.29,z:.86,f:"W",h:.4,n:1,ip:1,name:"\u0411\u0456\u0434\u0435-\u043A\u0440\u0438\u0448\u043A\u0430, IP44",t:"\u043D\u0430 \u043C\u0430\u0439\u0431\u0443\u0442\u043D\u0454"}]],["\u0411\u0430\u043B\u043A\u043E\u043D",[{x:9.78,z:8,f:"S",h:.5,n:1,ip:1,name:"\u0412\u0443\u043B\u0438\u0447\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430, IP54",t:"\u0433\u0456\u0440\u043B\u044F\u043D\u0434\u0430, \u043F\u0438\u043B\u043E\u0441\u043E\u0441"}]]],gA={S:0,N:Math.PI,E:Math.PI/2,W:-Math.PI/2},ec=(n,e,t=0)=>new it({color:n,roughness:e,metalness:t}),wi={plate:ec(16250869,.32),inset:ec(15000801,.4),hole:ec(2500651,.7),pin:ec(12172996,.3,.8),lid:ec(13883096,.45)};function vm(n,e,t,i,s,r){let o=new gt,a=.071,l=r.length;o.position.set(e,t,i),o.rotation.y=gA[s],n.add(o);let c=(u,f,h,d,g,x=0)=>{let p=new _e(u,f);p.position.set(h,d,g),p.rotation.x=x,p.castShadow=!1,p.receiveShadow=!0,o.add(p)};if(r==="i"){c(Ft(.13,.2,.022,.006),wi.plate,0,0,.011),c(Ft(.1,.075,.004,.001),wi.hole,0,.04,.0235);return}c(Ft(a*l+.012,.083,.009,.0035),wi.plate,0,0,.0045),[...r].forEach((u,f)=>{let h=(f-(l-1)/2)*a;if(u==="s"){c(Ft(.056,.056,.004,.0015),wi.plate,h,0,.0105),c(new _t(.0195,.0195,.0015,32),wi.inset,h,0,.0128,Math.PI/2),c(new Li(.0197,.0011,8,36),wi.lid,h,0,.0133);for(let d of[-1,1])c(new _t(.0026,.0026,.001,12),wi.hole,h+d*.0095,0,.0139,Math.PI/2),c(Ft(.005,.003,.003,8e-4),wi.pin,h,d*.0178,.0142)}if(u==="r"&&c(Ft(.056,.062,.009,.003),wi.plate,h,0,.0115,.07),u==="n"){c(Ft(.056,.056,.004,.0015),wi.plate,h,0,.0105);for(let d of[-1,1])c(Ft(.013,.012,.002,5e-4),wi.hole,h+d*.012,-.004,.0126)}u==="x"&&(c(Ft(.064,.07,.022,.005),wi.lid,h,0,.018),c(Ft(.03,.004,.004,.001),wi.inset,h,-.022,.03)),u==="b"&&c(Ft(.05,.05,.002,8e-4),wi.inset,h,0,.0095)})}var Xy=n=>n.n===0?"b":(n.ip?"x":"s").repeat(n.n-(n.net?1:0)-(n.sw?1:0))+(n.net?"n":"")+(n.sw?"r":"");var Ua={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var cf=class extends Fi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rs.clone(e.uniforms),this.material=new Lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Sn(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var tc=class extends Fi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},uf=class extends Fi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var hf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new oe);this._width=i.width,this._height=i.height,t=new Jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$t}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cf(Ua),this.copyPass.material.blending=Vt,this.clock=new la}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}tc!==void 0&&(o instanceof tc?i=!0:o instanceof uf&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ff=class extends Fi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var nc={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new oe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ue},cameraProjectionMatrixInverse:{value:new Ue},cameraWorldMatrix:{value:new Ue},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ic={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},df={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function qy(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=xA(e),i=t.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=t[o],l=2*Math.PI*a/i,c=new I(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Ct(s,e,e);return r.wrapS=qt,r.wrapT=qt,r.needsUpdate=!0,r}function xA(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=o++;r++,s--}return i}var sc={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:ym(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new oe},cameraProjectionMatrixInverse:{value:new Ue},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function ym(n,e,t){let i=vA(n,e,t),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function vA(n,e,t){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*e*s/n,o=Math.pow(s/(n-1),t);i.push(new I(Math.cos(r),Math.sin(r),o))}return i}var pf=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,i){return e[0]*t+e[1]*i}dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}noise(e,t){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),u=(3-Math.sqrt(3))/6,f=(l+c)*u,h=l-f,d=c-f,g=e-h,x=t-d,p,m;g>x?(p=1,m=0):(p=0,m=1);let _=g-p+u,v=x-m+u,y=g-1+2*u,w=x-1+2*u,S=l&255,T=c&255,A=this.perm[S+this.perm[T]]%12,b=this.perm[S+p+this.perm[T+m]]%12,M=this.perm[S+1+this.perm[T+1]]%12,R=.5-g*g-x*x;R<0?i=0:(R*=R,i=R*R*this.dot(this.grad3[A],g,x));let C=.5-_*_-v*v;C<0?s=0:(C*=C,s=C*C*this.dot(this.grad3[b],_,v));let U=.5-y*y-w*w;return U<0?r=0:(U*=U,r=U*U*this.dot(this.grad3[M],y,w)),70*(i+s+r)}noise3d(e,t,i){let s,r,o,a,c=(e+t+i)*.3333333333333333,u=Math.floor(e+c),f=Math.floor(t+c),h=Math.floor(i+c),d=1/6,g=(u+f+h)*d,x=u-g,p=f-g,m=h-g,_=e-x,v=t-p,y=i-m,w,S,T,A,b,M;_>=v?v>=y?(w=1,S=0,T=0,A=1,b=1,M=0):_>=y?(w=1,S=0,T=0,A=1,b=0,M=1):(w=0,S=0,T=1,A=1,b=0,M=1):v<y?(w=0,S=0,T=1,A=0,b=1,M=1):_<y?(w=0,S=1,T=0,A=0,b=1,M=1):(w=0,S=1,T=0,A=1,b=1,M=0);let R=_-w+d,C=v-S+d,U=y-T+d,O=_-A+2*d,Y=v-b+2*d,k=y-M+2*d,W=_-1+3*d,z=v-1+3*d,X=y-1+3*d,ne=u&255,de=f&255,Ie=h&255,We=this.perm[ne+this.perm[de+this.perm[Ie]]]%12,te=this.perm[ne+w+this.perm[de+S+this.perm[Ie+T]]]%12,fe=this.perm[ne+A+this.perm[de+b+this.perm[Ie+M]]]%12,Me=this.perm[ne+1+this.perm[de+1+this.perm[Ie+1]]]%12,ue=.6-_*_-v*v-y*y;ue<0?s=0:(ue*=ue,s=ue*ue*this.dot3(this.grad3[We],_,v,y));let Ne=.6-R*R-C*C-U*U;Ne<0?r=0:(Ne*=Ne,r=Ne*Ne*this.dot3(this.grad3[te],R,C,U));let Se=.6-O*O-Y*Y-k*k;Se<0?o=0:(Se*=Se,o=Se*Se*this.dot3(this.grad3[fe],O,Y,k));let ze=.6-W*W-z*z-X*X;return ze<0?a=0:(ze*=ze,a=ze*ze*this.dot3(this.grad3[Me],W,z,X)),32*(s+r+o+a)}noise4d(e,t,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,f,h,d,g,x=(e+t+i+s)*l,p=Math.floor(e+x),m=Math.floor(t+x),_=Math.floor(i+x),v=Math.floor(s+x),y=(p+m+_+v)*c,w=p-y,S=m-y,T=_-y,A=v-y,b=e-w,M=t-S,R=i-T,C=s-A,U=b>M?32:0,O=b>R?16:0,Y=M>R?8:0,k=b>C?4:0,W=M>C?2:0,z=R>C?1:0,X=U+O+Y+k+W+z,ne=o[X][0]>=3?1:0,de=o[X][1]>=3?1:0,Ie=o[X][2]>=3?1:0,We=o[X][3]>=3?1:0,te=o[X][0]>=2?1:0,fe=o[X][1]>=2?1:0,Me=o[X][2]>=2?1:0,ue=o[X][3]>=2?1:0,Ne=o[X][0]>=1?1:0,Se=o[X][1]>=1?1:0,ze=o[X][2]>=1?1:0,st=o[X][3]>=1?1:0,ce=b-ne+c,ge=M-de+c,F=R-Ie+c,pe=C-We+c,se=b-te+2*c,xe=M-fe+2*c,le=R-Me+2*c,Oe=C-ue+2*c,ve=b-Ne+3*c,N=M-Se+3*c,P=R-ze+3*c,K=C-st+3*c,re=b-1+4*c,he=M-1+4*c,ae=R-1+4*c,Xe=C-1+4*c,Ae=p&255,De=m&255,ut=_&255,me=v&255,Ve=a[Ae+a[De+a[ut+a[me]]]]%32,He=a[Ae+ne+a[De+de+a[ut+Ie+a[me+We]]]]%32,Je=a[Ae+te+a[De+fe+a[ut+Me+a[me+ue]]]]%32,Le=a[Ae+Ne+a[De+Se+a[ut+ze+a[me+st]]]]%32,lt=a[Ae+1+a[De+1+a[ut+1+a[me+1]]]]%32,et=.6-b*b-M*M-R*R-C*C;et<0?u=0:(et*=et,u=et*et*this.dot4(r[Ve],b,M,R,C));let Rt=.6-ce*ce-ge*ge-F*F-pe*pe;Rt<0?f=0:(Rt*=Rt,f=Rt*Rt*this.dot4(r[He],ce,ge,F,pe));let V=.6-se*se-xe*xe-le*le-Oe*Oe;V<0?h=0:(V*=V,h=V*V*this.dot4(r[Je],se,xe,le,Oe));let Ce=.6-ve*ve-N*N-P*P-K*K;Ce<0?d=0:(Ce*=Ce,d=Ce*Ce*this.dot4(r[Le],ve,N,P,K));let ie=.6-re*re-he*he-ae*ae-Xe*Xe;return ie<0?g=0:(ie*=ie,g=ie*ie*this.dot4(r[lt],re,he,ae,Xe)),27*(u+f+h+d+g)}};var rc=class n extends Fi{constructor(e,t,i,s,r,o,a){super(),this.width=i!==void 0?i:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=qy(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Jt(this.width,this.height,{type:$t}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Lt({defines:Object.assign({},nc.defines),uniforms:rs.clone(nc.uniforms),vertexShader:nc.vertexShader,fragmentShader:nc.fragmentShader,blending:Vt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Vu,this.normalMaterial.blending=Vt,this.pdMaterial=new Lt({defines:Object.assign({},sc.defines),uniforms:rs.clone(sc.uniforms),vertexShader:sc.vertexShader,fragmentShader:sc.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Lt({defines:Object.assign({},ic.defines),uniforms:rs.clone(ic.uniforms),vertexShader:ic.vertexShader,fragmentShader:ic.fragmentShader,blending:Vt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Lt({uniforms:rs.clone(Ua.uniforms),vertexShader:Ua.vertexShader,fragmentShader:Ua.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Zu,blendDst:ua,blendEquation:zi,blendSrcAlpha:Yu,blendDstAlpha:ua,blendEquationAlpha:zi}),this.blendMaterial=new Lt({uniforms:rs.clone(df.uniforms),vertexShader:df.vertexShader,fragmentShader:df.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:c0,blendSrc:Zu,blendDst:ua,blendEquation:zi,blendSrcAlpha:Yu,blendDstAlpha:ua,blendEquationAlpha:zi}),this.fsQuad=new Sn(null),this.originalClearColor=new Pe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new sa,this.depthTexture.format=cr,this.depthTexture.type=lr,this.normalRenderTarget=new Jt(this.width,this.height,{minFilter:rt,magFilter:rt,type:$t,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ym(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Vt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Vt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Vt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Vt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Vt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,i,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,i,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){t.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){let s=t.get(i);i.visible=s}),t.clear()}generateNoise(e=64){let t=new pf,i=e*e*4,s=new Uint8Array(i);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Ct(s,e,e,nt,ii);return r.wrapS=qt,r.wrapT=qt,r.needsUpdate=!0,r}};rc.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var $y={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var mf=class extends Fi{constructor(){super();let e=$y;this.uniforms=rs.clone(e.uniforms),this.material=new zu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Sn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Pt.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===u0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===h0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===f0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===d0?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ul&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Zn=.1,Kn=.3,uo={map:{value:null},box:{value:new mt},k:{value:1}};function Yy(n,e){let t=Math.ceil((n.width+Kn*2)/Zn),i=Math.ceil((n.depth+Kn*2)/Zn),s=t*i,r=p=>-Kn+(p+.5)*Zn,o=p=>-Kn+(p+.5)*Zn,a=new Uint8Array(s);for(let p=0;p<i;p++)for(let m=0;m<t;m++)e.some(([_,v,y,w])=>r(m)>_&&r(m)<y&&o(p)>v&&o(p)<w)&&(a[p*t+m]=1);for(let p=0;p<i;p++)for(let m=0;m<t;m++)(r(m)<0||r(m)>n.width||o(p)<0||o(p)>n.depth)&&(a[p*t+m]=1);let l=[];for(let p of n.walls)if(p.ext&&p.axis==="x"&&p.t1>1){for(let m of p.holes||[])if(m.type!=="door"){let _=Math.max(3,Math.round((m.b-m.a)/.2));for(let v=0;v<_;v++)l.push([m.a+(v+.5)/_*(m.b-m.a),p.t1-.02,(m.b-m.a)/_])}}let c=(p,m)=>{let _=Math.floor((p+Kn)/Zn),v=Math.floor((m+Kn)/Zn);return _>=0&&v>=0&&_<t&&v<i&&!a[v*t+_]},u=new Float32Array(s);for(let p=0;p<i;p++)for(let m=0;m<t;m++){let _=p*t+m;if(a[_])continue;let v=0;for(let[y,w,S]of l){let T=r(m)-y,A=o(p)-w,b=Math.hypot(T,A),M=Math.ceil(b/.07),R=!0;for(let C=1;C<M&&R;C++)c(y+T*C/M,w+A*C/M)||(R=!1);R&&(v+=S*Math.max(.05,-A/b)*2.2/(b*b+1.1))}u[_]=v}let f=new Float32Array(s),h=new Float32Array(s);for(let p=0;p<420;p++){for(let _=1;_<i-1;_++)for(let v=1;v<t-1;v++){let y=_*t+v;if(a[y])continue;let w=0;for(let S of[y-1,y+1,y-t,y+t])w+=a[S]?f[y]*.93:f[S];h[y]=w/4*.996+u[y]*.0085}let m=f;f=h,h=m}let d=new Float32Array(s);for(let p=0;p<s;p++)d[p]=a[p]?-1:.14+.42*u[p]+1.15*f[p];for(let p=0;p<4;p++){let m=d.slice();for(let _=0;_<i;_++)for(let v=0;v<t;v++){let y=_*t+v;if(m[y]>=0)continue;let w=0,S=0;for(let[T,A]of[[1,0],[-1,0],[0,1],[0,-1]]){let b=v+T,M=_+A;b>=0&&M>=0&&b<t&&M<i&&m[M*t+b]>=0&&(w+=m[M*t+b],S++)}S&&(d[y]=w/S)}}for(let p=0;p<3;p++){let m=d.slice();for(let _=1;_<i-1;_++)for(let v=1;v<t-1;v++){let y=_*t+v;if(a[y])continue;let w=m[y]*2,S=2;for(let T of[y-1,y+1,y-t,y+t])a[T]||(w+=m[T],S++);d[y]=w/S}}let g=new Uint16Array(s*4);for(let p=0;p<s;p++){let m=yi.toHalfFloat(Math.min(1,Math.max(0,d[p])/1.5));g[p*4]=g[p*4+1]=g[p*4+2]=m,g[p*4+3]=15360}let x=new Ct(g,t,i,nt,$t);return x.minFilter=x.magFilter=Ht,x.generateMipmaps=!1,x.needsUpdate=!0,uo.map.value=x,uo.box.value.set(-Kn,-Kn,1/(t*Zn),1/(i*Zn)),{at:(p,m)=>{let _=Math.floor((p+Kn)/Zn),v=Math.floor((m+Kn)/Zn);return+d[v*t+_].toFixed(3)}}}var oc={map:{value:new gs(new Uint8Array(4),1,1,1)}};oc.map.value.needsUpdate=!0;function Zy(n,e,t){let i=Math.ceil((n.width+Kn*2)/Zn),s=Math.ceil((n.depth+Kn*2)/Zn),r=i*s,o=f=>-Kn+(f+.5)*Zn,a=f=>-Kn+(f+.5)*Zn,l=new Uint8Array(r);for(let f=0;f<s;f++)for(let h=0;h<i;h++){let d=o(h),g=a(f);(d<0||d>n.width||g<0||g>n.depth||e.some(([x,p,m,_])=>d>x&&d<m&&g>p&&g<_))&&(l[f*i+h]=1)}let c=new Uint8Array(r*4*t.length);t.forEach((f,h)=>{let d=new Float32Array(r),g=new Float32Array(r),x=new Float32Array(r),p=[];for(let m=0;m<6;m++){let _=f.x+Math.cos(m*1.047)*.14,v=f.z+Math.sin(m*1.047)*.14,y=Math.floor((_+Kn)/Zn),w=Math.floor((v+Kn)/Zn);y>=0&&w>=0&&y<i&&w<s&&!l[w*i+y]&&p.push([_,v])}p.length||p.push([f.x,f.z]);for(let m=0;m<s;m++)for(let _=0;_<i;_++){let v=m*i+_;if(l[v])continue;let y=0;for(let[w,S]of p){let T=o(_)-w,A=a(m)-S,b=Math.ceil(Math.hypot(T,A)/.08),M=1;for(let R=1;R<b;R++)if(l[Math.floor((S+A*R/b+Kn)/Zn)*i+Math.floor((w+T*R/b+Kn)/Zn)]){M=0;break}y+=M}d[v]=y/p.length}for(let m=0;m<160;m++){for(let v=1;v<s-1;v++)for(let y=1;y<i-1;y++){let w=v*i+y;if(l[w])continue;let S=0;for(let A of[w-1,w+1,w-i,w+i])S+=l[A]?g[w]*.95:g[A];let T=(o(y)-f.x)**2+(a(v)-f.z)**2;x[w]=S/4*.99+d[w]*.02/(1+T*.6)}let _=g;g=x,x=_}for(let m of[d,g])for(let _=0;_<3;_++){let v=m.slice();for(let y=1;y<s-1;y++)for(let w=1;w<i-1;w++){let S=y*i+w;if(!l[S]||v[S]>0)continue;let T=0,A=0;for(let b of[S-1,S+1,S-i,S+i])(!l[b]||v[b]>0)&&(T+=v[b],A++);A&&(m[S]=T/A)}}for(let m=0;m<r;m++){let _=(h*r+m)*4;c[_]=d[m]*255,c[_+1]=Math.min(1,g[m])*255,c[_+3]=255}}),oc.map.value&&oc.map.value.dispose();let u=new gs(c,i,s,t.length);u.minFilter=u.magFilter=Ht,u.needsUpdate=!0,oc.map.value=u}var Ky=6,yA=`vec3 kvInd = vec3(0.0); { mat3 kvR = transpose(mat3(viewMatrix)); vec3 kvP = cameraPosition - kvR * vViewPosition + kvR * nonPerturbedNormal * 0.13; kvLQ = vec3((kvP.xz - uDayBox.xy) * uDayBox.zw, kvP.y); }
`+vt.lights_fragment_begin.replace("getPointLightInfo( pointLight, geometryPosition, directLight );","getPointLightInfo( pointLight, geometryPosition, directLight ); { vec4 kvL = kvLamp( pointLight.distance ); kvInd += pointLight.color * kvL.g; directLight.color *= kvL.r; }"),_A=`{ mat3 kvR = transpose(mat3(viewMatrix)); vec3 kvP = cameraPosition - kvR * vViewPosition + kvR * nonPerturbedNormal * 0.13;
  vec2 kvQ = (kvP.xz - uDayBox.xy) * uDayBox.zw;
  if (kvQ.x > 0.0 && kvQ.x < 1.0 && kvQ.y > 0.0 && kvQ.y < 1.0 && kvP.y > -0.2 && kvP.y < 2.7) {
    float kvD = mix(1.0, texture2D(uDay, kvQ).r * 1.5, uDayK);
    #if defined(RE_IndirectDiffuse)
      irradiance *= kvD;
      #if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
        iblIrradiance *= kvD;
      #endif
    #endif
    #if defined(RE_IndirectSpecular)
      radiance *= mix(1.0, kvD, 0.45);
    #endif
  } }
#if defined(RE_IndirectDiffuse)
  irradiance += kvInd * 0.32;
#endif
#include <lights_fragment_end>`;function _m(n){n.traverse(e=>{let t=e.material;if(!t||!t.isMeshStandardMaterial||t.userData.day)return;t.userData.day=!0;let i=t.onBeforeCompile,s=Object.prototype.hasOwnProperty.call(t,"customProgramCacheKey")?t.customProgramCacheKey():i.toString();t.onBeforeCompile=(r,o)=>{i.call(t,r,o),r.uniforms.uDay=uo.map,r.uniforms.uDayBox=uo.box,r.uniforms.uDayK=uo.k,r.uniforms.uLamps=oc.map,r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uDay;
uniform vec4 uDayBox;
uniform float uDayK;
uniform highp sampler2DArray uLamps;
vec3 kvLQ;
vec4 kvLamp(float reach) { if (kvLQ.x < 0.0 || kvLQ.x > 1.0 || kvLQ.y < 0.0 || kvLQ.y > 1.0) return vec4(0.0); return texture(uLamps, vec3(kvLQ.xy, floor((reach - 6.0) * 100.0 + 0.5))); }`).replace("#include <lights_fragment_begin>",yA).replace("#include <lights_fragment_end>",_A)},t.customProgramCacheKey=()=>"day:"+s,t.needsUpdate=!0})}var bm=[["auto","\u0417\u0430 \u0434\u0430\u0442\u043E\u044E"],["winter","\u0417\u0438\u043C\u0430 \u0437 \u044F\u043B\u0438\u043D\u043A\u043E\u044E",[11,24]],["spring","\u0412\u0435\u0441\u043D\u0430",[3,18]],["summer","\u041B\u0456\u0442\u043E",[6,10]],["autumn","\u041E\u0441\u0456\u043D\u044C",[9,12]],["none","\u0411\u0435\u0437 \u0434\u0435\u043A\u043E\u0440\u0443"]],jy=(n,e)=>n===11&&e>=5||n===0&&e<=20?"winter":n<=1?"none":n<=4?"spring":n<=7?"summer":n<=10?"autumn":"none",gf=[[3.42,7.08],[3.45,2.6],[3.6,7.2],[3.55,7.1],[.55,6.95],[.5,3.6],[3.5,7.05],[3.6,7.2]];function Jy(n,{S:e,P:t,LAY:i,spots:s,solids:r}){let o=new gt;if(n==="none")return o;let a={},l=(v,y=.7,w=0)=>a[v+":"+y+w]||(a[v+":"+y+w]=new it({color:v,roughness:y,metalness:w})),c=v=>a["c"+v]||(a["c"+v]=Vi(new it({color:v,roughness:.95,side:yt}),"cloth",.9)),u=(v,y,w,S,T,A=0,b=0,M=0)=>{let R=new _e(v,y);return R.position.set(w,S,T),R.rotation.set(A,b,M),R.castShadow=R.receiveShadow=!0,o.add(R),R},f=(v,y,w,S,T,A,b,M=28)=>u(new _t(w,S,A-T,M),b,v,(T+A)/2,y),h=(v,y,w,S,T,A=20)=>u(new si(S,A,Math.round(A*.7)),T,v,y,w),d=11,g=()=>(d=d*16807%2147483647)/2147483647,x=i%8,p=x===0?[.95,.761,2.95]:x===1?[2,.761,6.5]:x===7?[2.6,.761,6.4]:x===6?null:[2,.761,2.15],m=t.depth,_=(v,y,w,S)=>{f(v,w,.042,.055,y,y+.19,l(S,.35))};if(n==="winter"){let[v,y]=gf[x],w=1.95,S=[2377519,2971192,1849895].map(W=>{let z=l(W,.75);return z.side=yt,z});f(v,y,.17,.14,0,.24,l(13483942,.9)),f(v,y,.012,.035,.1,w,l(5126696,.9),14);let T=(W,z)=>{let X=[],ne=[],de=(We,te,fe)=>{let Me=te.clone().sub(We).normalize(),ue=new I(-Me.z,0,Me.x).normalize().multiplyScalar(fe),Ne=new I(0,fe*.9,0),Se=X.length/3,ze=We.clone().lerp(te,.4);for(let st of[We,ze.clone().add(ue),ze.clone().sub(ue),te,ze.clone().add(Ne),ze.clone().sub(Ne)])X.push(st.x,st.y,st.z);ne.push(Se,Se+1,Se+3,Se,Se+3,Se+2,Se,Se+4,Se+3,Se,Se+3,Se+5)};for(let We=0;We<z;We++){let te=(We+.6)/z,fe=W*te,Me=-W*.28*te*te,ue=W*.36*(1-te*.72)+.03;for(let Ne of[-1,1])de(new I(fe,Me,0),new I(fe+ue*.75,Me-ue*.12+.012,Ne*ue*.8),.013);de(new I(fe,Me,0),new I(fe+ue*.6,Me+ue*.42,0),.012)}let Ie=new St;return Ie.setAttribute("position",new xt(X,3)),Ie.setIndex(ne),Ie.computeVertexNormals(),Ie},A=W=>.52*Math.pow(Math.max(0,1-(W-.3)/(w-.3)),.86)+.03,b=[],M={},R=330;for(let W=0;W<R;W++){let z=.33+(w-.36)*(W/R),X=A(z)*(.8+g()*.28),ne=W*2.39996+g()*.3,de=Math.max(1,Math.round(X/.05)),Ie=M[de]||(M[de]=T(de*.05,3+Math.round(de*.9)));u(Ie,S[W%3],v,z,y,0,ne,.16+.35*(z/w)-g()*.14),b.push([v+Math.cos(ne)*X*.88,z-X*.1,y-Math.sin(ne)*X*.88])}let C=[l(11741229,.16,.35),l(14267482,.2,.75),l(15855076,.25,.1),l(10465446,.2,.5)],U=(W,z)=>W>.06&&W<3.99&&z<m-.06,O=-9;b.forEach(([W,z,X],ne)=>{if(ne-O<6||!U(W,X)||ne>R*.95)return;O=ne;let de=.024+g()*.013;h(W,z-.045,X,de,C[g()*4|0],24),f(W,X,.007,.007,z-.045+de,z-.038+de,C[1],10)});let Y=new sn({color:13616816});b.forEach(([W,z,X],ne)=>{ne%3===1&&h(v+(W-v)*.93,z+.02,y+(X-y)*.93,.0075,Y,8)});{let W=new hr;for(let z=0;z<10;z++){let X=z*Math.PI/5+Math.PI/2,ne=z%2?.035:.085;z?W.lineTo(Math.cos(X)*ne,Math.sin(X)*ne):W.moveTo(Math.cos(X)*ne,Math.sin(X)*ne)}u(new Uu(W,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),C[1],v,w+.08,y,0,-.7,0)}s.push({id:"tree",name:"\u0413\u0456\u0440\u043B\u044F\u043D\u0434\u0430",x:v,y:1,z:y,power:1.3,bm:Y,lit:16769696,dark:13616816,col:16763e3,up:.35,size:.5}),r.push([v-.36,y-.36,v+.36,y+.36,2]);let k=(W,z,X,ne,de,Ie,We,te)=>{let fe=new gt;fe.position.set(W,0,z),fe.rotation.y=te,o.add(fe);let Me=(ue,Ne,Se,ze,st,ce=0,ge=0)=>{let F=new _e(ue,Ne);F.position.set(Se,ze,st),F.rotation.set(ce,0,ge),F.castShadow=F.receiveShadow=!0,fe.add(F)};Me(Ft(X,ne,de,.006),l(Ie,.6),0,ne/2,0),Me(Ft(.024,ne+.004,de+.004,.001),l(We,.4),0,ne/2,0),Me(Ft(X+.004,ne+.004,.024,.001),l(We,.4),0,ne/2,0);for(let ue of[-1,1])Me(new Li(.03,.007,10,24),l(We,.4),ue*.03,ne+.022,0,0,ue*.5)};k(v-.42,y-.12,.26,.16,.2,9382444,15327436,.3),k(v-.3,y-.42,.2,.22,.2,15327954,9382444,-.2),k(v-.62,y-.4,.3,.09,.22,3495487,14267482,.7);for(let W=0;W<90;W++){let z=W/90*Math.PI*2,X=.155+(g()-.5)*.035;u(_i(.085,.02,.4),S[W%3],6.72+Math.cos(z)*X,1.55+Math.sin(z)*X,-.075+g()*.03,g()*.8-.4,0,z+1.1+g()*.9)}for(let W=0;W<9;W++){let z=W*.7;h(6.72+Math.cos(z)*.155,1.55+Math.sin(z)*.155,-.05,.014,C[W%2],14)}if(p){let[W,z,X]=p;for(let[ne,de]of[[-.05,.16],[.05,.11],[.14,.2]])f(W+ne,X,.024,.024,z,z+de,l(15854557,.6)),f(W+ne,X,.034,.036,z-.001,z+.01,C[1]);for(let ne=0;ne<26;ne++)u(_i(.1,.02,.3),S[ne%3],W+.04+(g()-.5)*.3,z+.012,X+(g()-.5)*.08,0,g()*6.3,.15)}for(let W of io(.42,.42,.16,4))x===0&&u(W,c(10235697),.42,.7,5.62,.05,0,-1.15)}if(n==="spring"){let v=[14243179,15778378,15985892,12024768],y=l(7314266,.6);y.side=yt;let w=(S,T,A,b)=>{_(S,T,A,14673636);for(let M=0;M<b;M++){let R=M*2.4,C=.02+M%5*.014,U=.34+g()*.08,O=S+Math.cos(R)*C*2.2,Y=A+Math.sin(R)*C*2.2;f(O,Y,.0028,.0028,T+.12,T+U,y,8),h(O,T+U+.018,Y,.02,l(v[M%4],.55),18).scale.set(.85,1.4,.85),M%2&&u(_i(.22,.03,.7),y,O,T+.15,Y,0,R,1)}};p&&w(p[0]+.02,p[1],p[2],15),w(3.84,.501,x===0?4.75:4.7,9);for(let[S,T]of[[8.1,14243179],[8.5,15778378],[8.9,15985892]]){u(Ft(.34,.16,.16,.012),l(11891021,.85),S,.09,m+1.03);for(let A=0;A<16;A++){let b=S+(g()-.5)*.28,M=m+1.03+(g()-.5)*.1,R=.25+g()*.1;u(_i(.12,.025,.6),y,b,.16,M,0,g()*6.3,1.1),A%2&&h(b,R+.04,M,.02,l(T,.6),12)}}if(x===0)for(let S of io(.42,.42,.16,4))u(S,c(10469274),.42,.7,5.62,.05,0,-1.15)}if(n==="summer"){let v=l(15921903,.4),y=l(13093838,.35,.6),[w,S]=[gf[x][0],Math.min(gf[x][1],7.1)];f(w,S,.17,.18,0,.03,v,40),f(w,S,.014,.014,.03,1.12,y);for(let[A,b]of[[.2,.006],[.15,.0025],[.1,.0025],[.05,.0025]])for(let M of[-.045,.045])u(new Li(A,b,8,56),y,w-M*.7,1.2,S-M*.7,0,.785+Math.PI,0);for(let A=0;A<4;A++)u(_i(.17,.12,.1),v,w,1.2,S,0,.785+Math.PI/2,A*Math.PI/2);if(v.side=yt,h(w,1.2,S,.04,v),r.push([w-.16,S-.16,w+.16,S+.16,2]),p){let[A,b,M]=p;f(A,M,.13,.07,b,b+.07,l(7312550,.3),40);for(let R=0;R<8;R++){let C=R*2.4,U=h(A+Math.cos(C)*.055*(R%3),b+.075+(R>5?.04:0),M+Math.sin(C)*.055*(R%3),.032,l(15781695,.5),18);U.scale.x=1.25}}for(let[A,b]of[[8.35,.25],[9.3,-.25]]){let M=new gt;M.position.set(A,0,m+.68),M.rotation.y=b,o.add(M);let R=(C,U,O,Y,k,W,z=0)=>{let X=new _e(Ft(C,U,O,.004),l(11041103,.6));X.position.set(Y,k,W),X.rotation.x=z,X.castShadow=X.receiveShadow=!0,M.add(X)};for(let C=0;C<5;C++)R(.38,.014,.055,0,.44,-.14+C*.066);for(let C=0;C<3;C++)R(.38,.055,.012,0,.62+C*.09,-.2-C*.012,-.12);for(let C of[-.18,.18])R(.018,.92,.03,C,.44,-.08,-.32),R(.018,.52,.03,C,.22,.02,.5)}let T=l(6262606,.6);T.side=yt;for(let A of[8,8.85,9.75]){f(A,m+1.08,.075,.055,0,.14,l(11891021,.85));for(let b=0;b<26;b++)u(_i(.09,.035,.5),T,A+(g()-.5)*.05,.13+g()*.12,m+1.08+(g()-.5)*.05,0,g()*6.3,.3+g())}if(x===0)for(let A of io(.42,.42,.16,4))u(A,c(8365749),.42,.7,5.62,.05,0,-1.15)}if(n==="autumn"){let v=(T,A,b,M,R)=>{let C=new si(M,60,24),U=C.attributes.position;for(let O=0;O<U.count;O++){let Y=U.getX(O),k=U.getY(O),W=U.getZ(O),z=Math.atan2(W,Y),X=Math.hypot(Y,W)/M,ne=1-.1*X*Math.pow(Math.abs(Math.cos(z*5)),6);U.setXYZ(O,Y*ne,k*.72-.16*M*Math.pow(1-X,2)*Math.sign(k),W*ne)}C.computeVertexNormals(),u(C,l(R,.55),T,A+M*.7,b),u(new _t(M*.07,M*.13,M*.42,10),l(8088383,.9),T,A+M*1.42,b,.15,0,.18)},[y,w]=gf[x];v(y,0,w,.2,13662764),v(y-.36,0,w-.08,.13,14929826),v(y-.12,0,w-.32,.1,9083498),r.push([y-.45,w-.4,y+.2,w+.2,2]);let S=[11884074,13736506,9386792,13203503].map(T=>{let A=l(T,.7);return A.side=yt,A});if(p){let[T,A,b]=p;_(T,A,b,7232072);for(let M=0;M<5;M++){let R=M*1.3;u(new _t(.002,.003,.42,6),l(5916210,.9),T+Math.cos(R)*.05,A+.34,b+Math.sin(R)*.05,Math.sin(R)*.25,0,-Math.cos(R)*.25);for(let C=0;C<9;C++){let U=.35+C*.075;u(_i(.075,.045,.5),S[(M+C)%4],T+Math.cos(R)*.1*U,A+.15+.4*U,b+Math.sin(R)*.1*U,g()-.5,g()*6.3,.3+g()*.5)}}v(T+.2,A,b+.02,.055,13662764)}for(let T=0;T<24;T++)u(_i(.075,.05,.15),S[T%4],7.95+g()*1.8,.012+g()*.01,m+.4+g()*.7,0,g()*6.3,.02);if(x===0)for(let T of io(.42,.42,.16,4))u(T,c(11097388),.42,.7,5.62,.05,0,-1.15)}return o}var ls="https://jysk.ua/",Mm=[{name:"\u0414\u0438\u0432\u0430\u043D GEDVED, \u0441\u0432\u0456\u0442\u043B\u043E-\u0441\u0456\u0440\u0438\u0439",dim:"210 \xD7 84 \xD7 85 \u0441\u043C",where:"\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F",n:1,price:21999,url:ls+"vitalnya/divani/dyvan-gedved-3-misnyy-svsiryy"},{name:"\u041A\u0430\u0432\u043E\u0432\u0438\u0439 \u0441\u0442\u0456\u043B LYNGERUP",dim:"60 \xD7 110 \xD7 45 \u0441\u043C",where:"\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F",n:1,price:3499,url:ls+"vitalnya/zhurnalni-ta-kavovi-stoliki/stil-lyngerup-60x110-1-polytsya-teplyy-dub"},{name:"\u0422\u0443\u043C\u0431\u0430 \u043F\u0456\u0434 \u0422\u0412 LINTRUP",dim:"180 \xD7 40 \xD7 50 \u0441\u043C",where:"\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F",n:1,price:8999,url:ls+"vitalnya/tumba-pid-tv/tumba-pid-tv-lintrup-dub"},{name:"\u0421\u0442\u0435\u043B\u0430\u0436 MANDERUP \u0437 \u0434\u0432\u0435\u0440\u0446\u044F\u0442\u0430\u043C\u0438",dim:"89 \xD7 43 \xD7 199 \u0441\u043C",where:"\u0432\u0456\u0442\u0430\u043B\u044C\u043D\u044F",n:1,price:10999,url:ls+"zberigannya/knizhkovi-shafi-ta-peregorodki/stelazh-manderup-2dv-31pol-naturalnyy-dykyy-dub"},{name:"\u041E\u0431\u0456\u0434\u043D\u0456\u0439 \u0441\u0442\u0456\u043B LINTRUP",dim:"80 \xD7 140 \xD7 76 \u0441\u043C",where:"\u043A\u0443\u0445\u043D\u044F",n:1,price:6999,url:ls+"kukhnya-ta-idalnya/obidni-stoli/stil-obidniy/stil-obidniy-lintrup-80x140sm-dub"},{name:"\u0421\u0442\u0456\u043B\u0435\u0446\u044C JONSTRUP, \u0441\u0456\u0440\u0438\u0439",dim:"45 \xD7 53 \xD7 87 \u0441\u043C",where:"\u043A\u0443\u0445\u043D\u044F",n:4,price:1799,url:ls+"kukhnya-ta-idalnya/stilci-na-kukhnyu/stilets-obidniy-jonstrup-siryy-kolir-naturalnyy-dub"},{name:"\u041F\u0438\u0441\u044C\u043C\u043E\u0432\u0438\u0439 \u0441\u0442\u0456\u043B VANDBORG",dim:"60 \xD7 120 \xD7 75 \u0441\u043C",where:"\u043A\u0456\u043C\u043D\u0430\u0442\u0430",n:2,price:3999,url:ls+"ofis/pismovi-stoli/stil-pysmovyy-vandborg-60kh120-kolir-svitlyy-dub-chornyy"},{name:"\u041A\u0440\u0456\u0441\u043B\u043E KARLSLUNDE \u0437 \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u043A\u043E\u044E \u043F\u043E\u043F\u0435\u0440\u0435\u043A\u0443",dim:"58 \xD7 62 \xD7 116\u2013125 \u0441\u043C",where:"\u043A\u0456\u043C\u043D\u0430\u0442\u0430",n:2,price:7999,url:ls+"ofis/ofisni-krisla/krislo-ofisne-karlslunde-chorna-sitka-chorna-tkanyna"},{name:"\u0414\u0438\u0432\u0430\u043D-\u043B\u0456\u0436\u043A\u043E NORSMINDE",dim:"192 \xD7 83 \xD7 83 \u0441\u043C",where:"\u043A\u0456\u043C\u043D\u0430\u0442\u0430",n:1,price:18999,url:ls+"vitalnya/divani-rozkladni/dyvan-rozkladnyy-norsminde-sv-siryy"},{name:"\u041B\u0456\u0436\u043A\u043E LIMFJORDEN 160 \xD7 200, \u0431\u0435\u0437 \u043C\u0430\u0442\u0440\u0430\u0446\u0430",dim:"165 \xD7 205 \xD7 91 \u0441\u043C",where:"\u0441\u043F\u0430\u043B\u044C\u043D\u044F",n:1,price:12500,url:ls+"spalnya/lizhka-ta-komplektuyuchi/lizhka-ta-lameli-dlya-lizhok/lizhka-bez-matraca/lizhko-4"},{name:"\u0422\u0443\u043C\u0431\u0430 LIMFJORDEN",dim:"41 \xD7 48 \xD7 56 \u0441\u043C",where:"\u0441\u043F\u0430\u043B\u044C\u043D\u044F",n:2,price:2350,url:ls+"spalnya/prilizhkovi-tumbi/tumba-prylizhkova-limfjorden-2shukh-natur-dub"}];var bA=49.84,MA=24.03,Ss=Math.PI/180;function xf(n,e,t,i){let s=c=>{let u=new Date(Date.UTC(n,c+1,0));return u.getUTCDate()-u.getUTCDay()},r=e*100+t,o=200+s(2),a=900+s(9),l=r>o&&r<a?3:r===o?i>=3?3:2:r===a&&i<4?3:2;return new Date(Date.UTC(n,e,t)+(i-l)*36e5)}function vf(n,e=bA,t=MA){let i=n.getTime()/864e5-10957.5,s=(357.529+.98560028*i)*Ss,o=(280.459+.98564736*i+1.915*Math.sin(s)+.02*Math.sin(2*s))*Ss,a=(23.439-36e-8*i)*Ss,l=Math.atan2(Math.cos(a)*Math.sin(o),Math.cos(o)),c=Math.asin(Math.sin(a)*Math.sin(o)),f=((18.697374558+24.06570982441908*i)%24*15+t)*Ss-l,h=e*Ss,d=Math.asin(Math.sin(h)*Math.sin(c)+Math.cos(h)*Math.cos(c)*Math.cos(f));return{az:(Math.atan2(Math.sin(f),Math.cos(f)*Math.sin(h)-Math.tan(c)*Math.cos(h))/Ss+180+360)%360,el:d/Ss}}function yf(n,e,t){let i=(n-t)*Ss,s=Math.cos(e*Ss);return new I(-Math.sin(i)*s,Math.sin(e*Ss),Math.cos(i)*s)}function _f(n,e,t,i,s){let r=null,o=null,a=null,l=null;for(let c=3;c<=22.5;c+=1/30){let u=vf(xf(n,e,t,c));u.el>0&&(a==null&&(a=c),l=c);let f=(u.az-i+540)%360-180;u.el>0&&Math.abs(f)<85&&u.el>s(f)&&(r==null&&(r=c),o=c)}return{from:r,to:o,rise:a,set:l}}var Wi=n=>n==null?"\u2014":`${Math.floor(n)}:${String(Math.round(n%1*60)%60).padStart(2,"0")}`,Ba=new mn(1,1,1),Gn=class{constructor(e,t=!0){this.mat=e,this.m=[],this.cast=t}add(e,t,i,s,r,o){let a=new Ue().compose(new I((e+s)/2,(t+r)/2,(i+o)/2),new Di,new I(Math.abs(s-e)||.001,Math.abs(r-t)||.001,Math.abs(o-i)||.001));this.m.push(a)}mesh(){let e=new ra(Ba,this.mat,this.m.length);return this.m.forEach((t,i)=>e.setMatrixAt(i,t)),e.castShadow=this.cast,e.receiveShadow=!0,e}},e_=[],cn=(n,e=.85,t=0)=>{let i=new it({color:n,roughness:e,metalness:t});return e_.push(i),i},wm=new Map,wA=n=>(wm.has(n)||wm.set(n,cn(n,.92)),wm.get(n));function t_(n){for(let e of e_)e.userData.keepEmissive||e.emissive.copy(e.color).multiplyScalar(n)}function Qy(n,e,t){let{x0:i,x1:s,fz:r,dir:o,y0:a,floors:l,fh:c,seed:u}=t,f=13,h=u,d=()=>(h=h*16807%2147483647)/2147483647,g=[15986922,14468774,11186392,15986922,15195596],x=a+.45+l*c,p=i,m=u%3;for(;p<s-.5;){let _=Math.min(s-p,9+d()*7),v=g[m++%g.length],y=(m%2?0:.18)*o,w=r+y,S=w-o*f,T=new _e(Ba,wA(v)),A=x-(t.drop||0);T.scale.set(_,A-a,f),T.position.set(p+_/2,(A+a)/2,(w+S)/2),T.castShadow=!0,T.receiveShadow=!0,n.add(T),t.drop?e.slab.add(p,A,Math.min(w,S),p+_,A+.05,Math.max(w,S)):e.parapet.add(p,x,Math.min(w,S),p+_,x+.12,Math.max(w,S)),e.plinth.add(p,a,w-o*.03,p+_,a+.45,w+o*.02);let b=Math.max(2,Math.round(_/2.9)),M=_/b;for(let R=0;R<b;R++){let C=p+M*(R+.5),U=1.25+R%2*.35,O=(R+m)%3===0&&_>10;for(let Y=0;Y<l;Y++){let k=a+.45+Y*c,W=k+.12,z=k+2.45,X=w+o*.005;if(Y===0&&R===Math.floor(b/2)&&m%3===1){e.glass.add(C-.8,k,X,C+.8,k+2.4,X+o*.02),e.frame.add(C-.85,k+2.4,X,C+.85,k+2.5,X+o*.06),e.frame.add(C-.02,k,X,C+.02,k+2.4,X+o*.06),e.slab.add(C-1.2,k+2.7,X,C+1.2,k+2.82,X+o*1.2),e.lamp.add(C-.05,k+2.62,X+o*.6,C+.05,k+2.68,X+o*.7);continue}if(e.glass.add(C-U/2,W,X,C+U/2,z,X+o*.01),e.frame.add(C-U/2-.06,W,X,C-U/2,z,X+o*.07),e.frame.add(C+U/2,W,X,C+U/2+.06,z,X+o*.07),e.frame.add(C-U/2-.06,z,X,C+U/2+.06,z+.06,X+o*.07),e.frame.add(C-U/2-.06,W-.05,X,C+U/2+.06,W,X+o*.09),e.frame.add(C-.03+U*.1,W,X,C+.03+U*.1,z,X+o*.06),e.frame.add(C-U/2,W+.95,X,C+U/2,W+1,X+o*.06),d()<.25&&e.curtain.add(C-U/2+.05,W+.1,X-o*.05,C-U/2+.35,z-.05,X-o*.04),Y>0&&O){let ne=U+.5,de=1.05,Ie=w,We=w+o*de;e.slab.add(C-ne/2,k-.05,Ie,C+ne/2,k+.13,We),e.bar.add(C-ne/2,k+1.05,We-o*.02,C+ne/2,k+1.09,We),e.bar.add(C-ne/2,k+1.05,Ie,C-ne/2+.04,k+1.09,We),e.bar.add(C+ne/2-.04,k+1.05,Ie,C+ne/2,k+1.09,We);for(let te=-ne/2+.05;te<=ne/2-.04;te+=.11)e.bar.add(C+te-.01,k+.13,We-o*.02,C+te+.01,k+1.05,We-o*0);for(let te=.12;te<de-.05;te+=.11)e.bar.add(C-ne/2,k+.13,w+o*te,C-ne/2+.02,k+1.05,w+o*(te+.02)),e.bar.add(C+ne/2-.02,k+.13,w+o*te,C+ne/2,k+1.05,w+o*(te+.02))}else if(Y>0&&d()<.18){let ne=C+U/2+.25;e.ac.add(ne,k+.4,w,ne+.75,k+.95,w+o*.3)}}}p+=_}return x}function n_(n,e){let t=new gt,i=n.width,s=n.depth,r=e.below,o=e.gap,a=e.floors,l=3,c=-r,u=s+.3,f=u+o,h=i/2-38,d=i/2+38,g=()=>({glass:new Gn((()=>{let F=cn(3885658,.15,.45);return F.emissive.set(1911352),F.userData.keepEmissive=!0,F})(),!1),frame:new Gn(cn(3159098,.5,.3)),slab:new Gn(cn(10329499,.9)),bar:new Gn(cn(1842721,.5,.5)),ac:new Gn(cn(15856111,.6)),parapet:new Gn(cn(9409174,.8)),plinth:new Gn(cn(7303797,.9)),curtain:new Gn(cn(15327956,1),!1),lamp:new Gn(new sn({color:16773584}),!1),curb:new Gn(cn(12433840,.9),!1),fence:new Gn(cn(1842721,.5,.5)),hedge:new Gn(cn(4155957,1)),bench:new Gn(cn(13081186,.7)),benchF:new Gn(cn(2829875,.5,.5)),pole:new Gn(cn(2829875,.5,.5)),line:new Gn(cn(15658730,.8),!1)}),x=g(),p=g();p.glass=x.glass,p.glass=new Gn(x.glass.mat,!1);let m=new gt;t.add(m),Qy(t,x,{x0:h+8,x1:d-8,fz:u,dir:1,y0:c,floors:2,fh:l,seed:11,drop:.08});let v=Qy(m,p,{x0:h,x1:d,fz:f,dir:-1,y0:c,floors:a,fh:l,seed:7}),y=cn(7309909,1),w=cn(11052187,.95),S=cn(4079942,.95),T=(F,pe,se,xe,le,Oe=0)=>{let ve=new _e(new kn(se-F,Math.abs(xe-pe)),le);return ve.rotation.x=-Math.PI/2,ve.position.set((F+se)/2,c+Oe,(pe+xe)/2),ve.receiveShadow=!0,t.add(ve),ve};T(i/2-90,u-30,i/2+90,f+40,y,-.01);let A=o/18,b=u+3*A,M=b+2*A,R=f-7*A,C=R+2*A;T(h-10,b,d+10,M,w,.02),T(h-10,R,d+10,C,w,.02),T(h-10,M,d+10,R,S,.015);for(let F=h-10;F<d+10;F+=6)x.line.add(F,c+.02,(M+R)/2-.06,F+3,c+.025,(M+R)/2+.06);x.curb.add(h-10,c,M-.08,d+10,c+.15,M+.04),x.curb.add(h-10,c,R-.04,d+10,c+.15,R+.08);for(let[F,pe]of[[b-.15,b-.75],[C+.15,C+.75]]){x.fence.add(h,c+.95,F-.02,d,c+1,F+.02),x.fence.add(h,c+.1,F-.015,d,c+.14,F+.015);for(let se=h;se<d;se+=.14)x.fence.add(se-.008,c,F-.008,se+.008,c+1,F+.008);x.hedge.add(h,c,Math.min(pe,F)-.3,d,c+.85,Math.min(pe,F)+.3+Math.abs(pe-F)-.6+.35)}for(let F=h+4;F<d;F+=14){x.pole.add(F-.05,c,C-.4,F+.05,c+4.2,C-.3),x.pole.add(F-.25,c+4.15,C-.45,F+.25,c+4.3,C-.25),x.lamp.add(F-.2,c+4.1,C-.42,F+.2,c+4.15,C-.28);let pe=F+6,se=C-1;for(let xe=0;xe<4;xe++)x.bench.add(pe-.9,c+.45+(xe<3?0:.2),se-.25+xe*.13*(xe<3?1:.6),pe+.9,c+.48+(xe<3?0:.35),se-.15+xe*.13*(xe<3?1:.6));x.benchF.add(pe-.85,c,se-.3,pe-.8,c+.9,se+.2),x.benchF.add(pe+.8,c,se-.3,pe+.85,c+.9,se+.2)}let U=[9051940,14277339,2832981,4540492,10134443],O=5,Y=()=>(O=O*16807%2147483647)/2147483647,k=cn(1710618,.8),W=new _t(.33,.33,.24,14);for(let F=0;F<6;F++){let pe=h+6+F*11+Y()*4,se=F%2?R-1.2:M+1.2,xe=cn(U[F%U.length],.35,.5),le=new gt,Oe=new _e(Ba,xe);Oe.scale.set(4.3,.7,1.8),Oe.position.y=.55,le.add(Oe);let ve=new _e(Ba,xe);ve.scale.set(2.3,.55,1.6),ve.position.set(-.2,1.15,0),le.add(ve);let N=new _e(Ba,x.glass.mat);N.scale.set(2.2,.45,1.62),N.position.set(-.2,1.15,0),le.add(N);for(let[P,K]of[[-1.35,-.85],[1.35,-.85],[-1.35,.85],[1.35,.85]]){let re=new _e(W,k);re.rotation.x=Math.PI/2,re.position.set(P,.33,K),le.add(re)}le.position.set(pe,c,se),le.traverse(P=>{P.isMesh&&(P.castShadow=!0)}),t.add(le)}let z=[5208650,6130256,6983486].map(F=>cn(F,.9)),X=cn(5981750,1),ne=cn(3103290,.95),de=[],Ie=new gt,We=new _t(.02,.05,1.3,5),te=new Bu(1,1);Ie.userData.keep=!0,t.add(Ie);let fe=z.map(F=>{let pe=new _e(new St,F);return pe.castShadow=!0,pe.userData.keep=!0,pe.frustumCulled=!1,t.add(pe),pe}),Me=-1,ue=F=>{F!==Me&&(Me=F,fe.forEach((pe,se)=>{let xe=de.filter(le=>le.mi===se).map(le=>({geo:te,matrix:new Ue().compose(new I(le.c[0]+le.o[0]*F,le.c[1]+le.o[1]*F,le.c[2]+le.o[2]*F),new Di,new I(le.r*F,le.r*F,le.r*F))}));pe.geometry.dispose(),pe.geometry=C0(xe)}))},Ne=3,Se=()=>(Ne=Ne*16807%2147483647)/2147483647,ze=(F,pe,se)=>{let xe=new _e(new _t(.08,.14,se,7),X);xe.position.set(F,c+se/2,pe),xe.castShadow=!0,t.add(xe);for(let le=0;le<5;le++){let Oe=le*1.3+Se(),ve=le?.55:0,N=.7+Se()*.4;de.push({c:[F,c+se,pe],o:[Math.cos(Oe)*ve,.4+(le?Se()*.6:.9),Math.sin(Oe)*ve],r:N,mi:le%3})}for(let le=0;le<5;le++){let Oe=new _e(We,X),ve=le*1.25+Se();Oe.position.set(F+Math.cos(ve)*.35,c+se+.3,pe+Math.sin(ve)*.35),Oe.rotation.set(Math.sin(ve)*.6,0,-Math.cos(ve)*.6),Ie.add(Oe)}};for(let F=h+2;F<d;F+=8+Se()*3)ze(F,b+.6,2.6+Se()*1.2),ze(F+4,C-.6-.9,2.8+Se()*1.4);for(let F of[i/2-12,i/2+17]){let pe=new _e(new oa(.9,3.2,10),ne);pe.position.set(F,c+1.9,f+2),pe.castShadow=!0,t.add(pe);let se=new _e(new _t(.1,.12,.6,6),X);se.position.set(F,c+.3,f+2),t.add(se)}let st=new _e(Ba,cn(16054266,.9));st.scale.set(d-h,.1,12.6),st.position.set((h+d)/2,v+.13,f+6.5),st.userData.keep=!0,m.add(st);for(let F of Object.values(x))F.m.length&&t.add(F.mesh());for(let F of Object.values(p))F.m.length&&m.add(F.mesh());m.userData.keep=!0,Vn(m),Vn(Ie),Vn(t),m.traverse(F=>F.layers.set(1));let ce=[[15331058,null,0,1],[14936298,null,0,1],[9083482,null,0,0],[9286490,[11917706,15910614,10275941],.8,0],[8366421,[8172354,9159498,6987582],1,0],[7314e3,[5208650,6130256,6983486],1,0],[7309909,[4879172,5603144,6588988],1,0],[8030802,[5208650,6983486,8359738],1,0],[8358485,[9411130,14262842,6983486],1,0],[9077845,[14715438,13194798,15119162],.95,0],[8223322,[10511662,9067054,11565626],.55,0],[14673384,null,0,1]];function ge(F){let[pe,se,xe,le]=ce[F];y.color.set(pe),w.color.set(le?14278113:11052187),fe.forEach(Oe=>{Oe.visible=!!se}),se&&ue(xe),se&&z.forEach((Oe,ve)=>Oe.color.set(se[ve])),Ie.visible=!se||xe<.7,st.visible=!!le}return{group:t,top:v,setSeason:ge}}var ee=n=>document.getElementById(n),Qe=new URLSearchParams(location.search),i_=window.Kvartyra||null,qe={get(n,e){try{let t=localStorage.getItem("kv."+n);return t==null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem("kv."+n,JSON.stringify(e))}catch{}}},Yt=to.height,Pr=Qe.get("layout")||qe.get("layout","closet");Pr==="closet"&&Yx(to);var Dt=new wu({antialias:!0,powerPreference:"high-performance"}),Vf=window.devicePixelRatio||1,Lf=Math.min(Vf,1.5),Ir=Qe.get("q")||qe.get("q","auto"),Dr=Ir==="lite"||Ir==="auto"&&qe.get("autoLite",!1),S_=()=>Math.min(Vf,Dr?1.5:2,Math.sqrt(52e5/Math.max(1,innerWidth*innerHeight))),Ei=Ir==="high"?Lf:Math.max(.6,Math.min(Lf,qe.get("movePR",Math.min(Vf,1.25)))),Sm=Lf,Lr=S_();Dt.setPixelRatio(Lr);Dt.shadowMap.enabled=!0;Dt.shadowMap.autoUpdate=!1;var mo=3,Tf=!0,Ef=0;function Un(n){mo=Math.max(mo,2),Ef=performance.now(),n&&(Tf=!0)}Dt.shadowMap.type=l0;Dt.toneMapping=Ul;Dt.toneMappingExposure=1.12;document.body.prepend(Dt.domElement);var Gt=new Gs,at=new Rn(50,1,.05,200),wr=new Wu(15855854,11050640,1.2);Gt.add(wr);var Pn=new Fl(16773596,2.4);Pn.castShadow=!0;Pn.shadow.mapSize.set(2048,2048);Pn.shadow.radius=4;Object.assign(Pn.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:100});Pn.shadow.bias=-6e-4;Pn.shadow.normalBias=.02;Pn.shadow.camera.layers.enable(1);Gt.add(Pn,Pn.target);var Fr=to.width/2,_c=to.depth/2;Pn.target.position.set(Fr,0,_c);var mc=new Fl(15921386,0);mc.position.set(Fr,2.2,to.depth+4);mc.target.position.set(Fr,.2,0);Gt.add(mc,mc.target);function ja(n,e,t,i,s){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let o=new Ws(r);return o.wrapS=o.wrapT=qt,o.repeat.set(i,s),o.colorSpace=_n,o.anisotropy=8,o}function Gf(n){let e=n;return()=>(e=e*16807%2147483647)/2147483647}function Af(n,e){return ja(1024,1024,(t,i,s)=>{let r=Gf(e),o=128;for(let a=0;a<s;a+=o){let l=-r()*600;for(;l<i;){let c=520+r()*420,u=(r()-.5)*11,f=n[0]+(r()-.5)*5,h=n[1]+(r()-.5)*6;t.save(),t.beginPath(),t.rect(l,a,c,o),t.clip(),t.fillStyle=`hsl(${f},${h}%,${n[2]+u}%)`,t.fillRect(l,a,c,o);for(let g=0;g<26;g++){let x=a+r()*o,p=r()>.35;t.globalAlpha=.03+r()*.07,t.strokeStyle=p?"#3a2412":"#fff3dc",t.lineWidth=.6+r()*1.6,t.beginPath(),t.moveTo(l,x),t.bezierCurveTo(l+c*.3,x+(r()-.5)*10,l+c*.7,x+(r()-.5)*10,l+c,x+(r()-.5)*6),t.stroke()}if(r()>.55){let g=l+c*(.25+r()*.5),x=a+o*(.35+r()*.3);t.strokeStyle="#3a2412",t.lineWidth=1.2;for(let p=1;p<6;p++)t.globalAlpha=.05+.012*p,t.beginPath(),t.ellipse(g,x,p*(26+r()*10),p*5.5,0,0,7),t.stroke()}if(r()>.86){let g=l+c*r(),x=a+o*(.2+r()*.6),p=t.createRadialGradient(g,x,0,g,x,9);p.addColorStop(0,"rgba(50,28,12,.55)"),p.addColorStop(1,"rgba(50,28,12,0)"),t.globalAlpha=1,t.fillStyle=p,t.fillRect(g-10,x-10,20,20)}let d=t.createLinearGradient(0,a,0,a+o);d.addColorStop(0,"rgba(0,0,0,.07)"),d.addColorStop(.5,"rgba(255,255,255,.04)"),d.addColorStop(1,"rgba(0,0,0,.09)"),t.globalAlpha=1,t.fillStyle=d,t.fillRect(l,a,c,o),t.restore(),t.fillStyle="rgba(30,18,8,.42)",t.fillRect(l,a,2,o),l+=c}t.fillStyle="rgba(30,18,8,.42)",t.fillRect(0,a,i,2),t.fillStyle="rgba(255,255,255,.07)",t.fillRect(0,a+2,i,1)}},.7,.7)}function Im(n,e,t){return ja(512,512,(i,s,r)=>{let o=s/t,a=Gf(7);for(let l=0;l<t;l++)for(let c=0;c<t;c++){i.fillStyle=(l+c)%2?n:e,i.fillRect(l*o,c*o,o,o),i.globalAlpha=.03+a()*.05,i.fillStyle=a()>.5?"#fff":"#000",i.fillRect(l*o,c*o,o,o),i.globalAlpha=1;for(let u=0;u<3;u++){let f=i.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,a()>.5?"rgba(255,255,255,.07)":"rgba(0,0,0,.05)"),f.addColorStop(1,"rgba(0,0,0,0)"),i.save(),i.beginPath(),i.rect(l*o,c*o,o,o),i.clip(),i.translate(l*o+a()*o,c*o+a()*o),i.scale(o*.6,o*.35),i.fillStyle=f,i.fillRect(-1,-1,2,2),i.restore()}}i.strokeStyle="rgba(70,70,68,.35)",i.lineWidth=3;for(let l=0;l<=t;l++)i.beginPath(),i.moveTo(l*o,0),i.lineTo(l*o,r),i.moveTo(0,l*o),i.lineTo(s,l*o),i.stroke();i.strokeStyle="rgba(255,255,255,.25)",i.lineWidth=1;for(let l=0;l<=t;l++)i.beginPath(),i.moveTo(l*o+2.5,0),i.lineTo(l*o+2.5,r),i.moveTo(0,l*o+2.5),i.lineTo(s,l*o+2.5),i.stroke()},1.6,1.6)}function SA(){return ja(512,512,(n,e,t)=>{let i=Gf(5);n.fillStyle="#a3a29d",n.fillRect(0,0,e,t);for(let s=0;s<9e3;s++){let r=140+i()*50|0;n.fillStyle=`rgba(${r},${r},${r-3},${.04+i()*.06})`;let o=1+i()*7;n.fillRect(i()*e,i()*t,o,o)}for(let s=0;s<40;s++){let r=120+i()*70|0,o=n.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,`rgba(${r},${r},${r},.10)`),o.addColorStop(1,"rgba(0,0,0,0)"),n.save(),n.translate(i()*e,i()*t),n.scale(40+i()*90,40+i()*90),n.fillStyle=o,n.fillRect(-1,-1,2,2),n.restore()}},.4,.4)}var gc={concrete:SA,oak:()=>Af([32,45,58],11),light:()=>Af([36,40,70],23),walnut:()=>Af([26,38,44],37),tile:()=>Im("#d9dde0","#cfd4d8",4),stone:()=>Im("#bfb6aa","#b5ab9e",3)};Object.assign(gc,jx(ja,Af,Im,Gf));var cc={},Ff=n=>cc[n]||(cc[n]=(gc[n]||gc.oak)()),Re={wall:new it({color:16316404,roughness:.92}),wallTop:new it({color:3882826,roughness:.8}),ext:new it({color:15130064,roughness:.95}),glass:new it({color:13625077,transparent:!0,opacity:.2,roughness:.03,metalness:0,depthWrite:!1,envMapIntensity:2.2}),base:new it({color:15987438,roughness:.55}),frame:new it({color:16448250,roughness:.5}),door:new it({color:9071180,roughness:.6}),entry:new it({color:5659232,roughness:.55}),white:new it({color:16777215,roughness:.25}),counter:new it({color:14209736,roughness:.4}),cabinet:new it({color:7305836,roughness:.6}),steel:new it({color:10133670,roughness:.3,metalness:.7}),ground:new it({color:6253397,roughness:1})};Vi(Re.wall,"plaster",.35);Vi(Re.ext,"plaster",.35);var un=new gt;Gt.add(un);var di=new gt;un.add(di);var hn=[],bc=[];function ot(n,e,t,i,s,r,o,a,l={}){let c=t-n,u=i-e,f=r-s,h=l.round||a&&a.userData.round?th(c,f,u,!1):0,d=new _e(h>0?Ft(c,f,u,h):new mn(c,f,u),o);return d.position.set((n+t)/2,(s+r)/2,(e+i)/2),d.castShadow=l.cast!==!1,d.receiveShadow=!0,(a||di).add(d),d}function TA(n,e,t,i,s,r,o){r=(r||[]).slice().sort((u,f)=>u.a-f.a);let a=(u,f,h,d,g)=>n==="x"?ot(u,e,f,t,h,d,g):ot(e,u,t,f,h,d,g),l=(u,f,h)=>{let d=n==="x"?[u,e,f,t]:[e,u,t,f];hn.push(d),h&&bc.push(d)},c=i;for(let u of r){u.a>c&&(a(c,u.a,0,Yt,o),l(c,u.a,!0));let f=u.type==="win"||u.type==="balcony"||u.type==="fixed"?be.winTop:2.1,h=be.winSill;if(a(u.a,u.b,f,Yt,o),u.type==="fixed"){a(u.a,u.b,0,h,o),l(u.a,u.b);let d=(e+t)/2,g=h+.95;ot(u.a,d-.01,u.b,d+.01,h,f,Re.glass).castShadow=!1,ot(u.a,e-.02,u.b,t+.02,h-.03,h,Re.frame),ot(u.a,d-.04,u.b,d+.04,g-.03,g+.03,Re.frame),ot(u.a,d-.04,u.b,d+.04,f-.04,f,Re.frame),ot(u.b-.05,d-.04,u.b,d+.04,h,f,Re.frame)}if(u.type==="win"){a(u.a,u.b,0,h,o),l(u.a,u.b);let d=(e+t)/2,g=u.b-(u.b-u.a)*.6,x=h+.95;if(n==="x"){ot(g,d-.01,u.b,d+.01,h,f,Re.glass).castShadow=!1,ot(u.a,d-.01,g,d+.01,h,x,Re.glass).castShadow=!1;let p=g-u.a-.05,m=f-x-.03,_=new gt;_.position.set(u.a+.02,x+.03,e+.03);let v=new _e(new mn(p,m-.06,.02),Re.glass);v.position.set(p/2,m/2,0);let y=new gt;for(let[S,T,A,b]of[[p,.05,p/2,.025],[p,.05,p/2,m-.025],[.05,m,.025,m/2],[.05,m,p-.025,m/2]]){let M=new _e(new mn(S,T,.06),Re.frame);M.position.set(A,b,0),M.castShadow=!0,y.add(M)}let w=new _e(new mn(.14,.03,.05),Re.steel);w.position.set(p/2,m-.12,-.05),_.add(v,y,w),di.add(_),_.traverse(S=>{S.userData.openable=_}),Nr.push({g:_,kind:"win",axis:"x",a0:0,a1:-.14,open:!1,cur:0}),ot(u.a,e-.02,u.b,t+.02,h-.03,h,Re.frame),ot(g-.035,d-.04,g+.035,d+.04,h,f,Re.frame),ot(u.a,d-.04,u.b,d+.04,x-.03,x+.03,Re.frame),ot(u.a,d-.04,u.b,d+.04,f-.04,f,Re.frame)}else ot(d-.01,u.a,d+.01,u.b,h,f,Re.glass).castShadow=!1;n!=="x"&&ot(e-.02,u.a,t+.02,u.b,h-.03,h,Re.frame)}c=u.b}s>c&&(a(c,s,0,Yt,o),l(c,s,!0))}var Nr=[];function EA(n,e,t,i,s,r,o){let a=new gt,l;if(o){l=new gt;let u=be.winTop-.03;for(let[h,d,g,x]of[[t,.08,t/2,.04],[t,.08,t/2,u-.04],[.08,u,.04,u/2],[.08,u,t-.04,u/2],[t,.06,t/2,be.winSill+.95]]){let p=new _e(new mn(h,d,.06),Re.frame);p.position.set(g,x,0),p.castShadow=!0,l.add(p)}let f=new _e(new mn(t-.12,u-.12,.02),Re.glass);f.position.set(t/2,u/2,0),l.add(f)}else l=new _e(new mn(t,2.05,r||.04),s||Re.door),l.position.set(t/2,1.025,0),l.castShadow=!0,l.receiveShadow=!0;let c=new _e(new si(.03,10,8),Re.steel);return c.position.set(t-.08,1,.04),a.add(l,c),a.position.set(n,0,e),a.rotation.y=i,di.add(a),a}var be=to;for(let n of be.walls)TA(n.axis,n.t1,n.t2,n.from,n.to,n.holes,n.ext?Re.ext:Re.wall);var As=new gt;As.userData.keep=!0;As.visible=!1;un.add(As);{let n=new it({color:13618114,roughness:.95}),e=new it({color:10197137,roughness:.7});ot(5.5,-1.95,8.3,-1.85,-.1,2.7,n,As),ot(5.4,-1.95,5.5,-.3,-.1,2.7,n,As),ot(8.3,-1.95,8.4,-.3,-.1,2.7,n,As),ot(5.4,-1.95,8.4,-.3,-.1,-.005,e,As),ot(5.4,-1.95,8.4,-.3,2.62,2.7,n,As),ot(6.2,-1.86,7.1,-1.84,0,2.05,Re.entry,As),hn.push([5.4,-1.95,8.4,-1.85,4],[5.4,-1.95,5.5,-.3,4],[8.3,-1.95,8.4,-.3,4])}var T_=[];for(let n of be.doors){let e=n.angle*Math.PI/180,t=n.closed!=null?n.closed*Math.PI/180:Math.round(e/(Math.PI/2))*(Math.PI/2)||0,i=!n.entry,s=EA(n.x,n.z,n.w,i?e:t,n.entry?Re.entry:n.white?Re.frame:Re.door,n.entry?.07:.04,!!n.white);!n.entry&&!n.white&&T_.push(s);let r=n.x+Math.cos(t)*n.w,o=n.z-Math.sin(t)*n.w,a=[Math.min(n.x,r)-.03,Math.min(n.z,o)-.03,Math.max(n.x,r)+.03,Math.max(n.z,o)+.03,3],l={g:s,kind:"door",a0:t,a1:e,open:i,cur:i?1:0,block:a,inner:!n.entry&&!n.white};i||hn.push(a),s.traverse(c=>{c.userData.openable=s}),Nr.push(l)}function E_(n){if(n.open=!n.open,n.block){let e=hn.indexOf(n.block);n.open&&e>=0&&hn.splice(e,1),!n.open&&e<0&&hn.push(n.block)}}function AA(n){let e=!1;for(let t of Nr){let i=t.open?1:0;if(t.cur===i)continue;e=!0,t.cur+=Math.sign(i-t.cur)*Math.min(Math.abs(i-t.cur),n*1.6);let s=t.cur*t.cur*(3-2*t.cur);t.g.rotation[t.axis||"y"]=t.a0+(t.a1-t.a0)*s}return e}function RA(n,e){Yi.set(n/innerWidth*2-1,-(e/innerHeight)*2+1),Nn.setFromCamera(Yi,at);let t=Nr.filter(r=>r.g.visible&&r.g.parent&&r.g.parent.visible).map(r=>r.g),i=Nn.intersectObjects(t,!0)[0];if(!i||ct==="walk"&&i.distance>5)return!1;let s=Nr.find(r=>r.g===i.object.userData.openable);return!s||s.inner&&Ui?!1:(E_(s),!0)}var qa=[],za=[];function A_(n,e,t){let i=n.attributes.position,s=n.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)+e,i.getY(r)-t)}for(let[n,e,t,i,s]of[[4.05,2.83,4.17,2.95,0],...be.walls.filter(r=>!r.ext).flatMap(r=>(r.holes||[]).filter(o=>o.type==="door").map(o=>r.axis==="x"?[o.a,r.t1,o.b,r.t2,"\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439"]:[r.t1,o.a,r.t2,o.b,"\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439"]))]){if(!s)continue;let r=new _e(new kn(t-n,i-e),Re.wall);A_(r.geometry,(n+t)/2,(e+i)/2),r.rotation.x=-Math.PI/2,r.position.set((n+t)/2,.001,(e+i)/2),r.receiveShadow=!0,un.add(r),za.push({m:r,room:s,w:1,h:1,key:"stone"})}for(let n of be.rooms){for(let[t,i,s,r]of n.rects){let o=new _e(new kn(s-t,r-i),Re.wall);A_(o.geometry,(t+s)/2,(i+r)/2),za.push({m:o,room:n.name,as:n.floorAs,w:1,h:1,key:n.floor}),o.rotation.x=-Math.PI/2,o.position.set((t+s)/2,.001,(i+r)/2),o.receiveShadow=!0,un.add(o)}let e=n.area||n.rects.reduce((t,[i,s,r,o])=>t+(r-i)*(o-s),0);qa.push({name:n.name,area:e,pos:new I(n.label[0],.05,n.label[1])})}var s_=new it({color:2040358,roughness:.5,metalness:.4}),CA=new it({color:16185076,roughness:.45}),Dm=[],xc=new gt;xc.userData.round=!0;un.add(xc);for(let n of be.balcony){let[e,t,i,s]=n,r=i-e>s-t,o=(e+i)/2,a=(t+s)/2,l=r?i-e:s-t,c=.02,u=(h,d,g,x,p)=>r?ot(h,a-p,d,a+p,g,x,s_,di,{cast:!1}):ot(o-p,h,o+p,d,g,x,s_,di,{cast:!1}),f=r?e:t;u(f,f+l,1,1.05,.025),u(f,f+l,.1,.13,c);for(let h=f+.06;h<f+l-.03;h+=.12)u(h-.009,h+.009,0,1,.009);hn.push(n)}for(let n of be.walls)for(let e of n.holes||[]){if(e.type!=="win"&&e.type!=="fixed"||n.axis!=="x"||n.t1<1)continue;let t=e.type==="fixed"?(e.a+e.b)/2+.05:e.b-(e.b-e.a)*.3,i=Math.min(1,e.type==="fixed"?e.b-e.a-.25:(e.b-e.a)*.6-.15);ot(t-i/2,n.t1-.17,t+i/2,n.t1-.07,.12,.62,CA,xc);for(let s=t-i/2+.03;s<t+i/2-.02;s+=.05)Dm.push([s,n.t1-.175]);ot(t-.015,n.t1-.12,t+.015,n.t1-.07,0,.12,Re.steel,xc),hn.push([t-i/2,n.t1-.17,t+i/2,n.t1-.07])}{let n=new ra(new mn(.012,.44,.008),new it({color:14606046,roughness:.5}),Dm.length),e=new Ue;Dm.forEach(([t,i],s)=>{e.makeTranslation(t,.37,i),n.setMatrixAt(s,e)}),un.add(n)}var $a=new gt;di.add($a);for(let n of be.walls)if(!n.ext){for(let e of n.holes||[])if(e.type==="door")for(let[t,i]of[[n.t1-.014,n.t1],[n.t2,n.t2+.014]]){let s=(r,o,a,l)=>n.axis==="x"?ot(r,t,o,i,a,l,Re.frame,$a,{round:!0}):ot(t,r,i,o,a,l,Re.frame,$a,{round:!0});s(e.a-.07,e.a,0,2.17),s(e.b,e.b+.07,0,2.17),s(e.a-.07,e.b+.07,2.1,2.17)}}var rn=new gt;rn.userData.round=!0;un.add(rn);for(let n of be.fixtures){let[e,t,i,s]=n.r;if(n.type==="kitchen"){ot(e,t,i,s,0,.86,Re.cabinet,rn),ot(e-.02,t,i+.02,s+.02,.86,.9,Re.counter,rn);let r=t+(s-t)*.7,o=t+(s-t)*.25;ot((e+i)/2-.2,r-.2,(e+i)/2+.2,r+.2,.9,.91,Re.steel,rn,{cast:!1}),ot((e+i)/2-.25,o-.25,(e+i)/2+.25,o+.25,.9,.905,new it({color:1382170,roughness:.2}),rn,{cast:!1}),hn.push([e,t,i,s,1])}else if(n.type==="counter")ot(e,t,i,s,.1,.86,Re.cabinet,rn),ot(e,t+.04,i,s-.04,0,.1,Re.wallTop,rn,{cast:!1}),ot(e,t,i,s+.02,.86,.9,Re.counter,rn),n.sink&&ot(n.sink[0],t+.08,n.sink[1],s-.1,.9,.905,Re.steel,rn,{cast:!1}),n.hob&&ot(n.hob[0],t+.06,n.hob[1],s-.06,.9,.906,new it({color:1382170,roughness:.2}),rn,{cast:!1}),hn.push([e,t,i,s,1]);else if(n.type==="tall"||n.type==="fridge")ot(e,t,i,s,0,Yt-.004,Re.cabinet,rn),hn.push([e,t,i,s,1]);else if(n.type==="washer")ot(e,t,i,s,0,.85,Re.white,rn),hn.push([e,t,i,s,1]);else if(n.type==="vent")ot(e,t,i,s,0,Yt,Re.wall),hn.push([e,t,i,s]),bc.push([e,t,i,s]);else if(n.type==="bath")ot(e,t,i,s,0,.56,Re.white,rn),ot(e+.08,t+.08,i-.08,s-.08,.4,.565,new it({color:13625071,roughness:.1}),rn,{cast:!1}),hn.push([e,t,i,s,1]);else if(n.type==="toilet"){let r=(e+i)/2-.05,o=(t+s)/2,a=new _e(new si(.2,24,16),Re.white);a.scale.set(1.35,.95,.95),a.position.set(r,.32,o),a.castShadow=!0,rn.add(a);let l=new _e(new Li(.17,.035,10,28),Re.white);l.rotation.x=Math.PI/2,l.scale.set(1.3,1,1),l.position.set(r,.43,o),rn.add(l);let c=n.back;ot(c[0],c[1],c[2],c[3],.2,1.15,Re.white,rn),ot(c[0]-.012,o-.12,c[0],o+.12,.95,1.1,Re.steel,rn),hn.push([e,t,i,s,1])}else if(n.type==="sink"){ot(e,t,i,s,.15,.8,Re.cabinet,rn),ot(e,t,i,s,.8,.86,Re.white,rn);let r=new _e(new si(.17,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),new it({color:15331056,roughness:.15,side:yt}));r.scale.set(1.1,.5,.9),r.position.set((e+i)/2,.865,(t+s)/2),rn.add(r);let o=Math.abs(s-t)<Math.abs(i-e)?s>2?s-.05:t+.05:(t+s)/2,a=new _e(new _t(.015,.02,.2,10),Re.steel);a.position.set((e+i)/2,.96,o),rn.add(a),hn.push([e,t,i,s,1])}else n.type==="panel"&&ot(e,t,i,s,1.35,1.85,Re.frame,di)}var Ri=[],PA=new it({color:16053232,roughness:.5}),Wf=new gt,Xf=new gt,Mc=new gt;un.add(Wf,Xf,Mc);var IA=ja(128,128,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,236,200,1)"),t.addColorStop(.25,"rgba(255,214,160,.45)"),t.addColorStop(1,"rgba(255,200,140,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)},1,1),DA=new El({map:IA,blending:Zo,depthWrite:!1,transparent:!0,opacity:.85,fog:!1}),LA=["\u041A\u0443\u0445\u043D\u044F","\u0412\u0456\u0442\u0430\u043B\u044C\u043D\u044F","\u041F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439","\u041A\u0456\u043C\u043D\u0430\u0442\u0430","\u0421\u043F\u0430\u043B\u044C\u043D\u044F","\u0412\u0430\u043D\u043D\u0430","\u0422\u0443\u0430\u043B\u0435\u0442","\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430","\u041F\u0440\u043E\u0445\u0456\u0434"],FA=["kitchen","living","hall","room","bed","bath","wc","closet","pass"];be.lamps.forEach(([n,e],t)=>{let i=new Ll(16765594,0,6,1.6);i.position.set(n,Yt-.3,e),un.add(i);let s=new sn({color:12171444}),r=new _e(new _t(.196,.186,.014,72),s);r.position.set(n,Yt-.063,e);let o=new _e(new _t(.2,.2,.058,72),PA);o.position.set(n,Yt-.029,e),Wf.add(r,o);let a=new _e(new si(.045,24,16),s);a.position.set(n,Yt-.3,e);let l=new _e(new _t(.004,.004,.26,8),Re.entry);l.position.set(n,Yt-.13,e),Xf.add(a,l);let c=new Eu(DA);c.scale.setScalar(1.1),c.position.set(n,Yt-.16,e),Mc.add(c),Ri.push({l:i,bm:s,glow:c,id:FA[t],name:LA[t],x:n,y:Yt-.075,z:e,ceil:!0,power:2.2,size:.34})});var NA=Ri.length;Vn(Wf);Vn(Xf);var $m={socket:{h:.3,c:16777215,name:"\u0420\u043E\u0437\u0435\u0442\u043A\u0430",note:"30 \u0441\u043C"},socket2:{h:.3,c:16777215,name:"\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430",note:"30 \u0441\u043C"},kitchen:{h:1,c:15905884,name:"\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E",note:"100 \u0441\u043C"},net:{h:.3,c:6080744,name:"\u0406\u043D\u0442\u0435\u0440\u043D\u0435\u0442",note:"30 \u0441\u043C"},intercom:{h:1.3,c:10189808,name:"\u0414\u043E\u043C\u043E\u0444\u043E\u043D",note:"130 \u0441\u043C"},hood:{h:2.1,c:15235676,name:"\u0412\u0438\u0442\u044F\u0436\u043A\u0430",note:"210 \u0441\u043C"},boiler:{h:2.1,c:15228042,name:"\u0411\u043E\u0439\u043B\u0435\u0440",note:"210 \u0441\u043C"},ac:{h:2.4,c:6088880,name:"\u041A\u043E\u043D\u0434\u0438\u0446\u0456\u043E\u043D\u0435\u0440",note:"240 \u0441\u043C"},switch:{h:.9,c:13202234,name:"\u0412\u0438\u043C\u0438\u043A\u0430\u0447",note:"90 \u0441\u043C"},switch2:{h:.9,c:13202234,name:"\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0438\u0439 \u0432\u0438\u043C\u0438\u043A\u0430\u0447",note:"90 \u0441\u043C"},km:{h:.3,c:10133670,name:"\u041C\u043E\u043D\u0442\u0430\u0436\u043D\u0430 \u043A\u043E\u0440\u043E\u0431\u043A\u0430",note:"30 \u0441\u043C"},panel:{h:1.6,c:7831434,name:"\u0429\u0438\u0442\u043E\u043A \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u043D\u0438\u0439",note:"160 \u0441\u043C"}},Ja=new gt;Ja.visible=!1;un.add(Ja);var Ym=new gt,wc=new gt;un.add(Ym,wc);var Nf=[];for(let[n,e]of xm)for(let t of e)(!t.only||be.closet)&&Nf.push(Object.assign(t,{room:n,no:Nf.length+1}));var $s=!1,Oa=!1,Sc={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]},Zm=[];function R_(n){let e=(t,i)=>Math.abs(n.x-t)<.2&&Math.abs(n.z-i)<.2;return e(4.05,3.3)?["kitchen","living","table"]:e(6.75,2.95)?["room"]:e(8.4,2.95)?["bed"]:e(8.47,1.3)?["bath","wc"]:be.closet?["hall","pass","closet"]:["hall"]}for(let n of be.power)n.k.startsWith("switch")&&Zm.push({x:n.x,y:.9,z:n.z,f:n.f,keys:R_(n)});Zm.push({x:10.29,y:.68,z:4.57,f:"W",keys:["bed"]},{x:10.29,y:.68,z:6.79,f:"W",keys:["bed"]});var oL=new mn(.09,.09,.015),C_=new si(.032,12,8),aL=new it({color:16777215,roughness:.4}),Uf={};for(let n of be.power){let e=$m[n.k],[t,i]=Sc[n.f];vm(Ym,n.x,e.h,n.z,n.f,n.k.startsWith("switch")?"r".repeat(R_(n).length):{socket:"s",socket2:"ss",kitchen:"ss",net:"n",intercom:"i",switch:"r",switch2:"rr"}[n.k]||"b");let s=new _e(C_,Uf[e.c]||(Uf[e.c]=new sn({color:e.c})));s.position.set(n.x+t*.06,e.h,n.z+i*.06),Ja.add(s)}for(let n of Nf){let[e,t]=Sc[n.f];vm(wc,n.x+e*.003,n.h,n.z+t*.003,n.f,Xy(n));let i=new _e(C_,Uf.extra||(Uf.extra=new sn({color:2068319})));i.position.set(n.x+e*.06,n.h,n.z+t*.06),Ja.add(i)}var P_=[],I_=null;for(let n of be.walls)if(n.ext&&n.axis==="x"&&n.t1>1){for(let e of n.holes||[])if(e.type!=="door"){let t=(e.a+e.b)/2,i=new Xu(15987180,0,5.5,1.15,1,2.1);i.castShadow=!0,i.shadow.mapSize.set(1024,1024),i.shadow.radius=6,i.shadow.bias=-.002,i.shadow.normalBias=.03,i.shadow.camera.near=.05,i.position.set(t,1.5,n.t1-.12),i.target.position.set(t,.4,n.t1-4),un.add(i,i.target),P_.push({L:i,w:e.b-e.a})}}{let n=new sn({colorWrite:!1,depthWrite:!1,shadowSide:yt}),e=(t,i,s,r,o,a)=>{let l=new _e(new mn(s-t,a-o,r-i),n);return l.position.set((t+s)/2,(o+a)/2,(i+r)/2),l.castShadow=!0,l.layers.set(2),Gt.add(l),l};I_=e(-40,-16,be.width+40,be.depth+.3,Yt+.16,Yt+3.6),e(-40,be.depth+.302,be.width+40,be.depth+.32,Yt-.02,Yt+.3),e(-40,-16,-.31,be.depth+.3,0,Yt+.3),e(be.width+.31,-16,be.width+40,be.depth+.3,0,Yt+.3),e(-.3,-16,be.width+.3,-.31,0,Yt+.3),Pn.shadow.camera.layers.enable(2),at.layers.enable(2)}var Br=new _e(new kn(be.width+.6,be.depth+.6),new it({color:16513783,roughness:1,envMapIntensity:1.7}));Br.rotation.x=Math.PI/2;Br.position.set(Fr,Yt,_c);Br.visible=!1;un.add(Br);var Tc=new _e(new kn(80,80),Re.ground);Tc.rotation.x=-Math.PI/2;Tc.position.set(Fr,-.02,_c);Tc.receiveShadow=!0;Tc.visible=!1;Gt.add(Tc);var qf=new gt;un.add(qf);{let n=(o,a)=>bc.some(([l,c,u,f])=>o>l&&o<u&&a>c&&a<f),s=(o,a,l,c)=>ot(Math.min(o,l),Math.min(a,c),Math.max(o,l),Math.max(a,c),0,.07,Re.base,qf,{cast:!1}),r=(o,a,l,c,u)=>{let f=null;for(let h=a;h<=l+.02;h+=.02){let d=h+.01,g=d<l&&(c?n(d,o+u*.04):n(o+u*.04,d));g&&f==null&&(f=h),!g&&f!=null&&(h-f>.06&&(c?s(f,o,Math.min(h,l),o-u*.012):s(o,f,o-u*.012,Math.min(h,l))),f=null)}};for(let o of be.rooms)if(!["\u0411\u0430\u043B\u043A\u043E\u043D","\u0412\u0430\u043D\u043D\u0430","\u0422\u0443\u0430\u043B\u0435\u0442"].includes(o.name))for(let[a,l,c,u]of o.rects)r(l,a,c,!0,-1),r(u,a,c,!0,1),r(a,l,u,!1,-1),r(c,l,u,!1,1);for(let o of be.fixtures)if(o.type==="vent"){let[a,l,c,u]=o.r;s(c,l,c+.012,u+.012),s(a,u,c,u+.012)}}for(let n of Nr)Vn(n.g,!0),n.g.traverse(e=>{e.userData.openable=n.g});Vn(qf);Vn(xc);Vn($a);$a.userData.keep=!0;Vn(rn);Vn(Ja);Vn(Ym);Vn(wc);Vn(di);var D_={value:0},Km={value:0},r_=be.depth,L_=`diffuseColor.rgb *= 1.0 - uDepth * 0.42 * clamp((${r_.toFixed(2)} - vKvZ) / ${r_.toFixed(2)}, 0.0, 1.0);`,Wt={x0:-.3,z0:-.3,x1:be.width+.3,z1:be.depthWithBalcony+.3},Tr=30,Ki=Math.ceil((Wt.x1-Wt.x0)*Tr),Is=Math.ceil((Wt.z1-Wt.z0)*Tr),Bf=new Uint8Array(Ki*Is*4),bo=new Ct(Bf,Ki,Is,nt);bo.colorSpace=_n;bo.magFilter=bo.minFilter=rt;bo.generateMipmaps=!1;bo.needsUpdate=!0;var Ha={tex:{value:bo},box:{value:new mt(Wt.x0,Wt.z0,1/(Wt.x1-Wt.x0),1/(Wt.z1-Wt.z0))}},Zs=8,qn={a:{value:Array.from({length:Zs},()=>new mt)},b:{value:Array.from({length:Zs},()=>new mt)},n:{value:0}},UA=`float kvAA(float d, float r, float w) { return 1.0 - smoothstep(r - w, r + w, d); }
float kvPat(float id, vec2 p) {
  float w = max(length(fwidth(p)) * 0.75, 0.0008);
  if (id < 1.5) { float d = abs(fract(p.x / 0.13) - 0.5) * 0.13; return 0.75 * kvAA(d, 0.026, w) + 0.25 * kvAA(abs(d - 0.045), 0.003, w); }
  if (id < 2.5) { vec2 g = p / 0.1; g.x += 0.5 * mod(floor(g.y), 2.0); return kvAA(length(fract(g) - 0.5) * 0.1, 0.017, w); }
  if (id < 3.5) { vec2 f = abs(fract(vec2(p.x / 0.2, p.y / 0.28)) - 0.5); float d = abs(f.x + f.y - 0.5) * 0.17;
    vec2 c = abs(fract(vec2(p.x / 0.2, p.y / 0.28) + 0.5) - 0.5) * vec2(0.2, 0.28);
    return max(kvAA(d, 0.0028, w), kvAA(length(c), 0.013, w)); }
  if (id < 4.5) { vec2 f = (0.5 - abs(fract(p / 0.15) - 0.5)) * 0.15; return max(kvAA(min(f.x, f.y), 0.0035, w), 0.35 * kvAA(min(abs(f.x - 0.075), abs(f.y - 0.075)), 0.0018, w)); }
  float x = p.x + 0.028 * sin(p.y * 6.2832 / 0.24); float d = (0.5 - abs(fract(x / 0.14) - 0.5)) * 0.14;
  return kvAA(d, 0.0055, w * 1.4);
}`;function F_(n){n.uniforms.uPaint=Ha.tex,n.uniforms.uPaintBox=Ha.box,n.uniforms.uAccA=qn.a,n.uniforms.uAccB=qn.b,n.uniforms.uAccN=qn.n,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vKpW;
varying vec3 vKpN;`).replace("#include <project_vertex>",`#include <project_vertex>
vKpW = (modelMatrix * vec4(transformed, 1.0)).xyz;
vKpN = mat3(modelMatrix) * objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vKpW;
varying vec3 vKpN;
uniform sampler2D uPaint;
uniform vec4 uPaintBox;
uniform vec4 uAccA[${Zs}];
uniform vec4 uAccB[${Zs}];
uniform float uAccN;
${UA}`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 kn = normalize(vKpN); vec2 kq = (vKpW.xz + kn.xz * 0.06 - uPaintBox.xy) * uPaintBox.zw;
  if (kq.x > 0.0 && kq.x < 1.0 && kq.y > 0.0 && kq.y < 1.0) { vec4 kc = texture2D(uPaint, kq);
    if (kc.a > 0.5) { diffuseColor.rgb = kc.rgb; float pid = floor((1.0 - kc.a) * 255.0 + 0.5);
      if (pid > 0.5 && abs(kn.y) < 0.5) { float m = kvPat(pid, vec2(abs(kn.x) > abs(kn.z) ? vKpW.z : vKpW.x, vKpW.y));
        vec3 ink = dot(kc.rgb, vec3(0.2126, 0.7152, 0.0722)) > 0.16 ? kc.rgb * 0.7 : mix(kc.rgb, vec3(1.0), 0.3);
        diffuseColor.rgb = mix(kc.rgb, ink, m); } } }
  for (int i = 0; i < ${Zs}; i++) { if (float(i) >= uAccN) break; vec4 A = uAccA[i]; vec4 B = uAccB[i];
    float pc = A.x > 0.5 ? vKpW.x : vKpW.z, al = A.x > 0.5 ? vKpW.z : vKpW.x, nc = A.x > 0.5 ? kn.x : kn.z;
    if (abs(pc - A.y) < 0.025 && nc * B.w > 0.7 && al > A.z - 0.01 && al < A.w + 0.01) diffuseColor.rgb = B.rgb; } }`)}Re.ext.onBeforeCompile=F_;Re.ext.customProgramCacheKey=()=>"kv-ext-paint";var Of=new Uint8Array(Ki*Is*4),Ur=new Ct(Of,Ki,Is,nt);Ur.colorSpace=_n;Ur.magFilter=Ur.minFilter=rt;Ur.generateMipmaps=!1;Ur.needsUpdate=!0;var Rf={value:Ur};Br.material.customProgramCacheKey=()=>"kv-ceil-paint";Br.material.onBeforeCompile=n=>{n.uniforms.uCeilP=Rf,n.uniforms.uPaintBox=Ha.box,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vKcW;`).replace("#include <project_vertex>",`#include <project_vertex>
vKcW = (modelMatrix * vec4(transformed, 1.0)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vKcW;
uniform sampler2D uCeilP;
uniform vec4 uPaintBox;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec2 kq = (vKcW - uPaintBox.xy) * uPaintBox.zw; vec4 kc = texture2D(uCeilP, clamp(kq, 0.0, 1.0)); diffuseColor.rgb = mix(diffuseColor.rgb, kc.rgb, kc.a); }`)};var ji=new _e(new kn(Wt.x1-Wt.x0,Wt.z1-Wt.z0),new sn({map:Ur,transparent:!0,opacity:.62,depthWrite:!1,side:yt}));ji.rotation.x=-Math.PI/2;ji.position.set((Wt.x0+Wt.x1)/2,Yt,(Wt.z0+Wt.z1)/2);ji.visible=!1;ji.renderOrder=5;un.add(ji);{let n=ji.geometry.attributes.uv;for(let e=0;e<n.count;e++)n.setY(e,1-n.getY(e));n.needsUpdate=!0}function N_(n){return n.customProgramCacheKey=()=>"kv-wall-ao-paint",n.onBeforeCompile=e=>{e.uniforms.uCeil=D_,e.uniforms.uDepth=Km,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vKvY;
varying float vKvZ;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 _kvW = modelMatrix * vec4(transformed, 1.0);
vKvY = _kvW.y;
vKvZ = _kvW.z;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vKvY;
varying float vKvZ;
uniform float uCeil;
uniform float uDepth;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= 1.0 - 0.16 * exp(-max(vKvY, 0.0) * 6.0) - uCeil * 0.24 * exp(-max(${Yt.toFixed(2)} - vKvY, 0.0) * 5.0);
${L_}`),F_(e)},n}N_(Re.wall);var BA=Yy(be,bc);function $f(n){return n.onBeforeCompile=e=>{e.uniforms.uDepth=Km,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying float vKvZ;`).replace("#include <project_vertex>",`#include <project_vertex>
vKvZ = (modelMatrix * vec4(transformed, 1.0)).z;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vKvZ;
uniform float uDepth;`).replace("#include <color_fragment>",`#include <color_fragment>
${L_}`)},n}$f(Re.cabinet);$f(Re.counter);$f(Re.white);var ka=48,Si={x0:-.3,z0:-.3,x1:be.width+.3,z1:be.depth+.3};function U_(n,e){let t=n.getContext("2d"),i=4e3;t.shadowColor="transparent",t.fillStyle="#fff",t.fillRect(0,0,n.width,n.height);let s=(r,o,a,l,c,u,f)=>{t.shadowColor=`rgba(0,0,0,${u})`,t.shadowBlur=c,t.shadowOffsetX=i,t.fillStyle="#000",t.fillRect((r-f-Si.x0)*ka-i,(o-f-Si.z0)*ka,(a-r+f*2)*ka,(l-o+f*2)*ka)};for(let r of hn)r[4]>=3||(r[4]?e&&!$s&&!(r[4]===1&&Ui)&&s(r[0],r[1],r[2],r[3],13,.42,.01):s(r[0],r[1],r[2],r[3],24,.5,.03))}function B_(n,e){let t=document.createElement("canvas");t.width=Math.round((Si.x1-Si.x0)*ka),t.height=Math.round((Si.z1-Si.z0)*ka);let i=new Ws(t);i.colorSpace=_n;let s=new _e(new kn(Si.x1-Si.x0,Si.z1-Si.z0),new sn({map:i,blending:pu,premultipliedAlpha:!0,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,side:e}));return s.rotation.x=-Math.PI/2,s.position.set((Si.x0+Si.x1)/2,n,(Si.z0+Si.z1)/2),s.renderOrder=2,un.add(s),{c:t,t:i,m:s}}var Lm=B_(.004,hi),Ec=B_(Yt-.003,bn);U_(Ec.c,!1);Ec.t.needsUpdate=!0;Ec.m.visible=!1;function O_(){U_(Lm.c,!0),Lm.t.needsUpdate=!0}var yo={top:{value:new Pe},hor:{value:new Pe},sunDir:{value:new I(0,1,0)},sunK:{value:0}},Qa=new _e(new si(150,32,16),new Lt({uniforms:yo,side:bn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform float sunK; varying vec3 vDir;
    void main(){ vec3 d = normalize(vDir); float h = d.y;
      vec3 c = mix(hor, top, pow(clamp(h, 0.0, 1.0), 0.55)); c = mix(c, hor * 0.92, smoothstep(0.0, -0.3, h));
      float s = max(dot(d, sunDir), 0.0);
      c += vec3(1.0, 0.86, 0.66) * sunK * (pow(s, 600.0) * 4.0 + pow(s, 24.0) * 0.28 + pow(s, 4.0) * 0.08);
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));Qa.renderOrder=10;Qa.frustumCulled=!1;Gt.add(Qa);var jm=!1,Fm=null;try{if(!Dt.capabilities.isWebGL2||!(Dt.extensions.has("EXT_color_buffer_float")||Dt.extensions.has("EXT_color_buffer_half_float")))throw new Error("no float targets");let n=new ia(Dt),e=new Gs;e.add(new _e(new si(20,24,12),new Lt({side:bn,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir; void main(){ vec3 d = normalize(vDir);
      vec3 c = mix(vec3(0.5, 0.47, 0.43), vec3(0.78, 0.77, 0.75), smoothstep(-0.5, 0.2, d.y)); c = mix(c, vec3(0.98, 0.97, 0.95), smoothstep(0.35, 0.9, d.y));
      c *= 0.75 + 0.35 * smoothstep(-0.6, 0.8, d.z);
      gl_FragColor = vec4(c, 1.0); }`})));let t=new _e(new kn(8,3.4),new sn({color:new Pe().setRGB(4.6,4.8,5.1),side:yt}));t.position.set(0,1.2,9),e.add(t),Fm=n.fromScene(e,.03).texture,n.dispose(),jm=!0}catch{}var we={orient:qe.get("orient",150),gap:qe.get("gap",18),live:!0,y:0,m:0,d:0,h:12};qe.get("sunV",0)<2&&(we.orient=150,we.gap=18,qe.set("orient",150),qe.set("gap",18),qe.set("sunV",2));var Rs=null;function k_(){Rs&&(Gt.remove(Rs.group),Rs.group.traverse(n=>{n.geometry&&n.geometry.dispose()})),Rs=n_(be,{below:6.45,gap:we.gap,floors:4}),Gt.add(Rs.group),Un(!0)}k_();function Va(){let n=new Date,e=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Kyiv",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"});try{let t=Object.fromEntries(e.formatToParts(n).map(i=>[i.type,i.value]));return{y:+t.year,m:+t.month-1,d:+t.day,h:+t.hour+ +t.minute/60}}catch{return{y:n.getFullYear(),m:n.getMonth(),d:n.getDate(),h:n.getHours()+n.getMinutes()/60}}}Object.assign(we,Va());if(Qe.get("date")){let[n,e,t]=Qe.get("date").split("-").map(Number);Object.assign(we,{y:n,m:e-1,d:t,live:!1})}Qe.get("hour")&&(we.h=+Qe.get("hour"),we.live=!1);Qe.get("orient")&&(we.orient=+Qe.get("orient"));var Jm=n=>Math.atan2(Rs.top-1.2,we.gap/Math.max(.2,Math.cos(n*Math.PI/180)))*180/Math.PI,ct=Qe.get("mode")||qe.get("mode","doll"),Er=qe.get("low",!1),Ti=Qe.get("night")?!0:qe.get("evening",!1),Ut={yaw:qe.get("yaw",-.5),pitch:.95,dist:Math.min(26,15*Math.max(1,1.15/(innerWidth/Math.max(1,innerHeight)))),tx:Fr,tz:_c+.3},Be={x:be.start[0],z:be.start[1],yaw:be.start[2],pitch:-.05,bob:0,goal:null};Qe.get("yaw")&&(Ut.yaw=+Qe.get("yaw"));Be.x=2.2;Be.z=7;Be.yaw=-.35;Qe.get("wx")&&(Be.x=+Qe.get("wx"),Be.z=+Qe.get("wz"),Be.yaw=+(Qe.get("wyaw")||0));function Qm(){let n=ct==="walk"?1:Er?.42:1;di.scale.y=n,Br.visible=Ec.m.visible=ct==="walk",D_.value=ct==="walk"?.6:0,Km.value=0;let e=ct==="walk"||!Er;As.visible=ct==="walk",I_.visible=!0,Pn.userData.full=e&&ct!=="plan",Ni&&Ni.traverse(t=>{t.userData.wallLike&&(t.scale.y=n,t.position.y=(t.userData.y1+t.userData.h/2)*n),t.userData.hideLow&&(t.visible=e)}),Wf.visible=e&&!Ui,Xf.visible=e&&Ui,Mc.visible=e,Un(!0)}var z_="paint."+Pr,Ya=["\u0413\u043B\u0430\u0434\u043A\u043E","\u0421\u043C\u0443\u0436\u043A\u0438","\u0413\u043E\u0440\u043E\u0448\u043E\u043A","\u0420\u043E\u043C\u0431\u0438","\u041A\u043B\u0456\u0442\u0438\u043D\u043A\u0430","\u0425\u0432\u0438\u043B\u0456"],Tt=qe.get(z_,null);if(Qe.get("paint"))try{Tt=JSON.parse(Qe.get("paint"))}catch{Tt=null}function Yf(n){(!n||typeof n!="object")&&(n={}),(!n.walls||typeof n.walls!="object")&&(n.walls={}),(!n.floors||typeof n.floors!="object")&&(n.floors={}),(!n.ceil||typeof n.ceil!="object")&&(n.ceil={}),Array.isArray(n.acc)||(n.acc=[]),n.acc=n.acc.filter(e=>e&&(e.ax==="x"||e.ax==="z")&&[e.c,e.s,e.a,e.b,e.col].every(Number.isFinite)).slice(-Zs),(!n.pat||typeof n.pat!="object")&&(n.pat={});for(let e of Object.keys(n.pat))(!(n.pat[e]>=1&&n.pat[e]<Ya.length)||typeof n.walls[e]!="number")&&delete n.pat[e];return{walls:n.walls,floors:n.floors,ceil:n.ceil,acc:n.acc,pat:n.pat}}Tt=Yf(Tt);var Cn=Qe.get("look")||(Qe.get("raw")==="0"?"base":Qe.get("raw")==="1"?"raw":null)||qe.get("look","scandi");pa.some(n=>n.id===Cn)||(Cn="raw");var Rr=Qe.get("arr")!=null?+Qe.get("arr"):+qe.get("arr",0);Rr>=0&&Rr<=7||(Rr=0);var OA=[["\u041D\u0430\u0439\u0437\u0440\u0443\u0447\u043D\u0456\u0448\u0430","\u0441\u0442\u0456\u043B \u0442\u043E\u0440\u0446\u0435\u043C \u0434\u043E \u0441\u0442\u0456\u043D\u0438, \u0432\u0456\u043B\u044C\u043D\u0438\u0439 \u0432\u0445\u0456\u0434, \u0434\u0438\u0432\u0430\u043D \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438 \u0422\u0412"],["\u0407\u0434\u0430\u043B\u044C\u043D\u044F \u0431\u0456\u043B\u044F \u0432\u0456\u043A\u043D\u0430","\u043E\u0431\u0456\u0434 \u0443 \u0441\u0432\u0456\u0442\u043B\u0456 + \u043A\u0443\u0445\u043D\u044F-\u043E\u0441\u0442\u0440\u0456\u0432 (\u041F)"],["\u041A\u0443\u0442\u043E\u0432\u0438\u0439 \u0434\u0438\u0432\u0430\u043D","\u0413-\u043F\u043E\u0434\u0456\u0431\u043D\u0438\u0439 \u043B\u0430\u0443\u043D\u0436 \u0443 \u043A\u0443\u0442\u043A\u0443"],["\u0414\u0438\u0432\u0430\u043D \u0434\u043E \u0432\u0456\u043A\u043D\u0430","\u043B\u0430\u0443\u043D\u0436 \u043D\u0430 \u043A\u0440\u0430\u0454\u0432\u0438\u0434, \u0434\u0432\u0430 \u043A\u0440\u0456\u0441\u043B\u0430"],["\u0414\u0432\u0430 \u0434\u0438\u0432\u0430\u043D\u0438","\u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438 \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u043E\u043B\u0438\u043A, \u0432\u0456\u043A\u043D\u043E \u044F\u043A \u0444\u043E\u043A\u0443\u0441"],["\u0420\u043E\u0431\u043E\u0447\u0438\u0439 \u043A\u0443\u0442","\u0434\u0438\u0432\u0430\u043D \u043F\u0456\u0434 \u0441\u0442\u0456\u043D\u043E\u044E + \u0441\u0442\u0456\u043B-\u043E\u0444\u0456\u0441 \u0431\u0456\u043B\u044F \u0432\u0456\u043A\u043D\u0430"],["\u041E\u0441\u0442\u0440\u0456\u0432 \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443","\u0457\u043C\u043E \u0437\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u043E\u043C, \u043B\u0430\u0443\u043D\u0436 \u0434\u043E \u0432\u0456\u043A\u043E\u043D"],["\u0413-\u043A\u0443\u0445\u043D\u044F, \u043F\u0456\u0432\u043E\u0441\u0442\u0440\u0456\u0432","\u0441\u0442\u0456\u0439\u043A\u0430 \u0437\u0430\u0432\u0435\u0440\u0442\u0430\u0454 \u0432\u043D\u0438\u0437, \u043E\u0431\u0456\u0434 \u0431\u0456\u043B\u044F \u0432\u0456\u043A\u043D\u0430"]],Ui=Cn==="raw",Ni=null,kf=!1,Xi=null,kA="none",go=Qe.get("season")||qe.get("season","auto"),o_="",H_=!1,eg=!1,Za=Qe.get("lamps")?Object.fromEntries(Qe.get("lamps").split(",").map(n=>[n,!0])):qe.get("lampSt",{})||{},Zf=n=>Za[n.id]!=null?!!Za[n.id]:n.ceil&&eg;function tg(){kf=!1;for(let n of Ri){let e=Zf(n);e&&(kf=!0),n.l.visible=e,n.l.intensity=e?n.power:0,n.bm&&n.bm.color.set(e?n.lit||16773846:n.dark||12171444),n.bm&&(n.bm.userData.lit=e),n.glow&&(n.glow.visible=e)}J_(),Un(!0)}function V_(n){let e=n.some(t=>{let i=Ri.find(s=>s.id===t);return i&&Zf(i)});for(let t of n)Za[t]=!e;qe.set("lampSt",Za),tg()}var bf={wall:Re.wall.color.getHex(),door:Re.door.color.getHex(),cabinet:Re.cabinet.color.getHex(),counter:Re.counter.color.getHex()},Tm=new Map;function G_(n,e){let t=e+":"+n.w.toFixed(2)+":"+n.h.toFixed(2);if(!Tm.has(t)){let i=e==="polished"||e==="concrete",s=Ff(e).clone();s.repeat.set(n.w*(i?.4:.7),n.h*(i?.4:.7)),s.needsUpdate=!0;let r="n:"+e;if(!cc[r]){let a=new Ws(no(Ff(e).image,e==="concrete"||e==="polished"?.6:1.1));a.wrapS=a.wrapT=qt,a.anisotropy=8,cc[r]=a}let o=cc[r].clone();o.repeat.copy(s.repeat),o.rotation=s.rotation,o.needsUpdate=!0,Tm.set(t,new it({map:s,normalMap:o,normalScale:new oe(.6,.6),roughness:e.startsWith("tile")?.22:e==="polished"?.32:e==="concrete"?.95:e==="stone"?.6:.5,envMapIntensity:e==="concrete"?.6:1}))}return Tm.get(t)}function ng(n,e=Tt){let t=e.floors[n.room];if(t&&gc[t])return t;let i=pa.find(s=>s.id===Cn);return Cn==="raw"?"concrete":i.wall?i.floors[n.room]||i.floors[n.as]||"oak":n.key}function Kf(){for(let n of za)n.m.material=G_(n,ng(n));Un()}function Cf(){let n=pa.find(i=>i.id===Cn);Ui=Cn==="raw";let e=!!n.wall;Kf(),wc.visible=!Ui||$s,rn.visible=!Ui&&!$s,$a.visible=qf.visible=!Ui;for(let i of T_)i.visible=!Ui;if(Ui)for(let i of Nr)i.inner&&!i.open&&E_(i);Re.wall.color.set(e?n.wall:bf.wall),Re.door.color.set(e?n.door:bf.door);for(let[i,s]of[[Re.counter,n.counter],[Re.door,n.door]]){let r=e?[13215612,9267786,12032632].includes(s):i===Re.door;r&&!i.map?Vi(i,"wood",.5):!r&&i.map&&(i.map=i.normalMap=null),i.needsUpdate=!0}Re.cabinet.color.set(e?n.cabinet:bf.cabinet),Re.counter.color.set(e?n.counter:bf.counter),Ni&&(un.remove(Ni),Ni.traverse(i=>{i.geometry&&!i.geometry.userData.cached&&i.geometry.dispose(),i.material&&i.material.userData.own&&(i.material.map&&i.material.map.dispose(),i.material.dispose())}),Ni=null);for(let i=hn.length-1;i>=0;i--)hn[i][4]===2&&hn.splice(i,1);e&&(Ni=Jx(n,be,hn,{canvasTex:ja,addWallAO:N_,addDepth:$f,layout:Rr}),Vn(Ni),Ni.visible=!$s,un.add(Ni)),E0(un),_m(un),O_();for(let i of Ri.splice(NA))un.remove(i.l);if(Xi&&(un.remove(Xi),Xi.traverse(i=>{i.geometry&&i.geometry.dispose()}),Xi=null),e){let i=go==="auto"?jy(we.m,we.d):go,s=Ni.userData.spots.slice();kA=i,Xi=Jy(i,{S:n,P:be,LAY:Rr,spots:s,solids:hn}),Vn(Xi),Xi.visible=!$s,un.add(Xi),E0(Xi),_m(Xi);for(let r of s){let o=new Ll(16765594,0,6,1.6);o.position.set(r.x,r.y,r.z),un.add(o),Ri.push(Object.assign({l:o},r))}}let t=Ri.map(i=>i.id+i.x.toFixed(2)+i.z.toFixed(2)).join();t!==o_&&(o_=t,Zy(be,bc,Ri)),Ri.forEach((i,s)=>{i.l.distance=Ky+s*.01,i.l.color.set(i.col||(e?n.lamp:16765594)),i.col||i.l.color.lerp(new Pe(16777215),["bath","wc","kitchen","closet"].includes(i.id)?.8:.5)}),c3(),H_&&tg(),ee("vFinish").textContent=n.short,ee("bFinish").classList.toggle("on",Cn!=="raw"),Qm()}function zA(){let n=ee("styles");if(!n.hidden){n.hidden=!0;return}let e=[["plan","\u042F\u043A \u0443 \u0437\u0430\u0431\u0443\u0434\u043E\u0432\u043D\u0438\u043A\u0430","\u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438\u0439 \u043F\u0435\u0440\u0435\u0434\u043F\u043E\u043A\u0456\u0439"],["closet","\u0417 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u043E\u044E","\u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u0430 \u0431\u0456\u043B\u044F \u043A\u0443\u0445\u043D\u0456, \u043F\u0440\u043E\u0445\u0456\u0434 114 \u0441\u043C"]];n.innerHTML='<div class="sec">\u041F\u043B\u0430\u043D\u0443\u0432\u0430\u043D\u043D\u044F</div>'+e.map(([t,i,s])=>`<button class="chip${t===Pr?" on":""}" data-layout="${t}"><b>${i}</b><span>${s}</span></button>`).join("")+`<div class="sec">\u0406\u043D\u0442\u0435\u0440'\u0454\u0440</div>`+pa.map(t=>`<button class="chip${t.id===Cn?" on":""}" data-id="${t.id}"><b>${t.name}</b><span>${t.sub}</span></button>`).join("")+'<div class="sec">\u0421\u0435\u0437\u043E\u043D\u043D\u0438\u0439 \u0434\u0435\u043A\u043E\u0440</div><div class="row2">'+bm.map(([t,i])=>`<button class="mini${t===go?" on":""}" data-season="${t}">${i}</button>`).join("")+'</div><div class="sec">\u0420\u043E\u0437\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043C\u0435\u0431\u043B\u0456\u0432</div>'+OA.map(([t,i],s)=>`<button class="chip${s===Rr?" on":""}" data-arr="${s}"><b>${t}</b><span>${i}</span></button>`).join(""),n.querySelectorAll("[data-layout]").forEach(t=>t.addEventListener("click",()=>{if(t.dataset.layout===Pr){n.hidden=!0;return}qe.set("layout",t.dataset.layout),location.reload()})),n.querySelectorAll(".chip[data-id]").forEach(t=>t.addEventListener("click",()=>{Cn=t.dataset.id,qe.set("look",Cn),Cf(),n.hidden=!0})),n.querySelectorAll("[data-season]").forEach(t=>t.addEventListener("click",()=>{go=t.dataset.season,qe.set("season",go);let i=bm.find(s=>s[0]===go);i[2]?(we.m=i[2][0],we.d=i[2][1],we.live=!1,ri()):go==="auto"&&(Object.assign(we,Va(),{live:!0}),ri()),(Cn==="raw"||Cn==="base")&&(Cn="scandi",qe.set("look",Cn)),Cf(),n.hidden=!0})),n.querySelectorAll("[data-arr]").forEach(t=>t.addEventListener("click",()=>{Rr=+t.dataset.arr,qe.set("arr",Rr),(Cn==="raw"||Cn==="base")&&(Cn="scandi",qe.set("look",Cn)),Cf(),n.hidden=!0})),n.hidden=!1}var HA=new Pe(13623534),VA=new Pe(15250570),GA=new Pe(922146),WA=new Pe(5214168),XA=new Pe(6123422),qA=new Pe(263694);function ri(){let n=vf(xf(we.y,we.m,we.d,we.h)),e=Ti?-20:n.el,t=vi.smoothstep(e,-6,12),i=GA.clone().lerp(VA,vi.smoothstep(e,-8,2)).lerp(HA,vi.smoothstep(e,2,18));Gt.background=i,Gt.fog?Gt.fog.color.copy(i):Gt.fog=new Su(i,60,160);let s=vi.smoothstep(e,-8,2),r=vi.smoothstep(e,2,18);yo.hor.value.copy(i),yo.top.value.copy(qA).lerp(XA,s).lerp(WA,r),yo.sunDir.value.copy(yf(n.az,n.el,we.orient)),yo.sunK.value=Ti?0:vi.smoothstep(n.el,-3,5);let o=ct==="walk",a=jm&&!Dr;Gt.environment!==(a?Fm:null)&&(Gt.environment=a?Fm:null),wr.intensity=o?.05+.08*t:.1+.5*t,Gt.environmentIntensity=o?.05+.12*t:.08+.3*t,mc.intensity=0,a||(wr.intensity=o?.1+.6*t:.2+.8*t),wr.groundColor.set(a?11050640:14078150),o&&!Ti&&(wr.intensity+=1.9*t,wr.groundColor.set(14735822),a&&(Gt.environmentIntensity+=.45*t)),!o&&!Ti&&(wr.intensity+=.95*t,wr.groundColor.set(14735822),a&&(Gt.environmentIntensity+=.2*t));for(let{L:c,w:u}of P_)c.intensity=Ti?0:(o?4:3)*u*t,c.visible=!Dr&&c.intensity>.02;uo.k.value=Ti?0:(o?1:.6)*t,t_(o?.22*t:.04*t);let l=Ti||e<-4;document.body.classList.toggle("night",l),Pn.intensity=e>0&&Pn.userData.full!==!1?2.8*vi.smoothstep(e,0,10):0,Pn.visible=Pn.intensity>.02,Pn.color.setHSL(.09,.9,.55+.4*vi.smoothstep(e,0,25)),Pn.position.copy(yf(n.az,Math.max(e,1),we.orient).multiplyScalar(45)).add(Pn.target.position),eg=Ti||e<2,H_=!0,Mc.visible=o||!Er,tg(),ee("bLight").classList.toggle("on",Ti),ee("vLight").textContent=Ti?"\u0412\u0435\u0447\u0456\u0440":"\u0414\u0435\u043D\u044C",ee("vSun").textContent=Wi(we.h),ee("bSun").title=we.d+" "+Nm[we.m],Rs.setSeason(we.m),ee("sunp").hidden||(ZA(n),ee("sunYear")&&(ee("sunYear").innerHTML=JA(),ee("sunYear").querySelectorAll("[data-m]").forEach(c=>c.onclick=()=>{we.m=+c.dataset.m,we.d=21,we.live=!1,QA(),ri(),uc()}))),ee("sunFacts")&&(ee("sunFacts").innerHTML=KA()),Un(!0)}var ig=[["\u041F\u043D",0],["\u041F\u043D\u0421\u0445",45],["\u0421\u0445",90],["\u041F\u0434\u0421\u0445",135],["\u041F\u0434",180],["\u041F\u0434\u0417\u0445",225],["\u0417\u0445",270],["\u041F\u043D\u0417\u0445",315]],a_=[["\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456",null],["\u0412\u0435\u0441\u043D\u0430",[3,20]],["\u041B\u0456\u0442\u043E",[6,15]],["\u041E\u0441\u0456\u043D\u044C",[9,15]],["\u0417\u0438\u043C\u0430",[0,20]]],Nm=["\u0441\u0456\u0447\u043D\u044F","\u043B\u044E\u0442\u043E\u0433\u043E","\u0431\u0435\u0440\u0435\u0437\u043D\u044F","\u043A\u0432\u0456\u0442\u043D\u044F","\u0442\u0440\u0430\u0432\u043D\u044F","\u0447\u0435\u0440\u0432\u043D\u044F","\u043B\u0438\u043F\u043D\u044F","\u0441\u0435\u0440\u043F\u043D\u044F","\u0432\u0435\u0440\u0435\u0441\u043D\u044F","\u0436\u043E\u0432\u0442\u043D\u044F","\u043B\u0438\u0441\u0442\u043E\u043F\u0430\u0434\u0430","\u0433\u0440\u0443\u0434\u043D\u044F"],$A=(n,e)=>Math.round((Date.UTC(2026,n,e)-Date.UTC(2026,0,1))/864e5)+1,YA=n=>{let e=new Date(Date.UTC(2026,0,n));return[e.getUTCMonth(),e.getUTCDate()]};function ZA(n){let e=_f(we.y,we.m,we.d,we.orient,Jm),t=ig.reduce((i,s)=>Math.abs((we.orient-s[1]+540)%360-180)<Math.abs((we.orient-i[1]+540)%360-180)?s:i)[0];ee("sunInfo").innerHTML=`\u0421\u0445\u0456\u0434 ${Wi(e.rise)} \xB7 \u0437\u0430\u0445\u0456\u0434 ${Wi(e.set)}<br>`+(e.from!=null?`\u041F\u0440\u044F\u043C\u0435 \u0441\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430\u0445: <b>${Wi(e.from)}\u2013${Wi(e.to)}</b>`:"\u0426\u044C\u043E\u0433\u043E \u0434\u043D\u044F \u043F\u0440\u044F\u043C\u0435 \u0441\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430 \u043D\u0435 \u043F\u043E\u0442\u0440\u0430\u043F\u043B\u044F\u0454")+`<br><small>\u0412\u0456\u043A\u043D\u0430 \u0434\u0438\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u043D\u0430 ${we.orient}\xB0 (${t}); \u0431\u0443\u0434\u0438\u043D\u043E\u043A \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438 \u2014 4 \u043F\u043E\u0432\u0435\u0440\u0445\u0438, ${we.gap} \u043C. \u0417\u0430\u0440\u0430\u0437 \u0441\u043E\u043D\u0446\u0435: \u0432\u0438\u0441\u043E\u0442\u0430 ${n.el.toFixed(0)}\xB0, \u0430\u0437\u0438\u043C\u0443\u0442 ${n.az.toFixed(0)}\xB0.</small>`}function KA(){let n=ig.reduce((i,s)=>Math.abs((we.orient-s[1]+540)%360-180)<Math.abs((we.orient-i[1]+540)%360-180)?s:i)[0],e=(i,s)=>`<div class="row"><span>${i}</span><b>${s}</b></div>`,t=(i,s)=>{let r=_f(we.y,i,s,we.orient,Jm);return r.from!=null?Wi(r.from)+"\u2013"+Wi(r.to):"\u043D\u0435\u043C\u0430\u0454"};return e("\u0412\u0456\u043A\u043D\u0430 \u0434\u0438\u0432\u043B\u044F\u0442\u044C\u0441\u044F",`${n}, ${we.orient}\xB0`)+e("\u041F\u043E\u0432\u0435\u0440\u0445","3-\u0439, \u22486,4 \u043C \u043D\u0430\u0434 \u0437\u0435\u043C\u043B\u0435\u044E")+e("\u0411\u0443\u0434\u0438\u043D\u043E\u043A \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438",`4 \u043F\u043E\u0432\u0435\u0440\u0445\u0438, \u2248${we.gap} \u043C`)+e("\u0421\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430\u0445 21 \u0447\u0435\u0440\u0432\u043D\u044F",t(5,21))+e("21 \u0431\u0435\u0440\u0435\u0437\u043D\u044F / 23 \u0432\u0435\u0440\u0435\u0441\u043D\u044F",t(2,21)+" / "+t(8,23))+e("21 \u0433\u0440\u0443\u0434\u043D\u044F",t(11,21))}var jA=["\u0421\u0456\u0447","\u041B\u044E\u0442","\u0411\u0435\u0440","\u041A\u0432\u0456","\u0422\u0440\u0430","\u0427\u0435\u0440","\u041B\u0438\u043F","\u0421\u0435\u0440","\u0412\u0435\u0440","\u0416\u043E\u0432","\u041B\u0438\u0441","\u0413\u0440\u0443"];function JA(){return jA.map((n,e)=>{let t=_f(we.y,e,21,we.orient,Jm),i=t.from!=null?t.to-t.from:0;return`<div data-m="${e}" class="${e===we.m?"on":""}"><span>${n}</span><i style="width:${Math.round(i/11*100)}%"></i><b>${t.from!=null?Wi(t.from)+"\u2013"+Wi(t.to):"\u043D\u0435\u043C\u0430\u0454"}</b></div>`}).join("")}function QA(){ee("sunp").hidden=!0}function uc(){let n=ee("sunp");if(!n.hidden){n.hidden=!0;return}ee("styles").hidden=!0;let e=Va();n.innerHTML=`<b class="ttl">\u0421\u043E\u043D\u0446\u0435 \u043D\u0430\u0434 \u041B\u044C\u0432\u043E\u0432\u043E\u043C</b>
    <div class="row2">${a_.map(([t,i],s)=>`<button class="mini${(i?i[0]===we.m&&i[1]===we.d:we.m===e.m&&we.d===e.d)?" on":""}" data-date="${s}">${t}</button>`).join("")}</div>
    <label class="lab">\u0414\u0430\u0442\u0430: <b id="sunD">${we.d} ${Nm[we.m]}</b></label>
    <input type="range" id="sunDay" min="1" max="365" step="1" value="${$A(we.m,we.d)}">
    <label class="lab">\u0427\u0430\u0441: <b id="sunT">${Wi(we.h)}</b> <button class="mini" id="sunNow">\u0417\u0430\u0440\u0430\u0437</button></label>
    <input type="range" id="sunH" min="4" max="22" step="0.0833" value="${we.h}">
    <label class="lab">\u041A\u0443\u0434\u0438 \u0434\u0438\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u0432\u0456\u043A\u043D\u0430</label>
    <div class="row2">${ig.map(([t,i])=>`<button class="mini${Math.abs(we.orient-i)<23?" on":""}" data-or="${i}">${t}</button>`).join("")}</div>
    <input type="range" id="sunO" min="0" max="359" step="1" value="${we.orient}">
    <label class="lab">\u0414\u043E \u0431\u0443\u0434\u0438\u043D\u043A\u0443 \u043D\u0430\u0432\u043F\u0440\u043E\u0442\u0438: <b id="sunGv">${we.gap} \u043C</b></label>
    <input type="range" id="sunG" min="12" max="50" step="1" value="${we.gap}">
    <div id="sunInfo" class="info"></div>
    <label class="lab">\u0421\u043E\u043D\u0446\u0435 \u0443 \u0432\u0456\u043A\u043D\u0430\u0445 \u043F\u0440\u043E\u0442\u044F\u0433\u043E\u043C \u0440\u043E\u043A\u0443</label>
    <div id="sunYear" class="year"></div>`,n.hidden=!1,n.querySelectorAll("[data-date]").forEach(t=>t.onclick=()=>{let i=a_[+t.dataset.date][1],s=Va();we.y=s.y,i?(we.m=i[0],we.d=i[1]):(we.m=s.m,we.d=s.d),we.live=!1,n.hidden=!0,ri(),uc()}),n.querySelectorAll("[data-or]").forEach(t=>t.onclick=()=>{we.orient=+t.dataset.or,qe.set("orient",we.orient),n.hidden=!0,ri(),uc()}),ee("sunDay").oninput=t=>{let[i,s]=YA(+t.target.value);we.m=i,we.d=s,we.live=!1,ee("sunD").textContent=s+" "+Nm[i],ri()},ee("sunH").oninput=t=>{we.h=+t.target.value,we.live=!1,ee("sunT").textContent=Wi(we.h),ri()},ee("sunO").oninput=t=>{we.orient=+t.target.value,qe.set("orient",we.orient),ri()},ee("sunG").oninput=t=>{we.gap=+t.target.value,qe.set("gap",we.gap),ee("sunGv").textContent=we.gap+" \u043C",k_(),ri()},ee("sunNow").onclick=()=>{Object.assign(we,Va(),{live:!0}),n.hidden=!0,ri(),uc()},ri()}setInterval(()=>{we.live&&(Object.assign(we,Va()),ri())},6e4);function jf(n){ct=n,qe.set("mode",n),document.body.classList.toggle("walking",n==="walk"),document.querySelectorAll("[data-mode]").forEach(e=>e.classList.toggle("on",e.dataset.mode===n)),ee("joy").hidden=n!=="walk",ee("bWalls").hidden=n==="walk",n==="plan"?(Ut.tx=Fr+.6,Ut.tz=be.depthWithBalcony/2-.3):n==="doll"&&(Ut.tx=Fr,Ut.tz=_c+.3),Qm(),T1(),ri(),h_&&Js(),h_&&Bi&&Ji()}function W_(){if(ct==="walk"?at.layers.enable(1):at.layers.disable(1),ct==="walk"){at.fov=70;let n=1.6+Math.sin(Be.bob)*.025;at.position.set(Be.x,n,Be.z);let e=Math.cos(Be.pitch);at.lookAt(Be.x+Math.sin(Be.yaw)*e,n+Math.sin(Be.pitch),Be.z-Math.cos(Be.yaw)*e)}else{let n=ct==="plan"?Math.PI/2-.001:Ut.pitch,e=ct==="plan"?0:Ut.yaw;at.fov=ct==="plan"?30:45;let t=ct==="plan"?X_():Ut.dist;at.position.set(Ut.tx+Math.sin(e)*Math.cos(n)*t,Math.sin(n)*t,Ut.tz+Math.cos(e)*Math.cos(n)*t),at.lookAt(Ut.tx,0,Ut.tz)}at.updateProjectionMatrix(),Qa.position.copy(at.position)}function X_(){let n=at.aspect,e=Math.tan(vi.degToRad(30/2));return Math.max((be.depthWithBalcony+2.4)/2/e,(be.width+3.2)/2/e/n)+Yt}var l_=.22;function Ga(n,e){if(n<-.05||e<-.05||n>be.width+.05||e>be.depthWithBalcony)return!0;for(let[t,i,s,r,o]of hn){if(o&&Ui)continue;let a=Math.max(t,Math.min(n,s)),l=Math.max(i,Math.min(e,r));if((n-a)**2+(e-l)**2<l_*l_)return!0}return!1}function c_(n,e){let t=Be.x+n,i=Be.z+e;Ga(t,i)?Ga(t,Be.z)?Ga(Be.x,i)||(Be.z=i):Be.x=t:(Be.x=t,Be.z=i)}var Ks=Dt.domElement,Cs=new Map,$i=null;Ks.addEventListener("pointerdown",n=>{Ks.setPointerCapture(n.pointerId),Cs.set(n.pointerId,{x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,t:performance.now()}),Ac()});Ks.addEventListener("pointermove",n=>{let e=Cs.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,i=n.clientY-e.y;if(Cs.size===1)ct==="walk"?(Be.yaw+=t*.005,Be.pitch=Math.max(-1.1,Math.min(1.1,Be.pitch-i*.004))):ct==="doll"?(Ut.yaw-=t*.006,Ut.pitch=Math.max(.25,Math.min(1.45,Ut.pitch+i*.004))):u_(t,i);else if(Cs.size===2&&ct!=="walk"){let[s,r]=[...Cs.values()],o=Math.hypot(s.x-r.x,s.y-r.y);e.x=n.clientX,e.y=n.clientY;let a=Math.hypot(s.x-r.x,s.y-r.y);ct==="doll"&&(Ut.dist=Math.max(4,Math.min(28,Ut.dist*o/Math.max(1,a)))),u_(t/2,i/2);return}e.x=n.clientX,e.y=n.clientY});function u_(n,e){let t=(ct==="plan"?X_():Ut.dist)*.0016,i=ct==="plan"?0:Ut.yaw,s=Math.sin(i),r=Math.cos(i);Ut.tx-=(r*n+s*e)*t,Ut.tz-=(-s*n+r*e)*t,Ut.tx=Math.max(-2,Math.min(be.width+2,Ut.tx)),Ut.tz=Math.max(-2,Math.min(be.depthWithBalcony+2,Ut.tz))}function e3(n){let e=Cs.get(n.pointerId);Cs.delete(n.pointerId),e&&performance.now()-e.t<300&&Math.hypot(n.clientX-e.sx,n.clientY-e.sy)<8&&t3(n.clientX,n.clientY),Un()}Ks.addEventListener("pointerup",e3);Ks.addEventListener("pointercancel",n=>Cs.delete(n.pointerId));Ks.addEventListener("wheel",n=>{Ut.dist=Math.max(4,Math.min(28,Ut.dist*(1+n.deltaY*.001))),Un()},{passive:!0});for(let n of["click","input","keydown","keyup"])addEventListener(n,()=>Un(!0),!0);window.resumeAll=()=>Un(!0);var Wa=ee("joy"),q_=ee("knob");Wa.addEventListener("pointerdown",n=>{n.stopPropagation(),Wa.setPointerCapture(n.pointerId);let e=Wa.getBoundingClientRect();$i={id:n.pointerId,cx:e.left+e.width/2,cy:e.top+e.height/2,x:0,y:0},Y_(n)});Wa.addEventListener("pointermove",n=>{$i&&$i.id===n.pointerId&&Y_(n)});var $_=()=>{$i=null,q_.style.transform=""};Wa.addEventListener("pointerup",$_);Wa.addEventListener("pointercancel",$_);function Y_(n){let e=n.clientX-$i.cx,t=n.clientY-$i.cy,i=Math.hypot(e,t),s=46;i>s&&(e*=s/i,t*=s/i),$i.x=e/s,$i.y=t/s,q_.style.transform=`translate(${e}px,${t}px)`}var qi=new Set,Z_={KeyW:"w",KeyA:"a",KeyS:"s",KeyD:"d"};addEventListener("keydown",n=>{n.ctrlKey||n.metaKey||n.altKey||/INPUT|TEXTAREA|SELECT/.test(n.target.tagName||"")||(n.key.startsWith("Arrow")&&ct==="walk"&&n.preventDefault(),qi.add(Z_[n.code]||n.key))});addEventListener("keyup",n=>qi.delete(Z_[n.code]||n.key));addEventListener("blur",()=>qi.clear());var Nn=new ca,Yi=new oe,vc=new ni(new I(0,1,0),0);function t3(n,e){if(Bi){C3(n,e);return}if(js){_3(n,e);return}if(RA(n,e))return;if(ct==="walk"){Yi.set(n/innerWidth*2-1,-(e/innerHeight)*2+1),Nn.setFromCamera(Yi,at);let s=new I;if(!Nn.ray.intersectPlane(vc,s)||s.distanceTo(at.position)>14)return;Be.goal={x:s.x,z:s.z,stuck:0},s3(s.x,s.z);return}Yi.set(n/innerWidth*2-1,-(e/innerHeight)*2+1),Nn.setFromCamera(Yi,at);let t=new I;if(!Nn.ray.intersectPlane(vc,t))return;let i=be.rooms.find(s=>s.rects.some(([r,o,a,l])=>t.x>=r&&t.x<=a&&t.z>=o&&t.z<=l));i&&i3(n,e,i,t)}var n3=null,ac=null;function i3(n,e,t,i){let s=ee("tip");n3=t,ac=i.clone();let r=qa.find(o=>o.name===t.name);s.innerHTML=`<b>${t.name}</b><span>${r.area.toFixed(2).replace(".",",")} \u043C\xB2</span><button id="goIn">\u0417\u0430\u0439\u0442\u0438 \u0441\u044E\u0434\u0438</button><div class="tl">${Ri.filter(o=>t.rects.some(([a,l,c,u])=>o.x>=a&&o.x<=c&&o.z>=l&&o.z<=u)).map(o=>`<button type="button" data-lamp="${o.id}"><i></i>${o.name}</button>`).join("")}</div>`,s.querySelectorAll("[data-lamp]").forEach(o=>{o.onclick=()=>V_([o.dataset.lamp])}),J_(),s.hidden=!1,s.style.left=Math.min(innerWidth-190,n+10)+"px",s.style.top=Math.max(10,e-90)+"px",ee("goIn").onclick=()=>{Ga(ac.x,ac.z)?(Be.x=t.label[0],Be.z=t.label[1]):(Be.x=ac.x,Be.z=ac.z),Be.yaw=Math.PI,Be.pitch=-.05,Ac(),jf("walk")}}function Ac(){ee("tip").hidden=!0}var Mo=new _e(new Ou(.16,.22,32),new sn({color:13202234,transparent:!0,opacity:.85,depthWrite:!1}));Mo.rotation.x=-Math.PI/2;Mo.visible=!1;Gt.add(Mo);function s3(n,e){Mo.position.set(n,.02,e),Mo.visible=!0}function hc(){Mo.visible=!1}var Ar=ee("minimap"),vn=Ar.getContext("2d"),Ka=8;function K_(){let n=Ar.getBoundingClientRect();return{w:n.width,h:n.height,k:Math.min((n.width-Ka*2)/(be.width+.6),(n.height-Ka*2)/(be.depthWithBalcony+.6))}}function r3(){let n=ct==="walk";if(Ar.hidden=!n,!n)return;let{w:e,h:t,k:i}=K_(),s=Math.min(2,devicePixelRatio||1);Ar.width!==Math.round(e*s)&&(Ar.width=Math.round(e*s),Ar.height=Math.round(t*s)),vn.setTransform(s,0,0,s,0,0),vn.clearRect(0,0,e,t);let r=Ka+.3*i,o=Ka+.3*i,a=h=>r+h*i,l=h=>o+h*i;for(let h of be.rooms)for(let[d,g,x,p]of h.rects){let m=Be.x>=d&&Be.x<=x&&Be.z>=g&&Be.z<=p;vn.fillStyle=m?"rgba(201,115,58,.28)":"rgba(255,255,255,.55)",vn.fillRect(a(d),l(g),(x-d)*i,(p-g)*i)}vn.fillStyle="#3a3f4a";for(let[h,d,g,x,p]of hn)p||vn.fillRect(a(h),l(d),Math.max(1,(g-h)*i),Math.max(1,(x-d)*i));let c=a(Be.x),u=l(Be.z),f=Be.yaw;vn.fillStyle="rgba(201,115,58,.35)",vn.beginPath(),vn.moveTo(c,u),vn.arc(c,u,26,f-Math.PI/2-.6,f-Math.PI/2+.6),vn.closePath(),vn.fill(),vn.fillStyle="#c9733a",vn.beginPath(),vn.arc(c,u,5,0,7),vn.fill(),vn.strokeStyle="#fff",vn.lineWidth=2,vn.stroke(),Be.goal&&(vn.strokeStyle="#c9733a",vn.beginPath(),vn.arc(a(Be.goal.x),l(Be.goal.z),4,0,7),vn.stroke())}Ar.addEventListener("pointerdown",n=>{n.stopPropagation();let e=Ar.getBoundingClientRect(),{k:t}=K_(),i=(n.clientX-e.left-Ka)/t-.3,s=(n.clientY-e.top-Ka)/t-.3;for(let r=0;r<1;r+=.05)for(let o=0;o<12;o++){let a=i+Math.cos(o*.52)*r,l=s+Math.sin(o*.52)*r;if(!Ga(a,l)){Be.x=a,Be.z=l,Be.goal=null,hc(),Un();return}}});var fc=n=>n.toFixed(2).replace(".",","),j_=[],Jf=new gt;Jf.visible=!1;Gt.add(Jf);var o3=new Al({color:13202234});function dc(n,e,t){let i=[n,e];if(t)for(let r of[n,e])i.push(r.clone().add(t),r.clone().sub(t));let s=new St().setFromPoints(i.length>2?[n,e,i[2],i[3],i[4],i[5]]:i);Jf.add(new Pu(s,o3))}function _o(n,e,t){let i=document.createElement("div");i.className="tag "+t,i.innerHTML=e,ee("tags").appendChild(i),j_.push({pos:n,el:i,kind:t})}for(let n of be.rooms){let[e,t,i,s]=n.rects[0],r=.03;if(dc(new I(e+.05,r,t+.25),new I(i-.05,r,t+.25),new I(0,0,.08)),_o(new I((e+i)/2,r,t+.25),fc(i-e)+" \u043C","dims"),dc(new I(e+.25,r,t+.05),new I(e+.25,r,s-.05),new I(.08,0,0)),_o(new I(e+.25,r,(t+s)/2),fc(s-t)+" \u043C","dims"),n.name!=="\u0411\u0430\u043B\u043A\u043E\u043D"){let o=i-.3,a=s-.3;dc(new I(o,0,a),new I(o,Yt,a),new I(.08,0,0)),_o(new I(o,Yt/2,a),"\u0441\u0442\u0435\u043B\u044F "+fc(Yt)+" \u043C","dims")}}for(let n of be.walls)for(let e of n.holes||[]){let t=e.type==="win"||e.type==="fixed",i=t||e.type==="balcony"?be.winTop:2.1,s=t?be.winSill:0,r=(n.t1+n.t2)/2,o=n.ext?n.t1>1?-.1:.1:0,a=(c,u)=>n.axis==="x"?new I(c,u,r+o*1.5):new I(r+o*1.5,u,c);dc(a(e.a+.02,i+.06),a(e.b-.02,i+.06),new I(0,.05,0)),dc(a(e.a+.12,s),a(e.a+.12,i),n.axis==="x"?new I(.05,0,0):new I(0,0,.05));let l=e.type==="door"?n.ext?"\u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0432\u0435\u0440\u0456":"\u0434\u0432\u0435\u0440\u0456":e.type==="balcony"?"\u0431\u0430\u043B\u043A\u043E\u043D\u043D\u0456 \u0434\u0432\u0435\u0440\u0456":"\u0432\u0456\u043A\u043D\u043E";_o(a((e.a+e.b)/2,i+.14),`${l} ${fc(e.b-e.a)} \xD7 ${fc(i-s)} \u043C`,"dims")}for(let n of be.power){let e=$m[n.k],[t,i]=Sc[n.f];_o(new I(n.x+t*.12,e.h+.08,n.z+i*.12),`${e.name.replace("\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E","\u0420\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E")} \xB7 <b>${e.note}</b>`,"elec")}for(let n of Nf){let[e,t]=Sc[n.f];_o(new I(n.x+e*.1,n.h+.02,n.z+t*.1),`<b>${n.no}</b><span> ${n.name}, ${Math.round(n.h*100)} \u0441\u043C</span>`,"elec new")}_o(new I(7.57,1.95,.15),"\u0429\u0438\u0442\u043E\u043A \xB7 <b>160 \u0441\u043C</b>","elec");var Xa=new ca,a3=0,Zi=null;function l3(n){let e=ct==="walk"&&(n||a3++%8===0);e&&!Zi&&(Zi=[],di.traverse(t=>{t.isMesh&&t.material!==Re.glass&&Zi.push(t)}));for(let t of j_){if(!(t.kind==="dims"?Oa:$s&&(ct==="walk"||t.kind==="elec new"))){t.el.style.display="none";continue}let s=t.pos.distanceTo(at.position);if(ct==="walk"&&s>7){t.el.style.display="none";continue}if(e&&(Xa.set(at.position,t.pos.clone().sub(at.position).normalize()),Xa.far=s-.2,t.hid=Xa.intersectObjects(Zi,!1).length>0),ct==="walk"&&t.hid){t.el.style.display="none";continue}if(En.copy(t.pos).project(at),En.z>1||Math.abs(En.x)>1.1||Math.abs(En.y)>1.1){t.el.style.display="none";continue}t.el.style.display="",t.el.style.transform=`translate(${(En.x+1)/2*innerWidth}px,${(1-En.y)/2*innerHeight}px) translate(-50%,-50%)`}}var Um=[];function c3(){let n=ee("chips");n.innerHTML="",Um=[];let e=new Set,t=(i,s,r)=>{let o=s.map(l=>Ri.find(c=>c.id===l)).filter(Boolean);if(!o.length)return;let a=document.createElement("div");a.className="chipbox",a.style.display="none";for(let l of o){let c=document.createElement("button");c.type="button",c.dataset.lamp=l.id,c.innerHTML="<i></i>",c.append(l.name),c.onclick=()=>V_([l.id]),a.append(c)}n.append(a),Um.push({el:a,pos:i,far:r,hid:!1})};for(let i of Zm){let[s,r]=Sc[i.f];t(new I(i.x+s*.06,i.y+.16,i.z+r*.06),i.keys,3.4)}for(let i of Ri)i.ceil||t(new I(i.x,i.y+(i.up||.22),i.z),[i.id],2.9)}function J_(){document.querySelectorAll("[data-lamp]").forEach(n=>{let e=Ri.find(i=>i.id===n.dataset.lamp),t=!!e&&Zf(e);n.classList.toggle("on",t),n.setAttribute("aria-pressed",t)})}var Em=new ca;function u3(){let n=ct==="walk"&&!js&&!Bi&&!In&&!$s;n&&!Zi&&(Zi=[],di.traverse(e=>{e.isMesh&&e.material!==Re.glass&&Zi.push(e)}));for(let e of Um){let t=n,i=t?e.pos.distanceTo(at.position):9;if(t=t&&i<e.far,t&&(En.copy(e.pos).project(at),t=En.z<1&&Math.abs(En.x)<.95&&Math.abs(En.y)<.95),t){let s=(En.x+1)/2*innerWidth,r=(1-En.y)/2*innerHeight;Em.set(at.position,e.pos.clone().sub(at.position).normalize()),Em.far=i-.1,t=!Em.intersectObjects(Zi,!1).length,t&&(e.el.style.transform=`translate(${Math.min(innerWidth-70,Math.max(70,s))}px,${r}px) translate(-50%,-50%)`)}e.el.style.display=t?"":"none"}}var Q_="tape."+Pr,h_=!0,Ys=new gt;Gt.add(Ys);var h3=(()=>{let n=document.createElement("canvas");n.width=64,n.height=16;let e=n.getContext("2d");e.fillStyle="#f3c623",e.fillRect(0,0,64,16),e.fillStyle="#1e2128",e.fillRect(0,0,3,16),e.fillRect(32,0,2,7);let t=new Ws(n);return t.wrapS=qt,t.colorSpace=_n,t.anisotropy=8,t})(),e1=new sn({color:13202234}),t1=new sn({color:13202234,transparent:!0,opacity:.35,depthTest:!1}),n1=new si(1,16,10),i1=new _t(1,1,1,10,1,!0),js=!1,Qn=null,oi=[],s1="area."+Pr,Cr=Qe.get("tmode")||qe.get("tapeKind","line"),ai=[],yn=[],r1=new sn({color:15975971,transparent:!0,opacity:.32,depthWrite:!1,side:yt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Ts=[],xo=n=>Math.round(n*100);function o1(){let n=[],e=t=>{for(let i=t;i;i=i.parent)if(!i.visible)return!1;return!0};return Gt.traverse(t=>{if(!t.isMesh||t===Qa||t===Mo||t.parent===Ys||Ys.children.includes(t.parent))return;let i=t.material;!i||Array.isArray(i)||i.isShaderMaterial||i.depthWrite===!1||i.transparent&&i.opacity<.2&&i!==Re.glass||!t.layers.test(at.layers)||!e(t)||n.push(t)}),n}function f3(n,e){Yi.set(n/innerWidth*2-1,-(e/innerHeight)*2+1),Nn.setFromCamera(Yi,at),Nn.layers.mask=at.layers.mask&-5;let t=Nn.intersectObjects(o1(),!1).find(s=>s.distance>.05&&s.distance<60);if(Nn.layers.set(0),!t){let s=new I;return Nn.ray.intersectPlane(vc,s)?s:null}let i=t.point.clone();return t.face&&i.add(t.face.normal.clone().transformDirection(t.object.matrixWorld).multiplyScalar(.012)),i}function d3(n,e){let t=e.clone().sub(n),i=t.length();if(i<.001)return e;for(let s of["x","y","z"])if(Math.abs(t[s])/i>Math.cos(vi.degToRad(7))){let r=n.clone();return r[s]=e[s],r}return e}function p3(n,e){let t=e.clone().sub(n),i=t.length(),s=[],r=`<b>${xo(i)} \u0441\u043C</b>`,o=Math.hypot(t.x,t.z),a=Math.abs(t.y);return o>.03&&a>.03?s.push(`\u2194 ${xo(o)}`,`\u2195 ${xo(a)}`):Math.abs(t.x)>.03&&Math.abs(t.z)>.03&&s.push(`${xo(Math.abs(t.x))} \xD7 ${xo(Math.abs(t.z))}`),r+(s.length?`<small>${s.join(" \xB7 ")}</small>`:"")}function zf(n,e,t){let i=new gt,s=n.distanceTo(e),r=ct==="walk"?.008:.018;if(s>.005){let o=t?t1:new sn({map:h3.clone()});t||(o.map.needsUpdate=!0,o.map.repeat.set(1,s/.1),o.map.rotation=Math.PI/2,o.map.center.set(.5,.5));let a=new _e(i1,o);a.scale.set(r,s,r),a.position.copy(n).lerp(e,.5),a.quaternion.setFromUnitVectors(new I(0,1,0),e.clone().sub(n).normalize()),a.renderOrder=20,i.add(a)}for(let o of s>.005?[n,e]:[n]){let a=new _e(n1,e1);a.scale.setScalar(r*2.4),a.position.copy(o),a.renderOrder=21,i.add(a)}return i}function m3(n){n.g.traverse(e=>{e.geometry&&e.geometry!==n1&&e.geometry!==i1&&e.geometry.dispose(),e.material&&e.material!==e1&&e.material!==t1&&e.material!==r1&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),Ys.remove(n.g),n.el&&n.el.remove()}var Bm=n=>n.toFixed(2).replace(".",","),g3=n=>(Math.round(n*100)/100).toFixed(2).replace(".",",");function Hf(n){let e=0;for(let t=0;t<n.length;t++){let[i,s]=n[t],[r,o]=n[(t+1)%n.length];e+=i*o-r*s}return Math.abs(e)/2}function x3(n,e){let t=0;for(let i=0;i<n.length-(e?0:1);i++){let[s,r]=n[i],[o,a]=n[(i+1)%n.length];t+=Math.hypot(o-s,a-r)}return t}function v3(n){let e=0,t=0,i=0;for(let s=0;s<n.length;s++){let[r,o]=n[s],[a,l]=n[(s+1)%n.length],c=r*l-a*o;e+=c,t+=(r+a)*c,i+=(o+l)*c}return Math.abs(e)<1e-4?n.reduce((s,r)=>[s[0]+r[0]/n.length,s[1]+r[1]/n.length],[0,0]):[t/(3*e),i/(3*e)]}var Om=.03,Mf=([n,e])=>new I(n,Om,e);function f_(n,e){let t=new gt,i=[];if(e&&n.length>=3){let l=new hr(n.map(([u,f])=>new oe(u,-f))),c=new _e(new ku(l),r1);c.rotation.x=-Math.PI/2,c.position.y=Om-.008,c.renderOrder=19,t.add(c)}let s=e?n.length:n.length-1;for(let l=0;l<s;l++){let c=Mf(n[l]),u=Mf(n[(l+1)%n.length]);if(t.add(zf(c,u,!e)),e&&c.distanceTo(u)>.3){let f=document.createElement("div");f.className="tag tape edge",f.textContent=`${xo(c.distanceTo(u))}`,ee("tags").appendChild(f),i.push({g:new gt,el:f,mid:c.clone().lerp(u,.5)})}}if(!e)for(let l of n)t.add(zf(Mf(l),Mf(l),!0));let r=null;e&&(r=document.createElement("div"),r.className="tag tape area",r.innerHTML=`<b>${Bm(Hf(n))} \u043C\xB2</b><small>\u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440 ${g3(x3(n,!0))} \u043C</small>`,ee("tags").appendChild(r));let[o,a]=e?v3(n):n[n.length-1];return i.unshift({g:t,el:r,mid:new I(o,Om+.05,a)}),i}var wf=null;function y3(n,e,t){if(!wf){wf=[];for(let o of be.rooms)for(let[a,l,c,u]of o.rects)wf.push([a,l],[c,l],[a,u],[c,u])}let i=ct==="walk"?.12:.2,s=null,r=i;for(let o of wf){let a=Math.hypot(o[0]-n,o[1]-e);a<r&&(r=a,s=o)}if(s)return[s[0],s[1]];if(t){let o=n-t[0],a=e-t[1],l=Math.hypot(o,a),c=Math.cos(vi.degToRad(7));if(l>.01&&Math.abs(o)/l>c)return[n,t[1]];if(l>.01&&Math.abs(a)/l>c)return[t[0],e]}return[n,e]}function a1(n,e){Yi.set(n/innerWidth*2-1,-(e/innerHeight)*2+1),Nn.setFromCamera(Yi,at);let t=new I;if(!Nn.ray.intersectPlane(vc,t)||t.distanceTo(at.position)>40)return;let i=yn[0];if(yn.length>=3&&Math.hypot(t.x-i[0],t.z-i[1])<(ct==="walk"?.2:.3)){sg();return}let s=y3(t.x,t.z,yn[yn.length-1]).map(o=>+o.toFixed(3)),r=yn[yn.length-1];r&&Math.hypot(s[0]-r[0],s[1]-r[1])<.03||(yn.push(s),Js())}function sg(){yn.length>=3&&Hf(yn)>.01&&(ai.push(yn),ai.length>8&&ai.shift()),yn=[],Js()}function l1(n){Cr=n,Qn=null,yn=[],qe.set("tapeKind",n),Js()}function Js(){for(;Ts.length;)m3(Ts.pop());for(let n of oi){let e=new I(...n.a),t=new I(...n.b),i=document.createElement("div");i.className="tag tape",i.innerHTML=p3(e,t),ee("tags").appendChild(i),Ts.push({g:zf(e,t),el:i,mid:e.clone().lerp(t,.5)}),Ys.add(Ts[Ts.length-1].g)}for(let n of ai)for(let e of f_(n,!0))Ys.add(e.g),Ts.push(e);if(yn.length)for(let n of f_(yn,!1))Ys.add(n.g),Ts.push(n);if(Qn){let n={g:zf(Qn,Qn,!0),el:null,mid:Qn};Ys.add(n.g),Ts.push(n)}qe.set(Q_,oi),qe.set(s1,ai),b3(),Un()}function _3(n,e){if(Cr==="area"){a1(n,e);return}let t=f3(n,e);if(t){if(ct==="plan"&&(t.y=.015),!Qn)Qn=t;else{let i=d3(Qn,t);i.distanceTo(Qn)>.02&&(oi.push({a:Qn.toArray().map(s=>+s.toFixed(3)),b:i.toArray().map(s=>+s.toFixed(3))}),oi.length>12&&oi.shift()),Qn=null}Js()}}function b3(){let n=ee("tapebar");if(n.hidden=!js,!js)return;if(ee("tapebar").querySelectorAll("[data-tk]").forEach(t=>t.classList.toggle("on",t.dataset.tk===Cr)),ee("tapeClear").hidden=oi.length+ai.length<2,ee("tapeClose").hidden=!(Cr==="area"&&yn.length>=3),Cr==="area"){let t=ai[ai.length-1],i=yn.length;ee("tapeMsg").innerHTML=i>=3?`\u0423\u0436\u0435 <b>${Bm(Hf(yn))} \u043C\xB2</b> \xB7 \u0442\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043F\u0435\u0440\u0448\u043E\u0457 \u0442\u043E\u0447\u043A\u0438, \u0449\u043E\u0431 \u0437\u0430\u043C\u043A\u043D\u0443\u0442\u0438`:i?`\u0422\u043E\u0447\u043E\u043A: ${i} \xB7 \u0442\u043E\u0440\u043A\u0430\u0439\u0442\u0435\u0441\u044F <b>\u043D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0445 \u043A\u0443\u0442\u0456\u0432</b>`:t?`\u041E\u0441\u0442\u0430\u043D\u043D\u044F \u043F\u043B\u043E\u0449\u0430: <b>${Bm(Hf(t))} \u043C\xB2</b> \xB7 \u043E\u0431\u0432\u0435\u0434\u0456\u0442\u044C \u0449\u0435`:"\u0422\u043E\u0440\u043A\u0430\u0439\u0442\u0435\u0441\u044F <b>\u043A\u0443\u0442\u0456\u0432</b> \u043D\u0430 \u043F\u0456\u0434\u043B\u043E\u0437\u0456 \u2014 \u043E\u0431\u0432\u0435\u0434\u0456\u0442\u044C \u0434\u0456\u043B\u044F\u043D\u043A\u0443",ee("tapeUndo").hidden=!ai.length&&!i;return}let e=oi[oi.length-1];ee("tapeMsg").innerHTML=Qn?"\u0422\u0435\u043F\u0435\u0440 \u0442\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F <b>\u0434\u0440\u0443\u0433\u043E\u0457 \u0442\u043E\u0447\u043A\u0438</b>":e?`\u041E\u0441\u0442\u0430\u043D\u043D\u0456\u0439 \u0432\u0438\u043C\u0456\u0440: <b>${xo(new I(...e.a).distanceTo(new I(...e.b)))} \u0441\u043C</b> \xB7 \u0442\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F, \u0449\u043E\u0431 \u043C\u0456\u0440\u044F\u0442\u0438 \u0449\u0435`:"\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F <b>\u043F\u0435\u0440\u0448\u043E\u0457 \u0442\u043E\u0447\u043A\u0438</b> \u2014 \u0441\u0442\u0456\u043D\u0438, \u043F\u0456\u0434\u043B\u043E\u0433\u0438 \u0447\u0438 \u043C\u0435\u0431\u043B\u0456\u0432",ee("tapeUndo").hidden=!oi.length&&!Qn}function el(n){n&&Bi&&Cc(!1),js=n,ee("bTape").classList.toggle("on",n),n||(Qn=null,yn.length>=3&&sg(),yn=[]),Ac(),Js(),document.body.classList.toggle("taping",n)}function M3(){let n=js||oi.length||ai.length;Ys.visible=!!n;let e=[];for(let t=Ts.length-1;t>=0;t--){let i=Ts[t];if(!i.el)continue;if(!n){i.el.style.display="none";continue}if(ct==="walk"){Zi||(Zi=[],di.traverse(c=>{c.isMesh&&c.material!==Re.glass&&Zi.push(c)}));let l=i.mid.distanceTo(at.position);if(Xa.set(at.position,i.mid.clone().sub(at.position).normalize()),Xa.far=l-.05,l>10||Xa.intersectObjects(Zi,!1).length){i.el.style.display="none";continue}}if(En.copy(i.mid).project(at),En.z>1||Math.abs(En.x)>1.1||Math.abs(En.y)>1.1){i.el.style.display="none";continue}i.el.style.display="";let s=i.el.offsetWidth||70,r=i.el.offsetHeight||34,o=(En.x+1)/2*innerWidth,a=(1-En.y)/2*innerHeight-r*1.3;for(let l=0;l<8;l++){let c=e.find(u=>Math.abs(u.x-o)<(u.w+s)/2+4&&Math.abs(u.y-a)<(u.h+r)/2+3);if(!c)break;a=c.y+(c.h+r)/2+4}e.push({x:o,y:a,w:s,h:r}),i.el.style.transform=`translate(${o-s/2}px,${a-r/2}px)`}}ee("bTape").addEventListener("click",()=>el(!js));ee("tapeUndo").addEventListener("click",()=>{Cr==="area"?yn.length?yn.pop():ai.pop():Qn?Qn=null:oi.pop(),Js()});ee("tapeClose").addEventListener("click",sg);ee("tapebar").querySelectorAll("[data-tk]").forEach(n=>n.addEventListener("click",()=>l1(n.dataset.tk)));ee("tapeClear").addEventListener("click",()=>{oi=[],Qn=null,ai=[],yn=[],Js()});ee("tapeDone").addEventListener("click",()=>el(!1));try{oi=(qe.get(Q_,[])||[]).filter(n=>n&&n.a&&n.b&&n.a.length===3&&n.b.length===3)}catch{oi=[]}var c1=n=>Array.isArray(n)&&n.length>=3&&n.every(e=>Array.isArray(e)&&e.length===2&&e.every(isFinite));try{ai=(qe.get(s1,[])||[]).filter(c1)}catch{ai=[]}Qe.get("area")&&(ai=Qe.get("area").split(";").map(n=>{let e=n.split(",").map(Number),t=[];for(let i=0;i+1<e.length;i+=2)t.push([e[i],e[i+1]]);return t}).filter(c1));if(Qe.get("apts")){let n=Qe.get("apts").split(",").map(Number);for(let e=0;e+1<n.length;e+=2)isFinite(n[e])&&isFinite(n[e+1])&&yn.push([n[e],n[e+1]])}Cr!=="area"&&(Cr="line");Qe.get("tape")&&(oi=Qe.get("tape").split(";").map(n=>n.split(",").map(Number)).filter(n=>n.length===6&&n.every(isFinite)).map(n=>({a:n.slice(0,3),b:n.slice(3)})));var Qf=[["\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456",null],["\u041C\u043E\u043B\u043E\u043A\u043E",16052454],["\u041B\u044C\u043E\u043D",15129284],["\u041F\u0456\u0441\u043E\u043A",14205084],["\u041F\u0443\u0434\u0440\u0430",15124413],["\u0422\u0435\u0440\u0430\u043A\u043E\u0442\u0430",12546128],["\u0413\u0456\u0440\u0447\u0438\u0446\u044F",13804611],["\u0428\u0430\u0432\u043B\u0456\u044F",11780003],["\u041E\u043B\u0438\u0432\u043A\u0430",8883299],["\u0421\u043C\u0430\u0440\u0430\u0433\u0434",3103308],["\u041C\u2019\u044F\u0442\u0430",13492436],["\u041D\u0435\u0431\u043E",13031397],["\u0406\u043D\u0434\u0438\u0433\u043E",4020344],["\u041B\u0430\u0432\u0430\u043D\u0434\u0430",13156312],["\u0413\u0440\u0430\u0444\u0456\u0442",4869458]],rg=[["\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456",null],["\u0414\u0443\u0431","oak"],["\u0421\u0432\u0456\u0442\u043B\u0438\u0439 \u0434\u0443\u0431","light"],["\u042F\u0441\u0435\u043D","ash"],["\u0422\u0435\u043F\u043B\u0438\u0439 \u0434\u0443\u0431","oakWarm"],["\u0413\u043E\u0440\u0456\u0445","walnut"],["\u0422\u0435\u043C\u043D\u0438\u0439 \u0433\u043E\u0440\u0456\u0445","walnutDark"],["\u042F\u043B\u0438\u043D\u043A\u0430","herring"],["\u041C\u0456\u043A\u0440\u043E\u0446\u0435\u043C\u0435\u043D\u0442","polished"],["\u0421\u0442\u044F\u0436\u043A\u0430","concrete"],["\u041A\u0430\u043C\u0456\u043D\u044C","stone"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0431\u0456\u043B\u0430","tileWhite"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0441\u0456\u0440\u0430","tile"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u043F\u0456\u0441\u043E\u043A","tileSand"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0437\u0435\u043B\u0435\u043D\u0430","tileGreen"],["\u041F\u043B\u0438\u0442\u043A\u0430 \u0433\u0440\u0430\u0444\u0456\u0442","tileDark"]],w3=[["\u0411\u0456\u043B\u0430",null],...Qf.slice(1)],Bi=!1,bt="walls",vo={walls:7,floors:7,acc:5,ceil:11},Xn=null,Ai=+qe.get("patBrush",0)||0;Qe.get("pat")!=null&&(Ai=+Qe.get("pat")||0);Ai>=0&&Ai<Ya.length||(Ai=0);function S3(n){let e=new Pe().setHex(n);return .2126*e.r+.7152*e.g+.0722*e.b>.16?e.multiplyScalar(.7):e.lerp(new Pe(1,1,1),.3),"#"+e.getHexString()}function pc(n,e){let t=Ps(e),i=S3(e);if(!n)return"background:"+t;if(n===1)return`background:repeating-linear-gradient(90deg,${t} 0 4px,${i} 4px 9px)`;if(n===2)return`background:radial-gradient(${i} 28%,transparent 34%) 0 0/8px 8px,radial-gradient(${i} 28%,transparent 34%) 4px 4px/8px 8px,${t}`;if(n===3)return`background:repeating-linear-gradient(55deg,transparent 0 5px,${i} 5px 6px),repeating-linear-gradient(-55deg,transparent 0 5px,${i} 5px 6px),${t}`;if(n===4)return`background:linear-gradient(90deg,${i} 1.2px,transparent 1.2px) 0 0/8px 8px,linear-gradient(${i} 1.2px,transparent 1.2px) 0 0/8px 8px,${t}`;let s=`<svg xmlns='http://www.w3.org/2000/svg' width='9' height='14'><path d='M4.5 0q3 3.5 0 7t0 7' fill='none' stroke='${i}' stroke-width='1.3'/></svg>`;return`background:url(data:image/svg+xml,${encodeURIComponent(s).replace(/'/g,"%27")}) 0 0/9px 14px,${t}`}var u1=n=>n==="floors"?rg:n==="ceil"?w3:Qf,Ps=n=>"#"+n.toString(16).padStart(6,"0"),yc=(n,e)=>be.rooms.find(t=>t.rects.some(([i,s,r,o])=>n>=i&&n<=r&&e>=s&&e<=o));function tl(){h1(Tt,Bf,Of,qn.a.value,qn.b.value),qn.n.value=Tt.acc.length,bo.needsUpdate=Ur.needsUpdate=!0,Un()}function h1(n,e,t,i,s){let r=n.pat||{};for(let[a,l,c]of[[e,n.walls,[0]],[t,n.ceil,[.12,0]]]){a.fill(0);for(let u of c)for(let f of be.rooms){let h=l[f.name];if(typeof h!="number")continue;let d=h>>16&255,g=h>>8&255,x=h&255,p=255-(l===n.walls&&r[f.name]||0);for(let[m,_,v,y]of f.rects){let w=Math.max(0,Math.floor((m-u-Wt.x0)*Tr)),S=Math.min(Ki,Math.ceil((v+u-Wt.x0)*Tr)),T=Math.max(0,Math.floor((_-u-Wt.z0)*Tr)),A=Math.min(Is,Math.ceil((y+u-Wt.z0)*Tr));for(let b=T;b<A;b++)for(let M=w;M<S;M++){if(u&&yc(Wt.x0+(M+.5)/Tr,Wt.z0+(b+.5)/Tr))continue;let R=(b*Ki+M)*4;a[R]=d,a[R+1]=g,a[R+2]=x,a[R+3]=p}}}}let o=new Pe;n.acc.forEach((a,l)=>{o.setHex(a.col),i[l].set(a.ax==="x"?1:0,a.c,a.a,a.b),s[l].set(o.r,o.g,o.b,a.s)})}var km=n=>n.toFixed(2).replace(".",",");function T3(n){if(!n||!n.face||n.object.material!==Re.wall&&n.object.material!==Re.ext)return null;let e=n.face.normal.clone().transformDirection(n.object.matrixWorld);if(Math.abs(e.y)>.3)return null;let t=Math.abs(e.x)>Math.abs(e.z)?"x":"z",i=Math.sign(t==="x"?e.x:e.z)||1,s=t==="x"?n.point.x:n.point.z,r=s+i*.08,o=t==="x"?n.point.z:n.point.x,a=f=>t==="x"?yc(r,f):yc(f,r),l=a(o);if(!l||l.name==="\u0411\u0430\u043B\u043A\u043E\u043D")return null;let c=o,u=o;for(;c>-.4&&a(c-.02)===l;)c-=.02;for(;u<11.5&&a(u+.02)===l;)u+=.02;return{ax:t,c:+s.toFixed(3),s:i,a:+(c-.03).toFixed(3),b:+(u+.03).toFixed(3),room:l.name}}var E3=(n,e)=>n.ax===e.ax&&n.s===e.s&&Math.abs(n.c-e.c)<.03&&n.a<e.b&&e.a<n.b;function A3(n){let e=T3(n);if(!e){Xn={tab:"acc",miss:!0},Ji();return}let[t,i]=Qf[vo.acc];Tt.acc=Tt.acc.filter(s=>!E3(s,e)),i!=null&&(e.col=i,Tt.acc.push(e),Tt.acc.length>Zs&&Tt.acc.shift()),Xn={room:e.room,tab:"acc",name:i==null?"\u044F\u043A \u0443 \u043A\u0456\u043C\u043D\u0430\u0442\u0456":t,len:e.b-e.a-.06},Rc(),tl(),Ji()}function Rc(){qe.set(z_,Tt)}function f1(n){if(!n)return;let[e,t]=u1(bt)[vo[bt]],i=Tt[bt];t==null?delete i[n.name]:i[n.name]=t;let s=e;bt==="walls"&&(t!=null&&Ai?(Tt.pat[n.name]=Ai,s+=", \u0448\u043F\u0430\u043B\u0435\u0440\u0438 \xAB"+Ya[Ai].toLowerCase()+"\xBB"):delete Tt.pat[n.name]),Xn={room:n.name,tab:bt,name:s},Rc(),bt==="floors"?Kf():tl(),Ji()}var Am={};function R3(n){if(Am[n])return Am[n];let e=Ff(n).image,t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=Math.min(e.width,e.height)*(n.startsWith("tile")||n==="stone"?.75:.32);return i.drawImage(e,0,0,s,s,0,0,64,64),Am[n]=t.toDataURL()}function d_(n,e){return n==="ceil"?"background:"+(e==null?"#fdfcf9":Ps(e)):e==null?"background:repeating-linear-gradient(135deg,#fff 0 6px,#e9e6e0 6px 12px)":n==="walls"?"background:"+Ps(e):`background:url(${R3(e)}) center/cover`}function d1(){let n=Bi&&bt==="ceil"&&ct!=="walk";ji.position.y=Yt*di.scale.y+.02,ji.visible!==n&&(ji.visible=n,Un())}function Ji(){let n=ee("paintbar");if(n.hidden=!Bi,d1(),(!Bi||bt!=="vars")&&Vm(),!Bi)return;if(n.querySelectorAll("[data-pt]").forEach(u=>u.classList.toggle("on",u.dataset.pt===bt)),n.classList.toggle("calc",bt==="calc"||bt==="vars"),ee("bPaint").classList.toggle("on",Bi),ee("paintPat").hidden=bt!=="walls",bt==="calc"){ee("paintReset").hidden=!0,Gm();return}if(bt==="vars"){ee("paintReset").hidden=!0,Es();return}let e=bt==="acc",t=u1(bt),i=e?"walls":bt;if(ee("paintPat").hidden=bt!=="walls",bt==="walls"){let u=t[vo.walls][1],f=u??14210252;ee("paintPat").innerHTML='<span class="plbl">\u0412\u0456\u0437\u0435\u0440\u0443\u043D\u043E\u043A</span>'+Ya.map((h,d)=>`<button class="rc pt${d===Ai?" on":""}" data-pat="${d}"><i style="${pc(d,f)}"></i>${d?h:"\u0424\u0430\u0440\u0431\u0430"}</button>`).join(""),ee("paintPat").querySelectorAll("[data-pat]").forEach(h=>h.addEventListener("click",()=>{Ai=+h.dataset.pat,qe.set("patBrush",Ai),Xn=null,Ji()}))}ee("paintSw").innerHTML=t.map(([u,f],h)=>`<button class="sw${h===vo[bt]?" on":""}" data-b="${h}"><i style="${d_(i,f)}"></i><span>${e&&f==null?"\u041F\u0440\u0438\u0431\u0440\u0430\u0442\u0438":u}</span></button>`).join(""),ee("paintSw").querySelectorAll("[data-b]").forEach(u=>u.addEventListener("click",()=>{vo[bt]=+u.dataset.b,Xn=null,Ji()})),bt==="walls"&&ee("paintSw").querySelectorAll("[data-b]").forEach(u=>{let f=t[+u.dataset.b][1];f!=null&&Ai&&u.querySelector("i").setAttribute("style",pc(Ai,f))});let s=Object.keys(Tt.walls).length+Object.keys(Tt.floors).length+Object.keys(Tt.ceil).length+Tt.acc.length;if(ee("paintReset").hidden=!s,ee("bPaint").classList.toggle("on",Bi),e){ee("paintRooms").innerHTML=Tt.acc.length?Tt.acc.map((h,d)=>`<button class="rc" data-acc="${d}"><i style="background:${Ps(h.col)}"></i>${h.room} \xB7 ${km(h.b-h.a-.06)} \u043C<b class="x">\xD7</b></button>`).join(""):'<span class="rnote">\u0410\u043A\u0446\u0435\u043D\u0442\u043D\u0438\u0445 \u0441\u0442\u0456\u043D \u0449\u0435 \u043D\u0435\u043C\u0430\u0454 \u2014 \u043E\u0434\u043D\u0430 \u044F\u0441\u043A\u0440\u0430\u0432\u0430 \u0441\u0442\u0456\u043D\u0430 \u043E\u0436\u0438\u0432\u043B\u044F\u0454 \u043A\u0456\u043C\u043D\u0430\u0442\u0443, \u0440\u0435\u0448\u0442\u0430 \u043B\u0438\u0448\u0430\u044E\u0442\u044C\u0441\u044F \u0441\u043F\u043E\u043A\u0456\u0439\u043D\u0438\u043C\u0438</span>',ee("paintRooms").querySelectorAll("[data-acc]").forEach(h=>h.addEventListener("click",()=>{let d=Tt.acc.splice(+h.dataset.acc,1)[0];Xn={room:d.room,tab:"acc",name:"\u044F\u043A \u0443 \u043A\u0456\u043C\u043D\u0430\u0442\u0456",len:d.b-d.a-.06},Rc(),tl(),Ji()}));let[u,f]=t[vo.acc];ee("paintMsg").innerHTML=Xn&&Xn.tab==="acc"?Xn.miss?ct==="plan"?"\u0423 \xAB\u041F\u043B\u0430\u043D\u0456\xBB \u0441\u0442\u0456\u043D \u043D\u0435 \u0432\u0438\u0434\u043D\u043E \u2014 \u043F\u0435\u0440\u0435\u0439\u0434\u0456\u0442\u044C \u0443 \xAB\u0411\u0443\u0434\u0438\u043D\u043E\u0447\u043E\u043A\xBB \u0447\u0438 \xAB\u041F\u0440\u043E\u0433\u0443\u043B\u044F\u043D\u043A\u0443\xBB":"\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u0441\u0430\u043C\u0435 \u0441\u0442\u0456\u043D\u0438 \u043A\u0456\u043C\u043D\u0430\u0442\u0438":`<b>${Xn.room}</b> \u2014 \u0441\u0442\u0456\u043D\u0430 ${km(Xn.len)} \u043C: ${Xn.name.toLowerCase()}`:f==null?"\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u043E\u0457 \u0441\u0442\u0456\u043D\u0438 \u2014 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u0457\u0439 \u043A\u043E\u043B\u0456\u0440 \u043A\u0456\u043C\u043D\u0430\u0442\u0438":`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043E\u0434\u043D\u0456\u0454\u0457 \u0441\u0442\u0456\u043D\u0438, \u0449\u043E\u0431 \u0437\u0440\u043E\u0431\u0438\u0442\u0438 \u043B\u0438\u0448\u0435 \u0457\u0457 \xAB${u}\xBB`;return}let r=be.rooms.filter(u=>bt!=="floors"?u.name!=="\u0411\u0430\u043B\u043A\u043E\u043D":!0);ee("paintRooms").innerHTML=r.map(u=>{let f=Tt[bt][u.name],h=bt==="walls"&&f!=null&&Tt.pat[u.name];return`<button class="rc" data-room="${u.name}"><i style="${h?pc(h,f):d_(bt,f??null)}"></i>${u.name}</button>`}).join(""),ee("paintRooms").querySelectorAll("[data-room]").forEach(u=>u.addEventListener("click",()=>f1(be.rooms.find(f=>f.name===u.dataset.room))));let[o,a]=t[vo[bt]],l={walls:"\u0441\u0442\u0456\u043D\u0438",floors:"\u043F\u0456\u0434\u043B\u043E\u0433\u0443",ceil:"\u0441\u0442\u0435\u043B\u044E"}[bt],c=bt==="ceil"&&ct!=="walk"?" \xB7 \u0437\u043D\u0438\u0437\u0443 \u2014 \u0443 \xAB\u041F\u0440\u043E\u0433\u0443\u043B\u044F\u043D\u0446\u0456\xBB":"";ee("paintMsg").innerHTML=Xn&&Xn.tab===bt?`<b>${Xn.room}</b> \u2014 ${{walls:"\u0441\u0442\u0456\u043D\u0438",floors:"\u043F\u0456\u0434\u043B\u043E\u0433\u0430",ceil:"\u0441\u0442\u0435\u043B\u044F"}[bt]}: ${Xn.name.toLowerCase()}${c}`:a==null?`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043A\u0456\u043C\u043D\u0430\u0442\u0438 \u2014 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 ${l} ${bt==="ceil"?"\u0431\u0456\u043B\u043E\u044E":"\u044F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"}`:bt==="walls"&&Ai?`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043A\u0456\u043C\u043D\u0430\u0442\u0438 \u2014 \u0448\u043F\u0430\u043B\u0435\u0440\u0438 \xAB${Ya[Ai]}\xBB \u043A\u043E\u043B\u044C\u043E\u0440\u0443 \xAB${o}\xBB`:bt==="ceil"?`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043A\u0456\u043C\u043D\u0430\u0442\u0438 \u2014 \u0441\u0442\u0435\u043B\u044F \xAB${o}\xBB`:`\u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u043A\u0456\u043C\u043D\u0430\u0442\u0438, \u0449\u043E\u0431 \u0437\u0440\u043E\u0431\u0438\u0442\u0438 ${l} \xAB${o}\xBB`}function C3(n,e){Yi.set(n/innerWidth*2-1,-(e/innerHeight)*2+1),Nn.setFromCamera(Yi,at),Nn.layers.mask=at.layers.mask&-5;let t=Nn.intersectObjects(o1(),!1).find(s=>s.distance>.05&&s.distance<60);Nn.layers.set(0);let i=null;if(t)i=t.point.clone(),t.face&&i.add(t.face.normal.clone().transformDirection(t.object.matrixWorld).multiplyScalar(.08));else{let s=new I;Nn.ray.intersectPlane(vc,s)&&(i=s)}if(bt!=="vars"){if(bt==="acc"){A3(t);return}if(bt==="ceil"){let s=new I,r=new ni(new I(0,-1,0),Yt*di.scale.y);Nn.ray.intersectPlane(r,s)&&(!t||Nn.ray.origin.distanceTo(s)<t.distance+.01)&&(i=s)}if(bt==="calc"){let s=i&&yc(i.x,i.z);Sr=s?s.name:null,Ji();let r=s&&ee("paintSw").querySelector(`[data-room="${s.name}"]`);r&&r.scrollIntoView({inline:"center",block:"nearest"});return}i&&f1(yc(i.x,i.z))}}function Cc(n){Bi=n,n&&js&&el(!1),Ac(),document.body.classList.toggle("painting",n),ee("bPaint").classList.toggle("on",n),Ji()}ee("bPaint").addEventListener("click",()=>Cc(!Bi));ee("paintDone").addEventListener("click",()=>Cc(!1));ee("paintReset").addEventListener("click",()=>{Tt={walls:{},floors:{},ceil:{},acc:[],pat:{}},Xn=null,Rc(),tl(),Kf(),Ji()});ee("paintbar").querySelectorAll("[data-pt]").forEach(n=>n.addEventListener("click",()=>{bt=n.dataset.pt,Xn=null,Ji()}));var p1="paintVars."+Pr,zm=8,tn=qe.get(p1,[]);if(Qe.get("pvars"))try{tn=JSON.parse(Qe.get("pvars"))}catch{tn=[]}tn=(Array.isArray(tn)?tn:[]).filter(n=>n&&n.set).map((n,e)=>({id:n.id||"v"+e,n:n.n||e+1,t:+n.t||Date.now(),set:Yf(n.set)})).slice(0,zm);var ho=null,br=null,qs=n=>JSON.stringify([n.walls,n.floors,n.ceil,n.acc,n.pat||{}].map(e=>Array.isArray(e)?e:Object.keys(e).sort().map(t=>[t,e[t]]))),p_=()=>qe.set(p1,tn),Sf={};function P3(n){if(Sf[n])return Sf[n];try{let e=document.createElement("canvas");e.width=e.height=1;let t=e.getContext("2d");t.drawImage(Ff(n).image,0,0,1,1);let i=t.getImageData(0,0,1,1).data;return Sf[n]=`rgb(${i[0]},${i[1]},${i[2]})`}catch{return Sf[n]="#c9b18f"}}function m_(n){let e=Re.wall.color.getHex(),t=.08,i=0,s=0;for(let a of be.rooms)for(let l of a.rects)i=Math.max(i,l[2]),s=Math.max(s,l[3]);let r=a=>{let l=n.floors[a.name];if(l&&gc[l])return l;let c=pa.find(u=>u.id===Cn);return Cn==="raw"?"concrete":c.wall?c.floors[a.name]||c.floors[a.floorAs]||"oak":a.floor},o="";for(let a of be.rooms){let l=a.name==="\u0411\u0430\u043B\u043A\u043E\u043D"?14276303:typeof n.walls[a.name]=="number"?n.walls[a.name]:e,c=.42;for(let[u,f,h,d]of a.rects){o+=`<rect x="${u+t}" y="${f+t}" width="${h-u-2*t}" height="${d-f-2*t}" fill="${P3(r(a))}"/>`,o+=`<rect x="${u+t+c/2}" y="${f+t+c/2}" width="${Math.max(0,h-u-2*t-c)}" height="${Math.max(0,d-f-2*t-c)}" fill="none" stroke="${Ps(l)}" stroke-width="${c}"${n.pat&&n.pat[a.name]&&a.name!=="\u0411\u0430\u043B\u043A\u043E\u043D"?' stroke-dasharray="0.22 0.14"':""}/>`;let g=n.ceil[a.name];typeof g=="number"&&(o+=`<circle cx="${(u+h)/2}" cy="${(f+d)/2}" r="0.42" fill="${Ps(g)}" stroke="#fff" stroke-width="0.12"/>`)}}for(let a of n.acc){let l=a.c+a.s*.3;o+=a.ax==="x"?`<line x1="${l}" y1="${a.a}" x2="${l}" y2="${a.b}" stroke="${Ps(a.col)}" stroke-width="0.5" stroke-linecap="round"/>`:`<line x1="${a.a}" y1="${l}" x2="${a.b}" y2="${l}" stroke="${Ps(a.col)}" stroke-width="0.5" stroke-linecap="round"/>`}return`<svg viewBox="-0.1 -0.1 ${i+.2} ${s+.2}" preserveAspectRatio="xMidYMid meet"><rect x="-0.1" y="-0.1" width="${i+.2}" height="${s+.2}" fill="#5b5f66" rx="0.3"/>${o}</svg>`}function I3(n){let e=[...new Set([...Object.values(n.walls),...n.acc.map(r=>r.col)])].map(If).filter(r=>r!=="\u0421\u0432\u0456\u0439"),t=be.rooms[0].name,i=n.floors[t]&&(rg.find(([,r])=>r===n.floors[t])||[])[0];return[e.slice(0,3).join(", ")+(e.length>3?` +${e.length-3}`:""),i].filter(Boolean).join(" \xB7 ")||"\u044F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"}var D3=n=>{let e=new Date(n);return e.getDate()+" "+["\u0441\u0456\u0447","\u043B\u044E\u0442","\u0431\u0435\u0440","\u043A\u0432\u0456\u0442","\u0442\u0440\u0430\u0432","\u0447\u0435\u0440\u0432","\u043B\u0438\u043F","\u0441\u0435\u0440\u043F","\u0432\u0435\u0440","\u0436\u043E\u0432\u0442","\u043B\u0438\u0441\u0442","\u0433\u0440\u0443\u0434"][e.getMonth()]};function Rm(n){Tt=Yf(JSON.parse(JSON.stringify(n))),Rc(),tl(),Kf()}function Es(){let n=qs(Tt),e=tn.find(c=>qs(c.set)===n),t=tn.length>=zm,i=c=>It&&It.id===c.id,s=c=>`<button class="card vcard${e===c?" on":""}${i(c)?" onb":""}" data-v="${c.id}">${m_(c.set)}
    <b>\u0412\u0430\u0440\u0456\u0430\u043D\u0442 ${c.n}${e===c?` <small>${It?"\u043B\u0456\u0432\u043E\u0440\u0443\u0447":"\u0437\u0430\u0440\u0430\u0437"}</small>`:i(c)?' <small class="r">\u043F\u0440\u0430\u0432\u043E\u0440\u0443\u0447</small>':""}<span class="x" data-del="${c.id}">\xD7</span></b><span>${I3(c.set)}</span><span class="dim">${D3(c.t)}</span></button>`;ee("paintSw").innerHTML=(e?"":`<button class="card vcard vnew${t?" off":""}" id="varSave">${m_(Tt)}<b>\uFF0B \u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438</b><span>${t?"\u043C\u0456\u0441\u0446\u044F \u043D\u0435\u043C\u0430\u0454 \u2014 \u0432\u0438\u0434\u0430\u043B\u0456\u0442\u044C \u043E\u0434\u0438\u043D":"\u043F\u043E\u0442\u043E\u0447\u043D\u0456 \u043A\u043E\u043B\u044C\u043E\u0440\u0438"}</span></button>`)+tn.map(s).join(""),ee("paintSw").querySelectorAll("[data-v]").forEach(c=>c.addEventListener("click",u=>{let f=tn.find(h=>h.id===c.dataset.v);if(f){if(u.target.dataset.del){tn=tn.filter(h=>h!==f),p_(),It&&It.id===f.id&&Vm(),br=`\xAB\u0412\u0430\u0440\u0456\u0430\u043D\u0442 ${f.n}\xBB \u0432\u0438\u0434\u0430\u043B\u0435\u043D\u043E`,Es();return}if(f!==e){if(It){Pf(f),br=`\u041F\u0440\u0430\u0432\u043E\u0440\u0443\u0447 \u0442\u0435\u043F\u0435\u0440 <b>\u0412\u0430\u0440\u0456\u0430\u043D\u0442 ${f.n}</b> \u2014 \u0442\u044F\u0433\u043D\u0456\u0442\u044C \u043F\u043E\u0432\u0437\u0443\u043D\u043E\u043A, \u0449\u043E\u0431 \u043F\u043E\u0440\u0456\u0432\u043D\u044F\u0442\u0438`,Es();return}tn.some(h=>qs(h.set)===n)||(ho=JSON.parse(JSON.stringify(Tt))),Rm(f.set),br=`<b>\u0412\u0430\u0440\u0456\u0430\u043D\u0442 ${f.n}</b> \u043D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0456 \u2014 \u0442\u043E\u0440\u043A\u0430\u0439\u0442\u0435\u0441\u044C \u043A\u0430\u0440\u0442\u043E\u043A \u043F\u043E \u0447\u0435\u0440\u0437\u0456, \u0449\u043E\u0431 \u043F\u043E\u0440\u0456\u0432\u043D\u044F\u0442\u0438`,Es()}}}));let r=ee("varSave");r&&r.addEventListener("click",()=>{if(t)return;let c=tn.reduce((u,f)=>Math.max(u,f.n),0)+1;tn.push({id:"v"+Date.now().toString(36),n:c,t:Date.now(),set:JSON.parse(JSON.stringify(Tt))}),p_(),ho=null,br=`\u0417\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E \u044F\u043A <b>\u0412\u0430\u0440\u0456\u0430\u043D\u0442 ${c}</b> \u2014 \u0442\u0435\u043F\u0435\u0440 \u0437\u043C\u0456\u043D\u044E\u0439\u0442\u0435 \u043A\u043E\u043B\u044C\u043E\u0440\u0438, \u0430 \u0446\u0435\u0439 \u043B\u0438\u0448\u0438\u0442\u044C\u0441\u044F`,Es()});let o=[];ho&&qs(ho)!==n&&o.push('<button class="rc" id="varUndo">\u21A9 \u042F\u043A \u0431\u0443\u043B\u043E (\u043D\u0435\u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u0435)</button>'),It?o.push('<button class="rc" id="cmpSwap">\u21C4 \u041F\u043E\u043C\u0456\u043D\u044F\u0442\u0438 \u0441\u0442\u043E\u0440\u043E\u043D\u0438</button>','<button class="rc" id="cmpOff">\u2715 \u0417\u0430\u043A\u0440\u0438\u0442\u0438 \u043F\u043E\u0440\u0456\u0432\u043D\u044F\u043D\u043D\u044F</button>'):tn.some(c=>qs(c.set)!==n)&&o.push('<button class="rc hot" id="cmpOn">\u21C6 \u041F\u043E\u0440\u0456\u0432\u043D\u044F\u0442\u0438 \u043F\u043E\u0440\u0443\u0447</button>'),e&&!It&&o.push('<button class="rc" id="varNew">\uFF0B \u041D\u043E\u0432\u0438\u0439 \u0432\u0430\u0440\u0456\u0430\u043D\u0442 \u0437 \u0446\u044C\u043E\u0433\u043E</button>'),o.push(`<span class="rnote">${tn.length} \u0437 ${zm} \xB7 \u043A\u043E\u0436\u043D\u0435 \u043F\u043B\u0430\u043D\u0443\u0432\u0430\u043D\u043D\u044F \u043C\u0430\u0454 \u0441\u0432\u043E\u0457 \u0432\u0430\u0440\u0456\u0430\u043D\u0442\u0438</span>`),ee("paintRooms").innerHTML=o.join(""),ee("varUndo")&&ee("varUndo").addEventListener("click",()=>{Rm(ho),ho=null,br="\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u043E \u0442\u0435, \u0449\u043E \u0431\u0443\u043B\u043E \u0434\u043E \u0432\u0430\u0440\u0456\u0430\u043D\u0442\u0456\u0432",Es()}),ee("cmpOn")&&ee("cmpOn").addEventListener("click",()=>{let c=tn.findIndex(f=>f===e),u=tn.slice(c+1).concat(tn.slice(0,c+1)).filter(f=>qs(f.set)!==n);u.length&&Pf(u[0]),Es()}),ee("cmpOff")&&ee("cmpOff").addEventListener("click",()=>{Vm(),Es()}),ee("cmpSwap")&&ee("cmpSwap").addEventListener("click",()=>{let c=JSON.parse(JSON.stringify(Tt)),u=tn.find(f=>qs(f.set)===n);u||(ho=c),Rm(It.set),Pf(u||{id:"cur",set:c}),Es()}),It&&Pc(),ee("varNew")&&ee("varNew").addEventListener("click",()=>{bt="walls",Xn=null,br=null,Ji()});let[a,l]=It?b1():[];ee("paintMsg").innerHTML=br||(It?`\u041B\u0456\u0432\u043E\u0440\u0443\u0447 \u2014 <b>${a}</b>, \u043F\u0440\u0430\u0432\u043E\u0440\u0443\u0447 \u2014 <b>${l}</b>. \u0422\u044F\u0433\u043D\u0456\u0442\u044C \u043F\u043E\u0432\u0437\u0443\u043D\u043E\u043A; \u0456\u043D\u0448\u0430 \u043A\u0430\u0440\u0442\u043A\u0430 \u2014 \u0441\u0442\u0430\u043D\u0435 \u043F\u0440\u0430\u0432\u043E\u0440\u0443\u0447`:tn.length?e?`\u041D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0456 \u2014 <b>\u0412\u0430\u0440\u0456\u0430\u043D\u0442 ${e.n}</b>. \u0417\u043C\u0456\u043D\u0456\u0442\u044C \u0449\u043E\u0441\u044C \u0443 \xAB\u0421\u0442\u0456\u043D\u0430\u0445\xBB \u0447\u0438 \xAB\u041F\u0456\u0434\u043B\u043E\u0437\u0456\xBB \u2014 \u0456 \u0437\u0431\u0435\u0440\u0435\u0436\u0456\u0442\u044C \u044F\u043A \u043D\u043E\u0432\u0438\u0439`:"\u041F\u043E\u0442\u043E\u0447\u043D\u0456 \u043A\u043E\u043B\u044C\u043E\u0440\u0438 \u0449\u0435 \u043D\u0435 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u0456 \u2014 \xAB\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438\xBB, \u0449\u043E\u0431 \u043D\u0435 \u0437\u0430\u0433\u0443\u0431\u0438\u0442\u0438":"\u0417\u0431\u0435\u0440\u0435\u0436\u0456\u0442\u044C \u043A\u0456\u043B\u044C\u043A\u0430 \u0432\u0430\u0440\u0456\u0430\u043D\u0442\u0456\u0432 \u0440\u0435\u043C\u043E\u043D\u0442\u0443 \u0439 \u043F\u0435\u0440\u0435\u043C\u0438\u043A\u0430\u0439\u0442\u0435 \u0457\u0445 \u043E\u0434\u043D\u0438\u043C \u0434\u043E\u0442\u0438\u043A\u043E\u043C"),br=null}var m1=new Uint8Array(Ki*Is*4),g1=new Uint8Array(Ki*Is*4),x1=n=>{let e=new Ct(n,Ki,Is,nt);return e.colorSpace=_n,e.magFilter=e.minFilter=rt,e.generateMipmaps=!1,e},v1=x1(m1),Hm=x1(g1),y1=Array.from({length:Zs},()=>new mt),_1=Array.from({length:Zs},()=>new mt),It=null;function Pf(n){let e=Yf(JSON.parse(JSON.stringify(n.set)));h1(e,m1,g1,y1,_1),v1.needsUpdate=Hm.needsUpdate=!0,It={id:n.id,set:e,n:e.acc.length,split:It?It.split:+qe.get("cmpSplit",.5)||.5},Pc(),Un()}function Vm(){It&&(It=null,Pc(),Un())}function b1(){let n=qs(Tt),e=tn.find(i=>qs(i.set)===n),t=It&&tn.find(i=>i.id===It.id);return[e?"\u0412\u0430\u0440\u0456\u0430\u043D\u0442 "+e.n:"\u041D\u0435\u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u0435",t?"\u0412\u0430\u0440\u0456\u0430\u043D\u0442 "+t.n:"\u041D\u0435\u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u0435"]}function Pc(){let n=ee("cmp");if(n.hidden=!It,document.body.classList.toggle("comparing",!!It),!It)return;n.style.setProperty("--x",(It.split*100).toFixed(2)+"%");let[e,t]=b1();ee("cmpL").textContent=e,ee("cmpR").textContent=t}function L3(){let n=Dt.getSize(new oe),e=n.x,t=n.y,i=Math.round(e*It.split);Dt.setScissorTest(!0),Dt.setScissor(0,0,i,t),Dt.render(Gt,at);let s={p:Ha.tex.value,c:Rf.value,a:qn.a.value,b:qn.b.value,n:qn.n.value,lid:ji.material.map,fl:za.map(r=>r.m.material)};Ha.tex.value=v1,Rf.value=Hm,ji.material.map=Hm,qn.a.value=y1,qn.b.value=_1,qn.n.value=It.n,za.forEach(r=>{r.m.material=G_(r,ng(r,It.set))}),Dt.setScissor(i,0,e-i,t),Dt.render(Gt,at),Ha.tex.value=s.p,Rf.value=s.c,ji.material.map=s.lid,qn.a.value=s.a,qn.b.value=s.b,qn.n.value=s.n,za.forEach((r,o)=>{r.m.material=s.fl[o]}),Dt.setScissorTest(!1)}{let n=ee("cmpH"),e=null;n.addEventListener("pointerdown",i=>{It&&(e=i.pointerId,n.setPointerCapture(i.pointerId),i.preventDefault(),i.stopPropagation())}),n.addEventListener("pointermove",i=>{e!==i.pointerId||!It||(It.split=Math.min(.92,Math.max(.08,i.clientX/innerWidth)),Pc(),Un())});let t=i=>{e===i.pointerId&&(e=null,qe.set("cmpSplit",It?It.split:.5))};n.addEventListener("pointerup",t),n.addEventListener("pointercancel",t)}tl();var F3=new Set(["\u0412\u0430\u043D\u043D\u0430","\u0422\u0443\u0430\u043B\u0435\u0442"]),g_=9,N3=n=>n.type==="door"?[0,2.1]:n.type==="balcony"?[0,be.winTop]:[be.winSill,be.winTop];function x_(n,e){for(let t of be.walls){let i=t.axis==="x"?e:n,s=t.axis==="x"?n:e;if(i>t.t1-1e-4&&i<t.t2+1e-4&&s>t.from&&s<t.to)return{hole:(t.holes||[]).find(r=>s>r.a&&s<r.b)||null}}for(let t of be.fixtures)if(t.type==="vent"){let[i,s,r,o]=t.r;if(n>i&&n<r&&e>s&&e<o)return{hole:null}}return null}var Cm=new Map;function M1(n){if(Cm.has(n))return Cm.get(n);let e=be.height,t=.01,i={len:0,net:0,gross:0,plinth:0,pts:[]},s=(o,a)=>n.rects.some(([l,c,u,f])=>o>l&&o<u&&a>c&&a<f),r=[];for(let[o,a,l,c]of n.rects)r.push([o,a,o,c,-1,0],[l,a,l,c,1,0],[o,a,l,a,0,-1],[o,c,l,c,0,1]);for(let o of be.fixtures)if(o.type==="vent"){let[a,l,c,u]=o.r;r.push([a,l,a,u,1,0,1],[c,l,c,u,-1,0,1],[a,l,c,l,0,1,1],[a,u,c,u,0,-1,1])}for(let[o,a,l,c,u,f,h]of r){let d=Math.hypot(l-o,c-a),g=Math.round(d/t);for(let x=0;x<g;x++){let p=(x+.5)/g,m=o+(l-o)*p,_=a+(c-a)*p;if(!s(m-u*.01,_-f*.01)||s(m+u*.01,_+f*.01)!==!!h||x_(m-u*.01,_-f*.01))continue;let v=x_(m+u*.06,_+f*.06);if(!v)continue;let[y,w]=v.hole?N3(v.hole):[0,0],S=e-(w-y),T=d/g;i.len+=T,i.gross+=e*T,i.net+=S*T,v.hole||(i.plinth+=T),i.pts.push(u?["x",m,-u,_,S*T]:["z",_,-f,m,S*T])}}return i.floor=n.area||n.rects.reduce((o,[a,l,c,u])=>o+(c-a)*(u-l),0),Cm.set(n,i),i}var Sr=null,fo=+qe.get("calcCoats",2)||2,Wn=n=>n.toFixed(1).replace(".",","),If=n=>{let e=Qf.find(([,t])=>t===n);return e?e[0]:"\u0421\u0432\u0456\u0439"};function v_(n){let e=Math.floor(n/9),t=Math.ceil(Math.max(0,n-e*9)/2.5-1e-6);return t>=3&&(e++,t=0),[e&&`${e} \xD7 9 \u043B`,t&&`${t} \xD7 2,5 \u043B`].filter(Boolean).join(" + ")||"\u2014"}var U3=n=>{let e=Math.max(1,Math.floor(10.05/(be.height+.1)));return Math.ceil(n*1.1/(e*.53*be.height)-1e-6)};function w1(){let n=Re.wall.color.getHex(),e=new Map,t=new Map,i=0,s=0,r=0,o=0,a=0,l=new Map,c=new Map;return{rooms:be.rooms.map(f=>{let h=M1(f),d=f.name==="\u0411\u0430\u043B\u043A\u043E\u043D",g=F3.has(f.name),x=Tt.walls[f.name],p=typeof x=="number"?x:n,m=ng({room:f.name,as:f.floorAs,key:f.floor}),_=(rg.find(([,A])=>A===m)||["\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"])[0],v=m==="herring"?.12:/^tile|stone/.test(m)?.1:.07,y=t.get(_)||{area:0,buy:0};y.area+=h.floor,y.buy+=h.floor*(1+v),t.set(_,y),a+=h.floor;let w=typeof x=="number"&&Tt.pat[f.name]||0,S={r:f,s:h,bal:d,wet:g,base:p,own:typeof x=="number",fname:_,acc:[],pat:w};if(d)return S;s+=h.floor;{let A=typeof Tt.ceil[f.name]=="number"?Tt.ceil[f.name]:null;l.set(A,(l.get(A)||0)+h.floor)}if(g)return o+=h.net,S;i+=h.net,r+=h.plinth;let T=0;for(let A of Tt.acc){if(A.room!==f.name)continue;let b=h.pts.reduce((M,[R,C,U,O,Y])=>R===A.ax&&U===A.s&&Math.abs(C-A.c)<.1&&O>A.a&&O<A.b?M+Y:M,0);b>0&&(S.acc.push([A.col,b]),T+=b,e.set(A.col,(e.get(A.col)||0)+b))}if(w){let A=p+"|"+w;c.set(A,(c.get(A)||0)+h.net-T)}else e.set(p,(e.get(p)||0)+h.net-T);return S}),colours:e,papers:c,floors:t,walls:i,ceil:s,ceils:l,plinth:r,tiles:o,floorAll:a,styleWall:n}}function Gm(){let n=w1(),e=s=>`<i style="background:${Ps(s)}"></i>`;ee("paintSw").innerHTML=n.rooms.map(({r:s,s:r,bal:o,wet:a,base:l,fname:c,acc:u,pat:f})=>`<button class="card${Sr===s.name?" on":""}" data-room="${s.name}">
    <b>${o?"":f?`<i style="${pc(f,l)}"></i>`:e(l)}${s.name}</b>
    ${o?"":`<span>${a?"\u041F\u043B\u0438\u0442\u043A\u0430":f?"\u0428\u043F\u0430\u043B\u0435\u0440\u0438":"\u0421\u0442\u0456\u043D\u0438"} <em>${Wn(r.net)} \u043C\xB2</em></span>`}
    ${u.length?`<span>${u.map(([h])=>e(h)).join("")}\u0430\u043A\u0446\u0435\u043D\u0442 <em>${Wn(u.reduce((h,[,d])=>h+d,0))} \u043C\xB2</em></span>`:""}
    <span>${c==="\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"?"\u041F\u0456\u0434\u043B\u043E\u0433\u0430":c} <em>${Wn(r.floor)} \u043C\xB2</em></span>
    ${o||a?"":`<span>\u041F\u043B\u0456\u043D\u0442\u0443\u0441 <em>${Wn(r.plinth)} \u043C</em></span>`}
  </button>`).join(""),ee("paintSw").querySelectorAll("[data-room]").forEach(s=>s.addEventListener("click",()=>{Sr=Sr===s.dataset.room?null:s.dataset.room,Gm()}));let t=[`<button class="rc" id="calcCoats"><b>${fo}</b>&nbsp;${fo===1?"\u0448\u0430\u0440":"\u0448\u0430\u0440\u0438"} \u27F3</button>`];for(let[s,r]of[...n.colours].sort((o,a)=>a[1]-o[1]))r>.05&&t.push(`<span class="rc">${e(s)}${s===n.styleWall&&!Object.values(Tt.walls).includes(s)?"\u041A\u043E\u043B\u0456\u0440 \u0441\u0442\u0438\u043B\u044E":If(s)} \xB7 ${Wn(r)} \u043C\xB2 \u2192 ${v_(r*fo/g_)}</span>`);for(let[s,r]of[...n.papers].sort((o,a)=>a[1]-o[1]))if(r>.05){let[o,a]=s.split("|").map(Number);t.push(`<span class="rc"><i style="${pc(a,o)}"></i>\u0428\u043F\u0430\u043B\u0435\u0440\u0438 \xAB${Ya[a].toLowerCase()}\xBB, ${If(o).toLowerCase()} \xB7 ${Wn(r)} \u043C\xB2 \u2192 ${U3(r)} \u0440\u0443\u043B. 0,53\xD710 \u043C</span>`)}for(let[s,r]of[...n.ceils].sort((o,a)=>a[1]-o[1]))t.push(`<span class="rc"><i style="background:${s==null?"#fff":Ps(s)}"></i>\u0421\u0442\u0435\u043B\u044F ${s==null?"\u0431\u0456\u043B\u0430":"\xAB"+If(s)+"\xBB"} \xB7 ${Wn(r)} \u043C\xB2 \u2192 ${v_(r*fo/g_)}</span>`);for(let[s,r]of n.floors)s!=="\u0421\u0442\u044F\u0436\u043A\u0430"&&t.push(`<span class="rc"><i class="fl"></i>${s==="\u042F\u043A \u0443 \u0441\u0442\u0438\u043B\u0456"?"\u041F\u0456\u0434\u043B\u043E\u0433\u0430":s} \xB7 ${Wn(r.buy)} \u043C\xB2 \u0456\u0437 \u0437\u0430\u043F\u0430\u0441\u043E\u043C</span>`);t.push(`<span class="rc"><i class="pl"></i>\u041F\u043B\u0456\u043D\u0442\u0443\u0441 \xB7 ${Math.ceil(n.plinth*1.05/2.5)} \xD7 2,5 \u043C</span>`),n.tiles&&t.push(`<span class="rc"><i class="fl"></i>\u041F\u043B\u0438\u0442\u043A\u0430 \u043D\u0430 \u0441\u0442\u0456\u043D\u0438 \xB7 ${Wn(n.tiles*1.1)} \u043C\xB2 \u0456\u0437 \u0437\u0430\u043F\u0430\u0441\u043E\u043C</span>`),ee("paintRooms").innerHTML=t.join(""),ee("calcCoats").addEventListener("click",()=>{fo=fo%3+1,qe.set("calcCoats",fo),Gm()});let i=Sr&&n.rooms.find(s=>s.r.name===Sr);if(i&&!i.bal){let{s}=i,r=s.gross-s.net;ee("paintMsg").innerHTML=`<b>${Sr}</b>: \u0441\u0442\u0456\u043D\u0438 ${Wn(s.len)} \u043C \u043F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443 \xD7 ${km(be.height)} \u043C = ${Wn(s.gross)} \u043C\xB2, \u043C\u0456\u043D\u0443\u0441 \u0432\u0456\u043A\u043D\u0430 \u0439 \u0434\u0432\u0435\u0440\u0456 ${Wn(r)} \u043C\xB2 \u2192 <b>${Wn(s.net)} \u043C\xB2</b>`}else ee("paintMsg").innerHTML=i?`<b>${Sr}</b>: \u043F\u0456\u0434\u043B\u043E\u0433\u0430 ${Wn(i.s.floor)} \u043C\xB2`:`${n.papers.size?`\u0421\u0442\u0456\u043D\u0438 <b>${Wn(n.walls)} \u043C\xB2</b>, \u0437 \u043D\u0438\u0445 \u043F\u0456\u0434 \u0448\u043F\u0430\u043B\u0435\u0440\u0438 ${Wn([...n.papers.values()].reduce((s,r)=>s+r,0))}`:`\u041F\u0456\u0434 \u0444\u0430\u0440\u0431\u0443 <b>${Wn(n.walls)} \u043C\xB2</b> \u0441\u0442\u0456\u043D (\u0431\u0435\u0437 \u0432\u0456\u043A\u043E\u043D \u0456 \u0434\u0432\u0435\u0440\u0435\u0439)`} \xB7 \u0441\u0442\u0435\u043B\u044F ${Wn(n.ceil)} \u043C\xB2 \xB7 \u043F\u0456\u0434\u043B\u043E\u0433\u0430 ${Wn(n.floorAll)} \u043C\xB2`}var B3=qa.map(n=>{let e=document.createElement("div");return e.className="lbl",e.innerHTML=`${n.name}<small>${n.area.toFixed(2).replace(".",",")} \u043C\xB2</small>`,ee("labels").appendChild(e),e}),En=new I;function O3(){let n=ct!=="walk"&&ee("bLabels").classList.contains("on");if(qa.forEach((e,t)=>{let i=B3[t];if(!n){i.style.display="none";return}if(En.copy(e.pos).project(at),En.z>1){i.style.display="none";return}i.style.display="",i.style.transform=`translate(${(En.x+1)/2*innerWidth}px,${(1-En.y)/2*innerHeight}px) translate(-50%,-50%)`}),ct==="walk"){let e=be.rooms.find(t=>t.rects.some(([i,s,r,o])=>Be.x>=i&&Be.x<=r&&Be.z>=s&&Be.z<=o));ee("where").textContent=e?e.name:""}else ee("where").textContent=""}document.querySelectorAll("[data-mode]").forEach(n=>n.addEventListener("click",()=>jf(n.dataset.mode)));ee("bWalls").addEventListener("click",()=>{Er=!Er,qe.set("low",Er),ee("bWalls").classList.toggle("on",Er),Qm(),d1()});ee("bFinish").addEventListener("click",()=>{ee("sunp").hidden=!0,zA()});ee("bSun").addEventListener("click",uc);ee("bLight").addEventListener("click",()=>{Ti=!Ti,Za={},qe.set("lampSt",Za),qe.set("evening",Ti),ri()});ee("bLabels").addEventListener("click",()=>{ee("bLabels").classList.toggle("on"),qe.set("labels",ee("bLabels").classList.contains("on"))});function S1(n){$s=n,Ja.visible=n,qe.set("power",n),ee("bPower").classList.toggle("on",n),ee("legend").hidden=!n,wc.visible=!Ui||n,document.body.classList.toggle("elec",n),Ni&&(Ni.visible=!n),Xi&&(Xi.visible=!n),rn.visible=!Ui&&!n,O_(),Un(!0)}ee("bPower").addEventListener("click",()=>S1(!$s));ee("bDims").addEventListener("click",()=>{Oa=!Oa,Jf.visible=Oa,qe.set("dims",Oa),ee("bDims").classList.toggle("on",Oa)});(qe.get("power",!1)||Qe.get("power"))&&S1(!0);(qe.get("dims",!1)||Qe.get("dims"))&&ee("bDims").click();ee("legend").innerHTML="<h3>\u0414\u043E\u0434\u0430\u0432 \u0434\u043E \u043F\u043B\u0430\u043D\u0443 \u0437\u0430\u0431\u0443\u0434\u043E\u0432\u043D\u0438\u043A\u0430</h3>"+xm.map(([n,e])=>`<h4>${n}</h4>`+e.filter(t=>t.no).map(t=>`<p><b>${t.no}</b><span>${t.name}, ${Math.round(t.h*100)} \u0441\u043C<small>${t.t}</small></span></p>`).join("")).join("")+'<p class="nb">\u0426\u0435 \u043F\u0440\u043E\u043F\u043E\u0437\u0438\u0446\u0456\u044F \u043F\u0456\u0434 \u043C\u0435\u0431\u043B\u0456. \u041B\u0456\u043D\u0456\u0457, \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438, \u041F\u0417\u0412 \u0456 \u0432\u0456\u0434\u0441\u0442\u0430\u043D\u0456 \u0443 \u0432\u0430\u043D\u043D\u0456\u0439 \u043C\u0430\u0454 \u043F\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0438 \u0435\u043B\u0435\u043A\u0442\u0440\u0438\u043A.</p><h3>\u0423\u0436\u0435 \u0454 \u0437\u0430 \u043F\u043B\u0430\u043D\u043E\u043C</h3>'+Object.values($m).filter((n,e,t)=>t.findIndex(i=>i.c===n.c&&i.h===n.h)===e).map(n=>`<div><i style="background:#${n.c.toString(16).padStart(6,"0")}"></i>${n.name.replace("\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430 \u043D\u0430\u0434 \u0441\u0442\u0456\u043B\u044C\u043D\u0438\u0446\u0435\u044E","\u0420\u043E\u0437\u0435\u0442\u043A\u0438 \u043A\u0443\u0445\u043D\u0456").replace("\u041F\u043E\u0434\u0432\u0456\u0439\u043D\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0430","\u0420\u043E\u0437\u0435\u0442\u043A\u0430")}<em>${n.note}</em></div>`).join("");ee("jysk").innerHTML=Mm.map(n=>`<div class="row"><span><a href="${n.url}" target="_blank" rel="noopener">${n.name}</a><small>${n.dim}${n.n>1?", "+n.n+" \u0448\u0442.":""}, ${n.where}</small></span><b>${(n.price*n.n).toLocaleString("uk-UA")} \u0433\u0440\u043D</b></div>`).join("")+`<div class="row sum"><span>\u0420\u0430\u0437\u043E\u043C \u0437\u0430 \u0437\u0432\u0438\u0447\u0430\u0439\u043D\u0438\u043C\u0438 \u0446\u0456\u043D\u0430\u043C\u0438</span><b>${Mm.reduce((n,e)=>n+e.price*e.n,0).toLocaleString("uk-UA")} \u0433\u0440\u043D</b></div>`;ee("bMore").addEventListener("click",()=>ee("panel").classList.add("open"));ee("close").addEventListener("click",()=>ee("panel").classList.remove("open"));ee("bWalls").classList.toggle("on",Er);ee("bLabels").classList.toggle("on",qe.get("labels",!0));function k3(){let n=(window.CHANGELOG||[]).slice().sort((i,s)=>s.day-i.day);ee("diary").innerHTML=n.map(i=>`<div class="entry"><span class="d">\u0414\u0415\u041D\u042C ${i.day} \xB7 ${i.date.split("-").reverse().join(".")}</span><b>${i.title}</b><p>${i.text}</p></div>`).join(""),n.length&&(ee("dayline").textContent=`\u0414\u0435\u043D\u044C ${n[0].day} \xB7 \u0449\u043E\u0440\u0430\u043D\u043A\u0443 \u0449\u043E\u0441\u044C \u043D\u043E\u0432\u0435`);let e=i_?i_.version():"";e&&(ee("foot").textContent=`\u0412\u0435\u0440\u0441\u0456\u044F ${e} \xB7 \u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0456\u044F Claude`);let t=qa.reduce((i,s)=>i+s.area*(s.name==="\u0411\u0430\u043B\u043A\u043E\u043D"?.3:1),0);ee("facts").innerHTML=qa.map(i=>`<div class="row"><span>${i.name}</span><b>${i.area.toFixed(2).replace(".",",")} \u043C\xB2</b></div>`).join("")+`<div class="row sum"><span>\u0420\u0430\u0437\u043E\u043C (\u0431\u0430\u043B\u043A\u043E\u043D \xD7 0,3)</span><b>${t.toFixed(1).replace(".",",")} \u043C\xB2</b></div><div class="row"><span>\u0417\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u043C</span><b>${be.officialArea} \u043C\xB2</b></div>`}function T1(){Dt.setSize(innerWidth,innerHeight,!1),at.aspect=innerWidth/innerHeight,ct==="doll"&&(Ut.dist=Math.max(Ut.dist,at.aspect<1?17:13)),Un()}addEventListener("resize",T1);jf(ct);ri();Cf();k3();Js();Qe.get("tapeon")&&el(!0);Qe.get("painton")&&(Qe.get("ptab")&&(bt=Qe.get("ptab")),Cc(!0),Qe.get("cmp")!=null&&bt==="vars"&&tn[+Qe.get("cmp")]&&(Pf(tn[+Qe.get("cmp")]),Qe.get("split")&&(It.split=+Qe.get("split"),Pc()),Es()));Pr==="closet"&&(document.querySelector(".title p").textContent="77,3 \u043C\xB2 \xB7 \u0434\u0432\u0456 \u043A\u0456\u043C\u043D\u0430\u0442\u0438 \xB7 \u0437 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u043D\u043E\u044E");Qe.get("dist")&&(Ut.dist=+Qe.get("dist"));var Pm=performance.now(),Wm=0,po=16,Xm=0;function z3(n){++Wm<6||(po+=(Math.min(n,100)-po)*.08,!(++Xm<45)&&(Xm=0,Ir!=="high"&&(po>24&&Ei>.6?(Sm=Ei*.97,Ei=Math.max(.6,Ei*.87),qe.set("movePR",Ei),po=18):po>30&&Ir==="auto"&&!Dr&&++E1>=3?(qe.set("autoLite",!0),og("auto")):po<17.8&&Ei<Sm-.02&&(Ei=Math.min(Sm,Ei*1.07),qe.set("movePR",Ei)))))}var E1=0;function og(n,e){Ir=n,e||(qe.set("q",n),n!=="auto"&&qe.set("autoLite",!1)),Dr=n==="lite"||n==="auto"&&qe.get("autoLite",!1),n==="high"?Ei=Lf:n==="lite"&&(Ei=Math.min(Ei,1)),E1=0,po=16,Xm=0,document.querySelectorAll("[data-q]").forEach(t=>t.classList.toggle("on",t.dataset.q===n)),ee("qNote").textContent=n==="auto"?Dr?"\u0410\u0432\u0442\u043E: \u043F\u043B\u0430\u043D\u0448\u0435\u0442\u0443 \u0431\u0443\u043B\u043E \u0432\u0430\u0436\u043A\u043E, \u0442\u043E\u0436 \u0443\u0432\u0456\u043C\u043A\u043D\u0435\u043D\u043E \u043B\u0435\u0433\u0448\u0438\u0439 \u043C\u0430\u043B\u044E\u043D\u043E\u043A.":"\u0410\u0432\u0442\u043E: \u043F\u043E\u043A\u0438 \u0440\u0443\u0445\u0430\u0454\u0448\u0441\u044F \u2014 \u043C\u0430\u043B\u044E\u043D\u043E\u043A \u0442\u0440\u043E\u0445\u0438 \u043F\u0440\u043E\u0441\u0442\u0456\u0448\u0438\u0439, \u0437\u0443\u043F\u0438\u043D\u0438\u0448\u0441\u044F \u2014 \u0441\u0442\u0430\u0454 \u0447\u0456\u0442\u043A\u0438\u043C. \u0421\u0430\u043C\u0435 \u043F\u0456\u0434\u043B\u0430\u0448\u0442\u043E\u0432\u0443\u0454\u0442\u044C\u0441\u044F \u043F\u0456\u0434 \u043F\u043B\u0430\u043D\u0448\u0435\u0442.":n==="lite"?"\u041B\u0435\u0433\u043A\u0430: \u0431\u0435\u0437 \u0432\u0456\u0434\u0431\u043B\u0438\u0441\u043A\u0456\u0432 \u0456 \u043C'\u044F\u043A\u043E\u0433\u043E \u0441\u0432\u0456\u0442\u043B\u0430 \u0437 \u0432\u0456\u043A\u043E\u043D \u2014 \u0434\u043B\u044F \u0441\u043B\u0430\u0431\u043A\u043E\u0433\u043E \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u044E \u0430\u0431\u043E \u0449\u043E\u0431 \u043C\u0435\u043D\u0448\u0435 \u0433\u0440\u0456\u0432\u0441\u044F.":"\u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0430: \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u0441\u043F\u0440\u043E\u0449\u0443\u0454\u0442\u044C\u0441\u044F \u043D\u0430\u0432\u0456\u0442\u044C \u0443 \u0440\u0443\u0441\u0456.",ri()}document.querySelectorAll("[data-q]").forEach(n=>n.addEventListener("click",()=>og(n.dataset.q)));var In=null,Df=!1,qm=0,y_=0,lc=Qe.get("phmax")?+Qe.get("phmax"):400,__=n=>[...new Set(be.rooms.flatMap(e=>e.rects.flatMap(t=>[t[n],t[n+2]])).concat(be.walls.filter(e=>!e.ext&&e.axis==="x"==(n===1)).flatMap(e=>[e.t1,e.t2])).map(e=>+e.toFixed(3)))];function b_(n,e,t,i){let s=Math.floor((e-Wt.x0)*Ki/(Wt.x1-Wt.x0)),r=Math.floor((t-Wt.z0)*Is/(Wt.z1-Wt.z0));if(s<0||r<0||s>=Ki||r>=Is)return!1;let o=(r*Ki+s)*4;return n[o+3]<128?!1:(i.setRGB(n[o]/255,n[o+1]/255,n[o+2]/255,_n),!0)}var M_=n=>{for(let e=3;e<n.length;e+=4)if(n[e]>127)return!0;return!1};function H3(n){return n===Br?M_(Of)?(t,i,s,r)=>b_(Of,t,i,r)||r.copy(n.material.color):null:!(n.material===Re.wall||n.material===Re.ext||n.userData.wallLike&&n.material.userData.kind==="plaster")||!(qn.n.value>0||M_(Bf))?null:(t,i,s,r)=>{for(let o=0;o<qn.n.value;o++){let a=qn.a.value[o],l=qn.b.value[o],c=a.x>.5,u=c?s.x:s.z,f=c?t:i,h=c?i:t;if(u*l.w>.5&&Math.abs(f-a.y)<.05&&h>=a.z&&h<=a.w)return r.setRGB(l.x,l.y,l.z),!0}return b_(Bf,t+s.x*.06,i+s.z*.06,r)||r.copy(n.material.color)}}async function A1(){if(In||Df)return;Df=!0,el(!1),Cc(!1);for(let t of["styles","sunp"])ee(t).hidden=!0;ee("panel").classList.remove("open"),Ac(),document.body.classList.add("photo"),ee("phMsg").textContent="\u0413\u043E\u0442\u0443\u044E \u0441\u0446\u0435\u043D\u0443\u2026",ee("phBar").style.width="0",Be.goal=null,hc(),qi.clear();let n=Math.min(innerWidth,innerHeight)<600||matchMedia("(pointer:coarse)").matches,e=Qe.get("phpx")?+Qe.get("phpx"):n?5e5:125e4;Lr=Math.min(Vf,Math.sqrt(e/Math.max(1,innerWidth*innerHeight))),Dt.setPixelRatio(Lr),W_(),Dt.render(Gt,at),await new Promise(t=>setTimeout(t,80));try{let t=vf(xf(we.y,we.m,we.d,we.h)),i=Ti?-20:t.el,s=vi.smoothstep(i,-7,6),r=vi.smoothstep(i,0,14);In=await Wy(Dt,{scene:Gt,camera:at,glass:Re.glass,paint:H3,xs:__(0),zs:__(1),lampsOn:kf,lampColor:new Pe(16769204),inside:ct==="walk",outside:Rs.g||Rs.group||Rs,room:(be.rooms.find(o=>o.rects.some(([a,l,c,u])=>Be.x>a&&Be.x<c&&Be.z>l&&Be.z<u))||{}).rects,windows:be.walls.filter(o=>o.ext&&o.axis==="x"&&o.t1>1).flatMap(o=>(o.holes||[]).filter(a=>a.type!=="door").map(a=>[a.a,a.b,o.t2+.02])),winY:[be.winSill,be.winTop],lamps:Ri.filter(Zf).map(o=>({p:[o.x,o.y,o.z],size:o.size||.12,k:o.power/2.2,col:o.col})),bounces:ct==="walk"?7:5,tiles:n?3:2,tex:n?512:1024,key:kf&&eg?.2:.3,sky:{hor:yo.hor.value,top:yo.top.value,ground:new Pe(9276548).multiplyScalar(.5*s),sky:.02+1.5*s,glow:s*r*.8,sun:11*r,sunDir:yf(t.az,Math.max(t.el,.5),we.orient),sunCol:Pn.color.clone()}}),qm=0}catch(t){console.error(t),In=null,ee("phMsg").textContent="\u0426\u0435\u0439 \u043F\u0440\u0438\u0441\u0442\u0440\u0456\u0439 \u043D\u0435 \u043F\u043E\u0442\u044F\u0433\u043D\u0443\u0432 \xAB\u0424\u043E\u0442\u043E\xBB",setTimeout(()=>{In||wo()},4500)}Df=!1}function wo(){Df||(In&&In.stop(),In=null,document.body.classList.remove("photo"),Un(!0))}function V3(n){if(In.samples>=lc){qm||(In.show(lc),qm=1,ee("phMsg").textContent="\u0413\u043E\u0442\u043E\u0432\u043E",ee("phBar").style.width="100%");return}if(In.step(),In.compiling){ee("phMsg").textContent="\u0413\u043E\u0442\u0443\u044E \u0441\u0432\u0456\u0442\u043B\u043E, \u0432\u043F\u0435\u0440\u0448\u0435 \u0434\u043E \u0445\u0432\u0438\u043B\u0438\u043D\u0438";return}n-y_>250&&In.show(lc)&&(y_=n,ee("phMsg").textContent=`\u041F\u0440\u043E\u044F\u0432\u043B\u044F\u044E ${Math.round(In.samples/lc*100)}%`,ee("phBar").style.width=In.samples/lc*100+"%")}ee("bPhoto").onclick=A1;ee("phClose").onclick=wo;Ks.addEventListener("pointerdown",()=>{In&&wo()});Ks.addEventListener("wheel",()=>{In&&wo()},{passive:!0});addEventListener("keydown",n=>{In&&(n.key==="Escape"||/^(Arrow|Key[WASD])/.test(n.code))&&wo()});addEventListener("resize",()=>{In&&wo()});var Mr=null,w_=!1;function G3(){if(w_||!jm)return!1;try{if(!Mr){let n=new hf(Dt,new Jt(4,4,{type:$t,samples:4}));n.addPass(new ff(Gt,at));let e=new rc(Gt,at,4,4),t=e.render.bind(e);e.render=(...i)=>{let s=[Qa,Lm.m,Ec.m,Mc].map(r=>[r,r.visible]);for(let[r]of s)r.visible=!1;at.layers.disable(2);try{t(...i)}finally{at.layers.enable(2);for(let[r,o]of s)r.visible=o}},e.blendIntensity=.85,e.updateGtaoMaterial({radius:.38,distanceExponent:1.4,thickness:.6,scale:1.15,samples:24,distanceFallOff:1,screenSpaceRadius:!1}),e.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16}),n.addPass(e),n.addPass(new mf),Mr=n}return(Mr._pixelRatio!==Lr||Mr._width!==innerWidth||Mr._height!==innerHeight)&&(Mr.setPixelRatio(Lr),Mr.setSize(innerWidth,innerHeight)),Mr.render(),!0}catch(n){return console.warn(n),w_=!0,Dt.setRenderTarget(null),!1}}var R1=0;function C1(n){if(requestAnimationFrame(C1),In){V3(n),Pm=n;return}let e=n-Pm,t=Math.min(.05,e/1e3);Pm=n;let i=Cs.size>0||!!$i;if(ct==="walk"){let r=0,o=0;if($i&&(r=$i.x,o=$i.y),(qi.has("w")||qi.has("ArrowUp"))&&(o=-1),(qi.has("s")||qi.has("ArrowDown"))&&(o=1),(qi.has("a")||qi.has("ArrowLeft"))&&(r=-1),(qi.has("d")||qi.has("ArrowRight"))&&(r=1),r||o){Be.goal=null,hc(),i=!0;let a=1.6*t,l=Math.sin(Be.yaw),c=Math.cos(Be.yaw);c_((c*r-l*o)*a,(l*r+c*o)*a),Be.bob+=t*9*Math.min(1,Math.hypot(r,o))}else if(Be.goal){i=!0;let a=Be.goal,l=a.x-Be.x,c=a.z-Be.z,u=Math.hypot(l,c),h=(Math.atan2(l,-c)-Be.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(Be.yaw+=h*Math.min(1,t*5),u<.15)Be.goal=null,hc();else{let d=Math.min(u,1.4*t)*(Math.abs(h)>1.2?.3:1),g=Be.x,x=Be.z;c_(l/u*d,c/u*d),Be.bob+=t*9,Math.hypot(Be.x-g,Be.z-x)<d*.2?++a.stuck>20&&(Be.goal=null,hc()):a.stuck=0}}}else ct==="doll"&&!Cs.size&&!js&&!Bi&&Qe.get("still")==null&&W3(n)&&(Ut.yaw+=t*.04,i=!0);AA(t)&&(i=!0,Tf=!0),i&&(Ef=n);let s=n-Ef<200?Ei:S_();if(Math.abs(s-Lr)>.01&&(Lr=s,Dt.setPixelRatio(s),mo=Math.max(mo,1)),!i&&mo<=0){Wm=0;return}mo>0&&mo--,i?z3(e):Wm=0,W_(),Tf&&(Dt.shadowMap.needsUpdate=!0,Tf=!1),It?L3():!i&&n-Ef>=200&&!Dr&&ct!=="plan"&&G3()||Dt.render(Gt,at),R1++,O3(),u3(),l3(!i),M3(),r3()}var P1=0;Ks.addEventListener("pointerdown",()=>P1=performance.now());var W3=n=>n-P1>8e3;og(Ir,!0);requestAnimationFrame(C1);setInterval(()=>qe.set("yaw",Ut.yaw),5e3);window.__kv={daylight:BA,takePhoto:A1,closePhoto:wo,photo:()=>In,estimate:w1,cmp:()=>It,vars:()=>tn,paintSet:()=>Tt,survey:M1,setTape:el,setTapeKind:l1,tapes:()=>oi,areas:()=>ai,areaTap:a1,setMode:jf,walker:Be,orbit:Ut,solids:hn,P:be,openables:Nr,stats:()=>({calls:Dt.info.render.calls,tris:Dt.info.render.triangles,geos:Dt.info.memory.geometries,tex:Dt.info.memory.textures,progs:Dt.info.programs.length,frames:R1,free:(n,e)=>!Ga(n,e),pr:Lr,movePR:Ei,quality:Ir,lite:Dr}),invalidate:Un,renderer:Dt,scene:Gt,sun:Pn};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
