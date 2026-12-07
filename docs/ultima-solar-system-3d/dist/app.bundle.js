var UltimaSolarSystem3d=(()=>{var _i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Tn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lu=0,ql=1,cu=2;var ah=1,hu=2,Dn=3,Mn=0,Ge=1,He=2,yn=0,We=1,ae=2,Zl=3,$l=4,uu=5,ui=100,du=101,fu=102,pu=103,mu=104,gu=200,vu=201,xu=202,_u=203,Ja=204,ja=205,yu=206,Mu=207,bu=208,Su=209,Eu=210,Tu=211,wu=212,Au=213,Ru=214,Qa=0,to=1,eo=2,Wi=3,no=4,io=5,so=6,ro=7,oh=0,Cu=1,Pu=2,jn=0,Iu=1,Lu=2,Du=3,gl=4,Uu=5,Nu=6,Ou=7;var lh=300,Xi=301,Yi=302,ao=303,oo=304,Gr=306,$t=1e3,Be=1001,lo=1002,dn=1003,Fu=1004;var ks=1005;var Ve=1006,_a=1007;var Un=1008;var kn=1009,ch=1010,hh=1011,Ts=1012,vl=1013,fi=1014,Nn=1015,gn=1016,xl=1017,_l=1018,qi=1020,uh=35902,dh=1021,fh=1022,un=1023,ph=1024,mh=1025,Hi=1026,Zi=1027,gh=1028,yl=1029,vh=1030,Ml=1031;var bl=1033,pr=33776,mr=33777,gr=33778,vr=33779,co=35840,ho=35841,uo=35842,fo=35843,po=36196,mo=37492,go=37496,vo=37808,xo=37809,_o=37810,yo=37811,Mo=37812,bo=37813,So=37814,Eo=37815,To=37816,wo=37817,Ao=37818,Ro=37819,Co=37820,Po=37821,xr=36492,Io=36494,Lo=36495,xh=36283,Do=36284,Uo=36285,No=36286;var _r=2300,Oo=2301,ya=2302,Kl=2400,Jl=2401,jl=2402;var Bu=3200,ku=3201;var _h=0,zu=1,Kn="",en="srgb",Qi="srgb-linear",Wr="linear",ie="srgb";var bi=7680;var Ql=519,Hu=512,Vu=513,Gu=514,yh=515,Wu=516,Xu=517,Yu=518,qu=519,Fo=35044;var tc="300 es",On=2e3,yr=2001,zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ec=1234567,bs=Math.PI/180,ws=180/Math.PI;function Fn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Sl(i,t){return(i%t+t)%t}function Zu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $u(i,t,e){return i!==t?(e-i)/(t-i):0}function Ss(i,t,e){return(1-e)*i+e*t}function Ku(i,t,e,n){return Ss(i,t,1-Math.exp(-e*n))}function Ju(i,t=1){return t-Math.abs(Sl(i,t*2)-t)}function ju(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function td(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ed(i,t){return i+Math.random()*(t-i)}function nd(i){return i*(.5-Math.random())}function id(i){i!==void 0&&(ec=i);let t=ec+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sd(i){return i*bs}function rd(i){return i*ws}function ad(i){return(i&i-1)===0&&i!==0}function od(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xt={DEG2RAD:bs,RAD2DEG:ws,generateUUID:Fn,clamp:Pe,euclideanModulo:Sl,mapLinear:Zu,inverseLerp:$u,lerp:Ss,damp:Ku,pingpong:Ju,smoothstep:ju,smootherstep:Qu,randInt:td,randFloat:ed,randFloatSpread:nd,seededRandom:id,degToRad:sd,radToDeg:rd,isPowerOfTwo:ad,ceilPowerOfTwo:od,floorPowerOfTwo:ld,setQuaternionFromProperEuler:cd,normalize:ne,denormalize:hn},ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],y=s[1],_=s[4],x=s[7],C=s[2],E=s[5],w=s[8];return r[0]=a*v+o*y+l*C,r[3]=a*m+o*_+l*E,r[6]=a*f+o*x+l*w,r[1]=c*v+h*y+u*C,r[4]=c*m+h*_+u*E,r[7]=c*f+h*x+u*w,r[2]=d*v+p*y+g*C,r[5]=d*m+p*_+g*E,r[8]=d*f+p*x+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ma=new Ut;function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hd(){let i=Mr("canvas");return i.style.display="block",i}var nc={};function ys(i){i in nc||(nc[i]=!0,console.warn(i))}function ud(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function dd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?Wr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ic=[.64,.33,.3,.6,.15,.06],sc=[.2126,.7152,.0722],rc=[.3127,.329],ac=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Qi]:{primaries:ic,whitePoint:rc,transfer:Wr,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:sc,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:ic,whitePoint:rc,transfer:ie,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:sc,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var Si,Bo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Si===void 0&&(Si=Mr("canvas")),Si.width=t.width,Si.height=t.height;let n=Si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pd=0,br=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ba(s[a].image)):r.push(ba(s[a]))}else r=ba(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var md=0,Ke=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Be,s=Be,r=Ve,a=Un,o=un,l=kn,c=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Fn(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $t:t.x=t.x-Math.floor(t.x);break;case Be:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $t:t.y=t.y-Math.floor(t.y);break;case Be:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=lh;Ke.DEFAULT_ANISOTROPY=1;var se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,x=(p+1)/2,C=(f+1)/2,E=(h+d)/4,w=(u+v)/4,I=(g+m)/4;return _>x&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=w/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=I/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=w/r,s=I/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends zn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new br(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sr=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*v,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let C=Math.sqrt(_),E=Math.atan2(C,f*y);m=Math.sin(m*E)/C,o=Math.sin(o*E)/C}let x=o*y;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,u=u*m+v*x,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sa=new A,lc=new Je,pi=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(t.matrixWorld),this.union(zs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Hs.subVectors(this.max,us),Ei.subVectors(t.a,us),Ti.subVectors(t.b,us),wi.subVectors(t.c,us),Wn.subVectors(Ti,Ei),Xn.subVectors(wi,Ti),si.subVectors(Ei,wi);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-si.z,si.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,si.z,0,-si.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-si.y,si.x,0];return!Ea(e,Ei,Ti,wi,Hs)||(e=[1,0,0,0,1,0,0,0,1],!Ea(e,Ei,Ti,wi,Hs))?!1:(Vs.crossVectors(Wn,Xn),e=[Vs.x,Vs.y,Vs.z],Ea(e,Ei,Ti,wi,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rn=[new A,new A,new A,new A,new A,new A,new A,new A],an=new A,zs=new pi,Ei=new A,Ti=new A,wi=new A,Wn=new A,Xn=new A,si=new A,us=new A,Hs=new A,Vs=new A,ri=new A;function Ea(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ri.fromArray(i,r);let o=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gd=new pi,ds=new A,Ta=new A,mi=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);let e=ds.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(Ta)),this.expandByPoint(ds.copy(t.center).sub(Ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new A,wa=new A,Gs=new A,Yn=new A,Aa=new A,Ws=new A,Ra=new A,Qn=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wa.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(wa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Gs),o=Yn.dot(this.direction),l=-Yn.dot(Gs),c=Yn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wa).addScaledVector(Gs,d),p}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);let n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,s,r){Aa.subVectors(e,t),Ws.subVectors(n,t),Ra.crossVectors(Aa,Ws);let a=this.direction.dot(Ra),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yn.subVectors(this.origin,t);let l=o*this.direction.dot(Ws.crossVectors(Yn,Ws));if(l<0)return null;let c=o*this.direction.dot(Aa.cross(Yn));if(c<0||l+c>a)return null;let h=-o*Yn.dot(Ra);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,v,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),a=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,xd)}lookAt(t,e,n){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),qn.crossVectors(n,Ze),qn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),qn.crossVectors(n,Ze)),qn.normalize(),Xs.crossVectors(Ze,qn),s[0]=qn.x,s[4]=Xs.x,s[8]=Ze.x,s[1]=qn.y,s[5]=Xs.y,s[9]=Ze.y,s[2]=qn.z,s[6]=Xs.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],y=n[3],_=n[7],x=n[11],C=n[15],E=s[0],w=s[4],I=s[8],S=s[12],M=s[1],R=s[5],z=s[9],F=s[13],O=s[2],Y=s[6],k=s[10],X=s[14],B=s[3],$=s[7],tt=s[11],rt=s[15];return r[0]=a*E+o*M+l*O+c*B,r[4]=a*w+o*R+l*Y+c*$,r[8]=a*I+o*z+l*k+c*tt,r[12]=a*S+o*F+l*X+c*rt,r[1]=h*E+u*M+d*O+p*B,r[5]=h*w+u*R+d*Y+p*$,r[9]=h*I+u*z+d*k+p*tt,r[13]=h*S+u*F+d*X+p*rt,r[2]=g*E+v*M+m*O+f*B,r[6]=g*w+v*R+m*Y+f*$,r[10]=g*I+v*z+m*k+f*tt,r[14]=g*S+v*F+m*X+f*rt,r[3]=y*E+_*M+x*O+C*B,r[7]=y*w+_*R+x*Y+C*$,r[11]=y*I+_*z+x*k+C*tt,r[15]=y*S+_*F+x*X+C*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+v*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],y=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,_=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,x=h*v*c-g*u*c+g*o*p-a*v*p-h*o*f+a*u*f,C=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,E=e*y+n*_+s*x+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=y*w,t[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*w,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*f+n*l*f)*w,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*w,t[4]=_*w,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*w,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*w,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*w,t[8]=x*w,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*f-e*u*f)*w,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*f+e*o*f)*w,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*w,t[12]=C*w,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*w,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*w,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,v=a*h,m=a*u,f=o*u,y=l*c,_=l*h,x=l*u,C=n.x,E=n.y,w=n.z;return s[0]=(1-(v+f))*C,s[1]=(p+x)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(d+f))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+_)*w,s[9]=(m-y)*w,s[10]=(1-(d+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ai.set(s[0],s[1],s[2]).length(),a=Ai.set(s[4],s[5],s[6]).length(),o=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);let c=1/r,h=1/a,u=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=On){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(o===On)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===yr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=On){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,p=(n+s)*h,g,v;if(o===On)g=(a+r)*u,v=-2*u;else if(o===yr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ai=new A,on=new re,vd=new A(0,0,0),xd=new A(1,1,1),qn=new A,Xs=new A,Ze=new A,cc=new re,hc=new Je,bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hc.setFromEuler(this),this.setFromQuaternion(hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_d=0,uc=new A,Ri=new Je,Pn=new re,Ys=new A,fs=new A,yd=new A,Md=new Je,dc=new A(1,0,0),fc=new A(0,1,0),pc=new A(0,0,1),mc={type:"added"},bd={type:"removed"},Ci={type:"childadded",child:null},Ca={type:"childremoved",child:null},Le=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new bn,n=new Je,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Ut}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.premultiply(Ri),this}rotateX(t){return this.rotateOnAxis(dc,t)}rotateY(t){return this.rotateOnAxis(fc,t)}rotateZ(t){return this.rotateOnAxis(pc,t)}translateOnAxis(t,e){return uc.copy(t).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dc,t)}translateY(t){return this.translateOnAxis(fc,t)}translateZ(t){return this.translateOnAxis(pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(fs,Ys,this.up):Pn.lookAt(Ys,fs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Ri.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mc),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),Ca.child=t,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mc),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Le.DEFAULT_UP=new A(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new A,In=new A,Pa=new A,Ln=new A,Pi=new A,Ii=new A,gc=new A,Ia=new A,La=new A,Da=new A,Ua=new se,Na=new se,Oa=new se,Jn=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ln.subVectors(s,e),In.subVectors(n,e),Pa.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(In),l=ln.dot(Pa),c=In.dot(In),h=In.dot(Pa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ua.setScalar(0),Na.setScalar(0),Oa.setScalar(0),Ua.fromBufferAttribute(t,e),Na.fromBufferAttribute(t,n),Oa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ua,r.x),a.addScaledVector(Na,r.y),a.addScaledVector(Oa,r.z),a}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),In.subVectors(t,e),ln.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),In.subVectors(this.a,this.b),ln.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Pi.subVectors(s,n),Ii.subVectors(r,n),Ia.subVectors(t,n);let l=Pi.dot(Ia),c=Ii.dot(Ia);if(l<=0&&c<=0)return e.copy(n);La.subVectors(t,s);let h=Pi.dot(La),u=Ii.dot(La);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Pi,a);Da.subVectors(t,r);let p=Pi.dot(Da),g=Ii.dot(Da);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ii,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return gc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(gc,o);let f=1/(m+v+d);return a=v*f,o=d*f,e.copy(n).addScaledVector(Pi,a).addScaledVector(Ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Fa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Q=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=Sl(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fa(a,r,t+1/3),this.g=Fa(a,r,t),this.b=Fa(a,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=bh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Zt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Pe(Ce.r*255,0,255))*65536+Math.round(Pe(Ce.g*255,0,255))*256+Math.round(Pe(Ce.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ce.copy(this),e);let n=Ce.r,s=Ce.g,r=Ce.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=en){Zt.fromWorkingColorSpace(Ce.copy(this),t);let e=Ce.r,n=Ce.g,s=Ce.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(qs);let n=Ss(Zn.h,qs.h,e),s=Ss(Zn.s,qs.s,e),r=Ss(Zn.l,qs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new Q;Q.NAMES=bh;var Sd=0,Sn=class extends zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Fn(),this.name="",this.blending=We,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=ja,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==We&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ja&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ti=class extends Sn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ye=new A,Zs=new ct,wt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fo,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fo&&(t.usage=this.usage),t}};var Er=class extends wt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tr=class extends wt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends wt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ed=0,tn=new re,Ba=new Le,Li=new A,$e=new pi,ps=new pi,Te=new A,Ft=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?Tr:Er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors($e.min,ps.min),$e.expandByPoint(Te),Te.addVectors($e.max,ps.max),$e.expandByPoint(Te)):($e.expandByPoint(ps.min),$e.expandByPoint(ps.max))}$e.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Te.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(t,c),Te.add(Li)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new A,l[I]=new A;let c=new A,h=new A,u=new A,d=new ct,p=new ct,g=new ct,v=new A,m=new A;function f(I,S,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[I].add(v),o[S].add(v),o[M].add(v),l[I].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,S=y.length;I<S;++I){let M=y[I],R=M.start,z=M.count;for(let F=R,O=R+z;F<O;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new A,x=new A,C=new A,E=new A;function w(I){C.fromBufferAttribute(s,I),E.copy(C);let S=o[I];_.copy(S),_.sub(C.multiplyScalar(C.dot(S))).normalize(),x.crossVectors(E,S);let R=x.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,R)}for(let I=0,S=y.length;I<S;++I){let M=y[I],R=M.start,z=M.count;for(let F=R,O=R+z;F<O;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new wt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vc=new re,ai=new Qn,$s=new mi,xc=new A,Ks=new A,Js=new A,js=new A,ka=new A,Qs=new A,_c=new A,tr=new A,le=class extends Le{constructor(t=new Ft,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ka.fromBufferAttribute(u,t),a?Qs.addScaledVector(ka,h):Qs.addScaledVector(ka.sub(e),h))}e.add(Qs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),ai.copy(t.ray).recast(t.near),!($s.containsPoint(ai.origin)===!1&&(ai.intersectSphere($s,xc)===null||ai.origin.distanceToSquared(xc)>(t.far-t.near)**2))&&(vc.copy(r).invert(),ai.copy(t.ray).applyMatrix4(vc),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,C=_;x<C;x+=3){let E=o.getX(x),w=o.getX(x+1),I=o.getX(x+2);s=er(this,f,t,n,c,h,u,E,w,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let y=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=er(this,a,t,n,c,h,u,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,C=_;x<C;x+=3){let E=x,w=x+1,I=x+2;s=er(this,f,t,n,c,h,u,E,w,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let y=m,_=m+1,x=m+2;s=er(this,a,t,n,c,h,u,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Td(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Mn,o),l===null)return null;tr.copy(o),tr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tr);return c<e.near||c>e.far?null:{distance:c,point:tr.clone(),object:i}}function er(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ks),i.getVertexPosition(l,Js),i.getVertexPosition(c,js);let h=Td(i,t,e,n,Ks,Js,js,_c);if(h){let u=new A;Jn.getBarycoord(_c,Ks,Js,js,u),s&&(h.uv=Jn.getInterpolatedAttribute(s,o,l,c,u,new ct)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,o,l,c,u,new ct)),a&&(h.normal=Jn.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new A,materialIndex:0};Jn.getNormal(Ks,Js,js,d.normal),h.face=d,h.barycoord=u}return h}var Rs=class i extends Ft{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function g(v,m,f,y,_,x,C,E,w,I,S){let M=x/w,R=C/I,z=x/2,F=C/2,O=E/2,Y=w+1,k=I+1,X=0,B=0,$=new A;for(let tt=0;tt<k;tt++){let rt=tt*R-F;for(let Mt=0;Mt<Y;Mt++){let bt=Mt*M-z;$[v]=bt*y,$[m]=rt*_,$[f]=O,c.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[f]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(Mt/w),u.push(1-tt/I),X+=1}}for(let tt=0;tt<I;tt++)for(let rt=0;rt<w;rt++){let Mt=d+rt+Y*tt,bt=d+rt+Y*(tt+1),W=d+(rt+1)+Y*(tt+1),j=d+(rt+1)+Y*tt;l.push(Mt,bt,j),l.push(bt,W,j),B+=6}o.addGroup(p,B,S),p+=B,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $i(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fe(i){let t={};for(let e=0;e<i.length;e++){let n=$i(i[e]);for(let s in n)t[s]=n[s]}return t}function wd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var ts={clone:$i,merge:Fe},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Sn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},wr=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new A,yc=new ct,Mc=new ct,Ie=class extends wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,yc,Mc),e.subVectors(Mc,yc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Di=-90,Ui=1,Ho=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(Di,Ui,t,e);s.layers=this.layers,this.add(s);let r=new Ie(Di,Ui,t,e);r.layers=this.layers,this.add(r);let a=new Ie(Di,Ui,t,e);a.layers=this.layers,this.add(a);let o=new Ie(Di,Ui,t,e);o.layers=this.layers,this.add(o);let l=new Ie(Di,Ui,t,e);l.layers=this.layers,this.add(l);let c=new Ie(Di,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ar=class extends Ke{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Xi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vo=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rs(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:yn});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=Ve),new Ho(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},za=new A,Cd=new A,Pd=new Ut,cn=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=za.subVectors(n,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pd.getNormalMatrix(t),s=this.coplanarPoint(za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},oi=new mi,nr=new A,Cs=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],y=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,m-p,x-f).normalize(),n[1].setComponents(l+r,d+c,m+p,x+f).normalize(),n[2].setComponents(l+a,d+h,m+g,x+y).normalize(),n[3].setComponents(l-a,d-h,m-g,x-y).normalize(),n[4].setComponents(l-o,d-u,m-v,x-_).normalize(),e===On)n[5].setComponents(l+o,d+u,m+v,x+_).normalize();else if(e===yr)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Eh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Id(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Rr=class i extends Ft{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let y=f*d-a;for(let _=0;_<c;_++){let x=_*u-r;g.push(x,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let _=y+c*f,x=y+c*(f+1),C=y+1+c*(f+1),E=y+1+c*f;p.push(_,x,E),p.push(x,C,E)}this.setIndex(p),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dd=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bd=`#ifdef USE_AOMAP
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
#endif`,kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zd=`#ifdef USE_BATCHING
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
#endif`,Hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ef=`#define PI 3.141592653589793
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
} // validated`,nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sf=`vec3 transformedNormal = objectNormal;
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
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yf=`#ifdef USE_GRADIENTMAP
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
}`,Mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pf=`PhysicalMaterial material;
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
#endif`,If=`struct PhysicalMaterial {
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
}`,Lf=`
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vf=`#if defined( USE_POINTS_UV )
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
#endif`,Gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ep=`#ifdef USE_NORMALMAP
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
#endif`,np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vp=`float getShadowMask() {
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
}`,xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,Hp=`#define DISTANCE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`uniform float scale;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,jp=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,tm=`#define PHONG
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
}`,em=`#define PHONG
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
}`,nm=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,sm=`#define TOON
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
}`,rm=`#define TOON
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
}`,am=`uniform float size;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 color;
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
}`,hm=`uniform float rotation;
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
}`,um=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Ld,alphahash_pars_fragment:Dd,alphamap_fragment:Ud,alphamap_pars_fragment:Nd,alphatest_fragment:Od,alphatest_pars_fragment:Fd,aomap_fragment:Bd,aomap_pars_fragment:kd,batching_pars_vertex:zd,batching_vertex:Hd,begin_vertex:Vd,beginnormal_vertex:Gd,bsdfs:Wd,iridescence_fragment:Xd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Zd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Kd,color_fragment:Jd,color_pars_fragment:jd,color_pars_vertex:Qd,color_vertex:tf,common:ef,cube_uv_reflection_fragment:nf,defaultnormal_vertex:sf,displacementmap_pars_vertex:rf,displacementmap_vertex:af,emissivemap_fragment:of,emissivemap_pars_fragment:lf,colorspace_fragment:cf,colorspace_pars_fragment:hf,envmap_fragment:uf,envmap_common_pars_fragment:df,envmap_pars_fragment:ff,envmap_pars_vertex:pf,envmap_physical_pars_fragment:Tf,envmap_vertex:mf,fog_vertex:gf,fog_pars_vertex:vf,fog_fragment:xf,fog_pars_fragment:_f,gradientmap_pars_fragment:yf,lightmap_pars_fragment:Mf,lights_lambert_fragment:bf,lights_lambert_pars_fragment:Sf,lights_pars_begin:Ef,lights_toon_fragment:wf,lights_toon_pars_fragment:Af,lights_phong_fragment:Rf,lights_phong_pars_fragment:Cf,lights_physical_fragment:Pf,lights_physical_pars_fragment:If,lights_fragment_begin:Lf,lights_fragment_maps:Df,lights_fragment_end:Uf,logdepthbuf_fragment:Nf,logdepthbuf_pars_fragment:Of,logdepthbuf_pars_vertex:Ff,logdepthbuf_vertex:Bf,map_fragment:kf,map_pars_fragment:zf,map_particle_fragment:Hf,map_particle_pars_fragment:Vf,metalnessmap_fragment:Gf,metalnessmap_pars_fragment:Wf,morphinstance_vertex:Xf,morphcolor_vertex:Yf,morphnormal_vertex:qf,morphtarget_pars_vertex:Zf,morphtarget_vertex:$f,normal_fragment_begin:Kf,normal_fragment_maps:Jf,normal_pars_fragment:jf,normal_pars_vertex:Qf,normal_vertex:tp,normalmap_pars_fragment:ep,clearcoat_normal_fragment_begin:np,clearcoat_normal_fragment_maps:ip,clearcoat_pars_fragment:sp,iridescence_pars_fragment:rp,opaque_fragment:ap,packing:op,premultiplied_alpha_fragment:lp,project_vertex:cp,dithering_fragment:hp,dithering_pars_fragment:up,roughnessmap_fragment:dp,roughnessmap_pars_fragment:fp,shadowmap_pars_fragment:pp,shadowmap_pars_vertex:mp,shadowmap_vertex:gp,shadowmask_pars_fragment:vp,skinbase_vertex:xp,skinning_pars_vertex:_p,skinning_vertex:yp,skinnormal_vertex:Mp,specularmap_fragment:bp,specularmap_pars_fragment:Sp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Tp,transmission_fragment:wp,transmission_pars_fragment:Ap,uv_pars_fragment:Rp,uv_pars_vertex:Cp,uv_vertex:Pp,worldpos_vertex:Ip,background_vert:Lp,background_frag:Dp,backgroundCube_vert:Up,backgroundCube_frag:Np,cube_vert:Op,cube_frag:Fp,depth_vert:Bp,depth_frag:kp,distanceRGBA_vert:zp,distanceRGBA_frag:Hp,equirect_vert:Vp,equirect_frag:Gp,linedashed_vert:Wp,linedashed_frag:Xp,meshbasic_vert:Yp,meshbasic_frag:qp,meshlambert_vert:Zp,meshlambert_frag:$p,meshmatcap_vert:Kp,meshmatcap_frag:Jp,meshnormal_vert:jp,meshnormal_frag:Qp,meshphong_vert:tm,meshphong_frag:em,meshphysical_vert:nm,meshphysical_frag:im,meshtoon_vert:sm,meshtoon_frag:rm,points_vert:am,points_frag:om,shadow_vert:lm,shadow_frag:cm,sprite_vert:hm,sprite_frag:um},at={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},_n={basic:{uniforms:Fe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Fe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Q(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Fe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Fe([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Fe([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Q(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Fe([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Fe([at.points,at.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Fe([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Fe([at.common,at.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Fe([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Fe([at.sprite,at.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Fe([at.common,at.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Fe([at.lights,at.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};_n.physical={uniforms:Fe([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var ir={r:0,b:0,g:0},li=new bn,dm=new re;function fm(i,t,e,n,s,r,a){let o=new Q(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1,x=g(y);x===null?f(o,l):x&&x.isColor&&(f(x,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let x=g(_);x&&(x.isCubeTexture||x.mapping===Gr)?(h===void 0&&(h=new le(new Rs(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:$i(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),li.copy(_.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dm.makeRotationFromEuler(li)),h.material.toneMapped=Zt.getTransfer(x.colorSpace)!==ie,(u!==x||d!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new le(new Rr(2,2),new Wt({name:"BackgroundMaterial",uniforms:$i(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(x.colorSpace)!==ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,_){y.getRGB(ir,Sh(i)),n.buffers.color.setClear(ir.r,ir.g,ir.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:v,addToRenderList:m}}function pm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,R,z,F,O){let Y=!1,k=u(F,z,R);r!==k&&(r=k,c(r.object)),Y=p(M,F,z,O),Y&&g(M,F,z,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(M,R,z,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,R,z){let F=z.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let Y=O[R.id];Y===void 0&&(Y={},O[R.id]=Y);let k=Y[F];return k===void 0&&(k=d(l()),Y[F]=k),k}function d(M){let R=[],z=[],F=[];for(let O=0;O<e;O++)R[O]=0,z[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:F,object:M,attributes:{},index:null}}function p(M,R,z,F){let O=r.attributes,Y=R.attributes,k=0,X=z.getAttributes();for(let B in X)if(X[B].location>=0){let tt=O[B],rt=Y[B];if(rt===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),tt===void 0||tt.attribute!==rt||rt&&tt.data!==rt.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function g(M,R,z,F){let O={},Y=R.attributes,k=0,X=z.getAttributes();for(let B in X)if(X[B].location>=0){let tt=Y[B];tt===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor));let rt={};rt.attribute=tt,tt&&tt.data&&(rt.data=tt.data),O[B]=rt,k++}r.attributes=O,r.attributesNum=k,r.index=F}function v(){let M=r.newAttributes;for(let R=0,z=M.length;R<z;R++)M[R]=0}function m(M){f(M,0)}function f(M,R){let z=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;z[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),O[M]!==R&&(i.vertexAttribDivisor(M,R),O[M]=R)}function y(){let M=r.newAttributes,R=r.enabledAttributes;for(let z=0,F=R.length;z<F;z++)R[z]!==M[z]&&(i.disableVertexAttribArray(z),R[z]=0)}function _(M,R,z,F,O,Y,k){k===!0?i.vertexAttribIPointer(M,R,z,O,Y):i.vertexAttribPointer(M,R,z,F,O,Y)}function x(M,R,z,F){v();let O=F.attributes,Y=z.getAttributes(),k=R.defaultAttributeValues;for(let X in Y){let B=Y[X];if(B.location>=0){let $=O[X];if($===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){let tt=$.normalized,rt=$.itemSize,Mt=t.get($);if(Mt===void 0)continue;let bt=Mt.buffer,W=Mt.type,j=Mt.bytesPerElement,ot=W===i.INT||W===i.UNSIGNED_INT||$.gpuType===vl;if($.isInterleavedBufferAttribute){let nt=$.data,vt=nt.stride,At=$.offset;if(nt.isInstancedInterleavedBuffer){for(let It=0;It<B.locationSize;It++)f(B.location+It,nt.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let It=0;It<B.locationSize;It++)m(B.location+It);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let It=0;It<B.locationSize;It++)_(B.location+It,rt/B.locationSize,W,tt,vt*j,(At+rt/B.locationSize*It)*j,ot)}else{if($.isInstancedBufferAttribute){for(let nt=0;nt<B.locationSize;nt++)f(B.location+nt,$.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let nt=0;nt<B.locationSize;nt++)m(B.location+nt);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let nt=0;nt<B.locationSize;nt++)_(B.location+nt,rt/B.locationSize,W,tt,rt*j,rt/B.locationSize*nt*j,ot)}}else if(k!==void 0){let tt=k[X];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(B.location,tt);break;case 3:i.vertexAttrib3fv(B.location,tt);break;case 4:i.vertexAttrib4fv(B.location,tt);break;default:i.vertexAttrib1fv(B.location,tt)}}}}y()}function C(){I();for(let M in n){let R=n[M];for(let z in R){let F=R[z];for(let O in F)h(F[O].object),delete F[O];delete R[z]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let z in R){let F=R[z];for(let O in F)h(F[O].object),delete F[O];delete R[z]}delete n[M.id]}function w(M){for(let R in n){let z=n[R];if(z[M.id]===void 0)continue;let F=z[M.id];for(let O in F)h(F[O].object),delete F[O];delete z[M.id]}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function mm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function gm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==un&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let I=w===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==kn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Nn&&!I)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:C,maxSamples:E}}function vm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new cn,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,x=f.clippingState||null;l.value=x,x=h(g,d,_,p);for(let C=0;C!==_;++C)x[C]=e[C];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,x=p;_!==v;++_,x+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function xm(i){let t=new WeakMap;function e(a,o){return o===ao?a.mapping=Xi:o===oo&&(a.mapping=Yi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ao||o===oo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Vo(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ps=class extends wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zi=4,bc=[.125,.215,.35,.446,.526,.582],di=20,Ha=new Ps,Sc=new Q,Va=null,Ga=0,Wa=0,Xa=!1,hi=(1+Math.sqrt(5))/2,Ni=1/hi,Ec=[new A(-hi,Ni,0),new A(hi,Ni,0),new A(-Ni,0,hi),new A(Ni,0,hi),new A(0,hi,-Ni),new A(0,hi,Ni),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Cr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Va=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Va,Ga,Wa),this._renderer.xr.enabled=Xa,t.scissorTest=!1,sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Va=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:gn,format:un,colorSpace:Qi,depthBuffer:!1},s=Tc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_m(r)),this._blurMaterial=ym(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,Ha)}_sceneToCubeUV(t,e,n,s){let o=new Ie(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Sc),h.toneMapping=jn,h.autoClear=!1;let p=new ti({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new le(new Rs,p),v=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Sc),v=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let _=this._cubeSize;sr(s,y*_,f>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Xi||t.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;sr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ha)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ec[(s-r-1)%Ec.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new le(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*di-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):di;m>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);let f=[],y=0;for(let w=0;w<di;++w){let I=w/v,S=Math.exp(-I*I/2);f.push(S),w===0?y+=S:w<m&&(y+=2*S)}for(let w=0;w<f.length;w++)f[w]=f[w]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let x=this._sizeLods[s],C=3*x*(s>_-zi?s-_+zi:0),E=4*(this._cubeSize-x);sr(e,C,E,3*x,2*x),l.setRenderTarget(e),l.render(u,Ha)}};function _m(i){let t=[],e=[],n=[],s=i,r=i-zi+1+bc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-zi?l=bc[a-i+zi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,y=new Float32Array(v*g*p),_=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let E=0;E<p;E++){let w=E%3*2/3-1,I=E>2?0:-1,S=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];y.set(S,v*g*E),_.set(d,m*g*E);let M=[E,E,E,E,E,E];x.set(M,f*g*E)}let C=new Ft;C.setAttribute("position",new wt(y,v)),C.setAttribute("uv",new wt(_,m)),C.setAttribute("faceIndex",new wt(x,f)),t.push(C),s>zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tc(i,t,e){let n=new ke(i,t,e);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ym(i,t,e){let n=new Float32Array(di),s=new A(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:El(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function wc(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:El(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Ac(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function El(){return`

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
	`}function Mm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ao||l===oo,h=l===Xi||l===Yi;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Cr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Cr(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function bm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Sm(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let y=p.array;v=p.version;for(let _=0,x=y.length;_<x;_+=3){let C=y[_+0],E=y[_+1],w=y[_+2];d.push(C,E,E,w,w,C)}}else if(g!==void 0){let y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let C=_+0,E=_+1,w=_+2;d.push(C,E,E,w,w,C)}}else return;let m=new(Mh(d)?Tr:Er)(d,1);m.version=v;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Em(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*v[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wm(i,t,e){let n=new WeakMap,s=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*C*4*u),w=new Sr(E,x,C,u);w.type=Nn,w.needsUpdate=!0;let I=_*4;for(let M=0;M<u;M++){let R=m[M],z=f[M],F=y[M],O=x*C*4*M;for(let Y=0;Y<R.count;Y++){let k=Y*I;p===!0&&(s.fromBufferAttribute(R,Y),E[O+k+0]=s.x,E[O+k+1]=s.y,E[O+k+2]=s.z,E[O+k+3]=0),g===!0&&(s.fromBufferAttribute(z,Y),E[O+k+4]=s.x,E[O+k+5]=s.y,E[O+k+6]=s.z,E[O+k+7]=0),v===!0&&(s.fromBufferAttribute(F,Y),E[O+k+8]=s.x,E[O+k+9]=s.y,E[O+k+10]=s.z,E[O+k+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new ct(x,C)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Am(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Pr=class extends Ke{constructor(t,e,n,s,r,a,o,l,c,h=Hi){if(h!==Hi&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hi&&(n=fi),n===void 0&&h===Zi&&(n=qi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Th=new Ke,Rc=new Pr(1,1),wh=new Sr,Ah=new zo,Rh=new Ar,Cc=[],Pc=[],Ic=new Float32Array(16),Lc=new Float32Array(9),Dc=new Float32Array(4);function es(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cc[s];if(r===void 0&&(r=new Float32Array(s),Cc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xr(i,t){let e=Pc[t];e===void 0&&(e=new Int32Array(t),Pc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function Lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;Dc.set(n),i.uniformMatrix2fv(this.addr,!1,Dc),be(e,n)}}function Dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;Lc.set(n),i.uniformMatrix3fv(this.addr,!1,Lc),be(e,n)}}function Um(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;Ic.set(n),i.uniformMatrix4fv(this.addr,!1,Ic),be(e,n)}}function Nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rc.compareFunction=yh,r=Rc):r=Th,e.setTexture2D(t||r,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ah,s)}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rh,s)}function Ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wh,s)}function qm(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Im;case 35674:return Lm;case 35675:return Dm;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Om;case 35668:case 35672:return Fm;case 35669:case 35673:return Bm;case 5125:return km;case 36294:return zm;case 36295:return Hm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Ym}}function Zm(i,t){i.uniform1fv(this.addr,t)}function $m(i,t){let e=es(t,this.size,2);i.uniform2fv(this.addr,e)}function Km(i,t){let e=es(t,this.size,3);i.uniform3fv(this.addr,e)}function Jm(i,t){let e=es(t,this.size,4);i.uniform4fv(this.addr,e)}function jm(i,t){let e=es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qm(i,t){let e=es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function t0(i,t){let e=es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function e0(i,t){i.uniform1iv(this.addr,t)}function n0(i,t){i.uniform2iv(this.addr,t)}function i0(i,t){i.uniform3iv(this.addr,t)}function s0(i,t){i.uniform4iv(this.addr,t)}function r0(i,t){i.uniform1uiv(this.addr,t)}function a0(i,t){i.uniform2uiv(this.addr,t)}function o0(i,t){i.uniform3uiv(this.addr,t)}function l0(i,t){i.uniform4uiv(this.addr,t)}function c0(i,t,e){let n=this.cache,s=t.length,r=Xr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Th,r[a])}function h0(i,t,e){let n=this.cache,s=t.length,r=Xr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ah,r[a])}function u0(i,t,e){let n=this.cache,s=t.length,r=Xr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Rh,r[a])}function d0(i,t,e){let n=this.cache,s=t.length,r=Xr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wh,r[a])}function f0(i){switch(i){case 5126:return Zm;case 35664:return $m;case 35665:return Km;case 35666:return Jm;case 35674:return jm;case 35675:return Qm;case 35676:return t0;case 5124:case 35670:return e0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return a0;case 36295:return o0;case 36296:return l0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}}var Go=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qm(e.type)}},Wo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}},Xo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ya=/(\w+)(\])?(\[|\.)?/g;function Uc(i,t){i.seq.push(t),i.map[t.id]=t}function p0(i,t,e){let n=i.name,s=n.length;for(Ya.lastIndex=0;;){let r=Ya.exec(n),a=Ya.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uc(e,c===void 0?new Go(o,i,t):new Wo(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Xo(o),Uc(e,u)),e=u}}}var Gi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);p0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var m0=37297,g0=0;function v0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Oc=new Ut;function x0(i){Zt._getMatrix(Oc,Zt.workingColorSpace,i);let t=`mat3( ${Oc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+v0(i.getShaderSource(t),a)}else return s}function _0(i,t){let e=x0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y0(i,t){let e;switch(t){case Iu:e="Linear";break;case Lu:e="Reinhard";break;case Du:e="Cineon";break;case gl:e="ACESFilmic";break;case Nu:e="AgX";break;case Ou:e="Neutral";break;case Uu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rr=new A;function M0(){Zt.getLuminanceCoefficients(rr);let i=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function S0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ms(i){return i!==""}function Bc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(i){return i.replace(T0,A0)}var w0=new Map;function A0(i,t){let e=Ht[t];if(e===void 0){let n=w0.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yo(e)}var R0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(i){return i.replace(R0,C0)}function C0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function P0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function I0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case Yi:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:t="ENVMAP_MODE_REFRACTION";break}return t}function D0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oh:t="ENVMAP_BLENDING_MULTIPLY";break;case Cu:t="ENVMAP_BLENDING_MIX";break;case Pu:t="ENVMAP_BLENDING_ADD";break}return t}function U0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function N0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=P0(e),c=I0(e),h=L0(e),u=D0(e),d=U0(e),p=b0(e),g=S0(r),v=s.createProgram(),m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),f.length>0&&(f+=`
`)):(m=[Hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),f=[Hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==jn?y0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),M0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),a=Yo(a),a=Bc(a,e),a=kc(a,e),o=Yo(o),o=Bc(o,e),o=kc(o,e),a=zc(a),o=zc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=y+m+a,x=y+f+o,C=Nc(s,s.VERTEX_SHADER,_),E=Nc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,C),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(R){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(C).trim(),O=s.getShaderInfoLog(E).trim(),Y=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,E);else{let X=Fc(s,C,"vertex"),B=Fc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+X+`
`+B)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||O==="")&&(k=!1);k&&(R.diagnostics={runnable:Y,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:O,prefix:f}})}s.deleteShader(C),s.deleteShader(E),I=new Gi(s,v),S=E0(s,v)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,m0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=E,this}var O0=0,qo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zo(t),e.set(t,n)),n}},Zo=class{constructor(t){this.id=O0++,this.code=t,this.usedTimes=0}};function F0(i,t,e,n,s,r,a){let o=new As,l=new qo,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,z,F){let O=z.fog,Y=F.geometry,k=S.isMeshStandardMaterial?z.environment:null,X=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),B=X&&X.mapping===Gr?X.image.height:null,$=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let tt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,rt=tt!==void 0?tt.length:0,Mt=0;Y.morphAttributes.position!==void 0&&(Mt=1),Y.morphAttributes.normal!==void 0&&(Mt=2),Y.morphAttributes.color!==void 0&&(Mt=3);let bt,W,j,ot;if($){let ee=_n[$];bt=ee.vertexShader,W=ee.fragmentShader}else bt=S.vertexShader,W=S.fragmentShader,l.update(S),j=l.getVertexShaderID(S),ot=l.getFragmentShaderID(S);let nt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),At=F.isInstancedMesh===!0,It=F.isBatchedMesh===!0,jt=!!S.map,Vt=!!S.matcap,ce=!!X,D=!!S.aoMap,Ne=!!S.lightMap,Bt=!!S.bumpMap,kt=!!S.normalMap,Ct=!!S.displacementMap,pe=!!S.emissiveMap,Rt=!!S.metalnessMap,P=!!S.roughnessMap,b=S.anisotropy>0,H=S.clearcoat>0,K=S.dispersion>0,et=S.iridescence>0,Z=S.sheen>0,St=S.transmission>0,ht=b&&!!S.anisotropyMap,pt=H&&!!S.clearcoatMap,qt=H&&!!S.clearcoatNormalMap,it=H&&!!S.clearcoatRoughnessMap,mt=et&&!!S.iridescenceMap,Pt=et&&!!S.iridescenceThicknessMap,Lt=Z&&!!S.sheenColorMap,gt=Z&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,zt=!!S.specularColorMap,he=!!S.specularIntensityMap,L=St&&!!S.transmissionMap,lt=St&&!!S.thicknessMap,q=!!S.gradientMap,J=!!S.alphaMap,ft=S.alphaTest>0,ut=!!S.alphaHash,Nt=!!S.extensions,_e=jn;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(_e=i.toneMapping);let Ae={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:bt,fragmentShader:W,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:It,batchingColor:It&&F._colorsTexture!==null,instancing:At,instancingColor:At&&F.instanceColor!==null,instancingMorph:At&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Qi,alphaToCoverage:!!S.alphaToCoverage,map:jt,matcap:Vt,envMap:ce,envMapMode:ce&&X.mapping,envMapCubeUVHeight:B,aoMap:D,lightMap:Ne,bumpMap:Bt,normalMap:kt,displacementMap:d&&Ct,emissiveMap:pe,normalMapObjectSpace:kt&&S.normalMapType===zu,normalMapTangentSpace:kt&&S.normalMapType===_h,metalnessMap:Rt,roughnessMap:P,anisotropy:b,anisotropyMap:ht,clearcoat:H,clearcoatMap:pt,clearcoatNormalMap:qt,clearcoatRoughnessMap:it,dispersion:K,iridescence:et,iridescenceMap:mt,iridescenceThicknessMap:Pt,sheen:Z,sheenColorMap:Lt,sheenRoughnessMap:gt,specularMap:Yt,specularColorMap:zt,specularIntensityMap:he,transmission:St,transmissionMap:L,thicknessMap:lt,gradientMap:q,opaque:S.transparent===!1&&S.blending===We&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:ft,alphaHash:ut,combine:S.combine,mapUv:jt&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:Ne&&v(S.lightMap.channel),bumpMapUv:Bt&&v(S.bumpMap.channel),normalMapUv:kt&&v(S.normalMap.channel),displacementMapUv:Ct&&v(S.displacementMap.channel),emissiveMapUv:pe&&v(S.emissiveMap.channel),metalnessMapUv:Rt&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:ht&&v(S.anisotropyMap.channel),clearcoatMapUv:pt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&v(S.sheenRoughnessMap.channel),specularMapUv:Yt&&v(S.specularMap.channel),specularColorMapUv:zt&&v(S.specularColorMap.channel),specularIntensityMapUv:he&&v(S.specularIntensityMap.channel),transmissionMapUv:L&&v(S.transmissionMap.channel),thicknessMapUv:lt&&v(S.thicknessMap.channel),alphaMapUv:J&&v(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(kt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(jt||J),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:vt,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Mt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:jt&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===ie,decodeVideoTextureEmissive:pe&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===He,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Nt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&S.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let M=g[S.type],R;if(M){let z=_n[M];R=ts.clone(z.uniforms)}else R=S.uniforms;return R}function C(S,M){let R;for(let z=0,F=h.length;z<F;z++){let O=h[z];if(O.cacheKey===M){R=O,++R.usedTimes;break}}return R===void 0&&(R=new N0(i,M,S,r),h.push(R)),R}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:C,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:I}}function B0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||k0),n.length>1&&n.sort(d||Vc),s.length>1&&s.sort(d||Vc)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function z0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gc,i.set(n,[a])):s>=r.length?(a=new Gc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function H0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Q};break;case"SpotLight":e={position:new A,direction:new A,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":e={color:new Q,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function V0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var G0=0;function W0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function X0(i){let t=new H0,e=V0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let s=new A,r=new re,a=new re;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,y=0,_=0,x=0,C=0,E=0,w=0;c.sort(W0);for(let S=0,M=c.length;S<M;S++){let R=c[S],z=R.color,F=R.intensity,O=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*F,u+=z.g*F,d+=z.b*F;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],F);w++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=R.shadow.matrix,y++}n.directional[p]=k,p++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(z).multiplyScalar(F),k.distance=O,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[v]=k;let X=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,X.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=X.matrix,R.castShadow){let B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=Y,x++}v++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(z).multiplyScalar(F),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=k,m++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let X=R.shadow,B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=k,g++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(F),k.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[f]=k,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==y||I.numPointShadows!==_||I.numSpotShadows!==x||I.numSpotMaps!==C||I.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=y,I.numPointShadows=_,I.numSpotShadows=x,I.numSpotMaps=C,I.numLightProbes=w,n.version=G0++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let _=c[f];if(_.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(_.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Wc(i){let t=new X0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Y0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wc(i),t.set(s,[o])):r>=a.length?(o=new Wc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var $o=class extends Sn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends Sn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z0=`uniform sampler2D shadow_pass;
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
}`;function $0(i,t,e){let n=new Cs,s=new ct,r=new ct,a=new se,o=new $o({depthPacking:ku}),l=new Ko,c={},h=e.maxTextureSize,u={[Mn]:Ge,[Ge]:Mn,[He]:He},d=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:q0,fragmentShader:Z0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new le(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let f=this.type;this.render=function(E,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),z=i.state;z.setBlending(yn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=f!==Dn&&this.type===Dn,O=f===Dn&&this.type!==Dn;for(let Y=0,k=E.length;Y<k;Y++){let X=E[Y],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let $=B.getFrameExtents();if(s.multiply($),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,B.mapSize.y=r.y)),B.map===null||F===!0||O===!0){let rt=this.type!==Dn?{minFilter:dn,magFilter:dn}:{};B.map!==null&&B.map.dispose(),B.map=new ke(s.x,s.y,rt),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let tt=B.getViewportCount();for(let rt=0;rt<tt;rt++){let Mt=B.getViewport(rt);a.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),z.viewport(a),B.updateMatrices(X,rt),n=B.getFrustum(),x(w,I,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Dn&&y(B,I),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,R)};function y(E,w){let I=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ke(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,I,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,I,p,v,null)}function _(E,w,I,S){let M=null,R=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)M=R;else if(M=I.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let z=M.uuid,F=w.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let Y=O[F];Y===void 0&&(Y=M.clone(),O[F]=Y,w.addEventListener("dispose",C)),M=Y}if(M.visible=w.visible,M.wireframe=w.wireframe,S===Dn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=i.properties.get(M);z.light=I}return M}function x(E,w,I,S,M){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Dn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let F=t.update(E),O=E.material;if(Array.isArray(O)){let Y=F.groups;for(let k=0,X=Y.length;k<X;k++){let B=Y[k],$=O[B.materialIndex];if($&&$.visible){let tt=_(E,$,S,M);E.onBeforeShadow(i,E,w,I,F,tt,B),i.renderBufferDirect(I,null,F,tt,E,B),E.onAfterShadow(i,E,w,I,F,tt,B)}}}else if(O.visible){let Y=_(E,O,S,M);E.onBeforeShadow(i,E,w,I,F,Y,null),i.renderBufferDirect(I,null,F,Y,E,null),E.onAfterShadow(i,E,w,I,F,Y,null)}}let z=E.children;for(let F=0,O=z.length;F<O;F++)x(z[F],w,I,S,M)}function C(E){E.target.removeEventListener("dispose",C);for(let I in c){let S=c[I],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var K0={[Qa]:to,[eo]:so,[no]:ro,[Wi]:io,[to]:Qa,[so]:eo,[ro]:no,[io]:Wi};function J0(i,t){function e(){let L=!1,lt=new se,q=null,J=new se(0,0,0,0);return{setMask:function(ft){q!==ft&&!L&&(i.colorMask(ft,ft,ft,ft),q=ft)},setLocked:function(ft){L=ft},setClear:function(ft,ut,Nt,_e,Ae){Ae===!0&&(ft*=_e,ut*=_e,Nt*=_e),lt.set(ft,ut,Nt,_e),J.equals(lt)===!1&&(i.clearColor(ft,ut,Nt,_e),J.copy(lt))},reset:function(){L=!1,q=null,J.set(-1,0,0,0)}}}function n(){let L=!1,lt=!1,q=null,J=null,ft=null;return{setReversed:function(ut){if(lt!==ut){let Nt=t.get("EXT_clip_control");lt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);let _e=ft;ft=null,this.setClear(_e)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?nt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(ut){q!==ut&&!L&&(i.depthMask(ut),q=ut)},setFunc:function(ut){if(lt&&(ut=K0[ut]),J!==ut){switch(ut){case Qa:i.depthFunc(i.NEVER);break;case to:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case no:i.depthFunc(i.EQUAL);break;case io:i.depthFunc(i.GEQUAL);break;case so:i.depthFunc(i.GREATER);break;case ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ut}},setLocked:function(ut){L=ut},setClear:function(ut){ft!==ut&&(lt&&(ut=1-ut),i.clearDepth(ut),ft=ut)},reset:function(){L=!1,q=null,J=null,ft=null,lt=!1}}}function s(){let L=!1,lt=null,q=null,J=null,ft=null,ut=null,Nt=null,_e=null,Ae=null;return{setTest:function(ee){L||(ee?nt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(ee){lt!==ee&&!L&&(i.stencilMask(ee),lt=ee)},setFunc:function(ee,sn,wn){(q!==ee||J!==sn||ft!==wn)&&(i.stencilFunc(ee,sn,wn),q=ee,J=sn,ft=wn)},setOp:function(ee,sn,wn){(ut!==ee||Nt!==sn||_e!==wn)&&(i.stencilOp(ee,sn,wn),ut=ee,Nt=sn,_e=wn)},setLocked:function(ee){L=ee},setClear:function(ee){Ae!==ee&&(i.clearStencil(ee),Ae=ee)},reset:function(){L=!1,lt=null,q=null,J=null,ft=null,ut=null,Nt=null,_e=null,Ae=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,y=null,_=null,x=null,C=null,E=null,w=new Q(0,0,0),I=0,S=!1,M=null,R=null,z=null,F=null,O=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=X>=2);let $=null,tt={},rt=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),bt=new se().fromArray(rt),W=new se().fromArray(Mt);function j(L,lt,q,J){let ft=new Uint8Array(4),ut=i.createTexture();i.bindTexture(L,ut),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<q;Nt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(lt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ut}let ot={};ot[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(Wi),Bt(!1),kt(ql),nt(i.CULL_FACE),D(yn);function nt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function vt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function At(L,lt){return u[L]!==lt?(i.bindFramebuffer(L,lt),u[L]=lt,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function It(L,lt){let q=p,J=!1;if(L){q=d.get(lt),q===void 0&&(q=[],d.set(lt,q));let ft=L.textures;if(q.length!==ft.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Nt=ft.length;ut<Nt;ut++)q[ut]=i.COLOR_ATTACHMENT0+ut;q.length=ft.length,J=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,J=!0);J&&i.drawBuffers(q)}function jt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Vt={[ui]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};Vt[pu]=i.MIN,Vt[mu]=i.MAX;let ce={[gu]:i.ZERO,[vu]:i.ONE,[xu]:i.SRC_COLOR,[Ja]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[bu]:i.DST_COLOR,[yu]:i.DST_ALPHA,[_u]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[Mu]:i.ONE_MINUS_DST_ALPHA,[Tu]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Au]:i.CONSTANT_ALPHA,[Ru]:i.ONE_MINUS_CONSTANT_ALPHA};function D(L,lt,q,J,ft,ut,Nt,_e,Ae,ee){if(L===yn){v===!0&&(vt(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),L!==uu){if(L!==m||ee!==S){if((f!==ui||x!==ui)&&(i.blendEquation(i.FUNC_ADD),f=ui,x=ui),ee)switch(L){case We:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ae:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case We:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ae:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,_=null,C=null,E=null,w.set(0,0,0),I=0,m=L,S=ee}return}ft=ft||lt,ut=ut||q,Nt=Nt||J,(lt!==f||ft!==x)&&(i.blendEquationSeparate(Vt[lt],Vt[ft]),f=lt,x=ft),(q!==y||J!==_||ut!==C||Nt!==E)&&(i.blendFuncSeparate(ce[q],ce[J],ce[ut],ce[Nt]),y=q,_=J,C=ut,E=Nt),(_e.equals(w)===!1||Ae!==I)&&(i.blendColor(_e.r,_e.g,_e.b,Ae),w.copy(_e),I=Ae),m=L,S=!1}function Ne(L,lt){L.side===He?vt(i.CULL_FACE):nt(i.CULL_FACE);let q=L.side===Ge;lt&&(q=!q),Bt(q),L.blending===We&&L.transparent===!1?D(yn):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),pe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function kt(L){L!==lu?(nt(i.CULL_FACE),L!==R&&(L===ql?i.cullFace(i.BACK):L===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),R=L}function Ct(L){L!==z&&(k&&i.lineWidth(L),z=L)}function pe(L,lt,q){L?(nt(i.POLYGON_OFFSET_FILL),(F!==lt||O!==q)&&(i.polygonOffset(lt,q),F=lt,O=q)):vt(i.POLYGON_OFFSET_FILL)}function Rt(L){L?nt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function P(L){L===void 0&&(L=i.TEXTURE0+Y-1),$!==L&&(i.activeTexture(L),$=L)}function b(L,lt,q){q===void 0&&($===null?q=i.TEXTURE0+Y-1:q=$);let J=tt[q];J===void 0&&(J={type:void 0,texture:void 0},tt[q]=J),(J.type!==L||J.texture!==lt)&&($!==q&&(i.activeTexture(q),$=q),i.bindTexture(L,lt||ot[L]),J.type=L,J.texture=lt)}function H(){let L=tt[$];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(L){bt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),bt.copy(L))}function gt(L){W.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),W.copy(L))}function Yt(L,lt){let q=c.get(lt);q===void 0&&(q=new WeakMap,c.set(lt,q));let J=q.get(L);J===void 0&&(J=i.getUniformBlockIndex(lt,L.name),q.set(L,J))}function zt(L,lt){let J=c.get(lt).get(L);l.get(lt)!==J&&(i.uniformBlockBinding(lt,J,L.__bindingPointIndex),l.set(lt,J))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,tt={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,y=null,_=null,x=null,C=null,E=null,w=new Q(0,0,0),I=0,S=!1,M=null,R=null,z=null,F=null,O=null,bt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:vt,bindFramebuffer:At,drawBuffers:It,useProgram:jt,setBlending:D,setMaterial:Ne,setFlipSided:Bt,setCullFace:kt,setLineWidth:Ct,setPolygonOffset:pe,setScissorTest:Rt,activeTexture:P,bindTexture:b,unbindTexture:H,compressedTexImage2D:K,compressedTexImage3D:et,texImage2D:mt,texImage3D:Pt,updateUBOMapping:Yt,uniformBlockBinding:zt,texStorage2D:qt,texStorage3D:it,texSubImage2D:Z,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:pt,scissor:Lt,viewport:gt,reset:he}}function Xc(i,t,e,n){let s=j0(n);switch(e){case dh:return i*t;case ph:return i*t;case mh:return i*t*2;case gh:return i*t/s.components*s.byteLength;case yl:return i*t/s.components*s.byteLength;case vh:return i*t*2/s.components*s.byteLength;case Ml:return i*t*2/s.components*s.byteLength;case fh:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case bl:return i*t*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gr:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:case fo:return Math.max(i,16)*Math.max(t,8)/4;case co:case uo:return Math.max(i,8)*Math.max(t,8)/2;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xr:case Io:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xh:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Uo:case No:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j0(i){switch(i){case kn:case ch:return{byteLength:1,components:1};case Ts:case hh:case gn:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case fi:case vl:case Nn:return{byteLength:4,components:1};case uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Q0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return p?new OffscreenCanvas(P,b):Mr("canvas")}function v(P,b,H){let K=1,et=Rt(P);if((et.width>H||et.height>H)&&(K=H/Math.max(et.width,et.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(K*et.width),St=Math.floor(K*et.height);u===void 0&&(u=g(Z,St));let ht=b?g(Z,St):u;return ht.width=Z,ht.height=St,ht.getContext("2d").drawImage(P,0,0,Z,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+St+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,b,H,K,et=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=b;if(b===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),b===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),b===i.RGBA){let St=et?Wr:Zt.getTransfer(K);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=St===ie?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(P,b){let H;return P?b===null||b===fi||b===qi?H=i.DEPTH24_STENCIL8:b===Nn?H=i.DEPTH32F_STENCIL8:b===Ts&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fi||b===qi?H=i.DEPTH_COMPONENT24:b===Nn?H=i.DEPTH_COMPONENT32F:b===Ts&&(H=i.DEPTH_COMPONENT16),H}function C(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==Ve?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function E(P){let b=P.target;b.removeEventListener("dispose",E),I(b),b.isVideoTexture&&h.delete(b)}function w(P){let b=P.target;b.removeEventListener("dispose",w),M(b)}function I(P){let b=n.get(P);if(b.__webglInit===void 0)return;let H=P.source,K=d.get(H);if(K){let et=K[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(P),Object.keys(K).length===0&&d.delete(H)}n.remove(P)}function S(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let H=P.source,K=d.get(H);delete K[b.__cacheKey],a.memory.textures--}function M(P){let b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let et=0;et<b.__webglFramebuffer[K].length;et++)i.deleteFramebuffer(b.__webglFramebuffer[K][et]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=P.textures;for(let K=0,et=H.length;K<et;K++){let Z=n.get(H[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(H[K])}n.remove(P)}let R=0;function z(){R=0}function F(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function O(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function Y(P,b){let H=n.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(H,P,b);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function k(P,b){let H=n.get(P);if(P.version>0&&H.__version!==P.version){W(H,P,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function X(P,b){let H=n.get(P);if(P.version>0&&H.__version!==P.version){W(H,P,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function B(P,b){let H=n.get(P);if(P.version>0&&H.__version!==P.version){j(H,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let $={[$t]:i.REPEAT,[Be]:i.CLAMP_TO_EDGE,[lo]:i.MIRRORED_REPEAT},tt={[dn]:i.NEAREST,[Fu]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},rt={[Hu]:i.NEVER,[qu]:i.ALWAYS,[Vu]:i.LESS,[yh]:i.LEQUAL,[Gu]:i.EQUAL,[Yu]:i.GEQUAL,[Wu]:i.GREATER,[Xu]:i.NOTEQUAL};function Mt(P,b){if(b.type===Nn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ve||b.magFilter===_a||b.magFilter===ks||b.magFilter===Un||b.minFilter===Ve||b.minFilter===_a||b.minFilter===ks||b.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,$[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,$[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,$[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,tt[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,tt[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==ks&&b.minFilter!==Un||b.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function bt(P,b){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",E));let K=b.source,et=d.get(K);et===void 0&&(et={},d.set(K,et));let Z=O(b);if(Z!==P.__cacheKey){et[Z]===void 0&&(et[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[Z].usedTimes++;let St=et[P.__cacheKey];St!==void 0&&(et[P.__cacheKey].usedTimes--,St.usedTimes===0&&S(b)),P.__cacheKey=Z,P.__webglTexture=et[Z].texture}return H}function W(P,b,H){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);let et=bt(P,b),Z=b.source;e.bindTexture(K,P.__webglTexture,i.TEXTURE0+H);let St=n.get(Z);if(Z.version!==St.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let ht=Zt.getPrimaries(Zt.workingColorSpace),pt=b.colorSpace===Kn?null:Zt.getPrimaries(b.colorSpace),qt=b.colorSpace===Kn||ht===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let it=v(b.image,!1,s.maxTextureSize);it=pe(b,it);let mt=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type),Lt=_(b.internalFormat,mt,Pt,b.colorSpace,b.isVideoTexture);Mt(K,b);let gt,Yt=b.mipmaps,zt=b.isVideoTexture!==!0,he=St.__version===void 0||et===!0,L=Z.dataReady,lt=C(b,it);if(b.isDepthTexture)Lt=x(b.format===Zi,b.type),he&&(zt?e.texStorage2D(i.TEXTURE_2D,1,Lt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Lt,it.width,it.height,0,mt,Pt,null));else if(b.isDataTexture)if(Yt.length>0){zt&&he&&e.texStorage2D(i.TEXTURE_2D,lt,Lt,Yt[0].width,Yt[0].height);for(let q=0,J=Yt.length;q<J;q++)gt=Yt[q],zt?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,Pt,gt.data):e.texImage2D(i.TEXTURE_2D,q,Lt,gt.width,gt.height,0,mt,Pt,gt.data);b.generateMipmaps=!1}else zt?(he&&e.texStorage2D(i.TEXTURE_2D,lt,Lt,it.width,it.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,mt,Pt,it.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,it.width,it.height,0,mt,Pt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){zt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Lt,Yt[0].width,Yt[0].height,it.depth);for(let q=0,J=Yt.length;q<J;q++)if(gt=Yt[q],b.format!==un)if(mt!==null)if(zt){if(L)if(b.layerUpdates.size>0){let ft=Xc(gt.width,gt.height,b.format,b.type);for(let ut of b.layerUpdates){let Nt=gt.data.subarray(ut*ft/gt.data.BYTES_PER_ELEMENT,(ut+1)*ft/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ut,gt.width,gt.height,1,mt,Nt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,it.depth,mt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Lt,gt.width,gt.height,it.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,it.depth,mt,Pt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Lt,gt.width,gt.height,it.depth,0,mt,Pt,gt.data)}else{zt&&he&&e.texStorage2D(i.TEXTURE_2D,lt,Lt,Yt[0].width,Yt[0].height);for(let q=0,J=Yt.length;q<J;q++)gt=Yt[q],b.format!==un?mt!==null?zt?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Lt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,Pt,gt.data):e.texImage2D(i.TEXTURE_2D,q,Lt,gt.width,gt.height,0,mt,Pt,gt.data)}else if(b.isDataArrayTexture)if(zt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Lt,it.width,it.height,it.depth),L)if(b.layerUpdates.size>0){let q=Xc(it.width,it.height,b.format,b.type);for(let J of b.layerUpdates){let ft=it.data.subarray(J*q/it.data.BYTES_PER_ELEMENT,(J+1)*q/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,mt,Pt,ft)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,mt,Pt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,it.width,it.height,it.depth,0,mt,Pt,it.data);else if(b.isData3DTexture)zt?(he&&e.texStorage3D(i.TEXTURE_3D,lt,Lt,it.width,it.height,it.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,mt,Pt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,it.width,it.height,it.depth,0,mt,Pt,it.data);else if(b.isFramebufferTexture){if(he)if(zt)e.texStorage2D(i.TEXTURE_2D,lt,Lt,it.width,it.height);else{let q=it.width,J=it.height;for(let ft=0;ft<lt;ft++)e.texImage2D(i.TEXTURE_2D,ft,Lt,q,J,0,mt,Pt,null),q>>=1,J>>=1}}else if(Yt.length>0){if(zt&&he){let q=Rt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,lt,Lt,q.width,q.height)}for(let q=0,J=Yt.length;q<J;q++)gt=Yt[q],zt?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,mt,Pt,gt):e.texImage2D(i.TEXTURE_2D,q,Lt,mt,Pt,gt);b.generateMipmaps=!1}else if(zt){if(he){let q=Rt(it);e.texStorage2D(i.TEXTURE_2D,lt,Lt,q.width,q.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Pt,it)}else e.texImage2D(i.TEXTURE_2D,0,Lt,mt,Pt,it);m(b)&&f(K),St.__version=Z.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function j(P,b,H){if(b.image.length!==6)return;let K=bt(P,b),et=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let Z=n.get(et);if(et.version!==Z.__version||K===!0){e.activeTexture(i.TEXTURE0+H);let St=Zt.getPrimaries(Zt.workingColorSpace),ht=b.colorSpace===Kn?null:Zt.getPrimaries(b.colorSpace),pt=b.colorSpace===Kn||St===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let qt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let J=0;J<6;J++)!qt&&!it?mt[J]=v(b.image[J],!0,s.maxCubemapSize):mt[J]=it?b.image[J].image:b.image[J],mt[J]=pe(b,mt[J]);let Pt=mt[0],Lt=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),Yt=_(b.internalFormat,Lt,gt,b.colorSpace),zt=b.isVideoTexture!==!0,he=Z.__version===void 0||K===!0,L=et.dataReady,lt=C(b,Pt);Mt(i.TEXTURE_CUBE_MAP,b);let q;if(qt){zt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Yt,Pt.width,Pt.height);for(let J=0;J<6;J++){q=mt[J].mipmaps;for(let ft=0;ft<q.length;ft++){let ut=q[ft];b.format!==un?Lt!==null?zt?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ut.width,ut.height,Lt,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Yt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ut.width,ut.height,Lt,gt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Yt,ut.width,ut.height,0,Lt,gt,ut.data)}}}else{if(q=b.mipmaps,zt&&he){q.length>0&&lt++;let J=Rt(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Yt,J.width,J.height)}for(let J=0;J<6;J++)if(it){zt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,mt[J].width,mt[J].height,Lt,gt,mt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,mt[J].width,mt[J].height,0,Lt,gt,mt[J].data);for(let ft=0;ft<q.length;ft++){let Nt=q[ft].image[J].image;zt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Nt.width,Nt.height,Lt,gt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Yt,Nt.width,Nt.height,0,Lt,gt,Nt.data)}}else{zt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Lt,gt,mt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,Lt,gt,mt[J]);for(let ft=0;ft<q.length;ft++){let ut=q[ft];zt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Lt,gt,ut.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Yt,Lt,gt,ut.image[J])}}}m(b)&&f(i.TEXTURE_CUBE_MAP),Z.__version=et.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ot(P,b,H,K,et,Z){let St=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),pt=_(H.internalFormat,St,ht,H.colorSpace),qt=n.get(b),it=n.get(H);if(it.__renderTarget=b,!qt.__hasExternalTextures){let mt=Math.max(1,b.width>>Z),Pt=Math.max(1,b.height>>Z);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Z,pt,mt,Pt,b.depth,0,St,ht,null):e.texImage2D(et,Z,pt,mt,Pt,0,St,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),kt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,et,it.__webglTexture,0,Bt(b)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,et,it.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(P,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let K=b.depthTexture,et=K&&K.isDepthTexture?K.type:null,Z=x(b.stencilBuffer,et),St=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=Bt(b);kt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,Z,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{let K=b.textures;for(let et=0;et<K.length;et++){let Z=K[et],St=r.convert(Z.format,Z.colorSpace),ht=r.convert(Z.type),pt=_(Z.internalFormat,St,ht,Z.colorSpace),qt=Bt(b);H&&kt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,pt,b.width,b.height):kt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let et=K.__webglTexture,Z=Bt(b);if(b.depthTexture.format===Hi)kt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(b.depthTexture.format===Zi)kt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function At(P){let b=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",et)};K.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=K}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");vt(b.__webglFramebuffer,P)}else if(H){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),nt(b.__webglDepthbuffer[K],P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),nt(b.__webglDepthbuffer,P,!1);else{let K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(P,b,H){let K=n.get(P);b!==void 0&&ot(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&At(P)}function jt(P){let b=P.texture,H=n.get(P),K=n.get(b);P.addEventListener("dispose",w);let et=P.textures,Z=P.isWebGLCubeRenderTarget===!0,St=et.length>1;if(St||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,a.memory.textures++),Z){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let pt=0;pt<b.mipmaps.length;pt++)H.__webglFramebuffer[ht][pt]=i.createFramebuffer()}else H.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)H.__webglFramebuffer[ht]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(St)for(let ht=0,pt=et.length;ht<pt;ht++){let qt=n.get(et[ht]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&kt(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){let pt=et[ht];H.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);let qt=r.convert(pt.format,pt.colorSpace),it=r.convert(pt.type),mt=_(pt.internalFormat,qt,it,pt.colorSpace,P.isXRRenderTarget===!0),Pt=Bt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,mt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)ot(H.__webglFramebuffer[ht][pt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,pt);else ot(H.__webglFramebuffer[ht],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(b)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ht=0,pt=et.length;ht<pt;ht++){let qt=et[ht],it=n.get(qt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Mt(i.TEXTURE_2D,qt),ot(H.__webglFramebuffer,P,qt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(qt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,K.__webglTexture),Mt(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)ot(H.__webglFramebuffer[pt],P,b,i.COLOR_ATTACHMENT0,ht,pt);else ot(H.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,ht,0);m(b)&&f(ht),e.unbindTexture()}P.depthBuffer&&At(P)}function Vt(P){let b=P.textures;for(let H=0,K=b.length;H<K;H++){let et=b[H];if(m(et)){let Z=y(P),St=n.get(et).__webglTexture;e.bindTexture(Z,St),f(Z),e.unbindTexture()}}}let ce=[],D=[];function Ne(P){if(P.samples>0){if(kt(P)===!1){let b=P.textures,H=P.width,K=P.height,et=i.COLOR_BUFFER_BIT,Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),ht=b.length>1;if(ht)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[pt]);let qt=n.get(b[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,et,i.NEAREST),l===!0&&(ce.length=0,D.length=0,ce.push(i.COLOR_ATTACHMENT0+pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ce.push(Z),D.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,St.__webglColorRenderbuffer[pt]);let qt=n.get(b[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Bt(P){return Math.min(s.maxSamples,P.samples)}function kt(P){let b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(P){let b=a.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function pe(P,b){let H=P.colorSpace,K=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Qi&&H!==Kn&&(Zt.getTransfer(H)===ie?(K!==un||et!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=k,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=It,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=kt}function tg(i,t){function e(n,s=Kn){let r,a=Zt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.BYTE;if(n===hh)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===dh)return i.ALPHA;if(n===fh)return i.RGB;if(n===un)return i.RGBA;if(n===ph)return i.LUMINANCE;if(n===mh)return i.LUMINANCE_ALPHA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===gh)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===vh)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===vr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===co||n===ho||n===uo||n===fo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===po||n===mo)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===go)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vo||n===xo||n===_o||n===yo||n===Mo||n===bo||n===So||n===Eo||n===To||n===wo||n===Ao||n===Ro||n===Co||n===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_o)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ro)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Co)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===Io||n===Lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xr)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xh||n===Do||n===Uo||n===No)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jo=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`,jo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Wt({vertexShader:ng,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Rr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qo=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=new jo,m=e.getContextAttributes(),f=null,y=null,_=[],x=[],C=new ct,E=null,w=new Ie;w.viewport=new se;let I=new Ie;I.viewport=new se;let S=[w,I],M=new Jo,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=_[W];return j===void 0&&(j=new Es,_[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=_[W];return j===void 0&&(j=new Es,_[W]=j),j.getGripSpace()},this.getHand=function(W){let j=_[W];return j===void 0&&(j=new Es,_[W]=j),j.getHandSpace()};function F(W){let j=x.indexOf(W.inputSource);if(j===-1)return;let ot=_[j];ot!==void 0&&(ot.update(W.inputSource,W.frame,c||a),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let W=0;W<_.length;W++){let j=x[W];j!==null&&(x[W]=null,_[W].disconnect(j))}R=null,z=null,v.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,y=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ke(p.framebufferWidth,p.framebufferHeight,{format:un,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ot=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?Zi:Hi,ot=m.stencil?qi:fi);let vt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ke(d.textureWidth,d.textureHeight,{format:un,type:kn,depthTexture:new Pr(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(W){for(let j=0;j<W.removed.length;j++){let ot=W.removed[j],nt=x.indexOf(ot);nt>=0&&(x[nt]=null,_[nt].disconnect(ot))}for(let j=0;j<W.added.length;j++){let ot=W.added[j],nt=x.indexOf(ot);if(nt===-1){for(let At=0;At<_.length;At++)if(At>=x.length){x.push(ot),nt=At;break}else if(x[At]===null){x[At]=ot,nt=At;break}if(nt===-1)break}let vt=_[nt];vt&&vt.connect(ot)}}let k=new A,X=new A;function B(W,j,ot){k.setFromMatrixPosition(j.matrixWorld),X.setFromMatrixPosition(ot.matrixWorld);let nt=k.distanceTo(X),vt=j.projectionMatrix.elements,At=ot.projectionMatrix.elements,It=vt[14]/(vt[10]-1),jt=vt[14]/(vt[10]+1),Vt=(vt[9]+1)/vt[5],ce=(vt[9]-1)/vt[5],D=(vt[8]-1)/vt[0],Ne=(At[8]+1)/At[0],Bt=It*D,kt=It*Ne,Ct=nt/(-D+Ne),pe=Ct*-D;if(j.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(pe),W.translateZ(Ct),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),vt[10]===-1)W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Rt=It+Ct,P=jt+Ct,b=Bt-pe,H=kt+(nt-pe),K=Vt*jt/P*Rt,et=ce*jt/P*Rt;W.projectionMatrix.makePerspective(b,H,K,et,Rt,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function $(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let j=W.near,ot=W.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(ot=v.depthFar)),M.near=I.near=w.near=j,M.far=I.far=w.far=ot,(R!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,z=M.far),w.layers.mask=W.layers.mask|2,I.layers.mask=W.layers.mask|4,M.layers.mask=w.layers.mask|I.layers.mask;let nt=W.parent,vt=M.cameras;$(M,nt);for(let At=0;At<vt.length;At++)$(vt[At],nt);vt.length===2?B(M,w,I):M.projectionMatrix.copy(w.projectionMatrix),tt(W,M,nt)};function tt(W,j,ot){ot===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ws*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let rt=null;function Mt(W,j){if(h=j.getViewerPose(c||a),g=j,h!==null){let ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let nt=!1;ot.length!==M.cameras.length&&(M.cameras.length=0,nt=!0);for(let At=0;At<ot.length;At++){let It=ot[At],jt=null;if(p!==null)jt=p.getViewport(It);else{let ce=u.getViewSubImage(d,It);jt=ce.viewport,At===0&&(t.setRenderTargetTextures(y,ce.colorTexture,d.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(y))}let Vt=S[At];Vt===void 0&&(Vt=new Ie,Vt.layers.enable(At),Vt.viewport=new se,S[At]=Vt),Vt.matrix.fromArray(It.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(It.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(jt.x,jt.y,jt.width,jt.height),At===0&&(M.matrix.copy(Vt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),nt===!0&&M.cameras.push(Vt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let At=u.getDepthInformation(ot[0]);At&&At.isValid&&At.texture&&v.init(t,At,s.renderState)}}for(let ot=0;ot<_.length;ot++){let nt=x[ot],vt=_[ot];nt!==null&&vt!==void 0&&vt.update(nt,j,c||a)}rt&&rt(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let bt=new Eh;bt.setAnimationLoop(Mt),this.setAnimationLoop=function(W){rt=W},this.dispose=function(){}}},ci=new bn,sg=new re;function rg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Sh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,_,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ge&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ge&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,ci.copy(x),ci.x*=-1,ci.y*=-1,ci.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(ci)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ge&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ag(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));let C=_.program;n.updateUBOMapping(y,C);let E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){let _=u();y.__bindingPointIndex=_;let x=i.createBuffer(),C=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],x=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,w=x.length;E<w;E++){let I=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,M=I.length;S<M;S++){let R=I[S];if(p(R,E,S,C)===!0){let z=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],O=0;for(let Y=0;Y<F.length;Y++){let k=F[Y],X=v(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,z+O,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,x,C){let E=y.value,w=_+"_"+x;if(C[w]===void 0)return typeof E=="number"||typeof E=="boolean"?C[w]=E:C[w]=E.clone(),!0;{let I=C[w];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return C[w]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(y){let _=y.uniforms,x=0,C=16;for(let w=0,I=_.length;w<I;w++){let S=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,R=S.length;M<R;M++){let z=S[M],F=Array.isArray(z.value)?z.value:[z.value];for(let O=0,Y=F.length;O<Y;O++){let k=F[O],X=v(k),B=x%C,$=B%X.boundary,tt=B+$;x+=$,tt!==0&&C-tt<X.storage&&(x+=C-tt),z.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=X.storage}}}let E=x%C;return E>0&&(x+=C-E),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Ir=class{constructor(t={}){let{canvas:e=hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=jn,this.toneMappingExposure=1;let x=this,C=!1,E=0,w=0,I=null,S=-1,M=null,R=new se,z=new se,F=null,O=new Q(0),Y=0,k=e.width,X=e.height,B=1,$=null,tt=null,rt=new se(0,0,k,X),Mt=new se(0,0,k,X),bt=!1,W=new Cs,j=!1,ot=!1,nt=new re,vt=new re,At=new A,It=new se,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function ce(){return I===null?B:1}let D=n;function Ne(T,U){return e.getContext(T,U)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),D===null){let U="webgl2";if(D=Ne(U,T),D===null)throw Ne(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Bt,kt,Ct,pe,Rt,P,b,H,K,et,Z,St,ht,pt,qt,it,mt,Pt,Lt,gt,Yt,zt,he,L;function lt(){Bt=new bm(D),Bt.init(),zt=new tg(D,Bt),kt=new gm(D,Bt,t,zt),Ct=new J0(D,Bt),kt.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),pe=new Tm(D),Rt=new B0,P=new Q0(D,Bt,Ct,Rt,kt,zt,pe),b=new xm(x),H=new Mm(x),K=new Id(D),he=new pm(D,K),et=new Sm(D,K,pe,he),Z=new Am(D,et,K,pe),Lt=new wm(D,kt,P),it=new vm(Rt),St=new F0(x,b,H,Bt,kt,he,it),ht=new rg(x,Rt),pt=new z0,qt=new Y0(Bt),Pt=new fm(x,b,H,Ct,Z,p,l),mt=new $0(x,Z,kt),L=new ag(D,pe,kt,Ct),gt=new mm(D,Bt,pe),Yt=new Em(D,Bt,pe),pe.programs=St.programs,x.capabilities=kt,x.extensions=Bt,x.properties=Rt,x.renderLists=pt,x.shadowMap=mt,x.state=Ct,x.info=pe}lt();let q=new Qo(x,D);this.xr=q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Bt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Bt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(k,X,!1))},this.getSize=function(T){return T.set(k,X)},this.setSize=function(T,U,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,X=U,e.width=Math.floor(T*B),e.height=Math.floor(U*B),V===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(k*B,X*B).floor()},this.setDrawingBufferSize=function(T,U,V){k=T,X=U,B=V,e.width=Math.floor(T*V),e.height=Math.floor(U*V),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(rt)},this.setViewport=function(T,U,V,G){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,U,V,G),Ct.viewport(R.copy(rt).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(Mt)},this.setScissor=function(T,U,V,G){T.isVector4?Mt.set(T.x,T.y,T.z,T.w):Mt.set(T,U,V,G),Ct.scissor(z.copy(Mt).multiplyScalar(B).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(T){Ct.setScissorTest(bt=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){tt=T},this.getClearColor=function(T){return T.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(T=!0,U=!0,V=!0){let G=0;if(T){let N=!1;if(I!==null){let st=I.texture.format;N=st===bl||st===Ml||st===yl}if(N){let st=I.texture.type,dt=st===kn||st===fi||st===Ts||st===qi||st===xl||st===_l,xt=Pt.getClearColor(),_t=Pt.getClearAlpha(),Dt=xt.r,Ot=xt.g,yt=xt.b;dt?(g[0]=Dt,g[1]=Ot,g[2]=yt,g[3]=_t,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Dt,v[1]=Ot,v[2]=yt,v[3]=_t,D.clearBufferiv(D.COLOR,0,v))}else G|=D.COLOR_BUFFER_BIT}U&&(G|=D.DEPTH_BUFFER_BIT),V&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),pt.dispose(),qt.dispose(),Rt.dispose(),b.dispose(),H.dispose(),Z.dispose(),he.dispose(),L.dispose(),St.dispose(),q.dispose(),q.removeEventListener("sessionstart",kl),q.removeEventListener("sessionend",zl),ii.stop()};function J(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=pe.autoReset,U=mt.enabled,V=mt.autoUpdate,G=mt.needsUpdate,N=mt.type;lt(),pe.autoReset=T,mt.enabled=U,mt.autoUpdate=V,mt.needsUpdate=G,mt.type=N}function ut(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Nt(T){let U=T.target;U.removeEventListener("dispose",Nt),_e(U)}function _e(T){Ae(T),Rt.remove(T)}function Ae(T){let U=Rt.get(T).programs;U!==void 0&&(U.forEach(function(V){St.releaseProgram(V)}),T.isShaderMaterial&&St.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,V,G,N,st){U===null&&(U=jt);let dt=N.isMesh&&N.matrixWorld.determinant()<0,xt=ru(T,U,V,G,N);Ct.setMaterial(G,dt);let _t=V.index,Dt=1;if(G.wireframe===!0){if(_t=et.getWireframeAttribute(V),_t===void 0)return;Dt=2}let Ot=V.drawRange,yt=V.attributes.position,Kt=Ot.start*Dt,ue=(Ot.start+Ot.count)*Dt;st!==null&&(Kt=Math.max(Kt,st.start*Dt),ue=Math.min(ue,(st.start+st.count)*Dt)),_t!==null?(Kt=Math.max(Kt,0),ue=Math.min(ue,_t.count)):yt!=null&&(Kt=Math.max(Kt,0),ue=Math.min(ue,yt.count));let me=ue-Kt;if(me<0||me===1/0)return;he.setup(N,G,xt,V,_t);let ze,Qt=gt;if(_t!==null&&(ze=K.get(_t),Qt=Yt,Qt.setIndex(ze)),N.isMesh)G.wireframe===!0?(Ct.setLineWidth(G.wireframeLinewidth*ce()),Qt.setMode(D.LINES)):Qt.setMode(D.TRIANGLES);else if(N.isLine){let Et=G.linewidth;Et===void 0&&(Et=1),Ct.setLineWidth(Et*ce()),N.isLineSegments?Qt.setMode(D.LINES):N.isLineLoop?Qt.setMode(D.LINE_LOOP):Qt.setMode(D.LINE_STRIP)}else N.isPoints?Qt.setMode(D.POINTS):N.isSprite&&Qt.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Et=N._multiDrawStarts,An=N._multiDrawCounts,te=N._multiDrawCount,rn=_t?K.get(_t).bytesPerElement:1,Mi=Rt.get(G).currentProgram.getUniforms();for(let qe=0;qe<te;qe++)Mi.setValue(D,"_gl_DrawID",qe),Qt.render(Et[qe]/rn,An[qe])}else if(N.isInstancedMesh)Qt.renderInstances(Kt,me,N.count);else if(V.isInstancedBufferGeometry){let Et=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,An=Math.min(V.instanceCount,Et);Qt.renderInstances(Kt,me,An)}else Qt.render(Kt,me)};function ee(T,U,V){T.transparent===!0&&T.side===He&&T.forceSinglePass===!1?(T.side=Ge,T.needsUpdate=!0,Bs(T,U,V),T.side=Mn,T.needsUpdate=!0,Bs(T,U,V),T.side=He):Bs(T,U,V)}this.compile=function(T,U,V=null){V===null&&(V=T),f=qt.get(V),f.init(U),_.push(f),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),T!==V&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let G=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let st=N.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){let xt=st[dt];ee(xt,V,N),G.add(xt)}else ee(st,V,N),G.add(st)}),_.pop(),f=null,G},this.compileAsync=function(T,U,V=null){let G=this.compile(T,U,V);return new Promise(N=>{function st(){if(G.forEach(function(dt){Rt.get(dt).currentProgram.isReady()&&G.delete(dt)}),G.size===0){N(T);return}setTimeout(st,10)}Bt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let sn=null;function wn(T){sn&&sn(T)}function kl(){ii.stop()}function zl(){ii.start()}let ii=new Eh;ii.setAnimationLoop(wn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(T){sn=T,q.setAnimationLoop(T),T===null?ii.stop():ii.start()},q.addEventListener("sessionstart",kl),q.addEventListener("sessionend",zl),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,U,I),f=qt.get(T,_.length),f.init(U),_.push(f),vt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),W.setFromProjectionMatrix(vt),ot=this.localClippingEnabled,j=it.init(this.clippingPlanes,ot),m=pt.get(T,y.length),m.init(),y.push(m),q.enabled===!0&&q.isPresenting===!0){let st=x.xr.getDepthSensingMesh();st!==null&&xa(st,U,-1/0,x.sortObjects)}xa(T,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort($,tt),Vt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Vt&&Pt.addToRenderList(m,T),this.info.render.frame++,j===!0&&it.beginShadows();let V=f.state.shadowsArray;mt.render(V,T,U),j===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,N=m.transmissive;if(f.setupLights(),U.isArrayCamera){let st=U.cameras;if(N.length>0)for(let dt=0,xt=st.length;dt<xt;dt++){let _t=st[dt];Vl(G,N,T,_t)}Vt&&Pt.render(T);for(let dt=0,xt=st.length;dt<xt;dt++){let _t=st[dt];Hl(m,T,_t,_t.viewport)}}else N.length>0&&Vl(G,N,T,U),Vt&&Pt.render(T),Hl(m,T,U);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(x,T,U),he.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(f=_[_.length-1],j===!0&&it.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function xa(T,U,V,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){G&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);let dt=Z.update(T),xt=T.material;xt.visible&&m.push(T,dt,xt,V,It.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){let dt=Z.update(T),xt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),It.copy(dt.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(xt)){let _t=dt.groups;for(let Dt=0,Ot=_t.length;Dt<Ot;Dt++){let yt=_t[Dt],Kt=xt[yt.materialIndex];Kt&&Kt.visible&&m.push(T,dt,Kt,V,It.z,yt)}}else xt.visible&&m.push(T,dt,xt,V,It.z,null)}}let st=T.children;for(let dt=0,xt=st.length;dt<xt;dt++)xa(st[dt],U,V,G)}function Hl(T,U,V,G){let N=T.opaque,st=T.transmissive,dt=T.transparent;f.setupLightsView(V),j===!0&&it.setGlobalState(x.clippingPlanes,V),G&&Ct.viewport(R.copy(G)),N.length>0&&Fs(N,U,V),st.length>0&&Fs(st,U,V),dt.length>0&&Fs(dt,U,V),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Vl(T,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new ke(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?gn:kn,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let st=f.state.transmissionRenderTarget[G.id],dt=G.viewport||R;st.setSize(dt.z,dt.w);let xt=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(O),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),Vt&&Pt.render(V);let _t=x.toneMapping;x.toneMapping=jn;let Dt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),j===!0&&it.setGlobalState(x.clippingPlanes,G),Fs(T,V,G),P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let yt=0,Kt=U.length;yt<Kt;yt++){let ue=U[yt],me=ue.object,ze=ue.geometry,Qt=ue.material,Et=ue.group;if(Qt.side===He&&me.layers.test(G.layers)){let An=Qt.side;Qt.side=Ge,Qt.needsUpdate=!0,Gl(me,V,G,ze,Qt,Et),Qt.side=An,Qt.needsUpdate=!0,Ot=!0}}Ot===!0&&(P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st))}x.setRenderTarget(xt),x.setClearColor(O,Y),Dt!==void 0&&(G.viewport=Dt),x.toneMapping=_t}function Fs(T,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,st=T.length;N<st;N++){let dt=T[N],xt=dt.object,_t=dt.geometry,Dt=G===null?dt.material:G,Ot=dt.group;xt.layers.test(V.layers)&&Gl(xt,U,V,_t,Dt,Ot)}}function Gl(T,U,V,G,N,st){T.onBeforeRender(x,U,V,G,N,st),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(x,U,V,G,T,st),N.transparent===!0&&N.side===He&&N.forceSinglePass===!1?(N.side=Ge,N.needsUpdate=!0,x.renderBufferDirect(V,U,G,N,T,st),N.side=Mn,N.needsUpdate=!0,x.renderBufferDirect(V,U,G,N,T,st),N.side=He):x.renderBufferDirect(V,U,G,N,T,st),T.onAfterRender(x,U,V,G,N,st)}function Bs(T,U,V){U.isScene!==!0&&(U=jt);let G=Rt.get(T),N=f.state.lights,st=f.state.shadowsArray,dt=N.state.version,xt=St.getParameters(T,N.state,st,U,V),_t=St.getProgramCacheKey(xt),Dt=G.programs;G.environment=T.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(T.isMeshStandardMaterial?H:b).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",Nt),Dt=new Map,G.programs=Dt);let Ot=Dt.get(_t);if(Ot!==void 0){if(G.currentProgram===Ot&&G.lightsStateVersion===dt)return Xl(T,xt),Ot}else xt.uniforms=St.getUniforms(T),T.onBeforeCompile(xt,x),Ot=St.acquireProgram(xt,_t),Dt.set(_t,Ot),G.uniforms=xt.uniforms;let yt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(yt.clippingPlanes=it.uniform),Xl(T,xt),G.needsLights=ou(T),G.lightsStateVersion=dt,G.needsLights&&(yt.ambientLightColor.value=N.state.ambient,yt.lightProbe.value=N.state.probe,yt.directionalLights.value=N.state.directional,yt.directionalLightShadows.value=N.state.directionalShadow,yt.spotLights.value=N.state.spot,yt.spotLightShadows.value=N.state.spotShadow,yt.rectAreaLights.value=N.state.rectArea,yt.ltc_1.value=N.state.rectAreaLTC1,yt.ltc_2.value=N.state.rectAreaLTC2,yt.pointLights.value=N.state.point,yt.pointLightShadows.value=N.state.pointShadow,yt.hemisphereLights.value=N.state.hemi,yt.directionalShadowMap.value=N.state.directionalShadowMap,yt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,yt.spotShadowMap.value=N.state.spotShadowMap,yt.spotLightMatrix.value=N.state.spotLightMatrix,yt.spotLightMap.value=N.state.spotLightMap,yt.pointShadowMap.value=N.state.pointShadowMap,yt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Ot,G.uniformsList=null,Ot}function Wl(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Gi.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Xl(T,U){let V=Rt.get(T);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function ru(T,U,V,G,N){U.isScene!==!0&&(U=jt),P.resetTextureUnits();let st=U.fog,dt=G.isMeshStandardMaterial?U.environment:null,xt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Qi,_t=(G.isMeshStandardMaterial?H:b).get(G.envMap||dt),Dt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ot=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),yt=!!V.morphAttributes.position,Kt=!!V.morphAttributes.normal,ue=!!V.morphAttributes.color,me=jn;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(me=x.toneMapping);let ze=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Qt=ze!==void 0?ze.length:0,Et=Rt.get(G),An=f.state.lights;if(j===!0&&(ot===!0||T!==M)){let Qe=T===M&&G.id===S;it.setState(G,T,Qe)}let te=!1;G.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==An.state.version||Et.outputColorSpace!==xt||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==_t||G.fog===!0&&Et.fog!==st||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==it.numPlanes||Et.numIntersection!==it.numIntersection)||Et.vertexAlphas!==Dt||Et.vertexTangents!==Ot||Et.morphTargets!==yt||Et.morphNormals!==Kt||Et.morphColors!==ue||Et.toneMapping!==me||Et.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Et.__version=G.version);let rn=Et.currentProgram;te===!0&&(rn=Bs(G,U,N));let Mi=!1,qe=!1,cs=!1,ge=rn.getUniforms(),xn=Et.uniforms;if(Ct.useProgram(rn.program)&&(Mi=!0,qe=!0,cs=!0),G.id!==S&&(S=G.id,qe=!0),Mi||M!==T){Ct.buffers.depth.getReversed()?(nt.copy(T.projectionMatrix),dd(nt),fd(nt),ge.setValue(D,"projectionMatrix",nt)):ge.setValue(D,"projectionMatrix",T.projectionMatrix),ge.setValue(D,"viewMatrix",T.matrixWorldInverse);let Vn=ge.map.cameraPosition;Vn!==void 0&&Vn.setValue(D,At.setFromMatrixPosition(T.matrixWorld)),kt.logarithmicDepthBuffer&&ge.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ge.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,qe=!0,cs=!0)}if(N.isSkinnedMesh){ge.setOptional(D,N,"bindMatrix"),ge.setOptional(D,N,"bindMatrixInverse");let Qe=N.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),ge.setValue(D,"boneTexture",Qe.boneTexture,P))}N.isBatchedMesh&&(ge.setOptional(D,N,"batchingTexture"),ge.setValue(D,"batchingTexture",N._matricesTexture,P),ge.setOptional(D,N,"batchingIdTexture"),ge.setValue(D,"batchingIdTexture",N._indirectTexture,P),ge.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&ge.setValue(D,"batchingColorTexture",N._colorsTexture,P));let hs=V.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&Lt.update(N,V,rn),(qe||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,ge.setValue(D,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(xn.envMap.value=_t,xn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(xn.envMapIntensity.value=U.environmentIntensity),qe&&(ge.setValue(D,"toneMappingExposure",x.toneMappingExposure),Et.needsLights&&au(xn,cs),st&&G.fog===!0&&ht.refreshFogUniforms(xn,st),ht.refreshMaterialUniforms(xn,G,B,X,f.state.transmissionRenderTarget[T.id]),Gi.upload(D,Wl(Et),xn,P)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Gi.upload(D,Wl(Et),xn,P),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ge.setValue(D,"center",N.center),ge.setValue(D,"modelViewMatrix",N.modelViewMatrix),ge.setValue(D,"normalMatrix",N.normalMatrix),ge.setValue(D,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Qe=G.uniformsGroups;for(let Vn=0,Gn=Qe.length;Vn<Gn;Vn++){let Yl=Qe[Vn];L.update(Yl,rn),L.bind(Yl,rn)}}return rn}function au(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function ou(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,U,V){Rt.get(T.texture).__webglTexture=U,Rt.get(T.depthTexture).__webglTexture=V;let G=Rt.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let V=Rt.get(T);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,V=0){I=T,E=U,w=V;let G=!0,N=null,st=!1,dt=!1;if(T){let _t=Rt.get(T);if(_t.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(D.FRAMEBUFFER,null),G=!1;else if(_t.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(_t.__hasExternalTextures)P.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let yt=T.depthTexture;if(_t.__boundDepthTexture!==yt){if(yt!==null&&Rt.has(yt)&&(T.width!==yt.image.width||T.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(dt=!0);let Ot=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?N=Ot[U][V]:N=Ot[U],st=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?N=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?N=Ot[V]:N=Ot,R.copy(T.viewport),z.copy(T.scissor),F=T.scissorTest}else R.copy(rt).multiplyScalar(B).floor(),z.copy(Mt).multiplyScalar(B).floor(),F=bt;if(Ct.bindFramebuffer(D.FRAMEBUFFER,N)&&G&&Ct.drawBuffers(T,N),Ct.viewport(R),Ct.scissor(z),Ct.setScissorTest(F),st){let _t=Rt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,V)}else if(dt){let _t=Rt.get(T.texture),Dt=U||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.__webglTexture,V||0,Dt)}S=-1},this.readRenderTargetPixels=function(T,U,V,G,N,st,dt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(xt=xt[dt]),xt){Ct.bindFramebuffer(D.FRAMEBUFFER,xt);try{let _t=T.texture,Dt=_t.format,Ot=_t.type;if(!kt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&V>=0&&V<=T.height-N&&D.readPixels(U,V,G,N,zt.convert(Dt),zt.convert(Ot),st)}finally{let _t=I!==null?Rt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(D.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(T,U,V,G,N,st,dt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(xt=xt[dt]),xt){let _t=T.texture,Dt=_t.format,Ot=_t.type;if(!kt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-G&&V>=0&&V<=T.height-N){Ct.bindFramebuffer(D.FRAMEBUFFER,xt);let yt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,yt),D.bufferData(D.PIXEL_PACK_BUFFER,st.byteLength,D.STREAM_READ),D.readPixels(U,V,G,N,zt.convert(Dt),zt.convert(Ot),0);let Kt=I!==null?Rt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(D.FRAMEBUFFER,Kt);let ue=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ud(D,ue,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,yt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,st),D.deleteBuffer(yt),D.deleteSync(ue),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,V=0){T.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);let G=Math.pow(2,-V),N=Math.floor(T.image.width*G),st=Math.floor(T.image.height*G),dt=U!==null?U.x:0,xt=U!==null?U.y:0;P.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,dt,xt,N,st),Ct.unbindTexture()},this.copyTextureToTexture=function(T,U,V=null,G=null,N=0){T.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let st,dt,xt,_t,Dt,Ot,yt,Kt,ue,me=T.isCompressedTexture?T.mipmaps[N]:T.image;V!==null?(st=V.max.x-V.min.x,dt=V.max.y-V.min.y,xt=V.isBox3?V.max.z-V.min.z:1,_t=V.min.x,Dt=V.min.y,Ot=V.isBox3?V.min.z:0):(st=me.width,dt=me.height,xt=me.depth||1,_t=0,Dt=0,Ot=0),G!==null?(yt=G.x,Kt=G.y,ue=G.z):(yt=0,Kt=0,ue=0);let ze=zt.convert(U.format),Qt=zt.convert(U.type),Et;U.isData3DTexture?(P.setTexture3D(U,0),Et=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),Et=D.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),Et=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let An=D.getParameter(D.UNPACK_ROW_LENGTH),te=D.getParameter(D.UNPACK_IMAGE_HEIGHT),rn=D.getParameter(D.UNPACK_SKIP_PIXELS),Mi=D.getParameter(D.UNPACK_SKIP_ROWS),qe=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_t),D.pixelStorei(D.UNPACK_SKIP_ROWS,Dt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ot);let cs=T.isDataArrayTexture||T.isData3DTexture,ge=U.isDataArrayTexture||U.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let xn=Rt.get(T),hs=Rt.get(U),Qe=Rt.get(xn.__renderTarget),Vn=Rt.get(hs.__renderTarget);Ct.bindFramebuffer(D.READ_FRAMEBUFFER,Qe.__webglFramebuffer),Ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Gn=0;Gn<xt;Gn++)cs&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,N,Ot+Gn),T.isDepthTexture?(ge&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(U).__webglTexture,N,ue+Gn),D.blitFramebuffer(_t,Dt,st,dt,yt,Kt,st,dt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ge?D.copyTexSubImage3D(Et,N,yt,Kt,ue+Gn,_t,Dt,st,dt):D.copyTexSubImage2D(Et,N,yt,Kt,ue+Gn,_t,Dt,st,dt);Ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ge?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Et,N,yt,Kt,ue,st,dt,xt,ze,Qt,me.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Et,N,yt,Kt,ue,st,dt,xt,ze,me.data):D.texSubImage3D(Et,N,yt,Kt,ue,st,dt,xt,ze,Qt,me):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,N,yt,Kt,st,dt,ze,Qt,me.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,N,yt,Kt,me.width,me.height,ze,me.data):D.texSubImage2D(D.TEXTURE_2D,N,yt,Kt,st,dt,ze,Qt,me);D.pixelStorei(D.UNPACK_ROW_LENGTH,An),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,te),D.pixelStorei(D.UNPACK_SKIP_PIXELS,rn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Mi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qe),N===0&&U.generateMipmaps&&D.generateMipmap(Et),Ct.unbindTexture()},this.copyTextureToTexture3D=function(T,U,V=null,G=null,N=0){return T.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,T=arguments[2],U=arguments[3],N=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,V,G,N)},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Ct.unbindTexture()},this.resetState=function(){E=0,w=0,I=null,Ct.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Lr=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},tl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fo,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Oe=new A,Dr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ei=class extends Sn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Oi,ms=new A,Fi=new A,Bi=new A,ki=new ct,gs=new ct,Ch=new re,ar=new A,vs=new A,or=new A,Yc=new ct,qa=new ct,qc=new ct,gi=class extends Le{constructor(t=new ei){if(super(),this.isSprite=!0,this.type="Sprite",Oi===void 0){Oi=new Ft;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tl(e,5);Oi.setIndex([0,1,2,0,2,3]),Oi.setAttribute("position",new Dr(n,3,0,!1)),Oi.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=Oi,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fi.setFromMatrixScale(this.matrixWorld),Ch.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fi.multiplyScalar(-Bi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;lr(ar.set(-.5,-.5,0),Bi,a,Fi,s,r),lr(vs.set(.5,-.5,0),Bi,a,Fi,s,r),lr(or.set(.5,.5,0),Bi,a,Fi,s,r),Yc.set(0,0),qa.set(1,0),qc.set(1,1);let o=t.ray.intersectTriangle(ar,vs,or,!1,ms);if(o===null&&(lr(vs.set(-.5,.5,0),Bi,a,Fi,s,r),qa.set(0,1),o=t.ray.intersectTriangle(ar,or,vs,!1,ms),o===null))return;let l=t.ray.origin.distanceTo(ms);l<t.near||l>t.far||e.push({distance:l,point:ms.clone(),uv:Jn.getInterpolation(ms,ar,vs,or,Yc,qa,qc,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function lr(i,t,e,n,s,r){ki.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(gs.x=r*ki.x-s*ki.y,gs.y=s*ki.x+r*ki.y):gs.copy(ki),i.copy(t),i.x+=gs.x,i.y+=gs.y,i.applyMatrix4(Ch)}var fn=class extends Sn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ur=new A,Nr=new A,Zc=new re,xs=new Qn,cr=new mi,Za=new A,$c=new A,ni=class extends Le{constructor(t=new Ft,e=new fn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ur.fromBufferAttribute(e,s-1),Nr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ur.distanceTo(Nr);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,t.ray.intersectsSphere(cr)===!1)return;Zc.copy(s).invert(),xs.copy(t.ray).applyMatrix4(Zc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let f=h.getX(v),y=h.getX(v+1),_=hr(this,t,xs,l,f,y);_&&e.push(_)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),f=hr(this,t,xs,l,v,m);f&&e.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let f=hr(this,t,xs,l,v,v+1);f&&e.push(f)}if(this.isLineLoop){let v=hr(this,t,xs,l,g-1,p);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hr(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Ur.fromBufferAttribute(a,s),Nr.fromBufferAttribute(a,r),e.distanceSqToSegment(Ur,Nr,Za,$c)>n)return;Za.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Za);if(!(l<t.near||l>t.far))return{distance:l,point:$c.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Kc=new A,Jc=new A,pn=class extends ni{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Kc.fromBufferAttribute(e,s),Jc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kc.distanceTo(Jc);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ki=class extends Sn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jc=new re,el=new Qn,ur=new mi,dr=new A,De=class extends Le{constructor(t=new Ft,e=new Ki){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(s),ur.radius+=r,t.ray.intersectsSphere(ur)===!1)return;jc.copy(s).invert(),el.copy(t.ray).applyMatrix4(jc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,v=p;g<v;g++){let m=c.getX(g);dr.fromBufferAttribute(u,m),Qc(dr,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,v=p;g<v;g++)dr.fromBufferAttribute(u,g),Qc(dr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qc(i,t,e,n,s,r,a){let o=el.distanceSqToPoint(i);if(o<e){let l=new A;el.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Gt=class extends Ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var nl=class i extends Ft{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new A,x=new A,C=new A;for(let E=0;E<e.length;E+=3)p(e[E+0],_),p(e[E+1],x),p(e[E+2],C),l(_,x,C,y)}function l(y,_,x,C){let E=C+1,w=[];for(let I=0;I<=E;I++){w[I]=[];let S=y.clone().lerp(x,I/E),M=_.clone().lerp(x,I/E),R=E-I;for(let z=0;z<=R;z++)z===0&&I===E?w[I][z]=S:w[I][z]=S.clone().lerp(M,z/R)}for(let I=0;I<E;I++)for(let S=0;S<2*(E-I)-1;S++){let M=Math.floor(S/2);S%2===0?(d(w[I][M+1]),d(w[I+1][M]),d(w[I][M])):(d(w[I][M+1]),d(w[I+1][M+1]),d(w[I+1][M]))}}function c(y){let _=new A;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let y=new A;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let x=m(y)/2/Math.PI+.5,C=f(y)/Math.PI+.5;a.push(x,1-C)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],x=a[y+2],C=a[y+4],E=Math.max(_,x,C),w=Math.min(_,x,C);E>.9&&w<.1&&(_<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,_){let x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){let y=new A,_=new A,x=new A,C=new A,E=new ct,w=new ct,I=new ct;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),E.set(a[M+0],a[M+1]),w.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),C.copy(y).add(_).add(x).divideScalar(3);let R=m(C);v(E,M+0,y,R),v(w,M+2,_,R),v(I,M+4,x,R)}}function v(y,_,x,C){C<0&&y.x===1&&(a[_]=y.x-1),x.x===0&&x.z===0&&(a[_]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Or=class i extends nl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Is=class i extends Ft{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new A,g=new ct;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let f=0;f<n;f++){let y=f+m,_=y,x=y+n+1,C=y+n+2,E=y+1;o.push(_,x,E),o.push(x,C,E)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var je=class i extends Ft{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,d=new A,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){let y=[],_=f/n,x=0;f===0&&a===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){let E=C/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+x,1-_),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let _=h[f][y+1],x=h[f][y],C=h[f+1][y],E=h[f+1][y+1];(f!==0||a>0)&&p.push(_,x,E),(f!==n-1||l<Math.PI)&&p.push(x,C,E)}this.setIndex(p),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var En=class extends Sn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function fr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},il=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=t,o=2*e-n;break;case jl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:a=t,l=2*n-e;break;case jl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let C=0;C!==o;++C)r[C]=f*a[h+C]+y*a[c+C]+_*a[l+C]+x*a[u+C];return r}},sl=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},rl=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case Oo:e=this.InterpolantFactoryMethodLinear;break;case ya:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return ya}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&og(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ya,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Oo;var vi=class extends mn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=_r;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends mn{};al.prototype.ValueTypeName="color";var ol=class extends mn{};ol.prototype.ValueTypeName="number";var ll=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fr=class extends mn{InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends mn{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=_r;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends mn{};cl.prototype.ValueTypeName="vector";var hl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},lg=new hl,ul=class{constructor(t){this.manager=t!==void 0?t:lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Br=class extends Ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$a=new re,th=new A,eh=new A,dl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;th.setFromMatrixPosition(t.matrixWorld),e.position.copy(th),eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eh),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var nh=new re,_s=new A,Ka=new A,fl=class extends dl{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),Ka.copy(n.position),Ka.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ka),n.updateMatrixWorld(),s.makeTranslation(-_s.x,-_s.y,-_s.z),nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh)}},kr=class extends Ls{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var zr=class extends Ls{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ji=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ih(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ih();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ih(){return performance.now()}var Tl="\\[\\]\\.:\\/",cg=new RegExp("["+Tl+"]","g"),wl="[^"+Tl+"]",hg="[^"+Tl.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",wl),dg=/(WCOD+)?/.source.replace("WCOD",hg),fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),mg=new RegExp("^"+ug+dg+fg+pg+"$"),gg=["material","materials","bones","map"],pl=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cg,"")}static parseTrackName(t){let e=mg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=pl;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mv=new Float32Array(1);var sh=new re,Hr=class{constructor(t,e,n=0,s=1/0){this.ray=new Qn(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sh),this}intersectObject(t,e=!0,n=[]){return ml(t,this,n,e),n.sort(rh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ml(t[s],this,n,e);return n.sort(rh),n}};function rh(i,t){return i.distance-t.distance}function ml(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ml(r[a],t,e,!0)}}var Ds=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vr=class extends zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function vg(i=window.location){return i?i.protocol==="https:"||i.hostname==="localhost"||i.hostname==="127.0.0.1":!1}function Ph(i="./sw.js"){vg(window.location)&&"serviceWorker"in navigator&&navigator.serviceWorker.register(i).catch(t=>{console.warn("[PWA] Service Worker \u306E\u767B\u9332\u3092\u30B9\u30AD\u30C3\u30D7\u3057\u307E\u3057\u305F:",t)})}var Yr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},xg=new Ps(-1,1,1,-1,0,1),Al=class extends Ft{constructor(){super(),this.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new fe([0,2,0,0,2,0],2))}},_g=new Al,ns=class{constructor(t){this._mesh=new le(_g,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,xg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var qr=class extends vn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Wt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ts.clone(t.uniforms),this.material=new Wt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ns(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Us=class extends vn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Zr=class extends vn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var $r=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qr(Yr),this.copyPass.material.blending=yn,this.clock=new ji}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Us!==void 0&&(a instanceof Us?n=!0:a instanceof Zr&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kr=class extends vn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Ih={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var is=class i extends vn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new Q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ke(r,a,{type:gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new ke(r,a,{type:gn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new ke(r,a,{type:gn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Ih;this.highPassUniforms=ts.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ct(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Yr;this.copyUniforms=ts.clone(h.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ae,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Q,this.oldClearAlpha=1,this.basic=new ti,this.fsQuad=new ns(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Wt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Wt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};is.BlurDirectionX=new ct(1,0);is.BlurDirectionY=new ct(0,1);var Jr=class{constructor(t){this.container=t,this.scene=new Lr,this.scene.background=new Q(66054),this.initCamera(),this.initRenderer(),this.initPostProcessing(),window.addEventListener("resize",()=>this.onResize()),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.onResize()),this.resizeObserver.observe(this.container))}getViewportSize(){let t=Math.max(1,this.container.clientWidth||window.innerWidth),e=Math.max(1,this.container.clientHeight||window.innerHeight);return{width:t,height:e}}initCamera(){let{width:t,height:e}=this.getViewportSize();this.camera=new Ie(45,t/e,1e-5,1e16),this.camera.position.set(0,85e4,115e4),this.camera.lookAt(0,0,0)}initRenderer(){let{width:t,height:e}=this.getViewportSize();this.renderer=new Ir({antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"}),this.renderer.setSize(t,e),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.toneMapping=gl,this.renderer.toneMappingExposure=1.15,this.container.appendChild(this.renderer.domElement)}initPostProcessing(){let{width:t,height:e}=this.getViewportSize();this.composer=new $r(this.renderer);let n=new Kr(this.scene,this.camera);this.composer.addPass(n),this.bloomPass=new is(new ct(t,e),.7,.4,.82),this.composer.addPass(this.bloomPass)}onResize(){let{width:t,height:e}=this.getViewportSize();this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.composer.setSize(t,e),this.bloomPass&&this.bloomPass.resolution&&this.bloomPass.resolution.set(t,e)}render(){this.composer.render()}};function yg(){let i=[];for(let r=0;r<256;r++)i[r]=Math.floor(Math.random()*256);let t=new Array(512);for(let r=0;r<512;r++)t[r]=i[r&255];function e(r){return r*r*r*(r*(r*6-15)+10)}function n(r,a,o){return a+r*(o-a)}function s(r,a,o){let l=r&7,c=l<4?a:o,h=l<4?o:a;return((l&1)===0?c:-c)+((l&2)===0?h:-h)}return function(a,o){let l=Math.floor(a)&255,c=Math.floor(o)&255;a-=Math.floor(a),o-=Math.floor(o);let h=e(a),u=e(o),d=t[l]+c,p=t[l+1]+c;return n(u,n(h,s(t[d],a,o),s(t[p],a-1,o)),n(h,s(t[d+1],a,o-1),s(t[p+1],a-1,o-1)))}}var ss=yg();function Tt(i,t,e=6,n=.5,s=2){let r=0,a=1,o=1,l=0;for(let c=0;c<e;c++)r+=ss(i*a,t*a)*o,l+=o,o*=n,a*=s;return(r/l+1)*.5}function Mg(){let i=[];for(let r=0;r<256;r++)i[r]=Math.floor(Math.random()*256);let t=new Array(512);for(let r=0;r<512;r++)t[r]=i[r&255];function e(r){return r*r*r*(r*(r*6-15)+10)}function n(r,a,o){return a+r*(o-a)}function s(r,a,o,l){let c=r&15,h=c<8?a:o,u=c<4?o:c===12||c===14?a:l;return((c&1)===0?h:-h)+((c&2)===0?u:-u)}return function(a,o,l){let c=Math.floor(a)&255,h=Math.floor(o)&255,u=Math.floor(l)&255;a-=Math.floor(a),o-=Math.floor(o),l-=Math.floor(l);let d=e(a),p=e(o),g=e(l),v=t[c]+h,m=t[v]+u,f=t[v+1]+u,y=t[c+1]+h,_=t[y]+u,x=t[y+1]+u;return n(g,n(p,n(d,s(t[m],a,o,l),s(t[_],a-1,o,l)),n(d,s(t[f],a,o-1,l),s(t[x],a-1,o-1,l))),n(p,n(d,s(t[m+1],a,o,l-1),s(t[_+1],a-1,o,l-1)),n(d,s(t[f+1],a,o-1,l-1),s(t[x+1],a-1,o-1,l-1))))}}var bg=Mg();function yi(i,t,e,n=5,s=.5,r=2){let a=0,o=1,l=1,c=0;for(let h=0;h<n;h++)a+=bg(i*o,t*o,e*o)*l,c+=l,l*=s,o*=r;return(a/c+1)*.5}function nn(i,t,e){let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Lh(i=1024,t=512){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t;for(let c=0;c<i;c++){let h=c/i,u=Tt(h*12,l*12,6,.52,2.1),d=Math.pow(Tt(h*48+1.2,l*48+1.2,4),2.2),p=Math.pow(Tt(h*20+3.4,l*20+3.4,4),2),g=u*.6+p*.25+d*.15,v=Math.floor(g*90+95),m=(o*i+c)*4;r[m]=v,r[m+1]=v,r[m+2]=v,r[m+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Dh(i=2048,t=1024){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t,c=Math.abs(l-.5),h=Math.sin((l-.5)*Math.PI)*.45;for(let u=0;u<i;u++){let d=u/i,p=(d+h*.8+1)%1,g=Math.sin(p*Math.PI*2)*Math.cos((l-.5)*Math.PI*1.8),v=Math.sin(p*Math.PI*4-Math.abs(l-.5)*4)*.08,m=Tt((d+h)*8,l*10,4,.5,2),f=Tt(d*18,l*22,3,.5,2),y=0;if(c>.35){let z=d*Math.PI*4;y=Math.sin(z+(c-.35)*15)*.06*((c-.35)/.15)}let _=(ss(d*60,l*40)-.5)*.04*(1-nn(0,.25,c)),x=m*.65+f*.25+g*.12+v+y+_,C=218+(x-.5)*58-c*25,E=188+(x-.5)*52-c*28,w=138+(x-.5)*46-c*32,I=Math.min(255,Math.max(0,Math.round(C))),S=Math.min(255,Math.max(0,Math.round(E))),M=Math.min(255,Math.max(0,Math.round(w))),R=(o*i+u)*4;r[R]=I,r[R+1]=S,r[R+2]=M,r[R+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Uh(i=2048,t=1024){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#0c2748"),s.addColorStop(.5,"#061a36"),s.addColorStop(1,"#0c2748"),n.fillStyle=s,n.fillRect(0,0,i,t);function r(u,d){let p=(u+180)/360*i,g=(90-d)/180*t;return{x:p,y:g}}function a(u,d){if(!u||u.length<2)return;n.beginPath();let p=r(u[0][0],u[0][1]);n.moveTo(p.x,p.y);for(let g=1;g<u.length;g++){let v=r(u[g][0],u[g][1]);n.lineTo(v.x,v.y)}n.closePath(),n.fillStyle=d,n.fill()}a([[8,54],[5,58],[5,62],[12,66],[20,70],[28,71],[33,69],[41,68],[43,66],[50,68],[60,73],[80,75],[105,77],[130,73],[150,71],[170,67],[180,66],[175,60],[162,56],[156,50],[142.5,58],[140,54],[140.2,51.5],[136.5,48],[132,43],[130,42],[129.5,38.5],[129.5,35.5],[128.5,34.8],[126.2,34.3],[126,37],[124.5,40],[121,38],[119,35],[121,31],[120,26],[117,23],[110,20],[108,16],[109,12],[107,9],[104,10],[100,13],[99,10],[100,6],[103.5,1.5],[104,2],[102,6],[98,8],[98,12],[95,16],[90,22],[88,22],[82,16],[80,13],[77.5,8.5],[76,10],[73,16],[70,21],[68,24],[64,25],[57,26],[50,30],[48,30],[36,36],[34,36.5],[30,36.5],[27,38.5],[29,40.5],[26,40.8],[24,40.5],[23.8,38],[22,36.5],[21.5,38],[20,39.5],[19,42],[16.5,43.5],[14,45],[12.3,45.4],[13.5,43.6],[15,42.5],[18,41.5],[18.5,40.2],[17.5,40.2],[16.8,39.5],[15.8,38.2],[14.2,40.8],[12,41.8],[10.5,43],[9,44.2],[7,43.7],[4.5,43.5],[3,42.5],[0,39],[-2,36.8],[-6,36],[-9,37],[-9.5,38.8],[-9.2,42],[-8,43.5],[-2,43.5],[-1.5,43.5],[-1.2,46],[-2.5,47],[-4.5,48.5],[-1.5,49.5],[1.5,50],[3,51.5],[5,53],[7,53.5],[8,54]],"#2c5a27"),a([[142,45.8],[142.5,47],[143,50],[144.2,53.5],[144.5,54.4],[142.8,54.4],[142.2,52],[141.8,47.5],[142,45.8]],"#2c5a27"),a([[12.5,38.2],[15.5,38.2],[15,36.6],[12.5,37],[12.5,38.2]],"#3a6632"),a([[8.2,41.2],[9.7,41],[9.5,39],[8.4,39],[8.2,41.2]],"#3a6632"),a([[8.6,43],[9.5,43],[9.3,41.4],[8.6,41.6],[8.6,43]],"#3a6632"),a([[121.5,25.3],[122,24.5],[121,22],[120,22.5],[120.3,24],[121.5,25.3]],"#2a6925"),a([[35,29.5],[39,28],[43,20],[43.5,12.5],[45,12.5],[50,14],[54,17],[59.5,22.5],[56.5,26],[53,24],[50.5,26.5],[48,30],[40,31.5],[35,29.5]],"#b59b58"),a([[79.8,9.8],[81.8,8.5],[81.5,6],[80.2,6],[79.6,8],[79.8,9.8]],"#235e23"),a([[95.3,5.6],[98.5,3.5],[102.5,0],[106,-5],[104.5,-5.8],[101.5,-3.5],[97.5,1.5],[95.3,5.6]],"#1e5422"),a([[105.5,-6],[109,-6.8],[114.5,-7.8],[114.3,-8.8],[108.5,-7.8],[105.5,-7],[105.5,-6]],"#235e23"),a([[109.5,1.8],[114,4.5],[117.5,7],[119.2,4],[117.5,-1],[116.5,-4],[113,-3.5],[109,-2],[109.5,1.8]],"#1b5020"),a([[119.5,1],[125,1.5],[123.5,0],[121.5,-1],[123,-4.5],[121.5,-5.5],[119.5,-5.5],[119.5,1]],"#225822"),a([[120.5,18.5],[122.3,18],[121.5,14.5],[124,13],[122.5,12.5],[120,14.5],[120.5,18.5]],"#266324"),a([[122,8.5],[126,9.8],[126.5,6],[124.5,5.5],[122,6.5],[122,8.5]],"#266324"),a([[131,-.8],[137,-2.5],[141,-2.5],[148,-5],[150.8,-10.5],[147,-8],[141,-9],[135,-5],[131,-.8]],"#1c521e"),a([[-5,36],[10,37],[25,32],[33,31],[35,27],[43,12],[51,10],[46,0],[40,-10],[35,-20],[32,-28],[26,-34],[18,-34],[12,-20],[9,-4],[3,4],[-14,11],[-17,15],[-13,28],[-5,36]],"#8a7c42"),a([[-168,66],[-160,58],[-150,59],[-135,54],[-125,48],[-124,40],[-120,34],[-117,32],[-110,24],[-105,20],[-96,16],[-92,14],[-84,9],[-80,8],[-84,15],[-88,18],[-92,18],[-97,26],[-95,29],[-90,29.5],[-88,30.5],[-84,30],[-82,28],[-80.5,25],[-80,26],[-81,30],[-81,31],[-76,35],[-74,40],[-70,42],[-67,45],[-64,47],[-56,52],[-60,60],[-70,62],[-80,52],[-90,58],[-95,65],[-120,70],[-140,70],[-168,66]],"#315e2b"),a([[-84.5,22],[-82,23.2],[-79,22.5],[-75,20],[-76.5,19.8],[-80.5,21.5],[-84.5,22]],"#2a6925"),a([[-74.5,19.8],[-68.5,18.5],[-70,17.5],[-74.5,18.2],[-74.5,19.8]],"#2a6925"),a([[-67.2,18.5],[-65.6,18.4],[-65.6,17.9],[-67.2,18],[-67.2,18.5]],"#2a6925"),a([[-77,8],[-72,11],[-62,10],[-55,6],[-50,0],[-35,-5],[-35,-9],[-40,-22],[-44,-23],[-48,-28],[-52,-32],[-58,-38],[-65,-45],[-68,-54],[-74,-53],[-73,-40],[-71,-30],[-76,-15],[-81,-5],[-79,1],[-77,8]],"#1e5422"),a([[114,-22],[120,-15],[130,-12],[142,-11],[146,-18],[153,-28],[150,-37],[140,-38],[130,-32],[115,-34],[113,-26],[114,-22]],"#9c6634"),a([[-180,-84.5],[-175,-84],[-165,-82.5],[-155,-79],[-150,-77],[-145,-75.5],[-135,-74],[-125,-73.5],[-115,-74.5],[-105,-73],[-95,-72.5],[-85,-73],[-78,-74.5],[-74,-73.5],[-70,-71],[-68,-68],[-65,-66],[-64,-63.5],[-63,-64.5],[-60,-65.5],[-57,-63.5],[-56,-65],[-58,-69],[-60,-74],[-62,-78.5],[-55,-81.5],[-45,-78],[-35,-76],[-26,-75.5],[-20,-73],[-10,-71],[0,-70],[10,-69.5],[20,-69.5],[30,-70],[40,-69],[50,-67.5],[55,-66.5],[65,-67.5],[70,-69],[73,-73],[78,-69],[85,-66.5],[95,-66],[105,-65.5],[115,-66],[125,-65.5],[135,-66],[140,-66.8],[150,-68.5],[160,-70.5],[170,-71.5],[172,-73.5],[168,-77.5],[165,-78],[170,-82],[180,-84.5],[180,-90],[-180,-90]],"#e8f0fe"),a([[-50,60],[-40,65],[-22,70],[-18,76],[-25,82],[-40,83],[-58,78],[-52,68],[-50,60]],"#e8f4fc"),a([[-24,65.5],[-22,66.5],[-14.5,66.3],[-13.5,65],[-18,63.4],[-23,64],[-24,65.5]],"#3a5f40"),a([[130.8,33.9],[133,34.5],[135.2,34.7],[137,35],[139.7,35.6],[140.8,37],[141.6,38.8],[141.4,41.3],[140.4,40.5],[139,37.8],[136.8,36.8],[135.5,35.5],[133,35.5],[131,34.2],[130.8,33.9]],"#2a6925"),a([[140,41.5],[141.5,43],[145.5,44.2],[144.5,43],[142.5,42],[140.8,42],[140,41.5]],"#2f752a"),a([[130,33.6],[131.8,33.2],[131.5,31.4],[130.5,31],[130,32.2],[130,33.6]],"#2a6925"),a([[132.5,33.5],[134.5,34.2],[134.6,33.5],[133,33],[132.5,33.5]],"#2a6925"),a([[127.6,26.1],[128.3,26.8],[128.1,26.9],[127.8,26.2],[127.6,26.1]],"#2a6925"),a([[-5,50],[1,51],[0,53],[-2,57],[-5,58],[-5,54],[-5,50]],"#2a6925"),a([[-10,51],[-6,52],[-6,55],[-10,54],[-10,51]],"#2a6925"),a([[44,-13],[50,-15],[47,-25],[44,-25],[44,-13]],"#315e2b"),a([[173,-35],[178,-38],[175,-41],[173,-35]],"#2a6925"),a([[167,-45],[171,-42],[174,-41],[169,-46],[167,-45]],"#2a6925");let o="#061a36";a([[11,56],[13,55.5],[18,56],[22,58],[28,60],[24,65],[21.5,63.5],[18,60],[16,56],[11,56]],o),a([[26.5,40.5],[28,41.5],[29.5,46.5],[35,46.8],[37.5,45.5],[41.5,42],[38.5,41],[31,41.2],[28,40.8],[26.5,40.5]],o),a([[46.5,46.8],[51,47],[53.5,44.5],[54,39.5],[53,36.8],[49.5,37.2],[48.5,40.5],[46.5,44.5],[46.5,46.8]],o),a([[-92,46.8],[-88,48.8],[-84.5,46.5],[-88.5,46.5],[-92,46.8]],o),a([[-87.8,41.8],[-86,45.8],[-84.5,46],[-80.5,45],[-82.5,43],[-84.5,43.5],[-87,42.5],[-87.8,41.8]],o),a([[-83.5,41.5],[-79,42.8],[-76.5,44],[-79.5,43.5],[-83,42],[-83.5,41.5]],o);let l=n.getImageData(0,0,i,t),c=l.data;for(let u=0;u<t;u++){let d=u/t,p=90-d*180,g=Math.abs(p);for(let v=0;v<i;v++){let m=v/i,f=(u*i+v)*4,y=c[f],_=c[f+1],x=c[f+2];if(x>_&&x>y&&_<100){let E=Tt(m*25,d*25,4,.5,2);c[f]=Math.min(255,Math.floor(y+E*10)),c[f+1]=Math.min(255,Math.floor(_+E*20)),c[f+2]=Math.min(255,Math.floor(x+E*30))}else{let E=Tt(m*35,d*35,4,.5,2);if(y>210&&_>210&&x>230||p<-88){let I=Math.floor(235+E*20);c[f]=I,c[f+1]=Math.min(255,I+5),c[f+2]=255}else c[f]=Math.min(255,Math.floor(y*(.88+E*.25))),c[f+1]=Math.min(255,Math.floor(_*(.88+E*.25))),c[f+2]=Math.min(255,Math.floor(x*(.88+E*.25)))}}}n.putImageData(l,0,0);let h=new Gt(e);return h.wrapS=$t,h.wrapT=Be,h}function Nh(i=2048,t=1024){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d");n.fillStyle="#000000",n.fillRect(0,0,i,t);function s(d,p){let g=(d+180)/360*i,v=(90-p)/180*t;return{x:g,y:v}}let r=42;function a(){return r=(r*9301+49297)%233280,r/233280}[{lon:139.7,lat:35.7,count:75,spreadLon:.9,spreadLat:.7,baseAlpha:.38},{lon:135.5,lat:34.7,count:45,spreadLon:.7,spreadLat:.6,baseAlpha:.35},{lon:136.9,lat:35.2,count:35,spreadLon:.6,spreadLat:.5,baseAlpha:.3},{lon:130.4,lat:33.6,count:25,spreadLon:.5,spreadLat:.4,baseAlpha:.28},{lon:141.3,lat:43.1,count:20,spreadLon:.5,spreadLat:.4,baseAlpha:.25},{lon:140.9,lat:38.3,count:18,spreadLon:.4,spreadLat:.4,baseAlpha:.25},{lon:132.5,lat:34.4,count:15,spreadLon:.4,spreadLat:.4,baseAlpha:.25},{lon:127,lat:37.6,count:65,spreadLon:.8,spreadLat:.7,baseAlpha:.38},{lon:116.4,lat:39.9,count:70,spreadLon:1,spreadLat:.9,baseAlpha:.38},{lon:117.2,lat:39.1,count:40,spreadLon:.7,spreadLat:.6,baseAlpha:.3},{lon:121.5,lat:31.2,count:80,spreadLon:1.1,spreadLat:.9,baseAlpha:.4},{lon:113.3,lat:23.1,count:70,spreadLon:1,spreadLat:.8,baseAlpha:.38},{lon:114.1,lat:22.5,count:55,spreadLon:.7,spreadLat:.6,baseAlpha:.38},{lon:114.2,lat:22.3,count:40,spreadLon:.5,spreadLat:.4,baseAlpha:.38},{lon:121.5,lat:25,count:35,spreadLon:.6,spreadLat:.5,baseAlpha:.3},{lon:100.5,lat:13.7,count:50,spreadLon:.9,spreadLat:.7,baseAlpha:.35},{lon:103.8,lat:1.35,count:40,spreadLon:.4,spreadLat:.3,baseAlpha:.38},{lon:101.7,lat:3.1,count:35,spreadLon:.6,spreadLat:.5,baseAlpha:.3},{lon:106.8,lat:-6.2,count:65,spreadLon:1,spreadLat:.8,baseAlpha:.38},{lon:121,lat:14.6,count:45,spreadLon:.8,spreadLat:.6,baseAlpha:.32},{lon:77.2,lat:28.6,count:70,spreadLon:1.1,spreadLat:.9,baseAlpha:.38},{lon:72.8,lat:19.1,count:65,spreadLon:.9,spreadLat:.8,baseAlpha:.38},{lon:88.4,lat:22.6,count:45,spreadLon:.8,spreadLat:.7,baseAlpha:.3},{lon:77.6,lat:12.9,count:40,spreadLon:.8,spreadLat:.6,baseAlpha:.3},{lon:90.4,lat:23.8,count:40,spreadLon:.7,spreadLat:.6,baseAlpha:.3},{lon:67,lat:24.9,count:45,spreadLon:.9,spreadLat:.7,baseAlpha:.32},{lon:31.2,lat:30,count:60,spreadLon:.9,spreadLat:.8,baseAlpha:.38},{lon:55.3,lat:25.3,count:45,spreadLon:.6,spreadLat:.5,baseAlpha:.38},{lon:46.7,lat:24.7,count:35,spreadLon:.8,spreadLat:.6,baseAlpha:.3},{lon:51.4,lat:35.7,count:45,spreadLon:.9,spreadLat:.7,baseAlpha:.32},{lon:29,lat:41,count:60,spreadLon:1,spreadLat:.7,baseAlpha:.38},{lon:34.8,lat:32.1,count:35,spreadLon:.6,spreadLat:.5,baseAlpha:.32},{lon:-.1,lat:51.5,count:70,spreadLon:1.1,spreadLat:.9,baseAlpha:.38},{lon:2.35,lat:48.85,count:70,spreadLon:1,spreadLat:.9,baseAlpha:.38},{lon:4.35,lat:50.85,count:45,spreadLon:.8,spreadLat:.7,baseAlpha:.35},{lon:4.9,lat:52.4,count:45,spreadLon:.8,spreadLat:.7,baseAlpha:.35},{lon:6.9,lat:51.2,count:60,spreadLon:1,spreadLat:.8,baseAlpha:.38},{lon:8.7,lat:50.1,count:35,spreadLon:.7,spreadLat:.6,baseAlpha:.3},{lon:13.4,lat:52.5,count:40,spreadLon:.8,spreadLat:.6,baseAlpha:.3},{lon:9.2,lat:45.5,count:50,spreadLon:.9,spreadLat:.7,baseAlpha:.35},{lon:12.5,lat:41.9,count:35,spreadLon:.7,spreadLat:.6,baseAlpha:.3},{lon:-3.7,lat:40.4,count:45,spreadLon:.8,spreadLat:.7,baseAlpha:.32},{lon:37.6,lat:55.75,count:75,spreadLon:1.2,spreadLat:1,baseAlpha:.38},{lon:-74,lat:40.7,count:85,spreadLon:1.2,spreadLat:1,baseAlpha:.4},{lon:-71,lat:42.4,count:35,spreadLon:.7,spreadLat:.6,baseAlpha:.3},{lon:-77,lat:38.9,count:45,spreadLon:.8,spreadLat:.7,baseAlpha:.32},{lon:-87.6,lat:41.9,count:70,spreadLon:1.1,spreadLat:.9,baseAlpha:.38},{lon:-79.4,lat:43.7,count:40,spreadLon:.8,spreadLat:.6,baseAlpha:.3},{lon:-80.2,lat:25.8,count:45,spreadLon:.9,spreadLat:.6,baseAlpha:.3},{lon:-95.4,lat:29.8,count:50,spreadLon:1,spreadLat:.8,baseAlpha:.32},{lon:-96.8,lat:32.8,count:50,spreadLon:1,spreadLat:.8,baseAlpha:.32},{lon:-118.2,lat:34,count:85,spreadLon:1.3,spreadLat:1,baseAlpha:.4},{lon:-122.4,lat:37.8,count:55,spreadLon:.9,spreadLat:.8,baseAlpha:.35},{lon:-99.1,lat:19.4,count:75,spreadLon:1.1,spreadLat:.9,baseAlpha:.38},{lon:-46.6,lat:-23.5,count:80,spreadLon:1.2,spreadLat:.9,baseAlpha:.4},{lon:-43.2,lat:-22.9,count:45,spreadLon:.9,spreadLat:.6,baseAlpha:.3},{lon:-58.4,lat:-34.6,count:55,spreadLon:1,spreadLat:.8,baseAlpha:.32},{lon:28,lat:-26.2,count:45,spreadLon:.9,spreadLat:.7,baseAlpha:.3},{lon:151.2,lat:-33.9,count:40,spreadLon:.7,spreadLat:.6,baseAlpha:.3},{lon:145,lat:-37.8,count:35,spreadLon:.7,spreadLat:.5,baseAlpha:.28}].forEach(d=>{for(let p=0;p<d.count;p++){let g=a(),v=a(),m=Math.sqrt(-2*Math.log(Math.max(1e-4,g))),f=2*Math.PI*v,y=m*Math.cos(f)*(d.spreadLon*.4),_=m*Math.sin(f)*(d.spreadLat*.4),x=s(d.lon+y,d.lat+_),E=Math.sqrt(y*y+_*_)/Math.max(d.spreadLon,d.spreadLat),w=Math.max(.03,(1-E*.8)*d.baseAlpha*(.4+a()*.6));E<.25?n.fillStyle=`rgba(255, 230, 165, ${w})`:n.fillStyle=`rgba(235, 155, 60, ${w*.85})`,n.fillRect(Math.floor(x.x),Math.floor(x.y),1,1)}}),[[[140,36],[139.7,35.7],[138.8,35.1],[137.7,34.7],[136.9,35.2],[135.5,34.7],[134,34.5],[132.5,34.4],[130.4,33.6]],[[-71,42.4],[-74,40.7],[-75.2,40],[-77,38.9]],[[32.9,24.1],[32,27.2],[31.2,30],[29.9,31.2]],[[-.1,51.5],[4.35,50.85],[6.9,51.2],[9.2,45.5]]].forEach(d=>{for(let p=0;p<d.length-1;p++){let g=d[p],v=d[p+1],m=14;for(let f=0;f<m;f++){let y=f/m,_=g[0]+(v[0]-g[0])*y+(a()-.5)*.18,x=g[1]+(v[1]-g[1])*y+(a()-.5)*.15,C=s(_,x),E=.12+a()*.15;n.fillStyle=`rgba(230, 150, 55, ${E})`,n.fillRect(Math.floor(C.x),Math.floor(C.y),1,1)}}});let c=n.getImageData(0,0,i,t),h=c.data;for(let d=0;d<t;d++){let g=90-d/t*180,v=Math.abs(g);for(let m=0;m<i;m++){let f=(d*i+m)*4,y=h[f],_=h[f+1],x=h[f+2];v>70&&(y=0,_=0,x=0),h[f]=y,h[f+1]=_,h[f+2]=x,h[f+3]=y>0||_>0||x>0?255:0}}n.putImageData(c,0,0);let u=new Gt(e);return u.wrapS=$t,u.wrapT=Be,u}function Oh(i=2048,t=1024){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t;for(let c=0;c<i;c++){let h=c/i,u=Tt(h*8+l*1.5,l*8,5,.52,2),d=Tt(h*24,l*24,3,.5,2),p=Math.max(0,u*.75+d*.25-.44)/.56,g=(o*i+c)*4;r[g]=255,r[g+1]=255,r[g+2]=255,r[g+3]=Math.floor(Math.min(1,p*1.35)*200)}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Fh(i,t){let e=Xt.degToRad(i),n=Xt.degToRad(t);return{x:Math.cos(e)*Math.sin(n),y:Math.sin(e),z:Math.cos(e)*Math.cos(n)}}var Sg=[{name:"Oceanus Procellarum",lat:18.4,lon:-57.4,radius:.65,dark:.88,tintR:.98,tintB:.94},{name:"Mare Imbrium",lat:32.8,lon:-15.6,radius:.38,dark:.9,tintR:.96,tintB:1.02},{name:"Mare Serenitatis",lat:28,lon:17.5,radius:.23,dark:.88,tintR:.95,tintB:1.04},{name:"Mare Tranquillitatis",lat:8.5,lon:31.4,radius:.26,dark:.91,tintR:.92,tintB:1.08},{name:"Mare Crisium",lat:17,lon:59.1,radius:.16,dark:.92,tintR:.97,tintB:1},{name:"Mare Fecunditatis",lat:-7.8,lon:51.3,radius:.26,dark:.84,tintR:.98,tintB:.98},{name:"Mare Nectaris",lat:-15.2,lon:35.5,radius:.14,dark:.82,tintR:.98,tintB:.98},{name:"Mare Nubium",lat:-21.3,lon:-16.6,radius:.24,dark:.85,tintR:.97,tintB:.96},{name:"Mare Humorum",lat:-24.4,lon:-38.6,radius:.15,dark:.86,tintR:.96,tintB:.96},{name:"Mare Vaporum",lat:13.3,lon:3.6,radius:.12,dark:.8,tintR:.98,tintB:.98},{name:"Mare Frigoris",lat:56,lon:1.4,radius:.32,dark:.82,tintR:.97,tintB:1},{name:"Mare Cognitum",lat:-10,lon:-23.1,radius:.13,dark:.82,tintR:.97,tintB:.98},{name:"Mare Moscoviense",lat:27.3,lon:147.9,radius:.15,dark:.84,tintR:.98,tintB:.98},{name:"South Pole-Aitken",lat:-53,lon:169,radius:.6,dark:.52,tintR:.98,tintB:.98},{name:"Mare Orientale",lat:-19.4,lon:-92.8,radius:.28,dark:.85,tintR:.98,tintB:1}].map(i=>{let t=Fh(i.lat,i.lon);return{...i,vx:t.x,vy:t.y,vz:t.z}});function Eg(i,t,e){let n=0,s=1,r=0;Math.abs(t)>.92&&(n=1,s=0,r=0);let a=n*i+s*t+r*e,o=n-i*a,l=s-t*a,c=r-e*a,h=Math.sqrt(o*o+l*l+c*c)||1;o/=h,l/=h,c/=h;let u=t*c-e*l,d=e*o-i*c,p=i*l-t*o;return{t1x:o,t1y:l,t1z:c,t2x:u,t2y:d,t2z:p}}function Tg(i,t,e,n=1){let s=[];function r(a){let o=Math.sin(a*9301.17+49297.83)*233280.51;return o-Math.floor(o)}for(let a=0;a<i;a++){let o=r(n+a*2.137),l=r(n+a*3.719),c=r(n+a*5.143),h=r(n+a*7.491),u=o*Math.PI*2,d=t*(.35+Math.pow(l,1.8)*.95),p=.005+c*.023,g=e*(.35+h*.65);s.push({angle:u,length:d,width:p,strength:g})}return s}var wg=[{name:"Tycho",lat:-43.3,lon:-11.2,radius:.038,rimHeight:.85,hasRays:!0,rayCount:36,rayLength:.38,rayStrength:.35,hasCentralPeak:!0,albedo:1.35,seed:101},{name:"Copernicus",lat:9.6,lon:-20.1,radius:.042,rimHeight:.8,hasRays:!0,rayCount:22,rayLength:.2,rayStrength:.28,hasCentralPeak:!0,albedo:1.25,seed:202},{name:"Kepler",lat:8.1,lon:-38,radius:.024,rimHeight:.65,hasRays:!0,rayCount:14,rayLength:.14,rayStrength:.25,hasCentralPeak:!1,albedo:1.2,seed:303},{name:"Aristarchus",lat:23.7,lon:-47.4,radius:.026,rimHeight:.75,hasRays:!0,rayCount:12,rayLength:.12,rayStrength:.3,hasCentralPeak:!0,albedo:1.45,seed:404},{name:"Plato",lat:51.6,lon:-9.3,radius:.044,rimHeight:.7,hasRays:!1,isLavaFilled:!0,hasCentralPeak:!1,albedo:.65},{name:"Clavius",lat:-58.4,lon:-14.4,radius:.082,rimHeight:.6,hasRays:!1,hasCentralPeak:!1,albedo:1.05},{name:"Langrenus",lat:-8.9,lon:61.1,radius:.048,rimHeight:.75,hasRays:!0,rayCount:10,rayLength:.12,rayStrength:.2,hasCentralPeak:!0,albedo:1.2,seed:505},{name:"Theophilus",lat:-11.4,lon:26.4,radius:.044,rimHeight:.75,hasRays:!1,hasCentralPeak:!0,albedo:1.15},{name:"Grimaldi",lat:-5.2,lon:-68.6,radius:.06,rimHeight:.55,hasRays:!1,isLavaFilled:!0,albedo:.6},{name:"Gassendi",lat:-17.5,lon:-39.9,radius:.046,rimHeight:.7,hasRays:!1,hasCentralPeak:!0,albedo:1.1},{name:"Jackson",lat:22.4,lon:-163.3,radius:.035,rimHeight:.8,hasRays:!0,rayCount:20,rayLength:.24,rayStrength:.32,hasCentralPeak:!0,albedo:1.3,seed:606},{name:"Tsiolkovsky",lat:-20.4,lon:129.1,radius:.068,rimHeight:.75,hasRays:!1,isLavaFilled:!0,hasCentralPeak:!0,albedo:.7}].map(i=>{let t=Fh(i.lat,i.lon),e=Eg(t.x,t.y,t.z),n=i.hasRays?Tg(i.rayCount,i.rayLength,i.rayStrength,i.seed||1):null;return{...i,vx:t.x,vy:t.y,vz:t.z,...e,rays:n}});function Ag(i,t,e){let n=i*73856093^t*19349663^e*83492791|0;return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),((n^n>>>16)>>>0)/4294967296}function Ns(i,t,e,n,s=1){let r=i*n,a=t*n,o=e*n,l=Math.floor(r),c=Math.floor(a),h=Math.floor(o),u=10,d=0;for(let g=-1;g<=1;g++){let v=l+g;for(let m=-1;m<=1;m++){let f=c+m;for(let y=-1;y<=1;y++){let _=h+y,x=Ag(v,f,_),C=x*1.3%1,E=x*2.7%1,w=x*4.1%1,I=v+C-r,S=f+E-a,M=_+w-o,R=I*I+S*S+M*M;R<u*u&&(u=Math.sqrt(R),d=x)}}}let p=.35+d*.3;if(u<p*2){let g=u/p;if(g<1){let v=-Math.cos(g*Math.PI*.5)*.55*s,m=d>.75&&g<.25?Math.cos(g/.25*Math.PI*.5)*.35*s:0;return{height:v+m,albedo:.15*(1-g)}}else if(g<2){let v=g-1,m=Math.exp(-v*4)*.45*s,f=Math.exp(-v*3)*.25;return{height:m,albedo:f}}}return{height:0,albedo:0}}function Rg(i,t,e){let n=yi(i*3.5,t*3.5,e*3.5,6,.52,2.1),s=yi(i*12+3.1,t*12+3.1,e*12+3.1,4,.5,2),r=yi(i*32+7.7,t*32+7.7,e*32+7.7,3,.5,2),a=yi(i*78+1.3,t*78+1.3,e*78+1.3,2,.5,2),o=nn(.35,-.45,e),l=0,c=1,h=1,u=(yi(i*6+1.1,t*6+1.1,e*6+1.1,4)-.5)*.35+(yi(i*16,t*16,e*16,3)-.5)*.15;for(let R of Sg){let z=R.radius*1.45,F=i-R.vx;if(Math.abs(F)>z)continue;let O=t-R.vy;if(Math.abs(O)>z)continue;let Y=e-R.vz;if(Math.abs(Y)>z)continue;let X=Math.sqrt(F*F+O*O+Y*Y)+u*R.radius;if(X<R.radius){let B=X/R.radius,tt=Math.pow(1-Math.max(0,B),.55)*R.dark;tt>l&&(l=tt,c=R.tintR,h=R.tintB)}}let d=l>.05?yi(i*24,t*24,e*24,3)*.15:0,p=(.22+o*.78)*(1-l*.88),g=0,v=0;if(p>.02){let R=Ns(i,t,e,6,.35),z=Ns(i,t,e,14,.28),F=Ns(i,t,e,30,.2),O=Ns(i,t,e,65,.14),Y=Ns(i,t,e,130,.08),k=R.height+z.height+F.height+O.height+Y.height,X=R.albedo+z.albedo+F.albedo+O.albedo+Y.albedo;g=k*p,v=X*p}let m=0,f=0,y=0;for(let R of wg){let z=Math.max(R.radius*2.2,R.hasRays?R.rayLength:0),F=i-R.vx;if(Math.abs(F)>z)continue;let O=t-R.vy;if(Math.abs(O)>z)continue;let Y=e-R.vz;if(Math.abs(Y)>z)continue;let k=Math.sqrt(F*F+O*O+Y*Y);if(k<R.radius*2.2){let X=k/R.radius;if(X<1){let B=-Math.cos(X*Math.PI*.5)*.45;R.hasCentralPeak&&X<.25&&(B+=Math.cos(X/.25*Math.PI*.5)*.3),f+=B*R.rimHeight,R.isLavaFilled?y-=.3:y+=(R.albedo-1)*.5}else if(X<2.2){let B=X-1,$=Math.exp(-B*4)*R.rimHeight*.5;f+=$,y+=Math.exp(-B*3)*(R.albedo-1)*.6}}if(R.hasRays&&k<R.rayLength&&R.rays){let X=i*R.vx+t*R.vy+e*R.vz,B=i-R.vx*X,$=t-R.vy*X,tt=e-R.vz*X,rt=B*R.t1x+$*R.t1y+tt*R.t1z,Mt=B*R.t2x+$*R.t2y+tt*R.t2z,bt=Math.atan2(Mt,rt),W=0;for(let j of R.rays){if(k>j.length)continue;let ot=Math.abs(bt-j.angle);if(ot>Math.PI&&(ot=Math.PI*2-ot),ot<j.width*2.2){let nt=ot/j.width,vt=Math.exp(-nt*nt*2),At=(1-k/j.length)*Math.exp(-k*2.5/j.length);W+=vt*At*j.strength}}m+=W}}let _=168+o*26+n*20+s*10+r*5+a*3,x=l*(108-d*30),C=m*45+y*50+v*30,E=_-x+C;E=Math.max(25,Math.min(255,E));let w=E,I=E,S=E;l>.1&&(w*=c,S*=h);let M=145+o*16+(n-.5)*22+(s-.5)*10+(r-.5)*5;return M-=l*45,M+=f*65+g*45,M=Math.max(0,Math.min(255,Math.floor(M))),{r:Math.max(0,Math.min(255,Math.floor(w))),g:Math.max(0,Math.min(255,Math.floor(I))),b:Math.max(0,Math.min(255,Math.floor(S))),elevation:M}}var jr=null;function Ll(i=1024,t=512){if(jr)return jr;let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data,a=document.createElement("canvas");a.width=i,a.height=t;let o=a.getContext("2d"),l=o.createImageData(i,t),c=l.data,h=new Float32Array(i*t);for(let _=0;_<t;_++){let C=(.5-_/t)*Math.PI,E=Math.cos(C),w=Math.sin(C);for(let I=0;I<i;I++){let M=(I/i-.5)*Math.PI*2,R=E*Math.sin(M),z=E*Math.cos(M),F=Rg(R,w,z),O=(_*i+I)*4;r[O]=F.r,r[O+1]=F.g,r[O+2]=F.b,r[O+3]=255,c[O]=F.elevation,c[O+1]=F.elevation,c[O+2]=F.elevation,c[O+3]=255,h[_*i+I]=F.elevation/255}}n.putImageData(s,0,0),o.putImageData(l,0,0);let u=new Gt(e);u.wrapS=$t,u.wrapT=Be;let d=new Gt(a);d.wrapS=$t,d.wrapT=Be;let p=document.createElement("canvas");p.width=i,p.height=t;let g=p.getContext("2d"),v=g.createImageData(i,t),m=v.data,f=1.5;for(let _=0;_<t;_++){let x=(_-1+t)%t,C=(_+1)%t;for(let E=0;E<i;E++){let w=(E-1+i)%i,I=(E+1)%i,S=h[x*i+w],M=h[x*i+E],R=h[x*i+I],z=h[_*i+w],F=h[_*i+I],O=h[C*i+w],Y=h[C*i+E],k=h[C*i+I],X=R+2*F+k-(S+2*z+O),B=O+2*Y+k-(S+2*M+R),$=-X*f,tt=-B*f,rt=1,Mt=Math.sqrt($*$+tt*tt+rt*rt)||1;$/=Mt,tt/=Mt,rt/=Mt;let bt=(_*i+E)*4;m[bt]=Math.floor(($*.5+.5)*255),m[bt+1]=Math.floor((tt*.5+.5)*255),m[bt+2]=Math.floor((rt*.5+.5)*255),m[bt+3]=255}}g.putImageData(v,0,0);let y=new Gt(p);return y.wrapS=$t,y.wrapT=Be,jr={color:u,bump:d,normal:y},jr}function Cg(i=2048,t=1024){return Ll(i,t).color}function Pg(i=2048,t=1024){return Ll(i,t).bump}function Ig(i=2048,t=1024){return Ll(i,t).normal}function Bh(i=1024,t=512){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;function a(l,c){let h=0,u=Math.hypot((l-69)/25,(c-8)/18);u<1&&(h=Math.max(h,(1-u)*.7));let d=Math.hypot((l- -30)/35,(c-50)/20);d<1&&(h=Math.max(h,(1-d)*.6));let p=(l- -70)/35,g=(c- -12)/6;return Math.abs(p)<1&&Math.abs(g)<1&&(h=Math.max(h,(1-Math.abs(g))*(1-Math.abs(p)*.5)*.65)),h}for(let l=0;l<t;l++){let c=l/t,h=90-c*180,u=Math.abs(h);for(let d=0;d<i;d++){let p=d/i,g=p*360-180,v=Tt(p*14,c*14,5,.5,2),m=Tt(p*32,c*32,4,.5,2),f=a(g,h),y=(l*i+d)*4;if(u>82){let _=nn(82,88,u),x=Math.floor(190*(1-_)+245*_),C=Math.floor(100*(1-_)+245*_),E=Math.floor(65*(1-_)+250*_);r[y]=x,r[y+1]=C,r[y+2]=E}else{let _=v*.7+m*.3,x=180+_*40-f*55,C=95+_*30-f*40,E=55+_*20-f*25;r[y]=Math.max(30,Math.min(255,Math.floor(x))),r[y+1]=Math.max(15,Math.min(255,Math.floor(C))),r[y+2]=Math.max(10,Math.min(255,Math.floor(E)))}r[y+3]=255}}n.putImageData(s,0,0);let o=new Gt(e);return o.wrapS=$t,o}function kh(i=1024,t=512){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data,a=.62,o=.62,l=.08,c=.04;for(let u=0;u<t;u++){let d=u/t,p=Math.sin(d*Math.PI*14),g=Tt(d*20,.5,3)*.25,v=p+g;for(let m=0;m<i;m++){let f=m/i,y=Tt(f*12+v*.35,d*12,4,.5,2),_=(u*i+m)*4,x=(f-a)/l,C=(d-o)/c,E=Math.hypot(x,C);if(E<1){let w=Math.atan2(C,x),I=Tt(f*20+Math.sin(w)*.5,d*20,3)*.2,S=nn(1,0,E),M=(v+y*1.1+1)*.5,R=190+M*50,z=145+M*40,F=100+M*30,O=215+I*30,Y=90+I*20,k=55+I*15;r[_]=Math.floor(R*(1-S)+O*S),r[_+1]=Math.floor(z*(1-S)+Y*S),r[_+2]=Math.floor(F*(1-S)+k*S)}else{let w=(v+y*1.1+1)*.5;r[_]=Math.floor(190+w*50),r[_+1]=Math.floor(145+w*40),r[_+2]=Math.floor(100+w*30)}r[_+3]=255}}n.putImageData(s,0,0);let h=new Gt(e);return h.wrapS=$t,h}function zh(i=2048,t=1024){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data,a=[{ny:0,r:142,g:138,b:116},{ny:.06,r:152,g:146,b:124},{ny:.12,r:168,g:158,b:132},{ny:.18,r:188,g:174,b:142},{ny:.24,r:202,g:186,b:150},{ny:.28,r:194,g:178,b:144},{ny:.33,r:218,g:200,b:162},{ny:.38,r:206,g:188,b:150},{ny:.43,r:236,g:220,b:182},{ny:.48,r:248,g:236,b:198},{ny:.52,r:244,g:230,b:192},{ny:.57,r:212,g:194,b:156},{ny:.63,r:226,g:208,b:168},{ny:.68,r:208,g:190,b:152},{ny:.74,r:216,g:198,b:160},{ny:.81,r:186,g:172,b:140},{ny:.89,r:164,g:154,b:128},{ny:1,r:138,g:132,b:112}];function o(h){let u=Math.max(0,Math.min(1,h)),d=0;for(;d<a.length-1&&a[d+1].ny<u;)d++;if(d>=a.length-1){let f=a[a.length-1];return{r:f.r,g:f.g,b:f.b}}let p=a[d],g=a[d+1],v=(u-p.ny)/(g.ny-p.ny),m=(1-Math.cos(v*Math.PI))*.5;return{r:p.r+(g.r-p.r)*m,g:p.g+(g.g-p.g)*m,b:p.b+(g.b-p.b)*m}}let l=[{nx:.28,ny:.35,rx:.045,ry:.018,strength:.09,type:"white_oval"},{nx:.72,ny:.36,rx:.03,ry:.014,strength:.06,type:"white_oval"},{nx:.45,ny:.65,rx:.038,ry:.016,strength:.07,type:"white_oval"},{nx:.88,ny:.62,rx:.025,ry:.012,strength:.05,type:"white_oval"},{nx:.15,ny:.47,rx:.055,ry:.02,strength:.05,type:"plume"}];for(let h=0;h<t;h++){let u=h/t,d=90-u*180,p=0;p+=Math.sin(u*53.7+Math.cos(u*21.3)*2.4)*.016,p+=Math.sin(u*117.4+Math.sin(u*43.1)*1.8)*.012,p+=Math.sin(u*231.2+.9)*.008,p+=Math.cos(u*463.8+1.4)*.005;let g=Math.exp(-Math.pow((u-.49)/.06,2))*.035;for(let v=0;v<i;v++){let m=v/i,f=Math.sin(m*Math.PI*8+u*24)*.008,y=Math.cos(m*Math.PI*14-u*32)*.005,_=(Tt(m*16+u*4,u*18,4,.5,2)-.5)*.022,x=f+y+_,C=0;for(let Y of l){let k=Math.abs(m-Y.nx);k>.5&&(k=1-k);let X=k/Y.rx,B=(u-Y.ny)/Y.ry,$=Math.hypot(X,B);if($<1){let tt=nn(1,0,$),rt=Math.atan2(B,X),Mt=(Tt(m*40+Math.sin(rt)*.8,u*40,3)-.5)*.03;C+=(Y.strength+Mt)*tt}}let E=0;if(u>.035&&u<.09){let Y=m*Math.PI*2*6,k=Math.cos(Y)*.008,X=Math.abs(u-(.062+k));X<.018&&(E=(1-X/.018)*.03)}let w=(ss(m*800,u*800)-.5)*.008,I=u+x*.4,S=o(I),M=1+p+g+E+w+x+C,R=Math.min(255,Math.max(0,Math.round(S.r*M))),z=Math.min(255,Math.max(0,Math.round(S.g*M))),F=Math.min(255,Math.max(0,Math.round(S.b*(M*.96)))),O=(h*i+v)*4;r[O]=R,r[O+1]=z,r[O+2]=F,r[O+3]=255}}n.putImageData(s,0,0);let c=new Gt(e);return c.wrapS=$t,c.wrapT=Be,c.minFilter=Un,c.magFilter=Ve,c.generateMipmaps=!0,c}function Hh(i=4096){let t=document.createElement("canvas");t.width=i,t.height=1;let e=t.getContext("2d"),n=e.createImageData(i,1),s=n.data;for(let a=0;a<i;a++){let o=a/i,l=0,c=224,h=208,u=172,d=Math.sin(o*800)*.04+Math.sin(o*2200+1.2)*.03+Math.cos(o*5400+.5)*.02+(ss(o*1200,.5)-.5)*.04;if(o<.04)l=Xt.smoothstep(o,.005,.04)*.08,c=195,h=185,u=165;else if(o<.315){let g=Xt.smoothstep(o,.04,.08),v=1-Xt.smoothstep(o,.3,.315),m=(.24+(o-.04)*.55+d*.8)*g;o>.11&&o<.122&&(m*=.12),o>.198&&o<.208&&(m*=.1),o>.232&&o<.24&&(m*=.15),l=Math.max(.02,m),c=185+Math.floor(o*90),h=170+Math.floor(o*85),u=145+Math.floor(o*70)}else if(o<.675){let g=(o-.315)/.36000000000000004,v=Xt.smoothstep(o,.315,.33),m=1-Xt.smoothstep(o,.665,.675),f=.9+Math.sin(g*Math.PI)*.08;f+=d,l=Math.min(.99,Math.max(.7,f*v*m)),c=238+Math.floor(d*25),h=222+Math.floor(d*22),u=190+Math.floor(d*18)}else if(o<.728){let g=(o-.675)/.052999999999999936,v=.015+Math.sin(g*Math.PI*4)*.01;l=Math.max(.005,v),c=160,h=150,u=135}else if(o<.975){let g=Xt.smoothstep(o,.728,.742),v=1-Xt.smoothstep(o,.965,.975),m=(.76+d*.9)*g*v;o>.878&&o<.894&&(m=.012),o>.957&&o<.965&&(m=.015),l=Math.max(.01,Math.min(.88,m)),c=222+Math.floor(d*20),h=206+Math.floor(d*18),u=178+Math.floor(d*15)}else{if(o>.986&&o<.995){let g=(o-.986)/.009000000000000008;l=Math.sin(g*Math.PI)*.28}else l=0;c=210,h=195,u=170}let p=a*4;s[p]=Math.min(255,Math.max(0,c)),s[p+1]=Math.min(255,Math.max(0,h)),s[p+2]=Math.min(255,Math.max(0,u)),s[p+3]=Math.floor(Math.max(0,Math.min(1,l))*255)}e.putImageData(n,0,0);let r=new Gt(t);return r.minFilter=Ve,r.magFilter=Ve,r.generateMipmaps=!1,r}function Vh(i=1024,t=512){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data,a=[{x:.25,y:.4,rx:.06,ry:.025},{x:.6,y:.35,rx:.08,ry:.03},{x:.85,y:.55,rx:.05,ry:.02},{x:.4,y:.65,rx:.07,ry:.028}];for(let l=0;l<t;l++){let c=l/t,h=Math.sin(c*Math.PI*8)*.06,u=c<.25||c>.75?.08:0;for(let d=0;d<i;d++){let p=d/i,g=Tt(p*8+c*2,c*8,4,.5,2)*.08,v=0;for(let y of a){let _=(p-y.x)/y.rx,x=(c-y.y)/y.ry,C=Math.hypot(_,x);C<1&&(v=Math.max(v,(1-C)*.45))}let m=h+g+u+v,f=(l*i+d)*4;r[f]=Math.min(255,Math.floor(168+m*35+v*70)),r[f+1]=Math.min(255,Math.floor(218+m*25+v*40)),r[f+2]=Math.min(255,Math.floor(228+m*18+v*30)),r[f+3]=255}}n.putImageData(s,0,0);let o=new Gt(e);return o.wrapS=$t,o}function Gh(i=1024){let t=document.createElement("canvas");t.width=i,t.height=1;let e=t.getContext("2d"),n=e.createImageData(i,1),s=n.data;for(let r=0;r<i;r++){let a=r/i,o=0;a>.88&&a<.96?o=(1-Math.abs(a-.92)/.04)*.75:a>.65&&a<.75?o=(1-Math.abs(a-.7)/.05)*.4:a>.42&&a<.52?o=(1-Math.abs(a-.47)/.05)*.35:a>.15&&a<.3&&(o=.15);let l=r*4;s[l]=160,s[l+1]=205,s[l+2]=225,s[l+3]=Math.floor(o*255)}return e.putImageData(n,0,0),new Gt(t)}function Wh(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t;for(let c=0;c<i;c++){let h=c/i,u=Tt(h*8+l*3,l*10,4,.5,2),d=Math.pow(Tt(h*16,l*16,3),3.5),p=(o*i+c)*4;r[p]=Math.floor(35+u*25+d*160),r[p+1]=Math.floor(80+u*35+d*160),r[p+2]=Math.floor(195+u*45+d*50),r[p+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Xh(i=2048,t=1024){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data,a=.5,o=.52,l=.22,c=.6;for(let u=0;u<t;u++){let d=u/t,p=90-d*180,g=Math.abs(p);for(let v=0;v<i;v++){let m=v/i,f=Tt(m*5,d*5,4,.5,2),y=Tt(m*18+1.2,d*18+2.3,4,.5,2),_=(ss(m*80,d*80)-.5)*.08,x=Math.abs(m-a);x>.5&&(x=1-x);let C=d-o,E=Math.hypot((x+.04)/.12,C/.18),w=Math.hypot((x-.06)/.1,(C-.03)/.14),S=Math.min(E,w*1.15)+(y-.5)*.45,M=1-nn(.7,1.25,S),R=0;M>.3&&(R=(ss(m*140,d*140)-.5)*.04*M);let z=Math.abs(m-l);z>.5&&(z=1-z);let F=d-c,Y=Math.hypot(z/.28,F/.12)+(f-.5)*.4,k=1-nn(.6,1.3,Y),X=nn(65,88,g)*.35,B=f*.65+y*.35+_,$=168+B*45,tt=118+B*32,rt=82+B*22;if(k>0){let bt=78+y*20,W=38+y*12,j=26+y*8;$=$*(1-k*.85)+bt*(k*.85),tt=tt*(1-k*.85)+W*(k*.85),rt=rt*(1-k*.85)+j*(k*.85)}if(M>0){let bt=246+R*80+_*15,W=232+R*75+_*15,j=216+R*70+_*15;$=$*(1-M)+bt*M,tt=tt*(1-M)+W*M,rt=rt*(1-M)+j*M}X>0&&($=$*(1-X)+215*X,tt=tt*(1-X)+195*X,rt=rt*(1-X)+175*X);let Mt=(u*i+v)*4;r[Mt]=Math.min(255,Math.max(0,Math.round($))),r[Mt+1]=Math.min(255,Math.max(0,Math.round(tt))),r[Mt+2]=Math.min(255,Math.max(0,Math.round(rt))),r[Mt+3]=255}}n.putImageData(s,0,0);let h=new Gt(e);return h.wrapS=$t,h}function Lg(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t;for(let c=0;c<i;c++){let h=c/i,u=Tt(h*8,l*8,4,.5,2),d=Math.pow(Tt(h*24+1.5,l*24+1.5,3),2),p=nn(.35,0,l)*(.8+u*.4),g=150+u*35+d*15,v=g+p*18,m=g-p*30,f=g-p*40,y=(o*i+c)*4;r[y]=Math.min(255,Math.max(0,Math.floor(v))),r[y+1]=Math.min(255,Math.max(0,Math.floor(m))),r[y+2]=Math.min(255,Math.max(0,Math.floor(f))),r[y+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Dg(i=1024,t=512){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t,c=90-l*180;for(let h=0;h<i;h++){let u=h/i,d=u*360-180,p=Tt(u*12,l*12,5,.5,2),g=Tt(u*32+1.7,l*32+1.7,4,.5,2.1),v=Math.pow(Tt(u*50,l*50,3),2),m=Math.hypot(d/85,c/55),f=nn(1.25,.65,m+p*.45),_=Math.exp(-Math.pow(c/4.5,2))*(Math.sin(d*.2+p*4)*15+10),x=205+p*35+g*15+v*20,C=38+p*18+g*8,E=32+p*14+g*6,w=28+p*10+g*5,I=x*(1-f)+C*f+_,S=(x-5)*(1-f)+E*f+_,M=(x-10)*(1-f)+w*f+_,R=(o*i+h)*4;r[R]=Math.min(255,Math.max(15,Math.floor(I))),r[R+1]=Math.min(255,Math.max(15,Math.floor(S))),r[R+2]=Math.min(255,Math.max(15,Math.floor(M))),r[R+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Ug(i=1024,t=512){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t,c=90-l*180;for(let h=0;h<i;h++){let u=h/i,d=u*360-180,p=Tt(u*10,l*10,5,.5,2),g=Tt(u*25+2.1,l*25+2.1,4,.5,2),v=0;if(c>55){let S=Tt(u*20+5,l*20,4);S>.58&&(v=(S-.58)*2.5)}let m=0;if(Math.abs(c)<25){let S=Tt(u*14+1.2,l*6+1.2,4);m=Math.pow(Math.cos(c/25*(Math.PI/2)),2)*S*.35}let f=Math.cos(c/90*(Math.PI/2.3)),y=215+f*30+p*10,_=135+f*25+p*10,x=25+f*15+p*5,C=y*(1-v*.7-m*.4),E=_*(1-v*.65-m*.4),w=x*(1-v*.5-m*.3),I=(o*i+h)*4;r[I]=Math.min(255,Math.max(20,Math.floor(C))),r[I+1]=Math.min(255,Math.max(15,Math.floor(E))),r[I+2]=Math.min(255,Math.max(5,Math.floor(w))),r[I+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Ng(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t,c=90-l*180;for(let h=0;h<i;h++){let u=h/i,d=u*360-180,p=Tt(u*14,l*14,5,.5,2),g=Tt(u*30+1.2,l*30+1.2,3,.5,2),v=0;if(c<-58){let x=Math.sin((d*.15+(c+75)*.4)*8);Math.abs(x)<.25&&(v=(1-Math.abs(x)/.25)*nn(-58,-78,c))}let m=245+p*10,f=248+p*7,y=255;v>.05&&(m-=v*65,f-=v*40,y-=v*15);let _=(o*i+h)*4;r[_]=Math.min(255,Math.max(120,Math.floor(m))),r[_+1]=Math.min(255,Math.max(140,Math.floor(f))),r[_+2]=Math.min(255,Math.max(160,Math.floor(y))),r[_+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Og(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t,c=90-l*180;for(let h=0;h<i;h++){let u=h/i,d=u*360-180,p=Tt(u*16,l*16,5,.5,2),g=Math.pow(Tt(u*40+2,l*40+2,3),2),v=Math.hypot((d-0)/22,(c- -2)/22),m=0;v<1?v<.25?m=(1-v/.25)*45:m=-Math.sin(v*Math.PI)*65:v<1.3&&(m=Math.sin((v-1)/.3*Math.PI)*35);let f=160+p*30+g*20+m,y=Math.min(255,Math.max(30,Math.floor(f))),_=(o*i+h)*4;r[_]=y,r[_+1]=y,r[_+2]=Math.min(255,y+4),r[_+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Fg(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t,c=90-l*180;for(let h=0;h<i;h++){let u=h/i,d=u*360-180,p=Tt(u*15,l*15,5,.5,2),g=Math.pow(Tt(u*35+1.5,l*35+1.5,3),2),v=Math.sin((c+20)*.04)*45,m=Math.abs(d-v),f=0;m<6&&(f=Math.cos(m/6*(Math.PI/2))*45);let y=Math.hypot((d- -130)/28,(c-30)/28),_=0;y<1?_=-Math.sin(y*Math.PI)*35:y<1.25&&(_=(1-(y-1)/.25)*25);let x=215+p*25+g*15-f+_,C=Math.min(255,Math.max(50,Math.floor(x))),E=(o*i+h)*4;r[E]=C,r[E+1]=C,r[E+2]=Math.min(255,C+6),r[E+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Bg(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t,c=90-l*180;for(let h=0;h<i;h++){let u=h/i,d=u*360-180,p=Tt(u*14,l*14,5,.5,2),g=Math.pow(Tt(u*32+2,l*32+2,3),2),v=0;if(d>10||d<-140){let _=Math.abs(Math.sin(d*.35+c*.2+p*3.5))*Math.abs(Math.cos(d*.25-c*.3+p*2.5));_<.12&&(v=(1-_/.12)*55)}let m=185+p*30+g*20+v,f=Math.min(255,Math.max(60,Math.floor(m))),y=(o*i+h)*4;r[y]=f,r[y+1]=f,r[y+2]=Math.min(255,f+5),r[y+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function kg(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t;for(let c=0;c<i;c++){let h=c/i,u=Tt(h*18,l*18,5,.5,2.1),d=Tt(h*40+3,l*40+3,4,.5,2),p=Math.pow(Tt(h*60+1.2,l*60+1.2,4),2.2),g=195+u*35+d*15+p*25,v=Math.min(255,Math.max(70,Math.floor(g))),m=(o*i+c)*4;r[m]=v,r[m+1]=v,r[m+2]=Math.min(255,v+4),r[m+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function zg(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t;for(let c=0;c<i;c++){let h=c/i,u=Tt(h*12,l*12,5,.52,2),d=Tt(h*28+2.5,l*28+2.5,4,.5,2),p=Math.pow(Tt(h*35+4.1,l*35+4.1,3),3),v=p>.45?(p-.45)*4:0,m=235+u*20,f=175+u*35+d*15,y=40+u*25;v>0&&(m=m*(1-v*.7)+60*v,f=f*(1-v*.8)+20*v,y=y*(1-v*.8)+15*v);let _=(o*i+c)*4;r[_]=Math.min(255,Math.max(30,Math.floor(m))),r[_+1]=Math.min(255,Math.max(20,Math.floor(f))),r[_+2]=Math.min(255,Math.max(10,Math.floor(y))),r[_+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Hg(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t,c=90-l*180;for(let h=0;h<i;h++){let u=h/i,d=u*360-180,p=Tt(u*16,l*16,5,.5,2),g=Math.abs(Math.sin(d*.18+c*.15+p*2.2)),v=Math.abs(Math.cos(d*.12-c*.22+p*2.8)),m=Math.min(g,v),f=0;m<.14&&(f=1-m/.14);let y=Math.pow(Tt(u*30+3,l*30+3,3),3)*.35,_=230+p*20,x=225+p*20,C=220+p*20;if(f>0||y>.05){let w=Math.max(f,y);_=_*(1-w*.4)+160*w,x=x*(1-w*.6)+95*w,C=C*(1-w*.7)+65*w}let E=(o*i+h)*4;r[E]=Math.min(255,Math.max(60,Math.floor(_))),r[E+1]=Math.min(255,Math.max(50,Math.floor(x))),r[E+2]=Math.min(255,Math.max(40,Math.floor(C))),r[E+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Vg(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t;for(let c=0;c<i;c++){let h=c/i,u=Tt(h*10,l*10,5,.5,2),p=Math.abs(Math.sin(h*40+l*20+u*4))<.25,g=120+u*40,v=195+u*30,m=p?v:g,f=(o*i+c)*4;r[f]=Math.min(255,Math.max(40,Math.floor(m))),r[f+1]=Math.min(255,Math.max(40,Math.floor(m-4))),r[f+2]=Math.min(255,Math.max(40,Math.floor(m-8))),r[f+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Gg(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t,c=90-l*180;for(let h=0;h<i;h++){let u=h/i,d=u*360-180,p=Tt(u*14,l*14,5,.5,2),g=Math.pow(Tt(u*50+2,l*50+2,4),3),v=Math.hypot((d-50)/45,(c-15)/45),m=0;v<1&&(m=Math.pow(Math.sin(v*22),2)*(1-v)*45);let f=85+p*30+g*95+m,y=Math.min(255,Math.max(30,Math.floor(f))),_=(o*i+h)*4;r[_]=y,r[_+1]=y,r[_+2]=Math.min(255,y+3),r[_+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Wg(i=512,t=256){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let l=o/t,c=90-l*180;for(let h=0;h<i;h++){let u=h/i,d=Tt(u*16,l*16,5,.5,2),p=Math.sin(u*60+d*5)*Math.cos(l*60+d*5)*15,g=nn(0,-50,c),v=210+d*25+p+g*25,m=215+d*20+p+g*10,f=230+d*20+p,y=(o*i+h)*4;r[y]=Math.min(255,Math.max(50,Math.floor(v))),r[y+1]=Math.min(255,Math.max(50,Math.floor(m))),r[y+2]=Math.min(255,Math.max(50,Math.floor(f))),r[y+3]=255}}n.putImageData(s,0,0);let a=new Gt(e);return a.wrapS=$t,a}function Xg(i,t=512,e=256){let n=document.createElement("canvas");n.width=t,n.height=e;let s=n.getContext("2d"),r=s.createImageData(t,e),a=r.data,o=new Q(i.color||13421772),l=o.r*255,c=o.g*255,h=o.b*255;for(let d=0;d<e;d++){let p=d/e;for(let g=0;g<t;g++){let v=g/t,m=Tt(v*14,p*14,5,.5,2),f=Tt(v*32+1.5,p*32+1.5,3,.5,2),y=Math.pow(Tt(v*48+3.2,p*48+3.2,3),2.5),_=m*.4+f*.15+y*.25-.25,x=l+_*60,C=c+_*60,E=h+_*60,w=(d*t+g)*4;a[w]=Math.min(255,Math.max(20,Math.floor(x))),a[w+1]=Math.min(255,Math.max(20,Math.floor(C))),a[w+2]=Math.min(255,Math.max(20,Math.floor(E))),a[w+3]=255}}s.putImageData(r,0,0);let u=new Gt(n);return u.wrapS=$t,u}var Rl=new Map,Cl=new Map,Pl=new Map;function Yh(i){if(!i||!i.id)return null;if(Rl.has(i.id))return Rl.get(i.id);let t=null;switch(i.id){case"moon":t=Cg(2048,1024);break;case"iapetus":t=Dg(1024,512);break;case"titan":t=Ug(1024,512);break;case"enceladus":t=Ng(512,256);break;case"mimas":t=Og(512,256);break;case"tethys":t=Fg(512,256);break;case"dione":t=Bg(512,256);break;case"rhea":t=kg(512,256);break;case"io":t=zg(512,256);break;case"europa":t=Hg(512,256);break;case"ganymede":t=Vg(512,256);break;case"callisto":t=Gg(512,256);break;case"triton":t=Wg(512,256);break;case"charon":t=Lg(512,256);break;default:t=Xg(i,512,256);break}return t&&Rl.set(i.id,t),t}function qh(i){if(!i||!i.id)return null;if(Cl.has(i.id))return Cl.get(i.id);let t=null;return i.id==="moon"&&(t=Pg(2048,1024)),t&&Cl.set(i.id,t),t}function Zh(i){if(!i||!i.id)return null;if(Pl.has(i.id))return Pl.get(i.id);let t=null;return i.id==="moon"&&(t=Ig(2048,1024)),t&&Pl.set(i.id,t),t}function Qr(){let i=document.createElement("canvas");i.width=64,i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255, 255, 255, 1)"),e.addColorStop(.2,"rgba(220, 240, 255, 0.8)"),e.addColorStop(.5,"rgba(150, 200, 255, 0.2)"),e.addColorStop(1,"rgba(0, 0, 50, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Gt(i)}function $h(){let i=document.createElement("canvas");i.width=1024,i.height=1024;let t=i.getContext("2d"),e=t.createRadialGradient(512,512,0,512,512,512);return e.addColorStop(0,"rgba(255, 205, 75, 0.75)"),e.addColorStop(.18,"rgba(255, 170, 35, 0.65)"),e.addColorStop(.35,"rgba(255, 125, 15, 0.45)"),e.addColorStop(.55,"rgba(240, 85, 8, 0.25)"),e.addColorStop(.75,"rgba(190, 45, 2, 0.08)"),e.addColorStop(.9,"rgba(120, 20, 0, 0.02)"),e.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=e,t.fillRect(0,0,1024,1024),new Gt(i)}var Il=new Map;function rs(i=8947848,t=1){let e=`${i}_${t}`;if(Il.has(e))return Il.get(e);let n=document.createElement("canvas");n.width=4,n.height=2;let s=n.getContext("2d"),r=new Q(i),a=Math.round(r.r*255),o=Math.round(r.g*255),l=Math.round(r.b*255);s.fillStyle=`rgba(${a}, ${o}, ${l}, ${t})`,s.fillRect(0,0,4,2);let c=new Gt(n);return c.wrapS=$t,c.wrapT=Be,Il.set(e,c),c}var ta=class{constructor(t){this.scene=t,this.group=new de,this.group.name="starfield",this.particleTexture=Qr(),this.initStars(),this.initNebulaClouds(),this.scene.add(this.group)}initStars(){let e=new Ft,n=new Float32Array(9e3*3),s=new Float32Array(9e3*3),r=new Float32Array(9e3),a=15e8,o=[new Q("#ffffff"),new Q("#d4e5ff"),new Q("#ffd2a1"),new Q("#b5d0ff"),new Q("#ffe9d6")];for(let g=0;g<9e3;g++){let v=Math.random()*Math.PI*2,m=Math.acos(Math.random()*2-1),f=a+(Math.random()-.5)*2e8;n[g*3]=f*Math.sin(m)*Math.cos(v),n[g*3+1]=f*Math.sin(m)*Math.sin(v),n[g*3+2]=f*Math.cos(m);let y=o[Math.floor(Math.random()*o.length)];s[g*3]=y.r,s[g*3+1]=y.g,s[g*3+2]=y.b,r[g]=Math.random()*4+2}e.setAttribute("position",new wt(n,3)),e.setAttribute("color",new wt(s,3)),e.setAttribute("size",new wt(r,1));let l=new Ki({size:4e5,sizeAttenuation:!0,vertexColors:!0,map:this.particleTexture,transparent:!0,opacity:.95,depthWrite:!1,blending:ae});this.stars1=new De(e,l),this.group.add(this.stars1);let c=2500,h=new Ft,u=new Float32Array(c*3),d=new Float32Array(c*3);for(let g=0;g<c;g++){let v=Math.random()*Math.PI*2,m=Math.acos(Math.random()*2-1),f=a*.9+(Math.random()-.5)*15e7;u[g*3]=f*Math.sin(m)*Math.cos(v),u[g*3+1]=f*Math.sin(m)*Math.sin(v),u[g*3+2]=f*Math.cos(m);let y=o[Math.floor(Math.random()*o.length)];d[g*3]=y.r,d[g*3+1]=y.g,d[g*3+2]=y.b}h.setAttribute("position",new wt(u,3)),h.setAttribute("color",new wt(d,3));let p=new Ki({size:7e5,sizeAttenuation:!0,vertexColors:!0,map:this.particleTexture,transparent:!0,opacity:1,depthWrite:!1,blending:ae});this.stars2=new De(h,p),this.group.add(this.stars2)}initNebulaClouds(){let e=[1715032,4004440,998220,2953789];for(let n=0;n<40;n++){let s=document.createElement("canvas");s.width=128,s.height=128;let r=s.getContext("2d"),a=r.createRadialGradient(64,64,0,64,64,64),o=e[Math.floor(Math.random()*e.length)],l=new Q(o);a.addColorStop(0,`rgba(${Math.floor(l.r*255)}, ${Math.floor(l.g*255)}, ${Math.floor(l.b*255)}, 0.15)`),a.addColorStop(.5,`rgba(${Math.floor(l.r*255)}, ${Math.floor(l.g*255)}, ${Math.floor(l.b*255)}, 0.05)`),a.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=a,r.fillRect(0,0,128,128);let c=new Gt(s),h=new ei({map:c,transparent:!0,opacity:.7,depthWrite:!1,blending:ae}),u=new gi(h),d=Math.random()*Math.PI*2,p=Math.acos(Math.random()*2-1),g=14e8;u.position.set(g*Math.sin(p)*Math.cos(d),g*Math.sin(p)*Math.sin(d),g*Math.cos(p));let v=5e8;u.scale.set(v,v,1),this.group.add(u)}}update(t,e){e&&this.group.position.copy(e.position),this.stars1&&(this.stars1.rotation.y+=t*3e-5),this.stars2&&(this.stars2.rotation.y+=t*5e-5)}};var as=[{id:"sun",name:"\u592A\u967D",enName:"The Sun",type:"star",radius:109.29838329932507,realRadiusKm:"696,340 km",color:"#ffaa00",emissiveColor:"#ff6600",distance:0,orbitSpeed:0,rotationSpeed:.002,tilt:7.25,mass:"1.989 \xD7 10\xB3\u2070 kg (\u5730\u7403\u306E\u7D0433.3\u4E07\u500D)",gravity:"274.0 m/s\xB2 (27.9 G)",density:"1.41 g/cm\xB3",escapeVelocity:"617.7 km/s",description:"\u592A\u967D\u7CFB\u306E\u4E2D\u5FC3\u306B\u4F4D\u7F6E\u3059\u308B\u6052\u661F\u3002\u592A\u967D\u7CFB\u5168\u4F53\u306E\u8CEA\u91CF\u306E\u7D0499.86%\u3092\u5360\u3081\u3001\u6838\u878D\u5408\u53CD\u5FDC\u306B\u3088\u308A\u81A8\u5927\u306A\u5149\u3068\u71B1\u30A8\u30CD\u30EB\u30AE\u30FC\u3092\u653E\u3061\u7D9A\u3051\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"1,392,680 km (\u5730\u7403\u306E109.3\u500D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"696,340 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"\u7D0425.05\u65E5 (\u8D64\u9053) \u301C 35\u65E5 (\u6975\u57DF)"},{label:"\u8CEA\u91CF",value:"1.989 \xD7 10\xB3\u2070 kg (\u5730\u7403\u306E33.3\u4E07\u500D)"},{label:"\u8868\u9762\u91CD\u529B",value:"274.0 m/s\xB2 (27.9 G)"},{label:"\u4E2D\u5FC3\u6E29\u5EA6",value:"\u7D041,500\u4E07 \u2103"},{label:"\u8868\u9762\u6E29\u5EA6",value:"\u7D045,500 \u2103"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"1.41 g/cm\xB3"},{label:"\u8131\u51FA\u901F\u5EA6",value:"617.7 km/s"}]},{id:"mercury",name:"\u6C34\u661F",enName:"Mercury",type:"planet",radius:.3829383142363836,realRadiusKm:"2,440 km",color:"#a8a5a0",distance:9089.47523486,orbitSpeed:4.15,rotationSpeed:.005,tilt:.034,orbitInclination:7.005,eccentricity:.2056,orbitColor:"#a8a5a0",mass:"3.301 \xD7 10\xB2\xB3 kg (\u5730\u7403\u306E0.055\u500D)",gravity:"3.7 m/s\xB2 (0.38 G)",density:"5.43 g/cm\xB3",escapeVelocity:"4.25 km/s",externalUrl:"https://www.google.com/maps/space/mercury/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u592A\u967D\u306B\u6700\u3082\u8FD1\u3044\u60D1\u661F\u3002\u5927\u6C17\u304C\u307B\u3068\u3093\u3069\u5B58\u5728\u3057\u306A\u3044\u305F\u3081\u663C\u591C\u306E\u6E29\u5EA6\u5DEE\u304C\u6975\u7AEF\u3067\u3001\u8ECC\u9053\u306E\u96E2\u5FC3\u7387\u304C\u7D040.206\u3001\u8ECC\u9053\u50BE\u659C\u89D2\u304C\u7D047\u5EA6\u3068\u60D1\u661F\u306E\u4E2D\u3067\u6700\u3082\u50BE\u3044\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"4,879 km (\u5730\u7403\u306E0.38\u500D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"2,440 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"58.65 \u65E5 (\u81EA\u8EE2\u516C\u8EE2\u6BD4 3:2)"},{label:"\u516C\u8EE2\u5468\u671F",value:"87.97 \u65E5"},{label:"\u592A\u967D\u304B\u3089\u306E\u5E73\u5747\u8DDD\u96E2",value:"0.387 AU (\u7D045,790\u4E07 km)"},{label:"\u8CEA\u91CF",value:"3.301 \xD7 10\xB2\xB3 kg (\u5730\u7403\u306E0.055\u500D)"},{label:"\u8868\u9762\u91CD\u529B",value:"3.70 m/s\xB2 (0.38 G)"},{label:"\u8ECC\u9053\u50BE\u659C\u89D2",value:"7.00\xB0 (\u9EC4\u9053\u9762\u57FA\u6E96)"},{label:"\u8ECC\u9053\u96E2\u5FC3\u7387",value:"0.2056 (\u9855\u8457\u306A\u6955\u5186)"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"5.43 g/cm\xB3"}]},{id:"venus",name:"\u91D1\u661F",enName:"Venus",type:"planet",radius:.9498979752001256,realRadiusKm:"6,052 km",color:"#e3bb76",distance:16984.60932524,orbitSpeed:1.62,rotationSpeed:-.002,tilt:177.36,orbitInclination:3.395,eccentricity:.0068,orbitColor:"#e3bb76",mass:"4.867 \xD7 10\xB2\u2074 kg (\u5730\u7403\u306E0.815\u500D)",gravity:"8.87 m/s\xB2 (0.90 G)",density:"5.24 g/cm\xB3",escapeVelocity:"10.36 km/s",externalUrl:"https://www.google.com/maps/space/venus/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u539A\u3044\u4E8C\u9178\u5316\u70AD\u7D20\u306E\u5927\u6C17\u3068\u786B\u9178\u306E\u96F2\u306B\u8986\u308F\u308C\u3001\u731B\u70C8\u306A\u6E29\u5BA4\u52B9\u679C\u306B\u3088\u308A\u592A\u967D\u7CFB\u3067\u6700\u3082\u9AD8\u6E29\u306A\u60D1\u661F\u3067\u3059\u3002\u81EA\u8EE2\u304C\u516C\u8EE2\u3068\u9006\u5411\u304D\uFF08\u9006\u884C\u81EA\u8EE2\uFF09\u3067\u3001\u8ECC\u9053\u50BE\u659C\u89D2\u306F\u7D043.4\u5EA6\u3067\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"12,104 km (\u5730\u7403\u306E0.95\u500D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"6,052 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"243.02 \u65E5 (\u9006\u884C\u81EA\u8EE2)"},{label:"\u516C\u8EE2\u5468\u671F",value:"224.70 \u65E5"},{label:"\u592A\u967D\u304B\u3089\u306E\u5E73\u5747\u8DDD\u96E2",value:"0.723 AU (\u7D041\u5104820\u4E07 km)"},{label:"\u8CEA\u91CF",value:"4.867 \xD7 10\xB2\u2074 kg (\u5730\u7403\u306E0.815\u500D)"},{label:"\u8868\u9762\u91CD\u529B",value:"8.87 m/s\xB2 (0.90 G)"},{label:"\u8ECC\u9053\u50BE\u659C\u89D2",value:"3.39\xB0 (\u9EC4\u9053\u9762\u57FA\u6E96)"},{label:"\u8ECC\u9053\u96E2\u5FC3\u7387",value:"0.0068 (\u307B\u307C\u771F\u5186)"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"5.24 g/cm\xB3"}]},{id:"earth",name:"\u5730\u7403",enName:"Earth",type:"planet",radius:1,realRadiusKm:"6,371 km",color:"#2277ff",distance:23481.07,orbitSpeed:1,rotationSpeed:.02,tilt:23.44,orbitInclination:0,eccentricity:.0167,hasAtmosphere:!0,hasClouds:!0,orbitColor:"#388cff",mass:"5.972 \xD7 10\xB2\u2074 kg (1.00 M\u2295)",gravity:"9.807 m/s\xB2 (1.00 G)",density:"5.515 g/cm\xB3",escapeVelocity:"11.186 km/s",externalUrl:"https://www.google.com/maps/space/earth/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u6DB2\u4F53\u306E\u6C34\u304C\u8C4A\u5BCC\u306B\u5B58\u5728\u3057\u3001\u751F\u547D\u304C\u606F\u3065\u304F\u60D1\u661F\u3002\u9069\u5EA6\u306A\u5927\u6C17\u3068\u78C1\u5834\u306B\u3088\u3063\u3066\u6709\u5BB3\u306A\u5B87\u5B99\u7DDA\u304B\u3089\u5B88\u3089\u308C\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"12,742 km (\u57FA\u6E96 1.00 D\u2295)"},{label:"\u8D64\u9053\u534A\u5F84",value:"6,378 km (\u5E73\u5747 6,371 km)"},{label:"\u81EA\u8EE2\u5468\u671F",value:"23\u6642\u959356\u52064\u79D2 (0.997\u65E5)"},{label:"\u516C\u8EE2\u5468\u671F",value:"365.256 \u65E5 (1.000\u5E74)"},{label:"\u81EA\u8EE2\u50BE\u659C\u89D2",value:"23.44\xB0 (\u56DB\u5B63\u306E\u8D77\u56E0)"},{label:"\u592A\u967D\u304B\u3089\u306E\u5E73\u5747\u8DDD\u96E2",value:"1.00 AU (\u7D041\u51044,960\u4E07 km)"},{label:"\u8CEA\u91CF",value:"5.972 \xD7 10\xB2\u2074 kg (\u57FA\u6E96 1.00 M\u2295)"},{label:"\u8868\u9762\u91CD\u529B",value:"9.807 m/s\xB2 (\u57FA\u6E96 1.00 G)"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"5.515 g/cm\xB3 (\u592A\u967D\u7CFB\u6700\u9AD8)"},{label:"\u8131\u51FA\u901F\u5EA6",value:"11.186 km/s"}],satellites:[{id:"moon",name:"\u6708",enName:"Moon",parentBodyId:"earth",parentName:"\u5730\u7403",category:"natural_satellite",radius:.27270444200282534,realRadiusKm:"1,737 km",distance:60.335897033432744,orbitPeriodDays:27.32166,orbitSpeed:13.37,rotationSpeed:.01,color:"#d1d5db",tilt:5.145,orbitColor:"#d1d5db",mass:"7.342 \xD7 10\xB2\xB2 kg (\u5730\u7403\u306E0.0123\u500D)",gravity:"1.62 m/s\xB2 (0.165 G)",density:"3.34 g/cm\xB3",escapeVelocity:"2.38 km/s",externalUrl:"https://www.google.com/maps/space/moon/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u5730\u7403\u552F\u4E00\u306E\u5929\u7136\u885B\u661F\u3002\u8ECC\u9053\u9762\uFF08\u767D\u9053\uFF09\u306F\u9EC4\u9053\u9762\u306B\u5BFE\u3057\u3066\u7D045.14\u5EA6\u50BE\u3044\u3066\u304A\u308A\u3001\u6607\u4EA4\u70B9\u304C\u7D0418.6\u5E74\u5468\u671F\u3067\u6642\u8A08\u56DE\u308A\u306B\u9000\u884C\uFF08\u6B73\u5DEE\uFF09\u3059\u308B\u305F\u3081\u3001\u65E5\u98DF\u30FB\u6708\u98DF\u306E\u767A\u751F\u6761\u4EF6\u304C\u5468\u671F\u7684\u306B\u5909\u5316\u3057\u307E\u3059\u3002\u5E38\u306B\u540C\u3058\u9762\u3092\u5730\u7403\u306B\u5411\u3051\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"3,475 km (\u5730\u7403\u306E0.27\u500D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"1,737 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"27.32 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"27.32 \u65E5"},{label:"\u5730\u7403\u304B\u3089\u306E\u5E73\u5747\u8DDD\u96E2",value:"384,400 km (\u7D0460.3 \u5730\u7403\u534A\u5F84)"},{label:"\u8CEA\u91CF",value:"7.342 \xD7 10\xB2\xB2 kg (\u5730\u7403\u306E0.0123\u500D)"},{label:"\u8868\u9762\u91CD\u529B",value:"1.62 m/s\xB2 (\u7D041/6 G)"},{label:"\u767D\u9053\u50BE\u659C\u89D2",value:"5.145\xB0 (\u9EC4\u9053\u9762\u57FA\u6E96)"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"3.34 g/cm\xB3"}]}]},{id:"mars",name:"\u706B\u661F",enName:"Mars",type:"planet",radius:.5320200910375137,realRadiusKm:"3,390 km",color:"#c4512d",distance:35777.61325653,orbitSpeed:.53,rotationSpeed:.018,tilt:25.19,orbitInclination:1.85,eccentricity:.0934,orbitColor:"#c4512d",mass:"6.417 \xD7 10\xB2\xB3 kg (\u5730\u7403\u306E0.107\u500D)",gravity:"3.72 m/s\xB2 (0.38 G)",density:"3.93 g/cm\xB3",escapeVelocity:"5.03 km/s",externalUrl:"https://www.google.com/maps/space/mars/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u9178\u5316\u9244\uFF08\u8D64\u3055\u3073\uFF09\u306B\u8986\u308F\u308C\u305F\u300C\u8D64\u3044\u60D1\u661F\u300D\u3002\u592A\u967D\u7CFB\u6700\u5927\u306E\u706B\u5C71\u30AA\u30EA\u30F3\u30DD\u30B9\u5C71\u3084\u5DE8\u5927\u5CE1\u8C37\u304C\u5B58\u5728\u3057\u30012\u3064\u306E\u5FAE\u5C0F\u885B\u661F\u30D5\u30A9\u30DC\u30B9\u3068\u30C0\u30A4\u30E2\u30B9\u3092\u5F93\u3048\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"6,779 km (\u5730\u7403\u306E0.53\u500D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"3,390 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"24\u6642\u959337\u520623\u79D2 (1.026\u65E5)"},{label:"\u516C\u8EE2\u5468\u671F",value:"686.98 \u65E5 (1.88\u5E74)"},{label:"\u592A\u967D\u304B\u3089\u306E\u5E73\u5747\u8DDD\u96E2",value:"1.524 AU (\u7D042\u51042,790\u4E07 km)"},{label:"\u8CEA\u91CF",value:"6.417 \xD7 10\xB2\xB3 kg (\u5730\u7403\u306E0.107\u500D)"},{label:"\u8868\u9762\u91CD\u529B",value:"3.72 m/s\xB2 (0.38 G)"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"3.93 g/cm\xB3"},{label:"\u8131\u51FA\u901F\u5EA6",value:"5.03 km/s"}],satellites:[{id:"phobos",name:"\u30D5\u30A9\u30DC\u30B9",enName:"Phobos",parentBodyId:"mars",parentName:"\u706B\u661F",radius:.0017673834562862973,realRadiusKm:"11.3 km",distance:1.4716684978810235,orbitPeriodDays:.3189,color:"#8c827a",tilt:1.093,initialLongitude:45,orbitColor:"#8c827a",mass:"1.066 \xD7 10\xB9\u2076 kg",gravity:"0.0057 m/s\xB2 (0.0006 G)",density:"1.87 g/cm\xB3",description:"\u706B\u661F\u306E\u5185\u5074\u306E\u885B\u661F\u3002\u706B\u661F\u306E\u81EA\u8EE2\uFF08\u7D0424.6\u6642\u9593\uFF09\u3088\u308A\u3082\u306F\u308B\u304B\u306B\u9AD8\u901F\u306A\u7D047.7\u6642\u9593\u3067\u516C\u8EE2\u3059\u308B\u305F\u3081\u3001\u897F\u304B\u3089\u6607\u3063\u3066\u6771\u306B\u6C88\u307F\u307E\u3059\u3002\u6F6E\u6C50\u529B\u306B\u3088\u308A\u5F90\u3005\u306B\u706B\u661F\u306B\u8FD1\u3065\u3044\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u5E73\u5747\u76F4\u5F84",value:"\u7D0422.5 km (27\xD722\xD718 km)"},{label:"\u5E73\u5747\u534A\u5F84",value:"\u7D0411.3 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"7\u6642\u959339\u5206 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"7\u6642\u959339\u5206 (0.319 \u65E5)"},{label:"\u706B\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"\u7D049,376 km"},{label:"\u8CEA\u91CF",value:"1.066 \xD7 10\xB9\u2076 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.0057 m/s\xB2"}]},{id:"deimos",name:"\u30C0\u30A4\u30E2\u30B9",enName:"Deimos",parentBodyId:"mars",parentName:"\u706B\u661F",radius:.0009731596295714959,realRadiusKm:"6.2 km",distance:3.6827813530058076,orbitPeriodDays:1.2624,color:"#a3988e",tilt:.93,initialLongitude:160,orbitColor:"#a3988e",mass:"1.476 \xD7 10\xB9\u2075 kg",gravity:"0.003 m/s\xB2 (0.0003 G)",density:"1.47 g/cm\xB3",description:"\u706B\u661F\u306E\u5916\u5074\u306E\u885B\u661F\u3002\u30D5\u30A9\u30DC\u30B9\u3088\u308A\u3082\u5C0F\u3055\u304F\u6ED1\u3089\u304B\u306A\u8868\u9762\u3092\u6301\u3061\u3001\u6355\u7372\u3055\u308C\u305F\u5C0F\u60D1\u661F\u304C\u8D77\u6E90\u3068\u8003\u3048\u3089\u308C\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u5E73\u5747\u76F4\u5F84",value:"\u7D0412.4 km (15\xD712\xD711 km)"},{label:"\u5E73\u5747\u534A\u5F84",value:"\u7D046.2 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"30\u6642\u959318\u5206 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"30\u6642\u959318\u5206 (1.26 \u65E5)"},{label:"\u706B\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"\u7D0423,460 km"},{label:"\u8CEA\u91CF",value:"1.476 \xD7 10\xB9\u2075 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.003 m/s\xB2"}]}]},{id:"jupiter",name:"\u6728\u661F",enName:"Jupiter",type:"planet",radius:10.973316590802073,realRadiusKm:"69,911 km",color:"#d4a373",distance:122201.75772569,orbitSpeed:.084,rotationSpeed:.04,tilt:3.13,orbitInclination:1.304,eccentricity:.0484,orbitColor:"#d4a373",mass:"1.898 \xD7 10\xB2\u2077 kg (\u5730\u7403\u306E317.8\u500D)",gravity:"24.79 m/s\xB2 (2.53 G)",density:"1.33 g/cm\xB3",escapeVelocity:"59.5 km/s",description:"\u592A\u967D\u7CFB\u6700\u5927\u306E\u5DE8\u5927\u30AC\u30B9\u60D1\u661F\u3002\u5F37\u5927\u306A\u91CD\u529B\u3068\u78C1\u5834\u3092\u6301\u3061\u3001\u30AC\u30EA\u30EC\u30AA\u30FB\u30AC\u30EA\u30EC\u30A4\u304C\u767A\u898B\u3057\u305F4\u5927\u885B\u661F\uFF08\u30A4\u30AA\u3001\u30A8\u30A6\u30ED\u30D1\u3001\u30AC\u30CB\u30E1\u30C7\u3001\u30AB\u30EA\u30B9\u30C8\uFF09\u3092\u5F93\u3048\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"139,822 km (\u5730\u7403\u306E10.97\u500D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"69,911 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"9\u6642\u959355\u520630\u79D2 (0.414\u65E5)"},{label:"\u516C\u8EE2\u5468\u671F",value:"11.86 \u5E74"},{label:"\u592A\u967D\u304B\u3089\u306E\u5E73\u5747\u8DDD\u96E2",value:"5.203 AU (\u7D047\u51047,850\u4E07 km)"},{label:"\u8CEA\u91CF",value:"1.898 \xD7 10\xB2\u2077 kg (\u5730\u7403\u306E317.8\u500D)"},{label:"\u8868\u9762\u91CD\u529B",value:"24.79 m/s\xB2 (2.53 G)"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"1.33 g/cm\xB3"},{label:"\u8131\u51FA\u901F\u5EA6",value:"59.5 km/s"},{label:"\u885B\u661F\u6570",value:"95\u500B (\u547D\u540D\u6E08)"}],satellites:[{id:"io",name:"\u30A4\u30AA",enName:"Io",parentBodyId:"jupiter",parentName:"\u6728\u661F",radius:.28592057761732853,realRadiusKm:"1,822 km",distance:66.19055093391933,orbitPeriodDays:1.769,color:"#f59e0b",tilt:.05,initialLongitude:0,orbitColor:"#f59e0b",mass:"8.93 \xD7 10\xB2\xB2 kg",gravity:"1.796 m/s\xB2 (0.183 G)",density:"3.53 g/cm\xB3",externalUrl:"https://www.google.com/maps/space/io/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u6728\u661F\u306E\u6F6E\u6C50\u529B\u306B\u3088\u308B\u6FC0\u3057\u3044\u5185\u90E8\u6469\u64E6\u71B1\u3067\u3001\u6570\u767E\u3082\u306E\u6D3B\u706B\u5C71\u304C\u5674\u7159\u3092\u5439\u304D\u4E0A\u3052\u308B\u592A\u967D\u7CFB\u3067\u6700\u3082\u706B\u5C71\u6D3B\u52D5\u304C\u6D3B\u767A\u306A\u5929\u4F53\u3067\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"3,643 km"},{label:"\u8D64\u9053\u534A\u5F84",value:"1,822 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"1.77 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"1.77 \u65E5 (42.5 \u6642\u9593)"},{label:"\u6728\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"421,700 km"},{label:"\u8CEA\u91CF",value:"8.93 \xD7 10\xB2\xB2 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"1.80 m/s\xB2 (0.183 G)"}]},{id:"europa",name:"\u30A8\u30A6\u30ED\u30D1",enName:"Europa",parentBodyId:"jupiter",parentName:"\u6728\u661F",radius:.24498508868309526,realRadiusKm:"1,561 km",distance:105.30528959347042,orbitPeriodDays:3.551,color:"#cbd5e1",tilt:.47,initialLongitude:90,orbitColor:"#cbd5e1",mass:"4.80 \xD7 10\xB2\xB2 kg",gravity:"1.315 m/s\xB2 (0.134 G)",density:"3.01 g/cm\xB3",externalUrl:"https://www.google.com/maps/space/europa/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u539A\u3044\u6C37\u306E\u5730\u6BBB\u306E\u4E0B\u306B\u3001\u5730\u7403\u306E\u6D77\u6C34\u306E2\u500D\u4EE5\u4E0A\u306B\u3082\u53CA\u3076\u5E83\u5927\u306A\u6DB2\u4F53\u306E\u5185\u90E8\u6D77\u6D0B\uFF08\u5730\u4E0B\u6D77\uFF09\u304C\u5E83\u304C\u3063\u3066\u304A\u308A\u3001\u751F\u547D\u63A2\u67FB\u306E\u6700\u91CD\u8981\u5019\u88DC\u5730\u3067\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"3,122 km"},{label:"\u8D64\u9053\u534A\u5F84",value:"1,561 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"3.55 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"3.55 \u65E5 (85.2 \u6642\u9593)"},{label:"\u6728\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"670,900 km"},{label:"\u8CEA\u91CF",value:"4.80 \xD7 10\xB2\xB2 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"1.32 m/s\xB2 (0.134 G)"}]},{id:"ganymede",name:"\u30AC\u30CB\u30E1\u30C7",enName:"Ganymede",parentBodyId:"jupiter",parentName:"\u6728\u661F",radius:.41345157746036726,realRadiusKm:"2,634 km",distance:168.01130120860148,orbitPeriodDays:7.155,color:"#94a3b8",tilt:.2,initialLongitude:180,orbitColor:"#94a3b8",mass:"1.48 \xD7 10\xB2\xB3 kg (\u592A\u967D\u7CFB\u885B\u661F\u4E2D\u6700\u5927)",gravity:"1.428 m/s\xB2 (0.146 G)",density:"1.94 g/cm\xB3",externalUrl:"https://www.google.com/maps/space/ganymede/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u592A\u967D\u7CFB\u6700\u5927\u306E\u885B\u661F\uFF08\u60D1\u661F\u3067\u3042\u308B\u6C34\u661F\u3088\u308A\u3082\u5DE8\u5927\uFF09\u3002\u72EC\u81EA\u306E\u56FA\u6709\u78C1\u5834\u3092\u6301\u3061\u3001\u5730\u4E0B\u306B\u306F\u5869\u6C34\u306E\u6D77\u6D0B\u304C\u5B58\u5728\u3059\u308B\u3068\u63A8\u5B9A\u3055\u308C\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"5,268 km (\u6C34\u661F\u3088\u308A\u5927)"},{label:"\u8D64\u9053\u534A\u5F84",value:"2,634 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"7.15 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"7.15 \u65E5 (171.7 \u6642\u9593)"},{label:"\u6728\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"1,070,400 km"},{label:"\u8CEA\u91CF",value:"1.48 \xD7 10\xB2\xB3 kg (\u6C34\u661F\u306E2\u500D\u4EE5\u4E0A)"},{label:"\u8868\u9762\u91CD\u529B",value:"1.43 m/s\xB2 (0.146 G)"}]},{id:"callisto",name:"\u30AB\u30EA\u30B9\u30C8",enName:"Callisto",parentBodyId:"jupiter",parentName:"\u6728\u661F",radius:.37832365405744783,realRadiusKm:"2,410 km",distance:295.51090880552505,orbitPeriodDays:16.689,color:"#64748b",tilt:.28,initialLongitude:270,orbitColor:"#64748b",mass:"1.08 \xD7 10\xB2\xB3 kg",gravity:"1.235 m/s\xB2 (0.126 G)",density:"1.83 g/cm\xB3",externalUrl:"https://www.google.com/maps/space/callisto/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u592A\u967D\u7CFB\u3067\u6700\u3082\u30AF\u30EC\u30FC\u30BF\u30FC\u5BC6\u5EA6\u304C\u9AD8\u3044\u3001\u592A\u53E4\u306E\u8A18\u9332\u3092\u7559\u3081\u308B\u6C37\u3068\u5CA9\u77F3\u306E\u885B\u661F\u3002\u653E\u5C04\u7DDA\u5E2F\u306E\u5916\u5074\u306B\u4F4D\u7F6E\u3059\u308B\u305F\u3081\u5C06\u6765\u306E\u6709\u4EBA\u63A2\u67FB\u62E0\u70B9\u3068\u3057\u3066\u3082\u6709\u671B\u8996\u3055\u308C\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"4,821 km"},{label:"\u8D64\u9053\u534A\u5F84",value:"2,410 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"16.69 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"16.69 \u65E5"},{label:"\u6728\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"1,882,700 km"},{label:"\u8CEA\u91CF",value:"1.08 \xD7 10\xB2\xB3 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"1.24 m/s\xB2 (0.126 G)"}]}]},{id:"saturn",name:"\u571F\u661F",enName:"Saturn",type:"planet",radius:9.14016637890441,realRadiusKm:"58,232 km",color:"#e2cf9d",distance:225009.70138199997,orbitSpeed:.034,rotationSpeed:.038,tilt:26.73,orbitInclination:2.486,eccentricity:.0539,hasRings:!0,ringInnerRadius:11.693611677915555,ringOuterRadius:21.97457228064668,orbitColor:"#e2cf9d",mass:"5.683 \xD7 10\xB2\u2076 kg (\u5730\u7403\u306E95.2\u500D)",gravity:"10.44 m/s\xB2 (1.06 G)",density:"0.687 g/cm\xB3 (\u6C34\u3088\u308A\u8EFD\u3044)",escapeVelocity:"35.5 km/s",description:"\u58EE\u9E97\u306A\u74B0\uFF08\u30EA\u30F3\u30B0\uFF09\u3092\u6301\u3064\u5DE8\u5927\u30AC\u30B9\u60D1\u661F\u3002\u6FC3\u5BC6\u306A\u5927\u6C17\u3092\u6301\u3064\u5DE8\u5927\u885B\u661F\u30BF\u30A4\u30BF\u30F3\u3092\u306F\u3058\u3081\u3001\u30EC\u30A2\u3001\u30A4\u30A2\u30DA\u30C8\u30A5\u30B9\u3001\u30C7\u30A3\u30AA\u30CD\u3001\u30C6\u30C6\u30A3\u30B9\u3001\u30A8\u30F3\u30B1\u30E9\u30C9\u30A5\u30B9\u306A\u3069\u591A\u5F69\u306A\u4E3B\u8981\u885B\u661F\u7FA4\u3092\u5F93\u3048\u3066\u3044\u307E\u3059\u3002\u5E73\u5747\u5BC6\u5EA6\u306F\u6C34\u3088\u308A\u5C0F\u3055\u30440.69 g/cm\xB3\u3067\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"116,464 km (\u5730\u7403\u306E9.14\u500D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"58,232 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"10\u6642\u959333\u520638\u79D2 (0.440\u65E5)"},{label:"\u516C\u8EE2\u5468\u671F",value:"29.46 \u5E74"},{label:"\u592A\u967D\u304B\u3089\u306E\u5E73\u5747\u8DDD\u96E2",value:"9.537 AU (\u7D0414\u51043,350\u4E07 km)"},{label:"\u74B0\u306E\u5E45",value:"\u7D0428\u4E07 km (\u539A\u3055\u6570\u5341m)"},{label:"\u8CEA\u91CF",value:"5.683 \xD7 10\xB2\u2076 kg (\u5730\u7403\u306E95.2\u500D)"},{label:"\u8868\u9762\u91CD\u529B",value:"10.44 m/s\xB2 (1.06 G)"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"0.687 g/cm\xB3 (\u6C34\u306B\u6D6E\u304F)"},{label:"\u8131\u51FA\u901F\u5EA6",value:"35.5 km/s"},{label:"\u885B\u661F\u6570",value:"146\u500B (\u592A\u967D\u7CFB\u6700\u591A)"}],satellites:[{id:"mimas",name:"\u30DF\u30DE\u30B9",enName:"Mimas",parentBodyId:"saturn",parentName:"\u571F\u661F",radius:.031109715900172655,realRadiusKm:"198 km",distance:29.11944749646837,orbitPeriodDays:.942,color:"#a1a1aa",tilt:1.57,initialLongitude:30,orbitColor:"#a1a1aa",mass:"3.75 \xD7 10\xB9\u2079 kg",gravity:"0.064 m/s\xB2 (0.0065 G)",density:"1.15 g/cm\xB3",externalUrl:"https://www.google.com/maps/space/mimas/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u5DE8\u5927\u306A\u30CF\u30FC\u30B7\u30A7\u30EB\u30FB\u30AF\u30EC\u30FC\u30BF\u30FC\u3092\u6301\u3061\u3001SF\u6620\u753B\u306E\u300C\u30C7\u30B9\u30FB\u30B9\u30BF\u30FC\u300D\u306B\u9177\u4F3C\u3057\u305F\u5916\u89B3\u3067\u77E5\u3089\u308C\u308B\u6C37\u306E\u885B\u661F\u3067\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"396 km"},{label:"\u5E73\u5747\u534A\u5F84",value:"198 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"22\u6642\u959337\u5206 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"22\u6642\u959337\u5206 (0.94 \u65E5)"},{label:"\u571F\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"185,520 km"},{label:"\u8CEA\u91CF",value:"3.75 \xD7 10\xB9\u2079 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.064 m/s\xB2"}]},{id:"enceladus",name:"\u30A8\u30F3\u30B1\u30E9\u30C9\u30A5\u30B9",enName:"Enceladus",parentBodyId:"saturn",parentName:"\u571F\u661F",radius:.03956992622822163,realRadiusKm:"252 km",distance:37.359912101710876,orbitPeriodDays:1.37,color:"#f8fafc",tilt:.01,initialLongitude:90,orbitColor:"#f8fafc",mass:"1.08 \xD7 10\xB2\u2070 kg",gravity:"0.113 m/s\xB2 (0.011 G)",density:"1.61 g/cm\xB3",externalUrl:"https://www.google.com/maps/space/enceladus/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u7D14\u767D\u306E\u6C37\u3067\u8986\u308F\u308C\u3001\u592A\u967D\u7CFB\u3067\u6700\u3082\u5149\u3092\u53CD\u5C04\u3059\u308B\u5929\u4F53\uFF08\u30A2\u30EB\u30D9\u30C9\u7D041.0\uFF09\u3002\u5357\u6975\u306E\u30BF\u30A4\u30AC\u30FC\u30B9\u30C8\u30E9\u30A4\u30D7\u3068\u547C\u3070\u308C\u308B\u88C2\u3051\u76EE\u304B\u3089\u5730\u4E0B\u6D77\u306E\u6C37\u7C92\u5B50\u3092\u9593\u6B20\u6CC9\u3068\u3057\u3066\u5B87\u5B99\u3078\u5674\u51FA\u3057\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"504 km"},{label:"\u5E73\u5747\u534A\u5F84",value:"252 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"1.37 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"1.37 \u65E5 (32.9 \u6642\u9593)"},{label:"\u571F\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"238,020 km"},{label:"\u8CEA\u91CF",value:"1.08 \xD7 10\xB2\u2070 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.113 m/s\xB2"}]},{id:"tethys",name:"\u30C6\u30C6\u30A3\u30B9",enName:"Tethys",parentBodyId:"saturn",parentName:"\u571F\u661F",radius:.08336210955893894,realRadiusKm:"531 km",distance:46.25019620153822,orbitPeriodDays:1.888,color:"#e2e8f0",tilt:1.12,initialLongitude:150,orbitColor:"#e2e8f0",mass:"6.17 \xD7 10\xB9\u2079 kg",gravity:"0.147 m/s\xB2 (0.015 G)",density:"0.98 g/cm\xB3",externalUrl:"https://www.google.com/maps/space/tethys/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u307B\u307C\u7D14\u7C8B\u306A\u6C34\u6C37\u3067\u3067\u304D\u305F\u6975\u3081\u3066\u9AD8\u53CD\u5C04\u306A\u885B\u661F\u3002\u5168\u5468\u306E\u7D043/4\u3092\u8D70\u308B\u5DE8\u5927\u65AD\u5C64\u300C\u30A4\u30B5\u30AB\u5CE1\u8C37\u300D\u3084\u3001\u885B\u661F\u76F4\u5F84\u306E\u7D044\u5272\u306B\u9054\u3059\u308B\u8D85\u5DE8\u5927\u30AF\u30EC\u30FC\u30BF\u30FC\u300C\u30AA\u30C7\u30E5\u30C3\u30BB\u30A6\u30B9\u300D\u3092\u4FDD\u6301\u3057\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"1,062 km (\u571F\u661F\u7B2C5\u4F4D)"},{label:"\u5E73\u5747\u534A\u5F84",value:"531 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"1.89 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"1.89 \u65E5 (45.3 \u6642\u9593)"},{label:"\u571F\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"294,660 km"},{label:"\u8CEA\u91CF",value:"6.17 \xD7 10\xB9\u2079 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.147 m/s\xB2 (0.015 G)"}]},{id:"dione",name:"\u30C7\u30A3\u30AA\u30CD",enName:"Dione",parentBodyId:"saturn",parentName:"\u571F\u661F",radius:.08811803484539318,realRadiusKm:"561 km",distance:59.237168419400405,orbitPeriodDays:2.737,color:"#cbd5e1",tilt:.02,initialLongitude:210,orbitColor:"#cbd5e1",mass:"1.095 \xD7 10\xB2\xB9 kg",gravity:"0.232 m/s\xB2 (0.024 G)",density:"1.48 g/cm\xB3",externalUrl:"https://www.google.com/maps/space/dione/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u6C37\u306E\u5730\u6BBB\u306B\u8986\u308F\u308C\u3001\u5F8C\u9000\u534A\u7403\u306B\u660E\u308B\u304F\u7DB2\u76EE\u72B6\u306B\u5E83\u304C\u308B\u5DE8\u5927\u306A\u6C37\u306E\u65AD\u5D16\u7FA4\u300C\u30A6\u30A3\u30B9\u30D4\u30FC\u30FB\u30C6\u30EC\u30A4\u30F3\u300D\u304C\u7279\u5FB4\u7684\u306A\u4E2D\u578B\u885B\u661F\u3067\u3059\u3002\u5185\u90E8\u6D77\u304C\u5B58\u5728\u3059\u308B\u53EF\u80FD\u6027\u3082\u6307\u6458\u3055\u308C\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"1,123 km (\u571F\u661F\u7B2C4\u4F4D)"},{label:"\u5E73\u5747\u534A\u5F84",value:"561 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"2.74 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"2.74 \u65E5 (65.7 \u6642\u9593)"},{label:"\u571F\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"377,400 km"},{label:"\u8CEA\u91CF",value:"1.095 \xD7 10\xB2\xB9 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.232 m/s\xB2 (0.024 G)"}]},{id:"rhea",name:"\u30EC\u30A2",enName:"Rhea",parentBodyId:"saturn",parentName:"\u571F\u661F",radius:.11988698791398524,realRadiusKm:"764 km",distance:82.72484696280019,orbitPeriodDays:4.518,color:"#e5e7eb",tilt:.35,initialLongitude:270,orbitColor:"#e5e7eb",mass:"2.307 \xD7 10\xB2\xB9 kg",gravity:"0.264 m/s\xB2 (0.027 G)",density:"1.23 g/cm\xB3",externalUrl:"https://www.google.com/maps/space/rhea/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u30BF\u30A4\u30BF\u30F3\u306B\u6B21\u3050\u571F\u661F\u7B2C2\u306E\u5DE8\u5927\u885B\u661F\u3002\u9AD8\u5BC6\u5EA6\u306A\u30AF\u30EC\u30FC\u30BF\u30FC\u3068\u6C37\u306E\u65AD\u5D16\u304C\u523B\u307E\u308C\u305F\u6C37\u5CA9\u77F3\u5929\u4F53\u3067\u3001\u6975\u3081\u3066\u5E0C\u8584\u306A\u9178\u7D20\u30FB\u4E8C\u9178\u5316\u70AD\u7D20\u306E\u5916\u6C17\u570F\u304C\u78BA\u8A8D\u3055\u308C\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"1,528 km (\u571F\u661F\u7B2C2\u4F4D)"},{label:"\u5E73\u5747\u534A\u5F84",value:"764 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"4.52 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"4.52 \u65E5 (108.4 \u6642\u9593)"},{label:"\u571F\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"527,040 km"},{label:"\u8CEA\u91CF",value:"2.307 \xD7 10\xB2\xB9 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.264 m/s\xB2 (0.027 G)"}]},{id:"titan",name:"\u30BF\u30A4\u30BF\u30F3",enName:"Titan",parentBodyId:"saturn",parentName:"\u571F\u661F",radius:.40412808036415004,realRadiusKm:"2,575 km",distance:191.78621880395542,orbitPeriodDays:15.945,color:"#d97706",tilt:.35,initialLongitude:330,orbitColor:"#d97706",mass:"1.345 \xD7 10\xB2\xB3 kg (\u5730\u7403\u306E0.0225\u500D)",gravity:"1.352 m/s\xB2 (0.138 G)",density:"1.88 g/cm\xB3",escapeVelocity:"2.64 km/s",externalUrl:"https://www.google.com/maps/space/titan/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u5730\u7403\u3088\u308A\u3082\u6FC3\u5BC6\u306A\u7A92\u7D20\u4E3B\u6210\u5206\u306E\u5927\u6C17\u3092\u6301\u3061\u3001\u8868\u9762\u306B\u306F\u6DB2\u4F53\u30E1\u30BF\u30F3\u3084\u30A8\u30BF\u30F3\u306E\u96F2\u30FB\u96E8\u30FB\u5DDD\u30FB\u5DE8\u5927\u306A\u6E56\u6CBC\u304C\u5B58\u5728\u3059\u308B\u6975\u3081\u3066\u7279\u7570\u306A\u4E16\u754C\u3067\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"5,150 km (\u592A\u967D\u7CFB\u7B2C2\u4F4D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"2,575 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"15.95 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"15.95 \u65E5"},{label:"\u571F\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"1,221,870 km"},{label:"\u8CEA\u91CF",value:"1.345 \xD7 10\xB2\xB3 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"1.352 m/s\xB2 (0.138 G)"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"1.88 g/cm\xB3"}]},{id:"iapetus",name:"\u30A4\u30A2\u30DA\u30C8\u30A5\u30B9",enName:"Iapetus",parentBodyId:"saturn",parentName:"\u571F\u661F",radius:.1154606812117407,realRadiusKm:"736 km",distance:558.9106890598023,orbitPeriodDays:79.33,color:"#9ca3af",tilt:15.47,initialLongitude:45,orbitColor:"#9ca3af",mass:"1.806 \xD7 10\xB2\xB9 kg",gravity:"0.223 m/s\xB2 (0.023 G)",density:"1.08 g/cm\xB3",externalUrl:"https://www.google.com/maps/space/iapetus/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u9032\u884C\u5074\u304C\u6F06\u9ED2\u3001\u5F8C\u9000\u5074\u304C\u7D14\u767D\u3068\u3044\u3046\u6975\u7AEF\u306A\u660E\u6697\u306E\u4E8C\u9762\u6027\u300C\u30A4\u30F3\u30FB\u30E4\u30F3\u300D\u3092\u6301\u3064\u571F\u661F\u7B2C3\u306E\u885B\u661F\u3002\u8D64\u9053\u4E0A\u306B\u9AD8\u3055\u6700\u592720km\u30FB\u9577\u30551,300km\u306E\u5DE8\u5927\u5C71\u8108\u304C\u9023\u306A\u308A\u3001\u30AF\u30EB\u30DF\u306E\u3088\u3046\u306A\u7279\u7570\u306A\u5F62\u72B6\u3092\u3057\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"1,470 km (\u571F\u661F\u7B2C3\u4F4D)"},{label:"\u5E73\u5747\u534A\u5F84",value:"736 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"79.33 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"79.33 \u65E5"},{label:"\u571F\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"3,560,820 km"},{label:"\u8ECC\u9053\u50BE\u659C\u89D2",value:"15.47\xB0 (\u5927\u5E45\u306A\u50BE\u304D)"},{label:"\u8CEA\u91CF",value:"1.806 \xD7 10\xB2\xB9 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.223 m/s\xB2 (0.023 G)"}]}]},{id:"uranus",name:"\u5929\u738B\u661F",enName:"Uranus",type:"planet",radius:3.980850729869722,realRadiusKm:"25,362 km",color:"#71b7c7",distance:450867.06939099997,orbitSpeed:.012,rotationSpeed:-.025,tilt:97.77,orbitInclination:.773,eccentricity:.0473,hasThinRings:!0,ringInnerRadius:5.964526761889813,ringOuterRadius:8.028409982734265,orbitColor:"#71b7c7",mass:"8.681 \xD7 10\xB2\u2075 kg (\u5730\u7403\u306E14.5\u500D)",gravity:"8.87 m/s\xB2 (0.90 G)",density:"1.27 g/cm\xB3",escapeVelocity:"21.3 km/s",description:"\u30E1\u30BF\u30F3\u5927\u6C17\u306B\u3088\u308A\u6DE1\u3044\u9752\u7DD1\u8272\u306B\u8F1D\u304F\u6C37\u306E\u60D1\u661F\u3002\u81EA\u8EE2\u8EF8\u304C\u7D0498\u5EA6\u3082\u50BE\u3044\u3066\u304A\u308A\u3001\u307B\u307C\u300C\u6A2A\u5012\u3057\u300D\u306E\u72B6\u614B\u3067\u592A\u967D\u3092\u516C\u8EE2\u3057\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"50,724 km (\u5730\u7403\u306E3.98\u500D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"25,362 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"17\u6642\u959314\u520624\u79D2 (0.718\u65E5/\u9006\u884C)"},{label:"\u516C\u8EE2\u5468\u671F",value:"84.02 \u5E74"},{label:"\u81EA\u8EE2\u50BE\u659C\u89D2",value:"97.8\xB0 (\u6A2A\u5012\u3057)"},{label:"\u592A\u967D\u304B\u3089\u306E\u5E73\u5747\u8DDD\u96E2",value:"19.19 AU (\u7D0428\u51047,250\u4E07 km)"},{label:"\u8CEA\u91CF",value:"8.681 \xD7 10\xB2\u2075 kg (\u5730\u7403\u306E14.5\u500D)"},{label:"\u8868\u9762\u91CD\u529B",value:"8.87 m/s\xB2 (0.90 G)"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"1.27 g/cm\xB3"},{label:"\u8131\u51FA\u901F\u5EA6",value:"21.3 km/s"}],satellites:[{id:"miranda",name:"\u30DF\u30E9\u30F3\u30C0",enName:"Miranda",parentBodyId:"uranus",parentName:"\u5929\u738B\u661F",radius:.037011458169832055,realRadiusKm:"236 km",distance:20.309213624234815,orbitPeriodDays:1.413,color:"#94a3b8",tilt:4.34,initialLongitude:60,orbitColor:"#94a3b8",mass:"6.59 \xD7 10\xB9\u2079 kg",gravity:"0.079 m/s\xB2 (0.008 G)",density:"1.20 g/cm\xB3",description:"\u6DF1\u305520km\u306B\u9054\u3059\u308B\u592A\u967D\u7CFB\u6700\u5927\u306E\u5D16\u30F4\u30A7\u30ED\u30FC\u30CA\u65AD\u5D16\u306A\u3069\u3001\u5947\u5999\u306A\u30D1\u30C3\u30C1\u30EF\u30FC\u30AF\u72B6\u306E\u6975\u7AEF\u306A\u5730\u5F62\u3092\u6301\u3064\u885B\u661F\u3067\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"472 km"},{label:"\u5E73\u5747\u534A\u5F84",value:"236 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"1.41 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"1.41 \u65E5"},{label:"\u5929\u738B\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"129,390 km"},{label:"\u8CEA\u91CF",value:"6.59 \xD7 10\xB9\u2079 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.079 m/s\xB2"}]},{id:"titania",name:"\u30C6\u30A3\u30BF\u30CB\u30A2",enName:"Titania",parentBodyId:"uranus",parentName:"\u5929\u738B\u661F",radius:.12374823418615602,realRadiusKm:"788 km",distance:68.42097002040497,orbitPeriodDays:8.706,color:"#cbd5e1",tilt:.34,initialLongitude:180,orbitColor:"#cbd5e1",mass:"3.53 \xD7 10\xB2\xB9 kg",gravity:"0.378 m/s\xB2 (0.039 G)",density:"1.71 g/cm\xB3",description:"\u5929\u738B\u661F\u6700\u5927\u306E\u885B\u661F\u3002\u6C37\u3068\u5CA9\u77F3\u3067\u69CB\u6210\u3055\u308C\u3001\u8868\u9762\u306B\u306F\u5DE8\u5927\u306A\u88C2\u3051\u76EE\u3084\u5CE1\u8C37\u304C\u7E26\u6A2A\u306B\u8D70\u3063\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"1,577 km"},{label:"\u8D64\u9053\u534A\u5F84",value:"788 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"8.71 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"8.71 \u65E5"},{label:"\u5929\u738B\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"435,910 km"},{label:"\u8CEA\u91CF",value:"3.53 \xD7 10\xB2\xB9 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.378 m/s\xB2"}]},{id:"oberon",name:"\u30AA\u30D9\u30ED\u30F3",enName:"Oberon",parentBodyId:"uranus",parentName:"\u5929\u738B\u661F",radius:.11951028096060273,realRadiusKm:"761 km",distance:91.59001726573537,orbitPeriodDays:13.463,color:"#94a3b8",tilt:.06,initialLongitude:300,orbitColor:"#94a3b8",mass:"3.01 \xD7 10\xB2\xB9 kg",gravity:"0.346 m/s\xB2 (0.035 G)",density:"1.63 g/cm\xB3",description:"\u5929\u738B\u661F\u306E\u4E3B\u8981\u885B\u661F\u306E\u4E2D\u3067\u6700\u3082\u5916\u5074\u3092\u516C\u8EE2\u3059\u308B\u885B\u661F\u3002\u592A\u53E4\u306E\u30AF\u30EC\u30FC\u30BF\u30FC\u306B\u8986\u308F\u308C\u3001\u6697\u3044\u7269\u8CEA\u304C\u30AF\u30EC\u30FC\u30BF\u30FC\u5E95\u3092\u57CB\u3081\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"1,523 km"},{label:"\u8D64\u9053\u534A\u5F84",value:"761 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"13.46 \u65E5 (\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"13.46 \u65E5"},{label:"\u5929\u738B\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"583,520 km"},{label:"\u8CEA\u91CF",value:"3.01 \xD7 10\xB2\xB9 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.346 m/s\xB2"}]}]},{id:"neptune",name:"\u6D77\u738B\u661F",enName:"Neptune",type:"planet",radius:3.864699419243447,realRadiusKm:"24,622 km",color:"#2753a7",distance:705547.450825,orbitSpeed:.006,rotationSpeed:.027,tilt:28.32,orbitInclination:1.77,eccentricity:.0086,orbitColor:"#2753a7",mass:"1.024 \xD7 10\xB2\u2076 kg (\u5730\u7403\u306E17.1\u500D)",gravity:"11.15 m/s\xB2 (1.14 G)",density:"1.64 g/cm\xB3",escapeVelocity:"23.5 km/s",description:"\u592A\u967D\u7CFB\u6700\u5916\u90ED\u306E\u5DE8\u5927\u6C37\u60D1\u661F\u3002\u6DF1\u3044\u30B3\u30D0\u30EB\u30C8\u30D6\u30EB\u30FC\u306E\u5927\u6C17\u3092\u6301\u3061\u3001\u9006\u884C\u8ECC\u9053\u3092\u63CF\u304F\u5DE8\u5927\u306A\u6C37\u885B\u661F\u30C8\u30EA\u30C8\u30F3\u3092\u5F93\u3048\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"49,244 km (\u5730\u7403\u306E3.86\u500D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"24,622 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"16\u6642\u95936\u520636\u79D2 (0.671\u65E5)"},{label:"\u516C\u8EE2\u5468\u671F",value:"164.79 \u5E74"},{label:"\u592A\u967D\u304B\u3089\u306E\u5E73\u5747\u8DDD\u96E2",value:"30.07 AU (\u7D0444\u51049,500\u4E07 km)"},{label:"\u6700\u5927\u98A8\u901F",value:"2,100 km/h"},{label:"\u8CEA\u91CF",value:"1.024 \xD7 10\xB2\u2076 kg (\u5730\u7403\u306E17.1\u500D)"},{label:"\u8868\u9762\u91CD\u529B",value:"11.15 m/s\xB2 (1.14 G)"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"1.64 g/cm\xB3"},{label:"\u8131\u51FA\u901F\u5EA6",value:"23.5 km/s"}],satellites:[{id:"triton",name:"\u30C8\u30EA\u30C8\u30F3",enName:"Triton",parentBodyId:"neptune",parentName:"\u6D77\u738B\u661F",radius:.212431329461623,realRadiusKm:"1,353 km",distance:55.68356615915869,orbitPeriodDays:-5.877,color:"#e0e7ff",tilt:156.8,initialLongitude:120,orbitColor:"#e0e7ff",mass:"2.14 \xD7 10\xB2\xB2 kg",gravity:"0.779 m/s\xB2 (0.079 G)",density:"2.06 g/cm\xB3",description:"\u592A\u967D\u7CFB\u306E\u5927\u578B\u885B\u661F\u3067\u552F\u4E00\u3001\u89AA\u60D1\u661F\u306E\u81EA\u8EE2\u3068\u9006\u65B9\u5411\u306B\u516C\u8EE2\u3059\u308B\u300C\u9006\u884C\u885B\u661F\u300D\u3002\u30A8\u30C3\u30B8\u30EF\u30FC\u30B9\u30FB\u30AB\u30A4\u30D1\u30FC\u30D9\u30EB\u30C8\u304B\u3089\u6355\u7372\u3055\u308C\u305F\u6E96\u60D1\u661F\uFF08\u51A5\u738B\u661F\u3068\u540C\u8D77\u6E90\uFF09\u3068\u8003\u3048\u3089\u308C\u3001\u6DB2\u4F53\u7A92\u7D20\u306E\u9593\u6B20\u6CC9\u304C\u78BA\u8A8D\u3055\u308C\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"2,707 km (\u592A\u967D\u7CFB\u7B2C7\u4F4D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"1,353 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"5.88 \u65E5 (\u9006\u884C\u540C\u671F\u81EA\u8EE2/\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"5.88 \u65E5 (\u9006\u884C\u516C\u8EE2)"},{label:"\u6D77\u738B\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"354,760 km"},{label:"\u8CEA\u91CF",value:"2.14 \xD7 10\xB2\xB2 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.779 m/s\xB2 (0.079 G)"}]}]},{id:"pluto",name:"\u51A5\u738B\u661F",enName:"Pluto",type:"dwarf_planet",radius:.1865170302935175,realRadiusKm:"1,188 km",color:"#d4a373",distance:927079.60574,orbitSpeed:.004,rotationSpeed:-.003,tilt:122.53,orbitInclination:17.142,eccentricity:.2488,orbitColor:"#d4a373",mass:"1.303 \xD7 10\xB2\xB2 kg (\u5730\u7403\u306E0.0022\u500D)",gravity:"0.62 m/s\xB2 (0.063 G)",density:"1.85 g/cm\xB3",escapeVelocity:"1.21 km/s",externalUrl:"https://www.google.com/maps/space/pluto/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u592A\u967D\u7CFB\u5916\u7E01\u90E8\uFF08\u30AB\u30A4\u30D1\u30FC\u30D9\u30EB\u30C8\uFF09\u3092\u4EE3\u8868\u3059\u308B\u6E96\u60D1\u661F\u30022006\u5E74\u306B\u56FD\u969B\u5929\u6587\u5B66\u9023\u5408\uFF08IAU\uFF09\u306B\u3088\u3063\u3066\u6E96\u60D1\u661F\u306B\u518D\u5206\u985E\u3055\u308C\u307E\u3057\u305F\u3002\u7D0417\u5EA6\u3082\u306E\u5927\u304D\u306A\u8ECC\u9053\u50BE\u659C\u89D2\u3068\u6955\u5186\u8ECC\u9053\u3092\u6301\u3061\u3001\u8868\u9762\u306B\u306F\u30CF\u30FC\u30C8\u578B\u306E\u30B9\u30D7\u30FC\u30C8\u30CB\u30AF\u5E73\u539F\u304C\u5E83\u304C\u3063\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"2,376 km (\u5730\u7403\u306E0.19\u500D)"},{label:"\u8D64\u9053\u534A\u5F84",value:"1,188 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"6.387 \u65E5 (6\u65E59\u6642\u959317\u5206/\u9006\u884C\u81EA\u8EE2)"},{label:"\u516C\u8EE2\u5468\u671F",value:"247.94 \u5E74"},{label:"\u592A\u967D\u304B\u3089\u306E\u5E73\u5747\u8DDD\u96E2",value:"39.48 AU (\u7D0459\u51041,000\u4E07 km)"},{label:"\u8ECC\u9053\u50BE\u659C\u89D2",value:"17.14\xB0 (\u5927\u5E45\u306A\u50BE\u304D)"},{label:"\u8ECC\u9053\u96E2\u5FC3\u7387",value:"0.2488 (\u9855\u8457\u306A\u6955\u5186)"},{label:"\u8CEA\u91CF",value:"1.303 \xD7 10\xB2\xB2 kg (\u5730\u7403\u306E0.0022\u500D)"},{label:"\u8868\u9762\u91CD\u529B",value:"0.62 m/s\xB2 (0.063 G)"},{label:"\u5E73\u5747\u5BC6\u5EA6",value:"1.85 g/cm\xB3"}],satellites:[{id:"charon",name:"\u30AB\u30ED\u30F3",enName:"Charon",parentBodyId:"pluto",parentName:"\u51A5\u738B\u661F",radius:.09511850572908491,realRadiusKm:"606 km",distance:3.075027468215351,orbitPeriodDays:6.387,color:"#9ca3af",tilt:0,initialLongitude:0,orbitColor:"#9ca3af",mass:"1.586 \xD7 10\xB2\xB9 kg",gravity:"0.288 m/s\xB2 (0.029 G)",density:"1.70 g/cm\xB3",externalUrl:"https://www.google.com/maps/space/charon/",urlLabel:"Google Maps Space \u3067\u63A2\u67FB",description:"\u51A5\u738B\u661F\u306E\u76F4\u5F84\u306E\u534A\u5206\u4EE5\u4E0A\uFF08\u7D041,212km\uFF09\u3082\u3042\u308B\u5DE8\u5927\u306A\u885B\u661F\u3002\u5171\u901A\u91CD\u5FC3\u304C\u51A5\u738B\u661F\u306E\u5916\u5074\u306B\u4F4D\u7F6E\u3057\u3001\u4E21\u8005\u304C\u5B8C\u5168\u306B\u304A\u4E92\u3044\u306B\u6B63\u9762\u3092\u5411\u3051\u5408\u3063\u3066\u540C\u671F\u516C\u8EE2\u3059\u308B\u300C\u4E8C\u91CD\u6E96\u60D1\u661F\u300D\u3092\u5F62\u6210\u3057\u3066\u3044\u307E\u3059\u3002",facts:[{label:"\u76F4\u5F84",value:"1,212 km (\u51A5\u738B\u661F\u306E\u7D04\u534A\u5206)"},{label:"\u8D64\u9053\u534A\u5F84",value:"606 km"},{label:"\u81EA\u8EE2\u5468\u671F",value:"6.387 \u65E5 (\u76F8\u4E92\u6F6E\u6C50\u56FA\u5B9A)"},{label:"\u516C\u8EE2\u5468\u671F",value:"6.387 \u65E5"},{label:"\u51A5\u738B\u661F\u304B\u3089\u306E\u8DDD\u96E2",value:"19,591 km"},{label:"\u8CEA\u91CF",value:"1.586 \xD7 10\xB2\xB9 kg"},{label:"\u8868\u9762\u91CD\u529B",value:"0.288 m/s\xB2"}]}]},{id:"halley",name:"\u30CF\u30EC\u30FC\u5F57\u661F",enName:"1P/Halley",type:"comet",radius:.0008632867681682624,realRadiusKm:"\u7D04 11 \xD7 8 \xD7 8 km",color:"#38bdf8",distance:418764.78365407995,orbitSpeed:.013,rotationSpeed:.01,tilt:18,orbitInclination:162.263,eccentricity:.96714,orbitColor:"#388cb4",mass:"2.2 \xD7 10\xB9\u2074 kg",gravity:"0.002 m/s\xB2",density:"0.6 g/cm\xB3 (\u6C37\u3068\u5875\u306E\u591A\u5B54\u8CEA\u69CB\u9020)",escapeVelocity:"0.003 km/s",description:"\u4EBA\u985E\u53F2\u4E0A\u6700\u3082\u8457\u540D\u306A\u5468\u671F\u5F57\u661F\uFF08\u5468\u671F\u7D0475.3\u5E74\uFF09\u3002\u6975\u7AEF\u306A\u8D85\u6955\u5186\u304B\u3064\u9006\u884C\u8ECC\u9053\u3092\u63CF\u304D\u3001\u592A\u967D\u306B\u8FD1\u3065\u304F\u3068\u6C37\u304C\u6607\u83EF\u3057\u3066\u5DE8\u5927\u306A\u30B3\u30DE\u3068\u9752\u3044\u30A4\u30AA\u30F3\u30C6\u30A4\u30EB\u30FB\u767D\u3044\u30C0\u30B9\u30C8\u30C6\u30A4\u30EB\u3092\u5C55\u958B\u3057\u307E\u3059\u3002\u6B21\u56DE\u8FD1\u65E5\u70B9\u901A\u904E\u306F2061\u5E747\u670828\u65E5\u3067\u3059\u3002",facts:[{label:"\u6838\u30B5\u30A4\u30BA",value:"\u7D04 15 \xD7 8 \xD7 8 km (\u5E73\u5747\u76F4\u5F84 \u7D0411 km)"},{label:"\u81EA\u8EE2\u5468\u671F",value:"\u7D042.2\u65E5 \u301C 7.4\u65E5 (\u8907\u96D1\u306A\u6B73\u5DEE\u904B\u52D5)"},{label:"\u516C\u8EE2\u5468\u671F",value:"75.32 \u5E74"},{label:"\u8FD1\u65E5\u70B9\u8DDD\u96E2",value:"0.586 AU (\u91D1\u661F\u30FB\u6C34\u661F\u9593)"},{label:"\u9060\u65E5\u70B9\u8DDD\u96E2",value:"35.08 AU (\u6D77\u738B\u661F\u30FB\u51A5\u738B\u661F\u4EE5\u9060)"},{label:"\u8ECC\u9053\u50BE\u659C\u89D2",value:"162.26\xB0 (\u9006\u884C\u516C\u8EE2)"},{label:"\u8ECC\u9053\u96E2\u5FC3\u7387",value:"0.9671 (\u6975\u7AEF\u306A\u8D85\u6955\u5186)"},{label:"\u8CEA\u91CF",value:"2.2 \xD7 10\xB9\u2074 kg"},{label:"\u6B21\u56DE\u8FD1\u65E5\u70B9\u901A\u904E",value:"2061\u5E74 7\u6708 28\u65E5"}]}];var Yg=`
  uniform float uTime;
  varying vec3 vSphereNormal;
  varying vec3 vViewNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float vNoise(vec3 x) {
    vec3 p = floor(x);
    vec3 w = fract(x);
    vec3 u = w * w * (3.0 - 2.0 * w);
    return mix(
      mix(mix(hash(p + vec3(0,0,0)), hash(p + vec3(1,0,0)), u.x),
          mix(hash(p + vec3(0,1,0)), hash(p + vec3(1,1,0)), u.x), u.y),
      mix(mix(hash(p + vec3(0,0,1)), hash(p + vec3(1,0,1)), u.x),
          mix(hash(p + vec3(0,1,1)), hash(p + vec3(1,1,1)), u.x), u.y),
      u.z
    );
  }

  void main() {
    vLocalPos = position;
    vec3 n = normalize(position);
    vSphereNormal = n;

    // \u9AD8\u5BC6\u5EA6\u30D7\u30E9\u30BA\u30DE\u306E\u52D5\u7684\u5BFE\u6D41\u5909\u4F4D\uFF08\u5E7E\u4F55\u5B66\u7684\u306A\u786C\u3044\u771F\u7403\u5883\u754C\u3092\u5D29\u3059\u6709\u6A5F\u7684\u63FA\u3089\u304E\uFF09
    float disp1 = (vNoise(n * 16.0 + vec3(0.0, uTime * 0.05, 0.0)) - 0.5) * 0.007;
    float disp2 = (vNoise(n * 40.0 - vec3(uTime * 0.08, 0.0, uTime * 0.06)) - 0.5) * 0.0035;
    vec3 displacedPos = position + n * (length(position) * (disp1 + disp2));

    vViewNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(displacedPos, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`,qg=`
  uniform float uTime;
  varying vec3 vSphereNormal;
  varying vec3 vViewNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  // \u9AD8\u7CBE\u5EA6 3D \u30CF\u30C3\u30B7\u30E5
  vec3 hash33(vec3 p) {
    p = vec3(
      dot(p, vec3(127.1, 311.7, 74.7)),
      dot(p, vec3(269.5, 183.3, 246.1)),
      dot(p, vec3(113.5, 271.9, 124.6))
    );
    return fract(sin(p) * 43758.5453123);
  }

  // 3D \u30DC\u30ED\u30CE\u30A4\uFF08\u5149\u7403\u9846\u7C92\u6591\u30BB\u30EB\uFF09
  vec2 voronoi3D(vec3 p, float time) {
    vec3 n = floor(p);
    vec3 f = fract(p);
    float f1 = 8.0;
    float f2 = 8.0;

    for (int k = -1; k <= 1; k++) {
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec3 g = vec3(float(i), float(j), float(k));
          vec3 o = hash33(n + g);
          o = 0.5 + 0.45 * sin(time * 1.8 + 6.2831 * o);
          vec3 r = g - f + o;
          float d = dot(r, r);
          if (d < f1) {
            f2 = f1;
            f1 = d;
          } else if (d < f2) {
            f2 = d;
          }
        }
      }
    }
    return vec2(sqrt(f1), sqrt(f2));
  }

  float hash31(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3D(vec3 x) {
    vec3 p = floor(x);
    vec3 w = fract(x);
    vec3 u = w * w * (3.0 - 2.0 * w);

    float n000 = hash31(p + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(p + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(p + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(p + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(p + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(p + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(p + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(p + vec3(1.0, 1.0, 1.0));

    return mix(
      mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
      mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
      u.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    vec3 shift = vec3(100.0);
    for (int i = 0; i < 4; ++i) {
      v += a * noise3D(p);
      p = p * 2.0 + shift;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 p = vSphereNormal;
    float t = uTime * 0.35;

    // 1. \u592A\u967D\u5185\u90E8\u304B\u3089\u306E\u8D85\u9AD8\u5BC6\u5EA6\u653E\u5C04\u5149\u306E\u591A\u91CD\u6563\u4E71\uFF08Radiative Volumetric Diffusion\uFF09
    // \u5185\u90E8\u306E\u6DF1\u5C64\u30D7\u30E9\u30BA\u30DE\u306E\u3046\u306D\u308A\u3068\u6563\u4E71\u5149
    float internalScattering1 = fbm(p * 4.0 + vec3(t * 0.06, t * 0.05, -t * 0.04));
    float internalScattering2 = fbm(p * 9.0 - vec3(t * 0.08, -t * 0.06, t * 0.03));
    float deepRadiance = mix(internalScattering1, internalScattering2, 0.45);

    // 2. \u5149\u7403\u9846\u7C92\u6591\uFF08Granulation - \u5185\u90E8\u304B\u3089\u6E67\u304D\u4E0A\u304C\u308B\u9AD8\u6E29\u5BFE\u6D41\u30BB\u30EB\uFF09
    vec3 granPos = p * 75.0;
    vec2 v1 = voronoi3D(granPos + vec3(t * 0.2, t * 0.15, 0.0), t);
    
    float cellCenter = 1.0 - smoothstep(0.0, 0.72, v1.x);
    float cellBorder = smoothstep(0.03, 0.28, v1.y - v1.x);
    float granuleFactor = cellCenter * 0.70 + cellBorder * 0.30;
    
    float microTurbulence = noise3D(p * 200.0 + vec3(0.0, t * 0.6, 0.0)) * 0.10;
    granuleFactor = clamp(granuleFactor + microTurbulence, 0.0, 1.0);

    // 3. \u9AD8\u5BC6\u5EA6\u30D7\u30E9\u30BA\u30DE\u306E\u653E\u5C04\u30AB\u30E9\u30FC\u30D1\u30EC\u30C3\u30C8\uFF08\u30B9\u30AB\u30B9\u30AB\u611F\u30BC\u30ED\u30FB\u5965\u6DF1\u304F\u71C3\u3048\u308B\u71B1\u6838\u30A8\u30CD\u30EB\u30AE\u30FC\uFF09
    vec3 colDeepDense   = vec3(0.42, 0.08, 0.01); // \u5185\u90E8\u9AD8\u5BC6\u5EA6\u6697\u90E8
    vec3 colDarkOrange  = vec3(0.85, 0.25, 0.02); // \u5883\u754C\u5BFE\u6D41\u4E0B\u964D\u6D41
    vec3 colWarmGold    = vec3(1.00, 0.56, 0.08); // \u4E3B\u653E\u5C04\u5C64
    vec3 colBrightSun   = vec3(1.00, 0.78, 0.22); // \u9846\u7C92\u30BB\u30EB\u4E2D\u5FC3\u90E8
    vec3 colHotPlume    = vec3(1.00, 0.92, 0.50); // \u6700\u9AD8\u6E29\u30D7\u30E9\u30BA\u30DE\u6E67\u51FA\u90E8

    float combinedHeat = mix(granuleFactor, deepRadiance, 0.32);
    combinedHeat += (deepRadiance - 0.5) * 0.25;

    vec3 surfaceColor;
    if (combinedHeat < 0.28) {
      surfaceColor = mix(colDeepDense, colDarkOrange, combinedHeat / 0.28);
    } else if (combinedHeat < 0.62) {
      surfaceColor = mix(colDarkOrange, colWarmGold, (combinedHeat - 0.28) / 0.34);
    } else if (combinedHeat < 0.86) {
      surfaceColor = mix(colWarmGold, colBrightSun, (combinedHeat - 0.62) / 0.24);
    } else {
      surfaceColor = mix(colBrightSun, colHotPlume, (combinedHeat - 0.86) / 0.14);
    }

    // 4. \u6B63\u3057\u3044\u30D3\u30E5\u30FC\u7A7A\u9593\u306B\u3088\u308B\u5929\u4F53\u7269\u7406\u5B66\u7684\u5468\u8FBA\u6E1B\u5149\uFF08Limb Darkening\uFF09
    vec3 viewDir = normalize(vViewPosition);
    vec3 vNorm = normalize(vViewNormal);
    float mu = clamp(dot(viewDir, vNorm), 0.0, 1.0); // \u6B63\u97621.0, \u7E010.0

    // \u5468\u8FBA\u6E1B\u5149\uFF08\u4E2D\u5FC3\u304B\u3089\u7E01\u3078\u5411\u304B\u3046\u9023\u7D9A\u7684\u306A\u6563\u4E71\u6E1B\u8870\uFF09
    float limbDarkening = 0.60 + 0.40 * pow(mu, 0.65);
    surfaceColor *= limbDarkening;

    // 5. \u30D7\u30E9\u30BA\u30DE\u5BC6\u5EA6\u306B\u3088\u308B\u6709\u6A5F\u7684\u5883\u754C\u5F62\u6210\uFF08Organic Radiative Boundary\uFF09
    // \u5E7E\u4F55\u5B66\u7684\u306A\u786C\u3044\u5186\u5F27\u3067\u306F\u306A\u304F\u3001\u30D7\u30E9\u30BA\u30DE\u306E\u5BFE\u6D41\u4E71\u6D41\u306B\u3088\u3063\u3066\u5149\u304C\u5916\u5074\u3078\u306B\u3058\u307F\u51FA\u3059\u63FA\u3089\u304E\u5883\u754C
    float plasmaEdgeTurbulence = (noise3D(p * 35.0 + vec3(t * 0.4, -t * 0.3, t * 0.2)) - 0.5) * 0.08;
    float effectiveMu = clamp(mu + plasmaEdgeTurbulence, 0.0, 1.0);

    // \u30EA\u30E0\u4ED8\u8FD1\u306E\u539A\u307F\u3042\u308B\u6563\u4E71\u30D7\u30E9\u30BA\u30DE\u653E\u5C04\uFF08Volumetric Limb Glow\uFF09
    float rimFresnel = pow(1.0 - effectiveMu, 2.2);
    vec3 rimRadiance = vec3(1.0, 0.52, 0.12) * rimFresnel * 0.95;

    // \u5883\u754C\u306E\u786C\u3055\u3092\u89E3\u6D88\u3057\u3001\u5149\u304C\u62E1\u6563\u3057\u306A\u304C\u3089\u5916\u5074\u3078\u629C\u3051\u3066\u3044\u304F\u81EA\u7136\u306A\u30D5\u30A9\u30FC\u30EB\u30AA\u30D5
    float softEdge = smoothstep(0.00, 0.18, effectiveMu);
    vec3 finalColor = (surfaceColor * (0.80 + 0.20 * softEdge)) + rimRadiance;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`,ea=class{constructor(t,e){this.scene=t,this.config=e,this.group=new de,this.group.name="sun_group",this.group.userData={celestial:e},this.tiltGroup=new de,this.tiltGroup.name="sun_tilt_group",this.tiltGroup.rotation.z=Xt.degToRad(7.25),this.group.add(this.tiltGroup),this.initSunBody(),this.initAxisLine(),this.initGlowLayers(),this.initLights(),this.scene.add(this.group)}initSunBody(){let t=new je(this.config.radius,128,128);this.sunShaderMaterial=new Wt({vertexShader:Yg,fragmentShader:qg,uniforms:{uTime:{value:0}},side:Mn,transparent:!1,depthWrite:!0,depthTest:!0}),this.mesh=new le(t,this.sunShaderMaterial),this.mesh.name="sun_mesh",this.mesh.userData={celestial:this.config},this.tiltGroup.add(this.mesh)}initAxisLine(){let t=this.config.radius,e=[new A(0,t,0),new A(0,t*1.5,0),new A(0,-t,0),new A(0,-t*1.5,0)],n=new Ft().setFromPoints(e),s=new fn({color:new Q(9741240),transparent:!1,depthTest:!0});this.axisLine=new pn(n,s),this.axisLine.name="axis_sun",this.axisLine.renderOrder=10,this.tiltGroup.add(this.axisLine)}setOrbitVisibility(t){this.axisLine&&(this.axisLine.visible=t)}initGlowLayers(){let t=$h(),e=new ei({map:t,color:16755234,transparent:!0,opacity:.72,blending:ae,depthWrite:!1});this.innerCoronaSprite=new gi(e);let n=this.config.radius*4.8;this.innerCoronaSprite.scale.set(n,n,1),this.innerCoronaSprite.renderOrder=-1,this.group.add(this.innerCoronaSprite);let s=new ei({map:t,color:16730112,transparent:!0,opacity:.42,blending:ae,depthWrite:!1});this.outerCoronaSprite=new gi(s);let r=this.config.radius*9.2;this.outerCoronaSprite.scale.set(r,r,1),this.outerCoronaSprite.renderOrder=-2,this.group.add(this.outerCoronaSprite)}initLights(){this.pointLight=new kr(16774888,3.2,4e6,.05),this.pointLight.position.set(0,0,0),this.group.add(this.pointLight);let t=new zr(3686994,.75);this.scene.add(t);let e=new Br(4674921,988970,.35);this.scene.add(e)}update(t,e){let n;if(e<=1)n=.028*Math.max(.1,e);else if(e<=3600){let g=(e-1)/3599;n=.028+(.35-.028)*Math.pow(g,.65)}else{let g=Math.log10(e/3600);n=Math.min(1.8,.35+g*.45)}let s=t*n;this.sunShaderMaterial&&this.sunShaderMaterial.uniforms.uTime&&(this.sunShaderMaterial.uniforms.uTime.value+=s);let a=Math.PI*2/(25.38*86400)*e*t;this.mesh.rotation.y+=a;let o=performance.now()*.001,l=Math.sin(o*.25)*.035+Math.sin(o*.72+1.5)*.02+Math.sin(o*1.6+3.1)*.012,c=1+l,h=this.config.radius*4.8;this.innerCoronaSprite.scale.set(h*c,h*c,1),this.innerCoronaSprite.material.opacity=Xt.clamp(.72+l*.8,.55,.85),this.innerCoronaSprite.material.rotation=o*.008;let u=Math.sin(o*.12+.8)*.05+Math.sin(o*.38+2.2)*.028+Math.sin(o*.95+4)*.015,d=1+u,p=this.config.radius*9.2;this.outerCoronaSprite.scale.set(p*d,p*d,1),this.outerCoronaSprite.material.opacity=Xt.clamp(.42+u*.6,.3,.52),this.outerCoronaSprite.material.rotation=-o*.004}getPosition(){return this.group.position}};var Dl=class{constructor(){this.queue=[],this.lazyTasks=new Map,this.isRunning=!1,this.completedIds=new Set,this.totalKnownTasks=0,this.initialTotalTasks=0,this.isInitialPhase=!0,this.idleTimer=null,this.hideIndicatorTimer=null,this.onInitialQueueComplete=null}enqueue(t,e,n=!1){if(this.completedIds.has(t))return;let s=this.queue.findIndex(a=>a.id===t);if(s!==-1){if(n){let a=this.queue.splice(s,1)[0];this.queue.unshift(a),this.updateUI(),this.processNext(!0)}return}let r={id:t,task:e};n?this.queue.unshift(r):this.queue.push(r),this.isInitialPhase&&(this.initialTotalTasks=Math.max(this.initialTotalTasks,this.completedIds.size+this.queue.length)),this.totalKnownTasks=Math.max(this.totalKnownTasks,this.completedIds.size+this.queue.length),this.updateUI(),this.processNext(n||this.isInitialPhase)}registerLazy(t,e){this.completedIds.has(t)||this.lazyTasks.set(t,e)}prioritize(t){if(!t)return;let e=t.startsWith("body_")||t.startsWith("sat_")||t.startsWith("ring_")||t.startsWith("cloud_")?t:`body_${t}`,n=`sat_${t}`;for(let[r,a]of this.lazyTasks.entries())(r===e||r===n||r.includes(t))&&(this.lazyTasks.delete(r),this.queue.unshift({id:r,task:a}));let s=[];for(let r=this.queue.length-1;r>=0;r--){let a=this.queue[r];(a.id===e||a.id===n||a.id.includes(t))&&s.push(this.queue.splice(r,1)[0])}for(let r of s)this.queue.unshift(r);this.totalKnownTasks=Math.max(this.totalKnownTasks,this.completedIds.size+this.queue.length),this.updateUI(),this.processNext(!0)}processNext(t=!1){if(this.isRunning)return;if(this.queue.length===0){this.isInitialPhase&&(this.isInitialPhase=!1,this.finishInitialPhase()),this.lazyTasks.size>0&&!this.idleTimer&&this.scheduleIdleTask(),this.updateUI();return}this.isRunning=!0;let e=t||this.isInitialPhase?0:120,n=()=>{if(this.queue.length===0){this.isRunning=!1,this.isInitialPhase&&(this.isInitialPhase=!1,this.finishInitialPhase()),this.updateUI(),this.lazyTasks.size>0&&this.scheduleIdleTask();return}let s=this.queue.shift();if(s&&s.task)try{s.task(),this.completedIds.add(s.id)}catch(r){console.error(`Error generating texture for ${s.id}:`,r)}this.isRunning=!1,this.updateUI(),this.queue.length===0&&this.isInitialPhase&&(this.isInitialPhase=!1,this.finishInitialPhase()),this.processNext(this.isInitialPhase)};e===0?requestAnimationFrame(()=>n()):setTimeout(()=>{"requestIdleCallback"in window?window.requestIdleCallback(()=>n(),{timeout:300}):n()},e)}finishInitialPhase(){this.updateSplashScreen(100,"\u6E96\u5099\u5B8C\u4E86"),setTimeout(()=>{let t=document.getElementById("loading-screen");t&&t.classList.add("fade-out"),this.onInitialQueueComplete&&this.onInitialQueueComplete()},250)}scheduleIdleTask(){this.idleTimer||this.lazyTasks.size===0||(this.idleTimer=setTimeout(()=>{if(this.idleTimer=null,this.lazyTasks.size===0||this.isRunning||this.queue.length>0)return;let t=this.lazyTasks.keys().next().value;if(t){let e=this.lazyTasks.get(t);this.lazyTasks.delete(t),this.enqueue(t,e,!1)}},500))}updateUI(){if(this.updateIndicatorUI(),this.isInitialPhase){let t=Math.max(1,this.initialTotalTasks),e=this.completedIds.size,n=Math.min(100,Math.round(e/t*100));this.updateSplashScreen(n,`\u5929\u4F53\u30E2\u30C7\u30EB\u3092\u69CB\u7BC9\u4E2D... (${e}/${t})`)}}updateSplashScreen(t,e){let n=document.getElementById("loading-bar-fill"),s=document.getElementById("loading-subtitle");n&&(n.style.width=`${t}%`),s&&e&&(s.textContent=e)}updateIndicatorUI(){let t=document.getElementById("texture-loading-indicator");if(!t)return;if(this.isInitialPhase){t.classList.remove("visible");return}this.queue.length>0||this.isRunning?(this.hideIndicatorTimer&&(clearTimeout(this.hideIndicatorTimer),this.hideIndicatorTimer=null),t.classList.add("visible")):t.classList.contains("visible")&&!this.hideIndicatorTimer&&(this.hideIndicatorTimer=setTimeout(()=>{this.queue.length===0&&!this.isRunning&&t.classList.remove("visible"),this.hideIndicatorTimer=null},1e3))}clear(){this.queue=[],this.lazyTasks.clear(),this.completedIds.clear(),this.totalKnownTasks=0,this.initialTotalTasks=0,this.isInitialPhase=!0,this.isRunning=!1,this.idleTimer&&(clearTimeout(this.idleTimer),this.idleTimer=null),this.hideIndicatorTimer&&(clearTimeout(this.hideIndicatorTimer),this.hideIndicatorTimer=null)}},Hn=new Dl;function Kh(i){return i.getTime()/864e5+24405875e-1}function Ul(i){return(Kh(i)-2451545)/36525}function Ue(i){return(i%360+360)%360}var Se=Math.PI/180,Zg=180/Math.PI,$g={mercury:{a:{val0:.38709927,rate:37e-8},e:{val0:.20563593,rate:1906e-8},I:{val0:7.00497902,rate:-.00594749},L:{val0:252.250905,rate:149472.67411175},varpi:{val0:77.45645,rate:1.5564775},Omega:{val0:48.330765,rate:-.12534081}},venus:{a:{val0:.72333566,rate:39e-7},e:{val0:.00677672,rate:-4107e-8},I:{val0:3.39467605,rate:-7889e-7},L:{val0:181.979099,rate:58517.81538729},varpi:{val0:131.602467,rate:1.4022288},Omega:{val0:76.679842,rate:-.27769418}},earth:{a:{val0:1.00000261,rate:562e-8},e:{val0:.01671123,rate:-4392e-8},I:{val0:1531e-8,rate:-.01294668},L:{val0:100.464571,rate:36000.76982779},varpi:{val0:102.937681,rate:.32327364},Omega:{val0:0,rate:0}},mars:{a:{val0:1.52371034,rate:1847e-8},e:{val0:.0933941,rate:7882e-8},I:{val0:1.84969142,rate:-.00813131},L:{val0:355.433275,rate:19140.30268499},varpi:{val0:336.059263,rate:1.8410449},Omega:{val0:49.559538,rate:-.29257343}},jupiter:{a:{val0:5.202887,rate:-11607e-8},e:{val0:.04838624,rate:-13253e-8},I:{val0:1.30439695,rate:-.00183714},L:{val0:34.39644,rate:3034.74612775},varpi:{val0:14.728479,rate:1.619968},Omega:{val0:100.473909,rate:.20469106}},saturn:{a:{val0:9.53667594,rate:-.0012506},e:{val0:.05386179,rate:-50991e-8},I:{val0:2.48599187,rate:.00193609},L:{val0:49.954244,rate:1222.49362201},varpi:{val0:92.598878,rate:1.963769},Omega:{val0:113.662424,rate:-.28867794}},uranus:{a:{val0:19.18916464,rate:-.00196176},e:{val0:.04725744,rate:-4397e-8},I:{val0:.77263783,rate:-.00242939},L:{val0:313.238104,rate:428.48202785},varpi:{val0:170.954276,rate:1.409382},Omega:{val0:74.005957,rate:.04240589}},neptune:{a:{val0:30.06992276,rate:26291e-8},e:{val0:.0086061,rate:5105e-8},I:{val0:1.77004347,rate:35372e-8},L:{val0:304.88003,rate:218.45945325},varpi:{val0:44.964762,rate:.767925},Omega:{val0:131.784057,rate:-.00508664}},pluto:{a:{val0:39.48168677,rate:-76912e-8},e:{val0:.24880766,rate:6465e-8},I:{val0:17.14175,rate:.003075},L:{val0:238.92881,rate:145.2078},varpi:{val0:224.06676,rate:.040629},Omega:{val0:110.30347,rate:-.011834}},halley:{a:{val0:17.834144,rate:0},e:{val0:.9671429,rate:0},I:{val0:162.2627,rate:0},L:{val0:236.134,rate:477.96},varpi:{val0:169.754,rate:0},Omega:{val0:58.42,rate:0}}};function Jh(i,t){let e=$g[i];if(!e)return null;let n=Ul(t),s=e.a.val0+e.a.rate*n,r=e.e.val0+e.e.rate*n,a=Ue(e.I.val0+e.I.rate*n),o=Ue(e.L.val0+e.L.rate*n),l=Ue(e.varpi.val0+e.varpi.rate*n),c=Ue(e.Omega.val0+e.Omega.rate*n),h=Ue(l-c),u=Ue(o-l);return{a:s,e:r,I:a,L:o,varpi:l,Omega:c,omega:h,M:u,T:n}}function Kg(i,t,e=1e-12,n=30){let s;t<.8?s=i:s=i+.85*t*Math.sign(Math.sin(i)||1);for(let r=0;r<n;r++){let a=s-t*Math.sin(s)-i,o=1-t*Math.cos(s),l=t*Math.sin(s),c=a/(o-.5*a*l/(o||1e-10));if(s-=c,Math.abs(c)<e)break}return s}function Jg(i,t){let e=Math.sqrt(Math.max(0,1-t*t))*Math.sin(i)/(1-t*Math.cos(i)),n=(Math.cos(i)-t)/(1-t*Math.cos(i));return Math.atan2(e,n)}function Os(i,t){let e=Jh(i,t);if(!e)return{x:0,y:0,z:0,r:0};let{a:n,e:s,I:r,Omega:a,omega:o,M:l}=e,c=l*Se,h=Kg(c,s),u=Jg(h,s),d=n*(1-s*s)/(1+s*Math.cos(u)),p=u+o*Se,g=r*Se,v=a*Se,m=Math.cos(p),f=Math.sin(p),y=Math.cos(v),_=Math.sin(v),x=Math.cos(g),C=Math.sin(g),E=d*(y*m-_*f*x),w=d*(f*C),I=-d*(_*m+y*f*x);return{x:E,y:w,z:I,r:d}}function na(i,t,e=14400){let n=Jh(i,t);if(!n)return[];let{a:s,e:r,I:a,Omega:o,omega:l}=n,c=a*Se,h=o*Se,u=l*Se,d=Math.cos(h),p=Math.sin(h),g=Math.cos(c),v=Math.sin(c),m=Math.cos(u),f=Math.sin(u),y=s*Math.sqrt(Math.max(0,1-r*r)),_=[];for(let x=0;x<=e;x++){let C=x/e*Math.PI*2,E=s*(Math.cos(C)-r),w=y*Math.sin(C),I=E*m-w*f,S=E*f+w*m,M=I*d-S*p*g,R=S*v,z=-(I*p+S*d*g);_.push({x:M,y:R,z})}return _}function jg(i,t=60.33){let e=Ul(i),n=Ue(218.3164477+481267.8812542*e),s=Ue(125.04452-1934.136261*e),r=Ue(83.3532465+4069.0137287*e),a=5.145396,o=.0549006,l=Ue(n-r),c=l*Se,h=(2*o-.25*Math.pow(o,3))*Math.sin(c)+1.25*Math.pow(o,2)*Math.sin(2*c),u=Ue(l+h*Zg),d=u*Se,p=Ue(r-s),g=(u+p)*Se,v=a*Se,m=s*Se,f=t*(1-o*o)/(1+o*Math.cos(d)),y=Math.cos(g),_=Math.sin(g),x=Math.cos(m),C=Math.sin(m),E=Math.cos(v),w=Math.sin(v),I=f*(x*y-C*_*E),S=f*(_*w),M=-f*(C*y+x*_*E);return{x:I,y:S,z:M,Omega:s,I:a}}function jh(i,t){if(i.id==="moon")return jg(t,i.distance);let n=Kh(t)-2451545,r=360/(i.orbitPeriodDays||365.25/(i.orbitSpeed||1)),a=i.initialLongitude||0,l=Ue(a+r*n)*Se,h=(i.tilt||0)*Se,u=i.distance,d=u*Math.cos(l),p=u*Math.sin(l)*Math.sin(h),g=-u*Math.sin(l)*Math.cos(h);return{x:d,y:p,z:g}}function Nl(i,t,e=1440){if(i.id==="moon"){let a=Ul(t),o=Ue(125.04452-1934.136261*a),l=Ue(83.3532465+4069.0137287*a),c=5.145396,h=.0549006,u=i.distance,d=Ue(l-o),p=c*Se,g=o*Se,v=Math.cos(g),m=Math.sin(g),f=Math.cos(p),y=Math.sin(p),_=[];for(let x=0;x<=e;x++){let C=x/e*Math.PI*2,E=u*(1-h*h)/(1+h*Math.cos(C)),w=C+d*Se,I=Math.cos(w),S=Math.sin(w),M=E*(v*I-m*S*f),R=E*(S*y),z=-E*(m*I+v*S*f);_.push({x:M,y:R,z})}return _}let n=(i.tilt||0)*Se,s=i.distance,r=[];for(let a=0;a<=e;a++){let o=a/e*Math.PI*2,l=s*Math.cos(o),c=s*Math.sin(o)*Math.sin(n),h=-s*Math.sin(o)*Math.cos(n);r.push({x:l,y:c,z:h})}return r}function Qh(i){let t=Os("earth",i),e=-t.x,n=-t.y,s=-t.z,r=23.44*Se,a=Math.cos(r),o=Math.sin(r),l=e,c=n*o+s*a,h=Math.atan2(c,l),u=i.getUTCHours()+i.getUTCMinutes()/60+i.getUTCSeconds()/3600+i.getUTCMilliseconds()/36e5;return-h+(u-12)*(Math.PI/12)}var Qg=`
  uniform mat3 uViewRotation;
  uniform vec3 uCameraPosHigh;
  uniform vec3 uCameraPosLow;

  attribute vec3 posLow;
  attribute vec3 color;
  varying vec3 vColor;

  void main() {
    vColor = color;

    // Double-Single (DSFUN) \u306B\u3088\u308B\u5B8C\u5168\u500D\u7CBE\u5EA6\u30AB\u30E1\u30E9\u76F8\u5BFE\u5EA7\u6A19\u8A08\u7B97
    vec3 t1 = position - uCameraPosHigh;
    vec3 e = t1 - position;
    vec3 t2 = ((-uCameraPosHigh - e) + (position - (t1 - e))) + posLow - uCameraPosLow;
    vec3 relPos = t1 + t2;

    // \u30AB\u30E1\u30E9\u306E\u8996\u7DDA\u7A7A\u9593\uFF08View Space\uFF09\u3078\u6B63\u78BA\u306B\u6295\u5F71
    vec3 viewPos = uViewRotation * relPos;
    gl_Position = projectionMatrix * vec4(viewPos, 1.0);
  }
`,tv=`
  varying vec3 vColor;
  void main() {
    gl_FragColor = vec4(vColor, 1.0);
  }
`;function ia(){return new Wt({uniforms:{uViewRotation:{value:new Ut},uCameraPosHigh:{value:new A},uCameraPosLow:{value:new A}},vertexShader:Qg,fragmentShader:tv,transparent:!0,blending:ae,depthWrite:!1})}function sa(i,t=new Q(4877186)){let e=i.length,n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*3),a=t.r*.15,o=t.g*.15,l=t.b*.15;for(let h=0;h<e;h++){let u=i[h],d=Math.fround(u.x),p=Math.fround(u.y),g=Math.fround(u.z);n[h*3]=d,n[h*3+1]=p,n[h*3+2]=g,s[h*3]=u.x-d,s[h*3+1]=u.y-p,s[h*3+2]=u.z-g,r[h*3]=a,r[h*3+1]=o,r[h*3+2]=l}let c=new Ft;return c.setAttribute("position",new wt(n,3)),c.setAttribute("posLow",new wt(s,3)),c.setAttribute("color",new wt(r,3)),c.userData={rawPoints:i},c}function os(i,t){if(!i||!i.uniforms||!t)return;let e=t.position.x,n=t.position.y,s=t.position.z,r=Math.fround(e),a=Math.fround(n),o=Math.fround(s);i.uniforms.uCameraPosHigh.value.set(r,a,o),i.uniforms.uCameraPosLow.value.set(e-r,n-a,s-o);let l=t.matrixWorldInverse.elements;i.uniforms.uViewRotation.value.set(l[0],l[4],l[8],l[1],l[5],l[9],l[2],l[6],l[10])}var ev=14400,tu=1440;function nv(i){switch(i){case"mercury":return Lh();case"venus":return Dh();case"earth":return Uh();case"mars":return Bh();case"jupiter":return kh();case"saturn":return zh();case"uranus":return Vh();case"neptune":return Wh();case"pluto":return Xh();default:return null}}function iv(i){let t=new je(i,64,64),e=t.attributes.position,n=new A;for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s);let r=n.length();if(r===0)continue;let a=Math.asin(Math.max(-1,Math.min(1,n.y/r))),o=Math.atan2(n.z,n.x),l=1-.05*Math.pow(Math.sin(a),2),h=Math.exp(-Math.pow(a/.16,2)),u=1+.15*Math.sin(o*12)*Math.cos(o*5),d=i*.12,p=i*l+h*d*u;n.normalize().multiplyScalar(p),e.setXYZ(s,n.x,n.y,n.z)}return t.computeVertexNormals(),t}function sv(i,t=.25){let e=new je(i,32,32),n=e.attributes.position,s=new A;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let a=s.length();if(a===0)continue;let o=Math.asin(Math.max(-1,Math.min(1,s.y/a))),l=Math.atan2(s.z,s.x),c=1+.28*Math.cos(l*2)-.18*Math.pow(Math.sin(o),2),h=1+t*(Math.sin(l*3+o*2)*.5+Math.cos(l*5-o*4)*.3);s.normalize().multiplyScalar(i*c*h),n.setXYZ(r,s.x,s.y,s.z)}return e.computeVertexNormals(),e}var ra=class{constructor(t,e,n=new Date){this.scene=t,this.config=e,this.planetContainer=new de,this.planetContainer.name=`planet_${e.id}`,this.planetContainer.userData={celestial:e,planetInstance:this},this.showOrbits=!0,this.tiltGroup=new de,this.tiltGroup.rotation.x=-Xt.degToRad(e.tilt||0),this.planetContainer.add(this.tiltGroup),this.initBodyMesh(),this.initAxisLine(),this.initOrbitLine(n),e.hasClouds&&this.initEarthClouds(),e.hasRings&&this.initSaturnRings(),e.hasThinRings&&this.initUranusRings(),e.satellites&&this.initSatellites(n),this.scene.add(this.planetContainer),this.updatePositionForDate(n)}initBodyMesh(){let t=rs(this.config.color||8947848),e=new je(this.config.radius,64,64),n=new En({map:t,color:16777215,roughness:.9,metalness:0});n.customProgramCacheKey=()=>`planet_mat_${this.config.id}`;let s=this.config.satellites&&this.config.satellites.length>0,r=this.config.id==="saturn"&&this.config.hasRings,a=this.config.id==="earth";this.planetCenterUniform={value:new A(0,0,0)},a&&(this.earthNightLightsTexture=rs(0,0),this.earthNightLightsUniform={value:this.earthNightLightsTexture}),s&&(this.satelliteShadowUniforms={uShadowPos:{value:new A(0,0,0)},uShadowRadius:{value:0},uHasShadow:{value:0}}),r&&(this.saturnRingTexture=null,this.ringShadowBodyUniforms={uRingShadow:{value:1},uPlanetCenter:this.planetCenterUniform,uRingNormal:{value:new A(0,1,0)},uRingInnerRadius:{value:this.config.ringInnerRadius},uRingOuterRadius:{value:this.config.ringOuterRadius}}),Hn.enqueue(`body_${this.config.id}`,()=>{let o=nv(this.config.id);if(o&&(n.map=o,n.needsUpdate=!0),a){let l=Nh();this.earthNightLightsTexture=l,this.earthNightLightsUniform&&(this.earthNightLightsUniform.value=l)}}),n.onBeforeCompile=o=>{o.uniforms.uPlanetCenter=this.planetCenterUniform,a&&this.earthNightLightsUniform&&(o.uniforms.uNightLightsMap=this.earthNightLightsUniform),s&&(o.uniforms.uShadowPos=this.satelliteShadowUniforms.uShadowPos,o.uniforms.uShadowRadius=this.satelliteShadowUniforms.uShadowRadius,o.uniforms.uHasShadow=this.satelliteShadowUniforms.uHasShadow),r&&(o.uniforms.uRingShadow=this.ringShadowBodyUniforms.uRingShadow,o.uniforms.uRingNormal=this.ringShadowBodyUniforms.uRingNormal,o.uniforms.uRingInnerRadius=this.ringShadowBodyUniforms.uRingInnerRadius,o.uniforms.uRingOuterRadius=this.ringShadowBodyUniforms.uRingOuterRadius),o.vertexShader=`
        varying vec3 vWorldPosition;
        varying vec3 vPlanetNormalWorld;
        varying vec2 vPlanetUv;
        ${o.vertexShader}
      `.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vPlanetNormalWorld = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
         vPlanetUv = uv;`);let l="";a?l+=`
          vec3 surfaceNorm = normalize(vPlanetNormalWorld);
          vec3 toSunDir = normalize(-vWorldPosition);
          float nightDot = dot(surfaceNorm, toSunDir);
          
          if (nightDot < 0.05) {
            // 1. \u90FD\u5E02\u5149\u306E\u30C8\u30EF\u30A4\u30E9\u30A4\u30C8\u9077\u79FB\uFF08\u5883\u754C\u4ED8\u8FD1\u3067\u306F\u76EE\u7ACB\u305F\u305A\u3001\u591C\u304C\u6DF1\u307E\u308B\u306B\u3064\u308C\u3066\u3046\u3063\u3059\u3089\u70B9\u706F\uFF09
            // \u663C\u591C\u306E\u5883\u754C\u7DDA\u3092\u66D6\u6627\u306B\u305B\u305A\u3001\u5883\u754C\u8FD1\u508D(-0.01\u301C-0.28)\u3067\u6ED1\u3089\u304B\u306B\u30D5\u30A7\u30FC\u30C9
            float nightFactor = smoothstep(0.00, -0.28, nightDot);
            vec4 nightLight = texture2D(uNightLightsMap, vPlanetUv);
            
            // \u5B87\u5B99\u304B\u3089\u898B\u305F\u6975\u3081\u3066\u63A7\u3048\u3081\u3067\u7E4A\u7D30\u306A\u90FD\u5E02\u5149\uFF08\u843D\u3061\u7740\u3044\u305F\u30A2\u30F3\u30D0\u30FC\u30B4\u30FC\u30EB\u30C9\u30FB\u3054\u304F\u6DE1\u3044\u5FAE\u5149\uFF09
            vec3 cityLightColor = nightLight.rgb * vec3(1.06, 0.88, 0.65);
            gl_FragColor.rgb += cityLightColor * nightFactor * 0.055;

            // 2. \u591C\u5074\u306E\u4F4D\u7F6E\u306B\u5FDC\u3058\u305F\u6ED1\u3089\u304B\u306A\u74B0\u5883\u30B0\u30E9\u30C7\u30FC\u30B7\u30E7\u30F3
            // \u663C\u3068\u306E\u5883\u754C\u4ED8\u8FD1\uFF08\u5915\u66AE\u308C\u30FB\u8584\u660E\uFF09\u307B\u3069\u660E\u308B\u304F\u5730\u5F62\u304C\u660E\u77AD\u306B\u898B\u3048\u3001\u771F\u591C\u4E2D\u306B\u5411\u3051\u3066\u81EA\u7136\u306B\u6DF1\u307F\u306E\u3042\u308B\u591C\u3078\u79FB\u884C
            // \u6E1B\u8870\u7387\u3092\u6700\u5927\u3067\u3082\u7D0424%\u306B\u6291\u3048\u3001\u591C\u5074\u5168\u4F53\u3067\u5730\u5F62\u30FB\u6D77\u6D0B\u304C\u306F\u3063\u304D\u308A\u3068\u8996\u8A8D\u3067\u304D\u308B\u660E\u308B\u3055\u3092\u7DAD\u6301
            float darkFactor = smoothstep(0.00, -0.60, nightDot);
            gl_FragColor.rgb *= (1.0 - darkFactor * 0.24);

            // 3. \u591C\u5074\u306E\u5730\u8868\u30FB\u6D77\u6D0B\u306E\u8996\u8A8D\u6027\u3092\u9AD8\u3081\u308B\u5FAE\u5F31\u306A\u30A2\u30F3\u30D3\u30A8\u30F3\u30C8\u5E95\u4E0A\u3052\uFF08\u6F14\u51FA\u7528\uFF09
            // \u6F06\u9ED2\u306B\u6C88\u307E\u305A\u3001\u6697\u3044\u85CD\u8272\u306E\u6D77\u3068\u5927\u9678\u306E\u30B7\u30EB\u30A8\u30C3\u30C8\u304C\u4E0A\u54C1\u306B\u7F8E\u3057\u304F\u6D6E\u304B\u3073\u4E0A\u304C\u308B
            gl_FragColor.rgb += gl_FragColor.rgb * 0.08 * (1.0 - darkFactor * 0.5);
          }
        `:l+=`
          vec3 surfaceNorm = normalize(vPlanetNormalWorld);
          vec3 toSunDir = normalize(-vWorldPosition);
          float nightDot = dot(surfaceNorm, toSunDir);
          if (nightDot < 0.08) {
            // \u663C\u591C\u5883\u754C\uFF08\u30BF\u30FC\u30DF\u30CD\u30FC\u30BF\u30FC\uFF09\u304B\u3089\u591C\u5074\u3078\u304B\u3051\u3066\u7D0472%\u6E1B\u8870\u3057\u3001\u6DF1\u3044\u5B87\u5B99\u306E\u9670\u5F71\u3092\u6F14\u51FA
            float nightFactor = 1.0 - smoothstep(-0.12, 0.08, nightDot);
            gl_FragColor.rgb *= (1.0 - nightFactor * 0.72);
          }
        `,s&&(l+=`
         if (uHasShadow > 0.5) {
           float distToShadow = length(vWorldPosition - uShadowPos);
           if (distToShadow < uShadowRadius) {
             // \u7269\u7406\u7684\u306B\u6B63\u78BA\u306A\u672C\u5F71\uFF08\u885B\u661F\u30B5\u30A4\u30BA\u3068\u540C\u7B49\uFF09\u3068\u3054\u304F\u308F\u305A\u304B\u306A\u534A\u5F71\u30D5\u30A7\u30FC\u30C9
             float umbraR = uShadowRadius * 0.8;
             float shadowFactor = smoothstep(uShadowRadius, umbraR, distToShadow);
             gl_FragColor.rgb *= (1.0 - shadowFactor * 0.88);
           }
         }
        `),r&&(l+=`
           if (uRingShadow > 0.5) {
             // \u592A\u967D(0,0,0) -> \u8868\u9762\u30D4\u30AF\u30BB\u30EB\u3078\u306E\u7269\u7406\u5149\u7DDA\uFF08\u885B\u661F\u30B7\u30E3\u30C9\u30A6\u3068\u5B8C\u5168\u306B\u540C\u4E00\uFF09
             vec3 rayDir = normalize(vWorldPosition);
             vec3 relPos = vWorldPosition - uPlanetCenter;
             vec3 N = normalize(uRingNormal);
             
             float dotRayN = dot(rayDir, N);
             float dotRelN = dot(relPos, N);
             
             // \u592A\u967D\u5149\u7DDA\u304C\u30EA\u30F3\u30B0\u5E73\u9762\u306B\u307B\u307C\u5E73\u884C\u306A\u5834\u5408\u306F\u30BC\u30ED\u9664\u7B97\u30AC\u30FC\u30C9
             // \uFF08abs(dotRayN) \u304C\u5C0F\u3055\u3044\u307B\u3069\u5F71\u306F\u8D64\u9053\u4ED8\u8FD1\u306B\u7D30\u304F\u6295\u5F71\u3055\u308C\u30010\u3067\u6D88\u5931\uFF09
             if (abs(dotRayN) > 0.001) {
               // \u7269\u7406\u7684\u306B\u6B63\u78BA\u306A\u30EC\u30A4-\u5E73\u9762\u4EA4\u5DEE: \u8868\u9762\u70B9\u304B\u3089\u592A\u967D\u65B9\u5411\u3078\u9006\u8FFD\u8DE1\u3057\u30EA\u30F3\u30B0\u9762\u3068\u306E\u4EA4\u70B9\u3092\u6C42\u3081\u308B
               float t = dotRelN / dotRayN;
               if (t > 0.0) {
                 vec3 hitRel = relPos - rayDir * t;
                 float dist = length(hitRel);
                 
                 if (dist >= uRingInnerRadius && dist <= uRingOuterRadius) {
                   float ringU = (dist - uRingInnerRadius) / (uRingOuterRadius - uRingInnerRadius);
                   
                   // \u89E3\u6790\u7684\u30EA\u30F3\u30B0\u5149\u5B66\u6FC3\u5EA6\uFF08NASA\u30AB\u30C3\u30B7\u30FC\u30CB\u63A2\u67FB\u6A5F\u30C7\u30FC\u30BF\u6E96\u62E0\u30FB\u7121\u9650\u89E3\u50CF\u5EA6\uFF09
                   float ringOpacity = 0.0;
                   if (ringU < 0.04) {
                     // D\u74B0
                     ringOpacity = 0.05 * smoothstep(0.005, 0.04, ringU);
                   } else if (ringU < 0.315) {
                     // C\u74B0 (\u534A\u900F\u660E\u30AF\u30EC\u30FC\u30D7\u74B0: 77,100km \u301C 92,000km)
                     float cFade = smoothstep(0.04, 0.08, ringU) * (1.0 - smoothstep(0.30, 0.315, ringU));
                     ringOpacity = (0.38 + (ringU - 0.04) * 0.50) * cFade;
                     if (ringU > 0.108 && ringU < 0.122) ringOpacity *= 0.10; // \u30B3\u30ED\u30F3\u30DC\u306E\u9593\u9699
                     if (ringU > 0.196 && ringU < 0.208) ringOpacity *= 0.10; // \u30DE\u30C3\u30AF\u30B9\u30A6\u30A7\u30EB\u306E\u9593\u9699
                     if (ringU > 0.231 && ringU < 0.241) ringOpacity *= 0.15; // \u30DC\u30F3\u30C9\u306E\u9593\u9699
                     ringOpacity += sin(ringU * 600.0) * 0.03;
                     ringOpacity = clamp(ringOpacity, 0.0, 0.65);
                   } else if (ringU < 0.675) {
                     // B\u74B0 (\u6700\u5927\u4E3B\u74B0\u30FB\u6700\u3082\u9AD8\u5BC6\u5EA6\u3067\u6697\u3044\u672C\u5F71: 92,000km \u301C 117,500km)
                     float bProg = (ringU - 0.315) / (0.675 - 0.315);
                     float bFade = smoothstep(0.315, 0.33, ringU) * (1.0 - smoothstep(0.665, 0.675, ringU));
                     ringOpacity = (0.95 + sin(bProg * 3.14159) * 0.04) * bFade;
                     ringOpacity += sin(ringU * 800.0) * 0.03 + sin(ringU * 2400.0) * 0.02;
                     ringOpacity = clamp(ringOpacity, 0.0, 0.99);
                   } else if (ringU < 0.728) {
                     // \u30AB\u30C3\u30B7\u30FC\u30CB\u306E\u9593\u9699 (Cassini Division: \u5E454,800km\u306E\u5149\u629C\u3051\u7A7A\u9699)
                     float cProg = (ringU - 0.675) / (0.728 - 0.675);
                     ringOpacity = 0.02 + sin(cProg * 3.14159 * 2.0) * 0.015;
                     ringOpacity = clamp(ringOpacity, 0.0, 0.06);
                   } else if (ringU < 0.975) {
                     // A\u74B0 (\u5916\u5074\u4E3B\u74B0: 122,200km \u301C 136,800km)
                     float aFade = smoothstep(0.728, 0.742, ringU) * (1.0 - smoothstep(0.965, 0.975, ringU));
                     ringOpacity = (0.88 + sin(ringU * 900.0) * 0.03) * aFade;
                     if (ringU > 0.876 && ringU < 0.894) ringOpacity = 0.02; // \u30A8\u30F3\u30B1\u306E\u9593\u9699
                     if (ringU > 0.956 && ringU < 0.965) ringOpacity = 0.02; // \u30AD\u30FC\u30E9\u30FC\u306E\u9593\u9699
                     ringOpacity = clamp(ringOpacity, 0.0, 0.94);
                   } else if (ringU < 0.995) {
                     // F\u74B0 (\u6700\u5916\u5468\u7D30\u74B0)
                     float fProg = (ringU - 0.986) / (0.995 - 0.986);
                     if (fProg > 0.0 && fProg < 1.0) {
                       ringOpacity = sin(fProg * 3.14159) * 0.35;
                     }
                   }

                   if (ringOpacity > 0.01) {
                     // \u8868\u9762\u6CD5\u7DDA\u3068\u592A\u967D\u65B9\u5411\u306E\u5185\u7A4D\u304B\u3089\u3001\u592A\u967D\u5149\u304C\u5F53\u305F\u3063\u3066\u3044\u308B\u663C\u5074\u306E\u307F\u306B\u5F71\u3092\u9069\u7528
                     vec3 surfaceNormal = normalize(relPos);
                     vec3 toSun = normalize(-vWorldPosition);
                     float sunDot = dot(surfaceNormal, toSun);
                     if (sunDot > 0.0) {
                       float dayFactor = smoothstep(0.0, 0.12, sunDot);
                       // \u592A\u967D\u5149\u306E\u30EA\u30F3\u30B0\u9762\u3078\u306E\u5165\u5C04\u89D2\u304C\u6D45\u3044\u307B\u3069\u5F71\u306F\u8584\u304F\u306A\u308B\uFF08\u5149\u5B66\u7684\u539A\u307F\u5897\u5927 \u2192 \u6563\u4E71\u3067\u6E1B\u8870\uFF09
                       float grazingFade = smoothstep(0.0, 0.08, abs(dotRayN));

                       // 1. \u571F\u661F\u5927\u6C17\u306B\u3088\u308B\u591A\u91CD\u6563\u4E71\u30FB\u62E1\u6563\u30B9\u30AB\u30A4\u30E9\u30A4\u30C8\u52B9\u679C\uFF08\u30A8\u30A2\u30DE\u30B9\u9577\u5927\u5316\u306B\u3088\u308B\u76F4\u9054\u5149\u306E\u6563\u4E71\uFF09
                       // \u6975\u4ED8\u8FD1\u3084\u6D45\u3044\u5165\u5C04\u89D2\u3067\u306F\u76F4\u9054\u5149\u304C\u539A\u3044\u5927\u6C17\u5C64\u3067\u6563\u4E71\u3055\u308C\u5168\u65B9\u4F4D\u30B9\u30AB\u30A4\u30E9\u30A4\u30C8\u304C\u652F\u914D\u7684\u306B\u306A\u308B\u305F\u3081\u5F71\u306E\u30B3\u30F3\u30C8\u30E9\u30B9\u30C8\u304C\u307B\u307C\u6D88\u6EC5\u3059\u308B
                       float atmosDirectRatio = smoothstep(0.02, 0.32, sunDot);

                       // 2. \u7269\u7406\u7684\u8DDD\u96E2\u6E1B\u8870\uFF08\u592A\u967D\u306E\u6709\u9650\u8996\u76F4\u5F84\u306B\u3088\u308B\u534A\u5F71\u62E1\u6563 \uFF0B \u9577\u5149\u8DEF\u306B\u3088\u308B\u672C\u5F71\u6D88\u5931\uFF09
                       // \u30EA\u30F3\u30B0\u9762\u304B\u3089\u6295\u5F71\u5148\u8868\u9762\u307E\u3067\u306E\u8DDD\u96E2\u304C\u9060\u3044\uFF08\u6975\u4ED8\u8FD1\uFF09\u307B\u3069\u534A\u5F71\u304C\u5E83\u304C\u308A\u3001\u5F71\u306F\u62E1\u6563\u3057\u3066\u307B\u307C\u898B\u3048\u306A\u304F\u306A\u308B
                       float shadowDist = length(relPos - hitRel);
                       float normDist = shadowDist / uRingInnerRadius;
                       float distanceFade = smoothstep(2.4, 0.5, normDist);
                       distanceFade = mix(0.02, 1.0, distanceFade);

                       // \u6C37\u7C92\u5B50\u9593\u306E\u5FAE\u7D30\u306A\u900F\u904E\u6563\u4E71\u5149\u30FB\u5927\u6C17\u30B9\u30AB\u30A4\u30E9\u30A4\u30C8\uFF08\u6700\u5927\u906E\u5149\u7387\u7D0492%\uFF09
                       float maxOcclusion = 0.92;
                       float shadowIntensity = ringOpacity * maxOcclusion * dayFactor * grazingFade * atmosDirectRatio * distanceFade;
                       gl_FragColor.rgb *= (1.0 - shadowIntensity);
                     }
                   }
                 }
               }
             }
           }
          `),o.fragmentShader=`
          uniform vec3 uPlanetCenter;
          ${a?`
          uniform sampler2D uNightLightsMap;
          `:""}
          ${s?`
          uniform vec3 uShadowPos;
          uniform float uShadowRadius;
          uniform float uHasShadow;
          `:""}
          ${r?`
          uniform float uRingShadow;
          uniform vec3 uRingNormal;
          uniform float uRingInnerRadius;
          uniform float uRingOuterRadius;
          `:""}
          varying vec3 vWorldPosition;
          varying vec3 vPlanetNormalWorld;
          varying vec2 vPlanetUv;
          ${o.fragmentShader}
        `.replace("#include <dithering_fragment>",`#include <dithering_fragment>
           ${l}`)},this.bodyMesh=new le(e,n),this.bodyMesh.name=`mesh_${this.config.id}`,this.bodyMesh.userData={celestial:this.config,planetInstance:this},this.tiltGroup.add(this.bodyMesh)}initAxisLine(){let t=this.config.radius,e=[new A(0,t,0),new A(0,t*1.5,0),new A(0,-t,0),new A(0,-t*1.5,0)],n=new Ft().setFromPoints(e),s=new fn({color:new Q(13751771),transparent:!0,opacity:.15,blending:We});this.axisLine=new pn(n,s),this.axisLine.name=`axis_${this.config.id}`,this.tiltGroup.add(this.axisLine)}initEarthClouds(){let t=rs(16777215,0),e=new je(this.config.radius*1.015,64,64);this.cloudMat=new En({map:t,transparent:!0,opacity:.7,roughness:.9,metalness:0,blending:We,depthWrite:!1}),this.cloudMesh=new le(e,this.cloudMat),this.tiltGroup.add(this.cloudMesh),Hn.enqueue("cloud_earth",()=>{let n=Oh();this.cloudMat.map=n,this.cloudMat.needsUpdate=!0})}initSaturnRings(){let t=this.config.ringInnerRadius,e=this.config.ringOuterRadius,n=new Is(t,e,256),s=n.attributes.position,r=n.attributes.uv;for(let l=0;l<s.count;l++){let c=s.getX(l),h=s.getY(l),d=(Math.sqrt(c*c+h*h)-t)/(e-t);r.setXY(l,d,.5)}r.needsUpdate=!0;let a=rs(13286036,.85),o=new En({map:a,side:He,transparent:!0,opacity:.95,roughness:.9,metalness:0});o.customProgramCacheKey=()=>"saturn_ring_mat",this.ringShadowUniforms={uPlanetCenter:{value:new A(0,0,0)},uSunDir:{value:new A(1,0,0)},uPlanetRadius:{value:this.config.radius}},o.onBeforeCompile=l=>{l.uniforms.uPlanetCenter=this.ringShadowUniforms.uPlanetCenter,l.uniforms.uSunDir=this.ringShadowUniforms.uSunDir,l.uniforms.uPlanetRadius=this.ringShadowUniforms.uPlanetRadius,l.vertexShader=`
        varying vec3 vRingWorldPos;
        ${l.vertexShader}
      `.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vRingWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),l.fragmentShader=`
        uniform vec3 uPlanetCenter;
        uniform vec3 uSunDir;
        uniform float uPlanetRadius;
        varying vec3 vRingWorldPos;
        ${l.fragmentShader}
      `.replace("#include <dithering_fragment>",`#include <dithering_fragment>
         // \u571F\u661F\u4E2D\u5FC3\u304B\u3089\u306E\u76F8\u5BFE\u4F4D\u7F6E\u30D9\u30AF\u30C8\u30EB
         vec3 relPos = vRingWorldPos - uPlanetCenter;
         vec3 toSun = normalize(uSunDir);
         // \u592A\u967D\u304B\u3089\u571F\u661F\u3078\u306E\u5149\u7DDA\u9032\u884C\u65B9\u5411\uFF08\u571F\u661F\u306E\u591C\u5074\u30FB\u80CC\u5F8C\u306E\u307F proj > 0.0\uFF09
         float proj = dot(relPos, -toSun);
         if (proj > 0.0) {
           vec3 perp = relPos - (-toSun * proj);
           float distFromAxis = length(perp);
           if (distFromAxis < uPlanetRadius * 1.02) {
             float shadow = smoothstep(uPlanetRadius * 1.02, uPlanetRadius * 0.95, distFromAxis);
             // \u5F71\u306E\u90E8\u5206\u3067\u3082\u8F2A\u306E\u5B58\u5728\u3084\u5FAE\u7D30\u30EA\u30F3\u30B0\u30EC\u30C3\u30C8\u304C\u3046\u3063\u3059\u3089\u3068\u7F8E\u3057\u304F\u8996\u8A8D\u3067\u304D\u308B\u3088\u3046\u306B\u7D0412%\u306E\u660E\u308B\u3055\u3092\u6B8B\u3059
             float shadowFactor = shadow * 0.88;
             gl_FragColor.rgb *= (1.0 - shadowFactor);
           }
         }`)},this.ringMesh=new le(n,o),this.ringMesh.rotation.x=Math.PI/2,this.tiltGroup.add(this.ringMesh),Hn.enqueue("ring_saturn",()=>{let l=Hh();this.saturnRingTexture=l,o.map=l,o.needsUpdate=!0})}initUranusRings(){let t=this.config.ringInnerRadius,e=this.config.ringOuterRadius,n=new Is(t,e,128),s=n.attributes.position,r=n.attributes.uv;for(let l=0;l<s.count;l++){let c=s.getX(l),h=s.getY(l),d=(Math.sqrt(c*c+h*h)-t)/(e-t);r.setXY(l,d,.5)}r.needsUpdate=!0;let a=rs(8960972,.6),o=new En({map:a,side:He,transparent:!0,opacity:.85,roughness:.98,metalness:0});this.thinRingMesh=new le(n,o),this.thinRingMesh.rotation.x=Math.PI/2,this.tiltGroup.add(this.thinRingMesh),Hn.enqueue("ring_uranus",()=>{let l=Gh();o.map=l,o.needsUpdate=!0})}initSatellites(t=new Date){this.moons=[];for(let e of this.config.satellites){let n=new de;n.name=`satellite_group_${e.id}`;let s;e.id==="iapetus"?s=iv(e.radius):e.id==="phobos"||e.id==="deimos"?s=sv(e.radius,e.id==="phobos"?.22:.14):e.id==="moon"?s=new je(e.radius,64,64):s=new je(e.radius,32,32);let r=new En({color:new Q(e.color||13421772),roughness:e.id==="enceladus"?.65:.92,metalness:0}),a=()=>{let x=Yh(e);x&&(r.map=x,r.color.set(16777215));let C=qh(e);C&&(r.bumpMap=C,r.bumpScale=e.id==="moon"?.015:.01);let E=Zh(e);E&&(r.normalMap=E,r.normalScale=new ct(.65,.65)),r.needsUpdate=!0};e.id==="moon"?Hn.enqueue(`sat_${e.id}`,a):Hn.registerLazy(`sat_${e.id}`,a);let o=new le(s,r);o.name=`mesh_${e.id}`,o.userData={celestial:e,isSatellite:!0,parentPlanet:this};let c=Nl(e,t,tu).map(x=>new A(x.x,x.y,x.z)),h=new Ft().setFromPoints(c),u=new Float32Array(c.length*3),d=new Q(e.orbitColor||6583435);for(let x=0;x<c.length;x++)u[x*3]=d.r*.15,u[x*3+1]=d.g*.15,u[x*3+2]=d.b*.15;h.setAttribute("color",new wt(u,3));let p=new fn({vertexColors:!0,transparent:!0,blending:ae}),g=new ni(h,p);g.name=`orbit_${e.id}`;let v=e.radius,m=[new A(0,v,0),new A(0,v*1.5,0),new A(0,-v,0),new A(0,-v*1.5,0)],f=new Ft().setFromPoints(m),y=new fn({color:new Q(13751771),transparent:!0,opacity:.15,blending:We}),_=new pn(f,y);o.add(_),n.add(g),n.add(o),e.id==="moon"?this.planetContainer.add(n):this.tiltGroup.add(n),this.moons.push({config:e,group:n,mesh:o,orbitLine:g,axisLine:_,baseColor:d})}}initOrbitLine(t=new Date){let n=na(this.config.id,t,ev).map(o=>new A(o.x*23481.07,o.y*23481.07,o.z*23481.07)),s=new Q(this.config.orbitColor||4877186);this.baseOrbitColor=s;let r=sa(n,s),a=ia();this.orbitLine=new ni(r,a),this.orbitLine.name=`orbit_${this.config.id}`,this.scene.add(this.orbitLine),this.lastOrbitYear=t.getFullYear()}updatePositionForDate(t,e=null){let n=Os(this.config.id,t),s=n.x*23481.07,r=n.y*23481.07,a=n.z*23481.07;this.planetContainer.position.set(s,r,a),this.planetCenterUniform&&this.planetCenterUniform.value.set(s,r,a);let o=new A(-s,-r,-a).normalize();if(this.ringShadowUniforms&&(this.ringShadowUniforms.uPlanetCenter.value.set(s,r,a),this.ringShadowUniforms.uSunDir.value.copy(o)),this.ringShadowBodyUniforms){this.ringShadowBodyUniforms.uPlanetCenter.value.set(s,r,a);let c=new A(0,0,1);this.ringMesh?this.ringMesh.getWorldDirection(c):c.set(0,1,0).applyEuler(this.tiltGroup.rotation),this.ringShadowBodyUniforms.uRingNormal.value.copy(c.normalize())}if(this.config.id==="earth"&&this.bodyMesh){let c=Qh(t);this.bodyMesh.rotation.y=c,this.cloudMesh&&(this.cloudMesh.rotation.y=c*1.04)}if(this.orbitLine&&this.orbitLine.geometry&&this.orbitLine.material&&(e&&os(this.orbitLine.material,e),this.showOrbits&&e)){let c=this.orbitLine.geometry.attributes.color,h=this.orbitLine.geometry.userData?this.orbitLine.geometry.userData.rawPoints:null;if(c&&c.array&&h){let u=c.array,d=h.length,p=e.position.x,g=e.position.y,v=e.position.z,m=Math.hypot(p,g,v),f=Math.max(20,m*.45),_=1/(Math.max(f+100,m*1.75)-f),x=this.baseOrbitColor?this.baseOrbitColor.r:.3,C=this.baseOrbitColor?this.baseOrbitColor.g:.45,E=this.baseOrbitColor?this.baseOrbitColor.b:.6;for(let w=0;w<d;w++){let I=h[w],S=Math.hypot(I.x-p,I.y-g,I.z-v),M=Xt.clamp((S-f)*_,0,1),R=.06+.4*Math.pow(1-M,1.8);u[w*3]=x*R,u[w*3+1]=C*R,u[w*3+2]=E*R}c.needsUpdate=!0}}if(this.moons&&this.showOrbits&&e){let c=e.position,h=new A(s,r,a),u=c.distanceTo(h);for(let d of this.moons)if(d.orbitLine&&d.orbitLine.geometry){let p=d.orbitLine.geometry.attributes.color;if(p&&p.array){let g=Math.max(d.config.distance||30,this.config.radius*2),v=1-Xt.smoothstep(u,g*2.5,g*16),m=.025,y=m+(.2-m)*Math.pow(v,1.4),_=d.baseColor?d.baseColor.r:.8,x=d.baseColor?d.baseColor.g:.85,C=d.baseColor?d.baseColor.b:.9,E=Math.max(_,x,C,.01),w=_/E*.92,I=x/E*.95,S=C/E*1;for(let M=0;M<p.count;M++)p.array[M*3]=w*y,p.array[M*3+1]=I*y,p.array[M*3+2]=S*y;p.needsUpdate=!0}}}let l=null;if(this.moons){let c=new A(s,r,a),h=this.config.radius;for(let u of this.moons){let d=jh(u.config,t);u.mesh.position.set(d.x,d.y,d.z);let p=new A(-d.x,-d.y,-d.z).normalize(),g=new A(0,1,0),v=new A().crossVectors(g,p).normalize(),m=new A().crossVectors(p,v).normalize(),f=v.clone().negate(),y=new re().makeBasis(p,m,f);if(u.mesh.quaternion.setFromRotationMatrix(y),u.config.id==="moon"&&u.orbitLine&&u.orbitLine.geometry){let _=Nl(u.config,t,tu),x=u.orbitLine.geometry.attributes.position;if(x&&x.array){let C=x.array,E=Math.min(_.length,x.count);for(let w=0;w<E;w++)C[w*3]=_[w].x,C[w*3+1]=_[w].y,C[w*3+2]=_[w].z;x.needsUpdate=!0,u.orbitLine.geometry.computeBoundingSphere()}}if(!l){let _=new A;u.mesh.getWorldPosition(_);let x=_.clone().normalize(),C=_.clone().sub(c),E=x.dot(x),w=2*C.dot(x),I=C.dot(C)-h*h,S=w*w-4*E*I;if(S>=0){let M=(-w-Math.sqrt(S))/(2*E);if(M>0){let R=_.clone().add(x.clone().multiplyScalar(M)),z=u.config.radius*1.05;l={pos:R,radius:z}}}}}}this.satelliteShadowUniforms&&(l?(this.satelliteShadowUniforms.uShadowPos.value.copy(l.pos),this.satelliteShadowUniforms.uShadowRadius.value=l.radius,this.satelliteShadowUniforms.uHasShadow.value=1):this.satelliteShadowUniforms.uHasShadow.value=0)}update(t,e,n,s=null){if(this.updatePositionForDate(t,s),this.config.id!=="earth"){let a=Math.PI*2/86164*(this.config.rotationSpeed/.02)*n*e;this.bodyMesh.rotation.y+=a}}setOrbitVisibility(t){this.showOrbits=t,this.orbitLine&&(this.orbitLine.visible=t),this.axisLine&&(this.axisLine.visible=t),this.moons&&this.moons.forEach(e=>{e.orbitLine&&(e.orbitLine.visible=t),e.axisLine&&(e.axisLine.visible=t)})}getWorldPosition(t=new A){return this.planetContainer.getWorldPosition(t)}getSatelliteWorldPosition(t,e=new A){if(!this.moons)return e;let n=this.moons.find(s=>s.config.id===t);return n&&n.mesh?n.mesh.getWorldPosition(e):e}updateCamera(t){this.orbitLine&&this.orbitLine.material&&os(this.orbitLine.material,t)}};var rv=28800,aa=class{constructor(t,e,n){this.scene=t,this.config=e,this.initialDate=n,this.cometContainer=new de,this.cometContainer.name=`comet_${e.id}`,this.scene.add(this.cometContainer),this.elapsedTime=0,this.initBody(),this.initTails(),this.initOrbitLine(n),this.updatePositionForDate(n)}initBody(){let t=new Or(this.config.radius*2,1),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=new A().fromBufferAttribute(e,s),a=1+Math.sin(r.x*5)*Math.cos(r.y*5)*Math.sin(r.z*5)*.25;r.multiplyScalar(a),e.setXYZ(s,r.x,r.y,r.z)}t.computeVertexNormals();let n=new En({color:3359061,roughness:.95,metalness:.05});this.nucleusMesh=new le(t,n),this.cometContainer.add(this.nucleusMesh)}createLogTailGeometry(t=36,e=64){let n=(e+1)*(t+1),s=new Float32Array(n*3),r=[],a=0;for(let c=0;c<=e;c++){let h=c/e;for(let u=0;u<=t;u++){let d=u/t*Math.PI*2;s[a++]=Math.cos(d),s[a++]=Math.sin(d),s[a++]=h}}let o=t+1;for(let c=0;c<e;c++)for(let h=0;h<t;h++){let u=c*o+h,d=u+1,p=(c+1)*o+h,g=p+1;r.push(u,p,d),r.push(d,p,g)}let l=new Ft;return l.setAttribute("position",new wt(s,3)),l.setIndex(r),l}createLogTailMaterial({headRadius:t,spreadSlope:e,curveFactor:n,coreColor:s,tailColor:r,opacityScale:a,streakStrength:o}){return new Wt({uniforms:{uAlpha:{value:0},uLength:{value:1},uTime:{value:0},uHeadRadius:{value:t},uSpreadSlope:{value:e},uCurveFactor:{value:n},uCoreColor:{value:new Q(s)},uTailColor:{value:new Q(r)},uOpacityScale:{value:a},uStreakStrength:{value:o}},vertexShader:`
        uniform float uLength;
        uniform float uTime;
        uniform float uHeadRadius;
        uniform float uSpreadSlope;
        uniform float uCurveFactor;
        varying float vU;
        varying float vAngle;
        varying vec3 vNormal;
        varying vec3 vViewPos;

        void main() {
          float ca = position.x;
          float sa = position.y;
          float u = position.z;
          vU = u;
          vAngle = atan(sa, ca);

          const float uHead = 0.09;
          float z = 0.0;
          float r = uHeadRadius;
          float curveX = 0.0;
          vec3 localNormal = vec3(ca, sa, 0.0);

          if (u < uHead) {
            // \u592A\u967D\u5074\u306E\u6ED1\u3089\u304B\u306A\u653E\u7269\u9762\u30D8\u30C3\u30C9\uFF08\u7403\u4F53\u3067\u306F\u306A\u304F\u5C3E\u3068\u4E00\u4F53\u5316\u3057\u305F\u6D99\u6EF4\u72B6\u306E\u6839\u5143\uFF09
            float t = u / uHead;
            float back = 1.0 - t;
            z = -uHeadRadius * back;
            r = uHeadRadius * sqrt(max(0.0001, 1.0 - back * back));
            localNormal = normalize(vec3(ca * max(r / uHeadRadius, 0.01), sa * max(r / uHeadRadius, 0.01), -back));
          } else {
            // \u5F57\u661F\u6838\u304B\u3089\u5C3E\u306E\u5148\u7AEF\u307E\u3067\u5BFE\u6570\u30B9\u30B1\u30FC\u30EB\u3067\u5C55\u958B\uFF08\u81F3\u8FD1\u30BA\u30FC\u30E0\u3067\u3082\u9060\u666F\u3067\u3082\u9014\u5207\u308C\u306A\u3044\uFF09
            float s = (u - uHead) / (1.0 - uHead);
            float ratio = max(20.0, uLength / max(uHeadRadius, 0.0001));
            z = uHeadRadius * (pow(ratio, s) - 1.0);
            r = uHeadRadius + z * uSpreadSlope;
            // \u8ECC\u9053\u9045\u308C\u306B\u3088\u308B\u81EA\u7136\u306A\u6E7E\u66F2\uFF08\u30C0\u30B9\u30C8\u30C6\u30A4\u30EB\uFF09\u3068\u5FAE\u7D30\u306A\u30D7\u30E9\u30BA\u30DE\u63FA\u3089\u304E
            curveX = z * pow(s, 1.35) * uCurveFactor;
            if (uCurveFactor < 0.01) {
              curveX += sin(s * 14.0 - uTime * 1.4) * (z * 0.007);
            }
            localNormal = normalize(vec3(ca, sa, -uSpreadSlope));
          }

          vec3 pos = vec3(ca * r + curveX, sa * r, z);
          vNormal = normalize(normalMatrix * localNormal);
          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform float uAlpha;
        uniform float uTime;
        uniform vec3 uCoreColor;
        uniform vec3 uTailColor;
        uniform float uOpacityScale;
        uniform float uStreakStrength;
        varying float vU;
        varying float vAngle;
        varying vec3 vNormal;
        varying vec3 vViewPos;

        void main() {
          vec3 viewDir = normalize(vViewPos);
          vec3 n = normalize(vNormal);

          // \u5074\u9762\u30FB\u8F2A\u90ED\u3092\u8996\u7DDA\u5185\u7A4D\u3067\u5B8C\u5168\u306B\u30BD\u30D5\u30C8\u30D5\u30A7\u30FC\u30C9\uFF08\u3069\u306E\u89D2\u5EA6\u30FB\u8DDD\u96E2\u3067\u3082\u786C\u3044\u5883\u754C\u304C\u51FA\u306A\u3044\uFF09
          float edgeSoft = pow(abs(dot(viewDir, n)), 1.75);

          // \u592A\u967D\u5074\u5148\u7AEF\u304B\u3089\u6ED1\u3089\u304B\u306B\u7ACB\u3061\u4E0A\u304C\u308A\u3001\u5BFE\u6570\u8DDD\u96E2\u306B\u6CBF\u3063\u3066\u5C3E\u306E\u5148\u7AEF\u307E\u3067\u9023\u7D9A\u6E1B\u8870
          float headFade = smoothstep(0.0, 0.075, vU);
          float tailFade = pow(max(0.0, 1.0 - vU), 1.35);

          // \u30D7\u30E9\u30BA\u30DE\u30FB\u30AC\u30B9\u306E\u7B4B\u6A21\u69D8\uFF08\u30D5\u30A3\u30E9\u30E1\u30F3\u30C8\uFF09
          float streak = 1.0 - uStreakStrength * (0.5 - 0.5 * sin(vAngle * 5.0 + vU * 24.0 - uTime * 1.8) * cos(vAngle * 3.0 - vU * 14.0));

          vec3 col = mix(uCoreColor, uTailColor, smoothstep(0.06, 0.55, vU));
          float alpha = edgeSoft * headFade * tailFade * streak * uAlpha * uOpacityScale;
          if (alpha < 0.002) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,transparent:!0,blending:ae,depthWrite:!1,side:He})}initTails(){this.tailGroup=new de,this.cometContainer.add(this.tailGroup);let t=this.config.radius*2,e=this.createLogTailGeometry(36,68);this.ionPlumeMat=this.createLogTailMaterial({headRadius:t*1.45,spreadSlope:.058,curveFactor:0,coreColor:8246268,tailColor:165063,opacityScale:.24,streakStrength:.35}),this.ionPlumeMesh=new le(e,this.ionPlumeMat),this.ionPlumeMesh.frustumCulled=!1,this.tailGroup.add(this.ionPlumeMesh);let n=this.createLogTailGeometry(36,68);this.dustPlumeMat=this.createLogTailMaterial({headRadius:t*1.85,spreadSlope:.125,curveFactor:.22,coreColor:16639626,tailColor:14251782,opacityScale:.16,streakStrength:.18}),this.dustPlumeMesh=new le(n,this.dustPlumeMat),this.dustPlumeMesh.frustumCulled=!1,this.tailGroup.add(this.dustPlumeMesh);let s=2200,r=new Ft,a=new Float32Array(s*3),o=new Float32Array(s*3),l=new Float32Array(s),c=new Float32Array(s),h=new Q(165063),u=new Q(12248829);for(let x=0;x<s;x++){let C=Math.random(),E=Math.random()*Math.PI*2,w=Math.pow(Math.random(),.65);a[x*3]=Math.cos(E),a[x*3+1]=Math.sin(E),a[x*3+2]=w;let I=C<.3?u:h;o[x*3]=I.r,o[x*3+1]=I.g,o[x*3+2]=I.b,l[x]=2+Math.random()*3.5,c[x]=C}r.setAttribute("position",new wt(a,3)),r.setAttribute("color",new wt(o,3)),r.setAttribute("size",new wt(l,1)),r.setAttribute("aU",new wt(c,1)),this.ionMat=new Wt({uniforms:{uAlpha:{value:0},uLength:{value:1},uHeadRadius:{value:t*1.45},uCamDist:{value:1e3}},vertexShader:`
        attribute float size;
        attribute vec3 color;
        attribute float aU;
        uniform float uLength;
        uniform float uHeadRadius;
        uniform float uCamDist;
        varying vec3 vColor;
        varying float vAlphaFactor;
        void main() {
          vColor = color;
          float ratio = max(20.0, uLength / max(uHeadRadius, 0.0001));
          float z = uHeadRadius * (pow(ratio, aU) - 1.0);
          float r = (uHeadRadius + z * 0.055) * position.z;
          vec3 pos = vec3(position.x * r, position.y * r, z);
          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = clamp(size, 1.2, 4.5);
          // \u30BA\u30FC\u30E0\u30A2\u30A6\u30C8\u6642\u306B\u6838\u306E1\u30D4\u30AF\u30BB\u30EB\u3078\u7C92\u5B50\u304C\u5BC6\u96C6\u30FB\u52A0\u7B97\u66B4\u8D70\u3057\u3066\u767D\u98DB\u3073\u56DB\u89D2\u30D6\u30EB\u30FC\u30E0\u306B\u306A\u308B\u306E\u3092\u9632\u3050
          float screenSep = z / max(uCamDist, 0.0001);
          float antiPileup = smoothstep(0.003, 0.03, screenSep);
          vAlphaFactor = smoothstep(0.0, 0.04, aU) * pow(1.0 - aU, 1.25) * antiPileup;
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform float uAlpha;
        varying vec3 vColor;
        varying float vAlphaFactor;
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float softEdge = exp(-dist * dist * 12.0);
          float alpha = softEdge * vAlphaFactor * uAlpha * 0.24;
          if (alpha < 0.002) discard;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,transparent:!0,blending:ae,depthWrite:!1}),this.ionTailMesh=new De(r,this.ionMat),this.ionTailMesh.frustumCulled=!1,this.tailGroup.add(this.ionTailMesh);let d=2400,p=new Ft,g=new Float32Array(d*3),v=new Float32Array(d*3),m=new Float32Array(d),f=new Float32Array(d),y=new Q(16096779),_=new Q(16708551);for(let x=0;x<d;x++){let C=Math.random(),E=Math.random()*Math.PI*2,w=Math.pow(Math.random(),.7);g[x*3]=Math.cos(E),g[x*3+1]=Math.sin(E),g[x*3+2]=w;let I=Math.random()<.6?y:_;v[x*3]=I.r,v[x*3+1]=I.g,v[x*3+2]=I.b,m[x]=2+Math.random()*3.8,f[x]=C}p.setAttribute("position",new wt(g,3)),p.setAttribute("color",new wt(v,3)),p.setAttribute("size",new wt(m,1)),p.setAttribute("aU",new wt(f,1)),this.dustMat=new Wt({uniforms:{uAlpha:{value:0},uLength:{value:1},uHeadRadius:{value:t*1.85},uCamDist:{value:1e3}},vertexShader:`
        attribute float size;
        attribute vec3 color;
        attribute float aU;
        uniform float uLength;
        uniform float uHeadRadius;
        uniform float uCamDist;
        varying vec3 vColor;
        varying float vAlphaFactor;
        void main() {
          vColor = color;
          float ratio = max(20.0, uLength / max(uHeadRadius, 0.0001));
          float z = uHeadRadius * (pow(ratio, aU) - 1.0);
          float r = (uHeadRadius + z * 0.12) * position.z;
          float curveX = z * pow(aU, 1.35) * 0.22;
          vec3 pos = vec3(position.x * r + curveX, position.y * r, z);
          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = clamp(size, 1.2, 4.8);
          // \u30BA\u30FC\u30E0\u30A2\u30A6\u30C8\u6642\u306B\u6838\u4ED8\u8FD1\u3078\u5BC6\u96C6\u3057\u305F\u7C92\u5B50\u306E\u52A0\u7B97\u66B4\u8D70\uFF08\u767D\u98DB\u3073\u56DB\u89D2\u30D6\u30EB\u30FC\u30E0\uFF09\u3092\u9632\u6B62
          float screenSep = z / max(uCamDist, 0.0001);
          float antiPileup = smoothstep(0.003, 0.03, screenSep);
          vAlphaFactor = smoothstep(0.0, 0.05, aU) * pow(1.0 - aU, 1.45) * antiPileup;
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform float uAlpha;
        varying vec3 vColor;
        varying float vAlphaFactor;
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float softEdge = exp(-dist * dist * 11.0);
          float alpha = softEdge * vAlphaFactor * uAlpha * 0.18;
          if (alpha < 0.002) discard;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,transparent:!0,blending:ae,depthWrite:!1}),this.dustTailMesh=new De(p,this.dustMat),this.dustTailMesh.frustumCulled=!1,this.tailGroup.add(this.dustTailMesh)}initOrbitLine(t){let n=na(this.config.id,t,rv).map(u=>new A(u.x*23481.07,u.y*23481.07,u.z*23481.07)),s=new Q(3718648);this.baseOrbitColor=s;let r=sa(n,s),a=ia();this.orbitLine=new ni(r,a),this.orbitLine.name=`orbit_${this.config.id}`,this.scene.add(this.orbitLine),this.lastOrbitYear=t.getFullYear();let o=this.config.radius*2,l=[new A(0,o,0),new A(0,o*1.5,0),new A(0,-o,0),new A(0,-o*1.5,0)],c=new Ft().setFromPoints(l),h=new fn({color:new Q(13751771),transparent:!0,opacity:.15,blending:We});this.axisLine=new pn(c,h),this.axisLine.name=`axis_${this.config.id}`,this.cometContainer.add(this.axisLine)}updatePositionForDate(t,e=null){let n=Os(this.config.id,t),s=n.x*23481.07,r=n.y*23481.07,a=n.z*23481.07;this.cometContainer.position.set(s,r,a);let o=n.r,c=new A(s,r,a).normalize().clone(),h=new A(0,0,1),u=new Je().setFromUnitVectors(h,c);this.tailGroup&&this.tailGroup.quaternion.copy(u);let d=0;o<3.5&&(d=Math.pow(Math.max(0,(3.5-o)/2.91),1.5));let p=d>.004,g=Math.max(this.config.radius*80,d*14e3),v=e?e.position.distanceTo(this.cometContainer.position):1e3;if(this.tailGroup&&(this.tailGroup.visible=p),this.ionPlumeMat&&(this.ionPlumeMat.uniforms.uAlpha.value=d*.8,this.ionPlumeMat.uniforms.uLength.value=g,this.ionPlumeMat.uniforms.uTime.value=this.elapsedTime),this.dustPlumeMat&&(this.dustPlumeMat.uniforms.uAlpha.value=d*.68,this.dustPlumeMat.uniforms.uLength.value=g*.85),this.ionMat&&(this.ionMat.uniforms.uAlpha.value=d*.8,this.ionMat.uniforms.uLength.value=g,this.ionMat.uniforms.uCamDist.value=v),this.dustMat&&(this.dustMat.uniforms.uAlpha.value=d*.68,this.dustMat.uniforms.uLength.value=g*.85,this.dustMat.uniforms.uCamDist.value=v),this.orbitLine&&this.orbitLine.geometry&&this.orbitLine.material){e&&os(this.orbitLine.material,e);let m=this.orbitLine.geometry.attributes.color,f=this.orbitLine.geometry.userData?this.orbitLine.geometry.userData.rawPoints:null;if(m&&m.array&&f){let y=m.array,_=f.length,x=0,C=0,E=0,w=0,I=0,S=!1;if(e){S=!0,x=e.position.x,C=e.position.y,E=e.position.z;let F=Math.hypot(x,C,E);w=Math.max(20,F*.45),I=1/(Math.max(w+100,F*1.75)-w)}let M=this.baseOrbitColor?this.baseOrbitColor.r:.22,R=this.baseOrbitColor?this.baseOrbitColor.g:.74,z=this.baseOrbitColor?this.baseOrbitColor.b:.97;for(let F=0;F<_;F++){let O=f[F];if(y&&S){let Y=Math.hypot(O.x-x,O.y-C,O.z-E),k=Xt.clamp((Y-w)*I,0,1),X=.06+.26*Math.pow(1-k,1.8);y[F*3]=M*X,y[F*3+1]=R*X,y[F*3+2]=z*X}}m&&S&&(m.needsUpdate=!0)}}}update(t,e=0,n=1,s=null){this.elapsedTime+=e,this.updatePositionForDate(t,s),this.nucleusMesh&&(this.nucleusMesh.rotation.y+=.01,this.nucleusMesh.rotation.x+=.005)}setOrbitVisibility(t){this.orbitLine&&(this.orbitLine.visible=t),this.axisLine&&(this.axisLine.visible=t)}getWorldPosition(t=new A){return this.cometContainer.getWorldPosition(t)}updateCamera(t){this.orbitLine&&this.orbitLine.material&&os(this.orbitLine.material,t)}};var oa=class{constructor(t){this.scene=t,this.container=new de,this.container.name="deep_space_structures",this.scene.add(this.container),this.initKuiperBelt(),this.initOortCloud()}initKuiperBelt(){let e=new Ft,n=new Float32Array(4e3*3),s=new Float32Array(4e3*3),r=new Float32Array(4e3),a=30*23481.07,o=55*23481.07,l=new Q(10875900),c=new Q(13948120),h=new Q(16707722);for(let d=0;d<4e3;d++){let p=Math.random(),v=(30+Math.pow(p,.7)*25)*23481.07,m=Math.random()*Math.PI*2,f=(Math.random()-.5)*.22,y=v*Math.sin(f),_=v*Math.cos(f),x=Math.cos(m)*_,C=y,E=Math.sin(m)*_;n[d*3]=x,n[d*3+1]=C,n[d*3+2]=E;let w=Math.random()<.6?l:Math.random()<.5?c:h;s[d*3]=w.r,s[d*3+1]=w.g,s[d*3+2]=w.b,r[d]=12+Math.random()*24}e.setAttribute("position",new wt(n,3)),e.setAttribute("color",new wt(s,3)),e.setAttribute("size",new wt(r,1));let u=new Wt({uniforms:{uAlpha:{value:.55}},vertexShader:`
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vDist;
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vDist = -mvPosition.z;
          gl_PointSize = clamp(size * (2000.0 / vDist), 0.0, 4.5);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        uniform float uAlpha;
        varying vec3 vColor;
        void main() {
          // \u5186\u5F62\u30BD\u30D5\u30C8\u30DD\u30A4\u30F3\u30C8
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.05, dist) * uAlpha;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,transparent:!0,blending:We,depthWrite:!1});this.kuiperBeltPoints=new De(e,u),this.container.add(this.kuiperBeltPoints)}initOortCloud(){let t=1e5*23481.07,e=2e3*23481.07,n=25e3,s=new Ft,r=new Float32Array(n*3),a=new Float32Array(n*3),o=new Q(8246268),l=new Q(8490232);for(let h=0;h<n;h++){let u=Math.random(),d=Math.random(),p=u*2*Math.PI,g=Math.acos(2*d-1)-Math.PI*.5,v=Math.cos(g),m=v*Math.cos(p),f=Math.sin(g),y=v*Math.sin(p),_=Math.random(),x=e*Math.pow(t/e,Math.pow(_,1.1)),C=Math.log(x/e)/Math.log(t/e);r[h*3]=x*m,r[h*3+1]=x*f,r[h*3+2]=x*y;let E=new Q().copy(o).lerp(l,C),w=Math.exp(-c(C*2));a[h*3]=E.r*(.2+w*.55),a[h*3+1]=E.g*(.2+w*.55),a[h*3+2]=E.b*(.2+w*.55)}function c(h){return h*h}s.setAttribute("position",new wt(r,3)),s.setAttribute("color",new wt(a,3)),this.dustMat=new Wt({uniforms:{uAlpha:{value:0}},vertexShader:`
        attribute vec3 color;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float d = -mvPosition.z;
          // \u5404\u70B9\u3092\u5FAE\u5C0F\u3067\u7E4A\u7D30\u306A\u661F\u5C51\u7C92\u5B50\u306B\u5236\u5FA1
          gl_PointSize = clamp(800000.0 / d + 0.5, 0.5, 1.6);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        uniform float uAlpha;
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float soft = exp(-dist * dist * 8.0);
          float alpha = soft * uAlpha * 0.35;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,transparent:!0,blending:ae,depthWrite:!1}),this.oortPoints=new De(s,this.dustMat),this.container.add(this.oortPoints)}update(t){if(!t)return;let e=t.position.length();if(this.kuiperBeltPoints){let a=Xt.smoothstep(e,18e4,15e5),o=1-Xt.smoothstep(e,12e6,5e7);this.kuiperBeltPoints.material.uniforms.uAlpha.value=(.2+a*.55)*o}let n=Xt.smoothstep(e,6e6,7e7),s=1-Xt.smoothstep(e,22e8,9e9),r=n*s;this.dustMat&&(this.dustMat.uniforms.uAlpha.value=r*.85)}getKuiperBeltPosition(t=new A){return t.set(45*23481.07,3*23481.07,0)}getOortCloudPosition(t=new A){return t.set(0,18e3*23481.07,0)}setVisibility(t){this.container.visible=t}};var la=class{constructor(t){this.scene=t,this.bodies=new Map,this.satellites=new Map,this.clickableMeshes=[],this.timeScale=1,this.isPaused=!1,this.simulatedDate=new Date,this.simulatedTimeMs=this.simulatedDate.getTime(),this.showOrbits=!0,this.showLabels=!0,this.initSystem(),this.deepSpace=new oa(this.scene)}initSystem(){for(let t of as)if(t.type==="star"){let e=new ea(this.scene,t);this.bodies.set(t.id,{config:t,instance:e,type:"star"}),this.clickableMeshes.push(e.mesh)}else if(t.type==="planet"||t.type==="dwarf_planet"){let e=new ra(this.scene,t,this.simulatedDate);if(this.bodies.set(t.id,{config:t,instance:e,type:t.type}),this.clickableMeshes.push(e.bodyMesh),e.moons)for(let n of e.moons){this.clickableMeshes.push(n.mesh),n.mesh.isGroup&&n.mesh.traverse(r=>{r.isMesh&&(r.userData={celestial:n.config,isSatellite:!0,parentPlanet:e},this.clickableMeshes.push(r))});let s={config:n.config,instance:n.mesh,parentPlanet:e,type:"satellite"};this.bodies.set(n.config.id,s),this.satellites.set(n.config.id,s)}}else if(t.type==="comet"){let e=new aa(this.scene,t,this.simulatedDate);this.bodies.set(t.id,{config:t,instance:e,type:"comet"}),this.clickableMeshes.push(e.nucleusMesh)}}update(t,e){this.isPaused||(this.simulatedTimeMs+=t*1e3*this.timeScale,this.simulatedDate.setTime(this.simulatedTimeMs));let n=this.isPaused?0:t,s=this.isPaused?0:this.timeScale;for(let[r,a]of this.bodies)a.type==="planet"||a.type==="dwarf_planet"?a.instance.update(this.simulatedDate,n,s,e):a.type==="comet"?a.instance.update(this.simulatedDate,n,s,e):a.type==="star"&&a.instance.update(n,s);this.deepSpace&&e&&this.deepSpace.update(e)}getBody(t){return this.bodies.get(t)}getAllBodies(){return Array.from(this.bodies.values())}getPlanetsAndStar(){return Array.from(this.bodies.values()).filter(t=>t.type==="star"||t.type==="planet"||t.type==="dwarf_planet"||t.type==="comet")}getSatellites(){return Array.from(this.satellites.values())}setTimeScale(t){this.timeScale=Math.max(0,t)}togglePause(){return this.isPaused=!this.isPaused,this.isPaused}setPaused(t){this.isPaused=t}toggleOrbits(t){this.showOrbits=t!==void 0?t:!this.showOrbits,this.sun&&this.sun.setOrbitVisibility&&this.sun.setOrbitVisibility(this.showOrbits);for(let[e,n]of this.bodies)(n.type==="planet"||n.type==="dwarf_planet"||n.type==="comet")&&n.instance.setOrbitVisibility&&n.instance.setOrbitVisibility(this.showOrbits);return this.showOrbits}toggleLabels(t){return this.showLabels=t!==void 0?t:!this.showLabels,this.showLabels}getCurrentDate(){return this.simulatedDate}setDate(t){if(!(!(t instanceof Date)||isNaN(t.getTime()))){this.simulatedDate=new Date(t.getTime()),this.simulatedTimeMs=this.simulatedDate.getTime();for(let[e,n]of this.bodies)(n.type==="planet"||n.type==="dwarf_planet"||n.type==="comet")&&n.instance.updatePositionForDate(this.simulatedDate)}}resetToNow(){this.setDate(new Date)}updateCamera(t){if(t)for(let[e,n]of this.bodies)n.instance&&n.instance.updateCamera&&n.instance.updateCamera(t)}};var av=63241.077*23481.07;function xe(i,t,e,n,s){let r=(i+t/60)*15*Math.PI/180,a=(e>=0?e+n/60:e-n/60)*Math.PI/180,o=s*av,l=o*Math.cos(a)*Math.cos(r),c=o*Math.cos(a)*Math.sin(r),h=o*Math.sin(a),u=23.439281*Math.PI/180,d=Math.cos(u),p=Math.sin(u),g=l,v=c*p+h*d,m=-(c*d-h*p);return{x:g,y:v,z:m}}var ls=[{id:"proxima_centauri",name:"\u30D7\u30ED\u30AD\u30B7\u30DE\u30FB\u30B1\u30F3\u30BF\u30A6\u30EA",enName:"Proxima Centauri",distLY:4.246,spectral:"M5.5Ve",color:"#ff6b4a",size:2.2,mag:11.13,description:"\u592A\u967D\u7CFB\u306B\u6700\u3082\u8FD1\u3044\u6052\u661F\uFF08\u7D044.25\u5149\u5E74\uFF09\u3002\u8D64\u8272\u77EE\u661F\u3067\u3001\u5730\u7403\u30B5\u30A4\u30BA\u306E\u592A\u967D\u7CFB\u5916\u60D1\u661F\u30D7\u30ED\u30AD\u30B7\u30DEb\u3092\u6301\u3061\u307E\u3059\u3002",...xe(14,29.7,-62,40,4.246)},{id:"alpha_centauri_a",name:"\u30A2\u30EB\u30D5\u30A1\u30FB\u30B1\u30F3\u30BF\u30A6\u30EA A/B",enName:"Alpha Centauri A/B",distLY:4.37,spectral:"G2V / K1V",color:"#ffe5a3",size:3.5,mag:-.27,description:"\u30B1\u30F3\u30BF\u30A6\u30EB\u30B9\u5EA7\u03B1\u661F\u3002\u592A\u967D\u3068\u307B\u307C\u540C\u578B\u306EG\u578B\u4E3B\u7CFB\u5217\u661FA\u3068\u6A59\u8272\u306EK\u578B\u661FB\u304B\u3089\u306A\u308B\u9023\u661F\u7CFB\u3067\u3059\u3002",...xe(14,39.6,-60,50,4.37)},{id:"barnards_star",name:"\u30D0\u30FC\u30CA\u30FC\u30C9\u661F",enName:"Barnard's Star",distLY:5.96,spectral:"M4.0V",color:"#ff5e3a",size:2,mag:9.54,description:"\u3078\u3073\u3064\u304B\u3044\u5EA7\u306B\u4F4D\u7F6E\u3059\u308B\u8D64\u8272\u77EE\u661F\u3002\u5168\u5929\u3067\u6700\u5927\u306E\u56FA\u6709\u904B\u52D5\uFF08\u6BCE\u5E74\u7D0410.3\u79D2\u89D2\uFF09\u3092\u6301\u3061\u307E\u3059\u3002",...xe(17,57.8,4,41,5.96)},{id:"wolf_359",name:"\u30A6\u30A9\u30EB\u30D5359",enName:"Wolf 359",distLY:7.86,spectral:"M6.0V",color:"#ff4d2a",size:1.8,mag:13.54,description:"\u3057\u3057\u5EA7\u306E\u6975\u3081\u3066\u6697\u3044\u8D64\u8272\u77EE\u661F\uFF08\u30D5\u30EC\u30A2\u661F\uFF09\u3002SF\u4F5C\u54C1\u3067\u3082\u6709\u540D\u3067\u3059\u3002",...xe(10,56.5,7,0,7.86)},{id:"lalande_21185",name:"\u30E9\u30E9\u30F3\u30C921185",enName:"Lalande 21185",distLY:8.31,spectral:"M2.0V",color:"#ff734d",size:2.1,mag:7.52,description:"\u304A\u304A\u3050\u307E\u5EA7\u306B\u3042\u308B\u8D64\u8272\u77EE\u661F\u3002\u5317\u5929\u3067\u592A\u967D\u7CFB\u306B\u6700\u3082\u8FD1\u3044\u8D64\u8272\u77EE\u661F\u306E\u4E00\u3064\u3067\u3059\u3002",...xe(11,3.3,35,58,8.31)},{id:"sirius",name:"\u30B7\u30EA\u30A6\u30B9",enName:"Sirius (Alpha CMa)",distLY:8.6,spectral:"A1V + DA2",color:"#d4e8ff",size:5.2,mag:-1.46,description:"\u304A\u304A\u3044\u306C\u5EA7\u03B1\u661F\u3002\u5168\u5929\u3067\u6700\u3082\u660E\u308B\u3044\u6052\u661F\uFF08\u8996\u7B49\u7D1A -1.46\uFF09\u3002\u767D\u8272\u77EE\u661F\u30B7\u30EA\u30A6\u30B9B\u3092\u4F34\u661F\u306B\u6301\u3061\u307E\u3059\u3002",...xe(6,45.1,-16,43,8.6)},{id:"luyten_726_8",name:"\u304F\u3058\u3089\u5EA7UV\u661F (\u30EB\u30FC\u30C6\u30F3\u661F)",enName:"Luyten 726-8",distLY:8.73,spectral:"M5.5V + M6.0V",color:"#ff5533",size:1.8,mag:12.57,description:"\u304F\u3058\u3089\u5EA7\u306B\u3042\u308B\u9023\u661F\u8D64\u8272\u77EE\u661F\u3002\u9583\u5149\u661F\uFF08\u304F\u3058\u3089\u5EA7UV\u578B\u5909\u5149\u661F\uFF09\u306E\u30D7\u30ED\u30C8\u30BF\u30A4\u30D7\u3067\u3059\u3002",...xe(1,39,-17,57,8.73)},{id:"ross_154",name:"\u30ED\u30B9154",enName:"Ross 154",distLY:9.69,spectral:"M3.5V",color:"#ff6644",size:1.9,mag:10.44,description:"\u3044\u3066\u5EA7\u306B\u3042\u308B\u8D64\u8272\u77EE\u661F\u3002\u30D5\u30EC\u30A2\u661F\u3068\u3057\u3066\u3082\u77E5\u3089\u308C\u307E\u3059\u3002",...xe(18,49.8,-23,50,9.69)},{id:"ross_248",name:"\u30ED\u30B9248",enName:"Ross 248",distLY:10.3,spectral:"M5.5V",color:"#ff5533",size:1.8,mag:12.29,description:"\u30A2\u30F3\u30C9\u30ED\u30E1\u30C0\u5EA7\u306E\u8D64\u8272\u77EE\u661F\u3002\u7D043\u4E073000\u5E74\u5F8C\u306B\u306F\u592A\u967D\u306B\u6700\u3082\u8FD1\u3044\u6052\u661F\uFF08\u7D043.0\u5149\u5E74\uFF09\u306B\u306A\u308A\u307E\u3059\u3002",...xe(23,41.9,44,10,10.3)},{id:"epsilon_eridani",name:"\u30A8\u30EA\u30C0\u30CC\u30B9\u5EA7\u03B5\u661F",enName:"Epsilon Eridani",distLY:10.47,spectral:"K2V",color:"#ffc27a",size:3.2,mag:3.73,description:"\u8089\u773C\u3067\u898B\u3048\u308B\u592A\u967D\u7CFB\u8FD1\u508D\u306EK\u578B\u4E3B\u7CFB\u5217\u661F\u3002\u5875\u5186\u76E4\u3068\u592A\u967D\u7CFB\u5916\u60D1\u661F\u3092\u6301\u3061\u307E\u3059\u3002",...xe(3,32.9,-9,27,10.47)},{id:"procyon",name:"\u30D7\u30ED\u30AD\u30AA\u30F3",enName:"Procyon (Alpha CMi)",distLY:11.46,spectral:"F5IV-V + DQZ",color:"#fff5ea",size:4.4,mag:.34,description:"\u3053\u3044\u306C\u5EA7\u03B1\u661F\u3002\u51AC\u306E\u5927\u4E09\u89D2\u3092\u69CB\u6210\u3059\u308BF\u578B\u6E96\u5DE8\u661F\u3002\u767D\u8272\u77EE\u661F\u306E\u4F34\u661F\u3092\u6301\u3061\u307E\u3059\u3002",...xe(7,39.3,5,13,11.46)},{id:"cygni_61",name:"\u306F\u304F\u3061\u3087\u3046\u5EA761\u756A\u661F",enName:"61 Cygni",distLY:11.4,spectral:"K5V + K7V",color:"#ffa95a",size:2.6,mag:5.21,description:"\u4EBA\u985E\u304C\u521D\u3081\u3066\u5E74\u5468\u8996\u5DEE\u306E\u6E2C\u5B9A\uFF08\u30D9\u30C3\u30BB\u30EB, 1838\u5E74\uFF09\u306B\u6210\u529F\u3057\u305F\u6B74\u53F2\u7684\u306A\u9023\u661F\u7CFB\u3067\u3059\u3002",...xe(21,6.9,38,45,11.4)},{id:"tau_ceti",name:"\u304F\u3058\u3089\u5EA7\u03C4\u661F",enName:"Tau Ceti",distLY:11.91,spectral:"G8.5V",color:"#ffe08a",size:3.1,mag:3.5,description:"\u592A\u967D\u306B\u3088\u304F\u4F3C\u305F\u5358\u4E00\u306EG\u578B\u6052\u661F\u3002\u8907\u6570\u306E\u7CFB\u5916\u60D1\u661F\u5019\u88DC\u304C\u5B58\u5728\u3057\u3001\u5730\u7403\u5916\u751F\u547D\u63A2\u67FB\u306E\u91CD\u8981\u30BF\u30FC\u30B2\u30C3\u30C8\u3067\u3059\u3002",...xe(1,44.1,-15,56,11.91)},{id:"kapteyn_star",name:"\u30AB\u30D7\u30BF\u30A4\u30F3\u661F",enName:"Kapteyn's Star",distLY:12.83,spectral:"M1.5V",color:"#ff7755",size:2,mag:8.86,description:"\u9280\u6CB3\u30CF\u30ED\u30FC\u306B\u5C5E\u3059\u308B\u9AD8\u901F\u904B\u52D5\u661F\uFF08\u77EE\u5C0F\u9280\u6CB3\u30AA\u30E1\u30AC\u661F\u56E3\u306E\u6B8B\u9AB8\u3068\u8003\u3048\u3089\u308C\u3066\u3044\u307E\u3059\uFF09\u3002",...xe(5,11.7,-45,1,12.83)},{id:"altair",name:"\u30A2\u30EB\u30BF\u30A4\u30EB (\u5F66\u661F)",enName:"Altair (Alpha Aql)",distLY:16.73,spectral:"A7V",color:"#e2edff",size:4.2,mag:.77,description:"\u308F\u3057\u5EA7\u03B1\u661F\u3002\u590F\u306E\u5927\u4E09\u89D2\u306E\u4E00\u89D2\u3002\u975E\u5E38\u306B\u9AD8\u901F\u306A\u81EA\u8EE2\uFF08\u7D049\u6642\u9593\uFF09\u306B\u3088\u308A\u6241\u5E73\u306A\u5F62\u72B6\u3092\u3057\u3066\u3044\u307E\u3059\u3002",...xe(19,50.8,8,52,16.73)},{id:"vega",name:"\u30D9\u30AC (\u7E54\u59EB\u661F)",enName:"Vega (Alpha Lyr)",distLY:25.04,spectral:"A0Va",color:"#cce3ff",size:4.8,mag:.03,description:"\u3053\u3068\u5EA7\u03B1\u661F\u3002\u7B49\u7D1A\u306E\u57FA\u6E96\u661F\u3068\u3057\u3066\u3082\u4F7F\u308F\u308C\u308B\u9752\u767D\u8272\u306E\u4E3B\u7CFB\u5217\u661F\u3002\u5875\u306E\u5186\u76E4\u3092\u6301\u3061\u307E\u3059\u3002",...xe(18,36.9,38,47,25.04)},{id:"fomalhaut",name:"\u30D5\u30A9\u30FC\u30DE\u30EB\u30CF\u30A6\u30C8",enName:"Fomalhaut (Alpha PsA)",distLY:25.13,spectral:"A3V",color:"#d6e8ff",size:4.5,mag:1.16,description:"\u307F\u306A\u307F\u306E\u3046\u304A\u5EA7\u03B1\u661F\u3002\u300C\u79CB\u306E\u5358\u72EC\u661F\u300D\u3002\u5E83\u5927\u306A\u539F\u59CB\u60D1\u661F\u7CFB\u5186\u76E4\uFF08\u30C7\u30D6\u30EA\u5186\u76E4\uFF09\u306B\u56F2\u307E\u308C\u3066\u3044\u307E\u3059\u3002",...xe(22,57.6,-29,37,25.13)},{id:"pollux",name:"\u30DD\u30EB\u30C3\u30AF\u30B9",enName:"Pollux (Beta Gem)",distLY:33.78,spectral:"K0III",color:"#ffb366",size:4.6,mag:1.14,description:"\u3075\u305F\u3054\u5EA7\u03B2\u661F\u3002\u6A59\u8272\u306E\u5DE8\u661F\u3067\u3001\u592A\u967D\u7CFB\u5916\u60D1\u661F\u30DD\u30EB\u30C3\u30AF\u30B9b\u304C\u78BA\u8A8D\u3055\u308C\u3066\u3044\u307E\u3059\u3002",...xe(7,45.3,28,1,33.78)},{id:"arcturus",name:"\u30A2\u30EB\u30AF\u30C8\u30A5\u30EB\u30B9",enName:"Arcturus (Alpha Boo)",distLY:36.7,spectral:"K1.5III",color:"#ff9d47",size:5.5,mag:-.05,description:"\u3046\u3057\u304B\u3044\u5EA7\u03B1\u661F\u3002\u6625\u306E\u591C\u7A7A\u306B\u6A59\u8272\u306B\u8F1D\u304F\u8D85\u5DE8\u661F\u30AF\u30E9\u30B9\u306E\u8D64\u8272\u5DE8\u661F\uFF08\u592A\u967D\u306E\u7D0425\u500D\u306E\u76F4\u5F84\uFF09\u3002",...xe(14,15.7,19,11,36.7)},{id:"capella",name:"\u30AB\u30DA\u30E9",enName:"Capella (Alpha Aur)",distLY:42.9,spectral:"G3III + G0III",color:"#ffea9f",size:4.9,mag:.08,description:"\u304E\u3087\u3057\u3083\u5EA7\u03B1\u661F\u30022\u7D44\u306E\u9023\u661F\uFF08\u8A084\u91CD\u9023\u661F\u7CFB\uFF09\u304B\u3089\u306A\u308B\u9EC4\u91D1\u8272\u306B\u8F1D\u304F\u6052\u661F\u7CFB\u3067\u3059\u3002",...xe(5,16.7,45,59,42.9)},{id:"aldebaran",name:"\u30A2\u30EB\u30C7\u30D0\u30E9\u30F3",enName:"Aldebaran (Alpha Tau)",distLY:65.3,spectral:"K5III",color:"#ff8238",size:5.6,mag:.85,description:"\u304A\u3046\u3057\u5EA7\u03B1\u661F\u3002\u300C\u7261\u725B\u306E\u8D64\u3044\u76EE\u300D\u3002\u592A\u967D\u306E\u7D0444\u500D\u306E\u5DE8\u5927\u306A\u6A59\u8272\u5DE8\u661F\u3067\u3059\u3002",...xe(4,35.9,16,30,65.3)},{id:"polaris",name:"\u30DD\u30E9\u30EA\u30B9 (\u5317\u6975\u661F)",enName:"Polaris (Alpha UMi)",distLY:433,spectral:"F7Ib",color:"#fff1d6",size:4.8,mag:1.98,description:"\u3053\u3050\u307E\u5EA7\u03B1\u661F\u3002\u73FE\u5728\u306E\u5317\u6975\u661F\u3002\u9EC4\u8272\u8D85\u5DE8\u661F\u306E\u591A\u91CD\u661F\u7CFB\u3067\u3059\u3002",...xe(2,31.8,89,15,433)},{id:"betelgeuse",name:"\u30D9\u30C6\u30EB\u30AE\u30A6\u30B9",enName:"Betelgeuse (Alpha Ori)",distLY:548,spectral:"M1-2Ia-ab",color:"#ff4422",size:7.2,mag:.5,description:"\u30AA\u30EA\u30AA\u30F3\u5EA7\u306E\u8D64\u8272\u8D85\u5DE8\u661F\u3002\u592A\u967D\u306E\u7D04700\u301C1000\u500D\u3082\u306E\u8D85\u5DE8\u5927\u661F\u3067\u3001\u5C06\u6765\u306E\u8D85\u65B0\u661F\u7206\u767A\u304C\u6CE8\u76EE\u3055\u308C\u3066\u3044\u307E\u3059\u3002",...xe(5,55.2,7,24,548)},{id:"rigel",name:"\u30EA\u30B2\u30EB",enName:"Rigel (Beta Ori)",distLY:863,spectral:"B8Ia",color:"#b0d5ff",size:6.8,mag:.13,description:"\u30AA\u30EA\u30AA\u30F3\u5EA7\u03B2\u661F\u3002\u592A\u967D\u306E\u6570\u4E07\u500D\u306E\u5149\u5EA6\u3092\u8A87\u308B\u9752\u8272\u8D85\u5DE8\u661F\u3067\u3059\u3002",...xe(5,14.5,-8,12,863)}];var ca=class{constructor(t){this.scene=t,this.group=new de,this.group.name="nearby_stars",this.scene.add(this.group),this.clickableMeshes=[],this.starDataMap=new Map,this.particleTexture=Qr(),this.initStars()}initStars(){let t=ls.length,e=new Ft,n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t);ls.forEach((a,o)=>{n[o*3]=a.x,n[o*3+1]=a.y,n[o*3+2]=a.z;let l=new Q(a.color);s[o*3]=l.r,s[o*3+1]=l.g,s[o*3+2]=l.b,r[o]=a.size||3;let c=(a.distLY*.08+.5)*1485e6,h=new je(c,8,8),u=new ti({visible:!1}),d=new le(h,u);d.position.set(a.x,a.y,a.z),d.userData={isNearbyStar:!0,starData:a},this.group.add(d),this.clickableMeshes.push(d),this.starDataMap.set(a.id,{config:a,position:new A(a.x,a.y,a.z)})}),e.setAttribute("position",new wt(n,3)),e.setAttribute("color",new wt(s,3)),e.setAttribute("size",new wt(r,1)),this.material=new Wt({uniforms:{uAlpha:{value:0},uTexture:{value:this.particleTexture}},vertexShader:`
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float d = -mvPosition.z;
          // \u8DDD\u96E2\u306B\u5FDC\u3058\u305F\u6ED1\u3089\u304B\u306A\u30DD\u30A4\u30F3\u30C8\u30B5\u30A4\u30BA\uFF08\u9060\u304F\u3066\u3082\u7F8E\u3057\u304F\u8996\u8A8D\u53EF\u80FD\uFF09
          gl_PointSize = clamp(size * (6.0e10 / d) + 4.0, 4.0, 18.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        uniform float uAlpha;
        uniform sampler2D uTexture;
        varying vec3 vColor;
        void main() {
          vec4 texCol = texture2D(uTexture, gl_PointCoord);
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          
          float core = smoothstep(0.5, 0.0, dist);
          float glow = exp(-dist * 4.0);
          float alpha = (core * 0.7 + glow * 0.3) * texCol.a * uAlpha;
          gl_FragColor = vec4(vColor * 1.2, alpha);
        }
      `,transparent:!0,blending:ae,depthWrite:!1}),this.points=new De(e,this.material),this.group.add(this.points)}update(t){if(!t)return;let e=t.position.length(),n=Xt.smoothstep(e,22e8,15e9),s=1-Xt.smoothstep(e,3e13,12e13);this.material&&(this.material.uniforms.uAlpha.value=n*s*.95)}getStar(t){return this.starDataMap.get(t)}getAllStars(){return ls}};var we=63241.077*23481.07,ov=26500,ha=class{constructor(t){this.scene=t,this.group=new de,this.group.name="milky_way_galaxy",this.scene.add(this.group),this.galaxyCenterOffset=new A(-ov*we,0,0),this.initMilkyWay()}initMilkyWay(){let t=this.galaxyCenterOffset,e=85e3,n=new Ft,s=new Float32Array(e*3),r=new Float32Array(e*3),a=new Float32Array(e),o=new Q(16774634),l=new Q(16096779),c=new Q(14251782),h=new Q(9684477),u=new Q(13095678),d=new Q(16317180),p=new Q(16020150),g=new Q(2958366),v=new Q(16639626),m=[{name:"Perseus",startAngle:Math.PI*1.05,maxRadiusLY:54e3,pitch:.22,weight:1.15,spread:.18},{name:"Scutum-Centaurus",startAngle:Math.PI*1.98,maxRadiusLY:51e3,pitch:.21,weight:1.1,spread:.17},{name:"Sagittarius-Carina",startAngle:Math.PI*1.45,maxRadiusLY:46e3,pitch:.2,weight:.9,spread:.16},{name:"Norma-Outer",startAngle:Math.PI*.45,maxRadiusLY:43e3,pitch:.22,weight:.85,spread:.16},{name:"Orion Spur",startAngle:5.46,maxRadiusLY:32e3,minRadiusLY:18e3,pitch:.28,weight:.55,spread:.12,isSpur:!0}],f=-28*Math.PI/180,y=13500*we,_=4500*we,x=2800*we;for(let O=0;O<e;O++){let Mt=function(bt){return bt*bt},Y,k,X,B=new Q,$=1,tt=1,rt=Math.random();if(rt<.2){let bt=Math.max(1e-6,Math.random()),W=Math.random(),j=Math.sqrt(-2*Math.log(bt)),ot=W*Math.PI*2,nt=j*Math.cos(ot),vt=j*Math.sin(ot),At=Math.random()+Math.random()-1,It=nt*y*.48,jt=vt*_*.48,Vt=At*x*.55,ce=Math.cos(f),D=Math.sin(f),Ne=It*ce-jt*D,Bt=It*D+jt*ce;Y=t.x+Ne,k=t.y+Vt,X=t.z+Bt;let kt=Math.hypot(It/y,jt/_);kt<.35?(B.copy(o).lerp(l,kt/.35),$=1.2+Math.random()*1.6):(B.copy(l).lerp(c,Math.min(1,(kt-.35)/.65)),$=.9+Math.random()*1.2),tt=Math.exp(-kt*kt*1.6)}else if(rt<.55){let bt=Math.random(),W=52e3*we,j=3500*we+Math.pow(bt,1.2)*(W-3500*we),ot=j/W,nt=Math.random()*Math.PI*2,vt=(1-ot*.4)*1600*we,At=(Math.random()+Math.random()-1)*vt*.5;Y=t.x+j*Math.cos(nt),k=t.y+At,X=t.z+j*Math.sin(nt),B.copy(v).lerp(l,(1-ot)*.5),$=.6+Math.random()*.9,tt=Math.exp(-Mt(ot*1.7))}else{let bt=m[Math.floor(Math.random()*m.length)],W=(bt.minRadiusLY||6e3)*we,j=bt.maxRadiusLY*we,ot=Math.random(),nt=W+Math.pow(ot,1.08)*(j-W),vt=(nt-W)/(j-W),At=Math.log(nt/(5e3*we))/Math.tan(bt.pitch),It=bt.startAngle-At,jt=(nt*bt.spread+700*we)*(.8+.5*Math.random()),Vt=(Math.random()+Math.random()-1)*jt;It+=Vt/nt,Math.random()<.28&&!bt.isSpur&&(It+=(Math.random()-.5)*.65);let ce=(1-vt*.4)*1400*we,D=(Math.random()+Math.random()-1)*ce*.5;if(Y=t.x+nt*Math.cos(It),k=t.y+D,X=t.z+nt*Math.sin(It),tt=Math.exp(-Mt(vt*1.6)),Math.abs(Vt)<jt*.5&&vt>.05){let Bt=Math.random();Bt<.12?(B.copy(g),$=.8+Math.random()*.8):Bt<.24?(B.copy(p).lerp(u,Math.random()*.4),$=1.6+Math.random()*1.8):Bt<.65?(B.copy(h).lerp(u,Math.random()*.5),$=1+Math.random()*1.4):(B.copy(d).lerp(v,Math.random()*.3),$=.9+Math.random()*1.2)}else B.copy(v).lerp(l,(1-vt)*.4),$=.7+Math.random()*.9}s[O*3]=Y,s[O*3+1]=k,s[O*3+2]=X,r[O*3]=B.r*tt,r[O*3+1]=B.g*tt,r[O*3+2]=B.b*tt,a[O]=$}n.setAttribute("position",new wt(s,3)),n.setAttribute("color",new wt(r,3)),n.setAttribute("size",new wt(a,1)),this.starMaterial=new Wt({uniforms:{uAlpha:{value:0}},vertexShader:`
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          float d = -mvPos.z;
          gl_PointSize = clamp(size * (1.5e14 / d) + 0.4, 0.4, 2.8);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform float uAlpha;
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float soft = exp(-dist * dist * 7.5);
          float alpha = soft * uAlpha * 0.75;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,transparent:!0,blending:ae,depthWrite:!1}),this.starPoints=new De(n,this.starMaterial),this.group.add(this.starPoints);let C=2e4,E=new Ft,w=new Float32Array(C*3),I=new Float32Array(C*3),S=new Float32Array(C),M=new Q(16096779),R=new Q(9684477),z=new Q(16639626);for(let O=0;O<C;O++){let Y=Math.random(),k=52e3*we,X=2e3*we+Math.pow(Y,1.25)*(k-2e3*we),B=X/k,$,tt=new Q;if(Math.random()<.55){let bt=m[Math.floor(Math.random()*(m.length-1))],W=Math.log(X/(5e3*we))/Math.tan(bt.pitch);$=bt.startAngle-W+(Math.random()+Math.random()-1)*(bt.spread*1.6),tt.copy(M).lerp(R,B)}else $=Math.random()*Math.PI*2,tt.copy(M).lerp(z,B);let rt=(Math.random()+Math.random()-1)*1600*we*(1-B*.4);w[O*3]=t.x+X*Math.cos($),w[O*3+1]=t.y+rt,w[O*3+2]=t.z+X*Math.sin($);let Mt=Math.exp(-F(B*1.7));I[O*3]=tt.r*Mt,I[O*3+1]=tt.g*Mt,I[O*3+2]=tt.b*Mt,S[O]=18+Math.random()*28}function F(O){return O*O}E.setAttribute("position",new wt(w,3)),E.setAttribute("color",new wt(I,3)),E.setAttribute("size",new wt(S,1)),this.fogMaterial=new Wt({uniforms:{uAlpha:{value:0}},vertexShader:`
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          float d = -mvPos.z;
          gl_PointSize = clamp(size * (1.1e14 / d) + 1.2, 1.2, 6.5);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform float uAlpha;
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float soft = exp(-dist * dist * 8.5);
          float alpha = soft * uAlpha * 0.18;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,transparent:!0,blending:ae,depthWrite:!1}),this.fogPoints=new De(E,this.fogMaterial),this.group.add(this.fogPoints)}update(t){if(!t)return;let e=t.position.length(),n=Xt.smoothstep(e,12e10,37e11);this.starMaterial&&(this.starMaterial.uniforms.uAlpha.value=n*.92),this.fogMaterial&&(this.fogMaterial.uniforms.uAlpha.value=n*.85)}getGalaxyCenterPosition(t=new A){return t.copy(this.galaxyCenterOffset)}};var ua=class{constructor(t,e){this.scene=t,this.scaleBar=e,this.isVisible=!1,this.group=new de,this.group.name="space_3d_grid",this.group.visible=!1,this.scene.add(this.group),this.gridSteps=10,this.gridHeightSteps=6,this.currentStepSize=null,this.targetStepSize=1,this.centerPos=new A,this.initGridGeometry()}initGridGeometry(){let t=[],e=[],n=this.gridSteps/2,s=this.gridHeightSteps/2,r=new Q(3718648),a=new Q(8246268);for(let l=-s;l<=s;l++)for(let c=-n;c<=n;c++){t.push(-n,l,c,n,l,c);let h=l===0?a:r;e.push(h.r,h.g,h.b,h.r,h.g,h.b)}for(let l=-n;l<=n;l++)for(let c=-s;c<=s;c++){t.push(l,c,-n,l,c,n);let h=c===0?a:r;e.push(h.r,h.g,h.b,h.r,h.g,h.b)}for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++)t.push(l,-s,c,l,s,c),e.push(r.r,r.g,r.b,r.r,r.g,r.b);let o=new Ft;o.setAttribute("position",new fe(t,3)),o.setAttribute("color",new fe(e,3)),this.material=new Wt({uniforms:{uAlpha:{value:.85},uCenter:{value:new A},uMaxRadius:{value:1},uGridScale:{value:1}},vertexShader:`
        attribute vec3 color;
        varying vec3 vColor;
        varying vec3 vWorldPos;
        uniform float uGridScale;
        uniform vec3 uCenter;

        void main() {
          vColor = color;
          // \u683C\u5B50\u306E\u62E1\u5927\u7E2E\u5C0F\u3068\u6CE8\u8996\u70B9\u3078\u306E\u8FFD\u5F93
          vec3 scaledPos = position * uGridScale;
          vec4 worldPos = modelMatrix * vec4(scaledPos + uCenter, 1.0);
          vWorldPos = worldPos.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,fragmentShader:`
        uniform float uAlpha;
        uniform vec3 uCenter;
        uniform float uMaxRadius;
        varying vec3 vColor;
        varying vec3 vWorldPos;

        void main() {
          vec3 diff = vWorldPos - uCenter;
          // \u6C34\u5E73\u8DDD\u96E2\u3068\u5782\u76F4\u8DDD\u96E2\u306E\u8907\u5408\u8DDD\u96E2
          float distH = length(diff.xz);
          float distV = abs(diff.y) * 1.15;
          float dist = max(distH, distV);
          
          float normDist = dist / uMaxRadius;
          // \u81EA\u7136\u3067\u30D0\u30E9\u30F3\u30B9\u306E\u826F\u3044\u30AC\u30A6\u30B9\u6E1B\u8870
          float fade = exp(-pow(normDist * 1.9, 2.0));
          if (fade < 0.005) discard;

          float alpha = fade * uAlpha * 0.11;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,transparent:!0,blending:ae,depthWrite:!1}),this.lineMesh=new pn(o,this.material),this.lineMesh.frustumCulled=!1,this.group.add(this.lineMesh)}update(t,e){if(!this.isVisible||!t){this.group.visible=!1;return}this.group.visible=!0;let n=new A;e&&e.controls&&n.copy(e.controls.target),this.scaleBar&&this.scaleBar.getCurrentUnitInUnits&&(this.targetStepSize=this.scaleBar.getCurrentUnitInUnits()),this.currentStepSize==null?this.currentStepSize=this.targetStepSize:this.currentStepSize=Xt.lerp(this.currentStepSize,this.targetStepSize,.15);let s=this.targetStepSize,r=Math.round(n.x/s)*s,a=Math.round(n.y/s)*s,o=Math.round(n.z/s)*s;this.centerPos.set(r,a,o);let l=this.currentStepSize*4;this.material&&(this.material.uniforms.uCenter.value.copy(this.centerPos),this.material.uniforms.uMaxRadius.value=l,this.material.uniforms.uGridScale.value=this.currentStepSize)}setVisible(t){this.isVisible=t,this.group.visible=t}toggle(){return this.setVisible(!this.isVisible),this.isVisible}};var eu={type:"change"},Fl={type:"start"},iu={type:"end"},da=new Qn,nu=new cn,lv=Math.cos(70*Xt.DEG2RAD),Ee=new A,Ye=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ol=1e-6,fa=class extends Vr{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_i.ROTATE,MIDDLE:_i.DOLLY,RIGHT:_i.PAN},this.touches={ONE:Tn.ROTATE,TWO:Tn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Je,this._lastTargetPosition=new A,this._quat=new Je().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ds,this._sphericalDelta=new Ds,this._scale=1,this._panOffset=new A,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new A,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hv.bind(this),this._onPointerDown=cv.bind(this),this._onPointerUp=uv.bind(this),this._onContextMenu=xv.bind(this),this._onMouseWheel=pv.bind(this),this._onKeyDown=mv.bind(this),this._onTouchStart=gv.bind(this),this._onTouchMove=vv.bind(this),this._onMouseDown=dv.bind(this),this._onMouseMove=fv.bind(this),this._interceptControlDown=_v.bind(this),this._interceptControlUp=yv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(eu),this.update(),this.state=oe.NONE}update(t=null){let e=this.object.position;Ee.copy(e).sub(this.target),Ee.applyQuaternion(this._quat),this._spherical.setFromVector3(Ee),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ye:n>Math.PI&&(n-=Ye),s<-Math.PI?s+=Ye:s>Math.PI&&(s-=Ye),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ee.setFromSpherical(this._spherical),Ee.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ee),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ee.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new A(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ee.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(da.origin.copy(this.object.position),da.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(da.direction))<lv?this.object.lookAt(this.target):(nu.setFromNormalAndCoplanarPoint(this.object.up,this.target),da.intersectPlane(nu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ol||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ol||this._lastTargetPosition.distanceToSquared(this.target)>Ol?(this.dispatchEvent(eu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ye/60*this.autoRotateSpeed*t:Ye/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ee.setFromMatrixColumn(e,0),Ee.multiplyScalar(-t),this._panOffset.add(Ee)}_panUp(t,e){this.screenSpacePanning===!0?Ee.setFromMatrixColumn(e,1):(Ee.setFromMatrixColumn(e,0),Ee.crossVectors(this.object.up,Ee)),Ee.multiplyScalar(t),this._panOffset.add(Ee)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ee.copy(s).sub(this.target);let r=Ee.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function cv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function hv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function uv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(iu),this.state=oe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function dv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=oe.DOLLY;break;case _i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}break;case _i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(Fl)}function fv(i){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function pv(i){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(i.preventDefault(),this.dispatchEvent(Fl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(iu))}function mv(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function gv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Tn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=oe.TOUCH_ROTATE;break;case Tn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case Tn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=oe.TOUCH_DOLLY_PAN;break;case Tn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(Fl)}function vv(i){switch(this._trackPointer(i),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=oe.NONE}}function xv(i){this.enabled!==!1&&i.preventDefault()}function _v(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var pa=class{constructor(t,e,n){this.camera=t,this.domElement=e,this.solarSystem=n,this.controls=new fa(t,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enableZoom=!0,this.controls.enableRotate=!0,this.controls.enablePan=!0,this.controls.minDistance=1e-6,this.controls.maxDistance=1e15,this.controls.maxPolarAngle=Math.PI*.95,this.controls.zoomSpeed=1.3,this.controls.panSpeed=1,this.controls.touches={ONE:Tn.ROTATE,TWO:Tn.DOLLY_PAN},this.domElement.style.touchAction="none",this.isTransitioning=!1,this.transitionProgress=1,this.transitionDuration=.8,this.trackingBody=null,this.lastTrackedPos=new A,this.onTrackingChange=null,this.isPanningOnly=!1,this.isZoomingTransition=!1,this.panTargetPos=new A,this.startCamPos=new A,this.startControlsTarget=new A,this.targetControlsTarget=new A,this.camOffset=new A,this.startCamOffset=new A,this.startOffsetLen=1e3,this.targetOffsetLen=1e3,this.offsetDir=new A(0,.6,.8).normalize(),this.startDistance=1e3,this.targetDistance=10,this.fixedLookDir=new A(0,.6,.8).normalize(),this.defaultPosition=new A(0,85e4,115e4),this.defaultTarget=new A(0,0,0),this.domElement.addEventListener("pointerdown",s=>{this.isTransitioning&&(this.isTransitioning=!1,this.transitionProgress=1,this.controls.enabled=!0),s.pointerType==="mouse"&&(s.button===1||s.button===2)&&this.stopTracking()}),this.domElement.addEventListener("touchstart",s=>{this.isTransitioning&&(this.isTransitioning=!1,this.transitionProgress=1,this.controls.enabled=!0),s.touches.length>=2&&s.preventDefault()},{passive:!1}),this.domElement.addEventListener("touchmove",s=>{s.touches.length>=2&&s.preventDefault()},{passive:!1}),this.domElement.addEventListener("gesturestart",s=>s.preventDefault(),{passive:!1}),this.domElement.addEventListener("gesturechange",s=>s.preventDefault(),{passive:!1}),this.controls.addEventListener("start",()=>{this.isTransitioning&&(this.isTransitioning=!1,this.transitionProgress=1,this.controls.enabled=!0)})}setNearbyStars(t){this.nearbyStars=t}getBodyWorldPosition(t){let e=new A;if(!t)return e;if(t.type==="nearby_star"||t.isNearbyStar){if(t.position)return e.copy(t.position);if(t.config)return e.set(t.config.x,t.config.y,t.config.z)}else{if(t.type==="star")return t.instance.getPosition();if(t.type==="planet"||t.type==="dwarf_planet"||t.type==="comet")return t.instance.getWorldPosition(e);if(t.type==="satellite")return t.instance.getWorldPosition(e)}return e}getTrackingBody(){return this.trackingBody}getDistanceToTrackingBody(){if(!this.trackingBody)return null;let t=this.getBodyWorldPosition(this.trackingBody);return this.camera.position.distanceTo(t)}getMinSafeDistance(t){if(!t||!t.config||typeof t.config.radius!="number"||t.config.radius<=0)return 1e-6;let e=t.type==="comet"?3:1.22;return Math.max(1e-6,t.config.radius*e)}getFocusSafeDistance(t){if(!t||!t.config||typeof t.config.radius!="number"||t.config.radius<=0)return 1e-6;let e=t.config.radius;return t.config.hasRings&&t.config.ringOuterRadius&&(e=Math.max(e,t.config.ringOuterRadius)),Math.max(this.getMinSafeDistance(t),e*3.2)}updateMinDistanceForBody(t){this.controls.minDistance=this.getMinSafeDistance(t)}stopTracking(){this.trackingBody!==null&&(this.trackingBody=null,this.updateMinDistanceForBody(null),this.onTrackingChange&&this.onTrackingChange(null))}focusOn(t){let e=this.solarSystem.getBody(t);if(!e&&this.nearbyStars){let r=this.nearbyStars.getStar(t);r&&(e={type:"nearby_star",config:r.config,position:r.position})}if(!e)return;Hn.prioritize(t),this.trackingBody=e,this.updateMinDistanceForBody(e),this.onTrackingChange&&this.onTrackingChange(e),this.isPanningOnly=!1,this.isZoomingTransition=!1,this.isTransitioning=!0,this.transitionProgress=0,this.transitionDuration=2.2,this.controls.enabled=!1,this.startCamPos.copy(this.camera.position),this.startControlsTarget.copy(this.controls.target),this.startCamOffset.copy(this.camera.position).sub(this.controls.target),this.startOffsetLen=Math.max(1e-6,this.startCamOffset.length()),this.startCamOffset.lengthSq()>1e-12?this.offsetDir.copy(this.startCamOffset).normalize():this.offsetDir.set(0,.6,.8).normalize();let n=this.getFocusSafeDistance(e);this.targetOffsetLen=Math.max(this.startOffsetLen,n),this.camOffset.copy(this.offsetDir).multiplyScalar(this.targetOffsetLen);let s=this.getBodyWorldPosition(e);this.targetControlsTarget.copy(s),this.lastTrackedPos.copy(s)}zoomToTarget(){if(!this.trackingBody)return;let t=this.trackingBody,e=this.getBodyWorldPosition(t);this.isPanningOnly=!1,this.isZoomingTransition=!0,this.isTransitioning=!0,this.transitionProgress=0,this.transitionDuration=2.8,this.controls.enabled=!1,this.startCamPos.copy(this.camera.position),this.startControlsTarget.copy(this.controls.target),this.startDistance=Math.max(1e-6,this.startCamPos.distanceTo(e));let n=this.startCamPos.clone().sub(e);n.lengthSq()>1e-8&&this.fixedLookDir.copy(n).normalize();let s=t.config.radius;t.config.hasRings&&t.config.ringOuterRadius&&(s=t.config.ringOuterRadius);let r=s/Math.tan(Xt.degToRad(2.5));this.targetDistance=Math.max(this.getMinSafeDistance(t),r),this.lastTrackedPos.copy(e)}panTo(t){this.stopTracking(),this.isPanningOnly=!0,this.isZoomingTransition=!1,this.isTransitioning=!0,this.transitionProgress=0,this.transitionDuration=2,this.controls.enabled=!1,this.startCamPos.copy(this.camera.position),this.startControlsTarget.copy(this.controls.target),this.panTargetPos.copy(t)}resetToOverview(){this.stopTracking(),this.isPanningOnly=!1,this.isZoomingTransition=!1,this.isTransitioning=!0,this.transitionProgress=0,this.transitionDuration=2.8,this.controls.enabled=!1,this.startCamPos.copy(this.camera.position),this.startControlsTarget.copy(this.controls.target)}easeInOutQuint(t){return t<.5?16*t*t*t*t*t:1-Math.pow(-2*t+2,5)/2}update(t=.016){if(this.isTransitioning)if(this.transitionProgress+=t/this.transitionDuration,this.transitionProgress>=1){if(this.transitionProgress=1,this.isTransitioning=!1,this.trackingBody){let e=this.getBodyWorldPosition(this.trackingBody);if(this.controls.target.copy(e),this.isZoomingTransition){let n=e.clone().add(this.fixedLookDir.clone().multiplyScalar(this.targetDistance));this.camera.position.copy(n)}else this.camera.position.copy(e).add(this.camOffset);this.lastTrackedPos.copy(e)}else if(this.isPanningOnly){let e=this.panTargetPos.clone().sub(this.startControlsTarget);this.controls.target.copy(this.panTargetPos),this.camera.position.copy(this.startCamPos).add(e)}else this.camera.position.copy(this.defaultPosition),this.controls.target.copy(this.defaultTarget);this.camera.lookAt(this.controls.target),this.controls.enabled=!0,this.controls.update()}else{let e=this.easeInOutQuint(this.transitionProgress);if(this.trackingBody){let n=this.getBodyWorldPosition(this.trackingBody);if(this.controls.target.lerpVectors(this.startControlsTarget,n,e),this.isZoomingTransition){let s=(1-e)*Math.log(this.startDistance)+e*Math.log(this.targetDistance),r=Math.exp(s),a=this.controls.target.clone().add(this.fixedLookDir.clone().multiplyScalar(r));this.camera.position.copy(a)}else{let s=(1-e)*Math.log(this.startOffsetLen)+e*Math.log(this.targetOffsetLen),r=Math.exp(s),a=this.controls.target.clone().addScaledVector(this.offsetDir,r);this.camera.position.copy(a)}this.camera.lookAt(this.controls.target),this.lastTrackedPos.copy(n)}else if(this.isPanningOnly){this.controls.target.lerpVectors(this.startControlsTarget,this.panTargetPos,e);let n=this.controls.target.clone().sub(this.startControlsTarget);this.camera.position.copy(this.startCamPos).add(n),this.camera.lookAt(this.controls.target)}else this.controls.target.lerpVectors(this.startControlsTarget,this.defaultTarget,e),this.camera.position.lerpVectors(this.startCamPos,this.defaultPosition,e),this.camera.lookAt(this.controls.target)}else if(this.trackingBody){let e=this.getBodyWorldPosition(this.trackingBody),n=e.clone().sub(this.lastTrackedPos);n.lengthSq()>0&&(this.controls.target.add(n),this.camera.position.add(n),this.lastTrackedPos.copy(e)),this.controls.update()}else this.controls.update()}};var su=Object.freeze({name:"Solar System 3D",slug:"ultima-solar-system-3d",version:"1.1.0",storageKeys:Object.freeze({theme:"ultima-solar-system-3d:theme"})});var ma=class{constructor({solarSystem:t,cameraController:e,labelRenderer:n,spaceGrid:s}){this.solarSystem=t,this.cameraController=e,this.labelRenderer=n,this.spaceGrid=s,this.selectedBodyId=null,this.isMenuOpen=!1,this.isInfoOpen=!1,this.activeCompactPanel="menu",this.initElements(),this.initEvents(),this.renderPlanetList(),this.setSimulationSpeed(this.solarSystem.timeScale)}initElements(){this.btnToggleMenu=document.getElementById("btn-toggle-menu"),this.btnCloseMenu=document.getElementById("btn-close-menu"),this.planetMenuOverlay=document.getElementById("planet-menu-overlay"),this.btnToggleInfo=document.getElementById("btn-toggle-info"),this.btnCloseInfo=document.getElementById("btn-close-info"),this.infoPanel=document.getElementById("celestial-info-panel"),this.infoEmptyState=document.getElementById("info-empty-state"),this.infoPanelBody=document.getElementById("info-panel-body"),this.btnOpenHelp=document.getElementById("btn-open-help"),this.helpModalOverlay=document.getElementById("help-modal-overlay"),this.btnHelpModalClose=document.getElementById("btn-help-modal-close"),this.btnHelpModalOk=document.getElementById("btn-help-modal-ok"),this.helpAppVersionEl=document.getElementById("help-app-version"),this.helpAppVersionEl&&(this.helpAppVersionEl.textContent=`v${su.version}`),this.timeCounterEl=document.getElementById("time-counter"),this.btnOpenCalendar=document.getElementById("btn-open-calendar"),this.btnResetNow=document.getElementById("btn-reset-now"),this.modalOverlay=document.getElementById("datetime-modal-overlay"),this.modalCloseBtn=document.getElementById("btn-modal-close"),this.dialogDatetimeInput=document.getElementById("dialog-datetime-input"),this.btnModalCancel=document.getElementById("btn-modal-cancel"),this.btnModalApply=document.getElementById("btn-modal-apply"),this.btnQuickNow=document.getElementById("btn-quick-now"),this.btnQuickJ2000=document.getElementById("btn-quick-j2000"),this.playPauseBtn=document.getElementById("btn-play-pause"),this.playIcon=document.getElementById("icon-play"),this.pauseIcon=document.getElementById("icon-pause"),this.speedSlider=document.getElementById("speed-slider"),this.speedValueEl=document.getElementById("speed-value"),this.presetBtns=document.querySelectorAll(".preset-btn"),this.btnToggleGrid=document.getElementById("btn-toggle-grid"),this.btnToggleOrbits=document.getElementById("btn-toggle-orbits"),this.btnToggleLabels=document.getElementById("btn-toggle-labels"),this.btnResetView=document.getElementById("btn-reset-view"),this.planetListContainer=document.getElementById("planet-list"),this.btnZoomToBody=document.getElementById("btn-zoom-to-body"),this.infoCamDistanceEl=document.getElementById("info-cam-distance")}renderPlanetList(){this.planetListContainer.innerHTML="",as.forEach(t=>{let e=document.createElement("div");e.className="planet-nav-group";let n=document.createElement("button");if(n.className="planet-nav-item",n.dataset.id=t.id,n.setAttribute("aria-label",`${t.name}\u3092\u9078\u629E`),n.innerHTML=`
        <span class="planet-dot" style="background: ${t.color}; box-shadow: 0 0 8px ${t.color}88;"></span>
        <span class="planet-name">${t.name}</span>
        <span class="planet-en">${t.enName}</span>
      `,n.addEventListener("click",s=>{s.stopPropagation(),this.selectBody(t.id)}),e.appendChild(n),t.satellites&&t.satellites.length>0){let s=document.createElement("div");s.className="satellite-sublist",t.satellites.forEach(r=>{let a=document.createElement("button");a.className="satellite-nav-item",a.dataset.id=r.id,a.setAttribute("aria-label",`${r.name}\uFF08${t.name}\u306E\u885B\u661F\uFF09\u3092\u9078\u629E`),a.innerHTML=`
            <span class="satellite-tree-branch">\u2514</span>
            <span class="satellite-dot" style="background: ${r.color};"></span>
            <span class="satellite-name">${r.name}</span>
            <span class="satellite-en">${r.enName}</span>
          `,a.addEventListener("click",o=>{o.stopPropagation(),this.selectBody(r.id)}),s.appendChild(a)}),e.appendChild(s)}this.planetListContainer.appendChild(e)})}isCompactViewport(){return window.innerWidth<960}syncPanelsLayout(){let t=this.isCompactViewport(),e=this.isMenuOpen,n=this.isInfoOpen;t&&this.isMenuOpen&&this.isInfoOpen&&(e=this.activeCompactPanel==="menu",n=this.activeCompactPanel==="info"),this.planetMenuOverlay&&this.planetMenuOverlay.classList.toggle("visible",e),this.btnToggleMenu&&(this.btnToggleMenu.classList.toggle("active",this.isMenuOpen),this.btnToggleMenu.setAttribute("aria-expanded",String(this.isMenuOpen))),this.infoPanel&&this.infoPanel.classList.toggle("visible",n),this.btnToggleInfo&&(this.btnToggleInfo.classList.toggle("active",this.isInfoOpen),this.btnToggleInfo.setAttribute("aria-expanded",String(this.isInfoOpen)))}toggleMenu(t){let e=t!==void 0?t:!this.isMenuOpen;this.isMenuOpen=e,e?this.activeCompactPanel="menu":this.isInfoOpen&&(this.activeCompactPanel="info"),this.syncPanelsLayout()}toggleInfoPanel(t){let e=t!==void 0?t:!this.isInfoOpen;this.isInfoOpen=e,e?this.activeCompactPanel="info":this.isMenuOpen&&(this.activeCompactPanel="menu"),this.syncPanelsLayout()}openHelpModal(){this.helpModalOverlay&&this.helpModalOverlay.classList.add("visible")}closeHelpModal(){this.helpModalOverlay&&this.helpModalOverlay.classList.remove("visible")}initEvents(){this.btnToggleMenu&&this.btnToggleMenu.addEventListener("click",n=>{n.stopPropagation(),this.toggleMenu()}),this.btnCloseMenu&&this.btnCloseMenu.addEventListener("click",()=>{this.toggleMenu(!1)}),this.btnToggleInfo&&this.btnToggleInfo.addEventListener("click",n=>{n.stopPropagation(),this.toggleInfoPanel()}),this.btnCloseInfo&&this.btnCloseInfo.addEventListener("click",()=>{this.toggleInfoPanel(!1)}),this.isMenuOpen=window.innerWidth>=1024,this.isInfoOpen=!1,this.activeCompactPanel="menu",this.syncPanelsLayout(),window.addEventListener("resize",()=>this.syncPanelsLayout()),this.btnOpenHelp&&this.btnOpenHelp.addEventListener("click",()=>{this.openHelpModal()}),this.btnHelpModalClose&&this.btnHelpModalClose.addEventListener("click",()=>{this.closeHelpModal()}),this.btnHelpModalOk&&this.btnHelpModalOk.addEventListener("click",()=>{this.closeHelpModal()}),this.helpModalOverlay&&this.helpModalOverlay.addEventListener("click",n=>{n.target===this.helpModalOverlay&&this.closeHelpModal()}),this.playPauseBtn.addEventListener("click",()=>{this.togglePlayPause()}),this.btnZoomToBody&&this.btnZoomToBody.addEventListener("click",()=>{this.cameraController.zoomToTarget()}),this.speedSlider.addEventListener("input",n=>{let s=parseFloat(n.target.value);if(s===0)this.setSimulationSpeed(1);else{let r=s/100*Math.log10(31536e3),a=Math.pow(10,r);this.setSimulationSpeed(a)}}),this.presetBtns.forEach(n=>{n.addEventListener("click",()=>{let s=parseFloat(n.dataset.speed);if(this.setSimulationSpeed(s),s<=1)this.speedSlider.value=0;else{let r=Math.log10(s)/Math.log10(31536e3)*100;this.speedSlider.value=Math.min(100,Math.max(0,r))}})}),this.btnToggleGrid&&this.btnToggleGrid.addEventListener("click",()=>{if(this.spaceGrid){let n=this.spaceGrid.toggle();this.btnToggleGrid.classList.toggle("active",n)}}),this.btnToggleOrbits.addEventListener("click",()=>{let n=this.solarSystem.toggleOrbits();this.btnToggleOrbits.classList.toggle("active",n)}),this.btnToggleLabels.addEventListener("click",()=>{let n=this.solarSystem.toggleLabels();this.labelRenderer&&this.labelRenderer.setVisibility(n),this.btnToggleLabels.classList.toggle("active",n)}),this.btnResetView.addEventListener("click",()=>{this.resetView()});let t=()=>{let n=this.solarSystem.getCurrentDate(),s=a=>String(a).padStart(2,"0"),r=`${n.getFullYear()}-${s(n.getMonth()+1)}-${s(n.getDate())}T${s(n.getHours())}:${s(n.getMinutes())}:${s(n.getSeconds())}`;this.dialogDatetimeInput&&(this.dialogDatetimeInput.value=r),this.modalOverlay&&this.modalOverlay.classList.add("visible")},e=()=>{this.modalOverlay&&this.modalOverlay.classList.remove("visible")};this.timeCounterEl&&this.timeCounterEl.addEventListener("click",t),this.btnOpenCalendar&&this.btnOpenCalendar.addEventListener("click",t),this.modalCloseBtn&&this.modalCloseBtn.addEventListener("click",e),this.btnModalCancel&&this.btnModalCancel.addEventListener("click",e),this.modalOverlay&&this.modalOverlay.addEventListener("click",n=>{n.target===this.modalOverlay&&e()}),this.btnModalApply&&this.btnModalApply.addEventListener("click",()=>{if(!this.dialogDatetimeInput||!this.dialogDatetimeInput.value)return;let n=new Date(this.dialogDatetimeInput.value);isNaN(n.getTime())||(this.solarSystem.setDate(n),e())}),this.btnQuickNow&&this.btnQuickNow.addEventListener("click",()=>{let n=new Date,s=r=>String(r).padStart(2,"0");this.dialogDatetimeInput&&(this.dialogDatetimeInput.value=`${n.getFullYear()}-${s(n.getMonth()+1)}-${s(n.getDate())}T${s(n.getHours())}:${s(n.getMinutes())}:${s(n.getSeconds())}`)}),this.btnQuickJ2000&&this.btnQuickJ2000.addEventListener("click",()=>{this.dialogDatetimeInput&&(this.dialogDatetimeInput.value="2000-01-01T12:00:00")}),this.btnResetNow&&this.btnResetNow.addEventListener("click",()=>{this.solarSystem.resetToNow()}),window.addEventListener("keydown",n=>{if(n.target.tagName!=="INPUT"){if(n.code==="Space")n.preventDefault(),this.togglePlayPause();else if(n.code==="KeyG")this.btnToggleGrid&&this.btnToggleGrid.click();else if(n.code==="KeyO")this.btnToggleOrbits.click();else if(n.code==="KeyL")this.btnToggleLabels.click();else if(n.code==="KeyR")this.btnResetView.click();else if(n.code==="KeyZ")this.btnZoomToBody&&this.btnZoomToBody.click();else if(n.code==="KeyH"||n.key==="?"||n.code==="Slash"&&n.shiftKey)n.preventDefault(),this.helpModalOverlay&&this.helpModalOverlay.classList.contains("visible")?this.closeHelpModal():this.openHelpModal();else if(n.code==="KeyM")this.toggleMenu();else if(n.code==="KeyI")this.toggleInfoPanel();else if(n.code==="Escape")this.closeHelpModal(),e();else if(n.key>="0"&&n.key<="9"){let s=parseInt(n.key,10);s<as.length&&this.selectBody(as[s].id)}}}),this.cameraController.onTrackingChange=n=>{n?(this.selectedBodyId=n.config.id,this.planetListContainer.querySelectorAll(".planet-nav-item, .satellite-nav-item").forEach(r=>{r.classList.toggle("active",r.dataset.id===n.config.id)}),this.showInfoPanel(n.config)):(this.selectedBodyId=null,this.planetListContainer.querySelectorAll(".planet-nav-item, .satellite-nav-item").forEach(r=>r.classList.remove("active")),this.hideInfoPanel())}}togglePlayPause(){let t=this.solarSystem.togglePause();this.updatePlayPauseUI(t)}updatePlayPauseUI(t){t?(this.playIcon.style.display="block",this.pauseIcon.style.display="none",this.playPauseBtn.classList.add("paused")):(this.playIcon.style.display="none",this.pauseIcon.style.display="block",this.playPauseBtn.classList.remove("paused"))}formatSpeedText(t){return t<=1.05?"1x (\u5B9F\u6642\u9593)":t<60?`${Math.round(t)}x`:t<3600?`${(t/60).toFixed(1)} \u5206/\u79D2`:t<86400?`${(t/3600).toFixed(1)} \u6642\u9593/\u79D2`:t<2592e3?`${(t/86400).toFixed(1)} \u65E5/\u79D2`:t<31536e3?`${(t/2592e3).toFixed(1)} \u30F6\u6708/\u79D2`:`${(t/31536e3).toFixed(1)} \u5E74/\u79D2`}setSimulationSpeed(t){if(this.solarSystem.setTimeScale(t),this.speedValueEl.textContent=this.formatSpeedText(t),this.speedSlider)if(t<=1)this.speedSlider.value="0";else{let e=Math.log10(t)/Math.log10(31536e3)*100;this.speedSlider.value=String(Math.min(100,Math.max(0,e)))}this.presetBtns.forEach(e=>{let n=parseFloat(e.dataset.speed);Math.abs(n-t)<.15*t||t<=1.1&&n===1?e.classList.add("active"):e.classList.remove("active")})}selectBody(t){this.cameraController.focusOn(t)}showInfoPanel(t){let e=document.getElementById("info-title"),n=document.getElementById("info-en-title"),s=document.getElementById("info-type-badge"),r=document.getElementById("info-desc"),a=document.getElementById("info-facts-list"),o=document.getElementById("info-dot");e.textContent=t.name,n.textContent=t.enName;let l=document.querySelector(".info-tracking-badge"),c=document.querySelector(".info-camera-actions"),h=t.distLY!=null;l&&(l.style.display=h?"none":"inline-block"),c&&(c.style.display=h?"none":"flex"),t.parentName?s.textContent=`\u5929\u7136\u885B\u661F (${t.parentName})`:h?s.textContent=`\u8FD1\u508D\u6052\u661F (${t.distLY} \u5149\u5E74)`:t.type==="star"?s.textContent="\u6052\u661F (Star)":t.type==="dwarf_planet"?s.textContent="\u6E96\u60D1\u661F (Dwarf Planet)":t.type==="comet"?s.textContent="\u5468\u671F\u5F57\u661F (Periodic Comet)":s.textContent="\u60D1\u661F (Planet)",o.style.background=t.color||"#fff",o.style.boxShadow=`0 0 12px ${t.color||"#fff"}`,r.textContent=t.description||"",a.innerHTML="";let u=t.facts?[...t.facts]:[];h&&u.length===0&&(u.push({label:"\u592A\u967D\u7CFB\u304B\u3089\u306E\u8DDD\u96E2",value:`${t.distLY} \u5149\u5E74 (\u7D04${(t.distLY*63241.1).toLocaleString()} AU)`}),t.spectral&&u.push({label:"\u30B9\u30DA\u30AF\u30C8\u30EB\u578B",value:t.spectral}),t.mag!=null&&u.push({label:"\u8996\u7B49\u7D1A",value:`${t.mag} \u7B49`})),u.forEach(p=>{let g=document.createElement("div");g.className="info-fact-row",g.innerHTML=`
        <span class="fact-label">${p.label}</span>
        <span class="fact-value">${p.value}</span>
      `,a.appendChild(g)});let d=document.getElementById("info-external-links");if(d||(d=document.createElement("div"),d.id="info-external-links",d.className="info-external-links"),a.parentNode.appendChild(d),d.innerHTML="",t.externalUrl){let p=document.createElement("a");p.className="hud-external-link-btn",p.href=t.externalUrl,p.target="_blank",p.rel="noopener noreferrer",p.setAttribute("aria-label",`${t.name}\u306E Google Maps Space \u30DA\u30FC\u30B8\u3092\u5225\u30A6\u30A3\u30F3\u30C9\u30A6\u3067\u958B\u304F`),p.innerHTML=`
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
        <span>Google Maps Space \u3067\u63A2\u67FB</span>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
      `,d.appendChild(p),d.style.display="flex"}else d.style.display="none";this.infoEmptyState&&(this.infoEmptyState.style.display="none"),this.infoPanelBody&&(this.infoPanelBody.style.display="flex"),this.toggleInfoPanel(!0)}hideInfoPanel(){this.infoEmptyState&&(this.infoEmptyState.style.display="block"),this.infoPanelBody&&(this.infoPanelBody.style.display="none"),this.toggleInfoPanel(!1)}resetView(){this.selectedBodyId=null,this.planetListContainer.querySelectorAll(".planet-nav-item, .satellite-nav-item").forEach(e=>e.classList.remove("active")),this.cameraController.resetToOverview(),this.hideInfoPanel()}formatDate(t){let e=t.getFullYear(),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),a=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`\u{1F4C5} ${e}-${n}-${s} ${r}:${a}:${o}`}formatDistance(t){if(t==null||isNaN(t))return"---";let e=t*6371,n=t/23481.07,r=n/63241.077;if(r>=1e4)return`\u7D04 ${(r/1e4).toFixed(2)} \u4E07\u5149\u5E74 (LY)`;if(r>=1)return`${r.toFixed(2)} \u5149\u5E74 (${Math.round(n).toLocaleString()} AU)`;if(n>=1e3){let a=r.toFixed(3);return`${Math.round(n).toLocaleString()} AU (\u7D04${a} \u5149\u5E74)`}else if(n>=.1){let a=(e/1e8).toFixed(2);return`${n.toFixed(3)} AU (\u7D04${a}\u5104 km)`}else{if(e>=1e4)return`\u7D04 ${Math.round(e/1e4).toLocaleString()} \u4E07 km`;if(e>=1)return`${e<10?e.toFixed(2):Math.round(e).toLocaleString()} km`;{let a=e*1e3;return a>=10?`${Math.round(a).toLocaleString()} m`:`${a.toFixed(1)} m`}}}update(){let t=this.solarSystem.getCurrentDate();if(this.timeCounterEl.textContent=this.formatDate(t),this.infoCamDistanceEl&&this.selectedBodyId){let e=this.cameraController.getDistanceToTrackingBody();this.infoCamDistanceEl.textContent=this.formatDistance(e)}}};var ga=class{constructor(t,e,n,s,r=null){this.container=t,this.solarSystem=e,this.camera=n,this.onSelectBody=s,this.domElement=r,this.labels=new Map,this.isVisible=!0,this.labelOverlay=document.createElement("div"),this.labelOverlay.id="planet-labels-overlay",this.labelOverlay.style.position="absolute",this.labelOverlay.style.top="0",this.labelOverlay.style.left="0",this.labelOverlay.style.width="100%",this.labelOverlay.style.height="100%",this.labelOverlay.style.pointerEvents="none",this.labelOverlay.style.zIndex="5",this.labelOverlay.style.overflow="hidden",this.container.appendChild(this.labelOverlay),this.labelOverlay.addEventListener("wheel",a=>{let o=this.domElement||document.querySelector("#canvas-container canvas")||document.querySelector("canvas");if(o){let l=new WheelEvent("wheel",{deltaX:a.deltaX,deltaY:a.deltaY,deltaZ:a.deltaZ,deltaMode:a.deltaMode,clientX:a.clientX,clientY:a.clientY,screenX:a.screenX,screenY:a.screenY,ctrlKey:a.ctrlKey,shiftKey:a.shiftKey,altKey:a.altKey,metaKey:a.metaKey,bubbles:!0,cancelable:!0});o.dispatchEvent(l)}},{passive:!1}),this.tempVec=new A,this.initLabels()}initLabels(){this.solarSystem.getAllBodies().forEach(({config:n,instance:s,type:r})=>{let a=document.createElement("div"),o=r==="satellite";o?a.className="celestial-screen-label satellite-label":a.className="celestial-screen-label",a.dataset.id=n.id,a.innerHTML=`
        <span class="label-text">${n.name}</span>
      `,a.addEventListener("click",l=>{l.stopPropagation(),this.onSelectBody&&this.onSelectBody(n.id)}),this.labelOverlay.appendChild(a),this.labels.set(n.id,{el:a,config:n,instance:s,type:r,isSatellite:o})}),ls.forEach(n=>{let s=document.createElement("div");s.className="celestial-screen-label nearby-star-label",s.dataset.id=n.id,s.innerHTML=`
        <span class="label-text" style="color: ${n.color}; font-weight: 500;">${n.name}</span>
      `,s.addEventListener("click",r=>{r.stopPropagation(),this.onSelectBody&&this.onSelectBody(n.id)}),this.labelOverlay.appendChild(s),this.labels.set(n.id,{el:s,config:n,type:"nearby_star",pos:new A(n.x,n.y,n.z)})}),[{id:"kuiper_belt",name:"\u30AB\u30A4\u30D1\u30FC\u30D9\u30EB\u30C8"},{id:"oort_cloud",name:"\u30AA\u30FC\u30EB\u30C8\u306E\u96F2"},{id:"milky_way",name:"\u5929\u306E\u5DDD\u9280\u6CB3 (Milky Way)"}].forEach(n=>{let s=document.createElement("div");s.className="celestial-screen-label deep-space-label",s.style.pointerEvents="none",s.innerHTML=`
        <span class="label-text">${n.name}</span>
      `,this.labelOverlay.appendChild(s),this.labels.set(n.id,{el:s,config:n,type:"deep_space",id:n.id})})}setVisibility(t){this.isVisible=t,this.labelOverlay.style.display=t?"block":"none"}update(){if(!this.isVisible)return;let t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight,n=this.camera.position.length(),r=new A(0,0,0).clone().project(this.camera),a=(r.x*.5+.5)*t,o=(-r.y*.5+.5)*e,l=this.solarSystem.getBody("earth"),c=0,h=0,u=999999;if(l&&l.instance){let m=new A;l.instance.getWorldPosition(m),u=this.camera.position.distanceTo(m);let f=m.clone().project(this.camera);c=(f.x*.5+.5)*t,h=(-f.y*.5+.5)*e}let d=23481.07,p=63241.077*d,g=new Map,v=[];for(let[m,f]of this.labels){if(m==="kuiper_belt"){let x=45*d;this.tempVec.set(x,0,0)}else if(m==="oort_cloud"){if(n<15e6||n>18e9){f.el.style.display="none";continue}let x=new A(0,1,0).applyQuaternion(this.camera.quaternion),C=Math.min(n*.32,3e4*d);this.tempVec.set(0,0,0).addScaledVector(x,C)}else if(m==="milky_way"){if(n<15e10){f.el.style.display="none";continue}let x=new A(-26e3*p,0,0),C=new A(0,1,0).applyQuaternion(this.camera.quaternion),E=Math.min(n*.2,15e3*p);this.tempVec.copy(x).addScaledVector(C,E)}else if(f.type==="nearby_star"){if(n<25e8||n>5e13){f.el.style.display="none";continue}this.tempVec.copy(f.pos);let x=this.camera.position.distanceTo(this.tempVec);this.tempVec.y+=x*.008}else{if(f.type==="star"){this.tempVec.copy(f.instance.getPosition());let E=f.el.querySelector(".label-text");E&&(E.textContent=f.config.name)}else f.type==="planet"||f.type==="dwarf_planet"||f.type==="comet"?f.instance.getWorldPosition(this.tempVec):f.type==="satellite"&&f.instance.getWorldPosition(this.tempVec);let x=this.camera.position.distanceTo(this.tempVec);if(f.isSatellite){let E=Math.max(120,(f.config.distance||30)*22);if(x>E){f.el.style.display="none";continue}}let C=Math.max(f.config.radius||.001,1e-4);this.tempVec.y+=C+Math.max(C*.25,x*.004)}if(this.tempVec.project(this.camera),this.tempVec.z>1){f.el.style.display="none";continue}let y=(this.tempVec.x*.5+.5)*t,_=(-this.tempVec.y*.5+.5)*e;if(y<-80||y>t+80||_<-40||_>e+40){f.el.style.display="none";continue}if(f.type!=="star"&&m!=="milky_way"){let x=Math.hypot(y-a,_-o),C=m==="oort_cloud"?28:(f.type==="nearby_star",24);if(x<C){f.el.style.display="none";continue}}f.isSatellite||g.set(m,{x:y,y:_}),v.push({id:m,item:f,x:y,y:_})}for(let{id:m,item:f,x:y,y:_}of v){if(f.isSatellite&&f.config&&f.config.parentBodyId){let x=g.get(f.config.parentBodyId);if(x&&Math.hypot(y-x.x,_-x.y)<36){f.el.style.display="none";continue}}f.el.style.display="inline-flex",f.el.style.transform=`translate3d(${Math.round(y)}px, ${Math.round(_)}px, 0px) translate(-50%, -100%)`}}};var va=class{constructor(t,e,n){this.container=t,this.camera=e,this.cameraController=n,this.scaleContainer=document.createElement("div"),this.scaleContainer.id="space-scale-bar",this.scaleContainer.className="space-scale-bar",this.scaleContainer.innerHTML=`
      <div class="scale-label" id="scale-bar-text">1 AU</div>
      <div class="scale-ruler" id="scale-bar-ruler">
        <div class="scale-tick-left"></div>
        <div class="scale-line" id="scale-bar-line"></div>
        <div class="scale-tick-right"></div>
      </div>
    `,this.container.appendChild(this.scaleContainer),this.textEl=this.scaleContainer.querySelector("#scale-bar-text"),this.lineEl=this.scaleContainer.querySelector("#scale-bar-line"),this.rulerEl=this.scaleContainer.querySelector("#scale-bar-ruler")}update(){if(!this.camera)return;let t=0;this.cameraController&&this.cameraController.controls?t=this.camera.position.distanceTo(this.cameraController.controls.target):t=this.camera.position.length(),t<1&&(t=1);let e=this.container.clientWidth||window.innerWidth,n=this.container.clientHeight||window.innerHeight,s=this.camera.fov*Math.PI/180,a=2*t*Math.tan(s*.5)/n/23481.07,o=Math.min(200,Math.max(90,e*.24)),l=a*o,{val:c,unit:h,auEquivalent:u}=this.getNiceScaleValue(l),d=Math.min(360,Math.max(120,e*.45)),p=Math.max(56,Math.min(d,u/a));this.currentUnitInUnits=u*23481.07,this.currentVal=c,this.currentUnit=h,this.textEl.textContent=h?`${c} ${h}`:`${c}`,this.rulerEl.style.width=`${Math.round(p)}px`}getCurrentUnitInUnits(){return this.currentUnitInUnits||1*23481.07}getNiceScaleValue(t){let e=63241.077,n=1495978707e-1;if(t>=3e4){let c=t/e,h=[1,2,5,10,20,50,100,200,500,1e3,2e3,5e3,1e4,2e4,5e4,1e5,2e5],u=h[0],d=1/0;for(let p of h){let g=Math.abs(Math.log10(p)-Math.log10(c));g<d&&(d=g,u=p)}return u>=1e4?{val:`${u/1e4}\u4E07`,unit:"\u5149\u5E74 (LY)",auEquivalent:u*e}:{val:`${u.toLocaleString()}`,unit:"\u5149\u5E74 (LY)",auEquivalent:u*e}}if(t>=.8){let c=[1,2,5,10,20,50,100,200,500,1e3,2e3,5e3,1e4,2e4],h=c[0],u=1/0;for(let d of c){let p=Math.abs(Math.log10(d)-Math.log10(t));p<u&&(u=p,h=d)}if(h<=10){let p=(h*n/1e8).toFixed(1);return{val:`${h} AU`,unit:`(${p}\u5104 km)`,auEquivalent:h}}return{val:`${h.toLocaleString()}`,unit:"AU",auEquivalent:h}}let s=t*n,r=[100,200,500,1e3,2e3,5e3,1e4,2e4,5e4,1e5,2e5,5e5,1e6,2e6,5e6,1e7,2e7,5e7,1e8],a=r[0],o=1/0;for(let c of r){let h=Math.abs(Math.log10(c)-Math.log10(s));h<o&&(o=h,a=c)}let l=a/n;return a>=1e8?{val:`${(a/1e8).toFixed(1)}`,unit:"\u5104 km",auEquivalent:l}:a>=1e4?{val:`${Math.round(a/1e4).toLocaleString()}`,unit:"\u4E07 km",auEquivalent:l}:{val:`${a.toLocaleString()}`,unit:"km",auEquivalent:l}}};var Bl=class{constructor(){this.container=document.getElementById("canvas-container"),this.sceneManager=new Jr(this.container),this.starfield=new ta(this.sceneManager.scene),this.milkyWay=new ha(this.sceneManager.scene),this.nearbyStars=new ca(this.sceneManager.scene),this.solarSystem=new la(this.sceneManager.scene),this.cameraController=new pa(this.sceneManager.camera,this.sceneManager.renderer.domElement,this.solarSystem),this.cameraController.setNearbyStars(this.nearbyStars);let t=document.getElementById("viewport-area")||document.body;this.scaleBar=new va(t,this.sceneManager.camera,this.cameraController),this.spaceGrid=new ua(this.sceneManager.scene,this.scaleBar),this.labelRenderer=new ga(t,this.solarSystem,this.sceneManager.camera,e=>{this.cameraController.focusOn(e);let n=this.nearbyStars.getStar(e);n?this.hud.showInfoPanel(n.config):this.hud.selectBody(e)},this.sceneManager.renderer.domElement),this.hud=new ma({solarSystem:this.solarSystem,cameraController:this.cameraController,labelRenderer:this.labelRenderer,spaceGrid:this.spaceGrid}),this.clock=new ji,this.raycaster=new Hr,this.mouse=new ct,this.initInteractions(),this.animate=this.animate.bind(this),requestAnimationFrame(this.animate)}updatePointerCoords(t){let e=this.sceneManager.renderer.domElement.getBoundingClientRect();e.width<=0||e.height<=0||(this.mouse.x=(t.clientX-e.left)/e.width*2-1,this.mouse.y=-((t.clientY-e.top)/e.height)*2+1)}initInteractions(){let t=this.sceneManager.renderer.domElement,e=new Set,n=!1,s=!1,r={x:0,y:0},a=0;t.addEventListener("pointerdown",l=>{if(e.add(l.pointerId),e.size>1){n=!0,s=!0;return}s=!1,r={x:l.clientX,y:l.clientY},a=performance.now(),this.updatePointerCoords(l)}),t.addEventListener("pointermove",l=>{if(e.size>1){n=!0,s=!0;return}if(e.has(l.pointerId)){let c=Math.abs(l.clientX-r.x),h=Math.abs(l.clientY-r.y);(c>6||h>6)&&(s=!0)}this.updatePointerCoords(l),l.pointerType==="mouse"&&this.checkHover()});let o=(l,c)=>{e.delete(l.pointerId);let h=performance.now()-a,u=l.pointerType!=="mouse"||l.button===0;c&&!s&&!n&&e.size===0&&h<350&&u&&(this.updatePointerCoords(l),this.handleClick()),e.size===0&&(n=!1,s=!1)};t.addEventListener("pointerup",l=>o(l,!0)),t.addEventListener("pointercancel",l=>o(l,!1))}getClickableTargets(){return[...this.solarSystem.clickableMeshes,...this.nearbyStars.clickableMeshes]}checkHover(){this.raycaster.setFromCamera(this.mouse,this.sceneManager.camera),this.raycaster.intersectObjects(this.getClickableTargets(),!0).length>0?document.body.style.cursor="pointer":document.body.style.cursor="default"}handleClick(){this.raycaster.setFromCamera(this.mouse,this.sceneManager.camera);let t=this.raycaster.intersectObjects(this.getClickableTargets(),!0);if(t.length>0){let e=t[0].object,n=e.userData.celestial,s=e;for(;!n&&s.parent;)if(s=s.parent,s.userData&&s.userData.celestial){n=s.userData.celestial,e=s;break}if(e.userData.isNearbyStar){let r=e.userData.starData;this.cameraController.focusOn(r.id),this.hud.showInfoPanel(r)}else n&&this.hud.selectBody(n.id)}}animate(){requestAnimationFrame(this.animate);let t=Math.min(this.clock.getDelta(),.1);this.solarSystem.update(t,this.sceneManager.camera),this.cameraController.update(t),this.solarSystem.updateCamera(this.sceneManager.camera),this.starfield.update(t,this.sceneManager.camera),this.nearbyStars.update(this.sceneManager.camera),this.milkyWay.update(this.sceneManager.camera),this.scaleBar.update(),this.spaceGrid.update(this.sceneManager.camera,this.cameraController),this.labelRenderer.update(),this.hud.update(),this.sceneManager.render()}};window.addEventListener("DOMContentLoaded",()=>{new Bl,Ph()});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
